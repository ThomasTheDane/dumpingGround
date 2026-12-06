/**
 * Main Content Script Orchestrator (content/content-main.js)
 * Coordinates HTML-in-Canvas DOM capture (`content="drawable"`, `drawable`,
 * `onpaint`, `drawElementImage`, `drawElementImageToTexture`, `updateElementGeometry`)
 * with automatic fallback to the non-intrusive Live DOM Mirror, and manages
 * the Bubble, Set Buttons on Fire (FlameWrap), and Frost WebGPU effects.
 */
(() => {
  if (window.__HIC_EXTENSION_API__?.cleanupForReload) {
    try {
      window.__HIC_EXTENSION_API__.cleanupForReload();
    } catch (_) {}
  }

  const core = window.__HIC_CORE__;
  const { createBubbleEffect } = window.__HIC_BUBBLE__;
  const { createFlameButtonsEffect } = window.__HIC_FLAME_BUTTONS__;
  const { createFrostEffect } = window.__HIC_FROST__;

  let currentState = {
    effects: {
      bubble: false,
      flameButtons: false,
      frost: false,
    },
    settings: {
      captureMode: 'auto',
      bubbleSize: 30,
      bubbleRefraction: 80,
      bubbleDispersion: 1.0,
      flamePreset: 'fire',
      flameIntensity: 0.95,
      flameHeight: 68,
      frostStrength: 0.7,
      frostOpacity: 0.65,
      frostRefreeze: 2.0,
      allowCrossOrigin: false,
    },
  };

  let overlayRoot = null;
  let frostCanvas = null;
  let flameCanvas = null;
  let bubbleCanvas = null;

  let bubbleInstance = null;
  let flameInstance = null;
  let frostInstance = null;
  let lastCrossOriginDetected = false;

  function evaluateCrossOriginStatus() {
    const inspection = core.inspectCrossOriginContent(document.body, overlayRoot);
    const allowCrossOrigin = Boolean(currentState.settings.allowCrossOrigin);
    const { effects } = currentState;

    const requestedEffects = [];
    if (effects.bubble) requestedEffects.push('Bubble');
    if (effects.flameButtons) requestedEffects.push('Set Buttons on Fire');
    if (effects.frost) requestedEffects.push('Frost');

    const anyEffectRequested = requestedEffects.length > 0;
    const blocked = Boolean(inspection.detected && !allowCrossOrigin);

    return {
      detected: inspection.detected,
      count: inspection.count,
      reasons: inspection.reasons,
      summary: inspection.summary,
      allowCrossOrigin,
      blocked,
      anyEffectRequested,
      disabledEffects: blocked ? requestedEffects : [],
    };
  }

  function ensureOverlayContainer() {
    if (overlayRoot && document.documentElement.contains(overlayRoot)) {
      return;
    }
    overlayRoot = document.createElement('div');
    overlayRoot.id = 'hic-extension-root';
    overlayRoot.setAttribute('data-hic-ignore', 'true');
    overlayRoot.setAttribute('aria-hidden', 'true');
    Object.assign(overlayRoot.style, {
      position: 'fixed',
      inset: '0',
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
      zIndex: '2147483644',
      overflow: 'hidden',
    });

    const createLayerCanvas = (id, zIndex) => {
      const c = document.createElement('canvas');
      c.id = id;
      c.setAttribute('data-hic-ignore', 'true');
      c.setAttribute('aria-hidden', 'true');
      Object.assign(c.style, {
        position: 'absolute',
        inset: '0',
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        display: 'none',
        zIndex: String(zIndex),
      });
      overlayRoot.appendChild(c);
      return c;
    };

    frostCanvas = createLayerCanvas('hic-layer-frost', 1);
    flameCanvas = createLayerCanvas('hic-layer-flame-buttons', 2);
    bubbleCanvas = createLayerCanvas('hic-layer-bubble', 3);

    (document.body || document.documentElement).appendChild(overlayRoot);
  }

  /**
   * Shared Full-Page HTML-in-Canvas Capture Manager
   * Used by Bubble and Frost effects.
   */
  const pageCapture = (() => {
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.setAttribute('data-hic-ignore', 'true');
    const sourceCtx = sourceCanvas.getContext('2d');

    let contentElement = null;
    let isNativeWrapped = false;
    let nativeFailed = false;
    let savedBodyOverflow = '';
    let lastMirrorTime = 0;

    const dirtyFor = {
      bubble: true,
      frost: true,
    };
    const subscribers = new Set();

    function notifySubscribers() {
      for (const fn of subscribers) {
        try {
          fn();
        } catch (_) {}
      }
    }

    function markDirty() {
      dirtyFor.bubble = true;
      dirtyFor.frost = true;
      if (isNativeWrapped && typeof sourceCanvas.requestPaint === 'function') {
        try {
          sourceCanvas.requestPaint();
        } catch (_) {}
      }
      notifySubscribers();
    }

    function hasCrossOriginMedia() {
      return core.inspectCrossOriginContent(document.body, overlayRoot).detected;
    }

    function shouldUseNativeWrapper() {
      if (nativeFailed || !core.supportsHtmlInCanvas()) return false;
      const crossOrigin = evaluateCrossOriginStatus();
      if (crossOrigin.blocked) return false;
      const mode = currentState.settings.captureMode || 'auto';
      if (mode === 'mirror') return false;
      if (mode === 'auto' && hasCrossOriginMedia()) return false;
      return Boolean(currentState.effects.bubble || currentState.effects.frost);
    }

    function mountNativeWrapper() {
      if (isNativeWrapped || !document.body) return;
      try {
        const savedScrollX = window.scrollX || 0;
        const savedScrollY = window.scrollY || 0;

        contentElement = document.createElement('div');
        contentElement.id = 'hic-drawable-page-content';
        core.prepareHtmlInCanvas(sourceCanvas, contentElement);

        const bodyStyle = window.getComputedStyle(document.body);
        Object.assign(sourceCanvas.style, {
          display: 'block',
          width: '100vw',
          height: '100vh',
          position: 'relative',
        });
        Object.assign(contentElement.style, {
          width: '100%',
          height: '100vh',
          overflow: 'auto',
          backgroundColor: bodyStyle.backgroundColor,
          color: bodyStyle.color,
        });

        const childrenToMove = Array.from(document.body.childNodes).filter(
          (node) =>
            node !== overlayRoot &&
            node !== sourceCanvas &&
            !(node.nodeType === Node.ELEMENT_NODE && node.tagName === 'SCRIPT')
        );

        for (const child of childrenToMove) {
          core.moveNodePreservingState(contentElement, child, null);
        }

        core.moveNodePreservingState(sourceCanvas, contentElement, null);
        core.moveNodePreservingState(document.body, sourceCanvas, overlayRoot);

        savedBodyOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        contentElement.scrollLeft = savedScrollX;
        contentElement.scrollTop = savedScrollY;

        sourceCanvas.onpaint = () => {
          try {
            sourceCtx.reset();
            core.drawHtmlInCanvas(sourceCanvas, sourceCtx, contentElement);
            dirtyFor.bubble = true;
            dirtyFor.frost = true;
            notifySubscribers();
          } catch (err) {
            console.warn('[HIC] Native drawElementImage fell back to DOM mirror:', err);
            nativeFailed = true;
            unmountNativeWrapper();
            markDirty();
          }
        };

        contentElement.addEventListener('scroll', markDirty, { passive: true });
        isNativeWrapped = true;
        const dpr = core.getCanvasPixelRatio(sourceCanvas);
        syncSize(dpr);
      } catch (err) {
        console.warn('[HIC] Failed to mount native HTML-in-Canvas wrapper:', err);
        nativeFailed = true;
        unmountNativeWrapper();
      }
    }

    function unmountNativeWrapper() {
      if (!isNativeWrapped || !document.body) return;
      isNativeWrapped = false;
      sourceCanvas.onpaint = null;
      try {
        const scrollX = contentElement?.scrollLeft || 0;
        const scrollY = contentElement?.scrollTop || 0;
        if (contentElement) {
          contentElement.removeEventListener('scroll', markDirty);
          contentElement.removeAttribute('drawable');
          const children = Array.from(contentElement.childNodes);
          for (const child of children) {
            core.moveNodePreservingState(document.body, child, sourceCanvas);
          }
        }
        sourceCanvas.remove();
        contentElement = null;
        document.body.style.overflow = savedBodyOverflow;
        window.scrollTo(scrollX, scrollY);
      } catch (_) {}
    }

    function syncWrapperState() {
      if (shouldUseNativeWrapper()) {
        mountNativeWrapper();
      } else {
        unmountNativeWrapper();
      }
    }

    function syncSize(dpr) {
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      const sw = Math.max(1, Math.round(vw * dpr));
      const sh = Math.max(1, Math.round(vh * dpr));
      if (sourceCanvas.width !== sw || sourceCanvas.height !== sh) {
        sourceCanvas.width = sw;
        sourceCanvas.height = sh;
      }
      if (isNativeWrapped && typeof sourceCanvas.requestPaint === 'function') {
        try {
          sourceCanvas.requestPaint();
        } catch (_) {}
      }
      dirtyFor.bubble = true;
      dirtyFor.frost = true;
    }

    function acquireSnapshot(consumerKey, dpr) {
      syncWrapperState();
      const now = performance.now();

      if (isNativeWrapped && contentElement) {
        if (dirtyFor[consumerKey]) {
          try {
            sourceCtx.reset();
            core.drawHtmlInCanvas(sourceCanvas, sourceCtx, contentElement);
          } catch (_) {
            nativeFailed = true;
            unmountNativeWrapper();
          }
        }
      }

      if (!isNativeWrapped) {
        if (dirtyFor[consumerKey] || now - lastMirrorTime > 220) {
          core.mirrorViewportDomToCanvas2D(sourceCtx, dpr, overlayRoot);
          lastMirrorTime = now;
          dirtyFor.bubble = true;
          dirtyFor.frost = true;
        }
      }

      const wasDirty = Boolean(dirtyFor[consumerKey]);
      dirtyFor[consumerKey] = false;

      return {
        sourceCanvas,
        contentElement: isNativeWrapped ? contentElement : null,
        isNativeHic: isNativeWrapped,
        dirty: wasDirty,
      };
    }

    // Listen to DOM mutations & input to keep captured texture live and detect cross-origin changes
    let mutationFrame = 0;
    const domObserver = new MutationObserver(() => {
      if (mutationFrame) return;
      mutationFrame = requestAnimationFrame(() => {
        mutationFrame = 0;
        const currentCrossOrigin = core.inspectCrossOriginContent(document.body, overlayRoot);
        if (currentCrossOrigin.detected !== lastCrossOriginDetected) {
          lastCrossOriginDetected = currentCrossOrigin.detected;
          syncEffectsWithCurrentState();
          window.dispatchEvent(
            new CustomEvent('hic-cross-origin-change', {
              detail: evaluateCrossOriginStatus(),
            })
          );
        } else {
          markDirty();
        }
      });
    });

    if (document.body) {
      domObserver.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: [
          'class',
          'style',
          'value',
          'checked',
          'open',
          'src',
          'hidden',
          'crossorigin',
          'data-hic-cross-origin',
        ],
      });
    }

    window.addEventListener('input', markDirty, { passive: true });
    window.addEventListener('click', markDirty, { passive: true });

    return {
      syncSize,
      markDirty,
      syncWrapperState,
      acquireSnapshot,
      isNativeActive() {
        return isNativeWrapped;
      },
      getScrollContainer() {
        return isNativeWrapped && contentElement ? contentElement : window;
      },
      subscribe(fn) {
        subscribers.add(fn);
        return () => subscribers.delete(fn);
      },
    };
  })();

  function syncEffectsWithCurrentState() {
    ensureOverlayContainer();
    const { effects, settings } = currentState;
    const crossOriginStatus = evaluateCrossOriginStatus();
    lastCrossOriginDetected = crossOriginStatus.detected;

    // If cross-origin content is shown and the user has not enabled the override,
    // do NOT apply any extension effects and show the page as normal.
    const effectiveBubble = Boolean(effects.bubble && !crossOriginStatus.blocked);
    const effectiveFlame = Boolean(effects.flameButtons && !crossOriginStatus.blocked);
    const effectiveFrost = Boolean(effects.frost && !crossOriginStatus.blocked);

    // 1. Bubble Effect
    if (effectiveBubble) {
      bubbleCanvas.style.display = 'block';
      const bubbleOpts = {
        size: Number(settings.bubbleSize ?? 30),
        refraction: Number(settings.bubbleRefraction ?? 80),
        dispersion: Number(settings.bubbleDispersion ?? 1.0),
      };
      if (!bubbleInstance) {
        bubbleInstance = createBubbleEffect(bubbleCanvas, pageCapture, bubbleOpts);
      } else {
        bubbleInstance.setOptions(bubbleOpts);
      }
    } else if (bubbleInstance) {
      bubbleInstance.destroy();
      bubbleInstance = null;
      bubbleCanvas.style.display = 'none';
    } else if (bubbleCanvas) {
      bubbleCanvas.style.display = 'none';
    }

    // 2. Set Buttons on Fire (FlameWrap)
    if (effectiveFlame) {
      flameCanvas.style.display = 'block';
      const flameOpts = {
        preset: settings.flamePreset || 'fire',
        intensity: Number(settings.flameIntensity ?? 0.95),
        height: Number(settings.flameHeight ?? 68),
        allowCrossOrigin: Boolean(settings.allowCrossOrigin),
      };
      const getAllowNativeButtonWrap = () => {
        const mode = currentState.settings.captureMode || 'auto';
        if (mode === 'mirror') return false;
        // Avoid nested <canvas content="drawable"> if full-page native wrapper is active
        if (pageCapture.isNativeActive()) return false;
        return mode === 'native' || mode === 'auto';
      };
      if (!flameInstance) {
        flameInstance = createFlameButtonsEffect(
          flameCanvas,
          getAllowNativeButtonWrap,
          flameOpts
        );
      } else {
        flameInstance.setOptions(flameOpts);
      }
    } else if (flameInstance) {
      flameInstance.destroy();
      flameInstance = null;
      flameCanvas.style.display = 'none';
    } else if (flameCanvas) {
      flameCanvas.style.display = 'none';
    }

    // 3. Frost Effect
    if (effectiveFrost) {
      frostCanvas.style.display = 'block';
      const frostOpts = {
        strength: Number(settings.frostStrength ?? 0.7),
        opacity: Number(settings.frostOpacity ?? 0.65),
        refreeze: Number(settings.frostRefreeze ?? 2.0),
      };
      if (!frostInstance) {
        frostInstance = createFrostEffect(frostCanvas, pageCapture, frostOpts);
      } else {
        frostInstance.setOptions(frostOpts);
      }
    } else if (frostInstance) {
      frostInstance.destroy();
      frostInstance = null;
      frostCanvas.style.display = 'none';
    } else if (frostCanvas) {
      frostCanvas.style.display = 'none';
    }

    pageCapture.syncWrapperState();
    if (effectiveBubble || effectiveFrost) {
      pageCapture.markDirty();
    }
  }

  function applyState(nextState) {
    if (!nextState) return;
    currentState = {
      effects: { ...currentState.effects, ...(nextState.effects || {}) },
      settings: { ...currentState.settings, ...(nextState.settings || {}) },
    };
    syncEffectsWithCurrentState();
  }

  function getCapabilities() {
    const buttonCount = document.querySelectorAll(
      'button:not([data-hic-ignore])'
    ).length;
    const crossOrigin = evaluateCrossOriginStatus();
    return {
      webgpu: core.supportsWebGPU(),
      htmlInCanvas: core.supportsHtmlInCanvas(),
      nativeActive: pageCapture.isNativeActive(),
      buttonCount,
      crossOrigin,
    };
  }

  function triggerMeltBurst() {
    if (!frostInstance) return;
    const spots = [
      [0.5, 0.5],
      [0.42, 0.46],
      [0.58, 0.52],
      [0.48, 0.56],
      [0.53, 0.43],
    ];
    for (const [x, y] of spots) {
      frostInstance.melt(x, y);
    }
  }

  // Chrome Extension messaging
  if (typeof chrome !== 'undefined' && chrome.runtime?.onMessage) {
    chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
      try {
        if (message?.type === 'HIC_APPLY_STATE') {
          applyState(message.state);
          sendResponse({ ok: true, capabilities: getCapabilities() });
          return false;
        }
        if (message?.type === 'HIC_GET_CAPABILITIES') {
          sendResponse({
            ok: true,
            ...getCapabilities(),
            state: currentState,
          });
          return false;
        }
        if (message?.type === 'HIC_TRIGGER_MELT_BURST') {
          triggerMeltBurst();
          sendResponse({ ok: true });
          return false;
        }
      } catch (err) {
        sendResponse({ ok: false, error: String(err?.message || err) });
      }
      return false;
    });
  }

  // Load saved state on page initialization
  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    chrome.storage.local
      .get(['effects', 'settings'])
      .then((stored) => {
        if (stored && (stored.effects || stored.settings)) {
          applyState(stored);
        }
      })
      .catch(() => {});
  }

  function cleanupForReload() {
    try {
      bubbleInstance?.destroy();
      flameInstance?.destroy();
      frostInstance?.destroy();
      bubbleInstance = null;
      flameInstance = null;
      frostInstance = null;
      overlayRoot?.remove();
      overlayRoot = null;
    } catch (_) {}
  }

  // Expose page-level controller for demo/inspection
  window.__HIC_EXTENSION_API__ = {
    applyState,
    getState: () => currentState,
    getCapabilities,
    triggerMeltBurst,
    cleanupForReload,
  };
})();
