/**
 * Persistent Chrome MV3 Offscreen Document for WebGPU Kokoro-82M inference
 * and gapless Web Audio API streaming playback.
 *
 * Runs neural synthesis in a dedicated ES Module Web Worker (./worker.js) so the offscreen
 * main thread and Web Audio API graph remain 100% responsive (<1ms latency) for
 * mid-sentence Pause, Resume, Seek, and live Speed adjustments.
 */

import {
  KokoroWebGPUEngine,
  SAMPLE_RATE,
  probeWebGPUAndStorage,
  inspectModelCache,
  purgeModelCache,
  timeStretchPcmWSOLA,
  applyMicroFade,
} from './shared/kokoro-engine.js';
import { DEFAULT_SETTINGS, sanitizeSettings } from './shared/voices.js';
import { splitTextIntoSentences, encodeWavFromBuffers } from './shared/text-chunker.js';

export const OFFSCREEN_BUILD_ID = 'voxgpu-v4-instant-pause';
const LOOKAHEAD_SENTENCES = 2;

const ortBaseUrl = new URL('./ort/', window.location.href).href;
const voicesBaseUrl = new URL('./voices/', window.location.href).href;

let currentSettings = { ...DEFAULT_SETTINGS };
let hardwareInfo = {
  webgpuAvailable: false,
  adapterName: 'Probing...',
  hasFp16: false,
  storagePersisted: false,
};
let cacheStatus = {
  totalBytes: 0,
  totalMB: 0,
  cachedDtypes: [],
  isSelectedDtypeCached: false,
  tokenizerCached: false,
  cachedFiles: [],
};
let downloadProgress = null;
let engineStatus = {
  state: 'idle',
  device: currentSettings.device,
  dtype: currentSettings.dtype,
  message: 'Model ready to load on demand',
};

// Playback & session state
let activeSessionId = 0;
let synthesisGeneration = 0;
let isProducerLoopActive = false;
let isConsumerLoopActive = false;
let playbackStatus = 'idle'; // 'idle' | 'loading' | 'playing' | 'paused' | 'error'
let errorMessage = '';
let currentText = '';
let sentences = [];
let chunkRecords = []; // { index, text, status, samples, synthesizedSpeed, needsResynth, durationSec, rtf, inferenceMs }
let currentSentenceIndex = 0;
let pausedSampleOffset = 0;
let activeTabId = null;
let telemetry = {
  lastRtf: 0,
  lastInferenceMs: 0,
  sampleRate: SAMPLE_RATE,
};

// Web Audio API state & sample-accurate position tracking
let audioCtx = null;
let gainNode = null;
let analyserNode = null;
let activeSourceNode = null;
let activePlaybackRecord = null;
let playbackStartCtxTime = 0;
let playbackStartSampleOffset = 0;
let playbackRelativeRate = 1.0;
let activePlaybackDurationSec = 0;
let stopCurrentSourceResolver = null;
let visualizerInterval = null;

// Event-driven wakeup resolvers for producer & consumer loops
let consumerWakeResolver = null;
let producerWakeResolver = null;

function wakeConsumer() {
  if (consumerWakeResolver) {
    const resolve = consumerWakeResolver;
    consumerWakeResolver = null;
    resolve();
  }
}

function wakeProducer() {
  if (producerWakeResolver) {
    const resolve = producerWakeResolver;
    producerWakeResolver = null;
    resolve();
  }
}

function waitForConsumerEvent(ms, sessionId) {
  return new Promise((resolve) => {
    if (ms <= 0 || sessionId !== activeSessionId) {
      resolve();
      return;
    }
    let timer = null;
    const done = () => {
      if (timer) clearTimeout(timer);
      if (consumerWakeResolver === done) {
        consumerWakeResolver = null;
      }
      resolve();
    };
    consumerWakeResolver = done;
    timer = setTimeout(done, ms);
  });
}

function waitForProducerEvent(ms, sessionId) {
  return new Promise((resolve) => {
    if (ms <= 0 || sessionId !== activeSessionId) {
      resolve();
      return;
    }
    let timer = null;
    const done = () => {
      if (timer) clearTimeout(timer);
      if (producerWakeResolver === done) {
        producerWakeResolver = null;
      }
      resolve();
    };
    producerWakeResolver = done;
    timer = setTimeout(done, ms);
  });
}

function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass({ sampleRate: SAMPLE_RATE });
    gainNode = audioCtx.createGain();
    gainNode.gain.value = currentSettings.volume;
    analyserNode = audioCtx.createAnalyser();
    analyserNode.fftSize = 64;
    analyserNode.smoothingTimeConstant = 0.72;
    gainNode.connect(analyserNode);
    analyserNode.connect(audioCtx.destination);
  }
  if (gainNode && playbackStatus !== 'paused') {
    gainNode.gain.value = currentSettings.volume;
  }
  return audioCtx;
}

// Dedicated ES Module Synthesis Web Worker + In-Process Fallback
let synthWorker = null;
let workerFailed = false;
let workerReqId = 0;
const pendingWorkerRequests = new Map();
let fallbackEngine = null;

