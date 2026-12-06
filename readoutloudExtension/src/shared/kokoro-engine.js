/**
 * WebGPU & ONNX Runtime Web Neural TTS Engine powered by Kokoro-82M v1.0 and Transformers.js.
 * Features:
 * - Hardware-accelerated WebGPU execution (with automatic WASM SIMD fallback)
 * - Persistent Browser CacheStorage ("transformers-cache" & "kokoro-voices") + StorageManager persistence
 * - Local bundled ONNX Runtime Web WASM/MJS binaries (strict MV3 CSP compliance)
 * - Local bundled & cached 256-dim StyleTTS 2 speaker embeddings with real-time Dual-Voice Blending
 */

import {
  StyleTextToSpeech2Model,
  AutoTokenizer,
  Tensor,
  RawAudio,
  env,
} from '@huggingface/transformers';
import { phonemize } from 'phonemizer';
import { MODEL_ID, VOICE_CATALOG, DTYPE_OPTIONS } from './voices.js';

export const SAMPLE_RATE = 24000;
const STYLE_DIM = 256;
const MAX_PHONEME_LEN = 510;
const TRANSFORMERS_CACHE_NAME = 'transformers-cache';
const VOICES_CACHE_NAME = 'kokoro-voices';

// Configure Transformers.js environment for Chrome Extension Manifest V3
export function configureTransformersEnv(ortBaseUrl) {
  env.allowLocalModels = false;
  env.useBrowserCache = true;
  env.cacheKey = TRANSFORMERS_CACHE_NAME;

  if (env.backends && env.backends.onnx) {
    if (env.backends.onnx.wasm) {
      env.backends.onnx.wasm.proxy = false;
      if (ortBaseUrl) {
        const prefix = ortBaseUrl.endsWith('/') ? ortBaseUrl : `${ortBaseUrl}/`;
        env.backends.onnx.wasm.wasmPaths = {
          mjs: `${prefix}ort-wasm-simd-threaded.asyncify.mjs`,
          wasm: `${prefix}ort-wasm-simd-threaded.asyncify.wasm`,
        };
      }
    }
    if (env.backends.onnx.webgpu) {
      env.backends.onnx.webgpu.powerPreference = 'high-performance';
    }
  }
}

/**
 * Normalizes numbers, currencies, times, and abbreviations before eSpeak-NG phonemization.
 */
function normalizeNumMatch(match) {
  if (match.includes('.')) return match;
  if (match.includes(':')) {
    const [h, m] = match.split(':').map(Number);
    if (m === 0) return `${h} o'clock`;
    if (m < 10) return `${h} oh ${m}`;
    return `${h} ${m}`;
  }
  const year = parseInt(match.slice(0, 4), 10);
  if (year < 1100 || year % 1000 < 10) return match;
  const firstTwo = match.slice(0, 2);
  const lastTwo = parseInt(match.slice(2, 4), 10);
  const plural = match.endsWith('s') ? 's' : '';
  if (year % 1000 >= 100 && year % 1000 <= 999) {
    if (lastTwo === 0) return `${firstTwo} hundred${plural}`;
    if (lastTwo < 10) return `${firstTwo} oh ${lastTwo}${plural}`;
  }
  return `${firstTwo} ${lastTwo}${plural}`;
}

function normalizeCurrency(match) {
  const unit = match[0] === '$' ? 'dollar' : 'pound';
  const body = match.slice(1);
  if (Number.isNaN(Number(body))) return `${body} ${unit}s`;
  if (!body.includes('.')) {
    return `${body} ${unit}${body === '1' ? '' : 's'}`;
  }
  const [whole, dec] = body.split('.');
  const cents = parseInt(dec.padEnd(2, '0'), 10);
  const subUnit =
    match[0] === '$'
      ? cents === 1
        ? 'cent'
        : 'cents'
      : cents === 1
        ? 'penny'
        : 'pence';
  return `${whole} ${unit}${whole === '1' ? '' : 's'} and ${cents} ${subUnit}`;
}

function normalizeDecimal(match) {
  const [whole, dec] = match.split('.');
  return `${whole} point ${dec.split('').join(' ')}`;
}

