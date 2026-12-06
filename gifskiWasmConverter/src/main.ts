import {
  computeFrameCount,
  estimateGifSize,
  type CalibrationSample,
} from './lib/estimator';
import {
  computeOutputDimensions,
  formatBytes,
  formatDuration,
  MAX_OUTPUT_WIDTH,
  MIN_OUTPUT_WIDTH,
  repeatCountForLoop,
  sanitizeGifFilename,
} from './lib/format';
import { extractVideoFrames } from './lib/frame-extractor';
import { GifskiWorkerClient } from './lib/worker-client';

if (!('switch' in HTMLInputElement.prototype)) {
  void import('input-switch-polyfill');
}

interface LoadedVideo {
  file: File;
  url: string;
  width: number;
  height: number;
  durationSec: number;
}

interface GeneratedGif {
  url: string;
  blob: Blob;
  bytes: number;
  width: number;
  height: number;
  fps: number;
  quality: number;
  loop: boolean;
  frameCount: number;
  filename: string;
}

const MAX_UPLOAD_BYTES = 512 * 1024 * 1024; // 512 MB safety ceiling for local browser decoding
const MAX_GIF_FRAMES = 900; // Guardrail against accidental multi-minute 30fps OOM encodes
const LARGE_GIF_WARNING_BYTES = 10 * 1024 * 1024; // 10 MB sharing hint

function mustGetElement<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Missing required DOM element #${id}`);
  }
  return el as T;
}

const ui = {
  errorBanner: mustGetElement<HTMLDivElement>('error-banner'),
  errorText: mustGetElement<HTMLParagraphElement>('error-text'),
  uploadSection: mustGetElement<HTMLElement>('upload-section'),
  dropzone: mustGetElement<HTMLLabelElement>('dropzone'),
  videoInput: mustGetElement<HTMLInputElement>('video-input'),

  workspaceSection: mustGetElement<HTMLElement>('workspace-section'),
  fileName: mustGetElement<HTMLSpanElement>('file-name'),
  fileMeta: mustGetElement<HTMLSpanElement>('file-meta'),
  changeVideoBtn: mustGetElement<HTMLButtonElement>('change-video-btn'),

  stageHeading: mustGetElement<HTMLHeadingElement>('stage-heading'),
  previewToggle: mustGetElement<HTMLDivElement>('preview-toggle'),
  showSourceBtn: mustGetElement<HTMLButtonElement>('show-source-btn'),
  showGifBtn: mustGetElement<HTMLButtonElement>('show-gif-btn'),
  mediaFrame: document.querySelector<HTMLDivElement>('.media-frame')!,
  sourceVideo: mustGetElement<HTMLVideoElement>('source-video'),
  resultGif: mustGetElement<HTMLImageElement>('result-gif'),
  stageCaption: mustGetElement<HTMLParagraphElement>('stage-caption'),
  replayGifBtn: mustGetElement<HTMLButtonElement>('replay-gif-btn'),

  estimateCard: mustGetElement<HTMLDivElement>('estimate-card'),
  estimateLabel: mustGetElement<HTMLSpanElement>('estimate-label'),
  estimateBadge: mustGetElement<HTMLSpanElement>('estimate-badge'),
  estimateSize: mustGetElement<HTMLOutputElement>('estimate-size'),
  estimateRange: mustGetElement<HTMLSpanElement>('estimate-range'),
  estimateDetails: mustGetElement<HTMLParagraphElement>('estimate-details'),
  sizeNote: mustGetElement<HTMLParagraphElement>('size-note'),

  widthSlider: mustGetElement<HTMLInputElement>('width-slider'),
  widthOutput: mustGetElement<HTMLOutputElement>('width-output'),
  resolutionPresets: mustGetElement<HTMLDivElement>('resolution-presets'),

  fpsSlider: mustGetElement<HTMLInputElement>('fps-slider'),
  fpsOutput: mustGetElement<HTMLOutputElement>('fps-output'),

  qualitySlider: mustGetElement<HTMLInputElement>('quality-slider'),
  qualityOutput: mustGetElement<HTMLOutputElement>('quality-output'),

  loopToggle: mustGetElement<HTMLInputElement>('loop-toggle'),
  loopStatus: mustGetElement<HTMLSpanElement>('loop-status'),

  progressPanel: mustGetElement<HTMLDivElement>('progress-panel'),
  progressLabel: mustGetElement<HTMLLabelElement>('progress-label'),
  progressStat: mustGetElement<HTMLSpanElement>('progress-stat'),
  encodeProgress: mustGetElement<HTMLProgressElement>('encode-progress'),
  progressDetail: mustGetElement<HTMLParagraphElement>('progress-detail'),

  convertBtn: mustGetElement<HTMLButtonElement>('convert-btn'),
  cancelBtn: mustGetElement<HTMLButtonElement>('cancel-btn'),
  downloadBtn: mustGetElement<HTMLAnchorElement>('download-btn'),
  reconvertBtn: mustGetElement<HTMLButtonElement>('reconvert-btn'),

  statusAnnouncer: mustGetElement<HTMLDivElement>('status-announcer'),
};

