/**
 * Popup UI Controller
 * Uses async/await and safe DOM APIs (textContent) to toggle effects
 * and configure live parameters on the active tab.
 */

const toggleBubble = document.getElementById('toggle-bubble');
const toggleFlame = document.getElementById('toggle-flame');
const toggleFrost = document.getElementById('toggle-frost');

const cardBubble = document.getElementById('card-bubble');
const cardFlame = document.getElementById('card-flame');
const cardFrost = document.getElementById('card-frost');

const pausedBubble = document.getElementById('paused-bubble');
const pausedFlame = document.getElementById('paused-flame');
const pausedFrost = document.getElementById('paused-frost');

const rangeBubbleSize = document.getElementById('range-bubble-size');
const outBubbleSize = document.getElementById('out-bubble-size');
const rangeBubbleRefraction = document.getElementById('range-bubble-refraction');
const outBubbleRefraction = document.getElementById('out-bubble-refraction');

const rangeFlameHeight = document.getElementById('range-flame-height');
const outFlameHeight = document.getElementById('out-flame-height');
const presetButtons = Array.from(document.querySelectorAll('.preset-btn'));

const rangeFrostOpacity = document.getElementById('range-frost-opacity');
const outFrostOpacity = document.getElementById('out-frost-opacity');
const btnMeltBurst = document.getElementById('btn-melt-burst');

const selectCaptureMode = document.getElementById('select-capture-mode');
const btnDisableAll = document.getElementById('btn-disable-all');

const dotWebgpu = document.getElementById('dot-webgpu');
const labelWebgpu = document.getElementById('label-webgpu');
const dotHic = document.getElementById('dot-hic');
const labelHic = document.getElementById('label-hic');
const labelButtons = document.getElementById('label-buttons');

const crossOriginWarning = document.getElementById('cross-origin-warning');
const crossOriginTitle = document.getElementById('cross-origin-title');
const crossOriginReason = document.getElementById('cross-origin-reason');
const crossOriginItems = document.getElementById('cross-origin-items');
const toggleAllowCrossOrigin = document.getElementById('toggle-allow-cross-origin');

let latestCapabilities = null;

function syncCardHighlights(effects, crossOrigin = null) {
  const isBlocked = Boolean(crossOrigin?.blocked);

  cardBubble.classList.toggle('is-active', Boolean(effects.bubble && !isBlocked));
  cardFlame.classList.toggle('is-active', Boolean(effects.flameButtons && !isBlocked));
  cardFrost.classList.toggle('is-active', Boolean(effects.frost && !isBlocked));

  cardBubble.classList.toggle('is-paused', Boolean(effects.bubble && isBlocked));
  cardFlame.classList.toggle('is-paused', Boolean(effects.flameButtons && isBlocked));
  cardFrost.classList.toggle('is-paused', Boolean(effects.frost && isBlocked));

  if (pausedBubble) pausedBubble.hidden = !(effects.bubble && isBlocked);
  if (pausedFlame) pausedFlame.hidden = !(effects.flameButtons && isBlocked);
  if (pausedFrost) pausedFrost.hidden = !(effects.frost && isBlocked);
}

