/**
 * Read Out Loud — Simplified Organic Popup Controller.
 * Built strictly with safe DOM APIs (createElement, textContent, replaceChildren)
 * and strict allow-list validation on all settings.
 */

import {
  VOICE_CATALOG,
  DTYPE_OPTIONS,
  DEFAULT_SETTINGS,
  sanitizeSettings,
} from './shared/voices.js';
import { splitTextIntoSentences } from './shared/text-chunker.js';

const DEMO_PASSAGE =
  'Welcome to Read Out Loud! Every sentence is spoken naturally right inside your browser with complete privacy. ' +
  'You can pause at any moment and resume from the exact same spot, or click any sentence below to jump straight to it. ' +
  'Open Settings above whenever you want to adjust the speaking speed or try a different voice.';

let currentSettings = { ...DEFAULT_SETTINGS };
let currentCategoryFilter = 'all';
let latestState = null;
let statusTimeout = null;
let hasPendingTextEdit = false;
let speedInputDebounce = null;
let lastQueueSignature = '';
let isSettingsOpen = false;

// DOM references
const els = {
  headerVoiceSummary: document.getElementById('header-voice-summary'),
  btnToggleSettings: document.getElementById('btn-toggle-settings'),
  settingsToggleLabel: document.getElementById('settings-toggle-label'),
  settingsDrawer: document.getElementById('settings-drawer'),

  downloadBanner: document.getElementById('download-banner'),
  downloadTitle: document.getElementById('download-title'),
  downloadPercent: document.getElementById('download-percent'),
  downloadFill: document.getElementById('download-fill'),
  downloadBytes: document.getElementById('download-bytes'),
  statusBanner: document.getElementById('status-banner'),

  btnGrabSelection: document.getElementById('btn-grab-selection'),
  btnGrabArticle: document.getElementById('btn-grab-article'),
  btnSampleText: document.getElementById('btn-sample-text'),
  btnClearText: document.getElementById('btn-clear-text'),
  textInput: document.getElementById('text-input'),

  btnPrev: document.getElementById('btn-prev'),
  btnPlayPause: document.getElementById('btn-play-pause'),
  btnPlayIcon: document.getElementById('btn-play-icon'),
  btnPlayLabel: document.getElementById('btn-play-label'),
  btnNext: document.getElementById('btn-next'),

  sentenceQueueWrap: document.getElementById('sentence-queue-wrap'),
  queueTitle: document.getElementById('queue-title'),
  queueCounter: document.getElementById('queue-counter'),
  sentenceQueueList: document.getElementById('sentence-queue-list'),

  voiceCategoryBar: document.getElementById('voice-category-bar'),
  selectVoice: document.getElementById('select-voice'),
  btnPreviewVoice: document.getElementById('btn-preview-voice'),
  voiceDescription: document.getElementById('voice-description'),

  checkBlend: document.getElementById('check-blend'),
  blendControls: document.getElementById('blend-controls'),
  selectSecondaryVoice: document.getElementById('select-secondary-voice'),
  sliderBlend: document.getElementById('slider-blend'),
  labelBlendRatio: document.getElementById('label-blend-ratio'),

  sliderSpeed: document.getElementById('slider-speed'),
  labelSpeed: document.getElementById('label-speed'),
  sliderPause: document.getElementById('slider-pause'),
  labelPause: document.getElementById('label-pause'),
  sliderVolume: document.getElementById('slider-volume'),
  labelVolume: document.getElementById('label-volume'),

  selectDevice: document.getElementById('select-device'),
  selectDtype: document.getElementById('select-dtype'),
  btnExportWav: document.getElementById('btn-export-wav'),
  btnPreloadModel: document.getElementById('btn-preload-model'),
  btnClearCache: document.getElementById('btn-clear-cache'),
  checkFloatingPlayer: document.getElementById('check-floating-player'),
};

function showStatusMessage(msg, isError = false, durationMs = 4000) {
  if (statusTimeout) clearTimeout(statusTimeout);
  els.statusBanner.textContent = msg;
  els.statusBanner.className = isError ? 'status-banner error' : 'status-banner';
  if (durationMs > 0) {
    statusTimeout = setTimeout(() => {
      els.statusBanner.classList.add('hidden');
    }, durationMs);
  }
}

