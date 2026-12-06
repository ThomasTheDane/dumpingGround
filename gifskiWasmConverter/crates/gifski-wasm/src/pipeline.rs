/*
 Streaming, single-threaded WebAssembly-safe port of ImageOptim/gifski v1.35.0
 Core algorithm © 2017–2026 Kornel Lesiński — AGPL-3.0-or-later

 Architecture:
 Unlike upstream gifski (which spawns OS threads via std::thread::scope and
 blocks on bounded channels), this pipeline drives all five stages
 incrementally per pushed frame:
   1. Resize (Lanczos3) + binary alpha dithering / matte blending + smart blur
   2. 5-frame temporal denoiser & importance map generation
   3. 1-frame lookahead identical-frame skipping & disposal calculation
   4. pngquant (imagequant) palette quantization + temporal dithering remap
      against gif_dispose::Screen + bounding-box trimming
   5. Lossy (gifsicle) or lossless LZW compression + GIF89a streaming write

 Peak memory is O(1) (~6 frames in flight) regardless of video length.
*/

use crate::denoise::{less_smart_blur, smart_blur, Denoised, Denoiser};
use crate::encoderust::RustEncoder;
use crate::error::{Error, GifResult};
use gif::DisposalMethod;
use imagequant::{Attributes, Image, QuantizationResult};
use imgref::{Img, ImgRef, ImgRefMut, ImgVec};
use rgb::{RGB8, RGBA8};
use std::cell::{Cell, RefCell};
use std::io::Write;
use std::rc::Rc;

/// Number of repetitions for the GIF animation.
pub type Repeat = gif::Repeat;

/// Public encoding settings matching upstream gifski.
#[derive(Copy, Clone, Debug)]
pub struct Settings {
    /// Resize to max this width if Some.
    pub width: Option<u32>,
    /// Resize to max this height if Some.
    pub height: Option<u32>,
    /// 1-100, useful range is 30-100.
    pub quality: u8,
    /// Lower quality, faster encode.
    pub fast: bool,
    /// Looping mode.
    pub repeat: Repeat,
}

impl Default for Settings {
    #[inline]
    fn default() -> Self {
        Self {
            width: None,
            height: None,
            quality: 90,
            fast: false,
            repeat: Repeat::Infinite,
        }
    }
}

impl Settings {
    pub(crate) fn color_quality(&self) -> u8 {
        (u16::from(self.quality) * 4 / 3).min(100) as u8
    }

    #[must_use]
    #[inline]
    pub fn dimensions_for_image(&self, width: usize, height: usize) -> (usize, usize) {
        dimensions_for_image((width, height), (self.width, self.height))
    }
}

/// Extended settings exposing gifski's motion, lossy LZW, extra effort, and matte controls.
#[derive(Copy, Clone, Debug)]
pub struct SettingsExt {
    pub s: Settings,
    pub extra_effort: bool,
    pub motion_quality: u8,
    pub giflossy_quality: u8,
    pub matte: Option<RGB8>,
}

impl SettingsExt {
    pub fn new(settings: Settings) -> GifResult<Self> {
        if settings.quality == 0 || settings.quality > 100 {
            return Err(Error::WrongSize("quality must be between 1 and 100".into()));
        }
        if settings.width.unwrap_or(0) > 1 << 16 || settings.height.unwrap_or(0) > 1 << 16 {
            return Err(Error::WrongSize("target image dimensions exceed GIF maximum (65535)".into()));
        }
        Ok(Self {
            s: settings,
            extra_effort: false,
            motion_quality: settings.quality,
            giflossy_quality: settings.quality,
            matte: None,
        })
    }

    pub(crate) fn gifsicle_loss(&self) -> u32 {
        if cfg!(feature = "gifsicle") && self.giflossy_quality < 100 {
            ((100. / 5. - f32::from(self.giflossy_quality) / 5.)
                .powf(1.8)
                .ceil() as u32
                + 10)
                * 10
        } else {
            0
        }
    }

