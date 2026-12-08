import * as THREE from 'three';

export interface BalanceTextureSet {
  timberAlbedo: THREE.CanvasTexture;
  timberBump: THREE.CanvasTexture;
  timberRoughness: THREE.CanvasTexture;
  railAlbedo: THREE.CanvasTexture;
  railBump: THREE.CanvasTexture;
  sandAlbedo: THREE.CanvasTexture;
  sandBump: THREE.CanvasTexture;
  sandRoughness: THREE.CanvasTexture;
  ropeAlbedo: THREE.CanvasTexture;
  ropeBump: THREE.CanvasTexture;
  ballAlbedo: THREE.CanvasTexture;
  ballBump: THREE.CanvasTexture;
  ballRoughness: THREE.CanvasTexture;
  palmBarkAlbedo: THREE.CanvasTexture;
  palmBarkBump: THREE.CanvasTexture;
  palmFrondAlbedo: THREE.CanvasTexture;
  rockAlbedo: THREE.CanvasTexture;
  rockBump: THREE.CanvasTexture;
  skinP1Albedo: THREE.CanvasTexture;
  skinP2Albedo: THREE.CanvasTexture;
  skinBump: THREE.CanvasTexture;
  fabricP1Albedo: THREE.CanvasTexture;
  fabricP2Albedo: THREE.CanvasTexture;
  fabricShortsAlbedo: THREE.CanvasTexture;
  fabricBump: THREE.CanvasTexture;
  softMoteMap: THREE.CanvasTexture;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

function hash2(ix: number, iy: number): number {
  const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise2D(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm2D(x: number, y: number, octaves = 4): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    val += valueNoise2D(x * freq, y * freq) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.03;
  }
  return val / norm;
}

function finishTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

/** Sun-bleached weathered Survivor challenge hardwood planks (albedo, bump, roughness) */
function createTimberTextures(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const w = 512;
  const h = 512;
  const [ac, actx] = makeCanvas(w, h);
  const [bc, bctx] = makeCanvas(w, h);
  const [rc, rctx] = makeCanvas(w, h);

  const aImg = actx.createImageData(w, h);
  const bImg = bctx.createImageData(w, h);
  const rImg = rctx.createImageData(w, h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const warp = fbm2D(u * 4.5, v * 16.0, 3) * 0.25;
      const rings = Math.sin((u * 38.0 + warp * 14.0) * Math.PI) * 0.5 + 0.5;
      const fibers = fbm2D(u * 48.0, v * 7.0, 3);
      const weather = fbm2D(u * 6.0 + 3.1, v * 6.0 - 1.7, 3);

      // Warm teak / sun-bleached driftwood palette
      let r = 132 + rings * 34 + (fibers - 0.5) * 30 - weather * 18;
      let g = 92 + rings * 26 + (fibers - 0.5) * 24 - weather * 12;
      let b = 56 + rings * 16 + (fibers - 0.5) * 16 - weather * 6;

      // Subtle salt-bleached silver-tan streaks
      const bleach = Math.max(0, weather - 0.62) * 1.4;
      r = r * (1 - bleach * 0.35) + 178 * bleach * 0.35;
      g = g * (1 - bleach * 0.35) + 162 * bleach * 0.35;
      b = b * (1 - bleach * 0.35) + 136 * bleach * 0.35;

      const bump = 112 + rings * 55 + (fibers - 0.5) * 70;
      const rough = 186 + (1 - rings) * 32 + weather * 26;

      const i = (y * w + x) * 4;
      aImg.data[i] = clampByte(r);
      aImg.data[i + 1] = clampByte(g);
      aImg.data[i + 2] = clampByte(b);
      aImg.data[i + 3] = 255;

      const bv = clampByte(bump);
      bImg.data[i] = bv;
      bImg.data[i + 1] = bv;
      bImg.data[i + 2] = bv;
      bImg.data[i + 3] = 255;

      const rv = clampByte(rough);
      rImg.data[i] = rv;
      rImg.data[i + 1] = rv;
      rImg.data[i + 2] = rv;
      rImg.data[i + 3] = 255;
    }
  }