function toggleSettingsDrawer(forceState) {
  isSettingsOpen = typeof forceState === 'boolean' ? forceState : !isSettingsOpen;
  els.settingsDrawer.classList.toggle('open', isSettingsOpen);
  els.settingsDrawer.setAttribute('aria-hidden', String(!isSettingsOpen));
  els.btnToggleSettings.classList.toggle('active', isSettingsOpen);
  els.btnToggleSettings.setAttribute('aria-expanded', String(isSettingsOpen));
  els.settingsToggleLabel.textContent = isSettingsOpen ? 'Done' : 'Settings';
}

function updateHeaderSummary() {
  const voiceMeta = VOICE_CATALOG[currentSettings.voice] || VOICE_CATALOG.af_heart;
  const speedStr = `${Number(currentSettings.speed || 1).toFixed(2).replace(/\.00$/, '.0')}x`;
  if (currentSettings.blendEnabled) {
    const secMeta = VOICE_CATALOG[currentSettings.secondaryVoice] || VOICE_CATALOG.am_michael;
    els.headerVoiceSummary.textContent = `${voiceMeta.name} + ${secMeta.name} • ${speedStr}`;
  } else {
    els.headerVoiceSummary.textContent = `${voiceMeta.name} • ${speedStr}`;
  }
}

function populateVoiceDropdowns() {
  const voices = Object.values(VOICE_CATALOG);
  const filtered =
    currentCategoryFilter === 'all'
      ? voices
      : voices.filter((v) => v.category === currentCategoryFilter);

  els.selectVoice.replaceChildren();
  for (const v of filtered) {
    const opt = document.createElement('option');
    opt.value = v.id;
    opt.textContent = `${v.name} — ${v.accentLabel} ${v.gender}`;
    els.selectVoice.appendChild(opt);
  }

  if (!filtered.some((v) => v.id === currentSettings.voice) && filtered.length > 0) {
    currentSettings.voice = filtered[0].id;
  }
  els.selectVoice.value = currentSettings.voice;
  updateVoiceHint();

  els.selectSecondaryVoice.replaceChildren();
  for (const v of voices) {
    const opt = document.createElement('option');
    opt.value = v.id;
    opt.textContent = `${v.name} (${v.accentLabel} ${v.gender})`;
    els.selectSecondaryVoice.appendChild(opt);
  }
  els.selectSecondaryVoice.value = currentSettings.secondaryVoice;
}

function updateVoiceHint() {
  const meta = VOICE_CATALOG[currentSettings.voice];
  if (meta) {
    els.voiceDescription.textContent = `${meta.traits} • ${meta.accentLabel}`;
  }
  updateHeaderSummary();
}

function applySettingsToForm(settings) {
  currentSettings = sanitizeSettings(settings);

  populateVoiceDropdowns();
  els.checkBlend.checked = currentSettings.blendEnabled;
  els.blendControls.classList.toggle('hidden', !currentSettings.blendEnabled);
  els.selectSecondaryVoice.value = currentSettings.secondaryVoice;
  els.sliderBlend.value = String(currentSettings.blendWeight);
  const pPct = Math.round(currentSettings.blendWeight * 100);
  els.labelBlendRatio.textContent = `${pPct}% / ${100 - pPct}%`;

  els.sliderSpeed.value = String(currentSettings.speed);
  els.labelSpeed.textContent = `${currentSettings.speed.toFixed(2)}x`;

  els.sliderPause.value = String(currentSettings.pauseMs);
  els.labelPause.textContent = `${currentSettings.pauseMs} ms`;

  els.sliderVolume.value = String(currentSettings.volume);
  els.labelVolume.textContent = `${Math.round(currentSettings.volume * 100)}%`;

  els.selectDevice.value = currentSettings.device;
  els.selectDtype.value = currentSettings.dtype;
  els.checkFloatingPlayer.checked = currentSettings.showFloatingPlayer;

  updateHeaderSummary();
}