    pub(crate) fn dithering_level(&self) -> f32 {
        let gifsicle_quality = if cfg!(feature = "gifsicle") {
            self.giflossy_quality
        } else {
            100
        };
        debug_assert!(gifsicle_quality <= 100);
        let gifsicle_factor = 0.25 + f32::from(gifsicle_quality) * (1. / 100. * 1. / 0.9 * 0.75);
        f32::from(self.s.quality)
            .mul_add(1. / 50. * gifsicle_factor, -1.)
            .clamp(0.2, 1.)
    }
}

pub(crate) struct GIFFrame {
    pub left: u16,
    pub top: u16,
    pub image: ImgVec<u8>,
    pub pal: Vec<RGB8>,
    pub dispose: DisposalMethod,
    pub transparent_index: Option<u8>,
}

struct DiffMessage {
    pts: f64,
    frame_duration: f64,
    image: ImgVec<RGBA8>,
    importance_map: Vec<u8>,
}

#[derive(Copy, Clone)]
enum LastFrameDuration {
    FixedOffset(f64),
    FrameRate(f64),
}

impl LastFrameDuration {
    #[inline]
    fn value(&self) -> f64 {
        match self {
            Self::FixedOffset(val) | Self::FrameRate(val) => *val,
        }
    }

    #[inline]
    fn shift_every_pts_by(&self) -> f64 {
        match self {
            Self::FixedOffset(offset) => *offset,
            Self::FrameRate(_) => 0.,
        }
    }
}

#[derive(Clone)]
struct SharedVecWriter(Rc<RefCell<Vec<u8>>>);

impl Write for SharedVecWriter {
    #[inline]
    fn write(&mut self, buf: &[u8]) -> std::io::Result<usize> {
        self.0.borrow_mut().extend_from_slice(buf);
        Ok(buf.len())
    }

    #[inline]
    fn flush(&mut self) -> std::io::Result<()> {
        Ok(())
    }
}

/// Progress snapshot returned after each streamed input frame.
#[derive(Copy, Clone, Debug)]
pub struct FrameProgress {
    pub input_frames: usize,
    pub encoded_frames: usize,
    pub written_bytes: u64,
}

/// Single-threaded streaming gifski encoder suitable for WebAssembly Workers.
pub struct StreamingEncoder {
    settings: SettingsExt,
    fixed_colors: Vec<RGB8>,

    // Stage 2: denoiser & timing state (lazily initialized on first frame)
    denoiser: Option<Denoiser<(usize, f64, LastFrameDuration)>>,
    last_frame_duration: LastFrameDuration,
    ordinal_frame_number: usize,
    last_frame_pts: f64,

    // Stage 3: 1-frame lookahead for identical frame skipping and disposal
    pending_diff: Option<DiffMessage>,
    carried_importance_map: Option<Vec<u8>>,
    first_frame_has_transparency: bool,
    prev_frame_keeps: bool,
    emitted_frame_index: u32,

    // Stage 4: screen state for temporal remapping and trimming
    screen: Option<gif_dispose::Screen>,

    // Stage 5: GIF writer & byte counter
    pts_in_delay_units: u64,
    written_bytes: Rc<Cell<u64>>,
    output_buf: Rc<RefCell<Vec<u8>>>,
    encoder: Option<RustEncoder<SharedVecWriter>>,
    encoded_frames: usize,
}

impl StreamingEncoder {
    pub fn new(settings: SettingsExt) -> GifResult<Self> {
        let output_buf = Rc::new(RefCell::new(Vec::new()));
        let written_bytes = Rc::new(Cell::new(0));
        let encoder = RustEncoder::new(SharedVecWriter(output_buf.clone()), written_bytes.clone());

        Ok(Self {
            settings,
            fixed_colors: Vec::new(),
            denoiser: None,
            last_frame_duration: LastFrameDuration::FrameRate(0.),
            ordinal_frame_number: 0,
            last_frame_pts: 0.,
            pending_diff: None,
            carried_importance_map: None,
            first_frame_has_transparency: false,
            prev_frame_keeps: false,
            emitted_frame_index: 0,
            screen: None,
            pts_in_delay_units: 0,
            written_bytes,
            output_buf,
            encoder: Some(encoder),
            encoded_frames: 0,
        })
    }