function getFallbackEngine() {
  if (!fallbackEngine) {
    fallbackEngine = new KokoroWebGPUEngine({
      ortBaseUrl,
      voicesBaseUrl,
      onProgress: (progress) => {
        downloadProgress = progress;
        broadcastState('DOWNLOAD_PROGRESS');
      },
      onStatusChange: (statusObj) => {
        engineStatus = statusObj;
        if (statusObj.state === 'ready') {
          downloadProgress = null;
        }
        broadcastState('ENGINE_STATUS');
      },
    });
  }
  return fallbackEngine;
}

function ensureSynthWorker() {
  if (workerFailed) return null;
  if (synthWorker) return synthWorker;
  try {
    const workerUrl = new URL('./worker.js', window.location.href).href;
    // CRITICAL: Must be { type: 'module' } because dist/worker.js is bundled as ESM and uses import.meta.url
    synthWorker = new Worker(workerUrl, {
      type: 'module',
      name: 'voxgpu-synth-worker',
    });
    synthWorker.onmessage = (event) => {
      const msg = event.data;
      if (!msg) return;

      if (msg.type === 'WORKER_EVENT') {
        if (msg.event === 'DOWNLOAD_PROGRESS') {
          downloadProgress = msg.progress;
          broadcastState('DOWNLOAD_PROGRESS');
        } else if (msg.event === 'ENGINE_STATUS') {
          engineStatus = msg.status;
          if (msg.status && msg.status.state === 'ready') {
            downloadProgress = null;
          }
          broadcastState('ENGINE_STATUS');
        }
        return;
      }

      if (
        (msg.type === 'WORKER_RESPONSE' || Object.prototype.hasOwnProperty.call(msg, 'ok')) &&
        pendingWorkerRequests.has(msg.id)
      ) {
        const { resolve, reject } = pendingWorkerRequests.get(msg.id);
        pendingWorkerRequests.delete(msg.id);
        if (msg.ok) {
          resolve(msg.result);
        } else {
          reject(new Error(msg.error || 'Worker operation failed'));
        }
      }
    };
    synthWorker.onerror = () => {
      workerFailed = true;
      for (const { reject } of pendingWorkerRequests.values()) {
        reject(new Error('Synthesis worker encountered an error'));
      }
      pendingWorkerRequests.clear();
      synthWorker = null;
    };
    return synthWorker;
  } catch (_) {
    workerFailed = true;
    synthWorker = null;
    return null;
  }
}

function callWorker(action, payload = {}) {
  const worker = ensureSynthWorker();
  if (!worker) {
    return Promise.reject(new Error('Worker unavailable'));
  }
  return new Promise((resolve, reject) => {
    const id = ++workerReqId;
    pendingWorkerRequests.set(id, { resolve, reject });
    worker.postMessage({ id, action, payload });
  });
}

async function synthesizeSentenceOffMainThread(text, options) {
  try {
    const res = await callWorker('SYNTHESIZE', { text, options });
    const samples =
      res.samplesBuffer instanceof ArrayBuffer
        ? new Float32Array(res.samplesBuffer)
        : res.samples instanceof Float32Array
        ? res.samples
        : new Float32Array(res.samples || 0);
    return {
      samples,
      sampleRate: res.sampleRate || SAMPLE_RATE,
      phonemes: res.phonemes,
      inferenceMs: res.inferenceMs,
      audioDurationSec: res.audioDurationSec,
      rtf: res.rtf,
      synthesizedSpeed: res.synthesizedSpeed || options.speed,
      loadedDevice: res.loadedDevice,
      loadedDtype: res.loadedDtype,
    };
  } catch (err) {
    if (!workerFailed) {
      throw err;
    }
    const eng = getFallbackEngine();
    const res = await eng.synthesizeSentence(text, options);
    return {
      ...res,
      loadedDevice: eng.loadedDevice,
      loadedDtype: eng.loadedDtype,
    };
  }
}

async function preloadModelOffMainThread(options) {
  try {
    return await callWorker('PRELOAD_MODEL', options);
  } catch (_) {
    const eng = getFallbackEngine();
    await eng.ensureLoaded(options);
    return {
      loadedDevice: eng.loadedDevice,
      loadedDtype: eng.loadedDtype,
      cacheStatus: await inspectModelCache(options.dtype),
    };
  }
}

async function refreshCacheStatus() {
  try {
    cacheStatus = await inspectModelCache(currentSettings.dtype);
  } catch (_) {}
  return cacheStatus;
}

function buildPublicState() {
  return {
    buildId: OFFSCREEN_BUILD_ID,
    workerActive: !workerFailed && Boolean(synthWorker),
    playbackStatus,
    errorMessage,
    currentText,
    currentSentenceIndex,
    totalSentences: sentences.length,
    currentSentenceText: sentences[currentSentenceIndex] || '',
    chunks: chunkRecords.map((c) => ({
      index: c.index,
      text: c.text,
      status: c.status,
      durationSec: c.durationSec || 0,
      rtf: c.rtf || 0,
      inferenceMs: c.inferenceMs || 0,
    })),
    canExportWav:
      chunkRecords.length > 0 && chunkRecords.some((c) => c.status === 'ready' && c.samples),
    allChunksSynthesized:
      chunkRecords.length > 0 && chunkRecords.every((c) => c.status === 'ready'),
    settings: currentSettings,
    hardwareInfo,
    cacheStatus,
    downloadProgress,
    engineStatus,
    telemetry,
    activeTabId,
  };
}