  actx.putImageData(aImg, 0, 0);
  bctx.putImageData(bImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);

  // Add subtle grain checks and dark wood knots
  const rand = mulberry32(50511);
  for (let k = 0; k < 5; k++) {
    const kx = rand() * w;
    const ky = rand() * h;
    const kr = 8 + rand() * 14;
    const grad = actx.createRadialGradient(kx, ky, 1, kx, ky, kr);
    grad.addColorStop(0, 'rgba(42, 24, 12, 0.72)');
    grad.addColorStop(0.55, 'rgba(72, 46, 26, 0.35)');
    grad.addColorStop(1, 'rgba(72, 46, 26, 0)');
    actx.fillStyle = grad;
    actx.beginPath();
    actx.ellipse(kx, ky, kr * 0.7, kr * 1.4, (rand() - 0.5) * 0.3, 0, Math.PI * 2);
    actx.fill();
  }

  return {
    albedo: finishTexture(ac, true, 1, 1),
    bump: finishTexture(bc, false, 1, 1),
    roughness: finishTexture(rc, false, 1, 1),
  };
}

/**
 * Painted Survivor balance rail texture: rich carved mahogany/teak grain with
 * subtle center target stripe, Player 1 (coral) & Player 2 (teal) end trim,
 * and hand-painted danger chevrons near the outer drop-off edges.
 */
function createBalanceRailTextures(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const w = 1024;
  const h = 256;
  const [ac, actx] = makeCanvas(w, h);
  const [bc, bctx] = makeCanvas(w, h);

  const aImg = actx.createImageData(w, h);
  const bImg = bctx.createImageData(w, h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w; // 0 = left end (Player 1), 1 = right end (Player 2)
      const v = y / h;
      const grain = Math.sin((v * 26.0 + fbm2D(u * 10.0, v * 5.0, 3) * 4.5) * Math.PI) * 0.5 + 0.5;
      const fine = fbm2D(u * 24.0, v * 54.0, 3);
      // Warm oiled hardwood base
      let r = 136 + grain * 30 + (fine - 0.5) * 26;
      let g = 88 + grain * 20 + (fine - 0.5) * 20;
      let b = 48 + grain * 12 + (fine - 0.5) * 14;
      let bump = 122 + grain * 42 + (fine - 0.5) * 52;

      // Center golden target zone (u near 0.5)
      const centerDist = Math.abs(u - 0.5);
      if (centerDist < 0.012) {
        r = r * 0.25 + 236 * 0.75;
        g = g * 0.25 + 194 * 0.75;
        b = b * 0.25 + 104 * 0.75;
        bump -= 14;
      } else if (centerDist > 0.078 && centerDist < 0.088) {
        r = r * 0.4 + 216 * 0.6;
        g = g * 0.4 + 178 * 0.6;
        b = b * 0.4 + 102 * 0.6;
      }

      // Player 1 Coral painted accent near left edge & danger zone
      if (u < 0.14) {
        const stripe = Math.sin((u * 54 + Math.abs(v - 0.5) * 10) * Math.PI) > 0.15 ? 1 : 0.42;
        const paintWear = 0.72 + fine * 0.24;
        const blend = (u < 0.045 ? 0.78 : 0.52 * stripe) * paintWear;
        r = r * (1 - blend) + 214 * blend;
        g = g * (1 - blend) + 74 * blend;
        b = b * (1 - blend) + 46 * blend;
      }

      // Player 2 Teal painted accent near right edge & danger zone
      if (u > 0.86) {
        const stripe = Math.sin(((1 - u) * 54 + Math.abs(v - 0.5) * 10) * Math.PI) > 0.15 ? 1 : 0.42;
        const paintWear = 0.72 + fine * 0.24;
        const blend = (u > 0.955 ? 0.78 : 0.52 * stripe) * paintWear;
        r = r * (1 - blend) + 34 * blend;
        g = g * (1 - blend) + 158 * blend;
        b = b * (1 - blend) + 154 * blend;
      }

      // Subtle darkened groove shadow along center lengthwise channel
      const groove = Math.exp(-Math.pow((v - 0.5) / 0.22, 2));
      r *= 1 - groove * 0.12;
      g *= 1 - groove * 0.12;
      b *= 1 - groove * 0.1;

      const idx = (y * w + x) * 4;
      aImg.data[idx] = clampByte(r);
      aImg.data[idx + 1] = clampByte(g);
      aImg.data[idx + 2] = clampByte(b);
      aImg.data[idx + 3] = 255;

      const bv = clampByte(bump);
      bImg.data[idx] = bv;
      bImg.data[idx + 1] = bv;
      bImg.data[idx + 2] = bv;
      bImg.data[idx + 3] = 255;
    }
  }

  actx.putImageData(aImg, 0, 0);
  bctx.putImageData(bImg, 0, 0);

  return {
    albedo: finishTexture(ac, true, 1, 1),
    bump: finishTexture(bc, false, 1, 1),
  };
}