    pub fn add_fixed_color(&mut self, col: RGB8) {
        if self.fixed_colors.len() < 255 {
            self.fixed_colors.push(col);
        }
    }

    #[inline]
    pub fn written_bytes(&self) -> u64 {
        self.written_bytes.get()
    }

    #[inline]
    pub fn encoded_frames(&self) -> usize {
        self.encoded_frames
    }

    /// Push one RGBA frame at presentation timestamp `raw_pts` (seconds).
    /// Immediately processes any denoised frames that become ready and writes them to the GIF buffer.
    pub fn push_frame(&mut self, image: ImgVec<RGBA8>, raw_pts: f64) -> GifResult<FrameProgress> {
        if image.width() == 0 || image.height() == 0 {
            return Err(Error::WrongSize("Frame dimensions must be non-zero".into()));
        }
        if !raw_pts.is_finite() || raw_pts < 0.0 {
            return Err(Error::WrongSize("Frame timestamp must be a finite non-negative number".into()));
        }

        let resized = resized_binary_alpha(
            image,
            self.settings.s.width,
            self.settings.s.height,
            self.settings.matte,
        )?;
        let frame_blurred = if self.settings.extra_effort {
            smart_blur(resized.as_ref())
        } else {
            less_smart_blur(resized.as_ref())
        };

        if self.denoiser.is_none() {
            self.last_frame_duration = if raw_pts > 1. / 100. {
                LastFrameDuration::FixedOffset(raw_pts)
            } else {
                LastFrameDuration::FrameRate(0.)
            };
            self.denoiser = Some(Denoiser::new(
                resized.width(),
                resized.height(),
                self.settings.motion_quality,
            )?);
        }

        self.ordinal_frame_number += 1;
        let mut pts = raw_pts - self.last_frame_duration.shift_every_pts_by();
        if pts < self.last_frame_pts {
            pts = self.last_frame_pts;
        } else if let LastFrameDuration::FrameRate(duration) = &mut self.last_frame_duration {
            *duration = pts - self.last_frame_pts;
        }
        self.last_frame_pts = pts;

        let denoiser = self.denoiser.as_mut().expect("denoiser initialized");
        denoiser
            .push_frame(
                resized.as_ref(),
                frame_blurred.as_ref(),
                (self.ordinal_frame_number, pts, self.last_frame_duration),
            )
            .map_err(|_| {
                Error::WrongSize(format!(
                    "Frame {} has wrong size ({}x{})",
                    self.ordinal_frame_number,
                    resized.width(),
                    resized.height()
                ))
            })?;

        self.drain_denoiser()?;

        Ok(FrameProgress {
            input_frames: self.ordinal_frame_number,
            encoded_frames: self.encoded_frames,
            written_bytes: self.written_bytes.get(),
        })
    }

    /// Flush all buffered lookahead frames, write the GIF trailer, and return the final bytes.
    pub fn finish(mut self) -> GifResult<Vec<u8>> {
        if let Some(denoiser) = self.denoiser.as_mut() {
            denoiser.flush();
        }
        self.drain_denoiser()?;

        // Flush final lookahead frame (has_next_frame = false)
        if let Some(last_diff) = self.pending_diff.take() {
            self.process_diff_pair(last_diff, None)?;
        }

        // Drop the gif::Encoder so its Drop implementation writes the 0x3B GIF trailer.
        drop(self.encoder.take());

        if self.encoded_frames == 0 {
            return Err(Error::NoFrames);
        }

        let buf = Rc::try_unwrap(self.output_buf)
            .map_err(|_| Error::Aborted)?
            .into_inner();
        Ok(buf)
    }