const workerClient = new GifskiWorkerClient();

let currentVideo: LoadedVideo | null = null;
let currentGif: GeneratedGif | null = null;
let calibrationSample: CalibrationSample | null = null;
let calibrationAbort: AbortController | null = null;
let encodeAbort: AbortController | null = null;
let isEncoding = false;
let isCalibrating = false;
let showingGifPreview = false;

function announce(message: string): void {
  ui.statusAnnouncer.textContent = '';
  requestAnimationFrame(() => {
    ui.statusAnnouncer.textContent = message;
  });
}

function showError(message: string): void {
  ui.errorText.textContent = message;
  ui.errorBanner.hidden = false;
}

function clearError(): void {
  ui.errorText.textContent = '';
  ui.errorBanner.hidden = true;
}

/**
 * Sync slider CSS custom properties for cross-browser active track fill (Safari & Chromium)
 * and update aria-valuetext for assistive technologies.
 */
function syncSliderVisual(slider: HTMLInputElement, ariaValueText: string): void {
  slider.style.setProperty('--attr-min', slider.min || '0');
  slider.style.setProperty('--attr-max', slider.max || '100');
  slider.style.setProperty('--control-value', slider.value);
  slider.setAttribute('aria-valuetext', ariaValueText);
}

function getCurrentSettings(): {
  width: number;
  height: number;
  fps: number;
  quality: number;
  loop: boolean;
} {
  const fps = Number(ui.fpsSlider.value);
  const quality = Number(ui.qualitySlider.value);
  const loop = ui.loopToggle.checked;
  if (!currentVideo) {
    return { width: 480, height: 270, fps, quality, loop };
  }
  const dims = computeOutputDimensions(
    currentVideo.width,
    currentVideo.height,
    Number(ui.widthSlider.value),
  );
  return {
    width: dims.width,
    height: dims.height,
    fps,
    quality,
    loop,
  };
}

function gifMatchesCurrentSettings(): boolean {
  if (!currentGif) return false;
  const s = getCurrentSettings();
  return (
    currentGif.width === s.width &&
    currentGif.height === s.height &&
    currentGif.fps === s.fps &&
    currentGif.quality === s.quality &&
    currentGif.loop === s.loop
  );
}

function setControlsDisabled(disabled: boolean): void {
  ui.widthSlider.disabled = disabled;
  ui.fpsSlider.disabled = disabled;
  ui.qualitySlider.disabled = disabled;
  ui.loopToggle.disabled = disabled;
  ui.changeVideoBtn.disabled = disabled;
  for (const btn of ui.resolutionPresets.querySelectorAll<HTMLButtonElement>('button')) {
    btn.disabled = disabled;
  }
}

function updatePresetHighlight(selectedWidth: number): void {
  for (const btn of ui.resolutionPresets.querySelectorAll<HTMLButtonElement>('button')) {
    const presetWidth = Number(btn.dataset.width);
    btn.setAttribute('aria-pressed', String(presetWidth === selectedWidth));
  }
}

function renderResolutionPresets(sourceWidth: number): void {
  const maxW = Math.min(sourceWidth, MAX_OUTPUT_WIDTH);
  const candidates = [320, 480, 640, 800].filter((w) => w >= MIN_OUTPUT_WIDTH && w < maxW);
  const widths = [...candidates, maxW];

  const fragment = document.createDocumentFragment();
  for (const w of widths) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'preset-btn';
    btn.dataset.width = String(w);
    btn.textContent = w === maxW && maxW === sourceWidth ? `Original (${w}px)` : `${w}px`;
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => {
      if (isEncoding) return;
      ui.widthSlider.value = String(w);
      updateControlsAndEstimate();
    });
    fragment.appendChild(btn);
  }
  ui.resolutionPresets.replaceChildren(fragment);
}