/** Sunlit warm Fijian coral sand with fine wind ripples and tiny shell flecks */
function createSandTextures(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const size = 512;
  const [ac, actx] = makeCanvas(size, size);
  const [bc, bctx] = makeCanvas(size, size);
  const [rc, rctx] = makeCanvas(size, size);

  const aImg = actx.createImageData(size, size);
  const bImg = bctx.createImageData(size, size);
  const rImg = rctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const macro = fbm2D(u * 5.0, v * 5.0, 3);
      const ripple = Math.sin((u * 14.0 + v * 28.0 + macro * 2.8) * Math.PI) * 0.5 + 0.5;
      const grain = hash2(x, y);

      const r = 218 + (macro - 0.5) * 26 + (ripple - 0.5) * 10 + (grain - 0.5) * 18;
      const g = 194 + (macro - 0.5) * 24 + (ripple - 0.5) * 9 + (grain - 0.5) * 16;
      const b = 152 + (macro - 0.5) * 20 + (ripple - 0.5) * 8 + (grain - 0.5) * 14;

      const bump = 110 + ripple * 54 + (grain - 0.5) * 58;
      // Occasional micro-quartz sparkle lowers roughness slightly on individual grains
      const rough = grain > 0.96 ? 92 : 216 + (grain - 0.5) * 24;

      const idx = (y * size + x) * 4;
      aImg.data[idx] = clampByte(r);
      aImg.data[idx + 1] = clampByte(g);
      aImg.data[idx + 2] = clampByte(b);
      aImg.data[idx + 3] = 255;

      const bv = clampByte(bump);
      bImg.data[idx] = bv;
      bImg.data[idx + 1] = bv;
      bImg.data[idx + 2] = bv;
      bImg.data[idx + 3] = 255;

      const rv = clampByte(rough);
      rImg.data[idx] = rv;
      rImg.data[idx + 1] = rv;
      rImg.data[idx + 2] = rv;
      rImg.data[idx + 3] = 255;
    }
  }

  actx.putImageData(aImg, 0, 0);
  bctx.putImageData(bImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);

  return {
    albedo: finishTexture(ac, true, 12, 12),
    bump: finishTexture(bc, false, 12, 12),
    roughness: finishTexture(rc, false, 12, 12),
  };
}

