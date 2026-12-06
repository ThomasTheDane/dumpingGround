import * as THREE from 'three';
import {
  ControlVertex,
  GRID_ASPECT_X,
  GRID_ASPECT_Y,
  INNER_ORANGE_REGIONS,
  INNER_RED_ACCENTS,
  OUTER_FLAME_CONTROLS,
  SECRET_MESSAGE,
  evalMessageCurve,
  sampleFlameContour,
} from './flameGeometryData';

export type FlameColorwayId = 'classic' | 'lavender' | 'amber';

export interface FlameColorway {
  id: FlameColorwayId;
  label: string;
  outerColor: string;
  outerDark: string;
  innerColor: string;
  innerHot: string;
  outlineLip: string;
  standColor: string;
  tenonColor: string;
  sideTint: string;
  textFill: string;
  textStroke: string;
  textGlow: string;
}

/** All three colorways featured directly in the user's reference photograph */
export const FLAME_COLORWAYS: Readonly<Record<FlameColorwayId, FlameColorway>> = {
  classic: {
    id: 'classic',
    label: 'Classic Flame',
    outerColor: '#ad0c14',
    outerDark: '#7c060c',
    innerColor: '#fa6a0f',
    innerHot: '#ff8724',
    outlineLip: '#520307',
    standColor: '#c20e15',
    tenonColor: '#fa6e14',
    sideTint: '#8e1312',
    textFill: '#fff2cc',
    textStroke: '#4c0508',
    textGlow: '#ffcf6b',
  },
  lavender: {
    id: 'lavender',
    label: 'Lavender Flame',
    outerColor: '#8d6cc8',
    outerDark: '#6b4ca6',
    innerColor: '#dfa6d4',
    innerHot: '#ecc0e4',
    outlineLip: '#4c327a',
    standColor: '#8f6dca',
    tenonColor: '#dfa6d4',
    sideTint: '#7252ab',
    textFill: '#fff8ec',
    textStroke: '#382061',
    textGlow: '#f9d8ff',
  },
  amber: {
    id: 'amber',
    label: 'Solar Amber',
    outerColor: '#f5be0b',
    outerDark: '#d69c00',
    innerColor: '#ea520a',
    innerHot: '#ff6e1a',
    outlineLip: '#8a2b02',
    standColor: '#f5c009',
    tenonColor: '#ea520a',
    sideTint: '#c97e0a',
    textFill: '#fff9e6',
    textStroke: '#661a00',
    textGlow: '#ffe078',
  },
};

export interface FlameTextureBundle {
  frontMap: THREE.CanvasTexture;
  backMap: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  dispose: () => void;
}

const TEX_W = 1536;
const TEX_H = 1536;

function tracePoly(ctx: CanvasRenderingContext2D, verts: readonly ControlVertex[], steps = 12): void {
  const pts = sampleFlameContour(verts, steps);
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const px = (pts[i][0] / 100) * TEX_W;
    const py = (pts[i][1] / 100) * TEX_H;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

/** Paint fine matte satin 3D-print / carved micro-texture so surfaces catch realistic sheen */
function paintMicroPrintLines(ctx: CanvasRenderingContext2D, alpha: number): void {
  ctx.save();
  ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
  ctx.lineWidth = 1;
  for (let i = -TEX_H; i < TEX_W + TEX_H; i += 5) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i - TEX_H * 0.85, TEX_H);
    ctx.stroke();
  }
  ctx.strokeStyle = `rgba(0, 0, 0, ${alpha * 0.7})`;
  for (let i = -TEX_H + 2; i < TEX_W + TEX_H; i += 5) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i - TEX_H * 0.85, TEX_H);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Draw proportionally spaced curved typography along evalMessageCurve(t).
 * Accounts for non-square texture UV mapping (560:650 photo aspect ratio inside 1:1 texture)
 * so every letter renders undistorted and crisp on the 3D mesh.
 */
