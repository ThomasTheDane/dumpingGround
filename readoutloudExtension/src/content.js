/**
 * Read Out Loud Content Script:
 * 1. Extracts clean multi-paragraph selection or main article text from the active webpage.
 * 2. Renders an isolated Shadow-DOM Floating Reader Controller when reading on the page.
 * Built strictly with safe DOM APIs (createElement, textContent, replaceChildren) without raw HTML string sinks.
 */

(function initVoxGPUContentScript() {
  if (window.__voxgpuContentInjected) return;
  window.__voxgpuContentInjected = true;

  const SPEED_STEPS = [0.85, 1.0, 1.15, 1.25, 1.5, 1.75, 2.0];

  let shadowRoot = null;
  let uiRefs = null;
  let isDismissedForIdle = false;
  let latestState = null;

  function getSelectedText() {
    const sel = window.getSelection();
    return sel ? sel.toString().trim() : '';
  }

  function extractArticleText() {
    const sel = getSelectedText();
    if (sel.length > 20) return sel;

    const selectors = [
      'article',
      '[role="main"]',
      'main',
      '.post-content',
      '.article-body',
      '.entry-content',
    ];
    let container = null;
    for (const selQuery of selectors) {
      const candidate = document.querySelector(selQuery);
      if (candidate && (candidate.innerText || '').trim().length > 120) {
        container = candidate;
        break;
      }
    }
    if (!container) {
      container = document.body;
    }
    if (!container) return '';

    const nodes = container.querySelectorAll('h1, h2, h3, p, blockquote, li');
    const paragraphs = [];
    nodes.forEach((node) => {
      const text = (node.innerText || node.textContent || '').trim();
      if (text.length >= 25) {
        paragraphs.push(text);
      }
    });

    if (paragraphs.length > 0) {
      return paragraphs.join('\n\n');
    }
    return (container.innerText || '').trim();
  }

  function el(tag, className = '', text = '') {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== '') node.textContent = text;
    return node;
  }

  function ensureShadowUI() {
    if (uiRefs) return uiRefs;

    let host = document.getElementById('voxgpu-floating-root');
    if (!host) {
      host = document.createElement('div');
      host.id = 'voxgpu-floating-root';
      document.documentElement.appendChild(host);
    }

    shadowRoot = host.attachShadow({ mode: 'closed' });

    const style = document.createElement('style');
    style.textContent = `
      :host {
        all: initial;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, system-ui, sans-serif;
      }
      .vox-card {
        pointer-events: auto;
        width: 340px;
        background: #f7f4ee;
        color: #2b2a27;
        border: 1px solid #d9d0c1;
        border-radius: 16px;
        box-shadow: 0 14px 36px rgba(43, 42, 39, 0.22);
        padding: 12px 14px;
        display: none;
        flex-direction: column;
        gap: 9px;
      }
      .vox-card.visible {
        display: flex;
      }
      .vox-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .vox-brand {
        display: flex;
        align-items: center;
        gap: 7px;
        font-size: 12.5px;
        font-weight: 700;
        color: #2b2a27;
      }
      .vox-dot {
        width: 8px;
        height: 8px;
        border-radius: 999px;
        background: #3b6e5c;
      }
      .vox-dot.loading {
        background: #c27838;
      }
      .vox-dot.paused {
        background: #c27838;
      }
      .vox-close {
        all: unset;
        cursor: pointer;
        color: #5c5852;
        font-size: 11px;
        font-weight: 600;
        padding: 3px 8px;
        border-radius: 999px;
        background: #efeae1;
      }
      .vox-close:hover {
        color: #b5483c;
        background: rgba(181, 72, 60, 0.12);
      }
      .vox-sentence {
        font-size: 12.5px;
        line-height: 1.45;
        color: #2b2a27;
        background: #ffffff;
        border: 1px solid #e2dacb;
        border-radius: 10px;
        padding: 8px 10px;
        max-height: 74px;
        overflow-y: auto;
      }
      .vox-progress-wrap {
        display: none;
        flex-direction: column;
        gap: 4px;
      }
      .vox-progress-wrap.visible {
        display: flex;
      }
      .vox-progress-label {
        display: flex;
        justify-content: space-between;
        font-size: 10.5px;
        color: #5c5852;
      }
      .vox-progress-track {
        height: 5px;
        border-radius: 999px;
        background: #efeae1;
        overflow: hidden;
      }
      .vox-progress-fill {
        height: 100%;
        width: 0%;
        background: #3b6e5c;
        transition: width 0.15s ease;
      }
      .vox-controls {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .vox-btn-group {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .vox-btn {
        all: unset;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 5px 10px;
        font-size: 11.5px;
        font-weight: 600;
        color: #2b2a27;
        background: #ffffff;
        border: 1px solid #e2dacb;
        border-radius: 999px;
        user-select: none;
      }
      .vox-btn:hover {
        background: #efeae1;
      }
      .vox-btn.primary {
        background: #3b6e5c;
        border-color: #3b6e5c;
        color: #ffffff;
        min-width: 78px;
      }
      .vox-btn.primary.playing {
        background: #b86b35;
        border-color: #b86b35;
      }
      .vox-meta {
        font-size: 11px;
        font-weight: 600;
        color: #857f77;
        font-variant-numeric: tabular-nums;
      }
    `;

    const card = el('div', 'vox-card');

    const topRow = el('div', 'vox-top');
    const brand = el('div', 'vox-brand');
    const statusDot = el('span', 'vox-dot');
    const titleSpan = el('span', '', 'Read Out Loud');
    brand.append(statusDot, titleSpan);

    const closeBtn = el('button', 'vox-close', 'Stop ×');
    closeBtn.title = 'Stop reading and close player';
    closeBtn.addEventListener('click', () => {
      isDismissedForIdle = true;
      card.classList.remove('visible');
      chrome.runtime
        .sendMessage({
          target: 'background',
          action: 'STOP_SPEECH',
        })
        .catch(() => {});
    });
    topRow.append(brand, closeBtn);

    const progressWrap = el('div', 'vox-progress-wrap');
    const progressLabel = el('div', 'vox-progress-label');
    const progressText = el('span', '', 'Preparing voice...');
    const progressPct = el('span', '', '0%');
    progressLabel.append(progressText, progressPct);
    const progressTrack = el('div', 'vox-progress-track');
    const progressFill = el('div', 'vox-progress-fill');
    progressTrack.appendChild(progressFill);
    progressWrap.append(progressLabel, progressTrack);

    const sentenceBox = el('div', 'vox-sentence', 'Preparing speech...');

    const controlsRow = el('div', 'vox-controls');
    const btnGroup = el('div', 'vox-btn-group');

    const prevBtn = el('button', 'vox-btn', '◀');
    prevBtn.title = 'Previous Sentence';
    prevBtn.addEventListener('click', () => {
      if (!latestState) return;
      const target = Math.max(0, (latestState.currentSentenceIndex || 0) - 1);
      chrome.runtime
        .sendMessage({
          target: 'background',
          action: 'SEEK_SENTENCE',
          index: target,
        })
        .then((resp) => {
          if (resp && resp.state) renderFloatingState(resp.state);
        })
        .catch(() => {});
    });

    const playPauseBtn = el('button', 'vox-btn primary playing', 'Pause');
    playPauseBtn.addEventListener('click', () => {
      const status = (latestState && latestState.playbackStatus) || 'idle';
      const action =
        status === 'playing' || status === 'loading' ? 'PAUSE_SPEECH' : 'RESUME_SPEECH';
      chrome.runtime
        .sendMessage({
          target: 'background',
          action,
        })
        .then((resp) => {
          if (resp && resp.state) renderFloatingState(resp.state);
        })
        .catch(() => {});
    });

    const nextBtn = el('button', 'vox-btn', '▶');
    nextBtn.title = 'Next Sentence';
    nextBtn.addEventListener('click', () => {
      if (!latestState) return;
      const maxIdx = Math.max(0, (latestState.totalSentences || 1) - 1);
      const target = Math.min(maxIdx, (latestState.currentSentenceIndex || 0) + 1);
      chrome.runtime
        .sendMessage({
          target: 'background',
          action: 'SEEK_SENTENCE',
          index: target,
        })
        .then((resp) => {
          if (resp && resp.state) renderFloatingState(resp.state);
        })
        .catch(() => {});
    });

    const speedBtn = el('button', 'vox-btn', '1.0x');
    speedBtn.title = 'Cycle reading speed';
    speedBtn.addEventListener('click', () => {
      const currSpeed =
        latestState && latestState.settings ? Number(latestState.settings.speed) || 1.0 : 1.0;
      const nextIdx =
        (SPEED_STEPS.findIndex((s) => Math.abs(s - currSpeed) < 0.05) + 1) % SPEED_STEPS.length;
      const nextSpeed = SPEED_STEPS[nextIdx];
      speedBtn.textContent = `${nextSpeed}x`;
      chrome.runtime
        .sendMessage({
          target: 'background',
          action: 'SAVE_SETTINGS',
          settings: { speed: nextSpeed },
        })
        .then((resp) => {
          if (resp && resp.state) renderFloatingState(resp.state);
        })
        .catch(() => {});
    });

    btnGroup.append(prevBtn, playPauseBtn, nextBtn, speedBtn);

    const counterSpan = el('span', 'vox-meta', '0 / 0');
    controlsRow.append(btnGroup, counterSpan);

    card.append(topRow, progressWrap, sentenceBox, controlsRow);
    shadowRoot.append(style, card);

    uiRefs = {
      card,
      statusDot,
      progressWrap,
      progressText,
      progressPct,
      progressFill,
      sentenceBox,
      playPauseBtn,
      speedBtn,
      counterSpan,
    };
    return uiRefs;
  }

  function renderFloatingState(state) {
    latestState = state;
    if (!state) return;

    const status = state.playbackStatus || 'idle';
    if (status === 'idle' && !state.downloadProgress) {
      if (uiRefs) {
        uiRefs.card.classList.remove('visible');
      }
      return;
    }

    isDismissedForIdle = false;
    const refs = ensureShadowUI();
    refs.card.classList.add('visible');

    refs.statusDot.className =
      status === 'loading'
        ? 'vox-dot loading'
        : status === 'paused'
        ? 'vox-dot paused'
        : 'vox-dot';

    if (state.downloadProgress) {
      refs.progressWrap.classList.add('visible');
      const dl = state.downloadProgress;
      refs.progressText.textContent =
        dl.totalMB > 0
          ? `Saving voice: ${dl.loadedMB} / ${dl.totalMB} MB`
          : 'Preparing voice...';
      refs.progressPct.textContent = `${dl.percent || 0}%`;
      refs.progressFill.style.width = `${Math.max(2, dl.percent || 0)}%`;
    } else {
      refs.progressWrap.classList.remove('visible');
    }

    if (status === 'error' && state.errorMessage) {
      refs.sentenceBox.textContent = state.errorMessage;
    } else if (state.currentSentenceText) {
      refs.sentenceBox.textContent = state.currentSentenceText;
    } else if (status === 'loading') {
      refs.sentenceBox.textContent = 'Preparing sentence...';
    }

    if (status === 'playing' || status === 'loading') {
      refs.playPauseBtn.textContent = 'Pause';
      refs.playPauseBtn.classList.add('playing');
    } else {
      refs.playPauseBtn.textContent = 'Resume';
      refs.playPauseBtn.classList.remove('playing');
    }

    if (state.settings && state.settings.speed) {
      refs.speedBtn.textContent = `${state.settings.speed}x`;
    }

    const total = state.totalSentences || 0;
    const curr = total > 0 ? Math.min(total, (state.currentSentenceIndex || 0) + 1) : 0;
    refs.counterSpan.textContent = `${curr} / ${total}`;
  }

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (!message) return false;

    if (message.type === 'VOXGPU_GET_SELECTION') {
      sendResponse({ text: getSelectedText() });
      return false;
    }

    if (message.type === 'VOXGPU_EXTRACT_ARTICLE') {
      sendResponse({ text: extractArticleText() });
      return false;
    }

    if (message.type === 'VOXGPU_STATE_BROADCAST' && message.state) {
      if (!isDismissedForIdle || message.reason === 'CONTEXT_MENU_START') {
        renderFloatingState(message.state);
      }
      return false;
    }

    return false;
  });
})();