function broadcastState(reason = 'STATE_UPDATE') {
  const payload = {
    type: 'VOXGPU_STATE_BROADCAST',
    reason,
    state: buildPublicState(),
  };
  chrome.runtime.sendMessage(payload).catch(() => {
    // Ignore when popup is closed and no listener is active
  });
}

function startVisualizerBroadcast() {
  stopVisualizerBroadcast();
  visualizerInterval = setInterval(() => {
    if (playbackStatus !== 'playing' || !analyserNode || !activeSourceNode) return;
    const freqData = new Uint8Array(analyserNode.frequencyBinCount);
    analyserNode.getByteFrequencyData(freqData);
    const bars = Array.from(freqData.slice(0, 20)).map((v) => Math.round((v / 255) * 100));
    chrome.runtime
      .sendMessage({
        type: 'VOXGPU_VISUALIZER_FRAME',
        bars,
        activeTabId,
      })
      .catch(() => {});
  }, 95);
}

function stopVisualizerBroadcast() {
  if (visualizerInterval) {
    clearInterval(visualizerInterval);
    visualizerInterval = null;
  }
}

/**
 * Computes the exact current sample index in activePlaybackRecord.samples based on Web Audio clock.
 */
function captureCurrentSampleOffset() {
  if (
    !activeSourceNode ||
    !activePlaybackRecord ||
    !activePlaybackRecord.samples ||
    !audioCtx
  ) {
    return pausedSampleOffset;
  }
  const elapsedSec = Math.max(0, audioCtx.currentTime - playbackStartCtxTime);
  const consumedOrigSamples = Math.round(elapsedSec * SAMPLE_RATE * playbackRelativeRate);
  return Math.min(
    activePlaybackRecord.samples.length,
    playbackStartSampleOffset + consumedOrigSamples
  );
}

/**
 * Estimates remaining playback seconds on the currently active AudioBufferSourceNode.
 */
function getRemainingPlaybackSec() {
  if (!activeSourceNode || !audioCtx || activePlaybackDurationSec <= 0) {
    return 0;
  }
  const elapsedSec = Math.max(0, audioCtx.currentTime - playbackStartCtxTime);
  return Math.max(0, activePlaybackDurationSec - elapsedSec);
}

function stopActiveAudioSource(reason = 'interrupted') {
  if (activeSourceNode) {
    const node = activeSourceNode;
    activeSourceNode = null;
    try {
      node.onended = null;
      node.stop(0);
    } catch (_) {}
    try {
      node.disconnect();
    } catch (_) {}
  }
  activePlaybackRecord = null;
  activePlaybackDurationSec = 0;
  if (stopCurrentSourceResolver) {
    const resolve = stopCurrentSourceResolver;
    stopCurrentSourceResolver = null;
    resolve(reason);
  }
}

/**
 * Plays a sentence chunk from `startSampleOffset`, applying instantaneous pitch-preserving WSOLA
 * time-stretching if the user's current speed setting differs from the chunk's synthesized speed.
 */
async function playChunkRecord(record, sessionId, startSampleOffset = 0) {
  const fullSamples = record && record.samples;
  if (!fullSamples || fullSamples.length === 0 || sessionId !== activeSessionId) {
    return 'completed';
  }
  // If startSampleOffset is very close to the end (<50ms left), treat as start of sentence (0) if paused/resumed, or completed
  const safeOffset =
    startSampleOffset > 0 && startSampleOffset < fullSamples.length - 600
      ? startSampleOffset
      : 0;

  if (playbackStatus === 'paused') {
    return 'paused';
  }

  const ctx = ensureAudioContext();
  if (ctx.state === 'suspended') {
    await ctx.resume().catch(() => {});
  }
  if (sessionId !== activeSessionId) {
    return 'interrupted';
  }
  if (playbackStatus === 'paused') {
    return 'paused';
  }

  // Ensure gain is restored to current volume before starting source
  if (gainNode) {
    try {
      gainNode.gain.cancelScheduledValues(0);
      gainNode.gain.setValueAtTime(currentSettings.volume, ctx.currentTime);
      gainNode.gain.value = currentSettings.volume;
    } catch (_) {
      gainNode.gain.value = currentSettings.volume;
    }
  }

  const remainingOrig = safeOffset > 0 ? fullSamples.subarray(safeOffset) : fullSamples;
  if (remainingOrig.length < 64) {
    return 'completed';
  }

  const synthSpeed = Number(record.synthesizedSpeed) || currentSettings.speed || 1.0;
  const targetSpeed = Number(currentSettings.speed) || 1.0;
  const relativeRate = targetSpeed / synthSpeed;

  let playSamples;
  if (Math.abs(relativeRate - 1.0) > 0.015) {
    playSamples = timeStretchPcmWSOLA(remainingOrig, relativeRate, SAMPLE_RATE);
  } else if (safeOffset > 0) {
    playSamples = new Float32Array(remainingOrig);
    applyMicroFade(playSamples, SAMPLE_RATE);
  } else {
    playSamples = remainingOrig;
  }

  if (!playSamples || playSamples.length === 0) {
    return 'completed';
  }

  return new Promise((resolve) => {
    if (sessionId !== activeSessionId) {
      resolve('interrupted');
      return;
    }
    if (playbackStatus === 'paused') {
      resolve('paused');
      return;
    }

    const audioBuffer = ctx.createBuffer(1, playSamples.length, SAMPLE_RATE);
    audioBuffer.copyToChannel(playSamples, 0);

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(gainNode);

    activeSourceNode = source;
    activePlaybackRecord = record;
    playbackStartCtxTime = ctx.currentTime;
    playbackStartSampleOffset = safeOffset;
    playbackRelativeRate = relativeRate;
    activePlaybackDurationSec = playSamples.length / SAMPLE_RATE;
    stopCurrentSourceResolver = resolve;

    source.onended = () => {
      if (activeSourceNode === source) {
        activeSourceNode = null;
        activePlaybackRecord = null;
        activePlaybackDurationSec = 0;
      }
      if (stopCurrentSourceResolver === resolve) {
        stopCurrentSourceResolver = null;
      }
      resolve('completed');
    };

    source.start(0);
    wakeProducer();
  });
}