    fn drain_denoiser(&mut self) -> GifResult<()> {
        loop {
            let popped = match self.denoiser.as_mut() {
                Some(d) => d.pop(),
                None => return Ok(()),
            };
            match popped {
                Denoised::Done | Denoised::NotYet => break,
                Denoised::Frame {
                    importance_map,
                    frame: image,
                    meta: (_ordinal_frame_number, pts, last_frame_duration),
                } => {
                    let (importance_map, ..) = importance_map.into_contiguous_buf();
                    let diff = DiffMessage {
                        importance_map,
                        image,
                        pts,
                        frame_duration: last_frame_duration.value().max(1. / 100.),
                    };
                    self.feed_diff(diff)?;
                }
            }
        }
        Ok(())
    }

    fn feed_diff(&mut self, incoming: DiffMessage) -> GifResult<()> {
        if let Some(prev) = self.pending_diff.take() {
            self.process_diff_pair(prev, Some(&incoming))?;
            self.pending_diff = Some(incoming);
        } else {
            // Very first denoised frame — inspect transparency
            self.first_frame_has_transparency = incoming.image.pixels().any(|px| px.a < 128);
            self.pending_diff = Some(incoming);
        }
        Ok(())
    }

    fn process_diff_pair(&mut self, current: DiffMessage, next_frame: Option<&DiffMessage>) -> GifResult<()> {
        let DiffMessage {
            mut image,
            pts,
            frame_duration,
            importance_map: new_importance_map,
        } = current;

        if self.carried_importance_map.is_none() {
            self.carried_importance_map = Some(new_importance_map);
        }

        let dispose = if let Some(next_diff) = next_frame {
            // Skip identical consecutive frames while carrying forward the earlier importance map
            if next_diff.image.as_ref() == image.as_ref() {
                return Ok(());
            }

            if next_diff
                .image
                .pixels()
                .zip(image.pixels())
                .any(|(next, curr)| next.a < curr.a)
            {
                DisposalMethod::Background
            } else {
                DisposalMethod::Keep
            }
        } else if self.first_frame_has_transparency {
            DisposalMethod::Background
        } else {
            DisposalMethod::Keep
        };

        let importance_map = self.carried_importance_map.take().ok_or(Error::Aborted)?;

        if !self.prev_frame_keeps || importance_map.iter().any(|&px| px > 0) {
            let end_pts = if let Some(next_diff) = next_frame {
                next_diff.pts
            } else {
                pts + frame_duration
            };
            let has_next_frame = next_frame.is_some();
            let frame_index = self.emitted_frame_index;
            let prev_frame_keeps = self.prev_frame_keeps;

            self.emitted_frame_index += 1;
            self.prev_frame_keeps = dispose == DisposalMethod::Keep;

            if prev_frame_keeps {
                let bg_keep_likelihood = u32::from(self.settings.s.quality.saturating_sub(80) / 4);
                if self.settings.s.fast
                    || (self.settings.s.quality < 100 && (frame_index % 5) >= bg_keep_likelihood)
                {
                    image
                        .pixels_mut()
                        .zip(&importance_map)
                        .filter(|&(_, &m)| m == 0)
                        .for_each(|(px, _)| *px = RGBA8::new(0, 0, 0, 0));
                }
            }

            let needs_transparency =
                frame_index > 0 || (frame_index == 0 && self.first_frame_has_transparency);
            let (liq, remap_res, liq_image, out_buf) = self.quantize(
                image,
                &importance_map,
                frame_index == 0,
                needs_transparency,
                prev_frame_keeps,
            )?;

            self.remap_and_write(
                frame_index as usize,
                end_pts,
                dispose,
                liq,
                remap_res,
                liq_image,
                out_buf,
                has_next_frame,
            )?;
        }

        Ok(())
    }

