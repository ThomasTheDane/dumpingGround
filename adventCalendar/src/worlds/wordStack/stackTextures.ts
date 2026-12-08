import * as THREE from 'three';

export type WordThemeId = 'silo' | 'traitors' | 'tedlasso';

export interface WordThemePalette {
  id: WordThemeId;
  woodTint: [number, number, number];
  panelColor: string;
  panelDeep: string;
  trimGold: string;
  letterColor: string;
  glowHex: string;
}

export const WORD_THEMES: Record<WordThemeId, WordThemePalette> = {
  // Silo: industrial weathered bronze, warm slate & amber stencil cream
  silo: {
    id: 'silo',
    woodTint: [112, 86, 62],
    panelColor: '#4a433d',
    panelDeep: '#2b2623',
    trimGold: '#d8a65a',
    letterColor: '#f7e6c4',
    glowHex: '#f0b156',
  },
  // Traitors: Scottish castle emerald velvet & antique highland gold
  traitors: {
    id: 'traitors',
    woodTint: [94, 62, 42],
    panelColor: '#164538',
    panelDeep: '#0a241d',
    trimGold: '#e5be6b',
    letterColor: '#ffe9b0',
    glowHex: '#3ec799',
  },
  // TedLasso: AFC Richmond royal blue, pitch gold & warm cream
  tedlasso: {
    id: 'tedlasso',
    woodTint: [132, 92, 54],
    panelColor: '#1e4280',
    panelDeep: '#10244a',
    trimGold: '#f2bf49',
    letterColor: '#fff6de',
    glowHex: '#5ca0ff',
  },
};

export interface StackTextureSet {
  floorAlbedo: THREE.CanvasTexture;
  floorBump: THREE.CanvasTexture;
  floorRoughness: THREE.CanvasTexture;
  oakAlbedo: THREE.CanvasTexture;
  oakBump: THREE.CanvasTexture;
  curtainAlbedo: THREE.CanvasTexture;
  curtainBump: THREE.CanvasTexture;
  brassRoughness: THREE.CanvasTexture;
  blockSideAlbedo: THREE.CanvasTexture;
  blockSideBump: THREE.CanvasTexture;
  softGlowMap: THREE.CanvasTexture;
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

function fbm2D(x: number, y: number, octaves = 3): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    val += valueNoise2D(x * freq, y * freq) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.02;
  }
  return val / norm;
}

function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

function toTex(
  c: HTMLCanvasElement,
  isColor: boolean,
  rx = 1,
  ry = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 8;
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Polished theater-stage dark walnut hardwood plank floor */
function createStageFloorTextures(): {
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

  const plankRows = 8;

  for (let y = 0; y < h; y++) {
    const v = y / h;
    const rowIdx = Math.floor(v * plankRows);
    const rowFrac = (v * plankRows) % 1;
    const seamY = rowFrac < 0.035 || rowFrac > 0.965;
    const rowShift = (rowIdx * 0.37) % 1;

    for (let x = 0; x < w; x++) {
      const u = x / w;
      const colPos = (u * 2 + rowShift) % 1;
      const seamX = colPos < 0.012 || colPos > 0.988;
      const plankSeed = rowIdx * 13.7 + Math.floor(u * 2 + rowShift) * 7.3;

      const grain = Math.sin((rowFrac * 18 + fbm2D(u * 12 + plankSeed, v * 4, 3) * 3.8) * Math.PI) * 0.5 + 0.5;
      const micro = fbm2D(u * 38 + plankSeed, v * 14, 2);
      const toneShift = (hash2(rowIdx, Math.floor(u * 2 + rowShift)) - 0.5) * 24;

      let r = 64 + grain * 24 + (micro - 0.5) * 18 + toneShift;
      let g = 42 + grain * 16 + (micro - 0.5) * 14 + toneShift * 0.7;
      let b = 28 + grain * 10 + (micro - 0.5) * 10 + toneShift * 0.5;
      let bump = 128 + grain * 36 + (micro - 0.5) * 38;
      let rough = 104 + (1 - grain) * 44 + (micro - 0.5) * 28;

      if (seamY || seamX) {
        r *= 0.32;
        g *= 0.32;
        b *= 0.32;
        bump = 32;
        rough = 228;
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
    albedo: toTex(ac, true, 7, 5),
    bump: toTex(bc, false, 7, 5),
    roughness: toTex(rc, false, 7, 5),
  };
}

/** Warm oiled craftsman oak timber for pedestals, gantry beam, and block frames */
function createOakTextures(repeatX = 2, repeatY = 2): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 512;
  const [ac, actx] = makeCanvas(size, size);
  const [bc, bctx] = makeCanvas(size, size);
  const aImg = actx.createImageData(size, size);
  const bImg = bctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const warp = fbm2D(u * 5.2, v * 14.0, 3) * 0.28;
      const rings = Math.sin((u * 30 + warp * 12) * Math.PI) * 0.5 + 0.5;
      const fine = fbm2D(u * 42, v * 8, 2);

      const r = 132 + rings * 36 + (fine - 0.5) * 22;
      const g = 92 + rings * 26 + (fine - 0.5) * 18;
      const b = 54 + rings * 16 + (fine - 0.5) * 12;
      const bump = 116 + rings * 48 + (fine - 0.5) * 44;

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
    albedo: toTex(ac, true, repeatX, repeatY),
    bump: toTex(bc, false, repeatX, repeatY),
  };
}

/** Plush deep burgundy-plum theater velvet drapery texture */
function createCurtainTextures(): {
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
      const fold = Math.sin(u * Math.PI * 10) * 0.5 + 0.5;
      const nap = fbm2D(u * 46, v * 46, 2);
      const r = 46 + fold * 46 + (nap - 0.5) * 14;
      const g = 14 + fold * 14 + (nap - 0.5) * 8;
      const b = 26 + fold * 22 + (nap - 0.5) * 10;
      const bump = 72 + fold * 116 + (nap - 0.5) * 42;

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
    albedo: toTex(ac, true, 4, 1),
    bump: toTex(bc, false, 4, 1),
  };
}

