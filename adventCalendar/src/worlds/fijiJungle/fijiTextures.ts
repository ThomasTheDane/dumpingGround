import * as THREE from 'three';
import {
  TERRAIN_SIZE,
  VEGETABLE_LANDMARKS,
  WATER_LEVEL,
  fbm2D,
  getPathFactor,
  getStreamFactor,
  getTerrainHeight,
  getTerrainNormal,
  mulberry32,
  smoothstep,
} from './fijiTerrainMath';

export interface FijiTextureSet {
  terrainAlbedo: THREE.CanvasTexture;
  terrainRoughness: THREE.CanvasTexture;
  terrainDetailNormal: THREE.CanvasTexture;
  palmBarkMap: THREE.CanvasTexture;
  palmBarkBump: THREE.CanvasTexture;
  hardwoodBarkMap: THREE.CanvasTexture;
  hardwoodBarkBump: THREE.CanvasTexture;
  palmFrondMap: THREE.CanvasTexture;
  canopyClusterMap: THREE.CanvasTexture;
  fernFrondMap: THREE.CanvasTexture;
  monsteraLeafMap: THREE.CanvasTexture;
  hibiscusBushMap: THREE.CanvasTexture;
  hibiscusPlainMap: THREE.CanvasTexture;
  rockMap: THREE.CanvasTexture;
  rockBump: THREE.CanvasTexture;
  carrotSkin: THREE.CanvasTexture;
  pumpkinSkin: THREE.CanvasTexture;
  turnipSkin: THREE.CanvasTexture;
  tomatoSkin: THREE.CanvasTexture;
  leekSkin: THREE.CanvasTexture;
  softMoteMap: THREE.CanvasTexture;
  petalSpriteMap: THREE.CanvasTexture;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Generates macro world-space albedo and roughness maps directly matching the Fiji valley heightfield,
 * winding creek, river pebbles, mossy slopes, sunlit sandy trail, and volcanic cliff ridges.
 */
function createTerrainMacroMaps(): {
  albedo: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const size = 512;
  const [aCanvas, aCtx] = makeCanvas(size, size);
  const [rCanvas, rCtx] = makeCanvas(size, size);
  const aImg = aCtx.createImageData(size, size);
  const rImg = rCtx.createImageData(size, size);
  const aData = aImg.data;
  const rData = rImg.data;
  const nVec = new THREE.Vector3();

  for (let py = 0; py < size; py++) {
    // Match PlaneGeometry rotated -PI/2 on X: v = 1 is -Z (north), v = 0 is +Z (south)
    // Canvas y = 0 corresponds to UV v = 1 (with flipY = true)
    const vNorm = py / (size - 1);
    const wz = (vNorm - 0.5) * TERRAIN_SIZE;
    for (let px = 0; px < size; px++) {
      const uNorm = px / (size - 1);
      const wx = (uNorm - 0.5) * TERRAIN_SIZE;

      const h = getTerrainHeight(wx, wz);
      const normal = getTerrainNormal(wx, wz, nVec);
      const slope = 1 - normal.y; // 0 = flat, ~0.4+ = steep volcanic rock
      const path = getPathFactor(wx, wz);
      const stream = getStreamFactor(wx, wz);

      const n1 = fbm2D(wx * 0.14 + 7.1, wz * 0.14 - 3.3, 3);
      const n2 = fbm2D(wx * 0.52 - 2.2, wz * 0.52 + 8.4, 2);
      const n3 = fbm2D(wx * 1.45 + 1.1, wz * 1.45 - 6.7, 2);

      // Rich lush tropical meadow moss & jungle turf base
      let r = lerp(42, 74, n1) + (n2 - 0.5) * 18;
      let g = lerp(78, 118, n1) + (n2 - 0.5) * 22;
      let b = lerp(29, 44, n1) + (n2 - 0.5) * 10;
      let rough = lerp(0.84, 0.94, n2);

      // Sun-kissed golden-olive grass variation in warm patches
      const sunPatch = smoothstep(0.54, 0.82, fbm2D(wx * 0.08 - 4.0, wz * 0.08 + 2.0, 2));
      r = lerp(r, 98 + n3 * 16, sunPatch * 0.42);
      g = lerp(g, 130 + n3 * 14, sunPatch * 0.42);
      b = lerp(b, 42 + n3 * 8, sunPatch * 0.42);

      // Rich damp dark forest loam & fallen leaf litter tucked near outer tree line & landmarks
      const radial = Math.hypot(wx, wz);
      const underCanopy = smoothstep(14, 28, radial) * 0.45;
      let lmShade = 0;
      for (const lm of VEGETABLE_LANDMARKS) {
        const d = Math.hypot(wx - lm.x, wz - lm.z);
        if (d < 3.6) lmShade = Math.max(lmShade, 1 - smoothstep(0.6, 3.6, d));
      }
      const loamAmt = Math.min(1, underCanopy + lmShade * 0.65);
      r = lerp(r, 48 + n2 * 18, loamAmt * 0.52);
      g = lerp(g, 42 + n2 * 15, loamAmt * 0.46);
      b = lerp(b, 26 + n3 * 9, loamAmt * 0.5);

      // Sunlit warm volcanic-earth & golden coral-sand footpath
      if (path > 0.01) {
        const pr = lerp(138, 174, n2) + (n3 - 0.5) * 24;
        const pg = lerp(112, 144, n2) + (n3 - 0.5) * 20;
        const pb = lerp(78, 102, n2) + (n3 - 0.5) * 16;
        r = lerp(r, pr, path * 0.92);
        g = lerp(g, pg, path * 0.92);
        b = lerp(b, pb, path * 0.92);
        rough = lerp(rough, 0.88, path);
      }

      // Steep Fiji volcanic basalt rock cliffs streaked with lush tropical moss
      const cliff = smoothstep(0.18, 0.42, slope);
      if (cliff > 0.01) {
        const mossStreak = smoothstep(0.42, 0.72, fbm2D(wx * 0.22, wz * 0.22 + h * 0.12, 3));
        const rockR = lerp(52, 76, n2) + (n3 - 0.5) * 14;
        const rockG = lerp(54, 74, n2) + (n3 - 0.5) * 14;
        const rockB = lerp(52, 68, n2) + (n3 - 0.5) * 12;
        const rr = lerp(rockR, 44, mossStreak * 0.68);
        const rg = lerp(rockG, 82, mossStreak * 0.68);
        const rb = lerp(rockB, 34, mossStreak * 0.68);
        r = lerp(r, rr, cliff * 0.9);
        g = lerp(g, rg, cliff * 0.9);
        b = lerp(b, rb, cliff * 0.9);
        rough = lerp(rough, 0.78, cliff);
      }

      // High distant volcanic peaks get deep velvet rainforest emerald tint
      const highRidge = smoothstep(7.0, 26.0, h);
      if (highRidge > 0.01) {
        r = lerp(r, 34 + n1 * 22, highRidge * 0.55);
        g = lerp(g, 74 + n1 * 34, highRidge * 0.55);
        b = lerp(b, 38 + n1 * 14, highRidge * 0.55);
      }

      // Damp sandy/pebbled creek bank & turquoise-tinted submerged riverbed
      const wetBank = Math.max(stream, 1 - smoothstep(-0.15, 0.58, h - WATER_LEVEL));
      if (wetBank > 0.01) {
        const sandR = lerp(118, 162, n3) + (n2 - 0.5) * 20;
        const sandG = lerp(108, 146, n3) + (n2 - 0.5) * 18;
        const sandB = lerp(82, 114, n3) + (n2 - 0.5) * 16;
        const submerged = 1 - smoothstep(-0.4, 0.08, h - WATER_LEVEL);
        const bedR = lerp(sandR, 58, submerged * 0.55);
        const bedG = lerp(sandG, 108, submerged * 0.42);
        const bedB = lerp(sandB, 98, submerged * 0.35);
        r = lerp(r, bedR, Math.min(1, wetBank * 0.9));
        g = lerp(g, bedG, Math.min(1, wetBank * 0.9));
        b = lerp(b, bedB, Math.min(1, wetBank * 0.9));
        rough = lerp(rough, 0.28, Math.min(1, wetBank * 0.85));
      }

      const idx = (py * size + px) * 4;
      aData[idx] = clampByte(r);
      aData[idx + 1] = clampByte(g);
      aData[idx + 2] = clampByte(b);
      aData[idx + 3] = 255;

      const rv = clampByte(rough * 255);
      rData[idx] = rv;
      rData[idx + 1] = rv;
      rData[idx + 2] = rv;
      rData[idx + 3] = 255;
    }
  }

  aCtx.putImageData(aImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  // Subtle organic ground micro-detail: fallen golden-brown leaves, moss flecks & tiny trail pebbles
  const litterRand = mulberry32(99041);
  for (let i = 0; i < 4200; i++) {
    const lx = litterRand() * size;
    const ly = litterRand() * size;
    const roll = litterRand();
    if (roll < 0.42) {
      aCtx.fillStyle = `rgba(34, 58, 22, ${0.14 + litterRand() * 0.16})`;
      aCtx.fillRect(lx, ly, 1.5 + litterRand() * 2.2, 1.5 + litterRand() * 2.2);
    } else if (roll < 0.78) {
      aCtx.fillStyle = `rgba(98, 76, 44, ${0.14 + litterRand() * 0.18})`;
      aCtx.fillRect(lx, ly, 1.2 + litterRand() * 1.8, 0.9 + litterRand() * 1.6);
    } else {
      aCtx.fillStyle = `rgba(176, 152, 112, ${0.12 + litterRand() * 0.15})`;
      aCtx.fillRect(lx, ly, 1 + litterRand() * 1.4, 1 + litterRand() * 1.4);
    }
  }

  const albedo = new THREE.CanvasTexture(aCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.anisotropy = 8;
  albedo.needsUpdate = true;

  const roughness = new THREE.CanvasTexture(rCanvas);
  roughness.anisotropy = 4;
  roughness.needsUpdate = true;

  return { albedo, roughness };
}

/** Seamless tileable organic value noise helper (period-wrapped hash) */
function tileNoise2D(u: number, v: number, period: number, seed: number): number {
  const x = u * period;
  const y = v * period;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const h = (gx: number, gy: number) => {
    const wx = ((gx % period) + period) % period;
    const wy = ((gy % period) + period) % period;
    const n = Math.sin(wx * 127.1 + wy * 311.7 + seed * 74.7) * 43758.5453123;
    return n - Math.floor(n);
  };
  const a = h(ix, iy);
  const b = h(ix + 1, iy);
  const c = h(ix, iy + 1);
  const d = h(ix + 1, iy + 1);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

/** Seamless tiled tangent-space normal map giving crisp organic soil, pebble, and leaf-litter relief (zero grid banding) */
function createTerrainDetailNormalMap(): THREE.CanvasTexture {
  const size = 256;
  const hField = new Float32Array(size * size);
  const rand = mulberry32(4419);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const n1 = tileNoise2D(u, v, 6, 1.1) * 0.42;
      const n2 = tileNoise2D(u, v, 13, 3.7) * 0.28;
      const n3 = tileNoise2D(u, v, 27, 7.3) * 0.18;
      const n4 = tileNoise2D(u, v, 54, 11.9) * 0.12;
      hField[y * size + x] = n1 + n2 + n3 + n4 + (rand() - 0.5) * 0.05;
    }
  }

  // Stamp tileable small organic soil clods, fallen twigs & river pebbles
  for (let i = 0; i < 650; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const rad = 1.2 + rand() * 3.8;
    const amp = (rand() > 0.42 ? 1 : -0.75) * (0.06 + rand() * 0.12);
    const ir = Math.ceil(rad);
    for (let dy = -ir; dy <= ir; dy++) {
      for (let dx = -ir; dx <= ir; dx++) {
        const d = Math.hypot(dx, dy) / rad;
        if (d >= 1) continue;
        const w = (1 - d * d) * (1 - d * d);
        const sx = (((Math.floor(cx) + dx) % size) + size) % size;
        const sy = (((Math.floor(cy) + dy) % size) + size) % size;
        hField[sy * size + sx] += w * amp;
      }
    }
  }

  const [canvas, ctx] = makeCanvas(size, size);
  const img = ctx.createImageData(size, size);
  const data = img.data;
  const strength = 2.1;

  for (let y = 0; y < size; y++) {
    const ym = (y - 1 + size) % size;
    const yp = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size;
      const xp = (x + 1) % size;
      const dx = (hField[y * size + xp] - hField[y * size + xm]) * strength;
      const dy = (hField[yp * size + x] - hField[ym * size + x]) * strength;
      const nx = -dx;
      const ny = -dy;
      const nz = 1;
      const invLen = 1 / Math.hypot(nx, ny, nz);
      const idx = (y * size + x) * 4;
      data[idx] = clampByte((nx * invLen * 0.5 + 0.5) * 255);
      data[idx + 1] = clampByte((ny * invLen * 0.5 + 0.5) * 255);
      data[idx + 2] = clampByte((nz * invLen * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.channel = 1;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/** Realistic ringed coconut-palm trunk bark albedo & bump maps */
function createPalmBarkMaps(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const w = 256;
  const h = 512;
  const [cCanvas, cCtx] = makeCanvas(w, h);
  const [bCanvas, bCtx] = makeCanvas(w, h);
  const rand = mulberry32(9912);

  cCtx.fillStyle = '#73614d';
  cCtx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  // Horizontal fibrous leaf-scar growth rings
  const ringCount = 26;
  for (let i = 0; i < ringCount; i++) {
    const y = (i / ringCount) * h;
    const rh = h / ringCount;
    const tone = Math.floor((rand() - 0.5) * 22);

    // Subtle light-warm band fading down into shadowed crease
    const grad = cCtx.createLinearGradient(0, y, 0, y + rh);
    grad.addColorStop(0, `rgb(${78 + tone}, ${66 + tone}, ${52 + tone})`);
    grad.addColorStop(0.22, `rgb(${132 + tone}, ${114 + tone}, ${92 + tone})`);
    grad.addColorStop(0.68, `rgb(${108 + tone}, ${92 + tone}, ${74 + tone})`);
    grad.addColorStop(1, `rgb(${64 + tone}, ${53 + tone}, ${41 + tone})`);
    cCtx.fillStyle = grad;
    cCtx.fillRect(0, y, w, rh + 1);

    const bGrad = bCtx.createLinearGradient(0, y, 0, y + rh);
    bGrad.addColorStop(0, '#343434');
    bGrad.addColorStop(0.24, '#dedede');
    bGrad.addColorStop(0.75, '#969696');
    bGrad.addColorStop(1, '#2a2a2a');
    bCtx.fillStyle = bGrad;
    bCtx.fillRect(0, y, w, rh + 1);

    // Organic wavy ring lip line
    cCtx.strokeStyle = 'rgba(42, 33, 24, 0.55)';
    cCtx.lineWidth = 2;
    cCtx.beginPath();
    for (let x = 0; x <= w; x += 16) {
      const wy = y + Math.sin((x / w) * Math.PI * 2 + i * 1.3) * 2.6;
      if (x === 0) cCtx.moveTo(x, wy);
      else cCtx.lineTo(x, wy);
    }
    cCtx.stroke();
  }

  // Fine vertical palm fiber striations
  for (let i = 0; i < 1200; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const len = 8 + rand() * 34;
    const dark = rand() > 0.45;
    cCtx.strokeStyle = dark ? 'rgba(38, 30, 22, 0.28)' : 'rgba(176, 158, 134, 0.22)';
    cCtx.lineWidth = 0.8 + rand() * 1.1;
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    cCtx.lineTo(x + (rand() - 0.5) * 2, y + len);
    cCtx.stroke();

    bCtx.strokeStyle = dark ? 'rgba(40,40,40,0.32)' : 'rgba(215,215,215,0.24)';
    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.lineTo(x, y + len);
    bCtx.stroke();
  }

  // Subtle tropical pale-green moss & lichen flecks
  for (let i = 0; i < 55; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const rx = 5 + rand() * 16;
    const ry = 3 + rand() * 10;
    cCtx.fillStyle =
      rand() > 0.35
        ? `rgba(74, 102, 54, ${0.14 + rand() * 0.2})`
        : `rgba(148, 162, 128, ${0.12 + rand() * 0.16})`;
    cCtx.beginPath();
    cCtx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
    cCtx.fill();
  }

  const map = new THREE.CanvasTexture(cCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;

  const bump = new THREE.CanvasTexture(bCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;

  return { map, bump };
}

/** Deeply furrowed mossy ancient tropical hardwood / banyan bark albedo & bump maps */
function createHardwoodBarkMaps(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const w = 256;
  const h = 512;
  const [cCanvas, cCtx] = makeCanvas(w, h);
  const [bCanvas, bCtx] = makeCanvas(w, h);
  const rand = mulberry32(3318);

  cCtx.fillStyle = '#4e3e30';
  cCtx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#757575';
  bCtx.fillRect(0, 0, w, h);

  // Deep twisting vertical ridges and bark fissures
  for (let i = 0; i < 160; i++) {
    const sx = rand() * w;
    const isCrevice = rand() > 0.48;
    const lw = 2 + rand() * 8;
    const col = isCrevice
      ? `rgba(${34 + Math.floor(rand() * 20)}, ${26 + Math.floor(rand() * 16)}, ${20 + Math.floor(rand() * 12)}, 0.55)`
      : `rgba(${96 + Math.floor(rand() * 34)}, ${82 + Math.floor(rand() * 26)}, ${66 + Math.floor(rand() * 20)}, 0.42)`;
    cCtx.strokeStyle = col;
    cCtx.lineWidth = lw;
    cCtx.beginPath();
    let cx = sx;
    cCtx.moveTo(cx, 0);
    for (let y = 0; y <= h; y += 32) {
      cx += (rand() - 0.5) * 9;
      cCtx.lineTo(cx, y);
    }
    cCtx.stroke();

    bCtx.strokeStyle = isCrevice ? 'rgba(22,22,22,0.58)' : 'rgba(224,224,224,0.45)';
    bCtx.lineWidth = lw;
    bCtx.beginPath();
    cx = sx;
    bCtx.moveTo(cx, 0);
    for (let y = 0; y <= h; y += 32) {
      cx += (rand() - 0.5) * 6;
      bCtx.lineTo(cx, y);
    }
    bCtx.stroke();
  }

  // Subtle earthy tropical olive-moss & pale lichen patches clinging organically to bark crevices
  for (let i = 0; i < 62; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const rx = 5 + rand() * 14;
    const ry = 6 + rand() * 16;
    const g = cCtx.createRadialGradient(x, y, 1, x, y, Math.max(rx, ry));
    const mossBright = rand();
    if (rand() > 0.3) {
      g.addColorStop(
        0,
        `rgba(${48 + Math.floor(mossBright * 20)}, ${64 + Math.floor(mossBright * 24)}, ${32 + Math.floor(mossBright * 10)}, ${0.2 + rand() * 0.2})`,
      );
      g.addColorStop(1, 'rgba(48, 60, 32, 0)');
    } else {
      g.addColorStop(
        0,
        `rgba(${104 + Math.floor(mossBright * 24)}, ${102 + Math.floor(mossBright * 20)}, ${86 + Math.floor(mossBright * 16)}, ${0.14 + rand() * 0.14})`,
      );
      g.addColorStop(1, 'rgba(100, 98, 84, 0)');
    }
    cCtx.fillStyle = g;
    cCtx.beginPath();
    cCtx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
    cCtx.fill();
  }

  // Fine granular bark tooth speckles
  for (let i = 0; i < 950; i++) {
    const x = rand() * w;
    const y = rand() * h;
    cCtx.fillStyle = rand() > 0.5 ? 'rgba(26, 20, 15, 0.28)' : 'rgba(138, 120, 98, 0.18)';
    cCtx.fillRect(x, y, 1.4, 2 + rand() * 5);
  }

  const map = new THREE.CanvasTexture(cCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;

  const bump = new THREE.CanvasTexture(bCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;

  return { map, bump };
}

/** High-detail pinnate coconut palm frond with individual arching feathery leaflets & central rachis */
function createPalmFrondTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 1024;
  const [canvas, ctx] = makeCanvas(w, h);
  const rand = mulberry32(7103);

  ctx.clearRect(0, 0, w, h);

  const cx = w * 0.5;
  // Base woody petiole stem rising from bottom (y = h) to tip (y = 24)
  const stemGrad = ctx.createLinearGradient(0, h, 0, 20);
  stemGrad.addColorStop(0, '#5a6b28');
  stemGrad.addColorStop(0.25, '#728d32');
  stemGrad.addColorStop(0.75, '#89a83a');
  stemGrad.addColorStop(1, '#9ab842');
  ctx.strokeStyle = stemGrad;
  ctx.lineCap = 'round';
  for (let s = 0; s < 32; s++) {
    const t0 = s / 32;
    const t1 = (s + 1) / 32;
    ctx.lineWidth = lerp(18, 2.2, Math.pow(t0, 0.78));
    ctx.beginPath();
    ctx.moveTo(cx, lerp(h, 24, t0));
    ctx.lineTo(cx, lerp(h, 24, t1));
    ctx.stroke();
  }

  // Draw ~46 pairs of realistic tapering pinnate leaflets radiating out and slightly forward
  const pairs = 46;
  for (let i = 0; i < pairs; i++) {
    const t = i / (pairs - 1); // 0 near base petiole, 1 near frond tip
    const baseY = lerp(h * 0.87, 36, t);
    // Natural teardrop envelope across frond length
    const envelope = Math.sin(Math.pow(t, 0.72) * Math.PI);
    const baseLen = (48 + envelope * 204) * (0.92 + rand() * 0.14);

    for (const side of [-1, 1]) {
      // Occasional tiny natural wind gap between leaflets
      if (rand() < 0.04) continue;
      const len = baseLen * (0.94 + rand() * 0.12);
      const forwardSweep = lerp(52, 128, t) + (rand() - 0.5) * 16;
      const midW = lerp(12.5, 5.2, t) * (0.88 + rand() * 0.24);
      const endX = cx + side * Math.min(w * 0.485, len);
      const endY = baseY - forwardSweep * 0.78;
      const ctrlX = cx + side * len * 0.56;
      const ctrlY = baseY - forwardSweep * 0.14;

      const lGrad = ctx.createLinearGradient(cx, baseY, endX, endY);
      const hueShift = Math.floor((rand() - 0.5) * 18);
      const tipYellow = rand() > 0.72 ? 26 : 8;
      lGrad.addColorStop(0, `rgb(${44 + hueShift}, ${86 + hueShift}, 24)`);
      lGrad.addColorStop(0.45, `rgb(${66 + hueShift}, ${122 + hueShift}, 31)`);
      lGrad.addColorStop(0.84, `rgb(${94 + hueShift + tipYellow * 0.5}, ${144 + hueShift}, 35)`);
      lGrad.addColorStop(1, `rgb(${118 + tipYellow}, ${152 + Math.floor(tipYellow * 0.4)}, 38)`);

      ctx.fillStyle = lGrad;
      ctx.beginPath();
      ctx.moveTo(cx + side * 2, baseY + midW * 0.36);
      ctx.quadraticCurveTo(ctrlX, ctrlY + midW * 0.65, endX, endY);
      ctx.quadraticCurveTo(ctrlX, ctrlY - midW * 0.65, cx + side * 2, baseY - midW * 0.36);
      ctx.closePath();
      ctx.fill();

      // Crisp pale sunlit central leaflet midrib vein
      ctx.strokeStyle = 'rgba(182, 212, 92, 0.38)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(cx + side * 2, baseY);
      ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/** Draw a single detailed glossy tropical leaf with midrib and pinnate veins */
function drawBotanicalLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  len: number,
  wid: number,
  baseCol: string,
  tipCol: string,
  veinCol: string,
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  const grad = ctx.createLinearGradient(0, 0, len, 0);
  grad.addColorStop(0, baseCol);
  grad.addColorStop(1, tipCol);

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(len * 0.28, -wid * 0.9, len * 0.72, -wid * 0.72, len, 0);
  ctx.bezierCurveTo(len * 0.72, wid * 0.72, len * 0.28, wid * 0.9, 0, 0);
  ctx.closePath();
  ctx.fill();

  // Subtle folded blade lighting: upper half slightly sunlit, lower half gently shaded (no cartoon outline!)
  ctx.fillStyle = 'rgba(220, 244, 150, 0.09)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(len * 0.28, -wid * 0.88, len * 0.72, -wid * 0.7, len, 0);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(8, 22, 8, 0.12)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(len * 0.28, wid * 0.88, len * 0.72, wid * 0.7, len, 0);
  ctx.closePath();
  ctx.fill();

  // Delicate midrib and organic side veins
  ctx.strokeStyle = veinCol;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(2, 0);
  ctx.lineTo(len * 0.9, 0);
  ctx.stroke();

  ctx.lineWidth = 0.65;
  for (let v = 1; v <= 5; v++) {
    const vx = (v / 6) * len;
    const vw = wid * Math.sin((v / 6) * Math.PI) * 0.56;
    ctx.beginPath();
    ctx.moveTo(vx, 0);
    ctx.quadraticCurveTo(vx + len * 0.08, -vw * 0.5, vx + len * 0.14, -vw);
    ctx.moveTo(vx, 0);
    ctx.quadraticCurveTo(vx + len * 0.08, vw * 0.5, vx + len * 0.14, vw);
    ctx.stroke();
  }
  ctx.restore();
}

/** Dense airy cluster of individual tropical rainforest leaves for realistic dappled tree canopies */
function createCanopyLeafClusterTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = makeCanvas(size, size);
  const rand = mulberry32(2841);

  ctx.clearRect(0, 0, size, size);

  // Subtle dark interior twigs radiating from center
  ctx.strokeStyle = '#3b2f21';
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + (rand() - 0.5) * 0.4;
    const len = 95 + rand() * 80;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(size * 0.5, size * 0.5);
    ctx.lineTo(size * 0.5 + Math.cos(a) * len, size * 0.5 + Math.sin(a) * len);
    ctx.stroke();
  }

  // Layer 1 (back shaded forest leaves) -> Layer 3 (sunlit lime-emerald tips)
  const leafCount = 92;
  for (let i = 0; i < leafCount; i++) {
    const layer = i / leafCount;
    const rad = Math.pow(rand(), 0.6) * 182;
    const theta = rand() * Math.PI * 2;
    const lx = size * 0.5 + Math.cos(theta) * rad;
    const ly = size * 0.5 + Math.sin(theta) * rad;
    const ang = theta + (rand() - 0.5) * 1.15;
    const len = 54 + rand() * 58;
    const wid = len * (0.34 + rand() * 0.16);

    const bR = Math.round(lerp(24, 58, layer) + (rand() - 0.5) * 14);
    const bG = Math.round(lerp(56, 114, layer) + (rand() - 0.5) * 18);
    const bB = Math.round(lerp(18, 30, layer));
    const tR = Math.round(lerp(42, 108, layer) + (rand() - 0.5) * 16);
    const tG = Math.round(lerp(88, 158, layer) + (rand() - 0.5) * 20);
    const tB = Math.round(lerp(22, 38, layer));

    drawBotanicalLeaf(
      ctx,
      lx,
      ly,
      ang,
      len,
      wid,
      `rgb(${bR},${bG},${bB})`,
      `rgb(${tR},${tG},${tB})`,
      layer > 0.6 ? 'rgba(196, 224, 112, 0.36)' : 'rgba(120, 162, 68, 0.24)',
    );
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** Lush serrated tropical sword-fern frond texture */
function createFernFrondTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 512;
  const [canvas, ctx] = makeCanvas(w, h);
  const rand = mulberry32(5519);

  ctx.clearRect(0, 0, w, h);
  const cx = w * 0.5;

  // Slender arching stem
  ctx.strokeStyle = '#3d6321';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx, h);
  ctx.lineTo(cx, 18);
  ctx.stroke();

  const pairs = 28;
  for (let i = 0; i < pairs; i++) {
    const t = i / (pairs - 1);
    const y = lerp(h * 0.9, 26, t);
    const env = Math.sin(Math.pow(t, 0.65) * Math.PI);
    const len = 16 + env * 102;
    const wid = lerp(12, 4.2, t);
    const bright = lerp(0.72, 1.15, t);

    for (const side of [-1, 1]) {
      const ex = cx + side * len * (0.94 + rand() * 0.1);
      const ey = y - len * 0.22;
      const g = ctx.createLinearGradient(cx, y, ex, ey);
      g.addColorStop(0, `rgb(${clampByte(38 * bright)}, ${clampByte(88 * bright)}, 22)`);
      g.addColorStop(1, `rgb(${clampByte(84 * bright)}, ${clampByte(142 * bright)}, 32)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx, y + wid * 0.45);
      ctx.quadraticCurveTo(cx + side * len * 0.52, y + wid * 0.38, ex, ey);
      ctx.quadraticCurveTo(cx + side * len * 0.48, y - wid * 0.65, cx, y - wid * 0.45);
      ctx.closePath();
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** Glossy broad split-leaf tropical monstera / elephant-ear taro leaf */
function createMonsteraLeafTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = makeCanvas(size, size);
  ctx.clearRect(0, 0, size, size);

  const cx = size * 0.5;
  // Base petiole stalk
  ctx.strokeStyle = '#366022';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, size * 0.99);
  ctx.lineTo(cx, size * 0.72);
  ctx.stroke();

  // Heart-shaped lush emerald leaf body
  const grad = ctx.createRadialGradient(cx, size * 0.48, 22, cx, size * 0.48, 240);
  grad.addColorStop(0, '#3e842c');
  grad.addColorStop(0.55, '#2b6b23');
  grad.addColorStop(1, '#1e501a');

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(cx, size * 0.05);
  ctx.bezierCurveTo(size * 0.86, size * 0.14, size * 0.97, size * 0.58, size * 0.76, size * 0.82);
  ctx.bezierCurveTo(size * 0.64, size * 0.94, size * 0.52, size * 0.84, cx, size * 0.74);
  ctx.bezierCurveTo(size * 0.48, size * 0.84, size * 0.36, size * 0.94, size * 0.24, size * 0.82);
  ctx.bezierCurveTo(size * 0.03, size * 0.58, size * 0.14, size * 0.14, cx, size * 0.05);
  ctx.closePath();
  ctx.fill();

  // Subtle sunlit sheen & crisp pale yellow-green lateral ribs
  ctx.strokeStyle = 'rgba(156, 206, 94, 0.62)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(cx, size * 0.74);
  ctx.lineTo(cx, size * 0.11);
  ctx.stroke();

  const veinYs = [0.68, 0.56, 0.44, 0.33, 0.23];
  for (let i = 0; i < veinYs.length; i++) {
    const vy = size * veinYs[i];
    const span = lerp(195, 86, i / (veinYs.length - 1));
    ctx.lineWidth = lerp(4.6, 2.2, i / 4);
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx, vy);
      ctx.quadraticCurveTo(cx + side * span * 0.55, vy - 18, cx + side * span, vy - 54);
      ctx.stroke();
    }
  }

  // Iconic monstera edge fenestration slits carved cleanly out of alpha
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  const slitYs = [0.62, 0.49, 0.37, 0.27];
  for (let i = 0; i < slitYs.length; i++) {
    const sy = size * slitYs[i];
    const inner = lerp(64, 52, i / 3);
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + side * 255, sy - 64);
      ctx.lineTo(cx + side * 255, sy - 38);
      ctx.quadraticCurveTo(cx + side * (inner + 60), sy - 14, cx + side * inner, sy - 6);
      ctx.quadraticCurveTo(cx + side * (inner + 55), sy - 32, cx + side * 255, sy - 64);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** Draw a vivid coral-crimson ruffled Fijian hibiscus flower bloom with golden stamen column */
function drawHibiscusBloom(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rot: number,
  coralVariant: boolean,
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  for (let p = 0; p < 5; p++) {
    ctx.save();
    ctx.rotate((p / 5) * Math.PI * 2);
    const g = ctx.createRadialGradient(0, -radius * 0.2, 2, 0, -radius * 0.55, radius * 0.85);
    if (coralVariant) {
      g.addColorStop(0, '#8d1122');
      g.addColorStop(0.35, '#e63946');
      g.addColorStop(0.85, '#ff725c');
      g.addColorStop(1, '#ff9c7a');
    } else {
      g.addColorStop(0, '#7c0c1f');
      g.addColorStop(0.32, '#cc1d38');
      g.addColorStop(0.82, '#f03e52');
      g.addColorStop(1, '#ff7582');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-radius * 0.58, -radius * 0.28, -radius * 0.64, -radius * 0.96, 0, -radius);
    ctx.bezierCurveTo(radius * 0.64, -radius * 0.96, radius * 0.58, -radius * 0.28, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Deep velvety throat + glowing golden pollen stamen
  ctx.fillStyle = '#5a0714';
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.16, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#ffdf78';
  ctx.lineWidth = radius * 0.08;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(radius * 0.22, -radius * 0.36);
  ctx.stroke();

  ctx.fillStyle = '#ffe564';
  for (let s = 0; s < 5; s++) {
    const a = s * 1.25;
    ctx.beginPath();
    ctx.arc(
      radius * 0.22 + Math.cos(a) * radius * 0.09,
      -radius * 0.36 + Math.sin(a) * radius * 0.09,
      radius * 0.065,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
  ctx.restore();
}

/** Lush tropical bush foliage sprig (with optional Fijian hibiscus blossoms) */
function createHibiscusBushTexture(withFlowers: boolean): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = makeCanvas(size, size);
  const rand = mulberry32(withFlowers ? 6101 : 6109);

  ctx.clearRect(0, 0, size, size);

  const count = 64;
  for (let i = 0; i < count; i++) {
    const layer = i / count;
    const t = rand();
    const spreadX = (rand() - 0.5) * 340 * (0.45 + 0.65 * Math.sin(t * Math.PI));
    const lx = size * 0.5 + spreadX;
    const ly = lerp(size * 0.9, size * 0.18, t);
    const ang = -Math.PI * 0.5 + (spreadX / 210) * 1.05 + (rand() - 0.5) * 0.65;
    const len = 58 + rand() * 62;
    const wid = len * 0.44;

    const r = Math.round(lerp(20, 56, layer));
    const g = Math.round(lerp(62, 128, layer));
    const b = Math.round(lerp(22, 34, layer));
    drawBotanicalLeaf(
      ctx,
      lx,
      ly,
      ang,
      len,
      wid,
      `rgb(${r},${g},${b})`,
      `rgb(${r + 24},${g + 34},${b + 8})`,
      'rgba(166, 212, 92, 0.34)',
    );
  }

  if (withFlowers) {
    const spots: readonly [number, number, number][] = [
      [175, 195, 34],
      [325, 178, 30],
      [254, 285, 36],
      [148, 320, 26],
      [356, 305, 28],
    ];
    for (let i = 0; i < spots.length; i++) {
      const [bx, by, br] = spots[i];
      drawHibiscusBloom(ctx, bx, by, br, rand() * Math.PI * 2, i % 2 === 0);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** Porous volcanic basalt rock texture draped with velvet tropical moss */
function createRockMaps(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 256;
  const [cCanvas, cCtx] = makeCanvas(size, size);
  const [bCanvas, bCtx] = makeCanvas(size, size);
  const cImg = cCtx.createImageData(size, size);
  const bImg = bCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n1 = fbm2D(x * 0.032 + 2.1, y * 0.032 - 1.4, 4);
      const n2 = fbm2D(x * 0.12 - 4.7, y * 0.12 + 3.2, 3);
      const pits = smoothstep(0.68, 0.92, fbm2D(x * 0.25, y * 0.25, 2));

      let r = lerp(52, 94, n1) + (n2 - 0.5) * 26 - pits * 22;
      let g = lerp(52, 92, n1) + (n2 - 0.5) * 24 - pits * 22;
      let b = lerp(49, 86, n1) + (n2 - 0.5) * 22 - pits * 18;

      // Soft moss patches settling on rock tops
      const moss = smoothstep(0.56, 0.78, fbm2D(x * 0.025 + 11.4, y * 0.025 + 5.2, 3));
      r = lerp(r, 48 + n2 * 24, moss * 0.72);
      g = lerp(g, 92 + n2 * 38, moss * 0.72);
      b = lerp(b, 32 + n2 * 14, moss * 0.72);

      const idx = (y * size + x) * 4;
      cImg.data[idx] = clampByte(r);
      cImg.data[idx + 1] = clampByte(g);
      cImg.data[idx + 2] = clampByte(b);
      cImg.data[idx + 3] = 255;

      const bv = clampByte((n1 * 0.55 + n2 * 0.45 - pits * 0.35) * 255);
      bImg.data[idx] = bv;
      bImg.data[idx + 1] = bv;
      bImg.data[idx + 2] = bv;
      bImg.data[idx + 3] = 255;
    }
  }
  cCtx.putImageData(cImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  const map = new THREE.CanvasTexture(cCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;

  const bump = new THREE.CanvasTexture(bCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;

  return { map, bump };
}

/** Realistic organic vegetable skin textures for all 5 hidden potage ingredients */
function createVegetableTextures(): {
  carrotSkin: THREE.CanvasTexture;
  pumpkinSkin: THREE.CanvasTexture;
  turnipSkin: THREE.CanvasTexture;
  tomatoSkin: THREE.CanvasTexture;
  leekSkin: THREE.CanvasTexture;
} {
  const rand = mulberry32(8210);

  // 1. Garden Carrot — vibrant tangerine with crisp horizontal root lenticel rings
  const [carC, carCtx] = makeCanvas(256, 256);
  const carG = carCtx.createLinearGradient(0, 0, 0, 256);
  carG.addColorStop(0, '#c85a12');
  carG.addColorStop(0.14, '#eb6b12');
  carG.addColorStop(0.65, '#f87d1a');
  carG.addColorStop(1, '#d9620f');
  carCtx.fillStyle = carG;
  carCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 65; i++) {
    const y = rand() * 256;
    const x = rand() * 220;
    const len = 18 + rand() * 68;
    carCtx.strokeStyle = rand() > 0.35 ? 'rgba(130, 46, 6, 0.42)' : 'rgba(255, 178, 92, 0.32)';
    carCtx.lineWidth = 1.2 + rand() * 2.2;
    carCtx.beginPath();
    carCtx.moveTo(x, y);
    carCtx.lineTo(x + len, y + (rand() - 0.5) * 2);
    carCtx.stroke();
  }
  const carrotSkin = new THREE.CanvasTexture(carC);
  carrotSkin.colorSpace = THREE.SRGBColorSpace;
  carrotSkin.wrapS = THREE.RepeatWrapping;

  // 2. Golden Kabocha / Pumpkin — warm golden-amber squash with vertical mottled rib streaks
  const [pumC, pumCtx] = makeCanvas(256, 256);
  const pumG = pumCtx.createLinearGradient(0, 0, 0, 256);
  pumG.addColorStop(0, '#b56010');
  pumG.addColorStop(0.25, '#e88b19');
  pumG.addColorStop(0.7, '#f29e24');
  pumG.addColorStop(1, '#a9540c');
  pumCtx.fillStyle = pumG;
  pumCtx.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 12; r++) {
    const x = (r / 12) * 256;
    const rg = pumCtx.createLinearGradient(x - 10, 0, x + 10, 0);
    rg.addColorStop(0, 'rgba(110, 44, 4, 0)');
    rg.addColorStop(0.5, 'rgba(92, 36, 4, 0.45)');
    rg.addColorStop(1, 'rgba(110, 44, 4, 0)');
    pumCtx.fillStyle = rg;
    pumCtx.fillRect(x - 10, 0, 20, 256);
  }
  for (let i = 0; i < 240; i++) {
    pumCtx.fillStyle =
      rand() > 0.45 ? 'rgba(255, 212, 118, 0.22)' : 'rgba(155, 76, 12, 0.16)';
    pumCtx.beginPath();
    pumCtx.ellipse(rand() * 256, rand() * 256, 2 + rand() * 6, 4 + rand() * 14, 0, 0, Math.PI * 2);
    pumCtx.fill();
  }
  const pumpkinSkin = new THREE.CanvasTexture(pumC);
  pumpkinSkin.colorSpace = THREE.SRGBColorSpace;
  pumpkinSkin.wrapS = THREE.RepeatWrapping;

  // 3. Purple-Top Turnip — vivid magenta-violet crown blending organically into creamy ivory globe
  const [turC, turCtx] = makeCanvas(256, 256);
  const turG = turCtx.createLinearGradient(0, 0, 0, 256);
  turG.addColorStop(0, '#5a185e');
  turG.addColorStop(0.24, '#9a2f90');
  turG.addColorStop(0.42, '#c868ba');
  turG.addColorStop(0.56, '#f6efe4');
  turG.addColorStop(0.88, '#ebe0cc');
  turG.addColorStop(1, '#d2c0a3');
  turCtx.fillStyle = turG;
  turCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 42; i++) {
    const x = rand() * 256;
    turCtx.fillStyle = 'rgba(148, 42, 138, 0.24)';
    turCtx.beginPath();
    turCtx.ellipse(x, 108 + (rand() - 0.5) * 26, 8 + rand() * 16, 12 + rand() * 18, 0, 0, Math.PI * 2);
    turCtx.fill();
  }
  const turnipSkin = new THREE.CanvasTexture(turC);
  turnipSkin.colorSpace = THREE.SRGBColorSpace;
  turnipSkin.wrapS = THREE.RepeatWrapping;

  // 4. Heirloom Red Tomato — deep glossy crimson with delicate golden shoulder speckles
  const [tomC, tomCtx] = makeCanvas(256, 256);
  const tomG = tomCtx.createLinearGradient(0, 0, 0, 256);
  tomG.addColorStop(0, '#992c14');
  tomG.addColorStop(0.16, '#cc2218');
  tomG.addColorStop(0.6, '#e62a1e');
  tomG.addColorStop(1, '#b81a12');
  tomCtx.fillStyle = tomG;
  tomCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 180; i++) {
    tomCtx.fillStyle =
      rand() > 0.5 ? 'rgba(255, 168, 120, 0.14)' : 'rgba(130, 14, 10, 0.16)';
    tomCtx.beginPath();
    tomCtx.arc(rand() * 256, rand() * 256, 1.5 + rand() * 5, 0, Math.PI * 2);
    tomCtx.fill();
  }
  const tomatoSkin = new THREE.CanvasTexture(tomC);
  tomatoSkin.colorSpace = THREE.SRGBColorSpace;
  tomatoSkin.wrapS = THREE.RepeatWrapping;

  // 5. Crisp Sweet Leek — pearlescent ivory root rising into celadon & emerald vertical fibrous ribs
  const [leeC, leeCtx] = makeCanvas(256, 256);
  const leeG = leeCtx.createLinearGradient(0, 0, 0, 256);
  leeG.addColorStop(0, '#2c6c31');
  leeG.addColorStop(0.28, '#5ea24d');
  leeG.addColorStop(0.55, '#c2dca2');
  leeG.addColorStop(0.8, '#f4f6ea');
  leeG.addColorStop(1, '#e8e6d2');
  leeCtx.fillStyle = leeG;
  leeCtx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 4) {
    leeCtx.strokeStyle = x % 8 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(34,74,28,0.14)';
    leeCtx.lineWidth = 1.3;
    leeCtx.beginPath();
    leeCtx.moveTo(x, 0);
    leeCtx.lineTo(x, 256);
    leeCtx.stroke();
  }
  const leekSkin = new THREE.CanvasTexture(leeC);
  leekSkin.colorSpace = THREE.SRGBColorSpace;
  leekSkin.wrapS = THREE.RepeatWrapping;

  return { carrotSkin, pumpkinSkin, turnipSkin, tomatoSkin, leekSkin };
}

function createSoftMoteTexture(): THREE.CanvasTexture {
  const size = 64;
  const [canvas, ctx] = makeCanvas(size, size);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255, 252, 232, 1)');
  g.addColorStop(0.3, 'rgba(255, 238, 178, 0.85)');
  g.addColorStop(0.65, 'rgba(255, 218, 130, 0.22)');
  g.addColorStop(1, 'rgba(255, 218, 130, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createPetalSpriteTexture(): THREE.CanvasTexture {
  const size = 64;
  const [canvas, ctx] = makeCanvas(size, size);
  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(32, 8);
  ctx.bezierCurveTo(52, 16, 54, 44, 32, 56);
  ctx.bezierCurveTo(10, 44, 12, 16, 32, 8);
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/** Build the complete procedural PBR texture suite for the Fiji jungle world */
export function createFijiTextures(): FijiTextureSet {
  const terrainMacro = createTerrainMacroMaps();
  const terrainDetailNormal = createTerrainDetailNormalMap();
  const palmBark = createPalmBarkMaps();
  const hardwoodBark = createHardwoodBarkMaps();
  const rock = createRockMaps();
  const veg = createVegetableTextures();

  return {
    terrainAlbedo: terrainMacro.albedo,
    terrainRoughness: terrainMacro.roughness,
    terrainDetailNormal,
    palmBarkMap: palmBark.map,
    palmBarkBump: palmBark.bump,
    hardwoodBarkMap: hardwoodBark.map,
    hardwoodBarkBump: hardwoodBark.bump,
    palmFrondMap: createPalmFrondTexture(),
    canopyClusterMap: createCanopyLeafClusterTexture(),
    fernFrondMap: createFernFrondTexture(),
    monsteraLeafMap: createMonsteraLeafTexture(),
    hibiscusBushMap: createHibiscusBushTexture(true),
    hibiscusPlainMap: createHibiscusBushTexture(false),
    rockMap: rock.map,
    rockBump: rock.bump,
    ...veg,
    softMoteMap: createSoftMoteTexture(),
    petalSpriteMap: createPetalSpriteTexture(),
  };
}
