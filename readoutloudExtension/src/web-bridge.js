/**
 * Browser Web-Mode Bridge for VoxGPU (Read Out Loud)
 *
 * Shims the small subset of Chrome Extension MV3 APIs used by `background.js`,
 * `offscreen.js`, and `popup.js` so the entire Kokoro-82M WebGPU neural TTS
 * studio runs standalone as a static webpage (e.g., on GitHub Pages) with zero
 * backend server. The real Chrome MV3 extension bundle stays unmodified.
 */

const STORAGE_PREFIX = 'voxgpu_static_pref_';
const messageListeners = [];

function createEventShim() {
  const listeners = [];
  return {
    addListener(fn) {
      if (typeof fn === 'function') listeners.push(fn);
    },
    removeListener(fn) {
      const idx = listeners.indexOf(fn);
      if (idx >= 0) listeners.splice(idx, 1);
    },
    hasListener(fn) {
      return listeners.includes(fn);
    },
  };
}

function readLocalPref(key) {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    return raw === null ? undefined : JSON.parse(raw);
  } catch {
    return undefined;
  }
}

function writeLocalPref(key, value) {
  try {
    if (value === undefined) {
      window.localStorage.removeItem(STORAGE_PREFIX + key);
    } else {
      window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    }
  } catch {
    // Ignore storage quota / private-browsing failures
  }
}

function dispatchRuntimeMessage(message) {
  return new Promise((resolve) => {
    let settled = false;
    let awaitingAsync = false;

    const finish = (value) => {
      if (settled) return;
      settled = true;
      resolve(value);
    };

    for (const listener of [...messageListeners]) {
      try {
        const result = listener(message, {}, finish);
        if (settled) return;
        if (result === true) {
          awaitingAsync = true;
        }
      } catch (err) {
        if (!settled) {
          settled = true;
          resolve({
            ok: false,
            error: err instanceof Error ? err.message : 'Message listener error',
          });
          return;
        }
      }
    }

    if (!awaitingAsync && !settled) {
      finish(undefined);
    }
  });
}

if (!globalThis.chrome || !globalThis.chrome.runtime || !globalThis.chrome.runtime.id) {
  const existingChrome =
    globalThis.chrome && typeof globalThis.chrome === 'object' ? globalThis.chrome : {};

  globalThis.chrome = {
    ...existingChrome,
    runtime: {
      id: 'voxgpu-static-web-demo',
      getManifest() {
        return {
          manifest_version: 3,
          name: 'VoxGPU — Static Web Edition',
          version: '1.0.0',
          background: { service_worker: 'background.js', type: 'module' },
        };
      },
      getURL(relPath) {
        return new URL(String(relPath || '').replace(/^\/+/, ''), window.location.href).href;
      },
      async getContexts() {
        return [{ contextType: 'OFFSCREEN_DOCUMENT' }];
      },
      sendMessage(message) {
        return dispatchRuntimeMessage(message);
      },
      onMessage: {
        addListener(fn) {
          if (typeof fn === 'function') messageListeners.push(fn);
        },
        removeListener(fn) {
          const idx = messageListeners.indexOf(fn);
          if (idx >= 0) messageListeners.splice(idx, 1);
        },
      },
      onInstalled: createEventShim(),
      onStartup: createEventShim(),
    },
    storage: {
      local: {
        async get(keys) {
          const list = Array.isArray(keys) ? keys : typeof keys === 'string' ? [keys] : [];
          const out = {};
          for (const k of list) {
            const val = readLocalPref(k);
            if (val !== undefined) out[k] = val;
          }
          return out;
        },
        async set(obj) {
          if (!obj || typeof obj !== 'object') return;
          for (const [k, v] of Object.entries(obj)) {
            // Only persist non-sensitive UI preferences & last text passage
            if (k === 'voxgpuSettings' || k === 'voxgpuLastText') {
              writeLocalPref(k, v);
            }
          }
        },
      },
    },
    tabs: {
      async query() {
        return [];
      },
      async sendMessage() {
        return null;
      },
    },
    action: {
      setBadgeText() {},
      setBadgeBackgroundColor() {},
    },
    offscreen: {
      async createDocument() {},
      async closeDocument() {},
    },
  };
}

function adaptTabOnlyControls() {
  const grabSelectionBtn = document.getElementById('btn-grab-selection');
  const grabArticleBtn = document.getElementById('btn-grab-article');
  const floatingRow = document.getElementById('check-floating-player')?.closest('.checkbox-row');

  for (const btn of [grabSelectionBtn, grabArticleBtn]) {
    if (!btn) continue;
    btn.disabled = true;
    btn.classList.add('is-extension-only');
    btn.title = 'Available when installed as a Chrome extension (reads active browser tab)';
  }

  if (floatingRow) {
    floatingRow.classList.add('is-extension-only');
    floatingRow.title = 'Available when installed as a Chrome extension';
  }
}

async function bootStaticVoxGPU() {
  // Boot engine -> router -> UI sequentially so message listeners exist before INIT_POPUP runs
  await import('./offscreen.js');
  await import('./background.js');
  await import('./popup.js');
  adaptTabOnlyControls();
}

bootStaticVoxGPU().catch((err) => {
  const banner = document.getElementById('status-banner');
  if (banner) {
    banner.textContent =
      'Unable to start neural TTS engine: ' +
      (err instanceof Error ? err.message : 'Unexpected browser error');
    banner.className = 'status-banner error';
  }
});
