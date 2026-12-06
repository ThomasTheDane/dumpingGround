/**
 * Complete catalog of Kokoro-82M v1.0 voices and strict configuration schema validation.
 * Voices are bundled locally in dist/voices/*.bin and cached via CacheStorage ("kokoro-voices").
 */

export const MODEL_ID = 'onnx-community/Kokoro-82M-v1.0-ONNX';

export const VOICE_CATALOG = Object.freeze({
  // American English — Female
  af_heart: {
    id: 'af_heart',
    name: 'Heart',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Female',
    grade: 'A',
    traits: 'Warm, Natural & Expressive (Flagship)',
    category: 'us-female',
  },
  af_bella: {
    id: 'af_bella',
    name: 'Bella',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Female',
    grade: 'A-',
    traits: 'Clear, Engaging Storyteller',
    category: 'us-female',
  },
  af_nicole: {
    id: 'af_nicole',
    name: 'Nicole',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Female',
    grade: 'B+',
    traits: 'Soft, Calm & Intimate',
    category: 'us-female',
  },
  af_sarah: {
    id: 'af_sarah',
    name: 'Sarah',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Female',
    grade: 'B',
    traits: 'Crisp News & Article Reader',
    category: 'us-female',
  },
  af_sky: {
    id: 'af_sky',
    name: 'Sky',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Female',
    grade: 'B',
    traits: 'Bright & Conversational',
    category: 'us-female',
  },
  af_nova: {
    id: 'af_nova',
    name: 'Nova',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Female',
    grade: 'B',
    traits: 'Smooth & Modern',
    category: 'us-female',
  },
  af_kore: {
    id: 'af_kore',
    name: 'Kore',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Female',
    grade: 'B',
    traits: 'Balanced & Articulate',
    category: 'us-female',
  },
  af_aoede: {
    id: 'af_aoede',
    name: 'Aoede',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Female',
    grade: 'B',
    traits: 'Lyrical & Poised',
    category: 'us-female',
  },
  af_alloy: {
    id: 'af_alloy',
    name: 'Alloy',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Female',
    grade: 'B-',
    traits: 'Neutral Assistant',
    category: 'us-female',
  },
  af_jessica: {
    id: 'af_jessica',
    name: 'Jessica',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Female',
    grade: 'C+',
    traits: 'Upbeat & Friendly',
    category: 'us-female',
  },
  af_river: {
    id: 'af_river',
    name: 'River',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Female',
    grade: 'C+',
    traits: 'Relaxed & Steady',
    category: 'us-female',
  },

  // American English — Male
  am_fenrir: {
    id: 'am_fenrir',
    name: 'Fenrir',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Male',
    grade: 'B+',
    traits: 'Deep, Resonant & Authoritative',
    category: 'us-male',
  },
  am_michael: {
    id: 'am_michael',
    name: 'Michael',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Male',
    grade: 'B+',
    traits: 'Natural Documentary Narrator',
    category: 'us-male',
  },
  am_puck: {
    id: 'am_puck',
    name: 'Puck',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Male',
    grade: 'B+',
    traits: 'Lively & Expressive',
    category: 'us-male',
  },
  am_adam: {
    id: 'am_adam',
    name: 'Adam',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Male',
    grade: 'B-',
    traits: 'Classic Audiobook Baritone',
    category: 'us-male',
  },
  am_echo: {
    id: 'am_echo',
    name: 'Echo',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Male',
    grade: 'C+',
    traits: 'Smooth & Even',
    category: 'us-male',
  },
  am_eric: {
    id: 'am_eric',
    name: 'Eric',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Male',
    grade: 'C+',
    traits: 'Conversational US Male',
    category: 'us-male',
  },
  am_liam: {
    id: 'am_liam',
    name: 'Liam',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Male',
    grade: 'C+',
    traits: 'Clear & Direct',
    category: 'us-male',
  },
  am_onyx: {
    id: 'am_onyx',
    name: 'Onyx',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Male',
    grade: 'C+',
    traits: 'Low & Grounded',
    category: 'us-male',
  },
  am_santa: {
    id: 'am_santa',
    name: 'Santa',
    language: 'en-us',
    accentLabel: 'US English',
    gender: 'Male',
    grade: 'C',
    traits: 'Warm Character Voice',
    category: 'us-male',
  },

  // British English — Female
  bf_emma: {
    id: 'bf_emma',
    name: 'Emma',
    language: 'en-gb',
    accentLabel: 'British English',
    gender: 'Female',
    grade: 'A-',
    traits: 'Refined, Natural RP British (Best UK)',
    category: 'uk-female',
  },
  bf_isabella: {
    id: 'bf_isabella',
    name: 'Isabella',
    language: 'en-gb',
    accentLabel: 'British English',
    gender: 'Female',
    grade: 'B',
    traits: 'Poised British Narrator',
    category: 'uk-female',
  },
  bf_alice: {
    id: 'bf_alice',
    name: 'Alice',
    language: 'en-gb',
    accentLabel: 'British English',
    gender: 'Female',
    grade: 'C+',
    traits: 'Gentle British Accent',
    category: 'uk-female',
  },
  bf_lily: {
    id: 'bf_lily',
    name: 'Lily',
    language: 'en-gb',
    accentLabel: 'British English',
    gender: 'Female',
    grade: 'C+',
    traits: 'Crisp British Reader',
    category: 'uk-female',
  },

  // British English — Male
  bm_fable: {
    id: 'bm_fable',
    name: 'Fable',
    language: 'en-gb',
    accentLabel: 'British English',
    gender: 'Male',
    grade: 'B+',
    traits: 'Expressive British Storyteller',
    category: 'uk-male',
  },
  bm_george: {
    id: 'bm_george',
    name: 'George',
    language: 'en-gb',
    accentLabel: 'British English',
    gender: 'Male',
    grade: 'B+',
    traits: 'Classic BBC-Style Narrator',
    category: 'uk-male',
  },
  bm_lewis: {
    id: 'bm_lewis',
    name: 'Lewis',
    language: 'en-gb',
    accentLabel: 'British English',
    gender: 'Male',
    grade: 'B-',
    traits: 'Measured British Male',
    category: 'uk-male',
  },
  bm_daniel: {
    id: 'bm_daniel',
    name: 'Daniel',
    language: 'en-gb',
    accentLabel: 'British English',
    gender: 'Male',
    grade: 'C+',
    traits: 'Warm British Male',
    category: 'uk-male',
  },

  // Multilingual Voices
  ef_dora: {
    id: 'ef_dora',
    name: 'Dora (Spanish)',
    language: 'es',
    accentLabel: 'Spanish',
    gender: 'Female',
    grade: 'B',
    traits: 'Natural Spanish Female',
    category: 'multilingual',
  },
  em_alex: {
    id: 'em_alex',
    name: 'Alex (Spanish)',
    language: 'es',
    accentLabel: 'Spanish',
    gender: 'Male',
    grade: 'B',
    traits: 'Natural Spanish Male',
    category: 'multilingual',
  },
  ff_siwis: {
    id: 'ff_siwis',
    name: 'Siwis (French)',
    language: 'fr-fr',
    accentLabel: 'French',
    gender: 'Female',
    grade: 'B+',
    traits: 'Expressive French Female',
    category: 'multilingual',
  },
  if_sara: {
    id: 'if_sara',
    name: 'Sara (Italian)',
    language: 'it',
    accentLabel: 'Italian',
    gender: 'Female',
    grade: 'B',
    traits: 'Clear Italian Female',
    category: 'multilingual',
  },
  im_nicola: {
    id: 'im_nicola',
    name: 'Nicola (Italian)',
    language: 'it',
    accentLabel: 'Italian',
    gender: 'Male',
    grade: 'B',
    traits: 'Clear Italian Male',
    category: 'multilingual',
  },
  pf_dora: {
    id: 'pf_dora',
    name: 'Dora (Portuguese)',
    language: 'pt-br',
    accentLabel: 'Portuguese (BR)',
    gender: 'Female',
    grade: 'B',
    traits: 'Brazilian Portuguese Female',
    category: 'multilingual',
  },
  pm_alex: {
    id: 'pm_alex',
    name: 'Alex (Portuguese)',
    language: 'pt-br',
    accentLabel: 'Portuguese (BR)',
    gender: 'Male',
    grade: 'B',
    traits: 'Brazilian Portuguese Male',
    category: 'multilingual',
  },
});