async function persistAndSyncSettings(partial) {
  currentSettings = sanitizeSettings({ ...currentSettings, ...partial });
  updateHeaderSummary();
  const resp = await chrome.runtime.sendMessage({
    target: 'background',
    action: 'SAVE_SETTINGS',
    settings: currentSettings,
  });
  if (resp && resp.state) {
    renderState(resp.state);
  }
}

/**
 * Renders the sentences list with organic readiness status badges.
 * If a live session is active (or matches the text box), uses the engine's chunk readiness statuses.
 * Otherwise, previews the sentences from the text box so the user can see and click any sentence.
 */
function renderSentenceQueue(state) {
  const status = (state && state.playbackStatus) || 'idle';
  const stateChunks = (state && state.chunks) || [];
  const textVal = (els.textInput.value || '').trim();
  const stateText = ((state && state.currentText) || '').trim();

  const useLiveChunks =
    stateChunks.length > 0 &&
    (status !== 'idle' || (!hasPendingTextEdit && textVal === stateText));

  let displayChunks = [];
  if (useLiveChunks) {
    displayChunks = stateChunks;
  } else if (textVal) {
    const previewSentences = splitTextIntoSentences(textVal);
    displayChunks = previewSentences.map((s, idx) => ({
      index: idx,
      text: s,
      status: 'preview',
    }));
  }

  if (displayChunks.length === 0) {
    els.queueCounter.textContent = '0 sentences';
    if (lastQueueSignature !== 'empty') {
      lastQueueSignature = 'empty';
      els.sentenceQueueList.replaceChildren();
      const emptyEl = document.createElement('div');
      emptyEl.className = 'sentence-empty';
      emptyEl.textContent = 'Enter or select text above to see sentences here.';
      els.sentenceQueueList.appendChild(emptyEl);
    }
    return;
  }

  const activeIdx = useLiveChunks ? state.currentSentenceIndex || 0 : 0;
  if (status !== 'idle') {
    els.queueCounter.textContent = `Sentence ${Math.min(displayChunks.length, activeIdx + 1)} of ${displayChunks.length}`;
  } else {
    els.queueCounter.textContent = `${displayChunks.length} sentence${displayChunks.length === 1 ? '' : 's'}`;
  }

  const signature = `${status}:${useLiveChunks}:${activeIdx}:${displayChunks.map((c) => `${c.index}:${c.status}:${c.text.length}`).join('|')}`;
  if (signature === lastQueueSignature) {
    return;
  }
  lastQueueSignature = signature;

  els.sentenceQueueList.replaceChildren();
  displayChunks.forEach((chunk) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isActive = useLiveChunks && chunk.index === activeIdx && status !== 'idle';
    if (isActive && status === 'paused') {
      btn.className = 'sentence-item paused';
    } else if (isActive) {
      btn.className = 'sentence-item active';
    } else {
      btn.className = 'sentence-item';
    }

    const textSpan = document.createElement('span');
    textSpan.className = 'sentence-text';
    textSpan.textContent = `${chunk.index + 1}. ${chunk.text}`;

    const tagSpan = document.createElement('span');
    tagSpan.className = 'sentence-tag';

    if (isActive && status === 'playing') {
      tagSpan.textContent = 'Speaking';
      tagSpan.classList.add('tag-speaking');
    } else if (isActive && status === 'paused') {
      tagSpan.textContent = 'Paused';
      tagSpan.classList.add('tag-paused');
    } else if (isActive && status === 'loading') {
      tagSpan.textContent = 'Preparing…';
      tagSpan.classList.add('tag-preparing');
    } else if (chunk.status === 'synthesizing') {
      tagSpan.textContent = 'Preparing…';
      tagSpan.classList.add('tag-preparing');
    } else if (chunk.status === 'ready') {
      tagSpan.textContent = 'Ready';
      tagSpan.classList.add('tag-ready');
    } else if (chunk.status === 'error') {
      tagSpan.textContent = 'Error';
      tagSpan.classList.add('tag-error');
    } else {
      tagSpan.textContent = 'Queued';
    }

    btn.append(textSpan, tagSpan);
    btn.addEventListener('click', async () => {
      if (useLiveChunks && !hasPendingTextEdit) {
        const resp = await chrome.runtime.sendMessage({
          target: 'background',
          action: 'SEEK_SENTENCE',
          index: chunk.index,
          text: textVal,
        });
        if (resp && resp.state) renderState(resp.state);
      } else {
        hasPendingTextEdit = false;
        const resp = await chrome.runtime.sendMessage({
          target: 'background',
          action: 'START_SPEECH',
          text: textVal,
          settings: currentSettings,
          startIndex: chunk.index,
        });
        if (resp && resp.state) renderState(resp.state);
      }
    });

    els.sentenceQueueList.appendChild(btn);
  });

  // Keep active sentence in view
  const activeItem = els.sentenceQueueList.querySelector('.sentence-item.active, .sentence-item.paused');
  if (activeItem && typeof activeItem.scrollIntoView === 'function') {
    activeItem.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
}

