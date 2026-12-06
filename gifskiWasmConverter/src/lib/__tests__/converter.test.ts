import { describe, expect, it } from 'vitest';
import {
  computeFrameCount,
  deriveComplexityFactor,
  estimateGifSize,
  type CalibrationSample,
} from '../estimator';
import {
  computeOutputDimensions,
  formatBytes,
  formatDuration,
  REPEAT_INFINITE,
  REPEAT_ONCE,
  repeatCountForLoop,
  sanitizeGifFilename,
} from '../format';

describe('format utilities', () => {
  it('formats byte counts cleanly', () => {
    expect(formatBytes(0)).toBe('0\u00A0B');
    expect(formatBytes(512)).toBe('512\u00A0B');
    expect(formatBytes(1536)).toBe('1.5\u00A0KB');
    expect(formatBytes(250 * 1024)).toBe('250\u00A0KB');
    expect(formatBytes(2.45 * 1024 * 1024)).toBe('2.45\u00A0MB');
    expect(formatBytes(14.3 * 1024 * 1024)).toBe('14.3\u00A0MB');
  });

  it('formats durations cleanly', () => {
    expect(formatDuration(3.45)).toBe('3.5s');
    expect(formatDuration(72)).toBe('1:12');
    expect(formatDuration(65)).toBe('1:05');
  });

  it('computes aspect-preserving dimensions clamped to source', () => {
    expect(computeOutputDimensions(1920, 1080, 480)).toEqual({ width: 480, height: 270 });
    expect(computeOutputDimensions(640, 360, 1000)).toEqual({ width: 640, height: 360 });
    expect(computeOutputDimensions(1920, 1080, 2000)).toEqual({ width: 1280, height: 720 });
  });

  it('maps loop toggle to GifskiEncoder repeat counts', () => {
    expect(repeatCountForLoop(true)).toBe(REPEAT_INFINITE);
    expect(repeatCountForLoop(false)).toBe(REPEAT_ONCE);
  });

  it('sanitizes untrusted video filenames against traversal and special chars', () => {
    expect(sanitizeGifFilename('holiday clip (final).mp4')).toBe('holiday-clip-final.gif');
    expect(sanitizeGifFilename('../../etc/passwd.mov')).toBe('passwd.gif');
    expect(sanitizeGifFilename('C:\\Users\\alice\\..\\secret<script>.webm')).toBe('secret-script.gif');
    expect(sanitizeGifFilename('...')).toBe('animation.gif');
  });
});

describe('GIF size estimator', () => {
  it('scales monotonically with resolution, frame rate, and quality', () => {
    const base = estimateGifSize({
      width: 480,
      height: 270,
      fps: 12,
      durationSec: 5,
      quality: 80,
    });

    const higherRes = estimateGifSize({
      width: 720,
      height: 406,
      fps: 12,
      durationSec: 5,
      quality: 80,
    });

    const higherFps = estimateGifSize({
      width: 480,
      height: 270,
      fps: 24,
      durationSec: 5,
      quality: 80,
    });

    const lowerQuality = estimateGifSize({
      width: 480,
      height: 270,
      fps: 12,
      durationSec: 5,
      quality: 45,
    });

    expect(higherRes.bytes).toBeGreaterThan(base.bytes);
    expect(higherFps.bytes).toBeGreaterThan(base.bytes);
    expect(lowerQuality.bytes).toBeLessThan(base.bytes);
    expect(base.lowBytes).toBeLessThan(base.bytes);
    expect(base.highBytes).toBeGreaterThan(base.bytes);
    expect(base.calibrated).toBe(false);
  });

  it('adapts to real WASM probe calibration for simple vs complex clips', () => {
    const simpleProbe: CalibrationSample = {
      width: 320,
      height: 180,
      fps: 12,
      quality: 80,
      frameCount: 6,
      encodedBytes: 18_000,
    };

    const complexProbe: CalibrationSample = {
      width: 320,
      height: 180,
      fps: 12,
      quality: 80,
      frameCount: 6,
      encodedBytes: 240_000,
    };

    expect(deriveComplexityFactor(complexProbe)).toBeGreaterThan(
      deriveComplexityFactor(simpleProbe),
    );

    const estSimple = estimateGifSize(
      { width: 480, height: 270, fps: 12, durationSec: 4, quality: 80 },
      simpleProbe,
    );
    const estComplex = estimateGifSize(
      { width: 480, height: 270, fps: 12, durationSec: 4, quality: 80 },
      complexProbe,
    );

    expect(estSimple.calibrated).toBe(true);
    expect(estComplex.bytes).toBeGreaterThan(estSimple.bytes * 4);
    expect(computeFrameCount(4, 12)).toBe(48);
  });
});
