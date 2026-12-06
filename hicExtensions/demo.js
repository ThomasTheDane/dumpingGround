/**
 * Interactive Demo Controller (demo.js)
 * Wires up playground buttons to test interactivity and quick effect toggling.
 */
(() => {
  const api = window.__HIC_EXTENSION_API__;
  const btnToggleBubble = document.getElementById('demo-toggle-bubble');
  const btnToggleFlame = document.getElementById('demo-toggle-flame');
  const btnToggleFrost = document.getElementById('demo-toggle-frost');
  const btnEnableAll = document.getElementById('demo-enable-all');

  const btnIncrement = document.getElementById('btn-increment');
  const clickCounter = document.getElementById('click-counter');
  const btnSpawn = document.getElementById('btn-spawn');
  const spawnContainer = document.getElementById('spawn-container');
  const btnRandomizeText = document.getElementById('btn-randomize-text');
  const dynamicStatusText = document.getElementById('dynamic-status-text');
  const btnDemoMelt = document.getElementById('btn-demo-melt');

  let count = 0;
  let spawnedCount = 0;

  btnIncrement?.addEventListener('click', () => {
    count += 1;
    clickCounter.textContent = String(count);
  });

  btnSpawn?.addEventListener('click', () => {
    spawnedCount += 1;
    const newBtn = document.createElement('button');
    newBtn.type = 'button';
    newBtn.className = spawnedCount % 2 === 0 ? 'btn-cyan' : 'btn-amber';
    newBtn.textContent = `Dynamic Button #${spawnedCount}`;
    newBtn.addEventListener('click', () => {
      count += 1;
      clickCounter.textContent = String(count);
    });
    spawnContainer.appendChild(newBtn);
  });

  const phrases = [
    'Live DOM updated at ' + new Date().toLocaleTimeString() + ' — refracted in real time!',
    'HTML-in-Canvas preserves native accessibility, focus rings, and text selection.',
    'WebGPU shaders sample the live DOM texture while clicks pass straight through.',
  ];
  let phraseIdx = 0;

  btnRandomizeText?.addEventListener('click', () => {
    phraseIdx = (phraseIdx + 1) % phrases.length;
    dynamicStatusText.textContent = phrases[phraseIdx];
  });

  btnToggleBubble?.addEventListener('click', () => {
    if (!api) return;
    const cur = api.getState();
    api.applyState({ effects: { bubble: !cur.effects.bubble } });
  });

  btnToggleFlame?.addEventListener('click', () => {
    if (!api) return;
    const cur = api.getState();
    api.applyState({ effects: { flameButtons: !cur.effects.flameButtons } });
  });

  btnToggleFrost?.addEventListener('click', () => {
    if (!api) return;
    const cur = api.getState();
    api.applyState({ effects: { frost: !cur.effects.frost } });
  });

  btnEnableAll?.addEventListener('click', () => {
    if (!api) return;
    api.applyState({
      effects: {
        bubble: true,
        flameButtons: true,
        frost: true,
      },
    });
  });

  btnDemoMelt?.addEventListener('click', () => {
    if (!api) return;
    const cur = api.getState();
    if (!cur.effects.frost) {
      api.applyState({ effects: { frost: true } });
    }
    api.triggerMeltBurst();
  });

  const btnToggleCrossOrigin = document.getElementById('btn-toggle-cross-origin');
  const btnToggleCoOverride = document.getElementById('btn-toggle-co-override');
  const demoCoStatus = document.getElementById('demo-co-status');
  const demoCrossOriginSlot = document.getElementById('demo-cross-origin-slot');

  let crossOriginNode = null;

  function updateDemoCoUI() {
    if (!api) return;
    const cap = api.getCapabilities();
    const co = cap?.crossOrigin;
    const allow = Boolean(co?.allowCrossOrigin);
    if (btnToggleCoOverride) {
      btnToggleCoOverride.textContent = `Enable It Anyways: ${allow ? 'ON' : 'OFF'}`;
    }
    if (demoCoStatus) {
      if (!co?.detected) {
        demoCoStatus.textContent = 'None shown (Effects Active)';
      } else if (co.blocked) {
        demoCoStatus.textContent =
          'Cross-Origin Shown → Effects Disabled (Page Shown Normally)';
      } else {
        demoCoStatus.textContent =
          'Cross-Origin Shown → Override Enabled (Effects Forced ON)';
      }
    }
  }

  btnToggleCrossOrigin?.addEventListener('click', () => {
    if (crossOriginNode) {
      crossOriginNode.remove();
      crossOriginNode = null;
      btnToggleCrossOrigin.textContent = 'Show Cross-Origin Content';
    } else if (demoCrossOriginSlot) {
      const box = document.createElement('div');
      box.setAttribute('data-hic-cross-origin', 'true');
      box.setAttribute('data-hic-cross-origin-source', 'embed.example-cdn.org');
      Object.assign(box.style, {
        marginTop: '8px',
        padding: '12px 14px',
        borderRadius: '10px',
        border: '1px dashed rgba(251, 191, 36, 0.6)',
        background: 'rgba(245, 158, 11, 0.12)',
        color: '#fde68a',
        fontSize: '13px',
      });
      box.textContent =
        'Simulated Cross-Origin Content (embed.example-cdn.org) — HTML-in-Canvas cannot render cross-origin subtrees.';
      demoCrossOriginSlot.appendChild(box);
      crossOriginNode = box;
      btnToggleCrossOrigin.textContent = 'Remove Cross-Origin Content';
    }
    requestAnimationFrame(() => {
      if (api) {
        api.applyState(api.getState());
        updateDemoCoUI();
      }
    });
  });

  btnToggleCoOverride?.addEventListener('click', () => {
    if (!api) return;
    const cur = api.getState();
    const nextAllow = !cur.settings.allowCrossOrigin;
    api.applyState({ settings: { allowCrossOrigin: nextAllow } });
    updateDemoCoUI();
  });

  window.addEventListener('hic-cross-origin-change', () => {
    updateDemoCoUI();
  });
})();