function replayGeneratedGif(): void {
  if (!currentGif) return;
  const nextUrl = URL.createObjectURL(currentGif.blob);
  const prevUrl = currentGif.url;
  currentGif.url = nextUrl;
  ui.resultGif.src = nextUrl;
  ui.downloadBtn.href = nextUrl;
  URL.revokeObjectURL(prevUrl);
}

function updatePreviewVisibility(): void {
  if (!currentVideo) return;

  if (currentGif && showingGifPreview) {
    ui.sourceVideo.pause();
    ui.sourceVideo.hidden = true;
    ui.resultGif.hidden = false;
    ui.showSourceBtn.setAttribute('aria-pressed', 'false');
    ui.showGifBtn.setAttribute('aria-pressed', 'true');
    ui.stageHeading.textContent = 'Generated GIF';
    const loopLabel = currentGif.loop ? 'Loops' : 'Plays\u00A0once';
    ui.stageCaption.textContent = `${currentGif.width}\u00A0×\u00A0${currentGif.height}\u00A0px · ${currentGif.fps}\u00A0fps · ${currentGif.frameCount}\u00A0frames · ${loopLabel} · ${formatBytes(currentGif.bytes)}`;
    ui.replayGifBtn.hidden = currentGif.loop;
  } else {
    ui.resultGif.hidden = true;
    ui.sourceVideo.hidden = false;
    ui.showSourceBtn.setAttribute('aria-pressed', 'true');
    ui.showGifBtn.setAttribute('aria-pressed', 'false');
    ui.stageHeading.textContent = 'Source video';
    ui.stageCaption.textContent = `${currentVideo.width}\u00A0×\u00A0${currentVideo.height}\u00A0px · ${formatDuration(currentVideo.durationSec)} · ${formatBytes(currentVideo.file.size)}`;
    ui.replayGifBtn.hidden = true;
  }
}

function updateActionButtons(): void {
  if (isEncoding) {
    ui.convertBtn.hidden = true;
    ui.downloadBtn.hidden = true;
    ui.reconvertBtn.hidden = true;
    ui.cancelBtn.hidden = false;
    return;
  }

  ui.cancelBtn.hidden = true;

  if (currentGif) {
    const matches = gifMatchesCurrentSettings();
    ui.downloadBtn.hidden = false;
    ui.downloadBtn.href = currentGif.url;
    ui.downloadBtn.download = currentGif.filename;

    if (matches) {
      ui.convertBtn.hidden = true;
      ui.reconvertBtn.hidden = false;
      ui.reconvertBtn.textContent = 'Re-convert';
    } else {
      ui.convertBtn.hidden = false;
      ui.convertBtn.textContent = 'Re-convert with new settings';
      ui.reconvertBtn.hidden = true;
    }
  } else {
    ui.convertBtn.hidden = false;
    ui.convertBtn.textContent = 'Convert to GIF';
    ui.downloadBtn.hidden = true;
    ui.reconvertBtn.hidden = true;
  }
}