    fn quantize(
        &self,
        image: ImgVec<RGBA8>,
        importance_map: &[u8],
        first_frame: bool,
        needs_transparency: bool,
        prev_frame_keeps: bool,
    ) -> GifResult<(Attributes, QuantizationResult, Image<'static>, Vec<u8>)> {
        let mut liq = Attributes::new();
        if self.settings.s.fast && !first_frame {
            liq.set_speed(10)?;
        } else if self.settings.extra_effort {
            liq.set_speed(1)?;
        }
        let quality = if !first_frame {
            self.settings.s.color_quality()
        } else {
            100
        };
        liq.set_quality(0, quality)?;
        if self.settings.s.quality < 50 {
            let min_colors = 5 + self.fixed_colors.len() as u32;
            liq.set_max_colors(
                u32::from(self.settings.s.quality * 2)
                    .max(min_colors)
                    .next_power_of_two()
                    .min(256),
            )?;
        }

        let (buf, width, height) = image.into_contiguous_buf();
        let mut img = liq.new_image(buf, width, height, 0.)?;
        if first_frame || prev_frame_keeps {
            img.set_importance_map(importance_map)?;
        }
        if needs_transparency {
            img.add_fixed_color(RGBA8::new(0, 0, 0, 0))?;
        }
        for color in &self.fixed_colors {
            img.add_fixed_color(RGBA8::new(color.r, color.g, color.b, 255))?;
        }

        let mut res = liq.quantize(&mut img)?;

        if self.settings.extra_effort {
            let len = res.palette_len();
            if (len < 128 || len > 220) && len != len.next_power_of_two() {
                liq.set_max_colors(len.next_power_of_two() as _)?;
                liq.set_quality(0, 100)?;
                res = liq.quantize(&mut img)?;
            }
        }
        res.set_dithering_level(self.settings.dithering_level())?;

        let mut out = Vec::new();
        out.try_reserve_exact(width * height)
            .map_err(imagequant::liq_error::from)?;
        res.optionally_prepare_for_dithering_with_background_set(
            &mut img,
            &mut out.spare_capacity_mut()[..width * height],
        )?;

        Ok((liq, res, img, out))
    }

    fn remap<'a>(
        liq: Attributes,
        mut res: QuantizationResult,
        mut img: Image<'a>,
        background: Option<ImgRef<'a, RGBA8>>,
        mut pal_img: Vec<u8>,
    ) -> GifResult<(ImgVec<u8>, Vec<RGBA8>)> {
        if let Some(bg) = background {
            img.set_background(Image::new_stride_borrowed(
                &liq,
                bg.buf(),
                bg.width(),
                bg.height(),
                bg.stride(),
                0.,
            )?)?;
        }

        let pal = res.remap_into_vec(&mut img, &mut pal_img)?;
        debug_assert_eq!(img.width() * img.height(), pal_img.len());

        Ok((Img::new(pal_img, img.width(), img.height()), pal))
    }

    #[allow(clippy::too_many_arguments)]
    fn remap_and_write(
        &mut self,
        frame_index: usize,
        end_pts: f64,
        dispose: DisposalMethod,
        liq: Attributes,
        remap: QuantizationResult,
        liq_image: Image<'static>,
        out_buf: Vec<u8>,
        has_next_frame: bool,
    ) -> GifResult<()> {
        let img_w = liq_image.width();
        let img_h = liq_image.height();

        let screen = self
            .screen
            .get_or_insert_with(|| gif_dispose::Screen::new(img_w, img_h, None));

        let pixels = screen.pixels_rgba();
        let screen_width = pixels.width() as u16;
        let screen_height = pixels.height() as u16;
        let mut screen_after_dispose = screen.dispose_only();

        let (mut image8, image8_pal) = {
            let bg = if frame_index != 0 {
                Some(screen_after_dispose.pixels_rgba())
            } else {
                None
            };
            Self::remap(liq, remap, liq_image, bg, out_buf)?
        };

        let (image8_pal, transparent_index) =
            transparent_index_from_palette(image8_pal, image8.as_mut());

        let (left, top) = if frame_index != 0 && has_next_frame {
            let (left, top, new_width, new_height) = trim_image(
                image8.as_ref(),
                &image8_pal,
                transparent_index,
                dispose,
                screen_after_dispose.pixels_rgba(),
            )
            .unwrap_or((0, 0, 1, 1));
            if new_width != image8.width() || new_height != image8.height() {
                let new_buf = image8
                    .sub_image(left.into(), top.into(), new_width, new_height)
                    .to_contiguous_buf()
                    .0
                    .into_owned();
                image8 = ImgVec::new(new_buf, new_width, new_height);
            }
            (left, top)
        } else {
            (0, 0)
        };

        screen_after_dispose.then_blit(
            Some(&image8_pal),
            dispose,
            left,
            top,
            image8.as_ref(),
            transparent_index,
        )?;

        let gif_frame = GIFFrame {
            left,
            top,
            image: image8,
            pal: image8_pal,
            dispose,
            transparent_index,
        };

        let compressed =
            RustEncoder::<SharedVecWriter>::compress_frame(gif_frame, &self.settings)?;

        let delay = ((end_pts * 100_f64).round() as u64)
            .saturating_sub(self.pts_in_delay_units)
            .clamp(2, 30000) as u16;
        self.pts_in_delay_units += u64::from(delay);

        let enc = self.encoder.as_mut().ok_or(Error::Aborted)?;
        enc.write_frame(
            compressed,
            delay,
            screen_width,
            screen_height,
            &self.settings.s,
        )?;
        self.encoded_frames += 1;

        Ok(())
    }
}

