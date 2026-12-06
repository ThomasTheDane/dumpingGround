/**
 * Effect 3: Frost Effect (content/effect-frost.js)
 * Reference: https://canvasui.dev/docs/components/frost (FrostWebGPU)
 * Covers the live page in a frozen pane of ice with multi-pass Gaussian blur,
 * crystalline normal-map refraction, and frost grain. Moving the cursor melts
 * a hole through the frost which gradually freezes back over, while keeping
 * the underlying HTML 100% interactive.
 */
(() => {
  const core = window.__HIC_CORE__;

  const HEIGHT_RES = 512;
  const NOISE_RES = 1024;

  const FRAG_NOISE_WGSL = /* wgsl */ `
${core.FULLSCREEN_VERTEX_WGSL}

fn mod2(x: vec2f, y: f32) -> vec2f {
  return x - vec2f(y) * floor(x / vec2f(y));
}

fn mod1(x: f32, y: f32) -> f32 {
  return x - y * floor(x / y);
}

fn prnd(n0: vec2f, period: f32) -> f32 {
  let n = mod2(n0, period);
  let dt = dot(n, vec2f(0.129898, 0.78233));
  return fract(sin(mod1(dt, 3.14159265)) * 437.585453);
}

fn pnoise(p: vec2f, period: f32) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  let a = prnd(i, period);
  let b = prnd(i + vec2f(1.0, 0.0), period);
  let c = prnd(i + vec2f(0.0, 1.0), period);
  let d = prnd(i + vec2f(1.0, 1.0), period);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

fn pfbm(p0: vec2f, period0: f32, octaves: i32) -> f32 {
  var p = p0;
  var period = period0;
  var v = 0.0;
  var a = 0.5;
  for (var i = 0; i < 4; i++) {
    if (i >= octaves) { break; }
    v += a * pnoise(p, period);
    p = p * 2.0 + vec2f(17.0, 31.0);
    period *= 2.0;
    a *= 0.5;
  }
  return v;
}

fn pwarp(p: vec2f, period: f32, g: f32) -> f32 {
  var val = 0.0;
  for (var i = 0; i < 2; i++) {
    val = pfbm(
      p + g * vec2f(cos(6.28318 * val), sin(6.28318 * val)), period, 4);
  }
  return val;
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let pattern = pwarp(uv * 20.0, 20.0, 4.0);
  let mottle = pfbm(uv * 26.0, 26.0, 3);
  let sparkle =
    smoothstep(0.8, 0.95, pnoise(uv * 200.0, 200.0)) *
    (0.35 + 0.65 * pnoise(uv * 50.0, 50.0));
  let meltEdge = pfbm(uv * 9.0, 9.0, 3);
  return vec4f(pattern, mottle, sparkle, meltEdge);
}
`;

  const FRAG_HEIGHT_WGSL = /* wgsl */ `
${core.FULLSCREEN_VERTEX_WGSL}

fn mod2(x: vec2f, y: f32) -> vec2f {
  return x - vec2f(y) * floor(x / vec2f(y));
}

fn mod1(x: f32, y: f32) -> f32 {
  return x - y * floor(x / y);
}

fn prnd(n0: vec2f, period: f32) -> f32 {
  let n = mod2(n0, period);
  let dt = dot(n, vec2f(0.129898, 0.78233));
  return fract(sin(mod1(dt, 3.14159265)) * 437.585453);
}

fn pnoise(p: vec2f, period: f32) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  let a = prnd(i, period);
  let b = prnd(i + vec2f(1.0, 0.0), period);
  let c = prnd(i + vec2f(0.0, 1.0), period);
  let d = prnd(i + vec2f(1.0, 1.0), period);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

fn pfbm(p0: vec2f, period0: f32, octaves: i32) -> f32 {
  var p = p0;
  var period = period0;
  var v = 0.0;
  var a = 0.5;
  for (var i = 0; i < 5; i++) {
    if (i >= octaves) { break; }
    v += a * pnoise(p, period);
    p *= 2.0;
    period *= 2.0;
    a *= 0.5;
  }
  return v;
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  var broad = pfbm(uv * 6.0, 6.0, 4);
  broad = broad * broad * 1.4;
  let fine = pfbm(uv * 28.0, 28.0, 3);
  return vec4f(broad, fine, 0.0, 1.0);
}
`;

  const FRAG_BLUR_WGSL = /* wgsl */ `
${core.FULLSCREEN_VERTEX_WGSL}

struct Params {
  texelSize: vec2f,
  stepDir: vec2f,
  flipY: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var uScene: texture_2d<f32>;
@group(0) @binding(2) var uSampler: sampler;

const KERNEL_SIZE: i32 = 10;
const WEIGHT_CENTER: f32 = 0.084613;
const WEIGHTS = array<f32, 9>(0.082937, 0.078108, 0.070675, 0.061442, 0.051320, 0.041186, 0.031756, 0.023526, 0.016745);

fn srcUv(uv: vec2f) -> vec2f {
  return select(uv, vec2f(uv.x, 1.0 - uv.y), params.flipY > 0.5);
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  var sum = textureSampleLevel(uScene, uSampler, srcUv(uv), 0.0) * WEIGHT_CENTER;
  for (var i = 1; i < KERNEL_SIZE; i++) {
    let delta = f32(i) * params.texelSize * params.stepDir;
    sum += textureSampleLevel(uScene, uSampler, srcUv(clamp(uv + delta, vec2f(0.0), vec2f(1.0))), 0.0) * WEIGHTS[i - 1];
    sum += textureSampleLevel(uScene, uSampler, srcUv(clamp(uv - delta, vec2f(0.0), vec2f(1.0))), 0.0) * WEIGHTS[i - 1];
  }
  return sum;
}
`;

  const FRAG_POINTER_WGSL = /* wgsl */ `
${core.FULLSCREEN_VERTEX_WGSL}

struct Params {
  point: vec2f,
  prevPoint: vec2f,
  backShift: vec2f,
  scroll: vec2f,
  aspect: f32,
  textureScale: f32,
  decay: f32,
  meltNoise: f32,
  meltStrength: f32,
  radius: f32,
  edgeFade: f32,
  touching: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var uBack: texture_2d<f32>;
@group(0) @binding(2) var uNoise: texture_2d<f32>;
@group(0) @binding(3) var uClampSampler: sampler;
@group(0) @binding(4) var uRepeatSampler: sampler;

fn sdSegment(p: vec2f, a: vec2f, b: vec2f) -> f32 {
  let pa = p - a;
  let ba = b - a;
  let h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  return length(pa - ba * h);
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let backUv = uv + params.backShift;
  let back = textureSampleLevel(uBack, uClampSampler, backUv, 0.0);
  let inside =
    step(0.0, backUv.x) * step(backUv.x, 1.0) *
    step(0.0, backUv.y) * step(backUv.y, 1.0);
  var melt = clamp(back.r * inside - params.decay, 0.0, 1.0);

  let nUv = (uv + params.scroll) * vec2f(params.aspect, 1.0)
    / max(params.textureScale, 0.05);
  let n = textureSampleLevel(uNoise, uRepeatSampler, nUv, 0.0).a - 0.5;

  let p = uv * vec2f(params.aspect, 1.0);
  let a = params.prevPoint * vec2f(params.aspect, 1.0);
  let b = params.point * vec2f(params.aspect, 1.0);
  let d = sdSegment(p, a, b) + n * params.meltNoise;

  var m =
    (1.0 - smoothstep(params.radius * 0.35, params.radius, d)) * params.meltStrength;
  let dSide = min(uv, 1.0 - uv);
  let side = smoothstep(0.0, max(params.edgeFade, 1e-4), min(dSide.x, dSide.y));
  m *= mix(1.0, side, step(1e-3, params.edgeFade));
  m *= params.touching;

  melt = clamp(melt + m, 0.0, 1.0);
  return vec4f(vec3f(melt), 1.0);
}
`;

  const FRAG_FROST_WGSL = /* wgsl */ `
${core.FULLSCREEN_VERTEX_WGSL}

struct Params {
  scroll: vec2f,
  tintThin: vec3f,
  aspect: f32,
  tintThick: vec3f,
  textureScale: f32,
  meltEdges: f32,
  intro: f32,
  highlight: f32,
  strength: f32,
  frost: f32,
  contrast: f32,
  crispness: f32,
  haze: f32,
  tintStrength: f32,
  highlightStrength: f32,
  saturation: f32,
  brightness: f32,
  shimmer: f32,
  time: f32,
  opacity: f32,
  hasContent: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var uContent: texture_2d<f32>;
@group(0) @binding(2) var uBlur: texture_2d<f32>;
@group(0) @binding(3) var uNoise: texture_2d<f32>;
@group(0) @binding(4) var uPointer: texture_2d<f32>;
@group(0) @binding(5) var uClampSampler: sampler;
@group(0) @binding(6) var uRepeatSampler: sampler;

fn contrastFn(x: f32, strength: f32) -> f32 {
  return clamp((x - 0.5) * strength + 0.5, 0.0, 1.0);
}

fn rand2(uv0: vec2f) -> f32 {
  let uv = floor(uv0 * 5000.0) / 5000.0;
  let a = dot(uv, vec2f(92.0, 80.0));
  let b = dot(uv, vec2f(41.0, 62.0));
  return fract(sin(a) + cos(b) * 51.0);
}

fn hsv2rgb(c: vec3f) -> vec3f {
  let K = vec4f(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  let p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, vec3f(0.0), vec3f(1.0)), c.y);
}

fn rgb2hsv(c: vec3f) -> vec3f {
  let K = vec4f(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  let p = mix(vec4f(c.bg, K.wz), vec4f(c.gb, K.xy), step(c.b, c.g));
  let q = mix(vec4f(p.xyw, c.r), vec4f(c.r, p.yzx), step(p.x, c.r));
  let d = q.x - min(q.w, q.y);
  let e = 1.0e-10;
  return vec3f(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let nUv = (uv + params.scroll) * vec2f(params.aspect, 1.0)
    / max(params.textureScale, 0.05);
  let noise = textureSampleLevel(uNoise, uRepeatSampler, nUv, 0.0);
  let warpN = noise.r;

  let meltRaw = textureSampleLevel(uPointer, uClampSampler, uv, 0.0).r;

  let edgeDist = min(uv, 1.0 - uv);
  let edgeBoost =
    (1.0 - smoothstep(0.0, 0.4, min(edgeDist.x, edgeDist.y)))
    * (1.0 - params.meltEdges * smoothstep(0.0, 0.5, meltRaw));
  var strength = params.strength * (0.62 + 0.65 * edgeBoost);

  let ed = min(edgeDist.x, edgeDist.y)
    + (0.5 - warpN) * 0.34 + (0.5 - noise.g) * 0.16;
  let local = clamp((params.intro * 3.0 - ed * 2.0 - 0.3) / 1.1, 0.0, 1.0);
  strength *= local;

  let body = contrastFn(warpN * strength + params.frost * local, params.contrast);

  let gUv = uv + params.scroll;
  let h = rand2(gUv + warpN * 0.05);
  let grain = h * warpN;
  var glint = smoothstep(0.85, 1.0, h);
  glint *= mix(
    1.0,
    0.5 + 0.5 * sin(params.time * 2.4 + h * 6.28),
    clamp(params.shimmer, 0.0, 1.0)
  );
  let micro = mix(grain, glint, params.highlight);

  let m = clamp(meltRaw * (1.1 + (noise.a - 0.5) * 0.9), 0.0, 1.0);

  let d = body - m * (0.9 + 0.35 * body);
  let frozen = smoothstep(0.0, 0.22, d);
  var wet = (1.0 - frozen) * (1.0 - smoothstep(0.0, 0.55, -d));
  wet *= smoothstep(0.01, 0.1, m);

  let cover = smoothstep(0.03, 0.35, body);
  let ice = clamp(
    contrastFn(micro * cover * frozen + body, params.crispness), 0.0, 1.0);
  let frostMask = ice * frozen;

  let wobble = vec2f(noise.a - 0.5, noise.g - 0.5) * wet * 0.018;

  let icy = mix(params.tintThin, params.tintThick, body);
  var base: vec4f;
  var blur: vec4f;
  if (params.hasContent > 0.5) {
    let cUv = clamp(uv + wobble, vec2f(0.0), vec2f(1.0));
    base = textureSampleLevel(uContent, uClampSampler, cUv, 0.0);
    blur = textureSampleLevel(uBlur, uClampSampler, cUv, 0.0);
  } else {
    base = vec4f(icy, 1.0);
    blur = base;
  }
  let blurMix = clamp(
    frostMask + params.haze * max(frozen, wet * 0.5), 0.0, 1.0);
  var color = mix(base, blur, blurMix);

  var hsv = rgb2hsv(color.rgb);
  hsv = vec3f(hsv.x, clamp(hsv.y * params.saturation, 0.0, 1.0), clamp(hsv.z * params.brightness, 0.0, 1.0));
  let adjusted = hsv2rgb(hsv);
  color = vec4f(mix(color.rgb, adjusted, frostMask), color.a);

  let frostTint = mix(params.tintThin, params.tintThick, body);
  var frostColor = mix(color.rgb, frostTint, params.tintStrength);
  frostColor = mix(
    frostColor,
    vec3f(1.0),
    glint * params.highlightStrength * step(0.001, params.highlight));

  color = vec4f(mix(color.rgb, frostColor, frostMask), color.a);
  color = vec4f(color.rgb + wet * glint * 0.25, color.a);

  let op = clamp(params.opacity, 0.0, 1.0);
  color = vec4f(mix(base.rgb, color.rgb, op), color.a);
  let finalMask = clamp(frostMask + wet * 0.35, 0.0, 1.0) * op;
  return vec4f(clamp(color.rgb, vec3f(0.0), vec3f(1.0)), finalMask);
}
`;

  const FRAG_OUTPUT_WGSL = /* wgsl */ `
${core.FULLSCREEN_VERTEX_WGSL}

struct Params {
  resolution: vec2f,
  scrollPx: vec2f,
  ior: f32,
  refraction: f32,
  detail: f32,
  textureScale: f32,
  fresnel: f32,
  hasContent: f32,
  fallbackAlpha: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var uFrost: texture_2d<f32>;
@group(0) @binding(2) var uHeights: texture_2d<f32>;
@group(0) @binding(3) var uClampSampler: sampler;
@group(0) @binding(4) var uRepeatSampler: sampler;

const TEXEL: f32 = 1.0 / 512.0;

fn heightNormal(channel: f32, mapUv: vec2f, bump: f32) -> vec3f {
  let hx = vec2f(TEXEL, 0.0);
  let hy = vec2f(0.0, TEXEL);
  let c = textureSampleLevel(uHeights, uRepeatSampler, mapUv, 0.0).rg;
  let x = textureSampleLevel(uHeights, uRepeatSampler, mapUv + hx, 0.0).rg;
  let y = textureSampleLevel(uHeights, uRepeatSampler, mapUv + hy, 0.0).rg;
  let dx = select(x.g - c.g, x.r - c.r, channel < 0.5);
  let dy = select(y.g - c.g, y.r - c.r, channel < 0.5);
  return normalize(vec3f(-dx * bump, -dy * bump, 1.0));
}

@fragment fn fs_main(@location(0) uv: vec2f, @builtin(position) pos: vec4f) -> @location(0) vec4f {
  let baseUv = uv;
  let frostMask = textureSampleLevel(uFrost, uClampSampler, baseUv, 0.0).a;

  let V = vec3f(0.0, 0.0, 1.0);

  let mainScale = max(params.textureScale, 0.05) * 900.0;
  let subScale = max(params.textureScale, 0.05) * 260.0;
  let mapCoord = vec2f(pos.x, params.resolution.y - pos.y) + params.scrollPx;
  let mainUv = mapCoord / mainScale;
  let subUv = mapCoord / subScale;

  let nMain = heightNormal(0.0, mainUv, 14.0);
  let nSub = heightNormal(1.0, subUv, 8.0);

  let heightW = smoothstep(0.1, 0.95, textureSampleLevel(uHeights, uRepeatSampler, mainUv, 0.0).r);

  let R1 = refract(-V, nMain, 1.0 / params.ior);
  let R2 = refract(-V, nSub, 1.0 / params.ior);
  let offset = (R1.xy * 0.3 + R2.xy * params.detail * heightW * 0.5)
    * params.refraction * 0.2;

  let refractedUv = clamp(baseUv + offset, vec2f(0.0), vec2f(1.0));

  let baseColor = textureSampleLevel(uFrost, uClampSampler, uv, 0.0);
  let refractedColor = textureSampleLevel(uFrost, uClampSampler, refractedUv, 0.0);

  let cosTheta = clamp(dot(-V, nMain), 0.0, 1.0);
  let F0 = pow((params.ior - 1.0) / (params.ior + 1.0), 2.0);
  let fresnel = F0 + (1.0 - F0) * pow(1.0 - cosTheta, 5.0);

  var refractionMix = frostMask;
  refractionMix = clamp(refractionMix * (1.0 + fresnel * params.fresnel), 0.0, 1.0);

  let mixed = mix(baseColor, refractedColor, refractionMix);
  let outAlpha = clamp(max(baseColor.a, refractedColor.a), 0.0, 1.0);
  return vec4f(mixed.rgb * outAlpha, outAlpha);
}
`;

  const DEFAULTS = {
    frost: 0.08,
    strength: 0.72,
    contrast: 3.0,
    crispness: 1.0,
    highlight: 0.35,
    highlightStrength: 0.85,
    haze: 0.55,
    tintThin: [0.82, 0.88, 1.0],
    tintThick: [0.92, 0.96, 1.0],
    tintStrength: 0.35,
    saturation: 1.15,
    brightness: 0.88,
    refraction: 1.0,
    ior: 1.31,
    detail: 2.0,
    textureScale: 2.0,
    fresnel: 0.85,
    meltRadius: 0.24,
    meltNoise: 0.25,
    meltStrength: 0.78,
    refreeze: 2.0,
    edgeFade: 0.08,
    meltEdges: true,
    introDuration: 2.0,
    opacity: 0.65,
    shimmer: 0.25,
    quality: 1.0,
  };

  function createFrostEffect(outputCanvas, pageCapture, options = {}) {
    if (!core.supportsWebGPU()) return null;
    const config = { ...DEFAULTS, ...options };

    let gpu = null;
    let screen = null;
    let linearClamp = null;
    let linearRepeat = null;

    let noisePipeline = null;
    let heightPipeline = null;
    let blurPipeline = null;
    let blurLayout = null;
    let blurUniformA = null;
    let blurUniformB = null;

    let pointerPipeline = null;
    let pointerLayout = null;
    let pointerUniform = null;

    let frostPipeline = null;
    let frostLayout = null;
    let frostUniform = null;

    let outputPipeline = null;
    let outputLayout = null;
    let outputUniform = null;

    let contentTexture = null;
    let contentTextureSize = [0, 0];
    let hasUploadedContent = false;

    let noiseTarget = null;
    let heightTarget = null;
    let frostTarget = null;
    let blurA = null;
    let blurB = null;
    let pointerRead = null;
    let pointerWrite = null;

    let blurDirty = true;
    let targetsReady = false;
    let dprNow = 1;

    let pointerOn = false;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let prevPointerX = 0.5;
    let prevPointerY = 0.5;
    let lastScrollX = window.scrollX || 0;
    let lastScrollY = window.scrollY || 0;
    const queuedMelts = [];

    let raf = 0;
    let destroyed = false;
    let running = false;
    let activeUntil = 0;
    let introStart = performance.now();

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    const pointerUniformData = new Float32Array(16);
    const frostUniformData = new Float32Array(28);
    const outputUniformData = new Float32Array(12);

    function ensureContentTexture(w, h) {
      const width = Math.max(1, Math.round(w));
      const height = Math.max(1, Math.round(h));
      if (
        !contentTexture ||
        contentTextureSize[0] !== width ||
        contentTextureSize[1] !== height
      ) {
        try {
          contentTexture?.destroy();
        } catch (_) {}
        contentTexture = gpu.device.createTexture({
          label: 'hic.frost.content',
          size: [width, height],
          format: 'rgba8unorm',
          usage:
            GPUTextureUsage.TEXTURE_BINDING |
            GPUTextureUsage.COPY_DST |
            GPUTextureUsage.RENDER_ATTACHMENT,
        });
        contentTextureSize = [width, height];
      }
      return contentTexture;
    }

    function rebuildTargets() {
      if (!gpu || !screen) return;
      const [width, height] = screen.size;
      const blurScale = 0.35 * Math.min(Math.max(config.quality, 0.25), 1);
      const bw = Math.max(1, Math.round(width * blurScale));
      const bh = Math.max(1, Math.round(height * blurScale));

      frostTarget?.destroy();
      blurA?.destroy();
      blurB?.destroy();
      pointerRead?.destroy();
      pointerWrite?.destroy();

      frostTarget = gpu.createRenderTarget(width, height, 'rgba8unorm', 'hic.frost.layer');
      blurA = gpu.createRenderTarget(bw, bh, 'rgba8unorm', 'hic.frost.blurA');
      blurB = gpu.createRenderTarget(bw, bh, 'rgba8unorm', 'hic.frost.blurB');
      const pw = Math.max(1, Math.round(width * 0.5));
      const ph = Math.max(1, Math.round(height * 0.5));
      pointerRead = gpu.createRenderTarget(pw, ph, 'rgba16float', 'hic.frost.ptrRead');
      pointerWrite = gpu.createRenderTarget(pw, ph, 'rgba16float', 'hic.frost.ptrWrite');

      targetsReady = true;
      blurDirty = true;
    }

    function syncCanvasSize() {
      dprNow = core.getCanvasPixelRatio(outputCanvas);
      const width = Math.max(1, Math.round(outputCanvas.clientWidth * dprNow));
      const height = Math.max(1, Math.round(outputCanvas.clientHeight * dprNow));
      if (screen) {
        const [w, h] = screen.size;
        if (w !== width || h !== height) {
          screen.resize([width, height]);
          rebuildTargets();
        } else if (!targetsReady) {
          rebuildTargets();
        }
      } else {
        outputCanvas.width = width;
        outputCanvas.height = height;
      }
      pageCapture.syncSize(dprNow);
    }

    function drawFullscreenPass(encoder, targetView, pipelineObj, bindGroupObj) {
      const pass = encoder.beginRenderPass({
        colorAttachments: [
          {
            view: targetView,
            clearValue: { r: 0, g: 0, b: 0, a: 0 },
            loadOp: 'clear',
            storeOp: 'store',
          },
        ],
      });
      pass.setPipeline(pipelineObj);
      if (bindGroupObj) {
        pass.setBindGroup(0, bindGroupObj);
      }
      pass.draw(3);
      pass.end();
    }

    function uploadContent() {
      if (!gpu) return;
      const snapshot = pageCapture.acquireSnapshot('frost', dprNow);
      if (!snapshot || (!snapshot.dirty && hasUploadedContent)) return;

      const { sourceCanvas, contentElement, isNativeHic } = snapshot;
      if (
        isNativeHic &&
        contentElement &&
        typeof gpu.device.queue.drawElementImageToTexture === 'function'
      ) {
        const elSize = core.getElementImageSize(sourceCanvas, contentElement);
        if (elSize) {
          const tex = ensureContentTexture(elSize.width, elSize.height);
          try {
            gpu.device.queue.drawElementImageToTexture(
              { source: contentElement },
              { texture: tex, size: elSize }
            );
            hasUploadedContent = true;
            blurDirty = true;
            return;
          } catch (_) {}
        }
      }

      if (sourceCanvas && sourceCanvas.width > 0 && sourceCanvas.height > 0) {
        const tex = ensureContentTexture(sourceCanvas.width, sourceCanvas.height);
        try {
          gpu.device.queue.copyExternalImageToTexture(
            { source: sourceCanvas },
            { texture: tex },
            [sourceCanvas.width, sourceCanvas.height]
          );
          hasUploadedContent = true;
          blurDirty = true;
        } catch (_) {}
      }
    }

    function introProgress(now) {
      const introMs = Math.max(config.introDuration, 0) * 1000;
      if (introMs <= 0 || reducedMotion) return 1;
      const t = Math.min(Math.max((now - introStart) / introMs, 0), 1);
      return t * t * (3 - 2 * t);
    }

    function refreezeDelayMs() {
      const decay = Math.max(config.refreeze * 0.001, 1e-5);
      return (1 / decay / 60) * 1000 + 500;
    }

    function getScrollOffsets() {
      const scrollEl = pageCapture.getScrollContainer();
      if (scrollEl && scrollEl !== window) {
        return [scrollEl.scrollLeft || 0, scrollEl.scrollTop || 0];
      }
      return [window.scrollX || 0, window.scrollY || 0];
    }

    function writePointerUniforms(pointX, pointY, prevX, prevY, touching, sx, sy) {
      const cssW = Math.max(outputCanvas.clientWidth, 1);
      const cssH = Math.max(outputCanvas.clientHeight, 1);
      const [w, h] = screen.size;

      pointerUniformData[0] = pointX;
      pointerUniformData[1] = pointY;
      pointerUniformData[2] = prevX;
      pointerUniformData[3] = prevY;
      pointerUniformData[4] = (sx - lastScrollX) / cssW;
      pointerUniformData[5] = (sy - lastScrollY) / cssH;
      pointerUniformData[6] = sx / cssW;
      pointerUniformData[7] = sy / cssH;
      pointerUniformData[8] = w / Math.max(h, 1);
      pointerUniformData[9] = config.textureScale;
      pointerUniformData[10] = config.refreeze * 0.001;
      pointerUniformData[11] = config.meltNoise;
      pointerUniformData[12] = config.meltStrength * 0.2;
      pointerUniformData[13] = config.meltRadius;
      pointerUniformData[14] = config.meltEdges ? 0 : config.edgeFade;
      pointerUniformData[15] = touching;

      gpu.device.queue.writeBuffer(pointerUniform, 0, pointerUniformData);
    }

    function swapPointerTargets() {
      const tmp = pointerRead;
      pointerRead = pointerWrite;
      pointerWrite = tmp;
    }

    function render(now) {
      if (!gpu || !screen || !targetsReady || !contentTexture) return;
      uploadContent();

      const encoder = gpu.device.createCommandEncoder({ label: 'hic.frost.frame' });

      // 1. Separable Gaussian Blur of live HTML texture
      if (blurDirty && hasUploadedContent) {
        blurDirty = false;
        const blurDataA = new Float32Array([
          1 / blurA.size[0],
          1 / blurA.size[1],
          0,
          1,
          0,
          0,
          0,
          0,
        ]);
        const blurDataB = new Float32Array([
          1 / blurA.size[0],
          1 / blurA.size[1],
          1,
          0,
          0,
          0,
          0,
          0,
        ]);
        gpu.device.queue.writeBuffer(blurUniformA, 0, blurDataA);
        gpu.device.queue.writeBuffer(blurUniformB, 0, blurDataB);

        const bgBlurA = gpu.device.createBindGroup({
          layout: blurLayout,
          entries: [
            { binding: 0, resource: { buffer: blurUniformA } },
            { binding: 1, resource: contentTexture.createView() },
            { binding: 2, resource: linearClamp },
          ],
        });
        drawFullscreenPass(encoder, blurA.view, blurPipeline, bgBlurA);

        const bgBlurB = gpu.device.createBindGroup({
          layout: blurLayout,
          entries: [
            { binding: 0, resource: { buffer: blurUniformB } },
            { binding: 1, resource: blurA.view },
            { binding: 2, resource: linearClamp },
          ],
        });
        drawFullscreenPass(encoder, blurB.view, blurPipeline, bgBlurB);
      }

      // 2. Pointer Melt Trail Pass
      const [sx, sy] = getScrollOffsets();
      if (queuedMelts.length > 0) {
        const [mx, my] = queuedMelts.shift();
        writePointerUniforms(mx, my, mx, my, 1, sx, sy);
      } else {
        writePointerUniforms(
          pointerX,
          pointerY,
          prevPointerX,
          prevPointerY,
          pointerOn ? 1 : 0,
          sx,
          sy
        );
      }
      const bgPointer = gpu.device.createBindGroup({
        layout: pointerLayout,
        entries: [
          { binding: 0, resource: { buffer: pointerUniform } },
          { binding: 1, resource: pointerRead.view },
          { binding: 2, resource: noiseTarget.view },
          { binding: 3, resource: linearClamp },
          { binding: 4, resource: linearRepeat },
        ],
      });
      drawFullscreenPass(encoder, pointerWrite.view, pointerPipeline, bgPointer);
      swapPointerTargets();

      lastScrollX = sx;
      lastScrollY = sy;
      prevPointerX = pointerX;
      prevPointerY = pointerY;

      // 3. Frost Composition Pass
      const cssW = Math.max(outputCanvas.clientWidth, 1);
      const cssH = Math.max(outputCanvas.clientHeight, 1);
      const [width, height] = screen.size;

      // Pack FRAG_FROST Params (with WGSL vec3f 16-byte alignment!)
      frostUniformData[0] = sx / cssW;
      frostUniformData[1] = sy / cssH;
      frostUniformData[2] = 0; // pad
      frostUniformData[3] = 0; // pad
      frostUniformData[4] = config.tintThin[0];
      frostUniformData[5] = config.tintThin[1];
      frostUniformData[6] = config.tintThin[2];
      frostUniformData[7] = width / Math.max(height, 1); // aspect
      frostUniformData[8] = config.tintThick[0];
      frostUniformData[9] = config.tintThick[1];
      frostUniformData[10] = config.tintThick[2];
      frostUniformData[11] = config.textureScale;
      frostUniformData[12] = config.meltEdges ? 1 : 0;
      frostUniformData[13] = introProgress(now);
      frostUniformData[14] = config.highlight;
      frostUniformData[15] = config.strength;
      frostUniformData[16] = config.frost;
      frostUniformData[17] = config.contrast;
      frostUniformData[18] = config.crispness;
      frostUniformData[19] = config.haze;
      frostUniformData[20] = config.tintStrength;
      frostUniformData[21] = config.highlightStrength;
      frostUniformData[22] = config.saturation;
      frostUniformData[23] = config.brightness;
      frostUniformData[24] = config.shimmer;
      frostUniformData[25] = now / 1000;
      frostUniformData[26] = Math.min(Math.max(config.opacity, 0), 1);
      frostUniformData[27] = hasUploadedContent ? 1 : 0;

      gpu.device.queue.writeBuffer(frostUniform, 0, frostUniformData);

      const bgFrost = gpu.device.createBindGroup({
        layout: frostLayout,
        entries: [
          { binding: 0, resource: { buffer: frostUniform } },
          { binding: 1, resource: contentTexture.createView() },
          { binding: 2, resource: blurB.view },
          { binding: 3, resource: noiseTarget.view },
          { binding: 4, resource: pointerRead.view },
          { binding: 5, resource: linearClamp },
          { binding: 6, resource: linearRepeat },
        ],
      });
      drawFullscreenPass(encoder, frostTarget.view, frostPipeline, bgFrost);

      // 4. Final Normal-Map Refraction Output Pass
      outputUniformData[0] = width;
      outputUniformData[1] = height;
      outputUniformData[2] = sx * dprNow;
      outputUniformData[3] = -sy * dprNow;
      outputUniformData[4] = Math.max(config.ior, 1.01);
      outputUniformData[5] = config.refraction;
      outputUniformData[6] = config.detail;
      outputUniformData[7] = config.textureScale;
      outputUniformData[8] = config.fresnel;
      outputUniformData[9] = hasUploadedContent ? 1 : 0;
      outputUniformData[10] = 0.85;
      outputUniformData[11] = 0;

      gpu.device.queue.writeBuffer(outputUniform, 0, outputUniformData);

      const bgOutput = gpu.device.createBindGroup({
        layout: outputLayout,
        entries: [
          { binding: 0, resource: { buffer: outputUniform } },
          { binding: 1, resource: frostTarget.view },
          { binding: 2, resource: heightTarget.view },
          { binding: 3, resource: linearClamp },
          { binding: 4, resource: linearRepeat },
        ],
      });
      drawFullscreenPass(encoder, screen.getCurrentView(), outputPipeline, bgOutput);

      gpu.device.queue.submit([encoder.finish()]);
    }

    function frame(now) {
      if (destroyed) return;
      if (document.hidden || !gpu || !screen || !targetsReady) {
        running = false;
        return;
      }

      if (queuedMelts.length > 0) {
        activeUntil = now + refreezeDelayMs();
      }
      render(now);

      const animating =
        pointerOn ||
        now < activeUntil ||
        now < introStart + Math.max(config.introDuration, 0) * 1000 + 150 ||
        config.shimmer > 0.001 ||
        queuedMelts.length > 0;
      if (!animating) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (destroyed || running || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    }

    syncCanvasSize();
    const unsubscribeCapture = pageCapture.subscribe(() => {
      blurDirty = true;
      start();
    });

    core
      .acquireGpu()
      .then((deviceWrapper) => {
        if (destroyed) return;
        gpu = deviceWrapper;
        screen = gpu.createSurface(outputCanvas, 'premultiplied');
        linearClamp = gpu.createSampler({
          minFilter: 'linear',
          magFilter: 'linear',
          addressModeU: 'clamp-to-edge',
          addressModeV: 'clamp-to-edge',
        });
        linearRepeat = gpu.createSampler({
          minFilter: 'linear',
          magFilter: 'linear',
          addressModeU: 'repeat',
          addressModeV: 'repeat',
        });

        // Static procedural Noise & Height pipelines
        const noiseModule = gpu.device.createShaderModule({ code: FRAG_NOISE_WGSL });
        noisePipeline = gpu.device.createRenderPipeline({
          layout: 'auto',
          vertex: { module: noiseModule, entryPoint: 'vs_main' },
          fragment: {
            module: noiseModule,
            entryPoint: 'fs_main',
            targets: [{ format: 'rgba8unorm' }],
          },
          primitive: { topology: 'triangle-list' },
        });

        const heightModule = gpu.device.createShaderModule({ code: FRAG_HEIGHT_WGSL });
        heightPipeline = gpu.device.createRenderPipeline({
          layout: 'auto',
          vertex: { module: heightModule, entryPoint: 'vs_main' },
          fragment: {
            module: heightModule,
            entryPoint: 'fs_main',
            targets: [{ format: 'rgba8unorm' }],
          },
          primitive: { topology: 'triangle-list' },
        });

        noiseTarget = gpu.createRenderTarget(
          NOISE_RES,
          NOISE_RES,
          'rgba8unorm',
          'hic.frost.noise'
        );
        heightTarget = gpu.createRenderTarget(
          HEIGHT_RES,
          HEIGHT_RES,
          'rgba8unorm',
          'hic.frost.height'
        );

        const initEnc = gpu.device.createCommandEncoder({ label: 'hic.frost.init' });
        drawFullscreenPass(initEnc, noiseTarget.view, noisePipeline, null);
        drawFullscreenPass(initEnc, heightTarget.view, heightPipeline, null);
        gpu.device.queue.submit([initEnc.finish()]);

        // Blur Pipeline
        blurLayout = gpu.device.createBindGroupLayout({
          entries: [
            {
              binding: 0,
              visibility: GPUShaderStage.FRAGMENT,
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
        const blurModule = gpu.device.createShaderModule({ code: FRAG_BLUR_WGSL });
        blurPipeline = gpu.device.createRenderPipeline({
          layout: gpu.device.createPipelineLayout({ bindGroupLayouts: [blurLayout] }),
          vertex: { module: blurModule, entryPoint: 'vs_main' },
          fragment: {
            module: blurModule,
            entryPoint: 'fs_main',
            targets: [{ format: 'rgba8unorm' }],
          },
          primitive: { topology: 'triangle-list' },
        });
        blurUniformA = gpu.device.createBuffer({
          size: 32,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });
        blurUniformB = gpu.device.createBuffer({
          size: 32,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });

        // Pointer Pipeline (rgba16float)
        pointerLayout = gpu.device.createBindGroupLayout({
          entries: [
            {
              binding: 0,
              visibility: GPUShaderStage.FRAGMENT,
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
              texture: { sampleType: 'float', viewDimension: '2d' },
            },
            {
              binding: 3,
              visibility: GPUShaderStage.FRAGMENT,
              sampler: { type: 'filtering' },
            },
            {
              binding: 4,
              visibility: GPUShaderStage.FRAGMENT,
              sampler: { type: 'filtering' },
            },
          ],
        });
        const pointerModule = gpu.device.createShaderModule({
          code: FRAG_POINTER_WGSL,
        });
        pointerPipeline = gpu.device.createRenderPipeline({
          layout: gpu.device.createPipelineLayout({
            bindGroupLayouts: [pointerLayout],
          }),
          vertex: { module: pointerModule, entryPoint: 'vs_main' },
          fragment: {
            module: pointerModule,
            entryPoint: 'fs_main',
            targets: [{ format: 'rgba16float' }],
          },
          primitive: { topology: 'triangle-list' },
        });
        pointerUniform = gpu.device.createBuffer({
          size: 64,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });

        // Frost Layer Pipeline
        frostLayout = gpu.device.createBindGroupLayout({
          entries: [
            {
              binding: 0,
              visibility: GPUShaderStage.FRAGMENT,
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
              texture: { sampleType: 'float', viewDimension: '2d' },
            },
            {
              binding: 3,
              visibility: GPUShaderStage.FRAGMENT,
              texture: { sampleType: 'float', viewDimension: '2d' },
            },
            {
              binding: 4,
              visibility: GPUShaderStage.FRAGMENT,
              texture: { sampleType: 'float', viewDimension: '2d' },
            },
            {
              binding: 5,
              visibility: GPUShaderStage.FRAGMENT,
              sampler: { type: 'filtering' },
            },
            {
              binding: 6,
              visibility: GPUShaderStage.FRAGMENT,
              sampler: { type: 'filtering' },
            },
          ],
        });
        const frostModule = gpu.device.createShaderModule({ code: FRAG_FROST_WGSL });
        frostPipeline = gpu.device.createRenderPipeline({
          layout: gpu.device.createPipelineLayout({ bindGroupLayouts: [frostLayout] }),
          vertex: { module: frostModule, entryPoint: 'vs_main' },
          fragment: {
            module: frostModule,
            entryPoint: 'fs_main',
            targets: [{ format: 'rgba8unorm' }],
          },
          primitive: { topology: 'triangle-list' },
        });
        frostUniform = gpu.device.createBuffer({
          size: 112,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });

        // Output Pipeline
        outputLayout = gpu.device.createBindGroupLayout({
          entries: [
            {
              binding: 0,
              visibility: GPUShaderStage.FRAGMENT,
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
              texture: { sampleType: 'float', viewDimension: '2d' },
            },
            {
              binding: 3,
              visibility: GPUShaderStage.FRAGMENT,
              sampler: { type: 'filtering' },
            },
            {
              binding: 4,
              visibility: GPUShaderStage.FRAGMENT,
              sampler: { type: 'filtering' },
            },
          ],
        });
        const outputModule = gpu.device.createShaderModule({
          code: FRAG_OUTPUT_WGSL,
        });
        outputPipeline = gpu.device.createRenderPipeline({
          layout: gpu.device.createPipelineLayout({
            bindGroupLayouts: [outputLayout],
          }),
          vertex: { module: outputModule, entryPoint: 'vs_main' },
          fragment: {
            module: outputModule,
            entryPoint: 'fs_main',
            targets: [{ format: gpu.format }],
          },
          primitive: { topology: 'triangle-list' },
        });
        outputUniform = gpu.device.createBuffer({
          size: 48,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });

        ensureContentTexture(outputCanvas.width || 2, outputCanvas.height || 2);
        syncCanvasSize();
        introStart = performance.now();
        activeUntil = introStart + 3500;
        start();
      })
      .catch((err) => {
        console.warn('[HIC Frost] WebGPU unavailable:', err);
      });

    function onPointerMove(event) {
      if (destroyed || reducedMotion || document.hidden) return;
      const vw = Math.max(window.innerWidth, 1);
      const vh = Math.max(window.innerHeight, 1);
      pointerX = event.clientX / vw;
      pointerY = event.clientY / vh;
      if (!pointerOn) {
        prevPointerX = pointerX;
        prevPointerY = pointerY;
        pointerOn = true;
      }
      activeUntil = performance.now() + refreezeDelayMs();
      start();
    }

    function onPointerLeave() {
      pointerOn = false;
      activeUntil = performance.now() + refreezeDelayMs();
      start();
    }

    function onScroll() {
      activeUntil = Math.max(activeUntil, performance.now() + 500);
      pageCapture.markDirty();
      start();
    }

    function onVisibilityChange() {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        running = false;
        pointerOn = false;
      } else {
        start();
      }
    }

    function onMotionChange() {
      reducedMotion = motionQuery.matches;
      if (!reducedMotion) start();
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    motionQuery.addEventListener('change', onMotionChange);

    const resizeObserver = core.createCanvasResizeObserver(() => {
      syncCanvasSize();
      start();
    });
    resizeObserver.observe(outputCanvas);

    return {
      melt(x, y) {
        if (destroyed || reducedMotion) return;
        if (queuedMelts.length >= 32) queuedMelts.shift();
        queuedMelts.push([x, y]);
        activeUntil = performance.now() + refreezeDelayMs();
        start();
      },
      setOptions(next) {
        Object.assign(config, next);
        activeUntil = Math.max(activeUntil, performance.now() + 300);
        start();
      },
      resize() {
        syncCanvasSize();
        start();
      },
      destroy() {
        if (destroyed) return;
        destroyed = true;
        unsubscribeCapture();
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerdown', onPointerMove);
        document.removeEventListener('mouseleave', onPointerLeave);
        window.removeEventListener('scroll', onScroll, true);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        motionQuery.removeEventListener('change', onMotionChange);
        resizeObserver.disconnect();
        try {
          noiseTarget?.destroy();
          heightTarget?.destroy();
          frostTarget?.destroy();
          blurA?.destroy();
          blurB?.destroy();
          pointerRead?.destroy();
          pointerWrite?.destroy();
          contentTexture?.destroy();
          blurUniformA?.destroy();
          blurUniformB?.destroy();
          pointerUniform?.destroy();
          frostUniform?.destroy();
          outputUniform?.destroy();
          screen?.dispose();
        } catch (_) {}
      },
    };
  }

  window.__HIC_FROST__ = { createFrostEffect };
})();