function updateControlsAndEstimate(): void {
  if (!currentVideo) return;

  const settings = getCurrentSettings();
  const exactReady = gifMatchesCurrentSettings() && currentGif !== null;

  // Update slider readouts & ARIA valuetext
  ui.widthOutput.textContent = `${settings.width} × ${settings.height} px`;
  syncSliderVisual(ui.widthSlider, `${settings.width} by ${settings.height} pixels`);
  updatePresetHighlight(settings.width);

  const frameCount = computeFrameCount(currentVideo.durationSec, settings.fps);
  ui.fpsOutput.textContent = `${settings.fps} fps`;
  syncSliderVisual(ui.fpsSlider, `${settings.fps} frames per second, ${frameCount} frames`);

  ui.qualityOutput.textContent = String(settings.quality);
  syncSliderVisual(ui.qualitySlider, `Quality ${settings.quality} out of 100`);

  ui.loopStatus.textContent = settings.loop ? 'Loops continuously' : 'Plays once';

  if (exactReady && currentGif) {
    ui.estimateCard.classList.add('is-exact');
    ui.estimateLabel.textContent = 'Generated GIF size';
    ui.estimateBadge.textContent = 'Exact';
    ui.estimateSize.textContent = formatBytes(currentGif.bytes);
    ui.estimateRange.textContent = '';
    ui.estimateDetails.textContent = `${currentGif.width}\u00A0×\u00A0${currentGif.height} · ${currentGif.fps}\u00A0fps · ${currentGif.frameCount}\u00A0frames · Q${currentGif.quality} · ${currentGif.loop ? 'Loops' : 'Plays\u00A0once'}`;
    ui.sizeNote.hidden = true;
  } else {
    const estimate = estimateGifSize(
      {
        width: settings.width,
        height: settings.height,
        fps: settings.fps,
        durationSec: currentVideo.durationSec,
        quality: settings.quality,
      },
      calibrationSample,
    );

    ui.estimateCard.classList.remove('is-exact');
    ui.estimateLabel.textContent = 'Estimated GIF size';
    ui.estimateBadge.textContent = estimate.calibrated
      ? 'Calibrated'
      : isCalibrating
        ? 'Sampling clip…'
        : 'Initial estimate';
    ui.estimateSize.textContent = `~${formatBytes(estimate.bytes)}`;
    ui.estimateRange.textContent = `(${formatBytes(estimate.lowBytes)} – ${formatBytes(estimate.highBytes)})`;
    ui.estimateDetails.textContent = `${settings.width}\u00A0×\u00A0${settings.height} · ${settings.fps}\u00A0fps · ${estimate.frameCount}\u00A0frames · Q${settings.quality} · ${settings.loop ? 'Loops' : 'Plays\u00A0once'}`;

    if (estimate.frameCount > MAX_GIF_FRAMES) {
      ui.sizeNote.textContent = `This clip at ${settings.fps} fps produces ${estimate.frameCount} frames (maximum supported is ${MAX_GIF_FRAMES}). Lower the frame rate to convert.`;
      ui.sizeNote.hidden = false;
    } else if (estimate.bytes > LARGE_GIF_WARNING_BYTES) {
      ui.sizeNote.textContent = 'Large GIF (>10 MB). Lowering resolution or frame rate reduces file size the most.';
      ui.sizeNote.hidden = false;
    } else {
      ui.sizeNote.hidden = true;
    }
  }

  ui.convertBtn.disabled = frameCount > MAX_GIF_FRAMES;
  updateActionButtons();
}

function revokeGeneratedGif(): void {
  if (currentGif) {
    URL.revokeObjectURL(currentGif.url);
    currentGif = null;
  }
  ui.resultGif.removeAttribute('src');
  ui.previewToggle.hidden = true;
  ui.replayGifBtn.hidden = true;
  showingGifPreview = false;
}

function cancelCalibration(): void {
  if (calibrationAbort) {
    calibrationAbort.abort();
    calibrationAbort = null;
  }
  isCalibrating = false;
}

/**
 * Run a fast background WASM probe on 6 consecutive frames sampled from the loaded video.
 * Measures the clip's real visual/motion compressibility so slider size estimates stay accurate.
 */
async function runBackgroundCalibration(video: LoadedVideo): Promise<void> {
  cancelCalibration();
  const controller = new AbortController();
  calibrationAbort = controller;
  isCalibrating = true;
  updateControlsAndEstimate();

  const probeFps = 12;
  const probeQuality = 80;
  const probeDims = computeOutputDimensions(video.width, video.height, Math.min(256, video.width));
  const maxProbeFrames = Math.min(6, Math.max(2, Math.floor(video.durationSec * probeFps)));

  // Sample a consecutive burst starting ~25% into the video (avoiding black fade-ins at t=0)
  const burstDuration = (maxProbeFrames - 1) / probeFps;
  const startTime = Math.max(0, Math.min(video.durationSec * 0.25, video.durationSec - burstDuration - 0.05));
  const timestamps: number[] = [];
  for (let i = 0; i < maxProbeFrames; i += 1) {
    timestamps.push(Math.min(video.durationSec - 0.002, startTime + i / probeFps));
  }

  try {
    await workerClient.start({
      width: probeDims.width,
      height: probeDims.height,
      quality: probeQuality,
      fast: false,
      repeat: -1,
    });

    await extractVideoFrames({
      videoUrl: video.url,
      width: probeDims.width,
      height: probeDims.height,
      timestamps,
      signal: controller.signal,
      onFrame: async (frame) => {
        if (controller.signal.aborted) return;
        await workerClient.addFrame(
          frame.index,
          frame.rgbaBuffer,
          frame.width,
          frame.height,
          frame.index / probeFps,
        );
      },
    });

    if (controller.signal.aborted) return;
    const probeBytes = await workerClient.finish();

    if (controller.signal.aborted || currentVideo?.url !== video.url) {
      return;
    }

    calibrationSample = {
      width: probeDims.width,
      height: probeDims.height,
      fps: probeFps,
      quality: probeQuality,
      frameCount: timestamps.length,
      encodedBytes: probeBytes.byteLength,
    };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return;
    }
    // Non-fatal: keep default analytical estimator if probe fails
  } finally {
    if (calibrationAbort === controller) {
      calibrationAbort = null;
      isCalibrating = false;
      updateControlsAndEstimate();
    }
  }
}