#[inline(never)]
fn resized_binary_alpha(
    image: ImgVec<RGBA8>,
    width: Option<u32>,
    height: Option<u32>,
    matte: Option<RGB8>,
) -> GifResult<ImgVec<RGBA8>> {
    let (width, height) = dimensions_for_image((image.width(), image.height()), (width, height));

    let mut image = if width != image.width() || height != image.height() {
        let tmp = image.as_ref();
        let (buf, img_width, img_height) = tmp.to_contiguous_buf();
        assert_eq!(buf.len(), img_width * img_height);

        let mut r = resize::new(
            img_width,
            img_height,
            width,
            height,
            resize::Pixel::RGBA8P,
            resize::Type::Lanczos3,
        )?;
        let mut dst = vec![RGBA8::new(0, 0, 0, 0); width * height];
        r.resize(&buf, &mut dst)?;
        ImgVec::new(dst, width, height)
    } else {
        image
    };

    if let Some(matte) = matte {
        image
            .pixels_mut()
            .filter(|px| px.a < 255 && px.a > 0)
            .for_each(move |px| {
                let alpha = u16::from(px.a);
                let inv_alpha = 255 - alpha;
                *px = RGBA8 {
                    r: ((u16::from(px.r) * alpha + u16::from(matte.r) * inv_alpha) / 255) as u8,
                    g: ((u16::from(px.g) * alpha + u16::from(matte.g) * inv_alpha) / 255) as u8,
                    b: ((u16::from(px.b) * alpha + u16::from(matte.b) * inv_alpha) / 255) as u8,
                    a: 255,
                };
            });
    } else {
        dither_image(image.as_mut());
    }

    Ok(image)
}