function drawCurvedSecretMessage(
  ctx: CanvasRenderingContext2D,
  mode: 'albedo' | 'emissive' | 'bump',
  palette: FlameColorway,
): void {
  const fontSize = 58;
  const font = `700 ${fontSize}px "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, serif`;
  ctx.save();
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Sample arc-length table in true aspect-ratio units so proportional widths place evenly
  const samples = 220;
  const ts: number[] = [];
  const cumLen: number[] = [0];
  let prev = evalMessageCurve(0);
  ts.push(0);
  for (let i = 1; i <= samples; i++) {
    const t = i / samples;
    const cur = evalMessageCurve(t);
    const dx = ((cur.gx - prev.gx) / 100) * GRID_ASPECT_X;
    const dy = ((cur.gy - prev.gy) / 100) * GRID_ASPECT_Y;
    cumLen.push(cumLen[i - 1] + Math.hypot(dx, dy));
    ts.push(t);
    prev = cur;
  }
  const totalWorldArc = cumLen[samples];

  const tAtArc = (target: number): number => {
    const clamped = Math.max(0, Math.min(totalWorldArc, target));
    let lo = 0;
    let hi = samples;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (cumLen[mid] <= clamped) lo = mid;
      else hi = mid;
    }
    const seg = cumLen[hi] - cumLen[lo];
    const f = seg > 0 ? (clamped - cumLen[lo]) / seg : 0;
    return ts[lo] + (ts[hi] - ts[lo]) * f;
  };

  // Measure proportional character widths with airy optical tracking
  const chars = [...SECRET_MESSAGE];
  const trackingPx = 4.2;
  const widths = chars.map((ch) => {
    if (ch === ' ') return fontSize * 0.34;
    return ctx.measureText(ch).width + trackingPx;
  });
  const totalTextPx = widths.reduce((a, b) => a + b, 0);

  // Convert texture X pixel scale compensating for TEX_W mapping GRID_ASPECT_X vs TEX_H mapping GRID_ASPECT_Y
  const aspectRatioScaleX = GRID_ASPECT_Y / GRID_ASPECT_X; // ~1.1607 so characters aren't horizontally squished

  // Keep message centered comfortably along 94% of the curved bottom band
  const usableArc = totalWorldArc * 0.94;
  const startArc = (totalWorldArc - usableArc) * 0.5;

  let cursorPx = 0;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const cw = widths[i];
    const centerFrac = (cursorPx + cw * 0.5) / totalTextPx;
    cursorPx += cw;

    if (ch === ' ') continue;

    const t = tAtArc(startArc + centerFrac * usableArc);
    const { gx, gy, angle } = evalMessageCurve(t);
    const px = (gx / 100) * TEX_W;
    const py = (gy / 100) * TEX_H;

    ctx.save();
    ctx.translate(px, py);
    // Counter-scale horizontal UV squash before rotating so glyphs have exact true proportions in 3D!
    ctx.scale(aspectRatioScaleX, 1);
    ctx.rotate(angle);

    if (mode === 'albedo') {
      // Soft engraved channel shadow behind the inlaid brass/ivory glyph
      ctx.save();
      ctx.shadowColor = 'rgba(20, 2, 2, 0.78)';
      ctx.shadowBlur = 7;
      ctx.shadowOffsetY = 2.5;
      ctx.lineJoin = 'round';
      ctx.lineWidth = 9.5;
      ctx.strokeStyle = palette.textStroke;
      ctx.strokeText(ch, 0, 0);
      ctx.restore();

      // Subtle warm metallic gold-ivory fill gradient per character
      const g = ctx.createLinearGradient(0, -fontSize * 0.45, 0, fontSize * 0.45);
      g.addColorStop(0, '#fffdf5');
      g.addColorStop(0.55, palette.textFill);
      g.addColorStop(1, '#f0c672');
      ctx.fillStyle = g;
      ctx.fillText(ch, 0, 0);

      // Hairline recessed dark inner edge for engraved tactile clarity
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = 'rgba(85, 22, 6, 0.42)';
      ctx.strokeText(ch, 0, 0);
    } else if (mode === 'emissive') {
      // Luminous molten-gold channel glowing along the exact glyphs on completion!
      ctx.shadowColor = palette.textGlow;
      ctx.shadowBlur = 16;
      ctx.fillStyle = palette.textGlow;
      ctx.fillText(ch, 0, 0);
      ctx.shadowBlur = 6;
      ctx.fillStyle = '#fff5d6';
      ctx.fillText(ch, 0, 0);
    } else {
      // Raised inlaid relief height in bump map so lighting catches bevel rims along every letter
      ctx.lineJoin = 'round';
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#383838';
      ctx.strokeText(ch, 0, 0);
      ctx.fillStyle = '#f2f2f2';
      ctx.fillText(ch, 0, 0);
    }

    ctx.restore();
  }

  ctx.restore();
}

