/**
 * Dedicated ES Module Web Worker for Kokoro-82M WebGPU/WASM neural speech synthesis.
 * Running phonemization (eSpeak-NG WASM) and ONNX Runtime inference on this worker thread
 * keeps the Offscreen Document's main audio thread 100% unblocked so Pause, Resume,
 * Seek, and live Speed changes respond instantaneously (<1ms) with zero audio stutter.
 */

import {
  KokoroWebGPUEngine,
  probeWebGPUAndStorage,
  inspectModelCache,
  purgeModelCache,
} from './shared/kokoro-engine.js';

const ortBaseUrl = new URL('./ort/', self.location.href).href;
const voicesBaseUrl = new URL('./voices/', self.location.href).href;

const engine = new KokoroWebGPUEngine({
  ortBaseUrl,
  voicesBaseUrl,
  onProgress: (progress) => {
    self.postMessage({
      type: 'WORKER_EVENT',
      event: 'DOWNLOAD_PROGRESS',
      progress,
    });
  },
  onStatusChange: (status) => {
    self.postMessage({
      type: 'WORKER_EVENT',
      event: 'ENGINE_STATUS',
      status,
    });
  },
});

self.onmessage = async (event) => {
  const data = event.data;
  if (!data || !data.action) return;

  const { id, action, payload = {} } = data;

  try {
    switch (action) {
      case 'PROBE_ENV': {
        const [hardwareInfo, cacheStatus] = await Promise.all([
          probeWebGPUAndStorage(),
          inspectModelCache(payload.dtype || 'fp32'),
        ]);
        self.postMessage({
          type: 'WORKER_RESPONSE',
          id,
          ok: true,
          result: { hardwareInfo, cacheStatus },
        });
        break;
      }

      case 'INSPECT_CACHE': {
        const cacheStatus = await inspectModelCache(payload.dtype || 'fp32');
        self.postMessage({
          type: 'WORKER_RESPONSE',
          id,
          ok: true,
          result: { cacheStatus },
        });
        break;
      }

      case 'PRELOAD_MODEL': {
        await engine.ensureLoaded({
          dtype: payload.dtype || 'fp32',
          device: payload.device || 'webgpu',
        });
        const cacheStatus = await inspectModelCache(payload.dtype || 'fp32');
        self.postMessage({
          type: 'WORKER_RESPONSE',
          id,
          ok: true,
          result: {
            cacheStatus,
            loadedDevice: engine.loadedDevice,
            loadedDtype: engine.loadedDtype,
          },
        });
        break;
      }

      case 'CLEAR_CACHE': {
        await purgeModelCache();
        engine.model = null;
        engine.tokenizer = null;
        engine.loadedDtype = null;
        engine.loadedDevice = null;
        const cacheStatus = await inspectModelCache(payload.dtype || 'fp32');
        self.postMessage({
          type: 'WORKER_RESPONSE',
          id,
          ok: true,
          result: { cacheStatus },
        });
        break;
      }

      case 'SYNTHESIZE': {
        const res = await engine.synthesizeSentence(payload.text || '', payload.options || {});
        const rawSamples =
          res.samples instanceof Float32Array ? res.samples : new Float32Array(res.samples || 0);
        // Ensure a standalone ArrayBuffer for zero-copy transfer
        const transferableSamples =
          rawSamples.byteOffset === 0 && rawSamples.byteLength === rawSamples.buffer.byteLength
            ? rawSamples
            : new Float32Array(rawSamples);
        const samplesBuffer = transferableSamples.buffer;

        self.postMessage(
          {
            type: 'WORKER_RESPONSE',
            id,
            ok: true,
            result: {
              samplesBuffer,
              sampleRate: res.sampleRate,
              synthesizedSpeed: res.synthesizedSpeed,
              phonemes: res.phonemes,
              inferenceMs: res.inferenceMs,
              audioDurationSec: res.audioDurationSec,
              rtf: res.rtf,
              loadedDevice: engine.loadedDevice,
              loadedDtype: engine.loadedDtype,
            },
          },
          [samplesBuffer]
        );
        break;
      }

      default:
        self.postMessage({
          type: 'WORKER_RESPONSE',
          id,
          ok: false,
          error: `Unknown worker action: ${action}`,
        });
    }
  } catch (err) {
    self.postMessage({
      type: 'WORKER_RESPONSE',
      id,
      ok: false,
      error: err && err.message ? err.message : 'Worker synthesis operation failed',
    });
  }
};
