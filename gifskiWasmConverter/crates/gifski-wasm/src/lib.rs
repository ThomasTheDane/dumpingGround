/*
 gifski-wasm-core — Standalone WebAssembly bindings for gifski
 © 2017–2026 Kornel Lesiński (core algorithm) — AGPL-3.0-or-later
*/

mod denoise;
mod encoderust;
pub mod error;
#[cfg(feature = "gifsicle")]
mod gifsicle;
pub mod pipeline;

use imgref::ImgVec;
use pipeline::{Repeat, Settings, SettingsExt, StreamingEncoder};
use rgb::RGBA8;
use wasm_bindgen::prelude::*;

/// Streaming Gifski encoder exposed to JavaScript / Web Workers via wasm-bindgen.
///
/// Streams RGBA frames one by one into gifski's 5-frame denoiser, imagequant
/// cross-frame palette quantizer, gif-dispose trimmer, and lossy LZW writer,
/// keeping WASM memory usage O(1) with respect to video duration.
#[wasm_bindgen]
pub struct GifskiEncoder {
    inner: StreamingEncoder,
    expected_width: Option<u32>,
    expected_height: Option<u32>,
}

#[wasm_bindgen]
impl GifskiEncoder {
    /// Create a new streaming GIF encoder.
    ///
    /// - `resize_width` / `resize_height`: Pass `0` to keep the input frame dimension (or scale proportionally when only one is non-zero).
    /// - `quality`: Overall quality 1–100 (recommended 50–100).
    /// - `motion_quality`: Optional temporal denoiser quality 1–100 (defaults to `quality`).
    /// - `lossy_quality`: Optional gifsicle lossy LZW quality 1–100 (defaults to `quality`).
    /// - `fast`: Faster quantization at lower quality.
    /// - `extra_effort`: Higher compression effort (slower).
    /// - `repeat`: `-1` for infinite loop, `0` for play once, `>0` for exact repeat count.
    #[wasm_bindgen(constructor)]
    #[allow(clippy::too_many_arguments)]
    pub fn new(
        resize_width: u32,
        resize_height: u32,
        quality: u8,
        motion_quality: Option<u8>,
        lossy_quality: Option<u8>,
        fast: bool,
        extra_effort: bool,
        repeat: i32,
    ) -> Result<GifskiEncoder, JsValue> {
        #[cfg(feature = "console_error_panic_hook")]
        console_error_panic_hook::set_once();

        if quality == 0 || quality > 100 {
            return Err(JsValue::from_str("quality must be between 1 and 100"));
        }

        let repeat_mode = if repeat < 0 {
            Repeat::Infinite
        } else if repeat <= i32::from(u16::MAX) {
            Repeat::Finite(repeat as u16)
        } else {
            return Err(JsValue::from_str("repeat count exceeds maximum (65535)"));
        };

        let settings = Settings {
            width: if resize_width > 0 { Some(resize_width) } else { None },
            height: if resize_height > 0 { Some(resize_height) } else { None },
            quality,
            fast,
            repeat: repeat_mode,
        };

        let mut ext = SettingsExt::new(settings)
            .map_err(|e| JsValue::from_str(&e.to_string()))?;

        if let Some(mq) = motion_quality {
            if mq == 0 || mq > 100 {
                return Err(JsValue::from_str("motion_quality must be between 1 and 100"));
            }
            ext.motion_quality = mq;
        }

        if let Some(lq) = lossy_quality {
            if lq == 0 || lq > 100 {
                return Err(JsValue::from_str("lossy_quality must be between 1 and 100"));
            }
            ext.giflossy_quality = lq;
        }

        ext.extra_effort = extra_effort;

        let inner = StreamingEncoder::new(ext)
            .map_err(|e| JsValue::from_str(&e.to_string()))?;

        Ok(Self {
            inner,
            expected_width: None,
            expected_height: None,
        })
    }