function createBrushedBrassRoughness(): THREE.CanvasTexture {
  const size = 256;
  const [c, ctx] = makeCanvas(size, size);
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const brush = fbm2D((x / size) * 4, (y / size) * 64, 2);
      const v = clampByte(66 + brush * 54);
      const idx = (y * size + x) * 4;
      img.data[idx] = v;
      img.data[idx + 1] = v;
      img.data[idx + 2] = v;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return toTex(c, false, 2, 2);
}

function createSoftGlowMap(): THREE.CanvasTexture {
  const size = 64;
  const [c, ctx] = makeCanvas(size, size);
  const g = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255, 250, 232, 1)');
  g.addColorStop(0.35, 'rgba(255, 224, 152, 0.65)');
  g.addColorStop(1, 'rgba(255, 200, 110, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export const SURVIVOR_FONT_FAMILY = '"Survivant", "Iowan Old Style", "Palatino Linotype", Georgia, serif';

/** Paint crisp carved wooden/enamel letter art using the authentic Survivant font onto canvases */
export function paintLetterBlockFaceCanvases(
  ac: HTMLCanvasElement,
  bc: HTMLCanvasElement,
  letter: string,
  theme: WordThemePalette,
  seed: number,
): void {
  const size = ac.width;
  const actx = ac.getContext('2d')!;
  const bctx = bc.getContext('2d')!;

  actx.clearRect(0, 0, size, size);
  bctx.clearRect(0, 0, size, size);

  // Outer carved hardwood frame
  const baseGrad = actx.createLinearGradient(0, 0, size, size);
  const [wr, wg, wb] = theme.woodTint;
  baseGrad.addColorStop(0, `rgb(${clampByte(wr + 24)}, ${clampByte(wg + 18)}, ${clampByte(wb + 12)})`);
  baseGrad.addColorStop(0.5, `rgb(${wr}, ${wg}, ${wb})`);
  baseGrad.addColorStop(1, `rgb(${clampByte(wr - 22)}, ${clampByte(wg - 18)}, ${clampByte(wb - 14)})`);
  actx.fillStyle = baseGrad;
  actx.fillRect(0, 0, size, size);

  // Fine wood grain lines across frame
  for (let i = 0; i < 65; i++) {
    const y = (i / 65) * size;
    const alpha = 0.04 + hash2(i, seed) * 0.06;
    actx.strokeStyle = i % 2 === 0 ? `rgba(28, 16, 8, ${alpha})` : `rgba(255, 234, 196, ${alpha * 0.6})`;
    actx.lineWidth = 2 + hash2(seed, i) * 3;
    actx.beginPath();
    actx.moveTo(0, y);
    actx.bezierCurveTo(
      size * 0.33,
      y + (hash2(i * 2, seed) - 0.5) * 14,
      size * 0.66,
      y + (hash2(seed, i * 3) - 0.5) * 14,
      size,
      y,
    );
    actx.stroke();
  }

  // Recessed enameled theater medallion inset
  const pad = 34;
  const inner = size - pad * 2;
  const insetGrad = actx.createRadialGradient(
    size * 0.45,
    size * 0.35,
    24,
    size * 0.5,
    size * 0.5,
    inner * 0.72,
  );
  insetGrad.addColorStop(0, theme.panelColor);
  insetGrad.addColorStop(1, theme.panelDeep);

  actx.save();
  actx.beginPath();
  actx.roundRect(pad, pad, inner, inner, 22);
  actx.fillStyle = insetGrad;
  actx.fill();

  // Subtle brushed texture noise inside enamel panel
  for (let i = 0; i < 900; i++) {
    const px = pad + hash2(i + seed * 7, i * 3) * inner;
    const py = pad + hash2(i * 5, i + seed * 11) * inner;
    actx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.045)';
    actx.fillRect(px, py, 3, 2);
  }

  // Double gold leaf bevel inlay border
  actx.strokeStyle = theme.trimGold;
  actx.lineWidth = 6;
  actx.stroke();

  actx.beginPath();
  actx.roundRect(pad + 14, pad + 14, inner - 28, inner - 28, 14);
  actx.strokeStyle = 'rgba(255, 232, 178, 0.35)';
  actx.lineWidth = 2;
  actx.stroke();

  // Subtle corner brass pins
  const pinOff = pad + 26;
  const pinPts: ReadonlyArray<readonly [number, number]> = [
    [pinOff, pinOff],
    [size - pinOff, pinOff],
    [pinOff, size - pinOff],
    [size - pinOff, size - pinOff],
  ];
  actx.fillStyle = theme.trimGold;
  for (const [px, py] of pinPts) {
    actx.beginPath();
    actx.arc(px, py, 5.5, 0, Math.PI * 2);
    actx.fill();
  }

  // Authentic rugged Survivor TV show typeface ("Survivant") carved & gilt-rimmed
  const displayChar = letter;
  const fontSize = displayChar === displayChar.toUpperCase() ? 270 : 254;
  actx.font = `${fontSize}px ${SURVIVOR_FONT_FAMILY}`;
  actx.textAlign = 'center';
  actx.textBaseline = 'middle';

  // Soft carved drop shadow under letter
  actx.fillStyle = 'rgba(0, 0, 0, 0.6)';
  actx.fillText(displayChar, size * 0.5 + 5, size * 0.52 + 8);

  // Subtle metallic highlight bevel
  actx.strokeStyle = theme.trimGold;
  actx.lineWidth = 7;
  actx.lineJoin = 'round';
  actx.strokeText(displayChar, size * 0.5, size * 0.52);

  actx.fillStyle = theme.letterColor;
  actx.fillText(displayChar, size * 0.5, size * 0.52);
  actx.restore();

  // Matching relief bump map (raised outer hardwood frame, recessed panel, embossed Survivant glyph)
  bctx.fillStyle = '#c8c8c8';
  bctx.fillRect(0, 0, size, size);

  bctx.beginPath();
  bctx.roundRect(pad, pad, inner, inner, 22);
  bctx.fillStyle = '#5c5c5c';
  bctx.fill();
  bctx.strokeStyle = '#ececec';
  bctx.lineWidth = 8;
  bctx.stroke();

  bctx.font = `${fontSize}px ${SURVIVOR_FONT_FAMILY}`;
  bctx.textAlign = 'center';
  bctx.textBaseline = 'middle';
  bctx.fillStyle = '#f2f2f2';
  bctx.fillText(displayChar, size * 0.5, size * 0.52);
}