/**
 * Ensures a single lookahead synthesis producer loop is active for `sessionId`.
 */
function ensureSynthesisProducer(sessionId) {
  if (isProducerLoopActive) {
    wakeProducer();
    return;
  }
  runSynthesisProducer(sessionId);
}

/**
 * Ensures the audio consumer loop is running for `sessionId`.
 */
function ensureAudioConsumer(sessionId) {
  if (isConsumerLoopActive) {
    wakeConsumer();
    return;
  }
  runAudioConsumer(sessionId);
}

/**
 * Lookahead producer loop: synthesizes currentSentenceIndex first, then up to LOOKAHEAD_SENTENCES ahead.
 * Because synthesis executes in a dedicated Web Worker, the offscreen main thread stays 100% free.
 * If the worker ever falls back to main-thread execution, lookahead waits while activeSourceNode is playing
 * so the main thread is NEVER blocked while audio is playing.
 */
async function runSynthesisProducer(sessionId) {
  if (isProducerLoopActive) return;
  isProducerLoopActive = true;

  try {
    while (sessionId === activeSessionId && sentences.length > 0 && playbackStatus !== 'idle') {
      const currentRecord = chunkRecords[currentSentenceIndex];

      if (
        currentRecord &&
        currentRecord.status === 'ready' &&
        !activeSourceNode &&
        playbackStatus !== 'paused'
      ) {
        await waitForProducerEvent(25, sessionId);
        if (sessionId !== activeSessionId) break;
      }

      // If running in fallback mode without a Web Worker, never block the main thread while audio is actively playing!
      if (workerFailed && activeSourceNode && playbackStatus === 'playing') {
        await waitForProducerEvent(80, sessionId);
        continue;
      }

      const maxLookahead = Math.min(
        sentences.length - 1,
        currentSentenceIndex + LOOKAHEAD_SENTENCES
      );

      // 1. Prioritize any 'pending' chunk in the lookahead window
      let targetIndex = -1;
      for (let i = currentSentenceIndex; i <= maxLookahead; i++) {
        if (chunkRecords[i] && chunkRecords[i].status === 'pending') {
          targetIndex = i;
          break;
        }
      }

      // 2. Next, check if any upcoming chunk in the lookahead window needs native speed re-synthesis
      if (targetIndex === -1) {
        for (let i = currentSentenceIndex + 1; i <= maxLookahead; i++) {
          if (chunkRecords[i] && chunkRecords[i].needsResynth) {
            targetIndex = i;
            break;
          }
        }
      }

      if (targetIndex === -1) {
        const anyRemaining = chunkRecords.some(
          (c, idx) => idx >= currentSentenceIndex && (c.status === 'pending' || c.needsResynth)
        );
        if (!anyRemaining) {
          break;
        }
        await waitForProducerEvent(120, sessionId);
        continue;
      }

      const nextChunkReady =
        chunkRecords[currentSentenceIndex + 1] &&
        chunkRecords[currentSentenceIndex + 1].status === 'ready';
      if (
        targetIndex > currentSentenceIndex &&
        activeSourceNode &&
        (targetIndex > currentSentenceIndex + 1 || nextChunkReady)
      ) {
        const remSec = getRemainingPlaybackSec();
        if (remSec > 0 && remSec < 0.25) {
          await waitForProducerEvent(Math.round(remSec * 1000) + 30, sessionId);
          continue;
        }
      }

      const record = chunkRecords[targetIndex];
      const wasAlreadyReady = record.status === 'ready' && Boolean(record.samples);
      if (!wasAlreadyReady) {
        record.status = 'synthesizing';
        broadcastState('CHUNK_SYNTHESIZING');
      }

      const synthGen = synthesisGeneration;
      const synthOpts = {
        voice: currentSettings.voice,
        blendEnabled: currentSettings.blendEnabled,
        secondaryVoice: currentSettings.secondaryVoice,
        blendWeight: currentSettings.blendWeight,
        speed: currentSettings.speed,
        dtype: currentSettings.dtype,
        device: currentSettings.device,
      };

      try {
        const result = await synthesizeSentenceOffMainThread(record.text, synthOpts);
        if (sessionId !== activeSessionId) return;

        // Check if voice/blend/model changed while this sentence was synthesizing
        const voiceOrModelChangedDuringSynth =
          synthOpts.voice !== currentSettings.voice ||
          synthOpts.blendEnabled !== currentSettings.blendEnabled ||
          synthOpts.secondaryVoice !== currentSettings.secondaryVoice ||
          synthOpts.blendWeight !== currentSettings.blendWeight ||
          synthOpts.dtype !== currentSettings.dtype ||
          synthOpts.device !== currentSettings.device;

        if (voiceOrModelChangedDuringSynth) {
          record.status = 'pending';
          record.samples = null;
          record.needsResynth = false;
          continue;
        }

        if (result.loadedDevice && result.loadedDtype) {
          engineStatus = {
            state: 'ready',
            device: result.loadedDevice,
            dtype: result.loadedDtype,
            message: `Ready (${result.loadedDtype.toUpperCase()} • ${result.loadedDevice.toUpperCase()})`,
          };
        }

        record.samples = result.samples;
        record.synthesizedSpeed = result.synthesizedSpeed || synthOpts.speed;
        record.needsResynth =
          synthGen !== synthesisGeneration &&
          Math.abs(record.synthesizedSpeed - currentSettings.speed) > 0.015;
        record.durationSec = result.audioDurationSec;
        record.rtf = result.rtf;
        record.inferenceMs = result.inferenceMs;
        record.status = 'ready';

        telemetry = {
          lastRtf: result.rtf,
          lastInferenceMs: result.inferenceMs,
          sampleRate: SAMPLE_RATE,
        };

        wakeConsumer();
        broadcastState('CHUNK_READY');

        if (sessionId === activeSessionId) {
          await waitForProducerEvent(25, sessionId);
        }
      } catch (err) {
        if (sessionId !== activeSessionId) return;
        record.status = 'error';
        errorMessage = err && err.message ? err.message : 'Speech synthesis failed';
        playbackStatus = 'error';
        wakeConsumer();
        broadcastState('SYNTHESIS_ERROR');
        return;
      }
    }
  } finally {
    isProducerLoopActive = false;
  }
}