    /// Push a single RGBA8 frame (4 bytes per pixel) at `timestamp_sec` (in seconds).
    /// Returns the cumulative number of GIF bytes written so far.
    pub fn add_frame_rgba(
        &mut self,
        rgba: &[u8],
        width: u32,
        height: u32,
        timestamp_sec: f64,
    ) -> Result<u32, JsValue> {
        if width == 0 || height == 0 {
            return Err(JsValue::from_str("Frame width and height must be positive"));
        }
        if width > 4096 || height > 4096 {
            return Err(JsValue::from_str("Frame dimensions exceed safety limit (4096px)"));
        }

        match (self.expected_width, self.expected_height) {
            (None, None) => {
                self.expected_width = Some(width);
                self.expected_height = Some(height);
            }
            (Some(ew), Some(eh)) if ew == width && eh == height => {}
            (Some(ew), Some(eh)) => {
                return Err(JsValue::from_str(&format!(
                    "Frame dimensions ({width}x{height}) do not match first frame ({ew}x{eh})"
                )));
            }
            _ => unreachable!(),
        }

        let expected_len = (width as usize)
            .checked_mul(height as usize)
            .and_then(|px| px.checked_mul(4))
            .ok_or_else(|| JsValue::from_str("Frame buffer size overflow"))?;

        if rgba.len() != expected_len {
            return Err(JsValue::from_str(&format!(
                "Invalid RGBA buffer size: expected {expected_len} bytes, got {}",
                rgba.len()
            )));
        }

        let pixels: Vec<RGBA8> = rgba
            .chunks_exact(4)
            .map(|c| RGBA8::new(c[0], c[1], c[2], c[3]))
            .collect();

        let img = ImgVec::new(pixels, width as usize, height as usize);
        let progress = self
            .inner
            .push_frame(img, timestamp_sec)
            .map_err(|e| JsValue::from_str(&e.to_string()))?;

        Ok(progress.written_bytes.min(u64::from(u32::MAX)) as u32)
    }

    /// Number of frames written to the GIF stream so far.
    pub fn encoded_frames(&self) -> u32 {
        self.inner.encoded_frames().min(u32::MAX as usize) as u32
    }

    /// Cumulative GIF bytes written so far.
    pub fn written_bytes(&self) -> u32 {
        self.inner.written_bytes().min(u64::from(u32::MAX)) as u32
    }

    /// Flush remaining lookahead frames, finalize the GIF trailer, and return the complete GIF bytes.
    pub fn finish(self) -> Result<Vec<u8>, JsValue> {
        self.inner
            .finish()
            .map_err(|e| JsValue::from_str(&e.to_string()))
    }
}

/// Returns the version identifier of this standalone gifski WASM build.
#[wasm_bindgen]
pub fn gifski_wasm_version() -> String {
    format!("gifski-wasm-core {} (gifski 1.35.0 core)", env!("CARGO_PKG_VERSION"))
}

#[cfg(test)]
mod tests {
    use super::pipeline::{Repeat, Settings, SettingsExt, StreamingEncoder};
    use imgref::ImgVec;
    use rgb::RGBA8;

    fn make_moving_frame(w: usize, h: usize, frame_idx: usize) -> ImgVec<RGBA8> {
        let mut pixels = Vec::with_capacity(w * h);
        for y in 0..h {
            for x in 0..w {
                let r = ((x * 4 + frame_idx * 29) % 256) as u8;
                let g = ((y * 4 + frame_idx * 17) % 256) as u8;
                let b = (((x + y) * 2 + frame_idx * 11) % 256) as u8;
                pixels.push(RGBA8::new(r, g, b, 255));
            }
        }
        ImgVec::new(pixels, w, h)
    }

    #[test]
    fn encodes_valid_animated_gif() {
        let settings = SettingsExt::new(Settings {
            width: Some(64),
            height: Some(48),
            quality: 85,
            fast: false,
            repeat: Repeat::Infinite,
        })
        .unwrap();

        let mut enc = StreamingEncoder::new(settings).unwrap();
        for i in 0..10 {
            let frame = make_moving_frame(64, 48, i);
            enc.push_frame(frame, i as f64 / 10.0).unwrap();
        }
        let bytes = enc.finish().unwrap();

        assert!(bytes.len() > 100, "GIF output unexpectedly small: {}", bytes.len());
        assert_eq!(&bytes[..6], b"GIF89a", "Missing GIF89a header");
        assert_eq!(*bytes.last().unwrap(), 0x3B, "Missing GIF trailer byte");
    }