async function handleVideoFile(file: File): Promise<void> {
  clearError();

  if (!file.type.startsWith('video/') && !/\.(mp4|webm|mov|m4v|ogv|ogg)$/i.test(file.name)) {
    showError('Please choose a video file (MP4, WebM, or MOV).');
    return;
  }

  if (file.size === 0) {
    showError('The selected file is empty.');
    return;
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    showError(`This video exceeds the ${formatBytes(MAX_UPLOAD_BYTES)} browser processing limit.`);
    return;
  }

  cancelCalibration();
  if (isEncoding) {
    encodeAbort?.abort();
    workerClient.cancel();
    isEncoding = false;
  }
  revokeGeneratedGif();
  calibrationSample = null;

  const objectUrl = URL.createObjectURL(file);

  try {
    const metadata = await new Promise<{ width: number; height: number; duration: number }>(
      (resolve, reject) => {
        const probe = document.createElement('video');
        probe.muted = true;
        probe.playsInline = true;
        probe.preload = 'metadata';

        const cleanup = () => {
          probe.removeAttribute('src');
          probe.load();
        };

        probe.addEventListener(
          'loadedmetadata',
          () => {
            const w = probe.videoWidth;
            const h = probe.videoHeight;
            if (!w || !h) {
              cleanup();
              reject(new Error('Could not read video dimensions.'));
              return;
            }
            if (Number.isFinite(probe.duration) && probe.duration > 0) {
              const d = probe.duration;
              cleanup();
              resolve({ width: w, height: h, duration: d });
              return;
            }
            // Some WebM containers omit duration metadata until seeking past the end
            const onResolved = () => {
              const d = probe.duration;
              cleanup();
              if (!Number.isFinite(d) || d <= 0) {
                reject(new Error('Could not determine video duration.'));
                return;
              }
              resolve({ width: w, height: h, duration: d });
            };
            probe.addEventListener('timeupdate', onResolved, { once: true });
            probe.currentTime = 1e7;
          },
          { once: true },
        );

        probe.addEventListener(
          'error',
          () => {
            cleanup();
            reject(new Error('Your browser cannot decode this video format or codec.'));
          },
          { once: true },
        );

        probe.src = objectUrl;
      },
    );

    if (currentVideo) {
      URL.revokeObjectURL(currentVideo.url);
    }

    currentVideo = {
      file,
      url: objectUrl,
      width: metadata.width,
      height: metadata.height,
      durationSec: metadata.duration,
    };

    // Configure preview video without CLS
    ui.mediaFrame.style.setProperty('--video-aspect', `${metadata.width} / ${metadata.height}`);
    ui.sourceVideo.width = metadata.width;
    ui.sourceVideo.height = metadata.height;
    ui.sourceVideo.src = objectUrl;
    ui.sourceVideo.load();

    // Configure resolution slider cleanly for this video's natural width
    const maxW = Math.min(metadata.width, MAX_OUTPUT_WIDTH);
    const minW = Math.min(MIN_OUTPUT_WIDTH, maxW);
    const defaultW = Math.max(minW, Math.min(maxW, Math.min(480, maxW)));

    ui.widthSlider.min = String(minW);
    ui.widthSlider.max = String(maxW);
    ui.widthSlider.step = maxW % 2 === 0 && minW % 2 === 0 ? '2' : '1';
    ui.widthSlider.value = String(defaultW);

    ui.fpsSlider.value = '12';
    ui.qualitySlider.value = '85';
    ui.loopToggle.checked = true;

    ui.fileName.textContent = file.name;
    ui.fileMeta.textContent = `${metadata.width} × ${metadata.height} px · ${formatDuration(metadata.duration)} · ${formatBytes(file.size)}`;

    renderResolutionPresets(metadata.width);

    ui.uploadSection.hidden = true;
    ui.workspaceSection.hidden = false;
    ui.progressPanel.hidden = true;

    updatePreviewVisibility();
    updateControlsAndEstimate();
    announce(`Loaded video ${file.name}. Adjust resolution, frame rate, quality, or loop setting, then convert to GIF.`);

    // Kick off non-blocking real-WASM calibration probe for this video
    void runBackgroundCalibration(currentVideo);
  } catch (err) {
    URL.revokeObjectURL(objectUrl);
    showError(err instanceof Error ? err.message : 'Unable to load video.');
  }
}