#[allow(clippy::identity_op, clippy::erasing_op)]
#[inline(never)]
fn dither_image(mut image: ImgRefMut<RGBA8>) {
    let width = image.width();
    let height = image.height();

    let mut anti_aliasing = vec![false; width * height];
    loop9::loop9(image.as_ref(), 0, 0, width, height, |x, y, top, mid, bot| {
        if mid.curr.a != 255 && mid.curr.a != 0 {
            fn is_edge(a: u8, b: u8) -> bool {
                a < 12 && b >= 240 || b < 12 && a >= 240
            }
            if is_edge(top.curr.a, bot.curr.a)
                || is_edge(mid.prev.a, mid.next.a)
                || is_edge(top.prev.a, bot.next.a)
                || is_edge(top.next.a, bot.prev.a)
            {
                anti_aliasing[x + y * width] = true;
            }
        }
    });

    const DITHER: [u8; 64] = [
        0 * 2 + 8, 48 * 2 + 8, 12 * 2 + 8, 60 * 2 + 8, 3 * 2 + 8, 51 * 2 + 8, 15 * 2 + 8, 63 * 2 + 8,
        32 * 2 + 8, 16 * 2 + 8, 44 * 2 + 8, 28 * 2 + 8, 35 * 2 + 8, 19 * 2 + 8, 47 * 2 + 8, 31 * 2 + 8,
        8 * 2 + 8, 56 * 2 + 8, 4 * 2 + 8, 52 * 2 + 8, 11 * 2 + 8, 59 * 2 + 8, 7 * 2 + 8, 55 * 2 + 8,
        40 * 2 + 8, 24 * 2 + 8, 36 * 2 + 8, 20 * 2 + 8, 43 * 2 + 8, 27 * 2 + 8, 39 * 2 + 8, 23 * 2 + 8,
        2 * 2 + 8, 50 * 2 + 8, 14 * 2 + 8, 62 * 2 + 8, 1 * 2 + 8, 49 * 2 + 8, 13 * 2 + 8, 61 * 2 + 8,
        34 * 2 + 8, 18 * 2 + 8, 46 * 2 + 8, 30 * 2 + 8, 33 * 2 + 8, 17 * 2 + 8, 45 * 2 + 8, 29 * 2 + 8,
        10 * 2 + 8, 58 * 2 + 8, 6 * 2 + 8, 54 * 2 + 8, 9 * 2 + 8, 57 * 2 + 8, 5 * 2 + 8, 53 * 2 + 8,
        42 * 2 + 8, 26 * 2 + 8, 38 * 2 + 8, 22 * 2 + 8, 41 * 2 + 8, 25 * 2 + 8, 37 * 2 + 8, 21 * 2 + 8,
    ];

    for (y, (row, aa)) in image
        .rows_mut()
        .zip(anti_aliasing.chunks_exact(width))
        .enumerate()
    {
        for (x, (px, aa)) in row.iter_mut().zip(aa.iter().copied()).enumerate() {
            if px.a < 255 {
                if aa {
                    px.a = if px.a < 89 { 0 } else { 255 };
                } else {
                    px.a = if px.a < DITHER[(y & 7) * 8 + (x & 7)] {
                        0
                    } else {
                        255
                    };
                }
            }
        }
    }
}

#[inline(never)]
pub(crate) fn dimensions_for_image(
    (img_w, img_h): (usize, usize),
    resize_to: (Option<u32>, Option<u32>),
) -> (usize, usize) {
    match resize_to {
        (None, None) => {
            let factor = ((img_w * img_h + 800 * 600 / 2) as f64 / f64::from(800 * 600))
                .sqrt()
                .round() as usize;
            if factor > 1 {
                ((img_w / factor).max(1), (img_h / factor).max(1))
            } else {
                (img_w, img_h)
            }
        }
        (Some(w), Some(h)) => ((w as usize).min(img_w).max(1), (h as usize).min(img_h).max(1)),
        (Some(w), None) => {
            let w = (w as usize).min(img_w).max(1);
            (w, (img_h * w / img_w).max(1))
        }
        (None, Some(h)) => {
            let h = (h as usize).min(img_h).max(1);
            ((img_w * h / img_h).max(1), h)
        }
    }
}