function renderState(state) {
  if (!state) return;
  latestState = state;

  const status = state.playbackStatus || 'idle';
  const cache = state.cacheStatus || {};
  const dtypeLabel = (currentSettings.dtype || 'fp32').toUpperCase();

  if (cache.isSelectedDtypeCached) {
    els.btnPreloadModel.textContent = 'Voice Saved Offline ✓';
  } else {
    const approxMB =
      (DTYPE_OPTIONS[currentSettings.dtype] && DTYPE_OPTIONS[currentSettings.dtype].approxSizeMB) ||
      326;
    els.btnPreloadModel.textContent = `Save Voice Offline (~${approxMB} MB)`;
  }

  // First-time download banner
  if (state.downloadProgress) {
    const dl = state.downloadProgress;
    els.downloadBanner.classList.remove('hidden');
    els.downloadTitle.textContent = 'Preparing voice for offline reading...';
    els.downloadPercent.textContent = `${dl.percent || 0}%`;
    els.downloadFill.style.width = `${Math.max(3, dl.percent || 0)}%`;
    els.downloadBytes.textContent =
      dl.totalMB > 0
        ? `${dl.loadedMB} MB / ${dl.totalMB} MB (Saved in browser storage)`
        : 'Saving to browser storage...';
  } else {
    els.downloadBanner.classList.add('hidden');
  }

  if (status === 'error' && state.errorMessage) {
    showStatusMessage(state.errorMessage, true, 6500);
  }

  // Start / Pause / Resume primary button
  if (status === 'playing' || status === 'loading') {
    els.btnPlayPause.classList.add('is-playing');
    els.btnPlayIcon.textContent = '❚❚';
    els.btnPlayLabel.textContent = 'Pause Speech';
  } else if (status === 'paused') {
    els.btnPlayPause.classList.remove('is-playing');
    els.btnPlayIcon.textContent = '▶';
    els.btnPlayLabel.textContent = hasPendingTextEdit ? 'Start Reading' : 'Resume Speech';
  } else {
    els.btnPlayPause.classList.remove('is-playing');
    els.btnPlayIcon.textContent = '▶';
    els.btnPlayLabel.textContent = 'Start Reading';
  }

  // Combined Stop & Clear button state
  const isSessionActive = status === 'playing' || status === 'loading' || status === 'paused';
  els.btnClearText.classList.toggle('active-session', isSessionActive);
  els.btnClearText.textContent = isSessionActive ? 'Stop & Clear' : 'Clear';

  // Sentence navigation buttons
  const totalSentences = state.totalSentences || 0;
  const currentIdx = state.currentSentenceIndex || 0;
  const canNavigate = totalSentences > 0 && status !== 'idle';
  els.btnPrev.disabled = !canNavigate || currentIdx <= 0;
  els.btnNext.disabled = !canNavigate || currentIdx >= totalSentences - 1;

  els.btnExportWav.disabled = !state.canExportWav;

  renderSentenceQueue(state);
}

async function startReadingFromTextarea(startIndex = 0) {
  const text = (els.textInput.value || '').trim();
  if (!text) {
    showStatusMessage('Paste or type some text first, or choose Selection / Sample.', true);
    els.textInput.focus();
    return;
  }

  hasPendingTextEdit = false;
  const resp = await chrome.runtime.sendMessage({
    target: 'background',
    action: 'START_SPEECH',
    text,
    settings: currentSettings,
    startIndex,
  });

  if (resp && resp.state) {
    renderState(resp.state);
  } else if (resp && resp.error) {
    showStatusMessage(resp.error, true);
  }
}