export const DTYPE_OPTIONS = Object.freeze({
  fp32: {
    id: 'fp32',
    label: 'FP32 — Studio Master (Unquantized 32-bit)',
    approxSizeMB: 326,
    onnxFile: 'onnx/model.onnx',
    description: 'Maximum acoustic fidelity & prosody. Native WebGPU f32 execution with zero quantization loss.',
  },
  fp16: {
    id: 'fp16',
    label: 'FP16 — Half Precision (16-bit)',
    approxSizeMB: 163,
    onnxFile: 'onnx/model_fp16.onnx',
    description: 'Near-lossless studio quality with 50% smaller download and VRAM footprint.',
  },
  q8: {
    id: 'q8',
    label: 'Q8 — Balanced 8-bit Quantized',
    approxSizeMB: 92,
    onnxFile: 'onnx/model_quantized.onnx',
    description: 'Fast download (~92 MB) and low memory usage. Great for both WebGPU and CPU WASM.',
  },
  q4: {
    id: 'q4',
    label: 'Q4 — Compact 4-bit Quantized',
    approxSizeMB: 48,
    onnxFile: 'onnx/model_q4.onnx',
    description: 'Ultra-compact footprint (~48 MB) for bandwidth-constrained connections.',
  },
});

export const DEVICE_OPTIONS = Object.freeze({
  webgpu: {
    id: 'webgpu',
    label: 'WebGPU (Hardware GPU Acceleration)',
  },
  wasm: {
    id: 'wasm',
    label: 'WebAssembly (CPU SIMD Fallback)',
  },
});