async function convertToGif(): Promise<void> {
  if (!currentVideo || isEncoding) return;

  clearError();
  cancelCalibration();

  const settings = getCurrentSettings();
  const totalFrames = computeFrameCount(currentVideo.durationSec, settings.fps);
  if (totalFrames > MAX_GIF_FRAMES) {
    showError(`Frame count (${totalFrames}) exceeds the ${MAX_GIF_FRAMES}-frame browser safety limit. Lower the frame rate.`);
    return;
  }

  const timestamps: number[] = [];
  for (let i = 0; i < totalFrames; i += 1) {
    const t = Math.min(currentVideo.durationSec - 0.002, i / settings.fps);
    timestamps.push(Math.max(0, t));
  }

  const controller = new AbortController();
  encodeAbort = controller;
  isEncoding = true;
  setControlsDisabled(true);
  updateActionButtons();

  ui.progressPanel.hidden = false;
  ui.progressLabel.textContent = 'Initializing gifski WebAssembly…';
  ui.progressStat.textContent = '';
  ui.progressDetail.textContent = `${settings.width} × ${settings.height} px · ${totalFrames} frames`;
  ui.encodeProgress.removeAttribute('value'); // Indeterminate while initializing WASM

  try {
    await workerClient.start({
      width: settings.width,
      height: settings.height,
      quality: settings.quality,
      fast: false,
      extraEffort: false,
      repeat: repeatCountForLoop(settings.loop),
    });

    ui.encodeProgress.max = totalFrames;
    ui.encodeProgress.value = 0;
    ui.progressLabel.textContent = 'Encoding frames…';

    await extractVideoFrames({
      videoUrl: currentVideo.url,
      width: settings.width,
      height: settings.height,
      timestamps,
      signal: controller.signal,
      onFrame: async (frame) => {
        if (controller.signal.aborted) return;
        const ack = await workerClient.addFrame(
          frame.index,
          frame.rgbaBuffer,
          frame.width,
          frame.height,
          frame.index / settings.fps,
        );

        const doneCount = frame.index + 1;
        const pct = Math.min(99, Math.round((doneCount / totalFrames) * 100));
        ui.encodeProgress.value = doneCount;
        ui.progressStat.textContent = `${pct}%`;
        ui.progressDetail.textContent =
          ack.writtenBytes > 0
            ? `Frame ${doneCount} of ${totalFrames} · ${formatBytes(ack.writtenBytes)} written`
            : `Frame ${doneCount} of ${totalFrames} · analyzing motion…`;
      },
    });

    if (controller.signal.aborted) return;

    ui.progressLabel.textContent = 'Finalizing GIF palette & trailer…';
    ui.progressStat.textContent = '99%';
    const gifBytes = await workerClient.finish();

    if (controller.signal.aborted) return;

    const blob = new Blob([gifBytes.buffer as ArrayBuffer], { type: 'image/gif' });
    const gifUrl = URL.createObjectURL(blob);
    const filename = sanitizeGifFilename(currentVideo.file.name);

    revokeGeneratedGif();
    currentGif = {
      url: gifUrl,
      blob,
      bytes: gifBytes.byteLength,
      width: settings.width,
      height: settings.height,
      fps: settings.fps,
      quality: settings.quality,
      loop: settings.loop,
      frameCount: totalFrames,
      filename,
    };

    // Upgrade calibration anchor with exact full-video result for future knob adjustments
    calibrationSample = {
      width: settings.width,
      height: settings.height,
      fps: settings.fps,
      quality: settings.quality,
      frameCount: totalFrames,
      encodedBytes: gifBytes.byteLength,
    };

    ui.resultGif.width = settings.width;
    ui.resultGif.height = settings.height;
    ui.resultGif.src = gifUrl;
    ui.previewToggle.hidden = false;
    showingGifPreview = true;

    ui.encodeProgress.value = totalFrames;
    ui.progressStat.textContent = '100%';
    ui.progressPanel.hidden = true;

    updatePreviewVisibility();
    updateControlsAndEstimate();
    announce(
      `GIF ready (${settings.loop ? 'loops continuously' : 'plays once'}). Final size is ${formatBytes(gifBytes.byteLength)}. You can now download ${filename}.`,
    );
  } catch (err) {
    ui.progressPanel.hidden = true;
    if (err instanceof DOMException && err.name === 'AbortError') {
      announce('GIF conversion canceled.');
    } else {
      showError(err instanceof Error ? err.message : 'GIF conversion failed.');
    }
  } finally {
    if (encodeAbort === controller) {
      encodeAbort = null;
    }
    isEncoding = false;
    setControlsDisabled(false);
    updateActionButtons();
  }
}