// Event Listeners
els.btnToggleSettings.addEventListener('click', () => {
  toggleSettingsDrawer();
});

els.textInput.addEventListener('input', () => {
  hasPendingTextEdit = true;
  if (latestState && latestState.playbackStatus === 'paused') {
    els.btnPlayLabel.textContent = 'Start Reading';
  }
  renderSentenceQueue(latestState);
});

els.btnGrabSelection.addEventListener('click', async () => {
  const resp = await chrome.runtime.sendMessage({
    target: 'background',
    action: 'EXTRACT_TAB_TEXT',
    mode: 'selection',
  });
  if (resp && resp.text) {
    els.textInput.value = resp.text;
    hasPendingTextEdit = true;
    renderSentenceQueue(latestState);
    showStatusMessage('Loaded highlighted text from page.');
  } else {
    showStatusMessage('No highlighted text found on the current page.', true);
  }
});

els.btnGrabArticle.addEventListener('click', async () => {
  const resp = await chrome.runtime.sendMessage({
    target: 'background',
    action: 'EXTRACT_TAB_TEXT',
    mode: 'article',
  });
  if (resp && resp.text) {
    els.textInput.value = resp.text;
    hasPendingTextEdit = true;
    renderSentenceQueue(latestState);
    showStatusMessage('Extracted main article from page.');
  } else {
    showStatusMessage('Could not find article text on this page.', true);
  }
});

els.btnSampleText.addEventListener('click', () => {
  els.textInput.value = DEMO_PASSAGE;
  hasPendingTextEdit = true;
  renderSentenceQueue(latestState);
});

// Combined Stop & Clear button
els.btnClearText.addEventListener('click', async () => {
  els.textInput.value = '';
  hasPendingTextEdit = false;
  chrome.runtime
    .sendMessage({
      target: 'offscreen',
      action: 'STOP_SPEECH',
      clearText: true,
    })
    .catch(() => {});
  const resp = await chrome.runtime.sendMessage({
    target: 'background',
    action: 'STOP_SPEECH',
    clearText: true,
  });
  if (resp && resp.state) {
    renderState(resp.state);
  } else {
    renderSentenceQueue(null);
  }
  els.textInput.focus();
});

// Start / Pause / Resume button
els.btnPlayPause.addEventListener('click', async () => {
  const status = (latestState && latestState.playbackStatus) || 'idle';

  // If currently playing or loading, immediately pause and cut audio output mid-sentence
  if (status === 'playing' || status === 'loading') {
    els.btnPlayPause.classList.remove('is-playing');
    els.btnPlayIcon.textContent = '▶';
    els.btnPlayLabel.textContent = 'Resume Speech';
    // Fast-path directly to offscreen document for 0ms audio cutoff
    const directPromise = chrome.runtime
      .sendMessage({
        target: 'offscreen',
        action: 'PAUSE_SPEECH',
      })
      .catch(() => null);
    const bgPromise = chrome.runtime
      .sendMessage({
        target: 'background',
        action: 'PAUSE_SPEECH',
      })
      .catch(() => null);
    const directResp = await directPromise;
    if (directResp && directResp.state) {
      renderState(directResp.state);
    }
    const bgResp = await bgPromise;
    if (bgResp && bgResp.state) {
      renderState(bgResp.state);
    }
    return;
  }

  // If paused and text hasn't been replaced, resume from exact sample offset
  if (status === 'paused' && !hasPendingTextEdit) {
    els.btnPlayPause.classList.add('is-playing');
    els.btnPlayIcon.textContent = '❚❚';
    els.btnPlayLabel.textContent = 'Pause Speech';
    const resp = await chrome.runtime.sendMessage({
      target: 'background',
      action: 'RESUME_SPEECH',
    });
    if (resp && resp.state) renderState(resp.state);
    return;
  }

  await startReadingFromTextarea(0);
});