/** Paint base two-tone flame graphic shared by front and back maps */
function paintBaseFlameArt(ctx: CanvasRenderingContext2D, palette: FlameColorway): void {
  // Subtle vertical gradient across outer crimson base matching ambient upward firelight
  const outerGrad = ctx.createLinearGradient(0, TEX_H * 0.04, 0, TEX_H * 0.88);
  outerGrad.addColorStop(0, palette.outerColor);
  outerGrad.addColorStop(0.7, palette.outerColor);
  outerGrad.addColorStop(1, palette.outerDark);
  ctx.fillStyle = outerGrad;
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  // Subtle recessed dark lip framing inner orange roaring flames
  const innerGrad = ctx.createLinearGradient(0, TEX_H * 0.08, 0, TEX_H * 0.84);
  innerGrad.addColorStop(0, palette.innerHot);
  innerGrad.addColorStop(0.55, palette.innerColor);
  innerGrad.addColorStop(1, palette.innerHot);

  ctx.save();
  tracePoly(ctx, OUTER_FLAME_CONTROLS, 12);
  ctx.clip();

  for (const region of INNER_ORANGE_REGIONS) {
    tracePoly(ctx, region, 12);
    ctx.fillStyle = innerGrad;
    ctx.fill();
    ctx.lineWidth = 4.2;
    ctx.strokeStyle = palette.outlineLip;
    ctx.globalAlpha = 0.5;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  for (const accent of INNER_RED_ACCENTS) {
    tracePoly(ctx, accent, 10);
    ctx.fillStyle = outerGrad;
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = palette.outlineLip;
    ctx.globalAlpha = 0.45;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Subtle warm top-layer 3D-printed matte sheen lines
  paintMicroPrintLines(ctx, 0.026);
  ctx.restore();
}

/** Build the complete PBR texture bundle (front with message, clean two-tone back, emissive glow, relief bump) */
export function createFlameTextures(colorwayId: FlameColorwayId): FlameTextureBundle {
  const palette = FLAME_COLORWAYS[colorwayId];

  // 1) Front face albedo with engraved bottom secret message
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = TEX_W;
  frontCanvas.height = TEX_H;
  const fCtx = frontCanvas.getContext('2d')!;
  paintBaseFlameArt(fCtx, palette);
  drawCurvedSecretMessage(fCtx, 'albedo', palette);

  // 2) Clean reverse side albedo (so orbiting 360° behind shows crisp two-tone flame art without backwards text)
  const backCanvas = document.createElement('canvas');
  backCanvas.width = TEX_W;
  backCanvas.height = TEX_H;
  const bCtx = backCanvas.getContext('2d')!;
  paintBaseFlameArt(bCtx, palette);

  // 3) Emissive map for illuminating "let's make a game together!" in molten gold
  const emCanvas = document.createElement('canvas');
  emCanvas.width = TEX_W;
  emCanvas.height = TEX_H;
  const eCtx = emCanvas.getContext('2d')!;
  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, TEX_W, TEX_H);
  // Subtle warm inner heart ember glow
  const coreGlow = eCtx.createRadialGradient(
    TEX_W * 0.48,
    TEX_H * 0.62,
    TEX_W * 0.05,
    TEX_W * 0.48,
    TEX_H * 0.62,
    TEX_W * 0.36,
  );
  coreGlow.addColorStop(0, 'rgba(255, 110, 24, 0.22)');
  coreGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  eCtx.fillStyle = coreGlow;
  eCtx.fillRect(0, 0, TEX_W, TEX_H);
  drawCurvedSecretMessage(eCtx, 'emissive', palette);

  // 4) Relief bump map echoing raised 2-color height step + 3D-print grain + engraved letters
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = TEX_W;
  bumpCanvas.height = TEX_H;
  const uCtx = bumpCanvas.getContext('2d')!;
  uCtx.fillStyle = '#9c9c9c';
  uCtx.fillRect(0, 0, TEX_W, TEX_H);
  for (const region of INNER_ORANGE_REGIONS) {
    tracePoly(uCtx, region, 10);
    uCtx.fillStyle = '#7c7c7c';
    uCtx.fill();
    uCtx.lineWidth = 4;
    uCtx.strokeStyle = '#505050';
    uCtx.stroke();
  }
  for (const accent of INNER_RED_ACCENTS) {
    tracePoly(uCtx, accent, 10);
    uCtx.fillStyle = '#9c9c9c';
    uCtx.fill();
  }
  paintMicroPrintLines(uCtx, 0.09);
  drawCurvedSecretMessage(uCtx, 'bump', palette);

  const frontMap = new THREE.CanvasTexture(frontCanvas);
  frontMap.colorSpace = THREE.SRGBColorSpace;
  frontMap.anisotropy = 8;

  const backMap = new THREE.CanvasTexture(backCanvas);
  backMap.colorSpace = THREE.SRGBColorSpace;
  backMap.anisotropy = 8;

  const emissiveMap = new THREE.CanvasTexture(emCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return {
    frontMap,
    backMap,
    emissiveMap,
    bumpMap,
    dispose: () => {
      frontMap.dispose();
      backMap.dispose();
      emissiveMap.dispose();
      bumpMap.dispose();
    },
  };
}

/** Procedural rich weathered island timber grain texture for the puzzle workbench dais */
export function createWoodTableTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#2d1e15';
  ctx.fillRect(0, 0, size, size);

  // Concentric warm radial wood grain rings
  const cx = size * 0.5;
  const cy = size * 0.5;
  for (let r = 8; r < size * 0.72; r += 6) {
    const shade = Math.sin(r * 0.14) * 0.5 + 0.5;
    ctx.strokeStyle =
      shade > 0.5
        ? `rgba(88, 56, 36, ${0.14 + shade * 0.14})`
        : `rgba(18, 10, 6, ${0.18 + (1 - shade) * 0.12})`;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Subtle plank join strokes across the round table top
  ctx.strokeStyle = 'rgba(12, 7, 4, 0.36)';
  ctx.lineWidth = 3;
  for (let y = 128; y < size; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();
  }

  // Fine dark warm edge vignette
  const vig = ctx.createRadialGradient(cx, cy, size * 0.16, cx, cy, size * 0.52);
  vig.addColorStop(0, 'rgba(255, 178, 92, 0.08)');
  vig.addColorStop(1, 'rgba(6, 4, 3, 0.52)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