/**
 * Generates crisp high-resolution carved wooden/enamel letter face textures (albedo + bump)
 * for an individual stackable letter block using the Survivant font.
 */
export function createLetterBlockFaceTextures(
  letter: string,
  theme: WordThemePalette,
  seed: number,
): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  albedoCanvas: HTMLCanvasElement;
  bumpCanvas: HTMLCanvasElement;
} {
  const size = 512;
  const [ac] = makeCanvas(size, size);
  const [bc] = makeCanvas(size, size);
  paintLetterBlockFaceCanvases(ac, bc, letter, theme, seed);

  const albedo = new THREE.CanvasTexture(ac);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.anisotropy = 8;
  albedo.needsUpdate = true;

  const bump = new THREE.CanvasTexture(bc);
  bump.anisotropy = 4;
  bump.needsUpdate = true;

  return { albedo, bump, albedoCanvas: ac, bumpCanvas: bc };
}

/** Small brass plaque texture for pedestals I, II, III */
export function createPedestalPlaqueTexture(numeral: string): THREE.CanvasTexture {
  const w = 256;
  const h = 96;
  const [c, ctx] = makeCanvas(w, h);

  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#c89b4b');
  g.addColorStop(0.5, '#efd082');
  g.addColorStop(1, '#9e7330');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#4a3210';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  ctx.font = '700 44px "Iowan Old Style", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#2d1c08';
  ctx.fillText(numeral, w * 0.5, h * 0.53);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createStackTextures(): StackTextureSet {
  const floor = createStageFloorTextures();
  const oak = createOakTextures(2, 2);
  const blockSide = createOakTextures(1, 1);
  const curtain = createCurtainTextures();

  return {
    floorAlbedo: floor.albedo,
    floorBump: floor.bump,
    floorRoughness: floor.roughness,
    oakAlbedo: oak.albedo,
    oakBump: oak.bump,
    curtainAlbedo: curtain.albedo,
    curtainBump: curtain.bump,
    brassRoughness: createBrushedBrassRoughness(),
    blockSideAlbedo: blockSide.albedo,
    blockSideBump: blockSide.bump,
    softGlowMap: createSoftGlowMap(),
  };
}
