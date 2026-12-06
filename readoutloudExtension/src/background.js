/**
 * Chrome Extension Manifest V3 Background Service Worker for VoxGPU Neural Reader.
 * Manages:
 * - Context menu ("Read Selection Out Loud with VoxGPU AI")
 * - Offscreen Document lifecycle (WebGPU & Web Audio host)
 * - Message routing between Popup, Content Script, and Offscreen Document
 */

import { DEFAULT_SETTINGS, sanitizeSettings } from './shared/voices.js';

const CONTEXT_MENU_SELECTION_ID = 'voxgpu-read-selection';
const CONTEXT_MENU_PAGE_ID = 'voxgpu-read-page';
const STORAGE_SETTINGS_KEY = 'voxgpuSettings';
const STORAGE_TEXT_KEY = 'voxgpuLastText';

let creatingOffscreenPromise = null;

function getOffscreenDocumentPath() {
  try {
    const manifest = chrome.runtime.getManifest();
    const swPath = (manifest && manifest.background && manifest.background.service_worker) || '';
    return swPath.startsWith('dist/') ? 'dist/offscreen.html' : 'offscreen.html';
  } catch (_) {
    return 'offscreen.html';
  }
}

async function ensureOffscreenDocument() {
  const offscreenPath = getOffscreenDocumentPath();
  const offscreenUrl = chrome.runtime.getURL(offscreenPath);

  if (typeof chrome.runtime.getContexts === 'function') {
    const existingContexts = await chrome.runtime.getContexts({
      contextTypes: ['OFFSCREEN_DOCUMENT'],
      documentUrls: [offscreenUrl],
    });
    if (existingContexts && existingContexts.length > 0) {
      return;
    }
  }

  if (creatingOffscreenPromise) {
    await creatingOffscreenPromise;
    return;
  }

  creatingOffscreenPromise = chrome.offscreen
    .createDocument({
      url: offscreenPath,
      reasons: ['AUDIO_PLAYBACK', 'WORKERS', 'BLOBS'],
      justification:
        'Run client-side WebGPU neural text-to-speech inference (Kokoro-82M) and play synthesized audio.',
    })
    .catch((err) => {
      // Ignore if already created by a concurrent call
      if (!String(err && err.message).includes('Only a single offscreen')) {
        throw err;
      }
    })
    .finally(() => {
      creatingOffscreenPromise = null;
    });

  await creatingOffscreenPromise;
}

async function getStoredSettings() {
  try {
    const data = await chrome.storage.local.get([STORAGE_SETTINGS_KEY]);
    return sanitizeSettings(data[STORAGE_SETTINGS_KEY] || DEFAULT_SETTINGS);
  } catch (_) {
    return { ...DEFAULT_SETTINGS };
  }
}

async function saveStoredSettings(partial) {
  const current = await getStoredSettings();
  const merged = sanitizeSettings({ ...current, ...partial });
  await chrome.storage.local.set({ [STORAGE_SETTINGS_KEY]: merged });
  return merged;
}

async function sendToOffscreen(action, payload = {}) {
  await ensureOffscreenDocument();
  return chrome.runtime.sendMessage({
    target: 'offscreen',
    action,
    ...payload,
  });
}

function updateExtensionBadge(playbackStatus) {
  if (!chrome.action) return;
  if (playbackStatus === 'playing') {
    chrome.action.setBadgeText({ text: 'ON' });
    chrome.action.setBadgeBackgroundColor({ color: '#10b981' });
  } else if (playbackStatus === 'loading') {
    chrome.action.setBadgeText({ text: '...' });
    chrome.action.setBadgeBackgroundColor({ color: '#6366f1' });
  } else if (playbackStatus === 'paused') {
    chrome.action.setBadgeText({ text: 'II' });
    chrome.action.setBadgeBackgroundColor({ color: '#f59e0b' });
  } else {
    chrome.action.setBadgeText({ text: '' });
  }
}

function setupContextMenus() {
  if (!chrome.contextMenus) return;
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: CONTEXT_MENU_SELECTION_ID,
      title: 'Read Selection Out Loud with VoxGPU AI',
      contexts: ['selection'],
    });
    chrome.contextMenus.create({
      id: CONTEXT_MENU_PAGE_ID,
      title: 'Read Page Article Out Loud with VoxGPU AI',
      contexts: ['page'],
    });
  });
}

chrome.runtime.onInstalled.addListener(() => {
  setupContextMenus();
  if (chrome.offscreen && typeof chrome.offscreen.closeDocument === 'function') {
    chrome.offscreen.closeDocument().catch(() => {});
  }
});

chrome.runtime.onStartup.addListener(() => {
  setupContextMenus();
  if (chrome.offscreen && typeof chrome.offscreen.closeDocument === 'function') {
    chrome.offscreen.closeDocument().catch(() => {});
  }
});

