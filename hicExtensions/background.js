/**
 * Background Service Worker (Manifest V3)
 * Persists effect states in chrome.storage.local (ephemeral worker compliant),
 * updates extension action badges, and injects content scripts on-demand if needed.
 */

const DEFAULT_STATE = {
  effects: {
    bubble: false,
    flameButtons: false,
    frost: false,
  },
  settings: {
    captureMode: 'auto', // 'auto' | 'native' | 'mirror'
    bubbleSize: 30,
    bubbleRefraction: 80,
    bubbleDispersion: 1.0,
    flamePreset: 'fire', // 'fire' | 'plasma' | 'wildfire' | 'arcane'
    flameIntensity: 0.95,
    flameHeight: 68,
    frostStrength: 0.7,
    frostOpacity: 0.65,
    frostRefreeze: 2.0,
    allowCrossOrigin: false,
  },
};

const CONTENT_SCRIPT_FILES = [
  'content/webgpu-core.js',
  'content/effect-bubble.js',
  'content/effect-flame-buttons.js',
  'content/effect-frost.js',
  'content/content-main.js',
];

async function getStoredState() {
  const stored = await chrome.storage.local.get(['effects', 'settings']);
  return {
    effects: { ...DEFAULT_STATE.effects, ...(stored.effects || {}) },
    settings: { ...DEFAULT_STATE.settings, ...(stored.settings || {}) },
  };
}

async function updateBadge(effects, crossOrigin = null) {
  const activeCount = Object.values(effects || {}).filter(Boolean).length;
  if (activeCount > 0 && crossOrigin?.blocked) {
    await chrome.action.setBadgeText({ text: '!' });
    await chrome.action.setBadgeBackgroundColor({ color: '#f59e0b' });
    return;
  }
  const text = activeCount > 0 ? String(activeCount) : '';
  await chrome.action.setBadgeText({ text });
  if (activeCount > 0) {
    await chrome.action.setBadgeBackgroundColor({ color: '#ff5722' });
  }
}

async function ensureContentScriptAndSendMessage(tabId, message) {
  try {
    return await chrome.tabs.sendMessage(tabId, message);
  } catch (_) {
    try {
      await chrome.scripting.executeScript({
        target: { tabId },
        files: CONTENT_SCRIPT_FILES,
      });
      return await chrome.tabs.sendMessage(tabId, message);
    } catch (injectErr) {
      return { ok: false, error: String(injectErr?.message || injectErr) };
    }
  }
}

chrome.runtime.onInstalled.addListener(async () => {
  const state = await getStoredState();
  await chrome.storage.local.set(state);
  await updateBadge(state.effects);
});

chrome.storage.onChanged.addListener(async (changes, areaName) => {
  if (areaName === 'local' && changes.effects) {
    await updateBadge(changes.effects.newValue);
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  (async () => {
    try {
      if (message?.type === 'HIC_GET_STATE') {
        const state = await getStoredState();
        await updateBadge(state.effects);
        sendResponse({ ok: true, state });
        return;
      }

      if (message?.type === 'HIC_SET_STATE') {
        const current = await getStoredState();
        const nextEffects = message.effects
          ? { ...current.effects, ...message.effects }
          : current.effects;
        const nextSettings = message.settings
          ? { ...current.settings, ...message.settings }
          : current.settings;

        await chrome.storage.local.set({
          effects: nextEffects,
          settings: nextSettings,
        });

        const targetTabId = message.tabId || sender?.tab?.id;
        let tabStatus = null;
        if (targetTabId) {
          tabStatus = await ensureContentScriptAndSendMessage(targetTabId, {
            type: 'HIC_APPLY_STATE',
            state: { effects: nextEffects, settings: nextSettings },
          });
        } else {
          const [activeTab] = await chrome.tabs.query({
            active: true,
            currentWindow: true,
          });
          if (activeTab?.id) {
            tabStatus = await ensureContentScriptAndSendMessage(activeTab.id, {
              type: 'HIC_APPLY_STATE',
              state: { effects: nextEffects, settings: nextSettings },
            });
          }
        }

        await updateBadge(nextEffects, tabStatus?.capabilities?.crossOrigin);

        sendResponse({
          ok: true,
          state: { effects: nextEffects, settings: nextSettings },
          tabStatus,
        });
        return;
      }

      if (message?.type === 'HIC_QUERY_TAB_CAPABILITIES') {
        const [activeTab] = await chrome.tabs.query({
          active: true,
          currentWindow: true,
        });
        if (!activeTab?.id) {
          sendResponse({ ok: false, error: 'No active tab found.' });
          return;
        }
        const res = await ensureContentScriptAndSendMessage(activeTab.id, {
          type: 'HIC_GET_CAPABILITIES',
        });
        if (res?.ok && res.state?.effects) {
          await updateBadge(res.state.effects, res.crossOrigin);
        }
        sendResponse(res || { ok: false });
        return;
      }

      if (message?.type === 'HIC_MELT_BURST') {
        const [activeTab] = await chrome.tabs.query({
          active: true,
          currentWindow: true,
        });
        if (activeTab?.id) {
          const res = await ensureContentScriptAndSendMessage(activeTab.id, {
            type: 'HIC_TRIGGER_MELT_BURST',
          });
          sendResponse(res || { ok: true });
          return;
        }
        sendResponse({ ok: false });
        return;
      }

      sendResponse({ ok: false, error: 'Unknown message type' });
    } catch (err) {
      sendResponse({ ok: false, error: String(err?.message || err) });
    }
  })();
  return true;
});