function renderCrossOriginWarning(crossOrigin, state) {
  if (!crossOriginWarning) return;
  const allowCrossOrigin = Boolean(
    state?.settings?.allowCrossOrigin ?? crossOrigin?.allowCrossOrigin
  );
  if (toggleAllowCrossOrigin) {
    toggleAllowCrossOrigin.checked = allowCrossOrigin;
  }

  if (!crossOrigin || !crossOrigin.detected) {
    crossOriginWarning.hidden = true;
    crossOriginWarning.classList.remove('is-overridden');
    return;
  }

  crossOriginWarning.hidden = false;
  crossOriginWarning.classList.toggle('is-overridden', allowCrossOrigin);

  const reasonsList = Array.isArray(crossOrigin.reasons) ? crossOrigin.reasons : [];
  if (crossOriginItems) {
    if (reasonsList.length > 0) {
      crossOriginItems.hidden = false;
      crossOriginItems.textContent = `Detected on page: ${reasonsList.join(', ')}`;
    } else {
      crossOriginItems.hidden = true;
      crossOriginItems.textContent = '';
    }
  }

  if (allowCrossOrigin) {
    crossOriginTitle.textContent = 'Cross-Origin Override Enabled';
    crossOriginReason.textContent =
      'Effects are enabled anyways despite cross-origin content on this page. Note: HTML-in-Canvas cannot natively render cross-origin elements.';
  } else {
    const disabledEffects = Array.isArray(crossOrigin.disabledEffects)
      ? crossOrigin.disabledEffects
      : [];
    if (disabledEffects.length > 0) {
      crossOriginTitle.textContent = 'Disabled due to Cross-Origin Content';
      const verb = disabledEffects.length === 1 ? 'was' : 'were';
      crossOriginReason.textContent = `${disabledEffects.join(
        ', '
      )} ${verb} disabled because this page shows cross-origin content (which is blocked by HTML-in-Canvas). The page is shown as normal so everything works.`;
    } else {
      crossOriginTitle.textContent = 'Cross-Origin Content Detected on Page';
      crossOriginReason.textContent =
        'HTML-in-Canvas cannot render cross-origin content being shown on this page. Extension effects are disabled and the page is shown as normal unless you enable it anyways.';
    }
  }
}

function renderStateToUI(state, crossOrigin = latestCapabilities?.crossOrigin) {
  const { effects, settings } = state;
  toggleBubble.checked = Boolean(effects.bubble);
  toggleFlame.checked = Boolean(effects.flameButtons);
  toggleFrost.checked = Boolean(effects.frost);
  syncCardHighlights(effects, crossOrigin);

  if (settings) {
    rangeBubbleSize.value = String(settings.bubbleSize ?? 30);
    outBubbleSize.textContent = `${rangeBubbleSize.value}px`;

    rangeBubbleRefraction.value = String(settings.bubbleRefraction ?? 80);
    outBubbleRefraction.textContent = String(rangeBubbleRefraction.value);

    rangeFlameHeight.value = String(settings.flameHeight ?? 68);
    outFlameHeight.textContent = `${rangeFlameHeight.value}px`;

    const activePreset = settings.flamePreset || 'fire';
    for (const btn of presetButtons) {
      btn.classList.toggle('active', btn.dataset.preset === activePreset);
    }

    rangeFrostOpacity.value = String(settings.frostOpacity ?? 0.65);
    outFrostOpacity.textContent = `${Math.round(Number(rangeFrostOpacity.value) * 100)}%`;

    selectCaptureMode.value = settings.captureMode || 'auto';
    if (toggleAllowCrossOrigin) {
      toggleAllowCrossOrigin.checked = Boolean(settings.allowCrossOrigin);
    }
  }

  renderCrossOriginWarning(crossOrigin, state);
}

function updateCapabilityPills(cap, currentState = null) {
  if (!cap || !cap.ok) {
    const errText = String(cap?.error || 'Script injection blocked on this tab');
    dotWebgpu.className = 'status-dot warn';
    labelWebgpu.textContent = 'Tab: Script Blocked by Policy';
    labelWebgpu.title = errText;
    dotHic.className = 'status-dot warn';
    labelHic.textContent = 'DOM: Restricted Host';
    labelHic.title = errText;
    if (crossOriginWarning) crossOriginWarning.hidden = true;
    return;
  }
  latestCapabilities = cap;

  if (cap.webgpu) {
    dotWebgpu.className = 'status-dot ok';
    labelWebgpu.textContent = 'WebGPU: Active';
  } else {
    dotWebgpu.className = 'status-dot warn';
    labelWebgpu.textContent = 'WebGPU: Unavailable';
  }

  if (cap.crossOrigin?.blocked) {
    dotHic.className = 'status-dot warn';
    labelHic.textContent = 'HTML-in-Canvas: Paused (Cross-Origin)';
  } else if (cap.htmlInCanvas) {
    dotHic.className = 'status-dot ok';
    labelHic.textContent = 'HTML-in-Canvas: Native';
  } else {
    dotHic.className = 'status-dot ok';
    labelHic.textContent = 'HTML-in-Canvas: Mirror';
  }

  const count = Number(cap.buttonCount || 0);
  labelButtons.textContent = `${count} <button>${count === 1 ? '' : 's'}`;

  const effectiveState = currentState || cap.state;
  if (effectiveState?.effects) {
    syncCardHighlights(effectiveState.effects, cap.crossOrigin);
  }
  renderCrossOriginWarning(cap.crossOrigin, effectiveState);
}

