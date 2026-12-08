import * as THREE from 'three';
import {
  AdventDayConfig,
  BOARD_HEIGHT,
  BOARD_WIDTH,
  FLAP_HEIGHT,
  FLAP_WIDTH,
  FlapMotif,
  ODD_DAYS,
  getFlapCenter,
} from './calendarConfig';

/** Simple deterministic PRNG (Mulberry32) so textures look organic yet reproducible */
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

/** Paint fine cotton-paper fiber grain onto a canvas context */
function drawPaperGrain(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  seed: number,
  alpha = 0.045,
): void {
  const rand = mulberry32(seed);
  // Subtle speckled tooth
  for (let i = 0; i < (w * h) / 140; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 0.5 + rand() * 1.4;
    const bright = rand() > 0.5;
    ctx.fillStyle = bright
      ? `rgba(255, 248, 232, ${alpha * (0.4 + rand() * 0.8)})`
      : `rgba(10, 12, 14, ${alpha * (0.4 + rand() * 0.8)})`;
    ctx.fillRect(x, y, r, r);
  }
  // Hairline cotton fibers
  ctx.lineWidth = 0.7;
  for (let i = 0; i < (w * h) / 2600; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const len = 4 + rand() * 11;
    const ang = rand() * Math.PI * 2;
    ctx.strokeStyle =
      rand() > 0.45
        ? `rgba(255, 245, 224, ${alpha * 0.65})`
        : `rgba(20, 16, 12, ${alpha * 0.55})`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }
}

