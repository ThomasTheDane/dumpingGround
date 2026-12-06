import { MAX_FPS, MAX_QUALITY, MIN_FPS, MIN_QUALITY } from './format';

export interface EstimateParams {
  width: number;
  height: number;
  fps: number;
  durationSec: number;
  quality: number;
}

export interface CalibrationSample {
  width: number;
  height: number;
  fps: number;
  quality: number;
  frameCount: number;
  encodedBytes: number;
}

export interface SizeEstimate {
  bytes: number;
  lowBytes: number;
  highBytes: number;
  frameCount: number;
  calibrated: boolean;
}

const GIF_STREAM_OVERHEAD_BYTES = 48;
const AREA_EXPONENT = 0.88;
const FPS_REDUNDANCY_EXPONENT = -0.24;

// Empirically tuned default complexity constant (bytes per normalized area-fps-quality unit)
// representing typical photographic/screen video before per-video WASM probe calibration finishes.
const DEFAULT_COMPLEXITY_FACTOR = 1.05;

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function paletteOverheadPerFrame(quality: number): number {
  const q = clamp(quality, 1, 100);
  if (q < 50) {
    // Matches gifski's max_colors power-of-two step below quality 50
    const rawColors = Math.max(5, q * 2);
    const pow2 = 1 << Math.ceil(Math.log2(rawColors));
    const colors = Math.min(256, pow2);
    return colors * 3 + 28;
  }
  return 256 * 3 + 28;
}

function qualityPayloadScale(quality: number): number {
  const q = clamp(quality, 1, 100) / 100;
  // Gifski combines imagequant quantization + gifsicle lossy LZW below quality 100
  return 0.24 + 0.76 * Math.pow(q, 1.48);
}

function normalizedFrameUnit(width: number, height: number, fps: number, quality: number): number {
  const area = Math.max(1, width * height);
  const clampedFps = clamp(fps, MIN_FPS, MAX_FPS);
  return (
    Math.pow(area, AREA_EXPONENT) *
    Math.pow(clampedFps, FPS_REDUNDANCY_EXPONENT) *
    qualityPayloadScale(quality)
  );
}

/**
 * Compute total GIF frame count for a clip duration and frame rate.
 */
export function computeFrameCount(durationSec: number, fps: number): number {
  if (!Number.isFinite(durationSec) || durationSec <= 0) {
    return 2;
  }
  const clampedFps = clamp(fps, MIN_FPS, MAX_FPS);
  return Math.max(2, Math.round(durationSec * clampedFps));
}

const FIRST_FRAME_WEIGHT = 0.85;

/**
 * Derive a video-specific complexity constant from an actual Gifski WASM encode sample.
 */
export function deriveComplexityFactor(sample: CalibrationSample): number {
  const frames = Math.max(2, sample.frameCount);
  const palOverhead = paletteOverheadPerFrame(sample.quality);
  const totalFixedOverhead = GIF_STREAM_OVERHEAD_BYTES + frames * palOverhead;

  // Guard against extremely compressible / static clips where total bytes are near fixed overhead
  const netPayloadBytes = Math.max(frames * 64, sample.encodedBytes - totalFixedOverhead);
  // Normalize out the higher cost of frame 0 (no prior background for transparent diffing)
  const payloadPerFrame = netPayloadBytes / (frames + FIRST_FRAME_WEIGHT);
  const unit = normalizedFrameUnit(sample.width, sample.height, sample.fps, sample.quality);

  const rawFactor = payloadPerFrame / Math.max(1, unit);
  return clamp(rawFactor, 0.08, 4.5);
}

/**
 * Estimate output GIF file size (and uncertainty range) for the chosen encoding parameters.
 * When `calibration` is provided from a real WASM sample of the uploaded video, the estimate
 * adapts accurately to the video's visual detail and motion density.
 */
export function estimateGifSize(
  params: EstimateParams,
  calibration: CalibrationSample | null = null,
): SizeEstimate {
  const frameCount = computeFrameCount(params.durationSec, params.fps);
  const quality = clamp(params.quality, MIN_QUALITY, MAX_QUALITY);
  const complexityFactor = calibration
    ? deriveComplexityFactor(calibration)
    : DEFAULT_COMPLEXITY_FACTOR;

  const palOverhead = paletteOverheadPerFrame(quality);
  const payloadPerFrame =
    complexityFactor * normalizedFrameUnit(params.width, params.height, params.fps, quality);

  // First frame cannot use inter-frame transparent diffing so it carries extra weight
  const bytes = Math.round(
    GIF_STREAM_OVERHEAD_BYTES +
      frameCount * palOverhead +
      (frameCount + FIRST_FRAME_WEIGHT) * payloadPerFrame,
  );

  const spread = calibration ? 0.16 : 0.35;
  return {
    bytes,
    lowBytes: Math.max(1024, Math.round(bytes * (1 - spread))),
    highBytes: Math.round(bytes * (1 + spread)),
    frameCount,
    calibrated: calibration !== null,
  };
}