async function pushStateUpdate(partial) {
  const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const response = await chrome.runtime.sendMessage({
    type: 'HIC_SET_STATE',
    tabId: activeTab?.id,
    ...partial,
  });
  const cap = response?.tabStatus?.capabilities
    ? { ok: true, ...response.tabStatus.capabilities }
    : latestCapabilities;
  if (response?.ok && response.state) {
    renderStateToUI(response.state, cap?.crossOrigin);
  }
  if (cap) {
    updateCapabilityPills(cap, response?.state);
  }
}

async function initPopup() {
  const res = await chrome.runtime.sendMessage({ type: 'HIC_GET_STATE' });
  const state = res?.ok ? res.state : null;
  if (state) {
    renderStateToUI(state);
  }

  const capRes = await chrome.runtime.sendMessage({ type: 'HIC_QUERY_TAB_CAPABILITIES' });
  updateCapabilityPills(capRes, state);
}

toggleBubble.addEventListener('change', async () => {
  await pushStateUpdate({ effects: { bubble: toggleBubble.checked } });
});

toggleFlame.addEventListener('change', async () => {
  await pushStateUpdate({ effects: { flameButtons: toggleFlame.checked } });
});

toggleFrost.addEventListener('change', async () => {
  await pushStateUpdate({ effects: { frost: toggleFrost.checked } });
});

toggleAllowCrossOrigin?.addEventListener('change', async () => {
  await pushStateUpdate({
    settings: { allowCrossOrigin: toggleAllowCrossOrigin.checked },
  });
});

rangeBubbleSize.addEventListener('input', async () => {
  outBubbleSize.textContent = `${rangeBubbleSize.value}px`;
  await pushStateUpdate({ settings: { bubbleSize: Number(rangeBubbleSize.value) } });
});

rangeBubbleRefraction.addEventListener('input', async () => {
  outBubbleRefraction.textContent = String(rangeBubbleRefraction.value);
  await pushStateUpdate({ settings: { bubbleRefraction: Number(rangeBubbleRefraction.value) } });
});

rangeFlameHeight.addEventListener('input', async () => {
  outFlameHeight.textContent = `${rangeFlameHeight.value}px`;
  await pushStateUpdate({ settings: { flameHeight: Number(rangeFlameHeight.value) } });
});

for (const btn of presetButtons) {
  btn.addEventListener('click', async () => {
    const preset = btn.dataset.preset || 'fire';
    await pushStateUpdate({ settings: { flamePreset: preset } });
  });
}

rangeFrostOpacity.addEventListener('input', async () => {
  outFrostOpacity.textContent = `${Math.round(Number(rangeFrostOpacity.value) * 100)}%`;
  await pushStateUpdate({ settings: { frostOpacity: Number(rangeFrostOpacity.value) } });
});

btnMeltBurst.addEventListener('click', async () => {
  if (!toggleFrost.checked) {
    toggleFrost.checked = true;
    await pushStateUpdate({ effects: { frost: true } });
  }
  await chrome.runtime.sendMessage({ type: 'HIC_MELT_BURST' });
});

selectCaptureMode.addEventListener('change', async () => {
  await pushStateUpdate({ settings: { captureMode: selectCaptureMode.value } });
});

btnDisableAll.addEventListener('click', async () => {
  await pushStateUpdate({
    effects: {
      bubble: false,
      flameButtons: false,
      frost: false,
    },
  });
});

initPopup();