els.btnPrev.addEventListener('click', async () => {
  if (!latestState) return;
  const idx = Math.max(0, (latestState.currentSentenceIndex || 0) - 1);
  const resp = await chrome.runtime.sendMessage({
    target: 'background',
    action: 'SEEK_SENTENCE',
    index: idx,
  });
  if (resp && resp.state) renderState(resp.state);
});

els.btnNext.addEventListener('click', async () => {
  if (!latestState) return;
  const maxIdx = Math.max(0, (latestState.totalSentences || 1) - 1);
  const idx = Math.min(maxIdx, (latestState.currentSentenceIndex || 0) + 1);
  const resp = await chrome.runtime.sendMessage({
    target: 'background',
    action: 'SEEK_SENTENCE',
    index: idx,
  });
  if (resp && resp.state) renderState(resp.state);
});

// Settings Drawer Controls
els.voiceCategoryBar.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-pill');
  if (!btn) return;
  currentCategoryFilter = btn.dataset.category || 'all';
  els.voiceCategoryBar.querySelectorAll('.filter-pill').forEach((node) => {
    node.classList.toggle('active', node === btn);
  });
  const prevVoice = currentSettings.voice;
  populateVoiceDropdowns();
  if (currentSettings.voice !== prevVoice) {
    persistAndSyncSettings({ voice: currentSettings.voice });
  }
});

els.selectVoice.addEventListener('change', () => {
  currentSettings.voice = els.selectVoice.value;
  updateVoiceHint();
  persistAndSyncSettings({ voice: currentSettings.voice });
});

els.btnPreviewVoice.addEventListener('click', async () => {
  const vMeta = VOICE_CATALOG[currentSettings.voice] || VOICE_CATALOG.af_heart;
  const sampleLine = `Hello, I am ${vMeta.name}. Ready to read out loud for you.`;
  hasPendingTextEdit = false;
  const resp = await chrome.runtime.sendMessage({
    target: 'background',
    action: 'START_SPEECH',
    text: sampleLine,
    settings: currentSettings,
  });
  if (resp && resp.state) renderState(resp.state);
});

els.checkBlend.addEventListener('change', () => {
  const enabled = els.checkBlend.checked;
  els.blendControls.classList.toggle('hidden', !enabled);
  persistAndSyncSettings({ blendEnabled: enabled });
});

els.selectSecondaryVoice.addEventListener('change', () => {
  persistAndSyncSettings({ secondaryVoice: els.selectSecondaryVoice.value });
});

els.sliderBlend.addEventListener('input', () => {
  const w = Number(els.sliderBlend.value);
  const pPct = Math.round(w * 100);
  els.labelBlendRatio.textContent = `${pPct}% / ${100 - pPct}%`;
});
els.sliderBlend.addEventListener('change', () => {
  persistAndSyncSettings({ blendWeight: Number(els.sliderBlend.value) });
});

els.sliderSpeed.addEventListener('input', () => {
  const nextSpeed = Number(els.sliderSpeed.value);
  els.labelSpeed.textContent = `${nextSpeed.toFixed(2)}x`;
  if (speedInputDebounce) clearTimeout(speedInputDebounce);
  speedInputDebounce = setTimeout(() => {
    speedInputDebounce = null;
    persistAndSyncSettings({ speed: nextSpeed });
  }, 55);
});
els.sliderSpeed.addEventListener('change', () => {
  if (speedInputDebounce) {
    clearTimeout(speedInputDebounce);
    speedInputDebounce = null;
  }
  persistAndSyncSettings({ speed: Number(els.sliderSpeed.value) });
});

els.sliderPause.addEventListener('input', () => {
  els.labelPause.textContent = `${els.sliderPause.value} ms`;
});
els.sliderPause.addEventListener('change', () => {
  persistAndSyncSettings({ pauseMs: Number(els.sliderPause.value) });
});

els.sliderVolume.addEventListener('input', () => {
  els.labelVolume.textContent = `${Math.round(Number(els.sliderVolume.value) * 100)}%`;
  persistAndSyncSettings({ volume: Number(els.sliderVolume.value) });
});

els.selectDevice.addEventListener('change', () => {
  persistAndSyncSettings({ device: els.selectDevice.value });
});

