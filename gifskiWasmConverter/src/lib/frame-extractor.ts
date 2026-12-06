/**
 * Yield to the main thread using scheduler.yield() when supported, falling back to setTimeout(0).
 * Keeps UI interactions (slider drags, cancel clicks) responsive during frame extraction.
 */
async function yieldToMainThread(): Promise<void> {
  const win = window as Window & {
    scheduler?: { yield?: () => Promise<void> };
  };
  if (win.scheduler && typeof win.scheduler.yield === 'function') {
    await win.scheduler.yield();
  } else {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 0);
    });
  }
}

function throwIfAborted(signal?: AbortSignal): void {
  if (signal?.aborted) {
    throw new DOMException('Operation aborted', 'AbortError');
  }
}

/**
 * Load a hidden HTMLVideoElement ready for deterministic frame seeking from an Object URL.
 */
export function loadHiddenVideo(objectUrl: string, signal?: AbortSignal): Promise<HTMLVideoElement> {
  return new Promise((resolve, reject) => {
    throwIfAborted(signal);

    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';

    const cleanup = () => {
      video.removeEventListener('loadeddata', onLoaded);
      video.removeEventListener('error', onError);
      signal?.removeEventListener('abort', onAbort);
    };

    const onLoaded = () => {
      cleanup();
      resolve(video);
    };

    const onError = () => {
      cleanup();
      reject(new Error('This video could not be decoded by your browser.'));
    };

    const onAbort = () => {
      cleanup();
      video.removeAttribute('src');
      video.load();
      reject(new DOMException('Operation aborted', 'AbortError'));
    };

    video.addEventListener('loadeddata', onLoaded, { once: true });
    video.addEventListener('error', onError, { once: true });
    signal?.addEventListener('abort', onAbort, { once: true });

    video.src = objectUrl;
    video.load();
  });
}

/**
 * Deterministically seek a loaded HTMLVideoElement to `targetTime` (seconds).
 */
export function seekVideo(
  video: HTMLVideoElement,
  targetTime: number,
  signal?: AbortSignal,
): Promise<void> {
  return new Promise((resolve, reject) => {
    throwIfAborted(signal);

    const safeDuration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
    const clampedTime = Math.max(0, Math.min(targetTime, Math.max(0, safeDuration - 0.002)));

    if (Math.abs(video.currentTime - clampedTime) < 0.0005 && video.readyState >= 2) {
      requestAnimationFrame(() => resolve());
      return;
    }

    let settled = false;
    const timeoutId = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        cleanup();
        reject(new Error('Timed out while seeking video frame.'));
      }
    }, 8000);

    const cleanup = () => {
      window.clearTimeout(timeoutId);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
      signal?.removeEventListener('abort', onAbort);
    };

    const onSeeked = () => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve();
    };

    const onError = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error('Video frame decoding failed.'));
    };

    const onAbort = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new DOMException('Operation aborted', 'AbortError'));
    };

    video.addEventListener('seeked', onSeeked, { once: true });
    video.addEventListener('error', onError, { once: true });
    signal?.addEventListener('abort', onAbort, { once: true });

    video.currentTime = clampedTime;
  });
}

export interface ExtractedFrame {
  index: number;
  timestampSec: number;
  rgbaBuffer: ArrayBuffer;
  width: number;
  height: number;
}

export interface ExtractOptions {
  videoUrl: string;
  width: number;
  height: number;
  timestamps: number[];
  signal?: AbortSignal;
  onFrame: (frame: ExtractedFrame) => Promise<void>;
}

/**
 * Extract RGBA frames at exact timestamps from `videoUrl`, streaming each frame to `onFrame`
 * and yielding to the main thread within a 50ms budget so the UI never freezes.
 */
export async function extractVideoFrames(options: ExtractOptions): Promise<void> {
  const { videoUrl, width, height, timestamps, signal, onFrame } = options;
  const video = await loadHiddenVideo(videoUrl, signal);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('Could not initialize 2D canvas context.');
  }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  let deadline = performance.now() + 50;

  try {
    for (let i = 0; i < timestamps.length; i += 1) {
      throwIfAborted(signal);
      const t = timestamps[i];
      await seekVideo(video, t, signal);
      throwIfAborted(signal);

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(video, 0, 0, width, height);
      const imageData = ctx.getImageData(0, 0, width, height);

      await onFrame({
        index: i,
        timestampSec: t,
        rgbaBuffer: imageData.data.buffer,
        width,
        height,
      });

      if (performance.now() >= deadline) {
        await yieldToMainThread();
        deadline = performance.now() + 50;
      }
    }
  } finally {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
}