    #[test]
    fn lower_quality_produces_smaller_gif() {
        let encode_with_quality = |q: u8| -> Vec<u8> {
            let settings = SettingsExt::new(Settings {
                width: Some(96),
                height: Some(72),
                quality: q,
                fast: false,
                repeat: Repeat::Infinite,
            })
            .unwrap();
            let mut enc = StreamingEncoder::new(settings).unwrap();
            for i in 0..12 {
                enc.push_frame(make_moving_frame(96, 72, i), i as f64 / 12.0)
                    .unwrap();
            }
            enc.finish().unwrap()
        };

        let high_q = encode_with_quality(100);
        let low_q = encode_with_quality(40);
        assert_eq!(&high_q[..6], b"GIF89a");
        assert_eq!(&low_q[..6], b"GIF89a");
        assert!(
            low_q.len() < high_q.len(),
            "Expected quality 40 ({}) to be smaller than quality 100 ({})",
            low_q.len(),
            high_q.len()
        );
    }

    #[test]
    fn handles_resize_and_identical_frames() {
        let settings = SettingsExt::new(Settings {
            width: Some(40),
            height: None,
            quality: 80,
            fast: false,
            repeat: Repeat::Finite(2),
        })
        .unwrap();

        let mut enc = StreamingEncoder::new(settings).unwrap();
        let static_frame = make_moving_frame(80, 60, 0);
        for i in 0..4 {
            enc.push_frame(static_frame.clone(), i as f64 / 8.0).unwrap();
        }
        let bytes = enc.finish().unwrap();
        assert_eq!(&bytes[..6], b"GIF89a");
        assert_eq!(*bytes.last().unwrap(), 0x3B);
        // Logical screen descriptor width/height are little-endian u16 at offsets 6..10
        let gif_w = u16::from_le_bytes([bytes[6], bytes[7]]);
        let gif_h = u16::from_le_bytes([bytes[8], bytes[9]]);
        assert_eq!((gif_w, gif_h), (40, 30));
    }

    #[test]
    fn handles_two_frame_minimum() {
        let settings = SettingsExt::new(Settings::default()).unwrap();
        let mut enc = StreamingEncoder::new(settings).unwrap();
        enc.push_frame(make_moving_frame(32, 32, 0), 0.0).unwrap();
        enc.push_frame(make_moving_frame(32, 32, 1), 0.1).unwrap();
        let bytes = enc.finish().unwrap();
        assert_eq!(&bytes[..6], b"GIF89a");
        assert_eq!(*bytes.last().unwrap(), 0x3B);
    }

    #[test]
    fn rejects_empty_encoder() {
        let settings = SettingsExt::new(Settings::default()).unwrap();
        let enc = StreamingEncoder::new(settings).unwrap();
        assert!(enc.finish().is_err());
    }

    #[test]
    fn encodes_infinite_loop_and_play_once_correctly() {
        const NETSCAPE_MAGIC: &[u8] = b"NETSCAPE2.0";
        const NETSCAPE_INFINITE: &[u8] = b"\x21\xFF\x0BNETSCAPE2.0\x03\x01\x00\x00\x00";

        let encode_with_repeat = |repeat: Repeat| -> Vec<u8> {
            let settings = SettingsExt::new(Settings {
                width: Some(32),
                height: Some(32),
                quality: 80,
                fast: false,
                repeat,
            })
            .unwrap();
            let mut enc = StreamingEncoder::new(settings).unwrap();
            enc.push_frame(make_moving_frame(32, 32, 0), 0.0).unwrap();
            enc.push_frame(make_moving_frame(32, 32, 1), 0.1).unwrap();
            enc.finish().unwrap()
        };

        let looping = encode_with_repeat(Repeat::Infinite);
        assert!(
            looping
                .windows(NETSCAPE_INFINITE.len())
                .any(|w| w == NETSCAPE_INFINITE),
            "Expected Repeat::Infinite GIF to contain NETSCAPE2.0 infinite loop extension"
        );

        let play_once = encode_with_repeat(Repeat::Finite(0));
        assert!(
            !play_once
                .windows(NETSCAPE_MAGIC.len())
                .any(|w| w == NETSCAPE_MAGIC),
            "Expected Repeat::Finite(0) GIF to omit NETSCAPE2.0 loop extension so it plays once"
        );
    }
}
