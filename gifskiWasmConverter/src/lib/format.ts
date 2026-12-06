export interface OutputDimensions {
  width: number;
  height: number;
}

export const MIN_OUTPUT_WIDTH = 128;
export const MAX_OUTPUT_WIDTH = 1280;
export const MIN_FPS = 4;
export const MAX_FPS = 30;
export const MIN_QUALITY = 30;
export const MAX_QUALITY = 100;
export const REPEAT_INFINITE = -1;
export const REPEAT_ONCE = 0;

/**
 * Convert the UI loop toggle into the GifskiEncoder repeat parameter:
 * `-1` writes an infinite NETSCAPE2.0 loop extension; `0` omits it so the GIF plays once.
 */
export function repeatCountForLoop(loop: boolean): number {
  return loop ? REPEAT_INFINITE : REPEAT_ONCE;
}

/**
 * Format byte count into human-readable decimal/binary-friendly units (B, KB, MB).
 */
export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) {
    return '0\u00A0B';
  }
  if (bytes < 1024) {
    return `${Math.round(bytes)}\u00A0B`;
  }
  const kb = bytes / 1024;
  if (kb < 1024) {
    return kb < 100 ? `${kb.toFixed(1)}\u00A0KB` : `${Math.round(kb)}\u00A0KB`;
  }
  const mb = kb / 1024;
  return mb < 10 ? `${mb.toFixed(2)}\u00A0MB` : `${mb.toFixed(1)}\u00A0MB`;
}

/**
 * Format duration in seconds into concise readable form (e.g. "4.2s" or "1:08").
 */
export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0.0s';
  }
  if (seconds < 60) {
    return `${seconds.toFixed(1)}s`;
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

/**
 * Compute aspect-ratio-preserving output dimensions clamped to source size and safety bounds.
 */
export function computeOutputDimensions(
  sourceWidth: number,
  sourceHeight: number,
  requestedWidth: number,
): OutputDimensions {
  const safeSrcW = Math.max(16, Math.round(sourceWidth));
  const safeSrcH = Math.max(16, Math.round(sourceHeight));
  const maxWidth = Math.min(safeSrcW, MAX_OUTPUT_WIDTH);
  const minWidth = Math.min(MIN_OUTPUT_WIDTH, maxWidth);

  const clampedW = Math.max(minWidth, Math.min(maxWidth, Math.round(requestedWidth)));
  const rawHeight = (safeSrcH * clampedW) / safeSrcW;
  // Round height to an even number when >= 2 for cleaner resampling, staying within [16, safeSrcH]
  const evenHeight = Math.max(16, Math.min(safeSrcH, Math.round(rawHeight / 2) * 2 || 2));

  return {
    width: clampedW,
    height: evenHeight,
  };
}

/**
 * Derive a safe, sanitized .gif download filename from an uploaded video filename.
 * Strips directory paths (Unix and Windows) and restricts characters to an allow-list.
 */
export function sanitizeGifFilename(originalName: string): string {
  const normalized = originalName.replace(/\\/g, '/');
  const basename = normalized.slice(normalized.lastIndexOf('/') + 1);
  const dotIndex = basename.lastIndexOf('.');
  const stem = dotIndex > 0 ? basename.slice(0, dotIndex) : basename;

  const cleaned = stem
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);

  return `${cleaned || 'animation'}.gif`;
}