/**
 * Consumer loop: plays synthesized sentence buffers sequentially with sample-accurate pause/resume
 * and instant mid-sentence speed adjustment.
 */
async function runAudioConsumer(sessionId) {
  if (isConsumerLoopActive) return;
  isConsumerLoopActive = true;
  startVisualizerBroadcast();

  try {
    while (sessionId === activeSessionId && currentSentenceIndex < sentences.length) {
      // Wait while paused
      if (playbackStatus === 'paused') {
        await waitForConsumerEvent(250, sessionId);
        continue;
      }

      const record = chunkRecords[currentSentenceIndex];
      if (!record) break;

      if (record.status === 'error') {
        playbackStatus = 'error';
        broadcastState('PLAYBACK_ERROR');
        return;
      }

      if (record.status !== 'ready' || !record.samples) {
        if (playbackStatus !== 'paused' && playbackStatus !== 'loading') {
          playbackStatus = 'loading';
          broadcastState('WAITING_FOR_CHUNK');
        }
        ensureSynthesisProducer(sessionId);
        await waitForConsumerEvent(90, sessionId);
        continue;
      }

      if (playbackStatus === 'paused' || sessionId !== activeSessionId) {
        continue;
      }

      // Chunk is ready! Start playing from pausedSampleOffset (0 for fresh sentence)
      if (playbackStatus !== 'playing') {
        playbackStatus = 'playing';
      }
      broadcastState('SENTENCE_PLAYING');

      const playOutcome = await playChunkRecord(record, sessionId, pausedSampleOffset);
      if (sessionId !== activeSessionId) return;

      // If paused or speed-adjusted mid-sentence, loop again on the same sentence using updated pausedSampleOffset
      if (
        playOutcome === 'paused' ||
        playOutcome === 'speed_changed' ||
        playOutcome === 'interrupted'
      ) {
        continue;
      }

      // Sentence finished naturally
      pausedSampleOffset = 0;

      // Wait while paused before advancing
      while (sessionId === activeSessionId && playbackStatus === 'paused') {
        await waitForConsumerEvent(250, sessionId);
      }
      if (sessionId !== activeSessionId) return;

      if (currentSentenceIndex < sentences.length - 1 && currentSettings.pauseMs > 0) {
        const isTerminalSentence = /[.!?。！？]["')\]}”’»]*$/.test((record.text || '').trim());
        const effectivePauseMs = isTerminalSentence
          ? currentSettings.pauseMs
          : Math.min(45, Math.round(currentSettings.pauseMs * 0.25));

        if (effectivePauseMs > 0) {
          await waitForConsumerEvent(effectivePauseMs, sessionId);
        }
      }
      if (sessionId !== activeSessionId) return;

      if (playbackStatus === 'paused') {
        continue;
      }

      currentSentenceIndex++;
      pausedSampleOffset = 0;
      wakeProducer();
      broadcastState('SENTENCE_ADVANCED');
    }

    if (sessionId === activeSessionId && currentSentenceIndex >= sentences.length) {
      playbackStatus = 'idle';
      currentSentenceIndex = 0;
      pausedSampleOffset = 0;
      broadcastState('PLAYBACK_FINISHED');
    }
  } finally {
    isConsumerLoopActive = false;
    if (sessionId === activeSessionId) {
      stopVisualizerBroadcast();
    }
  }
}

/**
 * Starts a new reading session for the given text.
 */
async function startSpeechSession({ text, settings, tabId = null, startIndex = 0 }) {
  if (settings) {
    currentSettings = sanitizeSettings({ ...currentSettings, ...settings });
  }
  if (tabId !== null && tabId !== undefined) {
    activeTabId = tabId;
  }

  const parsedSentences = splitTextIntoSentences(text);
  if (parsedSentences.length === 0) {
    errorMessage = 'Please enter or select some text to read out loud.';
    playbackStatus = 'idle';
    broadcastState('EMPTY_TEXT');
    return buildPublicState();
  }

  // Cancel any existing playback
  activeSessionId++;
  synthesisGeneration++;
  const sessionId = activeSessionId;
  stopActiveAudioSource('interrupted');
  wakeConsumer();
  wakeProducer();

  currentText = text;
  sentences = parsedSentences;
  currentSentenceIndex = Math.max(0, Math.min(parsedSentences.length - 1, Number(startIndex) || 0));
  pausedSampleOffset = 0;
  errorMessage = '';
  playbackStatus = 'loading';

  chunkRecords = parsedSentences.map((sentenceText, idx) => ({
    index: idx,
    text: sentenceText,
    status: 'pending',
    samples: null,
    synthesizedSpeed: currentSettings.speed,
    needsResynth: false,
    durationSec: 0,
    rtf: 0,
    inferenceMs: 0,
  }));

  const ctx = ensureAudioContext();
  if (ctx && ctx.state === 'suspended') {
    await ctx.resume().catch(() => {});
  }
  if (gainNode && ctx) {
    try {
      gainNode.gain.cancelScheduledValues(0);
      gainNode.gain.setValueAtTime(currentSettings.volume, ctx.currentTime);
      gainNode.gain.value = currentSettings.volume;
    } catch (_) {
      gainNode.gain.value = currentSettings.volume;
    }
  }

  broadcastState('SESSION_STARTED');

  // Launch producer and consumer loops
  ensureSynthesisProducer(sessionId);
  ensureAudioConsumer(sessionId);

  return buildPublicState();
}

/**
 * Synchronously cuts audio output mid-sentence and records the exact sample offset
 * (with a slight 35ms phoneme-onset rewind) so Resume continues cleanly from the same spot
 * (or the start of the sentence if paused right at the beginning).
 */
function pauseSpeech() {
  if (activeSourceNode || playbackStatus === 'playing' || playbackStatus === 'loading') {
    if (activeSourceNode) {
      const rawOffset = captureCurrentSampleOffset();
      const rewindSamples = Math.round(SAMPLE_RATE * 0.035);
      pausedSampleOffset =
        rawOffset > Math.round(SAMPLE_RATE * 0.08) ? Math.max(0, rawOffset - rewindSamples) : 0;
    }
    playbackStatus = 'paused';

    // 1. Immediately silence gain node on Web Audio clock
    if (gainNode && audioCtx) {
      try {
        gainNode.gain.cancelScheduledValues(0);
        gainNode.gain.setValueAtTime(0, 0);
        gainNode.gain.value = 0;
      } catch (_) {}
    }

    // 2. Immediately stop and disconnect the active AudioBufferSourceNode
    stopActiveAudioSource('paused');

    // 3. Also suspend AudioContext hardware output stream (non-blocking) for instant hardware cutoff
    if (audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }

    wakeConsumer();
    wakeProducer();
    broadcastState('PAUSED');
  }
  return buildPublicState();
}

async function resumeSpeech() {
  if (playbackStatus === 'paused' && sentences.length > 0) {
    const currentRecord = chunkRecords[currentSentenceIndex];
    playbackStatus =
      currentRecord && currentRecord.status === 'ready' && currentRecord.samples
        ? 'playing'
        : 'loading';

    const ctx = ensureAudioContext();
    if (ctx && ctx.state === 'suspended') {
      await ctx.resume().catch(() => {});
    }
    if (gainNode && ctx) {
      try {
        gainNode.gain.cancelScheduledValues(0);
        gainNode.gain.setValueAtTime(currentSettings.volume, ctx.currentTime);
        gainNode.gain.value = currentSettings.volume;
      } catch (_) {
        gainNode.gain.value = currentSettings.volume;
      }
    }

    ensureSynthesisProducer(activeSessionId);
    ensureAudioConsumer(activeSessionId);
    wakeConsumer();
    wakeProducer();
    broadcastState('RESUMED');
  } else if (playbackStatus === 'idle' && currentText) {
    return startSpeechSession({ text: currentText, settings: currentSettings, tabId: activeTabId });
  }
  return buildPublicState();
}

function stopSpeech(clearText = false) {
  activeSessionId++;
  synthesisGeneration++;
  stopActiveAudioSource('interrupted');
  stopVisualizerBroadcast();
  playbackStatus = 'idle';
  currentSentenceIndex = 0;
  pausedSampleOffset = 0;
  errorMessage = '';
  if (clearText) {
    currentText = '';
    sentences = [];
    chunkRecords = [];
  }
  wakeConsumer();
  wakeProducer();
  broadcastState('STOPPED');
  return buildPublicState();
}

async function seekToSentence(targetIndex, fallbackText = '') {
  if (sentences.length === 0 && fallbackText && fallbackText.trim()) {
    return startSpeechSession({
      text: fallbackText,
      settings: currentSettings,
      tabId: activeTabId,
      startIndex: targetIndex,
    });
  }
  if (sentences.length === 0) return buildPublicState();

  const clamped = Math.max(0, Math.min(sentences.length - 1, Number(targetIndex) || 0));
  currentSentenceIndex = clamped;
  pausedSampleOffset = 0;

  if (playbackStatus === 'idle') {
    activeSessionId++;
    const sessionId = activeSessionId;
    const targetRecord = chunkRecords[clamped];
    playbackStatus =
      targetRecord && targetRecord.status === 'ready' && targetRecord.samples
        ? 'playing'
        : 'loading';
    const ctx = ensureAudioContext();
    if (ctx && ctx.state === 'suspended') {
      await ctx.resume().catch(() => {});
    }
    ensureSynthesisProducer(sessionId);
    ensureAudioConsumer(sessionId);
  } else {
    if (playbackStatus === 'paused') {
      const targetRecord = chunkRecords[clamped];
      playbackStatus =
        targetRecord && targetRecord.status === 'ready' && targetRecord.samples
          ? 'playing'
          : 'loading';
      const ctx = ensureAudioContext();
      if (ctx && ctx.state === 'suspended') {
        await ctx.resume().catch(() => {});
      }
      if (gainNode && ctx) {
        try {
          gainNode.gain.cancelScheduledValues(0);
          gainNode.gain.setValueAtTime(currentSettings.volume, ctx.currentTime);
          gainNode.gain.value = currentSettings.volume;
        } catch (_) {}
      }
    }
    stopActiveAudioSource('interrupted');
    ensureSynthesisProducer(activeSessionId);
    ensureAudioConsumer(activeSessionId);
    wakeConsumer();
    wakeProducer();
  }

  broadcastState('SEEKED');
  return buildPublicState();
}

async function updateLiveSettings(partialSettings) {
  const prev = { ...currentSettings };
  currentSettings = sanitizeSettings({ ...currentSettings, ...partialSettings });

  if (gainNode && playbackStatus !== 'paused') {
    gainNode.gain.value = currentSettings.volume;
  }

  if (prev.dtype !== currentSettings.dtype) {
    await refreshCacheStatus();
  }

  const voiceOrModelChanged =
    prev.voice !== currentSettings.voice ||
    prev.blendEnabled !== currentSettings.blendEnabled ||
    prev.secondaryVoice !== currentSettings.secondaryVoice ||
    prev.blendWeight !== currentSettings.blendWeight ||
    prev.dtype !== currentSettings.dtype ||
    prev.device !== currentSettings.device;

  const speedChanged = Math.abs(prev.speed - currentSettings.speed) > 0.005;

  if (chunkRecords.length > 0 && playbackStatus !== 'idle') {
    if (voiceOrModelChanged) {
      synthesisGeneration++;
      pausedSampleOffset = 0;
      for (let i = currentSentenceIndex; i < chunkRecords.length; i++) {
        chunkRecords[i].status = 'pending';
        chunkRecords[i].samples = null;
        chunkRecords[i].needsResynth = false;
      }
      if (activeSourceNode) {
        stopActiveAudioSource('interrupted');
      }
      ensureSynthesisProducer(activeSessionId);
      wakeProducer();
      wakeConsumer();
    } else if (speedChanged) {
      synthesisGeneration++;
      for (let i = currentSentenceIndex + 1; i < chunkRecords.length; i++) {
        if (chunkRecords[i].status === 'ready' && chunkRecords[i].samples) {
          chunkRecords[i].needsResynth =
            Math.abs((chunkRecords[i].synthesizedSpeed || 1.0) - currentSettings.speed) > 0.015;
        }
      }
      if (playbackStatus === 'playing' && activeSourceNode) {
        pausedSampleOffset = captureCurrentSampleOffset();
        stopActiveAudioSource('speed_changed');
      }
      ensureSynthesisProducer(activeSessionId);
      wakeProducer();
      wakeConsumer();
    }
  }

  broadcastState('SETTINGS_UPDATED');
  return buildPublicState();
}

/**
 * Synthesizes any remaining pending chunks in the current session and returns a WAV Blob URL.
 */
async function exportCurrentSessionWav() {
  if (chunkRecords.length === 0) {
    throw new Error('No synthesized speech available to export.');
  }

  for (let i = 0; i < chunkRecords.length; i++) {
    const rec = chunkRecords[i];
    if (!rec.samples) {
      const res = await synthesizeSentenceOffMainThread(rec.text, {
        voice: currentSettings.voice,
        blendEnabled: currentSettings.blendEnabled,
        secondaryVoice: currentSettings.secondaryVoice,
        blendWeight: currentSettings.blendWeight,
        speed: currentSettings.speed,
        dtype: currentSettings.dtype,
        device: currentSettings.device,
      });
      rec.samples = res.samples;
      rec.synthesizedSpeed = res.synthesizedSpeed || currentSettings.speed;
      rec.needsResynth = false;
      rec.durationSec = res.audioDurationSec;
      rec.rtf = res.rtf;
      rec.inferenceMs = res.inferenceMs;
      rec.status = 'ready';
    }
  }

  const buffers = chunkRecords
    .map((c) => {
      if (!c.samples) return null;
      const ratio = currentSettings.speed / (c.synthesizedSpeed || currentSettings.speed || 1.0);
      return Math.abs(ratio - 1.0) > 0.015
        ? timeStretchPcmWSOLA(c.samples, ratio, SAMPLE_RATE)
        : c.samples;
    })
    .filter(Boolean);
  const wavArrayBuffer = encodeWavFromBuffers(buffers, SAMPLE_RATE, currentSettings.pauseMs);
  const bytes = new Uint8Array(wavArrayBuffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
  }
  const base64Wav = btoa(binary);
  broadcastState('WAV_EXPORTED');
  return {
    dataUrl: `data:audio/wav;base64,${base64Wav}`,
    byteLength: wavArrayBuffer.byteLength,
  };
}

// Initialize hardware probe and cache inspection on startup
(async () => {
  ensureSynthWorker();
  hardwareInfo = await probeWebGPUAndStorage();
  await refreshCacheStatus();
  broadcastState('OFFSCREEN_INIT');
})();

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message || message.target !== 'offscreen') {
    return false;
  }

  // Handle synchronous PAUSE_SPEECH immediately without async queuing
  if (message.action === 'PAUSE_SPEECH') {
    const state = pauseSpeech();
    sendResponse({ ok: true, state });
    return false;
  }

  (async () => {
    try {
      switch (message.action) {
        case 'GET_STATE': {
          hardwareInfo = await probeWebGPUAndStorage();
          await refreshCacheStatus();
          sendResponse({ ok: true, state: buildPublicState() });
          break;
        }
        case 'START_SPEECH': {
          const state = await startSpeechSession({
            text: message.text || '',
            settings: message.settings,
            tabId: message.tabId,
            startIndex: message.startIndex || 0,
          });
          sendResponse({ ok: true, state });
          break;
        }
        case 'RESUME_SPEECH': {
          const state = await resumeSpeech();
          sendResponse({ ok: true, state });
          break;
        }
        case 'TOGGLE_PLAY_PAUSE': {
          let state;
          if (activeSourceNode || playbackStatus === 'playing' || playbackStatus === 'loading') {
            state = pauseSpeech();
          } else if (playbackStatus === 'paused') {
            const incomingText = typeof message.text === 'string' ? message.text.trim() : '';
            if (message.forceRestartWithText && incomingText && incomingText !== currentText.trim()) {
              state = await startSpeechSession({
                text: incomingText,
                settings: message.settings || currentSettings,
                tabId: message.tabId ?? activeTabId,
              });
            } else {
              state = await resumeSpeech();
            }
          } else {
            const textToRead = (typeof message.text === 'string' && message.text.trim()) || currentText;
            if (textToRead) {
              state = await startSpeechSession({
                text: textToRead,
                settings: message.settings || currentSettings,
                tabId: message.tabId ?? activeTabId,
              });
            } else {
              state = buildPublicState();
            }
          }
          sendResponse({ ok: true, state });
          break;
        }
        case 'STOP_SPEECH': {
          const state = stopSpeech(Boolean(message.clearText));
          sendResponse({ ok: true, state });
          break;
        }
        case 'SEEK_SENTENCE': {
          const state = await seekToSentence(message.index, message.text || '');
          sendResponse({ ok: true, state });
          break;
        }
        case 'UPDATE_SETTINGS': {
          const state = await updateLiveSettings(message.settings || {});
          sendResponse({ ok: true, state });
          break;
        }
        case 'PRELOAD_MODEL': {
          if (message.settings) {
            currentSettings = sanitizeSettings({ ...currentSettings, ...message.settings });
          }
          await preloadModelOffMainThread({
            dtype: currentSettings.dtype,
            device: currentSettings.device,
          });
          await refreshCacheStatus();
          sendResponse({ ok: true, state: buildPublicState() });
          break;
        }
        case 'CLEAR_CACHE': {
          stopSpeech(false);
          try {
            await callWorker('CLEAR_CACHE', {});
          } catch (_) {
            await purgeModelCache();
          }
          if (fallbackEngine) {
            fallbackEngine.model = null;
            fallbackEngine.tokenizer = null;
            fallbackEngine.loadedDtype = null;
            fallbackEngine.loadedDevice = null;
          }
          engineStatus = {
            state: 'idle',
            device: currentSettings.device,
            dtype: currentSettings.dtype,
            message: 'Model cache cleared',
          };
          await refreshCacheStatus();
          broadcastState('CACHE_CLEARED');
          sendResponse({ ok: true, state: buildPublicState() });
          break;
        }
        case 'EXPORT_WAV': {
          const wavResult = await exportCurrentSessionWav();
          sendResponse({ ok: true, ...wavResult, state: buildPublicState() });
          break;
        }
        default:
          sendResponse({ ok: false, error: `Unknown offscreen action: ${message.action}` });
      }
    } catch (err) {
      sendResponse({
        ok: false,
        error: err && err.message ? err.message : 'Offscreen operation failed',
      });
    }
  })();

  return true; // Async response
});