fn transparent_index_from_palette(
    mut image8_pal: Vec<RGBA8>,
    mut image8: ImgRefMut<u8>,
) -> (Vec<RGB8>, Option<u8>) {
    let mut transparent_index = None;
    for (i, p) in image8_pal.iter_mut().enumerate() {
        if p.a <= 128 {
            *p = RGBA8::new(71, 80, 76, 0);
            let new_index = i as u8;
            if let Some(old_index) = transparent_index {
                image8
                    .pixels_mut()
                    .filter(|px| **px == new_index)
                    .for_each(|px| *px = old_index);
            } else {
                transparent_index = Some(new_index);
            }
        }
    }

    (
        image8_pal.into_iter().map(|r| r.rgb()).collect(),
        transparent_index,
    )
}

fn trim_image(
    mut image_trimmed: ImgRef<u8>,
    image8_pal: &[RGB8],
    transparent_index: Option<u8>,
    dispose: DisposalMethod,
    mut screen: ImgRef<RGBA8>,
) -> Option<(u16, u16, usize, usize)> {
    debug_assert_eq!(image_trimmed.width(), screen.width());
    debug_assert_eq!(image_trimmed.height(), screen.height());

    let is_matching_pixel = move |px: u8, bg: RGBA8| -> bool {
        if Some(px) == transparent_index {
            if dispose == DisposalMethod::Keep {
                true
            } else {
                debug_assert_eq!(dispose, DisposalMethod::Background);
                bg.a == 0
            }
        } else {
            let Some(pal_px) = image8_pal.get(px as usize) else {
                return false;
            };
            pal_px.with_alpha(255) == bg
        }
    };

    let bottom = image_trimmed
        .rows()
        .zip(screen.rows())
        .rev()
        .take_while(|(img_row, screen_row)| {
            img_row
                .iter()
                .copied()
                .zip(screen_row.iter().copied())
                .all(|(px, bg)| is_matching_pixel(px, bg))
        })
        .count();

    if bottom > 0 {
        if bottom == image_trimmed.height() {
            return None;
        }
        image_trimmed = image_trimmed.sub_image(0, 0, image_trimmed.width(), image_trimmed.height() - bottom);
        screen = screen.sub_image(0, 0, screen.width(), screen.height() - bottom);
    }

    let top = image_trimmed
        .rows()
        .zip(screen.rows())
        .take_while(|(img_row, screen_row)| {
            img_row
                .iter()
                .copied()
                .zip(screen_row.iter().copied())
                .all(|(px, bg)| is_matching_pixel(px, bg))
        })
        .count();

    if top > 0 {
        image_trimmed = image_trimmed.sub_image(0, top, image_trimmed.width(), image_trimmed.height() - top);
        screen = screen.sub_image(0, top, screen.width(), screen.height() - top);
    }

    let left = (0..image_trimmed.width().saturating_sub(1))
        .take_while(|&x| {
            (0..image_trimmed.height()).all(|y| is_matching_pixel(image_trimmed[(x, y)], screen[(x, y)]))
        })
        .count();
    if left > 0 {
        image_trimmed = image_trimmed.sub_image(left, 0, image_trimmed.width() - left, image_trimmed.height());
        screen = screen.sub_image(left, 0, screen.width() - left, screen.height());
    }

    let right = (1..image_trimmed.width())
        .rev()
        .take_while(|&x| {
            (0..image_trimmed.height()).all(|y| is_matching_pixel(image_trimmed[(x, y)], screen[(x, y)]))
        })
        .count();
    if right > 0 {
        image_trimmed = image_trimmed.sub_image(0, 0, image_trimmed.width() - right, image_trimmed.height());
    }

    Some((left as u16, top as u16, image_trimmed.width(), image_trimmed.height()))
}

pub(crate) trait PushInCapacity<T> {
    fn push_in_cap(&mut self, val: T);
}

impl<T> PushInCapacity<T> for Vec<T> {
    #[inline(always)]
    fn push_in_cap(&mut self, val: T) {
        debug_assert_ne!(self.capacity(), self.len());
        if self.capacity() != self.len() {
            self.push(val);
        }
    }
}