export const DEFAULT_SETTINGS = Object.freeze({
  voice: 'af_heart',
  blendEnabled: false,
  secondaryVoice: 'af_bella',
  blendWeight: 0.7, // 70% primary, 30% secondary
  speed: 1.0,
  volume: 1.0,
  pauseMs: 180,
  dtype: 'fp32',
  device: 'webgpu',
  showFloatingPlayer: true,
  autoHighlightPage: true,
});

/**
 * Strictly validates and sanitizes untrusted settings against allow-lists.
 */
export function sanitizeSettings(raw = {}) {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_SETTINGS };
  }

  const voice = Object.prototype.hasOwnProperty.call(VOICE_CATALOG, raw.voice)
    ? raw.voice
    : DEFAULT_SETTINGS.voice;

  const secondaryVoice = Object.prototype.hasOwnProperty.call(VOICE_CATALOG, raw.secondaryVoice)
    ? raw.secondaryVoice
    : DEFAULT_SETTINGS.secondaryVoice;

  const blendEnabled = Boolean(raw.blendEnabled);

  const rawBlend = Number(raw.blendWeight);
  const blendWeight = Number.isFinite(rawBlend)
    ? Math.min(1.0, Math.max(0.0, Math.round(rawBlend * 100) / 100))
    : DEFAULT_SETTINGS.blendWeight;

  const rawSpeed = Number(raw.speed);
  const speed = Number.isFinite(rawSpeed)
    ? Math.min(2.0, Math.max(0.5, Math.round(rawSpeed * 100) / 100))
    : DEFAULT_SETTINGS.speed;

  const rawVolume = Number(raw.volume);
  const volume = Number.isFinite(rawVolume)
    ? Math.min(1.5, Math.max(0.0, Math.round(rawVolume * 100) / 100))
    : DEFAULT_SETTINGS.volume;

  const rawPause = Number(raw.pauseMs);
  const pauseMs = Number.isFinite(rawPause)
    ? Math.min(1000, Math.max(0, Math.round(rawPause / 10) * 10))
    : DEFAULT_SETTINGS.pauseMs;

  const dtype = Object.prototype.hasOwnProperty.call(DTYPE_OPTIONS, raw.dtype)
    ? raw.dtype
    : DEFAULT_SETTINGS.dtype;

  const device = Object.prototype.hasOwnProperty.call(DEVICE_OPTIONS, raw.device)
    ? raw.device
    : DEFAULT_SETTINGS.device;

  const showFloatingPlayer =
    typeof raw.showFloatingPlayer === 'boolean'
      ? raw.showFloatingPlayer
      : DEFAULT_SETTINGS.showFloatingPlayer;

  const autoHighlightPage =
    typeof raw.autoHighlightPage === 'boolean'
      ? raw.autoHighlightPage
      : DEFAULT_SETTINGS.autoHighlightPage;

  return {
    voice,
    blendEnabled,
    secondaryVoice,
    blendWeight,
    speed,
    volume,
    pauseMs,
    dtype,
    device,
    showFloatingPlayer,
    autoHighlightPage,
  };
}
