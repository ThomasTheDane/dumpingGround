/**
 * Effect 2: Set Buttons on Fire — FlameWrap (content/effect-flame-buttons.js)
 * Reference: https://canvasui.dev/docs/components/flame-wrap (FlameWrapWebGPU)
 * Automatically discovers `<button>` elements in the DOM (including dynamically
 * inserted buttons via MutationObserver), captures each button into a WebGPU
 * texture via HTML-in-Canvas (`content="drawable"` / `drawElementImage` /
 * `drawElementImageToTexture` or live DOM mirror fallback), and renders a
 * fiery border with rising flame tongues, flying sparks, molten rim glow,
 * scorched edges, and heat-shimmer distortion while keeping every button and
 * surrounding element 100% interactive.
 */
(() => {
  const core = window.__HIC_CORE__;

  const FLAME_PALETTES = {
    fire: [1.0, 0.42, 0.09],
    plasma: [0.31, 0.54, 1.0],
    wildfire: [0.2, 0.92, 0.38],
    arcane: [0.76, 0.32, 1.0],
  };

  const FLAME_WRAP_SHADER_WGSL = /* wgsl */ `
struct Params {
  color: vec4f,
  quadRect: vec4f,
  canvasSize: vec2f,
  resolution: vec2f,
  rectCenter: vec2f,
  rectHalf: vec2f,
  time: f32,
  corner: f32,
  intensity: f32,
  height: f32,
  spread: f32,
  scale: f32,
  turbulence: f32,
  turbScale: f32,
  turbReach: f32,
  sparks: f32,
  sparkSize: f32,
  sparkDensity: f32,
  sparkSpeed: f32,
  rim: f32,
  melt: f32,
  distortion: f32,
  smoke: f32,
  ember: f32,
  scorch: f32,
  hasContent: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var uContent: texture_2d<f32>;
@group(0) @binding(2) var uSampler: sampler;

struct VSOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
}

@vertex fn vs_main(@builtin(vertex_index) vertexIndex: u32) -> VSOut {
  let corners = array<vec2f, 6>(
    vec2f(0.0, 0.0),
    vec2f(1.0, 0.0),
    vec2f(0.0, 1.0),
    vec2f(0.0, 1.0),
    vec2f(1.0, 0.0),
    vec2f(1.0, 1.0),
  );
  let c = corners[vertexIndex];
  let px = params.quadRect.x + c.x * params.quadRect.z;
  let py = params.quadRect.y + c.y * params.quadRect.w;
  let ndcX = (px / max(params.canvasSize.x, 1.0)) * 2.0 - 1.0;
  let ndcY = 1.0 - (py / max(params.canvasSize.y, 1.0)) * 2.0;
  var out: VSOut;
  out.pos = vec4f(ndcX, ndcY, 0.0, 1.0);
  out.uv = c;
  return out;
}

fn mod2(x: vec2f, y: f32) -> vec2f {
  return x - vec2f(y) * floor(x / vec2f(y));
}

fn mod3(x: vec3f, y: f32) -> vec3f {
  return x - vec3f(y) * floor(x / vec3f(y));
}

fn permute(x: vec3f) -> vec3f {
  return mod3(((x * 34.0) + vec3f(1.0)) * x, 289.0);
}

fn snoise(v: vec2f) -> f32 {
  let C = vec4f(
    0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439,
  );
  var i = floor(v + dot(v, C.yy));
  let x0 = v - i + dot(i, C.xx);
  let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);
  var x12 = vec4f(x0.x, x0.y, x0.x, x0.y) + C.xxzz;
  x12 = vec4f(x12.x - i1.x, x12.y - i1.y, x12.z, x12.w);
  i = mod2(i, 289.0);
  let p = permute(
    permute(i.y + vec3f(0.0, i1.y, 1.0)) + i.x + vec3f(0.0, i1.x, 1.0),
  );
  var m = max(
    vec3f(0.5) - vec3f(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)),
    vec3f(0.0),
  );
  m = m * m;
  m = m * m;
  let x = 2.0 * fract(p * C.www) - vec3f(1.0);
  let h = abs(x) - vec3f(0.5);
  let ox = floor(x + vec3f(0.5));
  let a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  let gyz = a0.yz * x12.xz + h.yz * x12.yw;
  let g = vec3f(a0.x * x0.x + h.x * x0.y, gyz.x, gyz.y);
  return 130.0 * dot(m, g);
}

fn fbm(pIn: vec2f) -> f32 {
  let m = mat2x2f(vec2f(0.8, -0.6), vec2f(0.6, 0.8));
  var p = pIn;
  var v = 0.5 * snoise(p);
  p = m * p * 2.03 + vec2f(11.3, 7.1);
  v += 0.27 * snoise(p);
  p = m * p * 1.97 + vec2f(3.7, 19.1);
  v += 0.15 * snoise(p);
  p = m * p * 2.01 + vec2f(8.3, 2.9);
  v += 0.08 * snoise(p);
  return v * 0.5 + 0.5;
}

fn fbm2(p: vec2f) -> f32 {
  let m = mat2x2f(vec2f(0.8, -0.6), vec2f(0.6, 0.8));
  var v = 0.62 * snoise(p);
  v += 0.31 * snoise(m * p * 2.13 + vec2f(5.2, 1.3));
  return v * 0.54 + 0.5;
}

fn turbulence(pIn: vec2f) -> vec2f {
  var p = pIn;
  var freq = 12.0 * clamp(params.scale, 0.05, 1.0) * clamp(params.turbScale, 0.2, 3.0);
  var rot = mat2x2f(vec2f(0.6, -0.8), vec2f(0.8, 0.6));
  let rotStep = mat2x2f(vec2f(0.6, -0.8), vec2f(0.8, 0.6));
  for (var i = 0; i < 7; i++) {
    let phase = freq * (p * rot).y + 6.0 * params.time + f32(i);
    p += params.turbulence * rot[0] * sin(phase) / freq;
    rot = rot * rotStep;
    freq *= 1.2;
  }
  return p;
}

fn hash3(p: vec2f) -> vec3f {
  let q = vec3f(
    dot(p, vec2f(127.1, 311.7)),
    dot(p, vec2f(269.5, 183.3)),
    dot(p, vec2f(419.2, 371.9)),
  );
  return fract(sin(q) * 43758.5453);
}

fn sdRoundRect(p: vec2f, b: vec2f, r: f32) -> f32 {
  let q = abs(p) - b + vec2f(r);
  return length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - r;
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let frag = vec2f(uv.x, 1.0 - uv.y) * params.resolution;
  let rel = frag - params.rectCenter;
  let unit = max(params.height, 24.0);
  let corner = min(params.corner, min(params.rectHalf.x, params.rectHalf.y));
  let spreadPx = max(params.spread, 8.0);
  let t = params.time;
  let detail = clamp(params.scale, 0.05, 1.0);

  let d0 = sdRoundRect(rel, params.rectHalf, corner);
  let px = rel.x / unit;
  let py = rel.y / unit;

  let yA = max(rel.y - params.rectHalf.y, 0.0) / unit;
  let sway = snoise(vec2f(px * 1.1, t * 0.5)) * 0.55
    + snoise(vec2f(px * 2.4, t * 0.9 + 41.0)) * 0.25;
  let sx = px + yA * sway;
  let env = fbm2(vec2f(sx * 1.6 * detail + 3.7, t * 0.55 - yA * 0.4));
  let env2 = fbm2(vec2f(sx * 3.6 * detail, t * 0.85 + 17.0 - yA * 0.6));
  let tongue = clamp(
    0.75 * smoothstep(0.3, 0.9, env) + 0.5 * smoothstep(0.4, 0.95, env2),
    0.0,
    1.0,
  );

  let meltPx = max(params.melt, 1.0);
  let biteTop = (3.0 + meltPx * 1.4) * (0.35 + 0.65 * tongue)
    + 2.0 * snoise(vec2f(px * 5.0 * detail, t * 1.1 + 5.0));
  let yF = params.rectHalf.y - biteTop;
  let frontTop = rel.y - yF;

  let perim = fbm2(rel * (1.9 / unit) * detail + vec2f(0.0, t * 0.4) + vec2f(31.0));
  let biteSB = 3.0 + meltPx * (0.25 + 0.75 * perim);
  let frontSB = d0 + biteSB;

  let wTop = smoothstep(-0.62 * unit, -0.1 * unit, rel.y - params.rectHalf.y)
    * smoothstep(10.0, -30.0, abs(rel.x) - (params.rectHalf.x - corner));
  let front = mix(frontSB, frontTop, wTop);

  let reach = mix(
    spreadPx * 0.9,
    unit * (0.2 + 0.45 * tongue),
    wTop,
  );
  let q = front / reach;

  var np = vec2f(px * 2.3, py * 1.25 - t * 1.85) * detail;
  np = turbulence(np);
  let n = fbm(np);

  let win = smoothstep(-0.08, 0.02, q);
  let root = exp(-abs(q) * 5.0);
  let ridge = 1.0 - abs(2.0 * n - 1.0);
  let flameH = mix(1.0, 0.5 + 0.6 * tongue, wTop);
  var g = max(q, 0.0) / flameH;
  let shred = fbm2(np * 1.9 + vec2f(63.0));
  g *= 1.0 + 0.7 * (shred - 0.5) * smoothstep(0.2, 0.8, g);
  var dens = n * 0.95 + ridge * 0.45 - 0.18
    + (1.0 - min(g, 1.0)) * 0.3
    - g * (0.9 + 0.25 * n);
  dens = clamp(dens * 2.4, 0.0, 1.0) * win;
  dens *= mix(1.0 - smoothstep(0.32, 1.05, q), 1.0 - smoothstep(0.9, 1.2, g), wTop);
  let body = dens * dens * (3.0 - 2.0 * dens);
  let emis = clamp(params.intensity, 0.0, 2.0);
  var e = body * (0.55 + 0.75 * root) * (0.45 + 0.55 * n)
    + win * root * (0.1 + 0.4 * n);
  e *= mix(0.45, 1.0, wTop) * max(emis, 0.001);

  let hot = mix(params.color.rgb, vec3f(1.0), 0.35);
  let deep = mix(params.color.rgb, params.color.rgb * params.color.rgb, 0.5) * 0.9;
  let ramp = 1.0 - exp(-e * 2.4);
  var fireCol = mix(deep, params.color.rgb, smoothstep(0.0, 0.55, ramp));
  let core = ramp * (0.45 + 0.55 * exp(-g * 2.2)) * (0.5 + 0.5 * n);
  fireCol = mix(fireCol, hot, smoothstep(0.7, 1.05, core));
  fireCol *= 0.8 + 0.4 * ramp;
  var fireA = clamp(1.0 - exp(-e * 3.4), 0.0, 1.0);

  var halo = exp(-max(front, 0.0) / (spreadPx * 1.2)) * smoothstep(0.0, 3.0, front)
    * (0.5 + 0.5 * n) * 0.3 * clamp(params.rim, 0.0, 2.0) * mix(1.0, 0.45, wTop);
  var glow = params.color.rgb * halo * clamp(params.intensity, 0.0, 2.0);

  if (params.sparks > 0.001) {
    let sSpeed = max(params.sparkSpeed, 0.05);
    let sCells = 5.0 * clamp(params.sparkDensity, 0.3, 2.5);
    let sSize = clamp(params.sparkSize, 0.2, 3.0);
    let gate = smoothstep(-0.05, 0.1, q) * (1.0 - smoothstep(1.3, 2.2, q)) * wTop;
    var spark = 0.0;
    for (var li = 0; li < 2; li++) {
      let L = f32(li);
      let speed = 1.5 * sSpeed * (0.75 + 0.5 * L);
      var ps = vec2f(px, py - t * speed);
      ps.x += 0.08 * snoise(vec2f(py * 0.9 + L * 5.0, t * 0.5));
      let cells = sCells * (1.0 + 0.6 * L);
      let cl = floor(ps * cells) + vec2f(L * 19.0);
      let fr = fract(ps * cells);
      let rnd = hash3(cl);
      let rnd2 = hash3(cl + vec2f(7.3));
      let on = step(rnd2.x, 0.42);
      let life = fract(rnd.z + t * sSpeed * (0.3 + 0.5 * rnd2.x));
      var ppos = vec2f(0.5) + 0.56 * (rnd.xy - vec2f(0.5));
      ppos.x += 0.14 * sin(t * (0.7 + rnd.z * 2.8) + rnd.y * 6.2832)
        + 0.1 * snoise(vec2f(t * 0.6 + rnd.x * 9.0, cl.y * 0.7))
        + (life - 0.5) * 0.5 * (rnd2.y - 0.5);
      ppos.y += (life - 0.5) * 0.3 * rnd2.y;
      var tw = smoothstep(0.02, 0.2, life) * smoothstep(1.0, 0.55, life);
      tw *= 0.75 + 0.25 * sin(t * (6.0 + rnd2.z * 9.0) + rnd.x * 6.2832);
      var pd = (fr - ppos) / cells * unit;
      pd.y *= 0.55 + 0.3 * rnd2.z;
      let dp = length(pd);
      let r = (0.004 + 0.014 * rnd.y * rnd.y) * unit * sSize
        * mix(1.15, 0.55, life);
      let bmask = smoothstep(0.5, 0.32, max(abs(fr.x - 0.5), abs(fr.y - 0.5)));
      let sbody = exp(-dp * dp / (r * r));
      let sbloom = exp(-dp * dp / (r * r * 6.0)) * 0.3;
      spark += (sbody + sbloom) * tw * tw * on * bmask * (1.0 - 0.35 * L);
    }
    spark *= gate * params.sparks;
    fireCol += mix(params.color.rgb, vec3f(1.0), 0.55) * spark * 1.6;
    fireA = clamp(fireA + spark * 0.85, 0.0, 1.0);
  }

  let edgePx = min(frag, params.resolution - frag);
  let fadeW = max(20.0, spreadPx * 0.75);
  let fade = smoothstep(0.0, fadeW, edgePx.x) * smoothstep(0.0, fadeW, edgePx.y);
  fireA *= fade;
  glow *= fade;
  halo *= fade;

  let wisp = smoothstep(0.45, 0.9, fbm2(np * 0.55 + vec2f(0.0, 17.0)));
  let smoke = smoothstep(1.55, 1.05, g) * smoothstep(0.85, 1.15, g)
    * (1.0 - body) * wTop
    * wisp * 0.055 * clamp(params.smoke, 0.0, 2.0) * fade;
  let smokeCol = mix(vec3f(0.5), params.color.rgb, 0.5);

  if (params.hasContent < 0.5) {
    let sA = clamp(smoke, 0.0, 1.0);
    let a = clamp(fireA + sA * (1.0 - fireA), 0.0, 1.0);
    return vec4f(
      fireCol * fireA + glow + smokeCol * sA * (1.0 - fireA),
      clamp(a + halo * 0.6, 0.0, 1.0),
    );
  }

  let cUv = (rel + params.rectHalf) / (2.0 * params.rectHalf);
  let inRect = step(abs(cUv.x - 0.5), 0.5) * step(abs(cUv.y - 0.5), 0.5);

  let heatBand = exp(-abs(front) / max(params.turbReach, 4.0));
  let wob = vec2f(
    snoise(np * 1.7 + vec2f(9.0)),
    snoise(np * 1.7 + vec2f(27.0)),
  );
  let disp = wob * min(params.distortion, 32.0) * heatBand;
  let cUvD = clamp(cUv + disp / (2.0 * params.rectHalf), vec2f(0.002), vec2f(0.998));
  var content = textureSampleLevel(uContent, uSampler, vec2f(cUvD.x, 1.0 - cUvD.y), 0.0);

  let burn = clamp(params.intensity, 0.0, 1.0);
  let depth = max(-front, 0.0);
  let charPatch = 0.5 + 0.5 * fbm2(rel * (2.6 / unit) * detail + vec2f(57.0));
  let charW = mix(4.0, 6.0 + meltPx * 1.6, wTop) * charPatch;
  let charT = 1.0 - smoothstep(charW, charW * 2.4, depth);
  content = vec4f(
    mix(
      content.rgb,
      content.rgb * vec3f(0.22, 0.19, 0.17),
      clamp(charT * 0.85 * burn * clamp(params.scorch, 0.0, 2.0), 0.0, 1.0),
    ),
    content.a,
  );

  let emberW = mix(2.5, 5.5, wTop);
  let emberN = 0.3 + 0.7 * fbm2(np * 2.2 + vec2f(73.0));
  let emberK = clamp(params.ember, 0.0, 2.0);
  let ember = exp(-depth / emberW) * emberN * emberK;
  let whiteHot = exp(-depth / (emberW * 0.4)) * emberN * emberN * emberK;
  content = vec4f(
    mix(content.rgb, params.color.rgb * 1.2, clamp(ember, 0.0, 1.0) * burn),
    content.a,
  );
  content = vec4f(
    mix(
      content.rgb,
      mix(params.color.rgb, vec3f(1.0), 0.3) * 1.2,
      clamp(whiteHot, 0.0, 1.0) * burn,
    ),
    content.a,
  );

  let dn = fbm2(rel * (3.2 / unit) * detail + vec2f(0.0, t * 0.5) + vec2f(91.0));
  let dw = mix(2.0, 5.0, wTop);
  let dissolve = smoothstep(-dw, dw, front + (dn - 0.5) * dw * 2.5);
  let cA = content.a * (1.0 - dissolve) * inRect;
  let smk = smoke * (1.0 - cA);
  let baseA = min(cA + smk, 1.0);
  let base = content.rgb * cA + smokeCol * smk;
  let col = fireCol * fireA + base * (1.0 - fireA) + glow;
  let alpha = clamp(fireA + baseA * (1.0 - fireA) + halo * 0.5, 0.0, 1.0);
  return vec4f(col, alpha);
}
`;

  const DEFAULTS = {
    preset: 'fire',
    color: FLAME_PALETTES.fire,
    intensity: 0.95,
    height: 68,
    spread: 11,
    speed: 0.34,
    scale: 0.78,
    turbulence: 0.52,
    turbulenceScale: 0.65,
    turbulenceReach: 18,
    sparks: 1.75,
    sparkSize: 0.45,
    sparkDensity: 1.2,
    sparkSpeed: 1.15,
    rim: 2.3,
    melt: 3.2,
    distortion: 6.5,
    smoke: 1.1,
    ember: 2.0,
    scorch: 0.55,
  };

  function createFlameButtonsEffect(outputCanvas, getAllowNativeWrap, options = {}) {
    if (!core.supportsWebGPU()) return null;

    const config = {
      ...DEFAULTS,
      ...options,
      color: FLAME_PALETTES[options.preset] || options.color || DEFAULTS.color,
    };

    let gpu = null;
    let screen = null;
    let pipeline = null;
    let bindGroupLayout = null;
    let linearSampler = null;
    let dprNow = 1;
    let time = 0;
    let raf = 0;
    let lastTime = performance.now();
    let destroyed = false;
    let running = false;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    // Map<HTMLButtonElement, ButtonFlameEntry>
    const buttonEntries = new Map();

    function syncCanvasSize() {
      dprNow = core.getCanvasPixelRatio(outputCanvas);
      const width = Math.max(1, Math.round(outputCanvas.clientWidth * dprNow));
      const height = Math.max(1, Math.round(outputCanvas.clientHeight * dprNow));
      if (screen) {
        const [w, h] = screen.size;
        if (w !== width || h !== height) {
          screen.resize([width, height]);
        }
      } else {
        outputCanvas.width = width;
        outputCanvas.height = height;
      }
      for (const entry of buttonEntries.values()) {
        entry.textureDirty = true;
      }
    }

    function createButtonEntry(button) {
      const sourceCanvas = document.createElement('canvas');
      sourceCanvas.setAttribute('data-hic-ignore', 'true');
      const sourceCtx = sourceCanvas.getContext('2d');

      let wrappedInNativeHic = false;
      const canWrapNatively =
        core.supportsHtmlInCanvas() &&
        typeof getAllowNativeWrap === 'function' &&
        getAllowNativeWrap() &&
        button.parentNode &&
        !button.closest('[data-hic-btn-source]');

      if (canWrapNatively) {
        try {
          const style = window.getComputedStyle(button);
          sourceCanvas.setAttribute('data-hic-btn-source', 'true');
          core.prepareHtmlInCanvas(sourceCanvas, button);
          sourceCanvas.style.display =
            style.display === 'block' || style.display === 'flex'
              ? style.display
              : 'inline-block';
          sourceCanvas.style.verticalAlign = style.verticalAlign;
          sourceCanvas.style.margin = style.margin;
          const rect = button.getBoundingClientRect();
          sourceCanvas.style.width = `${Math.max(1, rect.width)}px`;
          sourceCanvas.style.height = `${Math.max(1, rect.height)}px`;

          const parent = button.parentNode;
          const nextSibling = button.nextSibling;
          core.moveNodePreservingState(parent, sourceCanvas, nextSibling);
          core.moveNodePreservingState(sourceCanvas, button, null);
          button.style.margin = '0';
          wrappedInNativeHic = true;
        } catch (_) {
          wrappedInNativeHic = false;
        }
      }

      const entry = {
        button,
        sourceCanvas,
        sourceCtx,
        wrappedInNativeHic,
        visible: true,
        hovered: false,
        flareBoost: 0,
        textureDirty: true,
        lastCaptureTime: 0,
        cornerRadius: 8,
        uniformBuffer: null,
        uniformData: new Float32Array(36),
        contentTexture: null,
        textureSize: [0, 0],
        bindGroup: null,
        timeOffset: Math.random() * 25.0,
        cleanupVisibility: null,
        resizeObserver: null,
      };

      if (wrappedInNativeHic) {
        sourceCanvas.onpaint = () => {
          try {
            sourceCtx.reset();
            core.drawHtmlInCanvas(sourceCanvas, sourceCtx, button);
            entry.textureDirty = true;
            start();
          } catch (_) {
            // If native drawElementImage fails, unwrap cleanly and use mirror fallback
            unwrapButtonEntry(entry);
            entry.textureDirty = true;
            start();
          }
        };
      }

      const onEnter = () => {
        entry.hovered = true;
        entry.textureDirty = true;
        start();
      };
      const onLeave = () => {
        entry.hovered = false;
        entry.textureDirty = true;
        start();
      };
      const onDown = () => {
        entry.flareBoost = 1.0;
        entry.textureDirty = true;
        start();
      };

      button.addEventListener('pointerenter', onEnter, { passive: true });
      button.addEventListener('pointerleave', onLeave, { passive: true });
      button.addEventListener('pointerdown', onDown, { passive: true });
      button.addEventListener('focus', onEnter, { passive: true });
      button.addEventListener('blur', onLeave, { passive: true });

      entry.removeListeners = () => {
        button.removeEventListener('pointerenter', onEnter);
        button.removeEventListener('pointerleave', onLeave);
        button.removeEventListener('pointerdown', onDown);
        button.removeEventListener('focus', onEnter);
        button.removeEventListener('blur', onLeave);
      };

      entry.cleanupVisibility = core.observeElementVisibility(
        wrappedInNativeHic ? sourceCanvas : button,
        (isVisible) => {
          entry.visible = isVisible;
          if (isVisible) {
            entry.textureDirty = true;
            start();
          }
        }
      );

      entry.resizeObserver = new ResizeObserver(() => {
        entry.textureDirty = true;
        start();
      });
      entry.resizeObserver.observe(button);

      if (gpu) {
        initEntryGpuResources(entry);
      }

      return entry;
    }

    function unwrapButtonEntry(entry) {
      if (!entry.wrappedInNativeHic) return;
      entry.wrappedInNativeHic = false;
      entry.sourceCanvas.onpaint = null;
      try {
        entry.button.removeAttribute('drawable');
        entry.button.style.margin = '';
        if (entry.sourceCanvas.parentNode) {
          core.moveNodePreservingState(
            entry.sourceCanvas.parentNode,
            entry.button,
            entry.sourceCanvas
          );
          entry.sourceCanvas.remove();
        }
      } catch (_) {}
    }

    function destroyButtonEntry(entry) {
      entry.removeListeners?.();
      entry.cleanupVisibility?.();
      entry.resizeObserver?.disconnect();
      unwrapButtonEntry(entry);
      try {
        entry.contentTexture?.destroy();
        entry.uniformBuffer?.destroy();
      } catch (_) {}
    }

    function initEntryGpuResources(entry) {
      if (!gpu || entry.uniformBuffer) return;
      entry.uniformBuffer = gpu.device.createBuffer({
        label: 'hic.flame.btn.uniform',
        size: 144,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
      });
      ensureEntryTexture(entry, 64, 32);
    }

    function ensureEntryTexture(entry, w, h) {
      const width = Math.max(1, Math.round(w));
      const height = Math.max(1, Math.round(h));
      if (
        !entry.contentTexture ||
        entry.textureSize[0] !== width ||
        entry.textureSize[1] !== height
      ) {
        try {
          entry.contentTexture?.destroy();
        } catch (_) {}
        entry.contentTexture = gpu.device.createTexture({
          label: 'hic.flame.btn.tex',
          size: [width, height],
          format: 'rgba8unorm',
          usage:
            GPUTextureUsage.TEXTURE_BINDING |
            GPUTextureUsage.COPY_DST |
            GPUTextureUsage.RENDER_ATTACHMENT,
        });
        entry.textureSize = [width, height];
        entry.bindGroup = gpu.device.createBindGroup({
          label: 'hic.flame.btn.bg',
          layout: bindGroupLayout,
          entries: [
            { binding: 0, resource: { buffer: entry.uniformBuffer } },
            { binding: 1, resource: entry.contentTexture.createView() },
            { binding: 2, resource: linearSampler },
          ],
        });
      }
      return entry.contentTexture;
    }

    function updateEntryTexture(entry, rect, now) {
      if (!gpu) return;
      if (!entry.textureDirty && now - entry.lastCaptureTime < 450) return;

      const style = window.getComputedStyle(entry.button);
      entry.cornerRadius = Math.min(
        parseFloat(style.borderTopLeftRadius) || 8,
        rect.width / 2,
        rect.height / 2
      );

      if (entry.wrappedInNativeHic) {
        const sw = Math.max(1, Math.round(rect.width * dprNow));
        const sh = Math.max(1, Math.round(rect.height * dprNow));
        if (entry.sourceCanvas.width !== sw || entry.sourceCanvas.height !== sh) {
          entry.sourceCanvas.width = sw;
          entry.sourceCanvas.height = sh;
        }
        if (typeof gpu.device.queue.drawElementImageToTexture === 'function') {
          const elSize = core.getElementImageSize(entry.sourceCanvas, entry.button);
          if (elSize) {
            const tex = ensureEntryTexture(entry, elSize.width, elSize.height);
            try {
              gpu.device.queue.drawElementImageToTexture(
                { source: entry.button },
                { texture: tex, size: elSize }
              );
              entry.textureDirty = false;
              entry.lastCaptureTime = now;
              return;
            } catch (_) {}
          }
        }
        try {
          entry.sourceCtx.reset();
          core.drawHtmlInCanvas(entry.sourceCanvas, entry.sourceCtx, entry.button);
          const tex = ensureEntryTexture(
            entry,
            entry.sourceCanvas.width,
            entry.sourceCanvas.height
          );
          gpu.device.queue.copyExternalImageToTexture(
            { source: entry.sourceCanvas },
            { texture: tex },
            [entry.sourceCanvas.width, entry.sourceCanvas.height]
          );
          entry.textureDirty = false;
          entry.lastCaptureTime = now;
          return;
        } catch (_) {
          unwrapButtonEntry(entry);
        }
      }

      // Mirror fallback into entry.sourceCanvas
      core.mirrorElementToCanvas2D(entry.sourceCtx, entry.button, dprNow);
      if (entry.sourceCanvas.width > 0 && entry.sourceCanvas.height > 0) {
        const tex = ensureEntryTexture(
          entry,
          entry.sourceCanvas.width,
          entry.sourceCanvas.height
        );
        try {
          gpu.device.queue.copyExternalImageToTexture(
            { source: entry.sourceCanvas },
            { texture: tex },
            [entry.sourceCanvas.width, entry.sourceCanvas.height]
          );
          entry.textureDirty = false;
          entry.lastCaptureTime = now;
        } catch (_) {}
      }
    }

    let scanScheduled = false;
    function scheduleScanButtons() {
      if (scanScheduled || destroyed) return;
      scanScheduled = true;
      requestAnimationFrame(() => {
        scanScheduled = false;
        if (destroyed) return;
        scanButtonsNow();
      });
    }

    function scanButtonsNow() {
      if (!document.body) return;
      const found = Array.from(document.querySelectorAll('button')).filter(
        (btn) => {
          if (btn.hasAttribute('data-hic-ignore')) return false;
          if (!config.allowCrossOrigin && core.inspectCrossOriginContent(btn).detected) {
            return false;
          }
          return true;
        }
      );
      const foundSet = new Set(found);

      // Remove detached or cross-origin blocked buttons
      for (const [btn, entry] of buttonEntries.entries()) {
        if (!foundSet.has(btn) || !document.body.contains(btn)) {
          destroyButtonEntry(entry);
          buttonEntries.delete(btn);
        }
      }

      // Add newly discovered buttons in batches
      for (const btn of found) {
        if (!buttonEntries.has(btn)) {
          const entry = createButtonEntry(btn);
          buttonEntries.set(btn, entry);
        }
      }
      start();
    }

    function render(now, delta) {
      if (!gpu || !pipeline || !screen) return;
      const [canvasW, canvasH] = screen.size;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dpr = dprNow;

      const activeDraws = [];

      for (const entry of buttonEntries.values()) {
        if (!entry.visible) continue;
        const targetEl = entry.wrappedInNativeHic ? entry.sourceCanvas : entry.button;
        const rect = targetEl.getBoundingClientRect();
        if (
          rect.width < 8 ||
          rect.height < 8 ||
          rect.bottom < -120 ||
          rect.top > vh + 80 ||
          rect.right < -60 ||
          rect.left > vw + 60
        ) {
          continue;
        }
        const style = window.getComputedStyle(entry.button);
        if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) < 0.05) {
          continue;
        }

        if (!entry.uniformBuffer) {
          initEntryGpuResources(entry);
        }
        updateEntryTexture(entry, rect, now);
        if (!entry.bindGroup) continue;

        if (entry.flareBoost > 0) {
          entry.flareBoost = Math.max(0, entry.flareBoost - delta * 2.2);
        }

        const boost = (entry.hovered ? 0.28 : 0) + entry.flareBoost * 0.65;
        const flameReachCss = Math.max(
          28,
          Math.min(config.height, rect.height * 1.85) * (1 + boost * 0.35)
        );
        const spreadCss = Math.max(8, config.spread);
        const padSideCss = spreadCss + 22;
        const padBottomCss = spreadCss + 18;
        const padTopCss = flameReachCss + 20;

        const quadLeftCss = rect.left - padSideCss;
        const quadTopCss = rect.top - padTopCss;
        const quadWidthCss = rect.width + padSideCss * 2;
        const quadHeightCss = rect.height + padTopCss + padBottomCss;

        const qx = quadLeftCss * dpr;
        const qy = quadTopCss * dpr;
        const qw = quadWidthCss * dpr;
        const qh = quadHeightCss * dpr;

        const cx = (padSideCss + rect.width / 2) * dpr;
        const cy = (padBottomCss + rect.height / 2) * dpr;
        const hx = Math.max(1, (rect.width / 2) * dpr);
        const hy = Math.max(1, (rect.height / 2) * dpr);

        const u = entry.uniformData;
        // color: vec4f (0..3)
        u[0] = config.color[0];
        u[1] = config.color[1];
        u[2] = config.color[2];
        u[3] = 0;
        // quadRect: vec4f (4..7)
        u[4] = qx;
        u[5] = qy;
        u[6] = qw;
        u[7] = qh;
        // canvasSize: vec2f (8..9)
        u[8] = canvasW;
        u[9] = canvasH;
        // resolution: vec2f (10..11)
        u[10] = qw;
        u[11] = qh;
        // rectCenter: vec2f (12..13)
        u[12] = cx;
        u[13] = cy;
        // rectHalf: vec2f (14..15)
        u[14] = hx;
        u[15] = hy;
        // scalars (16..35)
        u[16] = time + entry.timeOffset;
        u[17] = Math.max(0, entry.cornerRadius) * dpr;
        u[18] = Math.max(0, config.intensity + boost * 0.45);
        u[19] = flameReachCss * dpr;
        u[20] = spreadCss * dpr;
        u[21] = Math.max(config.scale, 0.05);
        u[22] = Math.max(config.turbulence, 0);
        u[23] = Math.max(config.turbulenceScale, 0.2);
        u[24] = Math.max(config.turbulenceReach, 4) * dpr;
        u[25] = Math.max(config.sparks + boost * 0.8, 0);
        u[26] = Math.max(config.sparkSize, 0.2);
        u[27] = Math.max(config.sparkDensity, 0.3);
        u[28] = Math.max(config.sparkSpeed, 0.05);
        u[29] = Math.max(config.rim + boost * 0.5, 0);
        u[30] = Math.max(config.melt, 0) * dpr;
        u[31] = Math.max(config.distortion, 0) * dpr;
        u[32] = Math.max(config.smoke, 0);
        u[33] = Math.max(config.ember, 0);
        u[34] = Math.max(config.scorch, 0);
        u[35] = 1.0; // hasContent

        gpu.device.queue.writeBuffer(entry.uniformBuffer, 0, u);
        activeDraws.push(entry);
      }

      const encoder = gpu.device.createCommandEncoder({ label: 'hic.flame.render' });
      const pass = encoder.beginRenderPass({
        colorAttachments: [
          {
            view: screen.getCurrentView(),
            clearValue: { r: 0, g: 0, b: 0, a: 0 },
            loadOp: 'clear',
            storeOp: 'store',
          },
        ],
      });

      if (activeDraws.length > 0) {
        pass.setPipeline(pipeline);
        for (const entry of activeDraws) {
          pass.setBindGroup(0, entry.bindGroup);
          pass.draw(6);
        }
      }

      pass.end();
      gpu.device.queue.submit([encoder.finish()]);
    }

    function frame(now) {
      if (destroyed) return;
      if (document.hidden || !gpu) {
        running = false;
        return;
      }
      const delta = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;
      if (!reducedMotion) {
        time += delta * config.speed;
      }
      render(now, delta);
      if (reducedMotion) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (destroyed || running || document.hidden) return;
      running = true;
      lastTime = performance.now();
      raf = requestAnimationFrame(frame);
    }

    syncCanvasSize();
    scanButtonsNow();

    const mutationObserver = new MutationObserver(() => {
      scheduleScanButtons();
    });
    if (document.body) {
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }

    core
      .acquireGpu()
      .then((deviceWrapper) => {
        if (destroyed) return;
        gpu = deviceWrapper;
        screen = gpu.createSurface(outputCanvas, 'premultiplied');
        linearSampler = gpu.createSampler({
          minFilter: 'linear',
          magFilter: 'linear',
        });
        bindGroupLayout = gpu.device.createBindGroupLayout({
          label: 'hic.flame.layout',
          entries: [
            {
              binding: 0,
              visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
              buffer: { type: 'uniform' },
            },
            {
              binding: 1,
              visibility: GPUShaderStage.FRAGMENT,
              texture: { sampleType: 'float', viewDimension: '2d' },
            },
            {
              binding: 2,
              visibility: GPUShaderStage.FRAGMENT,
              sampler: { type: 'filtering' },
            },
          ],
        });
        const shaderModule = gpu.device.createShaderModule({
          label: 'hic.flame.shader',
          code: FLAME_WRAP_SHADER_WGSL,
        });
        pipeline = gpu.device.createRenderPipeline({
          label: 'hic.flame.pipeline',
          layout: gpu.device.createPipelineLayout({
            bindGroupLayouts: [bindGroupLayout],
          }),
          vertex: { module: shaderModule, entryPoint: 'vs_main' },
          fragment: {
            module: shaderModule,
            entryPoint: 'fs_main',
            targets: [
              {
                format: gpu.format,
                blend: {
                  color: {
                    srcFactor: 'one',
                    dstFactor: 'one-minus-src-alpha',
                    operation: 'add',
                  },
                  alpha: {
                    srcFactor: 'one',
                    dstFactor: 'one-minus-src-alpha',
                    operation: 'add',
                  },
                },
              },
            ],
          },
          primitive: { topology: 'triangle-list' },
        });

        for (const entry of buttonEntries.values()) {
          initEntryGpuResources(entry);
        }
        syncCanvasSize();
        start();
      })
      .catch((err) => {
        console.warn('[HIC FlameButtons] WebGPU unavailable:', err);
      });

    function onVisibilityChange() {
      if (!document.hidden) start();
    }

    function onMotionChange() {
      reducedMotion = motionQuery.matches;
      start();
    }

    document.addEventListener('visibilitychange', onVisibilityChange);
    motionQuery.addEventListener('change', onMotionChange);

    const resizeObserver = core.createCanvasResizeObserver(() => {
      syncCanvasSize();
      start();
    });
    resizeObserver.observe(outputCanvas);

    return {
      setOptions(next) {
        const prevAllow = Boolean(config.allowCrossOrigin);
        if (next.preset && FLAME_PALETTES[next.preset]) {
          config.preset = next.preset;
          config.color = FLAME_PALETTES[next.preset];
        }
        Object.assign(config, next);
        if (next.preset && FLAME_PALETTES[next.preset]) {
          config.color = FLAME_PALETTES[next.preset];
        }
        if (Boolean(config.allowCrossOrigin) !== prevAllow) {
          scheduleScanButtons();
        }
        start();
      },
      rescan() {
        scheduleScanButtons();
      },
      resize() {
        syncCanvasSize();
        start();
      },
      destroy() {
        if (destroyed) return;
        destroyed = true;
        cancelAnimationFrame(raf);
        mutationObserver.disconnect();
        resizeObserver.disconnect();
        document.removeEventListener('visibilitychange', onVisibilityChange);
        motionQuery.removeEventListener('change', onMotionChange);
        for (const entry of buttonEntries.values()) {
          destroyButtonEntry(entry);
        }
        buttonEntries.clear();
        try {
          screen?.dispose();
        } catch (_) {}
      },
    };
  }

  window.__HIC_FLAME_BUTTONS__ = { createFlameButtonsEffect, FLAME_PALETTES };
})();