/**
 * Extracts multi-paragraph selected text or full article text from a tab.
 */
async function extractTextFromTab(tabId, mode = 'selection') {
  if (!tabId) return '';
  try {
    const response = await chrome.tabs.sendMessage(tabId, {
      type: mode === 'article' ? 'VOXGPU_EXTRACT_ARTICLE' : 'VOXGPU_GET_SELECTION',
    });
    if (response && typeof response.text === 'string' && response.text.trim()) {
      return response.text.trim();
    }
  } catch (_) {
    // Content script might not be injected yet on tabs opened before extension install
  }

  if (!chrome.scripting) return '';
  try {
    const results = await chrome.scripting.executeScript({
      target: { tabId },
      func: (extractMode) => {
        if (extractMode === 'selection') {
          const sel = window.getSelection();
          return sel ? sel.toString().trim() : '';
        }
        const root =
          document.querySelector('article, [role="main"], main, .post-content, .article-body') ||
          document.body;
        if (!root) return '';
        const blocks = root.querySelectorAll('h1, h2, h3, p, blockquote, li');
        if (blocks.length > 0) {
          const lines = [];
          blocks.forEach((el) => {
            const txt = (el.innerText || el.textContent || '').trim();
            if (txt.length > 20) lines.push(txt);
          });
          if (lines.length > 0) return lines.join('\n\n');
        }
        return (root.innerText || '').trim();
      },
      args: [mode],
    });
    if (results && results[0] && typeof results[0].result === 'string') {
      return results[0].result.trim();
    }
  } catch (_) {
    // Restricted chrome:// or extension gallery page
  }
  return '';
}

async function triggerReadOutLoudOnTab(tabId, text) {
  const cleanText = (text || '').trim();
  if (!cleanText) return;

  const settings = await getStoredSettings();
  await chrome.storage.local.set({ [STORAGE_TEXT_KEY]: cleanText });

  const resp = await sendToOffscreen('START_SPEECH', {
    text: cleanText,
    settings,
    tabId,
  });

  if (resp && resp.state) {
    updateExtensionBadge(resp.state.playbackStatus);
    if (tabId && settings.showFloatingPlayer) {
      chrome.tabs
        .sendMessage(tabId, {
          type: 'VOXGPU_STATE_BROADCAST',
          reason: 'CONTEXT_MENU_START',
          state: resp.state,
        })
        .catch(() => {});
    }
  }
}

if (chrome.contextMenus) {
  chrome.contextMenus.onClicked.addListener(async (info, tab) => {
    const tabId = tab && tab.id ? tab.id : null;
    if (info.menuItemId === CONTEXT_MENU_SELECTION_ID) {
      // Prefer DOM selection to preserve paragraph linebreaks, fallback to info.selectionText
      const richSelection = await extractTextFromTab(tabId, 'selection');
      const textToRead = richSelection || (info.selectionText || '').trim();
      await triggerReadOutLoudOnTab(tabId, textToRead);
    } else if (info.menuItemId === CONTEXT_MENU_PAGE_ID) {
      const articleText = await extractTextFromTab(tabId, 'article');
      await triggerReadOutLoudOnTab(tabId, articleText);
    }
  });
}

if (chrome.commands) {
  chrome.commands.onCommand.addListener(async (command) => {
    if (command === 'read-selection-out-loud') {
      const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
      const tabId = activeTab && activeTab.id ? activeTab.id : null;
      const text =
        (await extractTextFromTab(tabId, 'selection')) ||
        (await extractTextFromTab(tabId, 'article'));
      if (text) {
        await triggerReadOutLoudOnTab(tabId, text);
      }
    }
  });
}

