/**
 * Effect 1: Bubble Effect (content/effect-bubble.js)
 * Reference: https://canvasui.dev/docs/components/bubble (BubbleWebGPU)
 * A glassy droplet that trails the cursor as blending metaballs and refracts
 * the live HTML-in-Canvas texture beneath it with chromatic dispersion,
 * mipmap frost LOD, and iridescent sheen while keeping the page 100% interactive.
 */
(() => {
  const core = window.__HIC_CORE__;

  const BUBBLE_SHADER_WGSL = /* wgsl */ `
${core.FULLSCREEN_VERTEX_WGSL}

struct Params {
  trail: array<vec4f, 24>,
  tint: vec4f,
  colorA: vec4f,
  colorB: vec4f,
  resolution: vec2f,
  maxX: f32,
  dpr: f32,
  time: f32,
  hasContent: f32,
  count: u32,
  baseRadius: f32,
  blend: f32,
  refraction: f32,
  dispersion: f32,
  frost: f32,
  shine: f32,
  rim: f32,
  iridescence: f32,
  intensity: f32,
  tintStrength: f32,
  fallbackAlpha: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var uContent: texture_2d<f32>;
@group(0) @binding(2) var uSampler: sampler;

const EPS = 0.0001;
const ITR = 16;

fn page(px: vec2f, lod: f32) -> vec3f {
  var uv = px / params.resolution;
  uv.x = clamp(uv.x, 0.0005, params.maxX - 0.0005);
  uv.y = clamp(uv.y, 0.0005, 0.9995);
  return pow(textureSampleLevel(uContent, uSampler, vec2f(uv.x, 1.0 - uv.y), lod).rgb, vec3f(2.2));
}

fn rnd3D(p: vec3f) -> f32 {
  return fract(sin(dot(p, vec3f(12.9898, 78.233, 37.719))) * 43758.5453123);
}

fn noise3D(p: vec3f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let a000 = rnd3D(i);
  let a100 = rnd3D(i + vec3f(1.0, 0.0, 0.0));
  let a010 = rnd3D(i + vec3f(0.0, 1.0, 0.0));
  let a110 = rnd3D(i + vec3f(1.0, 1.0, 0.0));
  let a001 = rnd3D(i + vec3f(0.0, 0.0, 1.0));
  let a101 = rnd3D(i + vec3f(1.0, 0.0, 1.0));
  let a011 = rnd3D(i + vec3f(0.0, 1.0, 1.0));
  let a111 = rnd3D(i + vec3f(1.0, 1.0, 1.0));
  let u = f * f * (3.0 - 2.0 * f);
  let k0 = a000;
  let k1 = a100 - a000;
  let k2 = a010 - a000;
  let k3 = a001 - a000;
  let k4 = a000 - a100 - a010 + a110;
  let k5 = a000 - a010 - a001 + a011;
  let k6 = a000 - a100 - a001 + a101;
  let k7 = -a000 + a100 + a010 - a110 + a001 - a101 - a011 + a111;
  return k0 + k1 * u.x + k2 * u.y + k3 * u.z + k4 * u.x * u.y +
    k5 * u.y * u.z + k6 * u.z * u.x + k7 * u.x * u.y * u.z;
}

fn smoothMin(d1: f32, d2: f32, k: f32) -> f32 {
  let h = exp(-k * d1) + exp(-k * d2);
  return -log(max(h, 0.000000000001)) / k;
}

fn mapBubble(p: vec3f) -> f32 {
  let radius = params.baseRadius * f32(params.count);
  var d = 100000.0;
  for (var i = 0u; i < 24u; i++) {
    if (i >= params.count) { break; }
    let sphere = length(p - vec3f(params.trail[i].xy, 0.0)) -
      (radius - params.baseRadius * f32(i));
    d = smoothMin(d, sphere, params.blend);
  }
  return d;
}

fn generateNormal(p: vec3f) -> vec3f {
  return normalize(vec3f(
    mapBubble(p + vec3f(EPS, 0.0, 0.0)) - mapBubble(p + vec3f(-EPS, 0.0, 0.0)),
    mapBubble(p + vec3f(0.0, EPS, 0.0)) - mapBubble(p + vec3f(0.0, -EPS, 0.0)),
    mapBubble(p + vec3f(0.0, 0.0, EPS)) - mapBubble(p + vec3f(0.0, 0.0, -EPS))));
}

fn dropletColor(normal: vec3f, rayDir: vec3f) -> vec3f {
  let reflectDir = reflect(rayDir, normal);
  let noisePosTime = noise3D(reflectDir * 2.0 + params.time);
  let noiseNegTime = noise3D(reflectDir * 2.0 - params.time);
  let color0 = params.colorA.rgb * noisePosTime;
  let color1 = params.colorB.rgb * noiseNegTime;
  return (color0 + color1) * params.intensity;
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let frag = vec2f(uv.x * params.resolution.x, (1.0 - uv.y) * params.resolution.y);
  let minRes = min(params.resolution.x, params.resolution.y);
  let p = (frag * 2.0 - params.resolution) / minRes;
  var ray = vec3f(p, 1.0);
  let rayDir = vec3f(0.0, 0.0, -1.0);
  var dist = 0.0;

  for (var i = 0; i < ITR; i++) {
    dist = mapBubble(ray);
    ray += rayDir * dist;
    if (dist < EPS || dist > 8.0) { break; }
  }

  let cov = 1.0 - smoothstep(0.0, 3.0 / minRes, dist);
  if (!(cov > 0.001)) {
    return vec4f(0.0);
  }

  let n = generateNormal(ray);
  let glints = pow(max(dropletColor(n, rayDir), vec3f(0.0)), vec3f(7.0));
  let L = normalize(vec3f(-0.5, 0.7, 0.6));
  let spec = pow(max(dot(reflect(-L, n), vec3f(0.0, 0.0, 1.0)), 0.0), 60.0);

  if (params.hasContent > 0.5) {
    let depth = params.refraction * params.dpr;
    let ca = params.dispersion * 0.03;
    let rvR = refract(rayDir, n, 1.0 / (1.33 - ca));
    let rvG = refract(rayDir, n, 1.0 / 1.33);
    let rvB = refract(rayDir, n, 1.0 / (1.33 + ca));
    let offR = rvR.xy * (depth / max(abs(rvR.z), 0.35));
    let offG = rvG.xy * (depth / max(abs(rvG.z), 0.35));
    let offB = rvB.xy * (depth / max(abs(rvB.z), 0.35));
    let lod = max(params.frost * 5.0, log2(1.0 + length(offG) * 0.05 / params.dpr));
    var refr = vec3f(
      page(frag + offR, lod).r,
      page(frag + offG, lod).g,
      page(frag + offB, lod).b);
    refr *= mix(vec3f(1.0), params.tint.rgb, clamp(params.tintStrength, 0.0, 1.0));
    let edge = pow(1.0 - clamp(n.z, 0.0, 1.0), 1.5);
    refr *= 1.0 - 0.35 * params.rim * edge;
    var color = pow(max(refr, vec3f(0.0)), vec3f(1.0 / 2.2));
    color += glints * params.iridescence;
    color += vec3f(spec * params.shine * 0.9);
    return vec4f(color * cov, cov);
  }

  let edge = pow(1.0 - clamp(n.z, 0.0, 1.0), 1.5);
  let filmTint = mix(vec3f(0.9), params.tint.rgb, clamp(params.tintStrength, 0.0, 1.0));
  let fade = cov * clamp(params.fallbackAlpha, 0.0, 1.0);
  let light = glints * params.iridescence * 0.65 + vec3f(spec * params.shine * 1.5) +
    filmTint * (0.55 * max(params.rim, 0.4) * edge + 0.03);
  let a = fade * clamp(0.08 + 0.4 * edge, 0.0, 1.0);
  return vec4f(light * fade, a);
}
`;

  const DEFAULTS = {
    size: 30,
    trail: 24,
    follow: 0.5,
    blend: 14,
    speed: 2,
    refraction: 80,
    dispersion: 1,
    frost: 0,
    shine: 0.25,
    rim: 0.5,
    iridescence: 1,
    intensity: 0.9,
    tint: [1, 1, 1],
    tintStrength: 0,
    colorA: [0.2902, 0.4549, 0.7216],
    colorB: [0.4118, 0.4118, 0.4157],
    fallbackOpacity: 1,
  };

  const MAX_TRAIL = 24;

  function createBubbleEffect(outputCanvas, pageCapture, options = {}) {
    if (!core.supportsWebGPU()) return null;
    const config = { ...DEFAULTS, ...options };

    let gpu = null;
    let screen = null;
    let pipeline = null;
    let bindGroupLayout = null;
    let uniformBuffer = null;
    let linearSampler = null;
    let contentTexture = null;
    let contentTextureSize = [0, 0, 0];
    let bindGroup = null;
    let dprNow = 1;
    let hasUploadedContent = false;

    const uniformArrayBuffer = new ArrayBuffer(512);
    const uniformF32 = new Float32Array(uniformArrayBuffer);
    const uniformU32 = new Uint32Array(uniformArrayBuffer);

    const trailX = new Float32Array(MAX_TRAIL);
    const trailY = new Float32Array(MAX_TRAIL);
    let headX = window.innerWidth / 2;
    let headY = window.innerHeight / 2;
    let targetX = headX;
    let targetY = headY;
    trailX.fill(headX);
    trailY.fill(headY);
    let presence = 0;
    let presenceTarget = 0;
    let hasPointer = false;
    let time = 0;

    let raf = 0;
    let lastTime = performance.now();
    let destroyed = false;
    let running = false;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    function syncCanvasSize() {
      const dpr = core.getCanvasPixelRatio(outputCanvas);
      dprNow = dpr;
      const width = Math.max(1, Math.round(outputCanvas.clientWidth * dpr));
      const height = Math.max(1, Math.round(outputCanvas.clientHeight * dpr));
      if (screen) {
        const [w, h] = screen.size;
        if (w !== width || h !== height) {
          screen.resize([width, height]);
        }
      } else {
        outputCanvas.width = width;
        outputCanvas.height = height;
      }
      pageCapture.syncSize(dpr);
    }

    function ensureContentTexture(w, h) {
      const width = Math.max(1, w);
      const height = Math.max(1, h);
      const mipLevelCount = core.mipLevelCountFor(width, height);
      if (
        !contentTexture ||
        contentTextureSize[0] !== width ||
        contentTextureSize[1] !== height ||
        contentTextureSize[2] !== mipLevelCount
      ) {
        try {
          contentTexture?.destroy();
        } catch (_) {}
        contentTexture = gpu.device.createTexture({
          label: 'hic.bubble.content',
          size: [width, height],
          format: 'rgba8unorm',
          usage:
            GPUTextureUsage.TEXTURE_BINDING |
            GPUTextureUsage.COPY_DST |
            GPUTextureUsage.RENDER_ATTACHMENT,
          mipLevelCount,
        });
        contentTextureSize = [width, height, mipLevelCount];
        rebuildBindGroup();
      }
      return contentTexture;
    }

    function rebuildBindGroup() {
      if (!gpu || !bindGroupLayout || !uniformBuffer || !linearSampler || !contentTexture) {
        return;
      }
      bindGroup = gpu.device.createBindGroup({
        label: 'hic.bubble.bg',
        layout: bindGroupLayout,
        entries: [
          { binding: 0, resource: { buffer: uniformBuffer } },
          { binding: 1, resource: contentTexture.createView() },
          { binding: 2, resource: linearSampler },
        ],
      });
    }

    function uploadContent() {
      if (!gpu) return;
      const snapshot = pageCapture.acquireSnapshot('bubble', dprNow);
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
            gpu.generateMipmaps(tex, contentTextureSize[2]);
            hasUploadedContent = true;
            return;
          } catch (_) {
            // Fall through to copyExternalImageToTexture
          }
        }
      }

      if (sourceCanvas && sourceCanvas.width > 0 && sourceCanvas.height > 0) {
        const tex = ensureContentTexture(sourceCanvas.width, sourceCanvas.height);
        try {
          gpu.device.queue.copyExternalImageToTexture(
            { source: sourceCanvas },
            { texture: tex, mipLevel: 0 },
            [sourceCanvas.width, sourceCanvas.height]
          );
          gpu.generateMipmaps(tex, contentTextureSize[2]);
          hasUploadedContent = true;
        } catch (_) {}
      }
    }

    function clearScreen() {
      if (!gpu || !screen) return;
      const encoder = gpu.device.createCommandEncoder();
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
      pass.end();
      gpu.device.queue.submit([encoder.finish()]);
    }

    function render() {
      if (!gpu || !pipeline || !screen || !bindGroup) return;
      uploadContent();
      if (presence <= 0.004) {
        clearScreen();
        return;
      }

      const dpr = dprNow;
      const [width, height] = screen.size;
      const count = Math.min(Math.max(Math.round(config.trail), 1), MAX_TRAIL);
      const minRes = Math.min(width, height);
      const headRadius = Math.max(config.size, 4) * dpr * presence;
      const baseRadius = (headRadius * 2) / (minRes * count);
      const blend = Math.max(config.blend, 0.5);

      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;

      for (let i = 0; i < MAX_TRAIL; i++) {
        const dx = trailX[i] * dpr;
        const dy = height - trailY[i] * dpr;
        const baseIdx = i * 4;
        uniformF32[baseIdx] = (dx * 2 - width) / minRes;
        uniformF32[baseIdx + 1] = (dy * 2 - height) / minRes;
        uniformF32[baseIdx + 2] = 0;
        uniformF32[baseIdx + 3] = 0;
        if (i < count) {
          minX = Math.min(minX, dx);
          maxX = Math.max(maxX, dx);
          minY = Math.min(minY, dy);
          maxY = Math.max(maxY, dy);
        }
      }

      const pad =
        headRadius +
        ((Math.log(count + 1) / blend) * minRes) / 2 +
        Math.abs(config.refraction) * dpr * 0.5 +
        32 * dpr;
      const sx = Math.min(width - 1, Math.max(0, Math.floor(minX - pad)));
      const sy = Math.min(height - 1, Math.max(0, Math.floor(minY - pad)));
      const sw = Math.max(
        1,
        Math.min(width - sx, Math.ceil(maxX - minX + pad * 2))
      );
      const sh = Math.max(
        1,
        Math.min(height - sy, Math.ceil(maxY - minY + pad * 2))
      );
      const scissorY = Math.max(0, height - sy - sh);

      // Pack Uniform Buffer according to WGSL struct Params layout
      // tint (96..99)
      uniformF32[96] = config.tint[0];
      uniformF32[97] = config.tint[1];
      uniformF32[98] = config.tint[2];
      uniformF32[99] = 0;
      // colorA (100..103)
      uniformF32[100] = config.colorA[0];
      uniformF32[101] = config.colorA[1];
      uniformF32[102] = config.colorA[2];
      uniformF32[103] = 0;
      // colorB (104..107)
      uniformF32[104] = config.colorB[0];
      uniformF32[105] = config.colorB[1];
      uniformF32[106] = config.colorB[2];
      uniformF32[107] = 0;
      // resolution (108..109)
      uniformF32[108] = width;
      uniformF32[109] = height;
      // scalars (110..125)
      uniformF32[110] = 1.0; // maxX
      uniformF32[111] = dpr;
      uniformF32[112] = time;
      uniformF32[113] = hasUploadedContent ? 1.0 : 0.0;
      uniformU32[114] = count;
      uniformF32[115] = baseRadius;
      uniformF32[116] = blend;
      uniformF32[117] = config.refraction;
      uniformF32[118] = Math.max(config.dispersion, 0);
      uniformF32[119] = Math.min(Math.max(config.frost, 0), 1);
      uniformF32[120] = Math.max(config.shine, 0);
      uniformF32[121] = Math.min(Math.max(config.rim, 0), 2);
      uniformF32[122] = Math.max(config.iridescence, 0);
      uniformF32[123] = Math.max(config.intensity, 0);
      uniformF32[124] = Math.min(Math.max(config.tintStrength, 0), 1);
      uniformF32[125] = Math.min(Math.max(config.fallbackOpacity, 0), 1);

      gpu.device.queue.writeBuffer(uniformBuffer, 0, uniformArrayBuffer);

      const encoder = gpu.device.createCommandEncoder({ label: 'hic.bubble.render' });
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
      pass.setPipeline(pipeline);
      pass.setBindGroup(0, bindGroup);
      pass.setScissorRect(sx, scissorY, sw, sh);
      pass.draw(3);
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
        time += delta * Math.max(config.speed, 0);
      }

      const follow = Math.min(Math.max(config.follow, 0.02), 1);
      const kHead =
        reducedMotion || follow >= 1 ? 1 : 1 - Math.exp(-delta * (3 + follow * 30));
      const kScale = reducedMotion ? 1 : 1 - Math.exp(-delta * 10);

      headX += (targetX - headX) * kHead;
      headY += (targetY - headY) * kHead;
      for (let i = MAX_TRAIL - 1; i > 0; i--) {
        trailX[i] = trailX[i - 1];
        trailY[i] = trailY[i - 1];
      }
      trailX[0] = headX;
      trailY[0] = headY;

      let moved = Math.abs(targetX - headX) + Math.abs(targetY - headY);
      for (let i = 1; i < MAX_TRAIL; i++) {
        moved = Math.max(
          moved,
          Math.abs(trailX[i] - trailX[i - 1]) + Math.abs(trailY[i] - trailY[i - 1])
        );
      }
      presence += (presenceTarget - presence) * kScale;

      render();

      const settled = reducedMotion
        ? moved < 0.1 && Math.abs(presenceTarget - presence) < 0.002
        : presence < 0.004 && presenceTarget === 0;
      if (settled) {
        presence = presenceTarget;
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
    const unsubscribeCapture = pageCapture.subscribe(start);

    core
      .acquireGpu()
      .then((deviceWrapper) => {
        if (destroyed) return;
        gpu = deviceWrapper;
        screen = gpu.createSurface(outputCanvas, 'premultiplied');
        linearSampler = gpu.createSampler({
          minFilter: 'linear',
          magFilter: 'linear',
          mipmapFilter: 'linear',
        });
        uniformBuffer = gpu.device.createBuffer({
          label: 'hic.bubble.uniforms',
          size: 512,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });
        bindGroupLayout = gpu.device.createBindGroupLayout({
          label: 'hic.bubble.layout',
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
        const shaderModule = gpu.device.createShaderModule({
          label: 'hic.bubble.shader',
          code: BUBBLE_SHADER_WGSL,
        });
        pipeline = gpu.device.createRenderPipeline({
          label: 'hic.bubble.pipeline',
          layout: gpu.device.createPipelineLayout({
            bindGroupLayouts: [bindGroupLayout],
          }),
          vertex: { module: shaderModule, entryPoint: 'vs_main' },
          fragment: {
            module: shaderModule,
            entryPoint: 'fs_main',
            targets: [{ format: gpu.format }],
          },
          primitive: { topology: 'triangle-list' },
        });
        ensureContentTexture(outputCanvas.width || 2, outputCanvas.height || 2);
        syncCanvasSize();
        presenceTarget = 1;
        start();
      })
      .catch((err) => {
        console.warn('[HIC Bubble] WebGPU unavailable:', err);
      });

    function onPointerMove(event) {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!hasPointer) {
        headX = targetX;
        headY = targetY;
        trailX.fill(targetX);
        trailY.fill(targetY);
        hasPointer = true;
      }
      presenceTarget = 1;
      start();
    }

    function onPointerLeave() {
      presenceTarget = 0;
      hasPointer = false;
      start();
    }

    function onScroll() {
      pageCapture.markDirty();
      start();
    }

    function onMotionChange() {
      reducedMotion = motionQuery.matches;
      start();
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    motionQuery.addEventListener('change', onMotionChange);

    const resizeObserver = core.createCanvasResizeObserver(() => {
      syncCanvasSize();
      start();
    });
    resizeObserver.observe(outputCanvas);

    return {
      setOptions(next) {
        Object.assign(config, next);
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
        document.removeEventListener('mouseleave', onPointerLeave);
        window.removeEventListener('scroll', onScroll, true);
        motionQuery.removeEventListener('change', onMotionChange);
        resizeObserver.disconnect();
        try {
          contentTexture?.destroy();
          uniformBuffer?.destroy();
          screen?.dispose();
        } catch (_) {}
      },
    };
  }

  window.__HIC_BUBBLE__ = { createBubbleEffect };
})();