const PUNCTUATION_CHARS = ';:,.!?¡¿—…"«»“”(){}[]';
const PUNCT_SPLIT_REGEX = new RegExp(
  `(\\s*[${PUNCTUATION_CHARS.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}]+\\s*)+`,
  'g'
);

export function normalizeTextForPhonemizer(rawText) {
  return rawText
    .replace(/[‘’]/g, "'")
    .replace(/«/g, '“')
    .replace(/»/g, '”')
    .replace(/[“”]/g, '"')
    .replace(/\(/g, '«')
    .replace(/\)/g, '»')
    .replace(/[–—]+/g, ' — ')
    .replace(/--+/g, ' — ')
    .replace(/、/g, ', ')
    .replace(/。/g, '. ')
    .replace(/！/g, '! ')
    .replace(/，/g, ', ')
    .replace(/：/g, ': ')
    .replace(/；/g, '; ')
    .replace(/？/g, '? ')
    .replace(/[^\S \n]/g, ' ')
    .replace(/\bD[Rr]\.(?= [A-Z])/g, 'Doctor')
    .replace(/\b(?:Mr\.|MR\.(?= [A-Z]))/g, 'Mister')
    .replace(/\b(?:Ms\.|MS\.(?= [A-Z]))/g, 'Miss')
    .replace(/\b(?:Mrs\.|MRS\.(?= [A-Z]))/g, 'Mrs')
    .replace(/\betc\.(?! [A-Z])/gi, 'etc')
    .replace(/\b(y)eah?\b/gi, "$1e'a")
    .replace(/\d*\.\d+|\b\d{4}s?\b|(?<!:)\b(?:[1-9]|1[0-2]):[0-5]\d\b(?!:)/g, normalizeNumMatch)
    .replace(/(?<=\d),(?=\d)/g, '')
    .replace(
      /[$£]\d+(?:\.\d+)?(?: hundred| thousand| (?:[bm]|tr)illion)*\b|[$£]\d+\.\d\d?\b/gi,
      normalizeCurrency
    )
    .replace(/\d*\.\d+/g, normalizeDecimal)
    .replace(/(?<=\d)-(?=\d)/g, ' to ')
    .replace(/(?<=[A-Za-z0-9])-(?=[A-Za-z0-9])/g, ' ')
    .replace(/(?<=\d)S/g, ' S')
    .replace(/(?<=[BCDFGHJ-NP-TV-Z])'?s\b/g, "'S")
    .replace(/(?<=X')S\b/g, 's')
    .replace(/(?:[A-Za-z]\.){2,} [a-z]/g, (m) => m.replace(/\./g, '-'))
    .replace(/(?<=[A-Z])\.(?=[A-Z])/gi, '-')
    .replace(/  +/g, ' ')
    .replace(/(?<=\n) +(?=\n)/g, '')
    .trim();
}

function mapVoicePrefixToEspeakLang(voiceId) {
  const prefix = (voiceId || 'af_heart').charAt(0).toLowerCase();
  switch (prefix) {
    case 'a':
      return 'en-us';
    case 'b':
      return 'en';
    default:
      return 'en-us';
  }
}

export async function textToKokoroPhonemes(text, voiceId = 'af_heart') {
  const normalized = normalizeTextForPhonemizer(text);
  if (!normalized) return '';

  const segments = [];
  let prevIndex = 0;
  for (const match of normalized.matchAll(PUNCT_SPLIT_REGEX)) {
    const matchStr = match[0];
    if (prevIndex < match.index) {
      segments.push({ isPunct: false, text: normalized.slice(prevIndex, match.index) });
    }
    if (matchStr.length > 0) {
      segments.push({ isPunct: true, text: matchStr });
    }
    prevIndex = match.index + matchStr.length;
  }
  if (prevIndex < normalized.length) {
    segments.push({ isPunct: false, text: normalized.slice(prevIndex) });
  }

  const espeakLang = mapVoicePrefixToEspeakLang(voiceId);
  const prefix = (voiceId || 'af_heart').charAt(0).toLowerCase();

  // Execute sequentially on the singleton eSpeak-NG WASM worker to prevent state races
  const resolvedParts = [];
  for (const { isPunct, text: segText } of segments) {
    if (isPunct) {
      resolvedParts.push(segText);
    } else {
      const trimmedSeg = segText.trim();
      if (!trimmedSeg) continue;
      let phonemeArr;
      try {
        phonemeArr = await phonemize(trimmedSeg, espeakLang);
      } catch (_) {
        phonemeArr = await phonemize(trimmedSeg, 'en-us');
      }
      resolvedParts.push(phonemeArr.join(' '));
    }
  }

  let joined = resolvedParts
    .join('')
    .replace(/kəkˈoːɹoʊ/g, 'kˈoʊkəɹoʊ')
    .replace(/kəkˈɔːɹəʊ/g, 'kˈəʊkəɹəʊ')
    .replace(/ʲ/g, 'j')
    .replace(/r/g, 'ɹ')
    .replace(/x/g, 'k')
    .replace(/ɬ/g, 'l')
    .replace(/(?<=[a-zɹː])(?=hˈʌndɹɪd)/g, ' ')
    .replace(/ z(?=[;:,.!?¡¿—…"«»“” ]|$)/g, 'z')
    .replace(/\s+/g, ' ');

  if (prefix === 'a') {
    joined = joined.replace(/(?<=nˈaɪn)ti(?!ː)/g, 'di');
  }
  return joined.trim();
}

/**
 * Inspects WebGPU hardware capabilities and requests persistent browser storage.
 */
export async function probeWebGPUAndStorage() {
  const info = {
    webgpuAvailable: false,
    adapterName: 'Unavailable',
    hasFp16: false,
    storagePersisted: false,
    storageQuotaMB: 0,
    storageUsageMB: 0,
  };

  try {
    if (typeof navigator !== 'undefined' && navigator.storage) {
      if (typeof navigator.storage.persisted === 'function') {
        info.storagePersisted = await navigator.storage.persisted();
        if (!info.storagePersisted && typeof navigator.storage.persist === 'function') {
          info.storagePersisted = await navigator.storage.persist();
        }
      }
      if (typeof navigator.storage.estimate === 'function') {
        const est = await navigator.storage.estimate();
        info.storageQuotaMB = Math.round((est.quota || 0) / (1024 * 1024));
        info.storageUsageMB = Math.round(((est.usage || 0) / (1024 * 1024)) * 10) / 10;
      }
    }
  } catch (_) {
    // Ignore storage estimate errors in restricted contexts
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.gpu) {
      const adapter = await navigator.gpu.requestAdapter({
        powerPreference: 'high-performance',
      });
      if (adapter) {
        info.webgpuAvailable = true;
        info.hasFp16 = Boolean(adapter.features && adapter.features.has('shader-f16'));
        const adapterInfo = adapter.info || (typeof adapter.requestAdapterInfo === 'function' ? await adapter.requestAdapterInfo() : null);
        if (adapterInfo) {
          const parts = [adapterInfo.vendor, adapterInfo.architecture, adapterInfo.description]
            .filter(Boolean)
            .map((s) => String(s).trim())
            .filter(Boolean);
          info.adapterName = parts.length > 0 ? parts.join(' • ') : 'WebGPU Hardware Adapter';
        } else {
          info.adapterName = 'WebGPU Hardware Adapter';
        }
      }
    }
  } catch (_) {
    info.webgpuAvailable = false;
  }

  return info;
}

/**
 * Inspects the browser CacheStorage ("transformers-cache" & "kokoro-voices")
 * to report exact cached model files, byte sizes, and which dtypes are cached offline.
 */
export async function inspectModelCache(selectedDtype = 'fp32') {
  const result = {
    totalBytes: 0,
    totalMB: 0,
    cachedDtypes: [],
    isSelectedDtypeCached: false,
    tokenizerCached: false,
    cachedFiles: [],
  };

  if (typeof caches === 'undefined') {
    return result;
  }

  try {
    const cacheNames = [TRANSFORMERS_CACHE_NAME, VOICES_CACHE_NAME];
    for (const cacheName of cacheNames) {
      const hasCache = await caches.has(cacheName);
      if (!hasCache) continue;
      const cache = await caches.open(cacheName);
      const keys = await cache.keys();

      for (const request of keys) {
        const url = request.url || '';
        const response = await cache.match(request);
        if (!response) continue;

        let byteSize = 0;
        const clHeader = response.headers ? response.headers.get('content-length') : null;
        if (clHeader && Number.isFinite(Number(clHeader)) && Number(clHeader) > 0) {
          byteSize = Number(clHeader);
        } else {
          try {
            const cloneBlob = await response.clone().blob();
            byteSize = cloneBlob.size;
          } catch (_) {
            byteSize = 0;
          }
        }

        result.totalBytes += byteSize;
        const shortName = url.split('/resolve/main/').pop() || url.split('/').pop() || url;
        result.cachedFiles.push({
          name: shortName,
          bytes: byteSize,
          sizeMB: Math.round((byteSize / (1024 * 1024)) * 10) / 10,
        });

        if (shortName.includes('tokenizer.json')) {
          result.tokenizerCached = true;
        }
      }
    }

    result.totalMB = Math.round((result.totalBytes / (1024 * 1024)) * 10) / 10;

    for (const [dtypeKey, meta] of Object.entries(DTYPE_OPTIONS)) {
      const found = result.cachedFiles.some(
        (f) => f.name === meta.onnxFile && f.bytes > 1024 * 1024
      );
      if (found) {
        result.cachedDtypes.push(dtypeKey);
      }
    }

    result.isSelectedDtypeCached =
      result.cachedDtypes.includes(selectedDtype) && result.tokenizerCached;
  } catch (_) {
    // Ignore cache inspection errors
  }

  return result;
}

/**
 * Purges cached ONNX model weights from CacheStorage.
 */
export async function purgeModelCache() {
  if (typeof caches === 'undefined') return false;
  await caches.delete(TRANSFORMERS_CACHE_NAME);
  await caches.delete(VOICES_CACHE_NAME);
  return true;
}

export class KokoroWebGPUEngine {
  constructor({ ortBaseUrl = '', voicesBaseUrl = '', onProgress = null, onStatusChange = null } = {}) {
    this.ortBaseUrl = ortBaseUrl;
    this.voicesBaseUrl = voicesBaseUrl;
    this.onProgress = onProgress;
    this.onStatusChange = onStatusChange;

    this.model = null;
    this.tokenizer = null;
    this.loadedDtype = null;
    this.loadedDevice = null;
    this.loadingPromise = null;
    this.voiceEmbeddings = new Map();

    configureTransformersEnv(this.ortBaseUrl);
  }

  /**
   * Loads a 256-dim StyleTTS 2 speaker embedding binary (.bin) from the bundled extension
   * voices directory first, falling back to CacheStorage ("kokoro-voices") and Hugging Face.
   */
  async loadVoiceEmbedding(voiceId) {
    const safeVoiceId = Object.prototype.hasOwnProperty.call(VOICE_CATALOG, voiceId)
      ? voiceId
      : 'af_heart';

    if (this.voiceEmbeddings.has(safeVoiceId)) {
      return this.voiceEmbeddings.get(safeVoiceId);
    }

    // 1. Try bundled local extension resource (dist/voices/<voiceId>.bin) -> 0ms offline load
    if (this.voicesBaseUrl) {
      try {
        const prefix = this.voicesBaseUrl.endsWith('/')
          ? this.voicesBaseUrl
          : `${this.voicesBaseUrl}/`;
        const localUrl = `${prefix}${safeVoiceId}.bin`;
        const localResp = await fetch(localUrl);
        if (localResp.ok) {
          const buffer = await localResp.arrayBuffer();
          if (buffer.byteLength >= STYLE_DIM * 4) {
            const floatArr = new Float32Array(buffer);
            this.voiceEmbeddings.set(safeVoiceId, floatArr);
            return floatArr;
          }
        }
      } catch (_) {
        // Proceed to CacheStorage / HF fallback
      }
    }

    // 2. Fallback to CacheStorage ("kokoro-voices") + Hugging Face Hub
    const remoteUrl = `https://huggingface.co/${MODEL_ID}/resolve/main/voices/${safeVoiceId}.bin`;
    let cache = null;
    if (typeof caches !== 'undefined') {
      try {
        cache = await caches.open(VOICES_CACHE_NAME);
        const cachedResp = await cache.match(remoteUrl);
        if (cachedResp) {
          const buffer = await cachedResp.arrayBuffer();
          const floatArr = new Float32Array(buffer);
          this.voiceEmbeddings.set(safeVoiceId, floatArr);
          return floatArr;
        }
      } catch (_) {
        // Ignore cache read error
      }
    }

    const networkResp = await fetch(remoteUrl);
    if (!networkResp.ok) {
      throw new Error(`Failed to load voice embedding for ${safeVoiceId}`);
    }
    const buffer = await networkResp.arrayBuffer();
    if (cache) {
      try {
        await cache.put(remoteUrl, new Response(buffer.slice(0), { headers: networkResp.headers }));
      } catch (_) {
        // Ignore cache write error
      }
    }

    const floatArr = new Float32Array(buffer);
    this.voiceEmbeddings.set(safeVoiceId, floatArr);
    return floatArr;
  }

  /**
   * Ensures the Kokoro-82M v1.0 model and tokenizer are loaded on the requested device and dtype.
   * Automatically falls back to WASM if WebGPU is unavailable on the host system.
   */
  async ensureLoaded({ dtype = 'fp32', device = 'webgpu' } = {}) {
    let targetDevice = device;
    let targetDtype = dtype;

    if (targetDevice === 'webgpu') {
      const hw = await probeWebGPUAndStorage();
      if (!hw.webgpuAvailable) {
        targetDevice = 'wasm';
        if (targetDtype === 'fp16') {
          targetDtype = 'q8';
        }
      }
    }

    if (
      this.model &&
      this.tokenizer &&
      this.loadedDtype === targetDtype &&
      this.loadedDevice === targetDevice
    ) {
      return { device: this.loadedDevice, dtype: this.loadedDtype };
    }

    if (this.loadingPromise) {
      return this.loadingPromise;
    }

    this.loadingPromise = (async () => {
      try {
        if (this.onStatusChange) {
          this.onStatusChange({
            state: 'loading_model',
            device: targetDevice,
            dtype: targetDtype,
            message: `Initializing Kokoro-82M (${targetDtype.toUpperCase()} on ${targetDevice.toUpperCase()})...`,
          });
        }

        const fileProgressMap = new Map();
        const handleProgress = (event) => {
          if (!this.onProgress || !event) return;
          const file = event.file || 'model';
          if (event.status === 'progress' || event.status === 'downloading') {
            fileProgressMap.set(file, {
              loaded: event.loaded || 0,
              total: event.total || 0,
              progress: event.progress || 0,
            });
          } else if (event.status === 'done') {
            const prev = fileProgressMap.get(file);
            if (prev) {
              fileProgressMap.set(file, { ...prev, loaded: prev.total, progress: 100 });
            }
          }

          let totalLoaded = 0;
          let totalBytes = 0;
          for (const item of fileProgressMap.values()) {
            totalLoaded += item.loaded;
            totalBytes += item.total;
          }
          const overallPercent =
            totalBytes > 0
              ? Math.min(100, Math.round((totalLoaded / totalBytes) * 100))
              : Math.round(event.progress || 0);

          this.onProgress({
            status: event.status,
            file,
            loadedBytes: totalLoaded,
            totalBytes,
            loadedMB: Math.round((totalLoaded / (1024 * 1024)) * 10) / 10,
            totalMB: Math.round((totalBytes / (1024 * 1024)) * 10) / 10,
            percent: overallPercent,
          });
        };

        try {
          const [model, tokenizer] = await Promise.all([
            StyleTextToSpeech2Model.from_pretrained(MODEL_ID, {
              dtype: targetDtype,
              device: targetDevice,
              progress_callback: handleProgress,
            }),
            AutoTokenizer.from_pretrained(MODEL_ID, {
              progress_callback: handleProgress,
            }),
          ]);

          this.model = model;
          this.tokenizer = tokenizer;
          this.loadedDtype = targetDtype;
          this.loadedDevice = targetDevice;
        } catch (webgpuErr) {
          // If WebGPU session creation fails on this driver/dtype, fall back gracefully
          if (targetDevice === 'webgpu') {
            const fallbackDevice = 'wasm';
            const fallbackDtype = targetDtype === 'fp16' ? 'q8' : targetDtype;
            if (this.onStatusChange) {
              this.onStatusChange({
                state: 'loading_model',
                device: fallbackDevice,
                dtype: fallbackDtype,
                message: `WebGPU fallback: loading ${fallbackDtype.toUpperCase()} on WASM SIMD...`,
              });
            }
            const [model, tokenizer] = await Promise.all([
              StyleTextToSpeech2Model.from_pretrained(MODEL_ID, {
                dtype: fallbackDtype,
                device: fallbackDevice,
                progress_callback: handleProgress,
              }),
              AutoTokenizer.from_pretrained(MODEL_ID, {
                progress_callback: handleProgress,
              }),
            ]);
            this.model = model;
            this.tokenizer = tokenizer;
            this.loadedDtype = fallbackDtype;
            this.loadedDevice = fallbackDevice;
          } else {
            throw webgpuErr;
          }
        }

        if (this.onStatusChange) {
          this.onStatusChange({
            state: 'ready',
            device: this.loadedDevice,
            dtype: this.loadedDtype,
            message: `Ready (${this.loadedDtype.toUpperCase()} • ${this.loadedDevice.toUpperCase()})`,
          });
        }

        return { device: this.loadedDevice, dtype: this.loadedDtype };
      } finally {
        this.loadingPromise = null;
      }
    })();

    return this.loadingPromise;
  }

  /**
   * Computes the 256-dim style vector for a given token length, supporting both single voices
   * and linear interpolation between two voices (Neural Voice Blending).
   */
  async getStyleVectorForTokenLength(tokenLength, {
    voice = 'af_heart',
    blendEnabled = false,
    secondaryVoice = 'af_bella',
    blendWeight = 0.7,
  } = {}) {
    const clampedIndex = Math.min(Math.max(tokenLength - 2, 0), MAX_PHONEME_LEN - 1);
    const offset = clampedIndex * STYLE_DIM;

    const primaryEmbedding = await this.loadVoiceEmbedding(voice);
    const primarySlice = primaryEmbedding.slice(offset, offset + STYLE_DIM);

    if (!blendEnabled || !secondaryVoice || secondaryVoice === voice || blendWeight >= 0.999) {
      return primarySlice;
    }

    const secondaryEmbedding = await this.loadVoiceEmbedding(secondaryVoice);
    const secondarySlice = secondaryEmbedding.slice(offset, offset + STYLE_DIM);

    const w1 = Math.max(0, Math.min(1, Number(blendWeight)));
    const w2 = 1 - w1;
    const blended = new Float32Array(STYLE_DIM);
    for (let i = 0; i < STYLE_DIM; i++) {
      blended[i] = primarySlice[i] * w1 + secondarySlice[i] * w2;
    }
    return blended;
  }

  /**
   * Synthesizes a single sentence chunk into a 24kHz Float32Array waveform.
   */
  async synthesizeSentence(text, options = {}) {
    const {
      voice = 'af_heart',
      blendEnabled = false,
      secondaryVoice = 'af_bella',
      blendWeight = 0.7,
      speed = 1.0,
      dtype = 'fp32',
      device = 'webgpu',
    } = options;

    await this.ensureLoaded({ dtype, device });

    // Yield to macrotask queue before synchronous phonemizer/tokenizer work so UI/audio controls stay responsive
    await new Promise((resolve) => setTimeout(resolve, 0));

    const startTime = performance.now();
    const phonemes = await textToKokoroPhonemes(text, voice);
    if (!phonemes) {
      return {
        samples: new Float32Array(0),
        sampleRate: SAMPLE_RATE,
        synthesizedSpeed: speed,
        phonemes: '',
        inferenceMs: 0,
        audioDurationSec: 0,
        rtf: 0,
      };
    }

    const { input_ids } = this.tokenizer(phonemes, { truncation: true });
    const tokenLen = input_ids.dims.at(-1);

    const styleSlice = await this.getStyleVectorForTokenLength(tokenLen, {
      voice,
      blendEnabled,
      secondaryVoice,
      blendWeight,
    });

    const feeds = {
      input_ids,
      style: new Tensor('float32', styleSlice, [1, STYLE_DIM]),
      speed: new Tensor('float32', [speed], [1]),
    };

    let { waveform } = await this.model(feeds);
    let rawData = waveform.data;

    // Sanity check waveform for NaN (can happen on rare GPU drivers with q4/fp16)
    let hasNaN = false;
    for (let i = 0; i < Math.min(rawData.length, 512); i++) {
      if (!Number.isFinite(rawData[i])) {
        hasNaN = true;
        break;
      }
    }

    if (hasNaN && (this.loadedDtype !== 'fp32' || this.loadedDevice === 'webgpu')) {
      // Automatically reload in fp32 (or q8 on wasm) and retry once
      this.model = null;
      const safeDtype = this.loadedDtype === 'fp32' ? 'q8' : 'fp32';
      const safeDevice = this.loadedDtype === 'fp32' ? 'wasm' : this.loadedDevice;
      await this.ensureLoaded({ dtype: safeDtype, device: safeDevice });
      const retryOut = await this.model(feeds);
      waveform = retryOut.waveform;
      rawData = waveform.data;
    }

    // Trim excessive leading/trailing dead air and apply raised-cosine micro-fades to eliminate clicks/stutters
    const samples = trimAndSmoothWaveform(rawData, SAMPLE_RATE);
    const inferenceMs = Math.round(performance.now() - startTime);
    const audioDurationSec = samples.length / SAMPLE_RATE;
    const rtf =
      audioDurationSec > 0
        ? Math.round(((inferenceMs / 1000) / audioDurationSec) * 1000) / 1000
        : 0;

    return {
      samples,
      sampleRate: SAMPLE_RATE,
      synthesizedSpeed: speed,
      phonemes,
      inferenceMs,
      audioDurationSec: Math.round(audioDurationSec * 100) / 100,
      rtf,
      rawAudio: new RawAudio(samples, SAMPLE_RATE),
    };
  }
}

/**
 * Trims excessive leading/trailing silence from Kokoro waveforms while preserving a natural
 * breath cushion, sanitizes non-finite samples, and applies a 4ms raised-cosine fade-in/out
 * so chunk boundaries never click, pop, or hesitate.
 */
export function trimAndSmoothWaveform(rawData, sampleRate = SAMPLE_RATE) {
  if (!rawData || rawData.length === 0) {
    return new Float32Array(0);
  }

  const len = rawData.length;
  const threshold = 0.0035;
  let firstActive = -1;
  let lastActive = -1;

  for (let i = 0; i < len; i++) {
    const v = rawData[i];
    if (Number.isFinite(v) && Math.abs(v) > threshold) {
      firstActive = i;
      break;
    }
  }

  if (firstActive === -1) {
    return new Float32Array(0);
  }

  for (let i = len - 1; i >= firstActive; i--) {
    const v = rawData[i];
    if (Number.isFinite(v) && Math.abs(v) > threshold) {
      lastActive = i;
      break;
    }
  }

  const leadPad = Math.round(sampleRate * 0.014); // 14ms leading breath cushion
  const trailPad = Math.round(sampleRate * 0.024); // 24ms trailing breath cushion
  const startIdx = Math.max(0, firstActive - leadPad);
  const endIdx = Math.min(len, lastActive + trailPad + 1);
  const outLen = Math.max(0, endIdx - startIdx);

  const out = new Float32Array(outLen);
  for (let i = 0; i < outLen; i++) {
    const s = rawData[startIdx + i];
    out[i] = Number.isFinite(s) ? Math.max(-1, Math.min(1, s)) : 0;
  }

  applyMicroFade(out, sampleRate);
  return out;
}

/**
 * Applies a 4ms raised-cosine fade-in and fade-out in-place to prevent boundary clicks.
 */
export function applyMicroFade(samples, sampleRate = SAMPLE_RATE) {
  if (!samples || samples.length < 8) return samples;
  const fadeSamples = Math.min(Math.floor(samples.length / 4), Math.round(sampleRate * 0.004));
  for (let i = 0; i < fadeSamples; i++) {
    const gain = 0.5 * (1 - Math.cos((Math.PI * i) / fadeSamples));
    samples[i] *= gain;
    samples[samples.length - 1 - i] *= gain;
  }
  return samples;
}

/**
 * Pitch-preserving Synchronized Overlap-Add (WSOLA) time-stretcher for 24kHz mono speech.
 * Enables instantaneous (<2ms) mid-sentence speedup or slowdown when the user adjusts speed
 * without pitch distortion (no chipmunk or slow-mo effect) and zero pause/gap.
 */
export function timeStretchPcmWSOLA(samples, speedRatio = 1.0, sampleRate = SAMPLE_RATE) {
  if (!samples || samples.length === 0) {
    return new Float32Array(0);
  }
  const rate = Math.max(0.4, Math.min(3.0, Number(speedRatio) || 1.0));
  if (Math.abs(rate - 1.0) <= 0.015 || samples.length < 1200) {
    const copy = new Float32Array(samples);
    applyMicroFade(copy, sampleRate);
    return copy;
  }

  const winSize = Math.round(sampleRate * 0.03); // 30ms window (720 samples @ 24kHz)
  const overlap = Math.round(sampleRate * 0.01); // 10ms crossfade (240 samples @ 24kHz)
  const hopS = winSize - overlap; // 20ms synthesis hop (480 samples)
  const hopA = hopS * rate; // analysis hop
  const searchRadius = Math.round(sampleRate * 0.007); // ±7ms pitch-period search (168 samples)

  const inLen = samples.length;
  const outLen = Math.max(winSize, Math.round(inLen / rate));
  const out = new Float32Array(outLen);

  // Copy initial window
  const firstCopy = Math.min(winSize, inLen, outLen);
  for (let i = 0; i < firstCopy; i++) {
    out[i] = samples[i];
  }

  let outWritePos = hopS;
  let prevAnalysisPos = 0;
  let stepIndex = 1;

  while (outWritePos < outLen) {
    const nominalPos = Math.round(stepIndex * hopA);
    const naturalContPos = prevAnalysisPos + hopS;

    // Search around nominalPos for the best pitch-period phase alignment with naturalContPos
    let bestCandidatePos = Math.max(0, Math.min(inLen - winSize, nominalPos));
    if (naturalContPos + overlap < inLen && nominalPos + winSize < inLen) {
      const minCand = Math.max(0, nominalPos - searchRadius);
      const maxCand = Math.min(inLen - winSize, nominalPos + searchRadius);
      let bestScore = -Infinity;

      for (let cand = minCand; cand <= maxCand; cand += 2) {
        let dot = 0;
        let energy = 1e-6;
        for (let k = 0; k < overlap; k += 2) {
          const a = samples[naturalContPos + k];
          const b = samples[cand + k];
          dot += a * b;
          energy += b * b;
        }
        const score = dot / Math.sqrt(energy);
        if (score > bestScore) {
          bestScore = score;
          bestCandidatePos = cand;
        }
      }
    }

    // Raised-cosine overlap-add in the [0, overlap) region
    const overlapEnd = Math.min(overlap, outLen - outWritePos, inLen - naturalContPos, inLen - bestCandidatePos);
    for (let k = 0; k < overlapEnd; k++) {
      const fadeIn = 0.5 * (1 - Math.cos((Math.PI * k) / overlap));
      const fadeOut = 1 - fadeIn;
      out[outWritePos + k] =
        samples[naturalContPos + k] * fadeOut + samples[bestCandidatePos + k] * fadeIn;
    }

    // Direct copy of the non-overlapping body [overlap, hopS)
    const copyStart = overlapEnd;
    const copyEnd = Math.min(hopS, outLen - outWritePos, inLen - bestCandidatePos);
    for (let k = copyStart; k < copyEnd; k++) {
      out[outWritePos + k] = samples[bestCandidatePos + k];
    }

    prevAnalysisPos = bestCandidatePos;
    outWritePos += hopS;
    stepIndex++;
  }

  applyMicroFade(out, sampleRate);
  return out;
}