/** Twisted natural hemp / sisal lashing rope texture */
function createRopeTextures(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 256;
  const [ac, actx] = makeCanvas(size, size);
  const [bc, bctx] = makeCanvas(size, size);
  const aImg = actx.createImageData(size, size);
  const bImg = bctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const strand = Math.sin((u * 16 + v * 12) * Math.PI * 2) * 0.5 + 0.5;
      const micro = fbm2D(u * 40, v * 40, 2);
      const r = 166 + strand * 38 + (micro - 0.5) * 28;
      const g = 138 + strand * 34 + (micro - 0.5) * 24;
      const b = 94 + strand * 26 + (micro - 0.5) * 18;
      const bump = 72 + strand * 140 + (micro - 0.5) * 40;

      const idx = (y * size + x) * 4;
      aImg.data[idx] = clampByte(r);
      aImg.data[idx + 1] = clampByte(g);
      aImg.data[idx + 2] = clampByte(b);
      aImg.data[idx + 3] = 255;

      const bv = clampByte(bump);
      bImg.data[idx] = bv;
      bImg.data[idx + 1] = bv;
      bImg.data[idx + 2] = bv;
      bImg.data[idx + 3] = 255;
    }
  }
  actx.putImageData(aImg, 0, 0);
  bctx.putImageData(bImg, 0, 0);

  return {
    albedo: finishTexture(ac, true, 3, 2),
    bump: finishTexture(bc, false, 3, 2),
  };
}

/**
 * Hand-crafted Survivor Challenge Ball: oiled hardwood & stitched cognac-leather
 * segmented sphere with warm brass equatorial seam & tribal sun motif so its roll
 * and spin are unmistakable and deeply realistic!
 */
function createChallengeBallTextures(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const w = 1024;
  const h = 512;
  const [ac, actx] = makeCanvas(w, h);
  const [bc, bctx] = makeCanvas(w, h);
  const [rc, rctx] = makeCanvas(w, h);

  const aImg = actx.createImageData(w, h);
  const bImg = bctx.createImageData(w, h);
  const rImg = rctx.createImageData(w, h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const pebble = fbm2D(u * 42, v * 21, 3);
      const grain = fbm2D(u * 12, v * 12, 3);

      // Alternating stitched panels (warm mahogany/amber & deep burnt-terracotta leather)
      const panelIdx = Math.floor(u * 6);
      const isWarmPanel = panelIdx % 2 === 0;

      let r = isWarmPanel ? 196 + (grain - 0.5) * 28 : 138 + (grain - 0.5) * 24;
      let g = isWarmPanel ? 116 + (grain - 0.5) * 22 : 56 + (grain - 0.5) * 18;
      let b = isWarmPanel ? 44 + (grain - 0.5) * 16 : 30 + (grain - 0.5) * 12;

      let bump = 128 + (pebble - 0.5) * 44;
      let rough = 108 + (pebble - 0.5) * 34;

      // Longitudinal leather panel seams with stitch dimples
      const panelFrac = (u * 6) % 1;
      const seamDist = Math.min(panelFrac, 1 - panelFrac);
      if (seamDist < 0.022) {
        r *= 0.42;
        g *= 0.4;
        b *= 0.38;
        bump = 52;
        rough = 205;
      } else if (seamDist < 0.044) {
        // Cream waxed-linen saddle stitching along panel edges
        const stitch = Math.sin(v * 58 * Math.PI);
        if (stitch > 0.35) {
          r = 232;
          g = 212;
          b = 172;
          bump = 192;
          rough = 195;
        }
      }

      // Equatorial gold-brass tribal inlay band so rotation speed is immediately clear
      const eqDist = Math.abs(v - 0.5);
      if (eqDist < 0.048) {
        const edge = eqDist > 0.036;
        if (edge) {
          r = 46;
          g = 28;
          b = 16;
          bump = 70;
          rough = 180;
        } else {
          // Sunlit antique gold / ivory chevron weave
          const chev = Math.sin((u * 24 + Math.abs(v - 0.5) * 14) * Math.PI) > 0 ? 1 : 0;
          r = chev ? 236 : 194;
          g = chev ? 196 : 148;
          b = chev ? 104 : 66;
          bump = chev ? 168 : 118;
          rough = 84;
        }
      }

      // Polar leather caps
      if (v < 0.12 || v > 0.88) {
        r = 72 + (pebble - 0.5) * 16;
        g = 42 + (pebble - 0.5) * 12;
        b = 26 + (pebble - 0.5) * 10;
        rough = 128;
      }

      const idx = (y * w + x) * 4;
      aImg.data[idx] = clampByte(r);
      aImg.data[idx + 1] = clampByte(g);
      aImg.data[idx + 2] = clampByte(b);
      aImg.data[idx + 3] = 255;

      const bv = clampByte(bump);
      bImg.data[idx] = bv;
      bImg.data[idx + 1] = bv;
      bImg.data[idx + 2] = bv;
      bImg.data[idx + 3] = 255;

      const rv = clampByte(rough);
      rImg.data[idx] = rv;
      rImg.data[idx + 1] = rv;
      rImg.data[idx + 2] = rv;
      rImg.data[idx + 3] = 255;
    }
  }

  actx.putImageData(aImg, 0, 0);
  bctx.putImageData(bImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);

  return {
    albedo: finishTexture(ac, true, 1, 1),
    bump: finishTexture(bc, false, 1, 1),
    roughness: finishTexture(rc, false, 1, 1),
  };
}