els.selectDtype.addEventListener('change', () => {
  currentSettings.dtype = els.selectDtype.value;
  persistAndSyncSettings({ dtype: currentSettings.dtype });
});

els.checkFloatingPlayer.addEventListener('change', () => {
  persistAndSyncSettings({ showFloatingPlayer: els.checkFloatingPlayer.checked });
});

els.btnExportWav.addEventListener('click', async () => {
  els.btnExportWav.disabled = true;
  els.btnExportWav.textContent = 'Saving...';
  try {
    const resp = await chrome.runtime.sendMessage({
      target: 'background',
      action: 'EXPORT_WAV',
    });
    if (resp && resp.ok && resp.dataUrl) {
      const a = document.createElement('a');
      a.href = resp.dataUrl;
      a.download = `read-out-loud-${currentSettings.voice}-${Date.now()}.wav`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showStatusMessage('Saved audio (.wav) file.');
    } else {
      showStatusMessage((resp && resp.error) || 'Could not save audio file.', true);
    }
  } finally {
    els.btnExportWav.textContent = 'Save Audio (.wav)';
    els.btnExportWav.disabled = !(latestState && latestState.canExportWav);
  }
});

els.btnPreloadModel.addEventListener('click', async () => {
  els.btnPreloadModel.disabled = true;
  els.btnPreloadModel.textContent = 'Downloading Voice...';
  try {
    const resp = await chrome.runtime.sendMessage({
      target: 'background',
      action: 'PRELOAD_MODEL',
      settings: currentSettings,
    });
    if (resp && resp.ok && resp.state) {
      renderState(resp.state);
      showStatusMessage('Voice is saved for offline reading!');
    } else if (resp && resp.error) {
      showStatusMessage(resp.error, true);
    }
  } finally {
    els.btnPreloadModel.disabled = false;
  }
});

els.btnClearCache.addEventListener('click', async () => {
  const resp = await chrome.runtime.sendMessage({
    target: 'background',
    action: 'CLEAR_CACHE',
  });
  if (resp && resp.state) {
    renderState(resp.state);
    showStatusMessage('Cleared offline voice data.');
  }
});

chrome.runtime.onMessage.addListener((message) => {
  if (!message) return false;
  if (message.type === 'VOXGPU_STATE_BROADCAST' && message.state) {
    renderState(message.state);
  }
  return false;
});

// Initialize Popup
(async function initPopup() {
  populateVoiceDropdowns();

  try {
    let resp = await chrome.runtime.sendMessage({
      target: 'background',
      action: 'INIT_POPUP',
    });

    // If an older offscreen document is still running in memory from before a build,
    // close it directly from the popup so Chrome spawns the fresh offscreen + worker bundle!
    if (
      resp &&
      resp.ok &&
      (!resp.state || resp.state.buildId !== 'voxgpu-v4-instant-pause') &&
      chrome.offscreen &&
      typeof chrome.offscreen.closeDocument === 'function'
    ) {
      await chrome.offscreen.closeDocument().catch(() => {});
      resp = await chrome.runtime.sendMessage({
        target: 'background',
        action: 'INIT_POPUP',
      });
    }

    if (resp && resp.ok) {
      if (resp.settings) {
        applySettingsToForm(resp.settings);
      }
      if (resp.state && resp.state.currentText) {
        els.textInput.value = resp.state.currentText;
      } else if (resp.lastText) {
        els.textInput.value = resp.lastText;
      } else {
        els.textInput.value = DEMO_PASSAGE;
      }

      // Check if the user has text highlighted on the active tab when idle
      if (!resp.state || resp.state.playbackStatus === 'idle') {
        const selResp = await chrome.runtime.sendMessage({
          target: 'background',
          action: 'EXTRACT_TAB_TEXT',
          mode: 'selection',
        });
        if (selResp && selResp.text && selResp.text.length > 2) {
          els.textInput.value = selResp.text;
        }
      }

      if (resp.state) {
        renderState(resp.state);
      } else {
        renderSentenceQueue(null);
      }
    }
  } catch (_) {
    renderSentenceQueue(null);
  }
})();
