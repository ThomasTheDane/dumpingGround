'use strict';

(() => {
  const VERTEX_SHADER_SOURCE = [
    '#version 300 es',
    'out vec2 v_uv;',
    'void main() {',
    '  vec2 pos = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);',
    '  v_uv = vec2(pos.x * 0.5 + 0.5, 1.0 - (pos.y * 0.5 + 0.5));',
    '  gl_Position = vec4(pos, 0.0, 1.0);',
    '}'
  ].join('\n');

  const VARIANT_SALT_MARKER = 'const float VARIANT_SALT = 1.0;';
  const ALLOWED_TIERS = new Set(['standard', 'large', 'massive']);
  const DEFAULT_TIERS = {
    standard: {
      id: 'standard',
      label: 'Standard',
      filename: 'shader-standard.frag.glsl',
      bytes: 512 * 1024,
      stages: 32
    },
    large: {
      id: 'large',
      label: 'Large',
      filename: 'shader-large.frag.glsl',
      bytes: 1536 * 1024,
      stages: 96
    },
    massive: {
      id: 'massive',
      label: 'Massive',
      filename: 'shader-massive.frag.glsl',
      bytes: 3072 * 1024,
      stages: 160
    }
  };

  const DEFAULT_TEXTURE_META = {
    filename: 'specimen-texture.png',
    width: 1024,
    height: 1024,
    bytes: 2688 * 1024
  };

  const PRESET_SUGGESTED_HTTP_MS = {
    none: 40,
    '4g': 250,
    fast3g: 600,
    slow3g: 1500
  };

  const TIER_SUGGESTED_GPU_MS = {
    standard: 150,
    large: 250,
    massive: 450
  };

  const MAX_HISTORY_ROWS = 40;

  // Read ephemeral CSRF token rendered by local server.mjs (unused in static mode).
  const csrfMeta = document.querySelector('meta[name="local-csrf-token"]');
  const csrfToken = csrfMeta ? csrfMeta.getAttribute('content') || '' : '';

  const state = {
    serverMode: false,
    host: '',
    port: 0,
    throttle: {
      preset: 'none',
      bandwidthKbps: 0,
      latencyMs: 0
    },
    serverStats: null,
    manifest: {
      texture: { ...DEFAULT_TEXTURE_META },
      tiers: { ...DEFAULT_TIERS }
    },
    tier: 'large',
    variant: 1,
    httpThresholdMs: 250,
    gpuThresholdMs: 250,
    thresholdsCalibrated: false,
    calibrationSeq: 0,
    busy: false,
    webglSupported: false,
    rendererName: 'Unknown',
    runCounter: 0,
    history: [],
    lastCold: null,
    lastWarm: null,
    lastProbe: null,
    preview: {
      gl: null,
      program: null,
      texture: null,
      vao: null,
      uniforms: null,
      loadedKey: null,
      mode: 0, // 0 = shaded, 1 = raw texture
      animating: true,
      rafId: 0,
      startTime: 0,
      elapsedBeforePause: 0
    }
  };

  // DOM references
  const dom = {
    backLink: document.getElementById('back-link'),
    serverPill: document.getElementById('server-pill'),
    errorBanner: document.getElementById('error-banner'),
    errorTitle: document.getElementById('error-title'),
    errorMessage: document.getElementById('error-message'),
    previewCanvas: document.getElementById('preview-canvas'),
    canvasPlaceholder: document.getElementById('canvas-placeholder'),
    progressOverlay: document.getElementById('progress-overlay'),
    progressStage: document.getElementById('progress-stage'),
    progressDetail: document.getElementById('progress-detail'),
    progressFill: document.getElementById('progress-fill'),
    viewShaded: document.getElementById('view-shaded'),
    viewRaw: document.getElementById('view-raw'),
    toggleMotion: document.getElementById('toggle-motion'),
    metaVariant: document.getElementById('meta-variant'),
    metaShader: document.getElementById('meta-shader'),
    metaTexture: document.getElementById('meta-texture'),
    metaGpu: document.getElementById('meta-gpu'),
    throttleBadge: document.getElementById('throttle-badge'),
    btnWarm: document.getElementById('btn-warm'),
    btnProbe: document.getElementById('btn-probe'),
    btnCalibrate: document.getElementById('btn-calibrate'),
    btnNextVariant: document.getElementById('btn-next-variant'),
    btnReload: document.getElementById('btn-reload'),
    verdictCard: document.getElementById('verdict-card'),
    verdictBadge: document.getElementById('verdict-badge'),
    verdictHeadline: document.getElementById('verdict-headline'),
    verdictSummary: document.getElementById('verdict-summary'),
    tagShader: document.getElementById('tag-shader'),
    valShader: document.getElementById('val-shader'),
    subShader: document.getElementById('sub-shader'),
    tagTexture: document.getElementById('tag-texture'),
    valTexture: document.getElementById('val-texture'),
    subTexture: document.getElementById('sub-texture'),
    tagGpu: document.getElementById('tag-gpu'),
    valGpu: document.getElementById('val-gpu'),
    subGpu: document.getElementById('sub-gpu'),
    tagTotal: document.getElementById('tag-total'),
    valTotal: document.getElementById('val-total'),
    subTotal: document.getElementById('sub-total'),
    truthText: document.getElementById('truth-text'),
    chartContainer: document.getElementById('chart-container'),
    serverReqCount: document.getElementById('server-req-count'),
    throttleServerUi: document.getElementById('throttle-server-ui'),
    throttleStaticUi: document.getElementById('throttle-static-ui'),
    presetButtons: Array.from(document.querySelectorAll('.preset-btn')),
    throttleForm: document.getElementById('throttle-form'),
    inputKbps: document.getElementById('input-kbps'),
    inputLatency: document.getElementById('input-latency'),
    btnApplyThrottle: document.getElementById('btn-apply-throttle'),
    btnResetStats: document.getElementById('btn-reset-stats'),
    throttleEstimate: document.getElementById('throttle-estimate'),
    selectTier: document.getElementById('select-tier'),
    inputVariant: document.getElementById('input-variant'),
    btnBumpInline: document.getElementById('btn-bump-inline'),
    inputHttpThresh: document.getElementById('input-http-thresh'),
    inputGpuThresh: document.getElementById('input-gpu-thresh'),
    btnClearLog: document.getElementById('btn-clear-log'),
    historyBody: document.getElementById('history-body')
  };

  function clampInt(val, fallback, min, max) {
    const num = Number.parseInt(String(val), 10);
    if (!Number.isFinite(num)) return fallback;
    return Math.min(max, Math.max(min, Math.round(num)));
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
    if (bytes < 1024) return `${Math.round(bytes)} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function formatMs(ms) {
    if (!Number.isFinite(ms)) return '—';
    if (ms >= 1000) return `${(ms / 1000).toFixed(2)} s`;
    if (ms >= 100) return `${ms.toFixed(0)} ms`;
    return `${ms.toFixed(1)} ms`;
  }

  function currentTierMeta() {
    return state.manifest.tiers[state.tier] || DEFAULT_TIERS.large;
  }

  function buildAssetUrls(tierId, variantNum) {
    const tierMeta = state.manifest.tiers[tierId] || DEFAULT_TIERS.large;
    const texFile = state.manifest.texture.filename || 'specimen-texture.png';
    return {
      shaderUrl: `./assets/${encodeURIComponent(tierMeta.filename)}?v=${variantNum}`,
      textureUrl: `./assets/${encodeURIComponent(texFile)}?v=${variantNum}`
    };
  }

  function showError(title, message) {
    dom.errorTitle.textContent = title;
    dom.errorMessage.textContent = message;
    dom.errorBanner.classList.remove('hidden');
  }

  function hideError() {
    dom.errorBanner.classList.add('hidden');
  }

  function setProgress(visible, stageLabel = '', detail = '', pct = 0) {
    if (!visible) {
      dom.progressOverlay.classList.add('hidden');
      dom.progressFill.style.width = '0%';
      return;
    }
    dom.progressOverlay.classList.remove('hidden');
    dom.progressStage.textContent = stageLabel;
    dom.progressDetail.textContent = detail;
    const safePct = Math.min(100, Math.max(0, pct));
    dom.progressFill.style.width = `${safePct.toFixed(1)}%`;
  }

  function setBusy(busy) {
    state.busy = busy;
    const disableActions = busy || !state.webglSupported;
    dom.btnWarm.disabled = disableActions;
    dom.btnProbe.disabled = disableActions;
    dom.btnCalibrate.disabled = disableActions;
    dom.btnNextVariant.disabled = busy;
    dom.btnReload.disabled = busy;
    dom.selectTier.disabled = busy;
    dom.inputVariant.disabled = busy;
    dom.btnBumpInline.disabled = busy;
    dom.btnApplyThrottle.disabled = busy;
    dom.btnResetStats.disabled = busy;
    for (const btn of dom.presetButtons) {
      btn.disabled = busy;
    }
  }

  function syncUrlParams() {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('v', String(state.variant));
      url.searchParams.set('tier', state.tier);
      url.searchParams.set('httpMs', String(state.httpThresholdMs));
      url.searchParams.set('gpuMs', String(state.gpuThresholdMs));
      window.history.replaceState(null, '', url.pathname + url.search);
    } catch {
      // Ignore if history API is restricted (e.g. opaque origins).
    }
  }

  function loadInitialParams() {
    const params = new URLSearchParams(window.location.search);
    const rawTier = params.get('tier');
    if (rawTier && ALLOWED_TIERS.has(rawTier)) {
      state.tier = rawTier;
    }
    state.variant = clampInt(params.get('v'), 1, 1, 99999);
    const hasHttpParam = params.has('httpMs');
    const hasGpuParam = params.has('gpuMs');
    state.httpThresholdMs = clampInt(params.get('httpMs'), 250, 5, 30000);
    state.gpuThresholdMs = clampInt(
      params.get('gpuMs'),
      TIER_SUGGESTED_GPU_MS[state.tier] || 250,
      2,
      10000
    );
    if (hasHttpParam || hasGpuParam) {
      state.thresholdsCalibrated = true;
    }

    dom.selectTier.value = state.tier;
    dom.inputVariant.value = String(state.variant);
    dom.inputHttpThresh.value = String(state.httpThresholdMs);
    dom.inputGpuThresh.value = String(state.gpuThresholdMs);
  }

  function formatThrottleShort() {
    if (!state.serverMode) return 'Static / DevTools';
    const { bandwidthKbps, latencyMs } = state.throttle;
    if (bandwidthKbps === 0 && latencyMs === 0) return 'Off (LAN)';
    const bw = bandwidthKbps === 0 ? 'Unlim' : `${bandwidthKbps} KB/s`;
    return `${bw} + ${latencyMs} ms`;
  }

  function updateMetadataUi() {
    const tierMeta = currentTierMeta();
    const texMeta = state.manifest.texture;
    dom.metaVariant.textContent = `#${state.variant}`;
    dom.metaShader.textContent = `${formatBytes(tierMeta.bytes)} · ${tierMeta.stages} stages`;
    dom.metaTexture.textContent = `${formatBytes(texMeta.bytes)} · ${texMeta.width}×${texMeta.height}`;
    dom.metaGpu.textContent = state.rendererName;
    dom.metaGpu.setAttribute('title', state.rendererName);
    dom.subShader.textContent = `threshold ${state.httpThresholdMs} ms`;
    dom.subTexture.textContent = `threshold ${state.httpThresholdMs} ms`;
    dom.subGpu.textContent = `threshold ${state.gpuThresholdMs} ms`;
    updateThrottleEstimate();
  }

  function updateThrottleEstimate() {
    if (!state.serverMode) return;
    const tierMeta = currentTierMeta();
    const texMeta = state.manifest.texture;
    const { bandwidthKbps, latencyMs } = state.throttle;

    if (bandwidthKbps === 0 && latencyMs === 0) {
      dom.throttleEstimate.textContent =
        'Est. cold transfer: < 20 ms on localhost (enable a throttle preset to clearly separate network vs. HTTP cache).';
      return;
    }

    const bytesPerSec = bandwidthKbps > 0 ? bandwidthKbps * 1024 : Infinity;
    const shaderMs = latencyMs + (Number.isFinite(bytesPerSec) ? (tierMeta.bytes / bytesPerSec) * 1000 : 5);
    const texMs = latencyMs + (Number.isFinite(bytesPerSec) ? (texMeta.bytes / bytesPerSec) * 1000 : 5);
    dom.throttleEstimate.textContent =
      `Est. cold transfer: shader ~${formatMs(shaderMs)} · texture ~${formatMs(texMs)} · combined ~${formatMs(shaderMs + texMs)}`;
  }

  function updateServerUi() {
    if (state.serverMode) {
      dom.backLink.classList.add('hidden');
      dom.serverPill.textContent = `Local Server · ${state.host}:${state.port}`;
      dom.serverPill.className = 'mode-pill mode-pill-server';
      dom.throttleServerUi.classList.remove('hidden');
      dom.throttleStaticUi.classList.add('hidden');
      dom.throttleBadge.textContent = `Throttle: ${formatThrottleShort()}`;
      dom.inputKbps.value = String(state.throttle.bandwidthKbps);
      dom.inputLatency.value = String(state.throttle.latencyMs);
      for (const btn of dom.presetButtons) {
        const isActive = btn.dataset.preset === state.throttle.preset;
        btn.classList.toggle('active', isActive);
      }
      const totalHits = state.serverStats ? state.serverStats.totalAssetRequests : 0;
      const reval = state.serverStats ? state.serverStats.revalidations304 : 0;
      dom.serverReqCount.textContent =
        reval > 0 ? `Server hits: ${totalHits} (${reval} 304)` : `Server hits: ${totalHits}`;
      updateThrottleEstimate();
    } else {
      dom.backLink.classList.remove('hidden');
      dom.serverPill.textContent = 'Static Mode · Use DevTools';
      dom.serverPill.className = 'mode-pill mode-pill-static';
      dom.throttleServerUi.classList.add('hidden');
      dom.throttleStaticUi.classList.remove('hidden');
      dom.throttleBadge.textContent = 'Throttle: Browser DevTools';
      dom.serverReqCount.textContent = 'Server hits: n/a (static)';
    }
  }

  function detectWebGl2() {
    const probeCanvas = document.createElement('canvas');
    probeCanvas.width = 4;
    probeCanvas.height = 4;
    const gl = probeCanvas.getContext('webgl2', { powerPreference: 'high-performance' });
    if (!gl) {
      state.webglSupported = false;
      state.rendererName = 'WebGL2 unavailable';
      showError(
        'WebGL2 Required',
        'This browser or device does not expose a WebGL2 context. Shader compilation benchmarks are disabled.'
      );
      return;
    }
    state.webglSupported = true;
    let renderer = String(gl.getParameter(gl.RENDERER) || 'WebGL2');
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const unmasked = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
      if (typeof unmasked === 'string' && unmasked.trim()) {
        renderer = unmasked.trim();
      }
    }
    state.rendererName = renderer;
    const loseExt = gl.getExtension('WEBGL_lose_context');
    if (loseExt) loseExt.loseContext();
  }

  async function loadManifest() {
    try {
      const res = await fetch('./assets/manifest.json', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.texture && typeof data.texture.filename === 'string') {
        state.manifest.texture = {
          filename: data.texture.filename,
          width: clampInt(data.texture.width, 1024, 1, 8192),
          height: clampInt(data.texture.height, 1024, 1, 8192),
          bytes: clampInt(data.texture.bytes, DEFAULT_TEXTURE_META.bytes, 1, 100_000_000)
        };
      }
      if (data && Array.isArray(data.tiers)) {
        const nextTiers = { ...DEFAULT_TIERS };
        for (const item of data.tiers) {
          if (item && ALLOWED_TIERS.has(item.id) && typeof item.filename === 'string') {
            nextTiers[item.id] = {
              id: item.id,
              label: String(item.label || item.id),
              filename: item.filename,
              bytes: clampInt(item.bytes, DEFAULT_TIERS[item.id].bytes, 1, 100_000_000),
              stages: clampInt(item.stages, DEFAULT_TIERS[item.id].stages, 1, 2000)
            };
          }
        }
        state.manifest.tiers = nextTiers;
      }
    } catch {
      // Fallback to built-in default metadata.
    }
  }

  async function fetchServerStats() {
    try {
      const res = await fetch('./api/stats', { cache: 'no-store', credentials: 'same-origin' });
      if (!res.ok) return null;
      const contentType = String(res.headers.get('content-type') || '');
      if (!contentType.includes('application/json')) return null;
      const payload = await res.json();
      if (!payload || payload.serverMode !== true) return null;
      state.serverMode = true;
      state.host = String(payload.host || '127.0.0.1');
      state.port = clampInt(payload.port, 3477, 1, 65535);
      if (payload.throttle) {
        state.throttle = {
          preset: String(payload.throttle.preset || 'custom'),
          bandwidthKbps: clampInt(payload.throttle.bandwidthKbps, 0, 0, 100000),
          latencyMs: clampInt(payload.throttle.latencyMs, 0, 0, 5000)
        };
      }
      state.serverStats = payload.stats || null;
      return payload;
    } catch {
      return null;
    }
  }

  async function postServerApi(endpoint, bodyObj) {
    const res = await fetch(endpoint, {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': csrfToken
      },
      body: JSON.stringify(bodyObj)
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(payload.error || `Server rejected request (${res.status})`);
    }
    if (payload.throttle) {
      state.throttle = {
        preset: String(payload.throttle.preset || 'custom'),
        bandwidthKbps: clampInt(payload.throttle.bandwidthKbps, 0, 0, 100000),
        latencyMs: clampInt(payload.throttle.latencyMs, 0, 0, 5000)
      };
    }
    if (payload.stats) {
      state.serverStats = payload.stats;
    }
    updateServerUi();
    return payload;
  }

  function applyVariantSalt(sourceText, variantNum) {
    const safeVariant = clampInt(variantNum, 1, 1, 99999);
    if (safeVariant === 1) return sourceText;
    if (!sourceText.includes(VARIANT_SALT_MARKER)) return sourceText;
    return sourceText.replace(
      VARIANT_SALT_MARKER,
      `const float VARIANT_SALT = ${safeVariant}.0;`
    );
  }

  /**
   * Fetches an asset with normal HTTP caching (`cache: 'default'`) and reads
   * the entire body stream so transfer timing includes full payload delivery.
   */
  async function fetchAssetTimed(url, { expectedBytes, label, basePct, spanPct }) {
    const fullUrl = new URL(url, window.location.href).href;
    const beforeCount = performance.getEntriesByName(fullUrl, 'resource').length;

    const start = performance.now();
    const response = await fetch(url, {
      method: 'GET',
      cache: 'default',
      credentials: 'same-origin'
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch ${label} (HTTP ${response.status})`);
    }

    const contentLengthHeader = Number.parseInt(response.headers.get('content-length') || '', 10);
    const totalBytes = Number.isFinite(contentLengthHeader) && contentLengthHeader > 0
      ? contentLengthHeader
      : expectedBytes;

    let bytes;
    if (response.body && typeof response.body.getReader === 'function') {
      const reader = response.body.getReader();
      const chunks = [];
      let received = 0;
      let lastUiTick = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          received += value.byteLength;
          const now = performance.now();
          if (now - lastUiTick > 40) {
            lastUiTick = now;
            const frac = totalBytes > 0 ? Math.min(1, received / totalBytes) : 0;
            setProgress(
              true,
              `Fetching ${label}…`,
              `${formatBytes(received)} / ${formatBytes(totalBytes)}`,
              basePct + frac * spanPct
            );
          }
        }
      }

      bytes = new Uint8Array(received);
      let offset = 0;
      for (const chunk of chunks) {
        bytes.set(chunk, offset);
        offset += chunk.byteLength;
      }
    } else {
      const arrayBuf = await response.arrayBuffer();
      bytes = new Uint8Array(arrayBuf);
    }

    const elapsedMs = performance.now() - start;
    setProgress(
      true,
      `Fetched ${label}`,
      `${formatBytes(bytes.byteLength)} in ${formatMs(elapsedMs)}`,
      basePct + spanPct
    );

    // Yield one microtask tick so ResourceTiming entry is finalized.
    const entries = performance.getEntriesByName(fullUrl, 'resource');
    const newEntries = entries.slice(beforeCount);
    const timingEntry = newEntries.length > 0 ? newEntries[newEntries.length - 1] : null;

    let resourceCacheHit = null;
    let transferSize = null;
    let deliveryType = '';
    if (timingEntry) {
      transferSize = typeof timingEntry.transferSize === 'number' ? timingEntry.transferSize : null;
      deliveryType = typeof timingEntry.deliveryType === 'string' ? timingEntry.deliveryType : '';
      const bodySize = Math.max(timingEntry.decodedBodySize || 0, timingEntry.encodedBodySize || 0);
      if (deliveryType === 'cache' || (transferSize === 0 && bodySize > 0)) {
        resourceCacheHit = true;
      } else if (transferSize !== null && transferSize > 0) {
        resourceCacheHit = false;
      }
    }

    return {
      bytes,
      byteLength: bytes.byteLength,
      elapsedMs,
      transferSize,
      deliveryType,
      resourceCacheHit
    };
  }

  function compileWebGlProgram(gl, fragSource) {
    const vertShader = gl.createShader(gl.VERTEX_SHADER);
    const fragShader = gl.createShader(gl.FRAGMENT_SHADER);
    if (!vertShader || !fragShader) {
      throw new Error('Could not allocate WebGL2 shader handles.');
    }

    gl.shaderSource(vertShader, VERTEX_SHADER_SOURCE);
    gl.compileShader(vertShader);

    gl.shaderSource(fragShader, fragSource);
    gl.compileShader(fragShader);

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertShader);
      gl.deleteShader(fragShader);
      throw new Error('Could not allocate WebGL2 program handle.');
    }

    gl.attachShader(program, vertShader);
    gl.attachShader(program, fragShader);
    gl.linkProgram(program);

    // Reading LINK_STATUS forces completion even with KHR_parallel_shader_compile.
    const linked = gl.getProgramParameter(program, gl.LINK_STATUS);
    if (!linked) {
      const fragLog = gl.getShaderInfoLog(fragShader) || '';
      const vertLog = gl.getShaderInfoLog(vertShader) || '';
      const progLog = gl.getProgramInfoLog(program) || '';
      gl.deleteProgram(program);
      gl.deleteShader(vertShader);
      gl.deleteShader(fragShader);
      const detail = (fragLog || vertLog || progLog || 'Unknown GLSL link error').slice(0, 220);
      throw new Error(`WebGL2 shader compile/link failed: ${detail}`);
    }

    gl.deleteShader(vertShader);
    gl.deleteShader(fragShader);
    return program;
  }

  function uploadTexture(gl, bitmap) {
    const tex = gl.createTexture();
    if (!tex) throw new Error('Could not create WebGL2 texture.');
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
    gl.generateMipmap(gl.TEXTURE_2D);
    return tex;
  }

  /**
   * Compiles, links, binds the uploaded texture, draws a 16x16 fullscreen pass,
   * and calls readPixels() inside a brand-new offscreen WebGL2 context that is
   * immediately released afterwards via WEBGL_lose_context.
   */
  function runIsolatedGpuCompileAndFlush(fragSource, bitmap) {
    const offscreen = document.createElement('canvas');
    offscreen.width = 16;
    offscreen.height = 16;
    const gl = offscreen.getContext('webgl2', {
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: 'high-performance'
    });
    if (!gl) {
      throw new Error('Unable to acquire isolated offscreen WebGL2 context.');
    }

    let tex = null;
    let vao = null;
    let program = null;
    try {
      const uploadStart = performance.now();
      tex = uploadTexture(gl, bitmap);
      vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const textureUploadMs = performance.now() - uploadStart;

      // Measure shader compile + program link + first textured draw + sync flush.
      const compileStart = performance.now();
      program = compileWebGlProgram(gl, fragSource);
      gl.useProgram(program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(gl.getUniformLocation(program, 'u_tex'), 0);
      gl.uniform1f(gl.getUniformLocation(program, 'u_time'), 0.0);
      gl.uniform1i(gl.getUniformLocation(program, 'u_mode'), 0);
      gl.viewport(0, 0, 16, 16);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      const pixel = new Uint8Array(4);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      const gpuCompileMs = performance.now() - compileStart;

      const pixelHex = [pixel[0], pixel[1], pixel[2]]
        .map((n) => n.toString(16).padStart(2, '0'))
        .join('');

      return { gpuCompileMs, textureUploadMs, pixelHex };
    } finally {
      if (program) gl.deleteProgram(program);
      if (tex) gl.deleteTexture(tex);
      if (vao) gl.deleteVertexArray(vao);
      const loseExt = gl.getExtension('WEBGL_lose_context');
      if (loseExt) loseExt.loseContext();
    }
  }

  function stopPreviewLoop() {
    if (state.preview.rafId) {
      window.cancelAnimationFrame(state.preview.rafId);
      state.preview.rafId = 0;
    }
    if (state.preview.startTime > 0) {
      state.preview.elapsedBeforePause += (performance.now() - state.preview.startTime) / 1000;
      state.preview.startTime = 0;
    }
  }

  function drawPreviewFrame(elapsedSec) {
    const p = state.preview;
    if (!p.gl || !p.program || !p.texture) return;
    const gl = p.gl;
    gl.viewport(0, 0, dom.previewCanvas.width, dom.previewCanvas.height);
    gl.useProgram(p.program);
    gl.bindVertexArray(p.vao);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, p.texture);
    gl.uniform1i(p.uniforms.tex, 0);
    gl.uniform1f(p.uniforms.time, elapsedSec);
    gl.uniform1i(p.uniforms.mode, p.mode);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function startPreviewLoop() {
    const p = state.preview;
    if (!p.gl || !p.program || !p.animating) return;
    stopPreviewLoop();
    p.startTime = performance.now();

    const tick = (now) => {
      if (!p.animating || state.busy) {
        p.rafId = 0;
        return;
      }
      const sec = p.elapsedBeforePause + (now - p.startTime) / 1000;
      drawPreviewFrame(sec);
      p.rafId = window.requestAnimationFrame(tick);
    };
    p.rafId = window.requestAnimationFrame(tick);
  }

  /**
   * Loads the specimen into the visible preview canvas and optionally returns
   * timing metrics (used during Warm so we compile once instead of twice).
   */
  function updatePreviewCanvas(fragSource, bitmap, key) {
    stopPreviewLoop();
    const p = state.preview;
    if (!p.gl) {
      p.gl = dom.previewCanvas.getContext('webgl2', {
        antialias: false,
        depth: false,
        stencil: false,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance'
      });
    }
    const gl = p.gl;
    if (!gl) {
      throw new Error('Could not acquire preview WebGL2 context.');
    }

    if (p.program) {
      gl.deleteProgram(p.program);
      p.program = null;
    }
    if (p.texture) {
      gl.deleteTexture(p.texture);
      p.texture = null;
    }
    if (!p.vao) {
      p.vao = gl.createVertexArray();
    }

    const uploadStart = performance.now();
    p.texture = uploadTexture(gl, bitmap);
    const textureUploadMs = performance.now() - uploadStart;

    const compileStart = performance.now();
    p.program = compileWebGlProgram(gl, fragSource);
    p.uniforms = {
      tex: gl.getUniformLocation(p.program, 'u_tex'),
      time: gl.getUniformLocation(p.program, 'u_time'),
      mode: gl.getUniformLocation(p.program, 'u_mode')
    };
    p.loadedKey = key;
    p.elapsedBeforePause = 0;
    drawPreviewFrame(0.0);
    // Synchronous flush commits the compiled shader binary into the browser/OS GPU cache.
    const px = new Uint8Array(4);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const gpuCompileMs = performance.now() - compileStart;

    dom.canvasPlaceholder.classList.add('hidden');
    dom.viewShaded.disabled = false;
    dom.viewRaw.disabled = false;
    dom.toggleMotion.disabled = false;

    const pixelHex = [px[0], px[1], px[2]]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('');

    return { gpuCompileMs, textureUploadMs, pixelHex };
  }

  function evaluateVerdict(run) {
    const shaderHit = run.shaderFetchMs < state.httpThresholdMs;
    const textureHit = run.textureFetchMs < state.httpThresholdMs;
    const gpuHit = run.gpuCompileMs < state.gpuThresholdMs;
    const bothHttpHit = shaderHit && textureHit;
    const anyHttpHit = shaderHit || textureHit;

    let kind = 'miss';
    let badge = 'UNCACHED — MISS';
    let headline = 'Not detected in cache (slow load)';
    let summary =
      `Shader (${formatMs(run.shaderFetchMs)}), texture (${formatMs(run.textureFetchMs)}), and GPU compile (${formatMs(run.gpuCompileMs)}) all exceeded their hit thresholds.`;

    if (bothHttpHit && gpuHit) {
      kind = 'hit';
      badge = 'CACHED — FULL HIT';
      headline = 'Shader & texture detected in cache';
      summary =
        `All three stages beat threshold: shader ${formatMs(run.shaderFetchMs)}, texture ${formatMs(run.textureFetchMs)}, GPU compile ${formatMs(run.gpuCompileMs)}.`;
    } else if (bothHttpHit && !gpuHit) {
      kind = 'partial';
      badge = 'PARTIAL — HTTP HIT';
      headline = 'Fast from HTTP cache; GPU shader compiled cold';
      summary =
        `Files arrived fast (${formatMs(run.shaderFetchMs)} / ${formatMs(run.textureFetchMs)}), indicating an HTTP disk cache hit, while WebGL2 compilation took ${formatMs(run.gpuCompileMs)} (≥ ${state.gpuThresholdMs} ms).`;
    } else if (!anyHttpHit && gpuHit) {
      kind = 'partial';
      badge = 'PARTIAL — GPU HIT';
      headline = 'Slow network fetch; GPU shader binary hit cache';
      summary =
        `Network fetch was slow (${formatMs(run.shaderFetchMs)} / ${formatMs(run.textureFetchMs)}), but GPU compile+link finished in ${formatMs(run.gpuCompileMs)} (< ${state.gpuThresholdMs} ms).`;
    } else if (anyHttpHit) {
      kind = 'partial';
      badge = 'PARTIAL — MIXED';
      headline = 'Mixed timing signal across assets';
      summary =
        `Shader: ${shaderHit ? 'fast' : 'slow'} (${formatMs(run.shaderFetchMs)}), Texture: ${textureHit ? 'fast' : 'slow'} (${formatMs(run.textureFetchMs)}), GPU: ${gpuHit ? 'fast' : 'slow'} (${formatMs(run.gpuCompileMs)}).`;
    }

    if (
      kind === 'hit' &&
      state.serverMode &&
      state.throttle.bandwidthKbps === 0 &&
      state.throttle.latencyMs === 0
    ) {
      summary +=
        ' Note: server throttling is currently Off (LAN), so even uncached localhost fetches can appear fast.';
    }

    return { kind, badge, headline, summary, shaderHit, textureHit, gpuHit };
  }

  function setMiniTag(el, status) {
    el.className = 'mini-tag';
    if (status === 'hit') {
      el.classList.add('mini-hit');
      el.textContent = 'FAST';
    } else if (status === 'miss') {
      el.classList.add('mini-miss');
      el.textContent = 'SLOW';
    } else {
      el.classList.add('mini-idle');
      el.textContent = status;
    }
  }

  function formatGroundTruth(run) {
    const parts = [];
    if (run.shaderResourceHit === true && run.textureResourceHit === true) {
      parts.push('ResourceTiming: both 0 B transfer (HTTP cache)');
    } else if (run.shaderResourceHit === false && run.textureResourceHit === false) {
      parts.push(
        `ResourceTiming: ${formatBytes(run.shaderTransferSize || 0)} + ${formatBytes(run.textureTransferSize || 0)} over wire`
      );
    } else if (run.shaderResourceHit !== null || run.textureResourceHit !== null) {
      const s = run.shaderResourceHit ? 'cache' : formatBytes(run.shaderTransferSize || 0);
      const t = run.textureResourceHit ? 'cache' : formatBytes(run.textureTransferSize || 0);
      parts.push(`ResourceTiming: shader=${s}, tex=${t}`);
    } else {
      parts.push('ResourceTiming: unavailable');
    }

    if (typeof run.serverHitDelta === 'number') {
      if (run.serverHitDelta === 0) {
        parts.push('Server requests: +0 (served from browser cache)');
      } else {
        parts.push(`Server requests: +${run.serverHitDelta} hit(s)`);
      }
    }
    return parts.join(' · ');
  }

  function formatGroundTruthShort(run) {
    const rt =
      run.shaderResourceHit === true && run.textureResourceHit === true
        ? 'RT: cache'
        : run.shaderResourceHit === false && run.textureResourceHit === false
          ? 'RT: wire'
          : 'RT: mixed';
    if (typeof run.serverHitDelta === 'number') {
      return `${rt} · srv +${run.serverHitDelta}`;
    }
    return rt;
  }

  function renderVerdict(modeClass, badge, headline, summary, run, tagMode) {
    dom.verdictCard.className = `verdict-card ${modeClass}`;
    dom.verdictBadge.textContent = badge;
    dom.verdictHeadline.textContent = headline;
    dom.verdictSummary.textContent = summary;

    if (!run) {
      return;
    }

    dom.valShader.textContent = formatMs(run.shaderFetchMs);
    dom.valTexture.textContent = formatMs(run.textureFetchMs);
    dom.valGpu.textContent = formatMs(run.gpuCompileMs);
    dom.valTotal.textContent = formatMs(run.totalMs);
    dom.subShader.textContent = `threshold ${state.httpThresholdMs} ms`;
    dom.subTexture.textContent = `threshold ${state.httpThresholdMs} ms`;
    dom.subGpu.textContent = `threshold ${state.gpuThresholdMs} ms`;
    dom.subTotal.textContent = `decode/upload ${formatMs(run.textureDecodeUploadMs)}`;

    if (tagMode === 'probe' && run.verdict) {
      setMiniTag(dom.tagShader, run.verdict.shaderHit ? 'hit' : 'miss');
      setMiniTag(dom.tagTexture, run.verdict.textureHit ? 'hit' : 'miss');
      setMiniTag(dom.tagGpu, run.verdict.gpuHit ? 'hit' : 'miss');
      setMiniTag(
        dom.tagTotal,
        run.verdict.kind === 'hit' ? 'hit' : run.verdict.kind === 'miss' ? 'miss' : 'MIX'
      );
    } else if (tagMode === 'warm') {
      setMiniTag(dom.tagShader, 'WARM');
      setMiniTag(dom.tagTexture, 'WARM');
      setMiniTag(dom.tagGpu, 'SYNC');
      setMiniTag(dom.tagTotal, 'OK');
    } else {
      setMiniTag(dom.tagShader, 'COLD');
      setMiniTag(dom.tagTexture, 'COLD');
      setMiniTag(dom.tagGpu, 'COLD');
      setMiniTag(dom.tagTotal, 'BASE');
    }

    dom.truthText.textContent = `${formatGroundTruth(run)} · pixel #${run.pixelHex}`;
  }

  function renderComparisonChart() {
    dom.chartContainer.replaceChildren();
    if (!state.lastCold && !state.lastWarm && !state.lastProbe) {
      const empty = document.createElement('p');
      empty.className = 'chart-empty';
      empty.textContent = 'Run a calibration, cache warm, or probe to populate timing bars.';
      dom.chartContainer.appendChild(empty);
      return;
    }

    const metrics = [
      {
        title: 'Shader Fetch',
        sub: `HTTP · thresh ${state.httpThresholdMs} ms`,
        key: 'shaderFetchMs',
        threshold: state.httpThresholdMs
      },
      {
        title: 'Texture Fetch',
        sub: `HTTP · thresh ${state.httpThresholdMs} ms`,
        key: 'textureFetchMs',
        threshold: state.httpThresholdMs
      },
      {
        title: 'GPU Compile + Link',
        sub: `WebGL2 · thresh ${state.gpuThresholdMs} ms`,
        key: 'gpuCompileMs',
        threshold: state.gpuThresholdMs
      }
    ];

    for (const metric of metrics) {
      const values = [metric.threshold * 1.25, 10];
      if (state.lastCold) values.push(state.lastCold[metric.key]);
      if (state.lastWarm) values.push(state.lastWarm[metric.key]);
      if (state.lastProbe) values.push(state.lastProbe[metric.key]);
      const scaleMax = Math.max(...values);
      const threshPct = Math.min(99, Math.max(1, (metric.threshold / scaleMax) * 100));

      const group = document.createElement('div');
      group.className = 'chart-group';

      const labelWrap = document.createElement('div');
      labelWrap.className = 'chart-group-label';
      labelWrap.textContent = metric.title;
      const subSpan = document.createElement('span');
      subSpan.className = 'chart-group-sub';
      subSpan.textContent = metric.sub;
      labelWrap.appendChild(subSpan);
      group.appendChild(labelWrap);

      const barsWrap = document.createElement('div');
      barsWrap.className = 'chart-bars';

      const series = [
        { tag: 'Cold', run: state.lastCold, cls: 'chart-bar-cold' },
        { tag: 'Warm', run: state.lastWarm, cls: 'chart-bar-warm' },
        {
          tag: 'Probe',
          run: state.lastProbe,
          cls:
            state.lastProbe && state.lastProbe[metric.key] < metric.threshold
              ? 'chart-bar-probe-hit'
              : 'chart-bar-probe-miss'
        }
      ];

      for (const s of series) {
        if (!s.run) continue;
        const val = s.run[metric.key];
        const row = document.createElement('div');
        row.className = 'chart-row';

        const tag = document.createElement('span');
        tag.className = 'chart-series-tag';
        tag.textContent = s.tag;

        const track = document.createElement('div');
        track.className = 'chart-track';

        const bar = document.createElement('div');
        bar.className = `chart-bar ${s.cls}`;
        const pct = Math.min(100, Math.max(0.6, (val / scaleMax) * 100));
        bar.style.width = `${pct.toFixed(2)}%`;

        const threshLine = document.createElement('div');
        threshLine.className = 'chart-thresh-line';
        threshLine.style.left = `${threshPct.toFixed(2)}%`;
        threshLine.setAttribute('title', `Threshold: ${metric.threshold} ms`);

        track.appendChild(bar);
        track.appendChild(threshLine);

        const valEl = document.createElement('span');
        valEl.className = 'chart-val';
        valEl.textContent = formatMs(val);

        row.appendChild(tag);
        row.appendChild(track);
        row.appendChild(valEl);
        barsWrap.appendChild(row);
      }

      group.appendChild(barsWrap);
      dom.chartContainer.appendChild(group);
    }
  }

  function renderHistoryTable() {
    dom.historyBody.replaceChildren();
    if (state.history.length === 0) {
      const tr = document.createElement('tr');
      tr.className = 'empty-row';
      const td = document.createElement('td');
      td.colSpan = 11;
      td.textContent = 'No runs recorded yet.';
      tr.appendChild(td);
      dom.historyBody.appendChild(tr);
      return;
    }

    for (const row of state.history) {
      const tr = document.createElement('tr');

      const cells = [
        { text: String(row.seq), cls: 'mono' },
        { text: row.actionLabel, cls: '' },
        { text: `#${row.variant}`, cls: 'mono' },
        { text: row.tier, cls: 'mono' },
        { text: row.throttleLabel, cls: 'mono' },
        { text: formatMs(row.shaderFetchMs), cls: 'num' },
        { text: formatMs(row.textureFetchMs), cls: 'num' },
        { text: formatMs(row.gpuCompileMs), cls: 'num' },
        { text: formatMs(row.totalMs), cls: 'num' }
      ];

      for (const cell of cells) {
        const td = document.createElement('td');
        if (cell.cls) td.className = cell.cls;
        td.textContent = cell.text;
        tr.appendChild(td);
      }

      const verdictTd = document.createElement('td');
      const pill = document.createElement('span');
      pill.className = `pill-inline ${row.pillClass}`;
      pill.textContent = row.verdictShort;
      verdictTd.appendChild(pill);
      tr.appendChild(verdictTd);

      const truthTd = document.createElement('td');
      truthTd.className = 'mono';
      truthTd.textContent = formatGroundTruthShort(row);
      tr.appendChild(truthTd);

      dom.historyBody.appendChild(tr);
    }
  }

  function recordHistory(entry) {
    state.history.unshift(entry);
    if (state.history.length > MAX_HISTORY_ROWS) {
      state.history.length = MAX_HISTORY_ROWS;
    }
    renderHistoryTable();
    renderComparisonChart();
  }

  async function snapshotServerHitCount() {
    if (!state.serverMode) return null;
    const payload = await fetchServerStats();
    if (!payload || !payload.stats) return null;
    return payload.stats.totalAssetRequests;
  }

  /**
   * Core runner shared by Warm, Probe, and Calibrate actions.
   * Ensures zero in-memory caching of shader source strings or texture blobs.
   */
  async function executeLoadPipeline({ variantNum, tierId, isolatePreview, actionLabel }) {
    const tierMeta = state.manifest.tiers[tierId] || DEFAULT_TIERS.large;
    const texMeta = state.manifest.texture;
    const { shaderUrl, textureUrl } = buildAssetUrls(tierId, variantNum);
    const serverHitsBefore = await snapshotServerHitCount();

    const totalStart = performance.now();

    setProgress(true, `Fetching ${tierMeta.label} shader…`, `0 / ${formatBytes(tierMeta.bytes)}`, 2);
    const shaderRes = await fetchAssetTimed(shaderUrl, {
      expectedBytes: tierMeta.bytes,
      label: `shader (#${variantNum})`,
      basePct: 2,
      spanPct: 40
    });

    setProgress(true, 'Fetching specimen texture…', `0 / ${formatBytes(texMeta.bytes)}`, 44);
    const textureRes = await fetchAssetTimed(textureUrl, {
      expectedBytes: texMeta.bytes,
      label: `texture (#${variantNum})`,
      basePct: 44,
      spanPct: 40
    });

    setProgress(true, 'Decoding PNG texture…', `${texMeta.width}×${texMeta.height}`, 86);
    const decodeStart = performance.now();
    const decoder = new TextDecoder('utf-8');
    let fragSource = applyVariantSalt(decoder.decode(shaderRes.bytes), variantNum);
    let textureBlob = new Blob([textureRes.bytes], { type: 'image/png' });
    let bitmap = await createImageBitmap(textureBlob);
    const decodeMs = performance.now() - decodeStart;

    setProgress(true, 'Compiling WebGL2 shader & syncing GPU…', `${tierMeta.stages} stages`, 93);
    // Allow one animation frame paint so the progress card visibly reflects compilation.
    await new Promise((resolve) => window.requestAnimationFrame(() => resolve()));

    let gpuResult;
    const specimenKey = `${tierId}@v${variantNum}`;
    try {
      if (isolatePreview) {
        gpuResult = runIsolatedGpuCompileAndFlush(fragSource, bitmap);
      } else {
        gpuResult = updatePreviewCanvas(fragSource, bitmap, specimenKey);
      }
      const totalMs = performance.now() - totalStart;

      // For probes, optionally refresh the visible preview *after* timing stops.
      if (isolatePreview && actionLabel === 'Probe' && state.preview.loadedKey !== specimenKey) {
        try {
          updatePreviewCanvas(fragSource, bitmap, specimenKey);
        } catch {
          // Non-fatal: preview update does not affect the already-recorded probe metrics.
        }
      }

      const serverHitsAfter = await snapshotServerHitCount();
      const serverHitDelta =
        typeof serverHitsBefore === 'number' && typeof serverHitsAfter === 'number'
          ? serverHitsAfter - serverHitsBefore
          : null;
      if (state.serverMode) {
        updateServerUi();
      }

      return {
        variant: variantNum,
        tier: tierId,
        throttleLabel: formatThrottleShort(),
        shaderFetchMs: shaderRes.elapsedMs,
        textureFetchMs: textureRes.elapsedMs,
        gpuCompileMs: gpuResult.gpuCompileMs,
        textureDecodeUploadMs: decodeMs + gpuResult.textureUploadMs,
        totalMs,
        shaderTransferSize: shaderRes.transferSize,
        textureTransferSize: textureRes.transferSize,
        shaderResourceHit: shaderRes.resourceCacheHit,
        textureResourceHit: textureRes.resourceCacheHit,
        serverHitDelta,
        pixelHex: gpuResult.pixelHex
      };
    } finally {
      // Explicitly drop references to fetched payloads so probes cannot reuse JS memory.
      if (bitmap && typeof bitmap.close === 'function') {
        bitmap.close();
      }
      bitmap = null;
      textureBlob = null;
      fragSource = null;
      setProgress(false);
    }
  }

  async function handleWarm() {
    if (state.busy || !state.webglSupported) return;
    hideError();
    stopPreviewLoop();
    setBusy(true);
    renderVerdict(
      'verdict-busy',
      'CACHING…',
      `Priming Variant #${state.variant} (${currentTierMeta().label})`,
      'Fetching texture and large shader into the browser HTTP disk cache, compiling WebGL2 shader, and flushing to the OS GPU shader cache…',
      null,
      'warm'
    );

    try {
      const run = await executeLoadPipeline({
        variantNum: state.variant,
        tierId: state.tier,
        isolatePreview: false,
        actionLabel: 'Cache'
      });

      state.runCounter += 1;
      state.lastWarm = run;
      renderVerdict(
        'verdict-busy',
        'CACHE PRIMED',
        `Variant #${run.variant} stored in browser & OS cache`,
        'In-memory JS references were discarded. Click "Check If Cached" now — or click "Reload Page" first to verify persistence across a full reload.',
        run,
        'warm'
      );

      recordHistory({
        ...run,
        seq: state.runCounter,
        actionLabel: 'Cache',
        verdictShort: 'Primed',
        pillClass: 'pill-info'
      });
    } catch (err) {
      showError('Cache Warm Failed', err instanceof Error ? err.message : 'Unexpected error');
      renderVerdict(
        'verdict-miss',
        'ERROR',
        'Could not cache shader & texture',
        err instanceof Error ? err.message : 'Unexpected error occurred.',
        null,
        'warm'
      );
    } finally {
      setBusy(false);
      startPreviewLoop();
    }
  }

  async function handleProbe() {
    if (state.busy || !state.webglSupported) return;
    hideError();
    stopPreviewLoop();
    setBusy(true);
    renderVerdict(
      'verdict-busy',
      'PROBING…',
      `Probing Variant #${state.variant} (${currentTierMeta().label})`,
      'Running a clean-room fetch + brand-new offscreen WebGL2 compile/link/draw with zero JS cache reuse…',
      null,
      'probe'
    );

    try {
      const run = await executeLoadPipeline({
        variantNum: state.variant,
        tierId: state.tier,
        isolatePreview: true,
        actionLabel: 'Probe'
      });

      const verdict = evaluateVerdict(run);
      run.verdict = verdict;
      state.runCounter += 1;
      state.lastProbe = run;

      const modeClass =
        verdict.kind === 'hit'
          ? 'verdict-hit'
          : verdict.kind === 'partial'
            ? 'verdict-partial'
            : 'verdict-miss';
      const pillClass =
        verdict.kind === 'hit'
          ? 'pill-hit'
          : verdict.kind === 'partial'
            ? 'pill-partial'
            : 'pill-miss';

      renderVerdict(modeClass, verdict.badge, verdict.headline, verdict.summary, run, 'probe');

      recordHistory({
        ...run,
        seq: state.runCounter,
        actionLabel: 'Check',
        verdictShort: verdict.badge,
        pillClass
      });
    } catch (err) {
      showError('Cache Probe Failed', err instanceof Error ? err.message : 'Unexpected error');
      renderVerdict(
        'verdict-miss',
        'ERROR',
        'Probe interrupted',
        err instanceof Error ? err.message : 'Unexpected error occurred.',
        null,
        'probe'
      );
    } finally {
      setBusy(false);
      startPreviewLoop();
    }
  }

  async function handleCalibrate() {
    if (state.busy || !state.webglSupported) return;
    hideError();
    stopPreviewLoop();
    setBusy(true);

    // Use a disposable high variant ID so the user's active variant remains uncached.
    state.calibrationSeq += 1;
    const baseOffset = Math.floor(Date.now() % 8000);
    const disposableVariant = Math.min(99999, 90001 + baseOffset + state.calibrationSeq);

    renderVerdict(
      'verdict-busy',
      'CALIBRATING…',
      `Measuring cold baseline (disposable Variant #${disposableVariant})`,
      `Your active Variant #${state.variant} is left untouched so it remains uncached for probing.`,
      null,
      'cold'
    );

    try {
      const run = await executeLoadPipeline({
        variantNum: disposableVariant,
        tierId: state.tier,
        isolatePreview: true,
        actionLabel: 'Calibrate'
      });

      state.runCounter += 1;
      state.lastCold = run;

      const slowerHttpMin = Math.min(run.shaderFetchMs, run.textureFetchMs);
      const suggestedHttp = clampInt(Math.round(slowerHttpMin * 0.35), 250, 20, 15000);
      const suggestedGpu = clampInt(Math.round(run.gpuCompileMs * 0.45), 45, 8, 5000);

      state.httpThresholdMs = suggestedHttp;
      state.gpuThresholdMs = suggestedGpu;
      state.thresholdsCalibrated = true;
      dom.inputHttpThresh.value = String(suggestedHttp);
      dom.inputGpuThresh.value = String(suggestedGpu);
      syncUrlParams();
      updateMetadataUi();

      let summary =
        `Thresholds updated to HTTP < ${suggestedHttp} ms and GPU < ${suggestedGpu} ms based on disposable Variant #${disposableVariant}. Active Variant #${state.variant} was NOT touched.`;
      if (slowerHttpMin < 60) {
        summary +=
          ' Cold HTTP fetch was under 60 ms — consider enabling a slower throttle preset (e.g. Simulated 4G or Fast 3G) for a wider signal margin.';
      }

      renderVerdict(
        'verdict-idle',
        'CALIBRATED',
        'Cold baseline recorded & thresholds tuned',
        summary,
        run,
        'cold'
      );

      recordHistory({
        ...run,
        seq: state.runCounter,
        actionLabel: 'Baseline',
        verdictShort: `H<${suggestedHttp} G<${suggestedGpu}`,
        pillClass: 'pill-info'
      });
    } catch (err) {
      showError('Calibration Failed', err instanceof Error ? err.message : 'Unexpected error');
    } finally {
      setBusy(false);
      startPreviewLoop();
    }
  }

  function setVariant(nextVariant) {
    state.variant = clampInt(nextVariant, 1, 1, 99999);
    dom.inputVariant.value = String(state.variant);
    syncUrlParams();
    updateMetadataUi();
    renderVerdict(
      'verdict-idle',
      'NEW VARIANT',
      `Switched to Variant #${state.variant} (${currentTierMeta().label})`,
      'Both the asset URL (?v=…) and GLSL VARIANT_SALT changed, giving you a fresh uncached HTTP & GPU shader cache key.',
      null,
      'probe'
    );
  }

  function bindEvents() {
    dom.btnWarm.addEventListener('click', handleWarm);
    dom.btnProbe.addEventListener('click', handleProbe);
    dom.btnCalibrate.addEventListener('click', handleCalibrate);

    dom.btnNextVariant.addEventListener('click', () => {
      const next = state.variant >= 89999 ? 1 : state.variant + 1;
      setVariant(next);
    });

    dom.btnBumpInline.addEventListener('click', () => {
      const next = state.variant >= 89999 ? 1 : state.variant + 1;
      setVariant(next);
    });

    dom.btnReload.addEventListener('click', () => {
      syncUrlParams();
      window.location.reload();
    });

    dom.selectTier.addEventListener('change', () => {
      const chosen = dom.selectTier.value;
      if (!ALLOWED_TIERS.has(chosen)) return;
      state.tier = chosen;
      if (!state.thresholdsCalibrated && Object.hasOwn(TIER_SUGGESTED_GPU_MS, chosen)) {
        state.gpuThresholdMs = TIER_SUGGESTED_GPU_MS[chosen];
        dom.inputGpuThresh.value = String(state.gpuThresholdMs);
      }
      syncUrlParams();
      updateMetadataUi();
      renderComparisonChart();
    });

    dom.inputVariant.addEventListener('change', () => {
      setVariant(dom.inputVariant.value);
    });

    dom.inputHttpThresh.addEventListener('change', () => {
      state.httpThresholdMs = clampInt(dom.inputHttpThresh.value, 250, 5, 30000);
      dom.inputHttpThresh.value = String(state.httpThresholdMs);
      state.thresholdsCalibrated = true;
      syncUrlParams();
      updateMetadataUi();
      renderComparisonChart();
    });

    dom.inputGpuThresh.addEventListener('change', () => {
      state.gpuThresholdMs = clampInt(dom.inputGpuThresh.value, 45, 2, 10000);
      dom.inputGpuThresh.value = String(state.gpuThresholdMs);
      state.thresholdsCalibrated = true;
      syncUrlParams();
      updateMetadataUi();
      renderComparisonChart();
    });

    for (const btn of dom.presetButtons) {
      btn.addEventListener('click', async () => {
        if (!state.serverMode || state.busy) return;
        const preset = btn.dataset.preset;
        if (!preset) return;
        hideError();
        try {
          await postServerApi('./api/throttle', { preset });
          if (!state.thresholdsCalibrated && Object.hasOwn(PRESET_SUGGESTED_HTTP_MS, preset)) {
            state.httpThresholdMs = PRESET_SUGGESTED_HTTP_MS[preset];
            dom.inputHttpThresh.value = String(state.httpThresholdMs);
            syncUrlParams();
            updateMetadataUi();
            renderComparisonChart();
          }
        } catch (err) {
          showError('Throttle Update Failed', err instanceof Error ? err.message : 'Server error');
        }
      });
    }

    dom.throttleForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!state.serverMode || state.busy) return;
      hideError();
      const bandwidthKbps = clampInt(dom.inputKbps.value, 0, 0, 100000);
      const latencyMs = clampInt(dom.inputLatency.value, 0, 0, 5000);
      try {
        await postServerApi('./api/throttle', { bandwidthKbps, latencyMs });
      } catch (err) {
        showError('Throttle Update Failed', err instanceof Error ? err.message : 'Server error');
      }
    });

    dom.btnResetStats.addEventListener('click', async () => {
      if (!state.serverMode || state.busy) return;
      hideError();
      try {
        await postServerApi('./api/reset-stats', {});
      } catch (err) {
        showError('Reset Failed', err instanceof Error ? err.message : 'Server error');
      }
    });

    dom.btnClearLog.addEventListener('click', () => {
      state.history = [];
      state.lastCold = null;
      state.lastWarm = null;
      state.lastProbe = null;
      state.runCounter = 0;
      renderHistoryTable();
      renderComparisonChart();
    });

    dom.viewShaded.addEventListener('click', () => {
      state.preview.mode = 0;
      dom.viewShaded.classList.add('active');
      dom.viewRaw.classList.remove('active');
      if (!state.preview.animating) {
        drawPreviewFrame(state.preview.elapsedBeforePause);
      }
    });

    dom.viewRaw.addEventListener('click', () => {
      state.preview.mode = 1;
      dom.viewRaw.classList.add('active');
      dom.viewShaded.classList.remove('active');
      if (!state.preview.animating) {
        drawPreviewFrame(state.preview.elapsedBeforePause);
      }
    });

    dom.toggleMotion.addEventListener('click', () => {
      state.preview.animating = !state.preview.animating;
      dom.toggleMotion.textContent = state.preview.animating ? 'Pause' : 'Play';
      if (state.preview.animating) {
        startPreviewLoop();
      } else {
        stopPreviewLoop();
      }
    });
  }

  async function init() {
    if (typeof performance.setResourceTimingBufferSize === 'function') {
      performance.setResourceTimingBufferSize(500);
    }

    loadInitialParams();
    detectWebGl2();
    bindEvents();

    await Promise.all([loadManifest(), fetchServerStats()]);
    if (
      state.serverMode &&
      !state.thresholdsCalibrated &&
      Object.hasOwn(PRESET_SUGGESTED_HTTP_MS, state.throttle.preset)
    ) {
      state.httpThresholdMs = PRESET_SUGGESTED_HTTP_MS[state.throttle.preset];
      dom.inputHttpThresh.value = String(state.httpThresholdMs);
    }

    updateServerUi();
    updateMetadataUi();
    setBusy(false);
  }

  init();
})();