/** Ringed coconut palm trunk bark */
function createPalmBarkTextures(): { albedo: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const w = 256;
  const h = 512;
  const [ac, actx] = makeCanvas(w, h);
  const [bc, bctx] = makeCanvas(w, h);
  const aImg = actx.createImageData(w, h);
  const bImg = bctx.createImageData(w, h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const n = fbm2D(u * 10, v * 26, 3);
      const ring = Math.pow(Math.sin((v * 24 + n * 0.65) * Math.PI) * 0.5 + 0.5, 2.2);
      const r = 116 + ring * 28 + (n - 0.5) * 26;
      const g = 98 + ring * 24 + (n - 0.5) * 22;
      const b = 78 + ring * 20 + (n - 0.5) * 18;
      const bump = 78 + ring * 124 + (n - 0.5) * 34;

      const idx = (y * w + x) * 4;
      aImg.data[idx] = clampByte(r);
      aImg.data[idx + 1] = clampByte(g);
      aImg.data[idx + 2] = clampByte(b);
      aImg.data[idx + 3] = 255;
      const bv = clampByte(bump);
      bImg.data[idx] = bv;
      bImg.data[idx + 1] = bv;
      bImg.data[idx + 2] = bv;
      bImg.data[idx + 3] = 255;
    }
  }
  actx.putImageData(aImg, 0, 0);
  bctx.putImageData(bImg, 0, 0);

  return {
    albedo: finishTexture(ac, true, 1, 4),
    bump: finishTexture(bc, false, 1, 4),
  };
}