// Relay broadcasts from Offscreen Document to active tab and handle UI requests
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || message.target === 'offscreen') {
    return false;
  }

  // Broadcasts originating from Offscreen Document
  if (message.type === 'VOXGPU_STATE_BROADCAST' && message.state) {
    updateExtensionBadge(message.state.playbackStatus);
    const targetTabId = message.state.activeTabId;
    if (targetTabId && message.state.settings && message.state.settings.showFloatingPlayer) {
      chrome.tabs.sendMessage(targetTabId, message).catch(() => {});
    }
    return false;
  }

  if (message.type === 'VOXGPU_VISUALIZER_FRAME') {
    if (message.activeTabId) {
      chrome.tabs.sendMessage(message.activeTabId, message).catch(() => {});
    }
    return false;
  }

  // Client requests from Popup or Content Script
  if (message.target === 'background') {
    (async () => {
      try {
        switch (message.action) {
          case 'INIT_POPUP': {
            const settings = await getStoredSettings();
            const stored = await chrome.storage.local.get([STORAGE_TEXT_KEY]);
            let offscreenResp = await sendToOffscreen('GET_STATE');
            if (
              !offscreenResp ||
              !offscreenResp.state ||
              offscreenResp.state.buildId !== 'voxgpu-v4-instant-pause'
            ) {
              if (chrome.offscreen && typeof chrome.offscreen.closeDocument === 'function') {
                await chrome.offscreen.closeDocument().catch(() => {});
              }
              offscreenResp = await sendToOffscreen('UPDATE_SETTINGS', { settings });
            } else if (offscreenResp.state.playbackStatus === 'idle') {
              offscreenResp = await sendToOffscreen('UPDATE_SETTINGS', { settings });
            }
            sendResponse({
              ok: true,
              settings:
                offscreenResp && offscreenResp.state && offscreenResp.state.settings
                  ? offscreenResp.state.settings
                  : settings,
              lastText: stored[STORAGE_TEXT_KEY] || '',
              state: offscreenResp ? offscreenResp.state : null,
            });
            break;
          }
          case 'START_SPEECH': {
            const settings = await saveStoredSettings(message.settings || {});
            const text = (message.text || '').trim();
            if (text) {
              await chrome.storage.local.set({ [STORAGE_TEXT_KEY]: text });
            }
            let tabId =
              message.tabId || (sender && sender.tab && sender.tab.id ? sender.tab.id : null);
            if (!tabId && chrome.tabs && typeof chrome.tabs.query === 'function') {
              try {
                const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
                if (activeTab && activeTab.id) {
                  tabId = activeTab.id;
                }
              } catch (_) {}
            }
            const resp = await sendToOffscreen('START_SPEECH', {
              text,
              settings,
              tabId,
              startIndex: message.startIndex || 0,
            });
            if (resp && resp.state) {
              updateExtensionBadge(resp.state.playbackStatus);
              if (tabId && settings.showFloatingPlayer) {
                chrome.tabs
                  .sendMessage(tabId, {
                    type: 'VOXGPU_STATE_BROADCAST',
                    reason: 'START_SPEECH',
                    state: resp.state,
                  })
                  .catch(() => {});
              }
            }
            sendResponse(resp);
            break;
          }
          case 'SAVE_SETTINGS': {
            const settings = await saveStoredSettings(message.settings || {});
            const resp = await sendToOffscreen('UPDATE_SETTINGS', { settings });
            if (resp && resp.state && resp.state.activeTabId && settings.showFloatingPlayer) {
              chrome.tabs
                .sendMessage(resp.state.activeTabId, {
                  type: 'VOXGPU_STATE_BROADCAST',
                  reason: 'SETTINGS_UPDATED',
                  state: resp.state,
                })
                .catch(() => {});
            }
            sendResponse({ ok: true, settings, state: resp ? resp.state : null });
            break;
          }
          case 'EXTRACT_TAB_TEXT': {
            const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
            const tabId = activeTab && activeTab.id ? activeTab.id : null;
            const text = await extractTextFromTab(tabId, message.mode || 'selection');
            sendResponse({ ok: true, text, tabId });
            break;
          }
          case 'PAUSE_SPEECH':
          case 'RESUME_SPEECH':
          case 'TOGGLE_PLAY_PAUSE':
          case 'STOP_SPEECH':
          case 'SEEK_SENTENCE':
          case 'PRELOAD_MODEL':
          case 'CLEAR_CACHE':
          case 'EXPORT_WAV':
          case 'GET_STATE': {
            if (message.action === 'STOP_SPEECH' && message.clearText) {
              await chrome.storage.local.set({ [STORAGE_TEXT_KEY]: '' }).catch(() => {});
            } else if (
              (message.action === 'TOGGLE_PLAY_PAUSE' || message.action === 'SEEK_SENTENCE') &&
              typeof message.text === 'string' &&
              message.text.trim()
            ) {
              await chrome.storage.local
                .set({ [STORAGE_TEXT_KEY]: message.text.trim() })
                .catch(() => {});
            }
            const resp = await sendToOffscreen(message.action, message);
            if (resp && resp.state) {
              updateExtensionBadge(resp.state.playbackStatus);
              const targetTabId =
                resp.state.activeTabId ||
                (sender && sender.tab && sender.tab.id ? sender.tab.id : null);
              if (
                targetTabId &&
                resp.state.settings &&
                resp.state.settings.showFloatingPlayer
              ) {
                chrome.tabs
                  .sendMessage(targetTabId, {
                    type: 'VOXGPU_STATE_BROADCAST',
                    reason: message.action,
                    state: resp.state,
                  })
                  .catch(() => {});
              }
            }
            sendResponse(resp);
            break;
          }
          default:
            sendResponse({ ok: false, error: `Unknown background action: ${message.action}` });
        }
      } catch (err) {
        sendResponse({
          ok: false,
          error: err && err.message ? err.message : 'Background operation failed',
        });
      }
    })();
    return true;
  }

  return false;
});