/** Shared high-resolution matte cardstock bump texture */
export function createPaperBumpTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(88421);

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 16000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const v = Math.floor(96 + rand() * 64);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 1 + rand() * 2, 1 + rand() * 2);
  }

  ctx.lineWidth = 0.9;
  for (let i = 0; i < 480; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 6 + rand() * 16;
    const a = rand() * Math.PI * 2;
    const v = rand() > 0.5 ? 168 : 88;
    ctx.strokeStyle = `rgba(${v},${v},${v},0.45)`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/** Draw subtle botanical / celestial vector motif inside each flap */
function drawMotif(
  ctx: CanvasRenderingContext2D,
  motif: FlapMotif,
  cx: number,
  cy: number,
  scale: number,
  color: string,
  highlight: boolean,
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = highlight ? 2.4 : 1.7;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.globalAlpha = highlight ? 0.55 : 0.28;

  switch (motif) {
    case 'flame': {
      // Iconic stylized multi-tongue flame emblem echoing the Survivor puzzle
      ctx.beginPath();
      ctx.moveTo(0, -48);
      ctx.bezierCurveTo(18, -28, 12, -10, 20, -2);
      ctx.bezierCurveTo(22, -18, 34, -22, 32, -6);
      ctx.bezierCurveTo(42, 4, 40, 26, 20, 38);
      ctx.bezierCurveTo(8, 44, -8, 44, -20, 38);
      ctx.bezierCurveTo(-40, 26, -42, 4, -30, -8);
      ctx.bezierCurveTo(-28, -22, -18, -18, -16, -2);
      ctx.bezierCurveTo(-18, -22, -10, -34, 0, -48);
      ctx.stroke();
      ctx.globalAlpha = 0.22;
      ctx.fill();
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.bezierCurveTo(14, 0, 18, 22, 0, 32);
      ctx.bezierCurveTo(-18, 22, -14, 0, 0, -18);
      ctx.stroke();
      break;
    }
    case 'palm': {
      // Graceful curving Fiji coconut palm & sunlit frond crest
      ctx.beginPath();
      ctx.moveTo(-4, 44);
      ctx.quadraticCurveTo(-10, 12, 2, -16);
      ctx.moveTo(4, 44);
      ctx.quadraticCurveTo(-2, 12, 6, -16);
      ctx.stroke();
      // Subtle horizon arc underneath palm
      ctx.beginPath();
      ctx.arc(0, 44, 28, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      // Six arching tropical palm fronds radiating from crown (4, -16)
      const fronds: ReadonlyArray<readonly [number, number, number, number]> = [
        [-18, -38, -42, -26],
        [-22, -20, -44, -2],
        [-8, -44, 10, -48],
        [24, -40, 44, -26],
        [28, -22, 46, -2],
        [18, -10, 32, 10],
      ];
      for (const [cx1, cy1, ex, ey] of fronds) {
        ctx.beginPath();
        ctx.moveTo(4, -16);
        ctx.quadraticCurveTo(cx1, cy1, ex, ey);
        ctx.stroke();
      }
      ctx.globalAlpha = highlight ? 0.35 : 0.18;
      ctx.beginPath();
      ctx.arc(1, -13, 3.8, 0, Math.PI * 2);
      ctx.arc(8, -12, 3.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'balance': {
      // Survivor Foot-Balance Beam emblem: narrow horizontal rail, balanced center sphere & sunset waves
      ctx.beginPath();
      ctx.moveTo(-40, 6);
      ctx.lineTo(40, 6);
      ctx.moveTo(-36, 12);
      ctx.lineTo(36, 12);
      ctx.stroke();

      // Two outer standing beam supports
      ctx.beginPath();
      ctx.moveTo(-36, 12);
      ctx.lineTo(-36, 36);
      ctx.moveTo(36, 12);
      ctx.lineTo(36, 36);
      ctx.moveTo(-44, 36);
      ctx.lineTo(-28, 36);
      ctx.moveTo(28, 36);
      ctx.lineTo(44, 36);
      ctx.stroke();

      // Balanced Survivor challenge sphere perched at center
      ctx.beginPath();
      ctx.arc(0, -10, 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = highlight ? 0.25 : 0.14;
      ctx.fill();
      ctx.globalAlpha = highlight ? 0.6 : 0.3;

      // Subtle horizon sunset halo & rays above the balanced ball
      ctx.beginPath();
      ctx.arc(0, -10, 26, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      for (const a of [-0.65, 0, 0.65]) {
        ctx.beginPath();
        ctx.moveTo(Math.sin(a) * 31, -10 - Math.cos(a) * 31);
        ctx.lineTo(Math.sin(a) * 39, -10 - Math.cos(a) * 39);
        ctx.stroke();
      }
      break;
    }
    case 'blocks': {
      // Three stacked wooden letter blocks slightly staggered on a stage pedestal
      ctx.beginPath();
      ctx.moveTo(-36, 36);
      ctx.lineTo(36, 36);
      ctx.moveTo(-28, 42);
      ctx.lineTo(28, 42);
      ctx.stroke();

      const boxes: ReadonlyArray<readonly [number, number, number, number]> = [
        [-22, 12, 44, 22],
        [-18, -12, 40, 22],
        [-21, -36, 38, 22],
      ];
      for (const [bx, by, bw, bh] of boxes) {
        ctx.strokeRect(bx, by, bw, bh);
        ctx.globalAlpha = highlight ? 0.16 : 0.08;
        ctx.fillRect(bx, by, bw, bh);
        ctx.globalAlpha = highlight ? 0.55 : 0.28;
      }
      // Subtle crane line dropping toward top block
      ctx.beginPath();
      ctx.moveTo(-2, -48);
      ctx.lineTo(-2, -36);
      ctx.stroke();
      break;
    }
    case 'compass': {
      ctx.beginPath();
      ctx.arc(0, 0, 36, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 2);
        ctx.beginPath();
        ctx.moveTo(0, -42);
        ctx.lineTo(7, 0);
        ctx.lineTo(0, 42);
        ctx.lineTo(-7, 0);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }
      break;
    }
    case 'pine': {
      ctx.beginPath();
      ctx.moveTo(0, -44);
      ctx.lineTo(24, -10);
      ctx.lineTo(10, -10);
      ctx.lineTo(30, 14);
      ctx.lineTo(14, 14);
      ctx.lineTo(36, 36);
      ctx.lineTo(-36, 36);
      ctx.lineTo(-14, 14);
      ctx.lineTo(-30, 14);
      ctx.lineTo(-10, -10);
      ctx.lineTo(-24, -10);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 36);
      ctx.lineTo(0, 46);
      ctx.stroke();
      break;
    }
    case 'crescent': {
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0.35 * Math.PI, 1.65 * Math.PI, false);
      ctx.arc(14, -4, 27, 1.52 * Math.PI, 0.48 * Math.PI, true);
      ctx.closePath();
      ctx.stroke();
      drawMiniStar(ctx, 20, -18, 6);
      drawMiniStar(ctx, 28, 6, 4);
      break;
    }
    case 'snowflake': {
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -40);
        ctx.moveTo(0, -22);
        ctx.lineTo(-9, -30);
        ctx.moveTo(0, -22);
        ctx.lineTo(9, -30);
        ctx.moveTo(0, -12);
        ctx.lineTo(-6, -18);
        ctx.moveTo(0, -12);
        ctx.lineTo(6, -18);
        ctx.stroke();
        ctx.restore();
      }
      break;
    }
    case 'lantern': {
      ctx.beginPath();
      ctx.moveTo(-14, -30);
      ctx.lineTo(14, -30);
      ctx.lineTo(24, -14);
      ctx.lineTo(20, 26);
      ctx.lineTo(-20, 26);
      ctx.lineTo(-24, -14);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -36, 6, Math.PI, 0);
      ctx.moveTo(-14, 34);
      ctx.lineTo(14, 34);
      ctx.moveTo(0, -22);
      ctx.lineTo(0, 20);
      ctx.stroke();
      break;
    }
    case 'mountain': {
      ctx.beginPath();
      ctx.moveTo(-42, 30);
      ctx.lineTo(-10, -26);
      ctx.lineTo(12, 10);
      ctx.lineTo(24, -10);
      ctx.lineTo(44, 30);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-21, -6);
      ctx.lineTo(-10, 4);
      ctx.lineTo(0, -8);
      ctx.stroke();
      break;
    }
    case 'star': {
      drawMiniStar(ctx, 0, 0, 40);
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'feather': {
      ctx.beginPath();
      ctx.moveTo(-28, 36);
      ctx.quadraticCurveTo(-8, -14, 30, -36);
      ctx.moveTo(-20, 26);
      ctx.bezierCurveTo(-36, -6, -8, -32, 30, -36);
      ctx.bezierCurveTo(28, 2, 4, 28, -20, 26);
      ctx.stroke();
      break;
    }
    case 'hourglass': {
      ctx.beginPath();
      ctx.moveTo(-24, -34);
      ctx.lineTo(24, -34);
      ctx.moveTo(-24, 34);
      ctx.lineTo(24, 34);
      ctx.moveTo(-18, -34);
      ctx.bezierCurveTo(-18, -4, 0, -2, 0, 0);
      ctx.bezierCurveTo(0, 2, 18, 4, 18, 34);
      ctx.moveTo(18, -34);
      ctx.bezierCurveTo(18, -4, 0, -2, 0, 0);
      ctx.bezierCurveTo(0, 2, -18, 4, -18, 34);
      ctx.stroke();
      break;
    }
    case 'aurora': {
      for (let j = -1; j <= 1; j++) {
        ctx.beginPath();
        ctx.moveTo(-40, 18 + j * 10);
        ctx.bezierCurveTo(-16, -28 + j * 8, 12, 26 + j * 8, 40, -18 + j * 10);
        ctx.stroke();
      }
      break;
    }
    case 'crown': {
      ctx.beginPath();
      ctx.moveTo(-34, 24);
      ctx.lineTo(-38, -14);
      ctx.lineTo(-16, 4);
      ctx.lineTo(0, -30);
      ctx.lineTo(16, 4);
      ctx.lineTo(38, -14);
      ctx.lineTo(34, 24);
      ctx.closePath();
      ctx.stroke();
      drawMiniStar(ctx, 0, -38, 6);
      break;
    }
  }
  ctx.restore();
}

function drawMiniStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.26;
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();
}

/** Main thick evergreen storybook Advent Calendar board front texture */
export function createBoardFrontTexture(): THREE.CanvasTexture {
  const width = 2048;
  const height = Math.round((width * BOARD_HEIGHT) / BOARD_WIDTH);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(202612);

  // Rich alpine midnight-spruce velvet cardstock base gradient
  const grad = ctx.createRadialGradient(
    width * 0.5,
    height * 0.32,
    width * 0.08,
    width * 0.5,
    height * 0.5,
    width * 0.72,
  );
  grad.addColorStop(0, '#1e3e39');
  grad.addColorStop(0.55, '#132a27');
  grad.addColorStop(1, '#0c1c1a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative diagonal cross-hatch foil texture
  ctx.save();
  ctx.strokeStyle = 'rgba(232, 198, 126, 0.035)';
  ctx.lineWidth = 1;
  const step = 48;
  for (let x = -height; x < width + height; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + height, height);
    ctx.moveTo(x + height, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  ctx.restore();

  // Scattered soft gold constellations & snow dots
  for (let i = 0; i < 190; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const r = 0.8 + rand() * 2.4;
    ctx.fillStyle = `rgba(245, 217, 152, ${0.14 + rand() * 0.35})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 18; i++) {
    const x = 90 + rand() * (width - 180);
    const y = 70 + rand() * (height - 140);
    ctx.save();
    ctx.strokeStyle = `rgba(243, 209, 134, ${0.22 + rand() * 0.25})`;
    ctx.lineWidth = 1.4;
    drawMiniStar(ctx, x, y, 7 + rand() * 9);
    ctx.restore();
  }

  // Ornate double gold-foil perimeter border
  const m1 = 36;
  const m2 = 52;
  const goldGrad = ctx.createLinearGradient(0, 0, width, height);
  goldGrad.addColorStop(0, '#d9ad5b');
  goldGrad.addColorStop(0.3, '#f7dfa0');
  goldGrad.addColorStop(0.65, '#c99846');
  goldGrad.addColorStop(1, '#f3d58c');

  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 4;
  ctx.strokeRect(m1, m1, width - m1 * 2, height - m1 * 2);

  ctx.lineWidth = 1.6;
  ctx.strokeRect(m2, m2, width - m2 * 2, height - m2 * 2);

  // Corner botanical flourishes
  const corners = [
    [m2, m2, 1, 1],
    [width - m2, m2, -1, 1],
    [m2, height - m2, 1, -1],
    [width - m2, height - m2, -1, -1],
  ];
  for (const [cx, cy, sx, sy] of corners) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sx, sy);
    ctx.strokeStyle = goldGrad;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, 44);
    ctx.quadraticCurveTo(10, 10, 44, 0);
    ctx.moveTo(0, 26);
    ctx.quadraticCurveTo(14, 14, 26, 0);
    ctx.stroke();
    ctx.fillStyle = '#f4d996';
    ctx.beginPath();
    ctx.arc(14, 14, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Header typography engraved in gold foil
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Flanking laurel dividers
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(width * 0.21, 118);
  ctx.lineTo(width * 0.325, 118);
  ctx.moveTo(width * 0.675, 118);
  ctx.lineTo(width * 0.79, 118);
  ctx.stroke();

  drawMiniStar(ctx, width * 0.34, 118, 9);
  drawMiniStar(ctx, width * 0.66, 118, 9);

  ctx.font = '600 22px "Avenir Next", "SF Pro Rounded", sans-serif';
  ctx.fillStyle = 'rgba(244, 215, 148, 0.78)';
  ctx.fillText('T W E L V E   O D D   D A Y S   O F', width * 0.5, 86);

  ctx.font = '700 66px "Iowan Old Style", "Palatino Linotype", Georgia, serif';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = goldGrad;
  ctx.fillText('ADVENT PORTALS', width * 0.5, 134);
  ctx.restore();

  // Foil trim rings & subtle shadow frames around every window aperture
  const pxPerUnitX = width / BOARD_WIDTH;
  const pxPerUnitY = height / BOARD_HEIGHT;

  for (const cfg of ODD_DAYS) {
    const center = getFlapCenter(cfg.col, cfg.row);
    const cx = (center.x + BOARD_WIDTH / 2) * pxPerUnitX;
    const cy = (BOARD_HEIGHT / 2 - center.y) * pxPerUnitY;
    const fw = FLAP_WIDTH * pxPerUnitX;
    const fh = FLAP_HEIGHT * pxPerUnitY;
    const x0 = cx - fw / 2;
    const y0 = cy - fh / 2;

    // Soft halo outside window for Day 1 so it warmly beckons
    if (cfg.hasWorld) {
      const glow = ctx.createRadialGradient(cx, cy, fw * 0.35, cx, cy, fw * 0.74);
      glow.addColorStop(0, 'rgba(255, 148, 56, 0.24)');
      glow.addColorStop(1, 'rgba(255, 148, 56, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(x0 - 60, y0 - 60, fw + 120, fh + 120);
    }

    // Outer recessed gold bezel line
    ctx.strokeStyle = cfg.hasWorld ? 'rgba(255, 214, 128, 0.85)' : 'rgba(232, 198, 126, 0.42)';
    ctx.lineWidth = cfg.hasWorld ? 3.2 : 2;
    ctx.strokeRect(x0 - 11, y0 - 11, fw + 22, fh + 22);

    // Subtle embossed crease dashed mark along the left hinge edge
    ctx.save();
    ctx.strokeStyle = 'rgba(248, 224, 168, 0.25)';
    ctx.setLineDash([6, 8]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x0 - 5, y0 - 4);
    ctx.lineTo(x0 - 5, y0 + fh + 4);
    ctx.stroke();
    ctx.restore();

    // Small engraved caption under Day 1
    if (cfg.hasWorld) {
      ctx.save();
      ctx.font = '600 16px "Avenir Next", sans-serif';
      ctx.fillStyle = 'rgba(255, 219, 140, 0.88)';
      ctx.textAlign = 'center';
      ctx.fillText('✦  TEAR TO ENTER  ✦', cx, y0 + fh + 28);
      ctx.restore();
    }
  }

  // Tactile paper tooth over the entire board
  drawPaperGrain(ctx, width, height, 4242, 0.04);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/** Generate front cardstock texture for a single odd-numbered Advent flap */
export function createFlapFrontTexture(cfg: AdventDayConfig): THREE.CanvasTexture {
  const w = 512;
  const h = Math.round((w * FLAP_HEIGHT) / FLAP_WIDTH);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Rich dyed cotton-cardstock base with soft vignette
  ctx.fillStyle = cfg.cardColor;
  ctx.fillRect(0, 0, w, h);

  const vig = ctx.createRadialGradient(w * 0.48, h * 0.42, w * 0.12, w * 0.5, h * 0.5, w * 0.74);
  vig.addColorStop(0, 'rgba(255, 240, 210, 0.14)');
  vig.addColorStop(0.65, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(0, 0, 0, 0.34)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  // Inner subtle geometric frame lines
  ctx.strokeStyle = cfg.cardAccent;
  ctx.globalAlpha = cfg.hasWorld ? 0.82 : 0.55;
  ctx.lineWidth = 3.2;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  ctx.globalAlpha = cfg.hasWorld ? 0.48 : 0.3;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(30, 30, w - 60, h - 60);

  // Corner diamonds
  const cs = [
    [20, 20],
    [w - 20, 20],
    [20, h - 20],
    [w - 20, h - 20],
  ];
  ctx.globalAlpha = 0.72;
  ctx.fillStyle = cfg.cardAccent;
  for (const [cx, cy] of cs) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 6);
    ctx.lineTo(cx + 6, cy);
    ctx.lineTo(cx, cy + 6);
    ctx.lineTo(cx - 6, cy);
    ctx.closePath();
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Decorative background emblem
  drawMotif(ctx, cfg.motif, w * 0.5, h * 0.51, 2.35, cfg.cardAccent, cfg.hasWorld);

  // Tiny "DECEMBER" eyebrow
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 17px "Avenir Next", sans-serif';
  ctx.fillStyle = cfg.cardAccent;
  ctx.globalAlpha = 0.76;
  ctx.fillText(cfg.hasWorld ? '✦  DEC  ✦' : 'DEC', w * 0.5, h * 0.22);

  // Embossed gold-foil odd day numeral
  const foilGrad = ctx.createLinearGradient(w * 0.32, h * 0.28, w * 0.68, h * 0.76);
  if (cfg.hasWorld) {
    foilGrad.addColorStop(0, '#fff2c2');
    foilGrad.addColorStop(0.45, '#f5c767');
    foilGrad.addColorStop(1, '#d9932b');
  } else {
    foilGrad.addColorStop(0, '#fff6df');
    foilGrad.addColorStop(0.5, cfg.cardAccent);
    foilGrad.addColorStop(1, '#b99352');
  }

  ctx.save();
  ctx.globalAlpha = 1;
  ctx.font = '700 156px "Iowan Old Style", "Palatino Linotype", Georgia, serif';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.48)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = foilGrad;
  ctx.fillText(String(cfg.day), w * 0.5, h * 0.56);
  ctx.restore();

  // Left vertical crease score line (the paper hinge!)
  ctx.save();
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.32)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(8, 0);
  ctx.lineTo(8, h);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 240, 210, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(11, 0);
  ctx.lineTo(11, h);
  ctx.stroke();
  ctx.restore();

  // Authentic die-cut perforation slits along all four tearable edges!
  ctx.save();
  ctx.strokeStyle = 'rgba(12, 8, 6, 0.72)';
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  ctx.setLineDash([12, 11]);
  ctx.beginPath();
  // Top tear edge
  ctx.moveTo(8, 4);
  ctx.lineTo(w - 4, 4);
  // Right tear edge
  ctx.lineTo(w - 4, h - 4);
  // Bottom tear edge
  ctx.lineTo(8, h - 4);
  // Final left release perforation seam
  ctx.lineTo(8, 4);
  ctx.stroke();

  // Tiny pale paper-core highlight just inside each perforation cut
  ctx.strokeStyle = 'rgba(255, 244, 224, 0.34)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(11, 7.5);
  ctx.lineTo(w - 7.5, 7.5);
  ctx.lineTo(w - 7.5, h - 7.5);
  ctx.lineTo(11, h - 7.5);
  ctx.lineTo(11, 7.5);
  ctx.stroke();
  ctx.restore();

  // Tactile finger-pull crescent notch & tiny peel chevron on the right edge
  ctx.save();
  const ny = h * 0.5;
  ctx.fillStyle = 'rgba(10, 8, 6, 0.42)';
  ctx.beginPath();
  ctx.arc(w + 2, ny, 24, Math.PI * 0.5, Math.PI * 1.5);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = cfg.hasWorld ? 'rgba(255, 232, 168, 0.85)' : 'rgba(244, 225, 185, 0.48)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(w + 2, ny, 24, Math.PI * 0.54, Math.PI * 1.46);
  ctx.stroke();

  // Subtle folded-corner cue triangle at top-right on Day 1
  if (cfg.hasWorld) {
    ctx.fillStyle = 'rgba(255, 228, 160, 0.2)';
    ctx.beginPath();
    ctx.moveTo(w - 50, 4);
    ctx.lineTo(w - 4, 4);
    ctx.lineTo(w - 4, 50);
    ctx.closePath();
    ctx.fill();
  }

  // Tiny pull chevron pointing left
  ctx.strokeStyle = cfg.hasWorld ? '#ffe8ad' : 'rgba(255, 242, 212, 0.65)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(w - 30, ny - 9);
  ctx.lineTo(w - 40, ny);
  ctx.lineTo(w - 30, ny + 9);
  ctx.stroke();
  ctx.restore();

  // Tactile paper grain
  drawPaperGrain(ctx, w, h, cfg.seed * 17, 0.055);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/** Generate warm raw uncoated cream/kraft cardboard backing texture seen when a flap curls open */
export function createFlapBackTexture(cfg: AdventDayConfig): THREE.CanvasTexture {
  const w = 512;
  const h = Math.round((w * FLAP_HEIGHT) / FLAP_WIDTH);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(cfg.seed * 97 + 13);

  // Warm raw fibrous kraft / cream paperboard stock
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#e8dcc4');
  bg.addColorStop(0.5, '#dfd0b4');
  bg.addColorStop(1, '#d3c1a1');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle kraft pulp flecks
  for (let i = 0; i < 900; i++) {
    const x = rand() * w;
    const y = rand() * h;
    ctx.fillStyle =
      rand() > 0.35
        ? `rgba(138, 108, 72, ${0.06 + rand() * 0.12})`
        : `rgba(255, 250, 238, ${0.12 + rand() * 0.14})`;
    ctx.fillRect(x, y, 1 + rand() * 2.5, 0.8 + rand() * 1.6);
  }

  // Faint vintage printed back-side stamp & border
  ctx.strokeStyle = 'rgba(130, 98, 66, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, w - 52, h - 52);

  // Raw bright white-cream deckled torn border band along the 3 tearable sides
  ctx.fillStyle = 'rgba(250, 245, 234, 0.72)';
  ctx.fillRect(0, 0, w, 14);
  ctx.fillRect(0, h - 14, w, 14);
  ctx.fillRect(w - 14, 0, 14, h);

  // Subtle crease fiber stress lines along left fold edge
  ctx.strokeStyle = 'rgba(105, 82, 58, 0.28)';
  for (let i = 0; i < 6; i++) {
    ctx.lineWidth = 1 + (i === 2 ? 1.5 : 0);
    ctx.beginPath();
    ctx.moveTo(6 + i * 2.4, 0);
    ctx.lineTo(6 + i * 2.4, h);
    ctx.stroke();
  }

  // Printed miniature poem/stamp on the inside of the torn flap
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(108, 78, 52, 0.5)';
  ctx.font = 'italic 22px "Iowan Old Style", Georgia, serif';
  ctx.fillText(`Day ${cfg.day}`, w * 0.5, h * 0.42);
  ctx.font = '500 14px "Avenir Next", sans-serif';
  ctx.fillStyle = 'rgba(116, 86, 58, 0.46)';
  ctx.fillText(cfg.flapBackLabel ?? (cfg.hasWorld ? 'STEP INSIDE' : 'SEALED FOR SOON'), w * 0.5, h * 0.54);
  drawMotif(ctx, cfg.motif, w * 0.5, h * 0.5, 1.35, 'rgba(120, 88, 58, 0.55)', false);
  ctx.restore();

  drawPaperGrain(ctx, w, h, cfg.seed * 31, 0.06);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** Soft dark gradient shadow texture that sweeps behind a peeling paper flap */
export function createFlapShadowTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, 'rgba(6, 8, 10, 0.72)');
  grad.addColorStop(0.25, 'rgba(6, 8, 10, 0.45)');
  grad.addColorStop(0.65, 'rgba(6, 8, 10, 0.14)');
  grad.addColorStop(1, 'rgba(6, 8, 10, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/** Soft circular radial bokeh texture so Three.js Points render as round glowing motes instead of squares */
export function createSoftGlowSpriteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.28, 'rgba(255, 255, 255, 0.88)');
  grad.addColorStop(0.62, 'rgba(255, 240, 210, 0.25)');
  grad.addColorStop(1, 'rgba(255, 240, 210, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