/** Alpha-cutout tropical coconut palm frond with individual feathered leaflets */
function createPalmFrondTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const [c, ctx] = makeCanvas(w, h);
  ctx.clearRect(0, 0, w, h);

  // Central golden-green rachis spine
  const spineGrad = ctx.createLinearGradient(w * 0.5, h, w * 0.5, 0);
  spineGrad.addColorStop(0, '#7a9442');
  spineGrad.addColorStop(0.6, '#588232');
  spineGrad.addColorStop(1, '#3e6e24');
  ctx.strokeStyle = spineGrad;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(w * 0.5, h);
  ctx.lineTo(w * 0.5, 10);
  ctx.stroke();

  const rand = mulberry32(5521);
  const pairCount = 30;
  for (let i = 0; i < pairCount; i++) {
    const t = i / (pairCount - 1);
    const y = h * (0.94 - t * 0.89);
    const envelope = Math.sin(Math.pow(t, 0.72) * Math.PI * 0.94);
    const len = (55 + envelope * 185) * (0.92 + rand() * 0.16);
    const width = 6 + envelope * 7;

    for (const side of [-1, 1]) {
      const tipX = w * 0.5 + side * len;
      const tipY = y - 16 - (1 - t) * 18 + (rand() - 0.5) * 10;
      const ctrlX = w * 0.5 + side * len * 0.56;
      const ctrlY = y - 14 - envelope * 14;

      const grad = ctx.createLinearGradient(w * 0.5, y, tipX, tipY);
      const shade = 0.86 + rand() * 0.24;
      grad.addColorStop(0, `rgb(${clampByte(56 * shade)}, ${clampByte(108 * shade)}, ${clampByte(34 * shade)})`);
      grad.addColorStop(0.55, `rgb(${clampByte(72 * shade)}, ${clampByte(126 * shade)}, ${clampByte(38 * shade)})`);
      grad.addColorStop(1, `rgb(${clampByte(96 * shade)}, ${clampByte(138 * shade)}, ${clampByte(42 * shade)})`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(w * 0.5, y + width * 0.35);
      ctx.quadraticCurveTo(ctrlX, ctrlY - width * 0.6, tipX, tipY);
      ctx.quadraticCurveTo(ctrlX, ctrlY + width * 0.5, w * 0.5, y - width * 0.35);
      ctx.closePath();
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/** Weathered coastal volcanic basalt rock */
function createRockTextures(): { albedo: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 256;
  const [ac, actx] = makeCanvas(size, size);
  const [bc, bctx] = makeCanvas(size, size);
  const aImg = actx.createImageData(size, size);
  const bImg = bctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const n1 = fbm2D(u * 7, v * 7, 4);
      const n2 = fbm2D(u * 24 + 4.2, v * 24 - 1.9, 3);
      const r = 74 + n1 * 48 + (n2 - 0.5) * 28;
      const g = 70 + n1 * 44 + (n2 - 0.5) * 24;
      const b = 64 + n1 * 38 + (n2 - 0.5) * 20;
      const bump = 64 + n1 * 116 + (n2 - 0.5) * 70;

      const idx = (y * size + x) * 4;
      aImg.data[idx] = clampByte(r);
      aImg.data[idx + 1] = clampByte(g);
      aImg.data[idx + 2] = clampByte(b);
      aImg.data[idx + 3] = 255;
      const bv = clampByte(bump);
      bImg.data[idx] = bv;
      bImg.data[idx + 1] = bv;
      bImg.data[idx + 2] = bv;
      bImg.data[idx + 3] = 255;
    }
  }
  actx.putImageData(aImg, 0, 0);
  bctx.putImageData(bImg, 0, 0);

  return {
    albedo: finishTexture(ac, true, 2, 2),
    bump: finishTexture(bc, false, 2, 2),
  };
}

/** Organic sun-kissed human skin texture with subtle tonal variation & micro-pore bump */
function createSkinTexture(baseRgb: [number, number, number], seedOffset: number): THREE.CanvasTexture {
  const size = 256;
  const [c, ctx] = makeCanvas(size, size);
  const img = ctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const warm = fbm2D(u * 6 + seedOffset, v * 6 - seedOffset, 3);
      const fine = fbm2D(u * 26 + seedOffset, v * 26, 2);
      const r = baseRgb[0] + (warm - 0.5) * 18 + (fine - 0.5) * 9;
      const g = baseRgb[1] + (warm - 0.5) * 14 + (fine - 0.5) * 8;
      const b = baseRgb[2] + (warm - 0.5) * 12 + (fine - 0.5) * 6;
      const idx = (y * size + x) * 4;
      img.data[idx] = clampByte(r);
      img.data[idx + 1] = clampByte(g);
      img.data[idx + 2] = clampByte(b);
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return finishTexture(c, true, 2, 2);
}

function createSkinBumpTexture(): THREE.CanvasTexture {
  const size = 256;
  const [c, ctx] = makeCanvas(size, size);
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = fbm2D((x / size) * 44, (y / size) * 44, 2);
      const v = clampByte(116 + n * 28);
      const idx = (y * size + x) * 4;
      img.data[idx] = v;
      img.data[idx + 1] = v;
      img.data[idx + 2] = v;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return finishTexture(c, false, 3, 3);
}

/** Woven linen / cotton Survivor athletic fabric with subtle weave texture */
function createFabricTexture(baseRgb: [number, number, number], stripeRgb?: [number, number, number]): THREE.CanvasTexture {
  const size = 256;
  const [c, ctx] = makeCanvas(size, size);
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const weave = (Math.sin(x * 1.45) * Math.sin(y * 1.45)) * 0.5 + 0.5;
      const wear = fbm2D(u * 8, v * 8, 3);
      let r = baseRgb[0] + (weave - 0.5) * 14 + (wear - 0.5) * 18;
      let g = baseRgb[1] + (weave - 0.5) * 14 + (wear - 0.5) * 16;
      let b = baseRgb[2] + (weave - 0.5) * 12 + (wear - 0.5) * 14;
      if (stripeRgb && Math.abs(v - 0.5) < 0.08) {
        r = r * 0.3 + stripeRgb[0] * 0.7;
        g = g * 0.3 + stripeRgb[1] * 0.7;
        b = b * 0.3 + stripeRgb[2] * 0.7;
      }
      const idx = (y * size + x) * 4;
      img.data[idx] = clampByte(r);
      img.data[idx + 1] = clampByte(g);
      img.data[idx + 2] = clampByte(b);
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return finishTexture(c, true, 2, 2);
}

function createFabricBumpTexture(): THREE.CanvasTexture {
  const size = 128;
  const [c, ctx] = makeCanvas(size, size);
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const weave = Math.sin(x * 1.55) * 0.5 + Math.sin(y * 1.55) * 0.5;
      const v = clampByte(128 + weave * 38);
      const idx = (y * size + x) * 4;
      img.data[idx] = v;
      img.data[idx + 1] = v;
      img.data[idx + 2] = v;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return finishTexture(c, false, 6, 6);
}

function createSoftMoteTexture(): THREE.CanvasTexture {
  const size = 64;
  const [c, ctx] = makeCanvas(size, size);
  const grad = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 252, 236, 1)');
  grad.addColorStop(0.35, 'rgba(255, 232, 178, 0.65)');
  grad.addColorStop(1, 'rgba(255, 210, 130, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createBalanceTextures(): BalanceTextureSet {
  const timber = createTimberTextures();
  const rail = createBalanceRailTextures();
  const sand = createSandTextures();
  const rope = createRopeTextures();
  const ball = createChallengeBallTextures();
  const palmBark = createPalmBarkTextures();
  const rock = createRockTextures();

  return {
    timberAlbedo: timber.albedo,
    timberBump: timber.bump,
    timberRoughness: timber.roughness,
    railAlbedo: rail.albedo,
    railBump: rail.bump,
    sandAlbedo: sand.albedo,
    sandBump: sand.bump,
    sandRoughness: sand.roughness,
    ropeAlbedo: rope.albedo,
    ropeBump: rope.bump,
    ballAlbedo: ball.albedo,
    ballBump: ball.bump,
    ballRoughness: ball.roughness,
    palmBarkAlbedo: palmBark.albedo,
    palmBarkBump: palmBark.bump,
    palmFrondAlbedo: createPalmFrondTexture(),
    rockAlbedo: rock.albedo,
    rockBump: rock.bump,
    skinP1Albedo: createSkinTexture([218, 162, 126], 1.4),
    skinP2Albedo: createSkinTexture([188, 134, 98], 7.3),
    skinBump: createSkinBumpTexture(),
    fabricP1Albedo: createFabricTexture([198, 68, 46], [244, 198, 114]),
    fabricP2Albedo: createFabricTexture([26, 138, 136], [240, 214, 140]),
    fabricShortsAlbedo: createFabricTexture([64, 58, 52]),
    fabricBump: createFabricBumpTexture(),
    softMoteMap: createSoftMoteTexture(),
  };
}