function wireEvents(): void {
  // File picker
  ui.videoInput.addEventListener('change', () => {
    const file = ui.videoInput.files?.[0];
    if (file) {
      void handleVideoFile(file);
    }
    ui.videoInput.value = '';
  });

  // Drag & drop on dropzone
  const setDragState = (active: boolean) => {
    ui.dropzone.classList.toggle('is-dragover', active);
  };

  ui.dropzone.addEventListener('dragenter', (e) => {
    e.preventDefault();
    setDragState(true);
  });
  ui.dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    setDragState(true);
  });
  ui.dropzone.addEventListener('dragleave', (e) => {
    if (!ui.dropzone.contains(e.relatedTarget as Node | null)) {
      setDragState(false);
    }
  });
  ui.dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    setDragState(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      void handleVideoFile(file);
    }
  });

  // Allow dropping a new video anywhere on the paper sheet
  ui.workspaceSection.addEventListener('dragover', (e) => {
    e.preventDefault();
  });
  ui.workspaceSection.addEventListener('drop', (e) => {
    e.preventDefault();
    if (isEncoding) return;
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      void handleVideoFile(file);
    }
  });

  ui.changeVideoBtn.addEventListener('click', () => {
    if (isEncoding) return;
    ui.videoInput.click();
  });

  // Sliders & switch update estimate and action state synchronously
  ui.widthSlider.addEventListener('input', updateControlsAndEstimate);
  ui.fpsSlider.addEventListener('input', updateControlsAndEstimate);
  ui.qualitySlider.addEventListener('input', updateControlsAndEstimate);
  ui.loopToggle.addEventListener('change', updateControlsAndEstimate);

  // Preview mode toggle & non-looping replay
  ui.showSourceBtn.addEventListener('click', () => {
    showingGifPreview = false;
    updatePreviewVisibility();
  });
  ui.showGifBtn.addEventListener('click', () => {
    if (!currentGif) return;
    const switchingBack = !showingGifPreview;
    showingGifPreview = true;
    if (switchingBack && !currentGif.loop) {
      replayGeneratedGif();
    }
    updatePreviewVisibility();
  });
  ui.replayGifBtn.addEventListener('click', () => {
    replayGeneratedGif();
  });

  // Encode / cancel / re-convert
  ui.convertBtn.addEventListener('click', () => {
    void convertToGif();
  });
  ui.reconvertBtn.addEventListener('click', () => {
    void convertToGif();
  });
  ui.cancelBtn.addEventListener('click', () => {
    encodeAbort?.abort();
    workerClient.cancel();
  });

  // Cleanup object URLs on page unload
  window.addEventListener('beforeunload', () => {
    if (currentVideo) URL.revokeObjectURL(currentVideo.url);
    if (currentGif) URL.revokeObjectURL(currentGif.url);
    workerClient.terminate();
  });
}

// Initialize initial slider custom properties before first interaction
syncSliderVisual(ui.widthSlider, '480 pixels');
syncSliderVisual(ui.fpsSlider, '12 frames per second');
syncSliderVisual(ui.qualitySlider, 'Quality 85 out of 100');
wireEvents();
