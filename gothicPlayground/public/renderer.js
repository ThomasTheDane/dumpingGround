/**
 * High-DPI Tracing Floor, 3D Carved Sandstone Molding & Chartres Stained-Glass Renderer.
 */

import { TAU, extendedLineEndpoints, arcEndpoints } from './geometry.js';

let cachedStonePattern = null;

function getSandstonePattern(ctx) {
  if (cachedStonePattern) return cachedStonePattern;
  const off = document.createElement('canvas');
  off.width = 180;
  off.height = 180;
  const octx = off.getContext('2d');
  octx.fillStyle = '#e4d7c1';
  octx.fillRect(0, 0, 180, 180);

  // Deterministic pseudo-random mineral speckles so sandstone slab looks quarried & warm
  let seed = 4177;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 950; i++) {
    const x = rand() * 180;
    const y = rand() * 180;
    const r = 0.4 + rand() * 1.3;
    octx.fillStyle =
      rand() > 0.48 ? 'rgba(92, 68, 38, 0.065)' : 'rgba(255, 250, 238, 0.14)';
    octx.beginPath();
    octx.arc(x, y, r, 0, TAU);
    octx.fill();
  }
  cachedStonePattern = ctx.createPattern(off, 'repeat');
  return cachedStonePattern;
}

export function createViewport(width, height, zoom = 1, panX = 0, panY = 0) {
  const minDim = Math.min(width, height);
  const scale = minDim * 0.425 * zoom;
  const cx = width * 0.5 + panX;
  const cy = height * 0.5 + panY;
  return {
    width,
    height,
    cx,
    cy,
    scale,
    toScreen(p) {
      return { x: cx + p.x * scale, y: cy - p.y * scale };
    },
    toWorld(sx, sy) {
      return { x: (sx - cx) / scale, y: (cy - sy) / scale };
    },
  };
}

function strokePrimitivePath(ctx, vp, prim) {
  ctx.beginPath();
  if (prim.kind === 'construction-line') {
    const { a, b } = extendedLineEndpoints(prim.p1, prim.p2);
    const sa = vp.toScreen(a);
    const sb = vp.toScreen(b);
    ctx.moveTo(sa.x, sa.y);
    ctx.lineTo(sb.x, sb.y);
  } else if (prim.kind === 'ink-segment') {
    const sa = vp.toScreen(prim.p1);
    const sb = vp.toScreen(prim.p2);
    ctx.moveTo(sa.x, sa.y);
    ctx.lineTo(sb.x, sb.y);
  } else if (prim.kind === 'construction-circle' || prim.kind === 'ink-circle') {
    const sc = vp.toScreen({ x: prim.cx, y: prim.cy });
    ctx.arc(sc.x, sc.y, Math.max(0.5, prim.r * vp.scale), 0, TAU);
  } else if (prim.kind === 'ink-arc') {
    const sc = vp.toScreen({ x: prim.cx, y: prim.cy });
    const ccw = prim.ccw !== false;
    ctx.arc(
      sc.x,
      sc.y,
      Math.max(0.5, prim.r * vp.scale),
      -prim.startAngle,
      -prim.endAngle,
      ccw
    );
  }
}

function drawEpureBackground(ctx, vp) {
  ctx.save();
  ctx.fillStyle = getSandstonePattern(ctx) || '#e4d7c1';
  ctx.fillRect(0, 0, vp.width, vp.height);

  // Subtle sunlit raking vignette across the limestone slab
  const grad = ctx.createRadialGradient(
    vp.width * 0.28,
    vp.height * 0.22,
    vp.scale * 0.1,
    vp.cx,
    vp.cy,
    Math.max(vp.width, vp.height) * 0.78
  );
  grad.addColorStop(0, 'rgba(255, 250, 238, 0.25)');
  grad.addColorStop(0.65, 'rgba(225, 210, 185, 0.05)');
  grad.addColorStop(1, 'rgba(84, 60, 32, 0.22)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, vp.width, vp.height);

  // Faint incised mason's border frame
  ctx.strokeStyle = 'rgba(78, 58, 34, 0.22)';
  ctx.lineWidth = 1;
  ctx.strokeRect(10.5, 10.5, vp.width - 21, vp.height - 21);
  ctx.restore();
}

function computeInkBounds(inkPrimitives) {
  let maxR = 0.88;
  for (const p of inkPrimitives) {
    if (p.kind === 'ink-circle' || p.kind === 'ink-arc') {
      maxR = Math.max(maxR, Math.hypot(p.cx, p.cy) + p.r);
    } else if (p.kind === 'ink-segment') {
      maxR = Math.max(
        maxR,
        Math.hypot(p.p1.x, p.p1.y),
        Math.hypot(p.p2.x, p.p2.y)
      );
    }
  }
  return Math.min(maxR, 1.35);
}

/**
 * Render 3D carved Gothic stonework OR glowing Chartres Stained Glass!
 */
function drawCarvedOrVitrailLayer(ctx, vp, primitives, isVitrail) {
  const inkPrims = primitives.filter(
    (p) => p.kind === 'ink-circle' || p.kind === 'ink-arc' || p.kind === 'ink-segment'
  );
  ctx.save();

  if (isVitrail) {
    // Deep cathedral interior twilight wall
    ctx.fillStyle = '#181310';
    ctx.fillRect(0, 0, vp.width, vp.height);

    const glassR = computeInkBounds(inkPrims) * vp.scale;
    ctx.save();
    ctx.beginPath();
    ctx.arc(vp.cx, vp.cy, glassR, 0, TAU);
    ctx.clip();

    // Jewel-toned Chartres stained glass radial bands + 24 kaleidoscopic sectors
    const bgGlow = ctx.createRadialGradient(vp.cx, vp.cy, 2, vp.cx, vp.cy, glassR);
    bgGlow.addColorStop(0, '#ffdf78');
    bgGlow.addColorStop(0.22, '#c82333');
    bgGlow.addColorStop(0.52, '#164694');
    bgGlow.addColorStop(0.78, '#8f1928');
    bgGlow.addColorStop(0.94, '#1b6d52');
    bgGlow.addColorStop(1, '#10295c');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(vp.cx - glassR, vp.cy - glassR, glassR * 2, glassR * 2);

    const sectorColors = [
      'rgba(220, 48, 52, 0.34)',
      'rgba(25, 88, 192, 0.34)',
      'rgba(242, 182, 50, 0.28)',
      'rgba(32, 136, 98, 0.30)',
    ];
    for (let k = 0; k < 24; k++) {
      ctx.beginPath();
      ctx.moveTo(vp.cx, vp.cy);
      ctx.arc(vp.cx, vp.cy, glassR, (k * TAU) / 24, ((k + 1) * TAU) / 24);
      ctx.closePath();
      ctx.fillStyle = sectorColors[k % sectorColors.length];
      ctx.fill();
    }

    // Subtle leaded stained-glass came grid
    ctx.strokeStyle = 'rgba(15, 12, 10, 0.42)';
    ctx.lineWidth = 1;
    for (let rStep = 0.14; rStep < 1; rStep += 0.14) {
      ctx.beginPath();
      ctx.arc(vp.cx, vp.cy, glassR * rStep, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
  } else {
    // Billings Carved Plate: dark recessed shadow backdrop inside carved openings
    ctx.fillStyle = '#3f352b';
    ctx.fillRect(0, 0, vp.width, vp.height);
  }

  // Render hierarchical stone orders from Tertiary (3, deepest) -> Secondary (2) -> Primary (1, proudest)!
  const baseUnit = Math.max(9, vp.scale * 0.048);
  const orders = [3, 2, 1];

  for (const ord of orders) {
    const group = inkPrims.filter((p) => (p.order || 1) === ord);
    if (!group.length) continue;

    const factor = ord === 1 ? 1.0 : ord === 2 ? 0.72 : 0.48;
    const ribW = baseUnit * factor;

    // 1. Cast shadow into recessed opening
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const prim of group) {
      ctx.save();
      ctx.shadowColor = isVitrail ? 'rgba(0, 0, 0, 0.85)' : 'rgba(18, 12, 6, 0.68)';
      ctx.shadowBlur = ribW * 0.75;
      ctx.shadowOffsetX = ribW * 0.22;
      ctx.shadowOffsetY = ribW * 0.25;
      ctx.strokeStyle = isVitrail ? '#2d241c' : '#8e7a5e';
      ctx.lineWidth = ribW * 1.16;
      strokePrimitivePath(ctx, vp, prim);
      ctx.stroke();
      ctx.restore();
    }

    // 2. Chamfered sandstone body
    for (const prim of group) {
      ctx.strokeStyle = isVitrail
        ? ord === 1 ? '#574838' : '#46392c'
        : ord === 1 ? '#ccb99c' : ord === 2 ? '#bfa989' : '#b29b7a';
      ctx.lineWidth = ribW * 0.86;
      strokePrimitivePath(ctx, vp, prim);
      ctx.stroke();
    }

    // 3. Crisp top-left raking limestone highlight & central fillet arris
    for (const prim of group) {
      ctx.save();
      ctx.translate(-ribW * 0.1, -ribW * 0.1);
      ctx.strokeStyle = isVitrail
        ? 'rgba(218, 198, 166, 0.34)'
        : 'rgba(255, 250, 238, 0.68)';
      ctx.lineWidth = Math.max(1.2, ribW * 0.24);
      strokePrimitivePath(ctx, vp, prim);
      ctx.stroke();
      ctx.restore();

      // Central mason's fillet line
      ctx.strokeStyle = isVitrail ? 'rgba(24, 18, 12, 0.65)' : 'rgba(72, 53, 31, 0.55)';
      ctx.lineWidth = 1.1;
      strokePrimitivePath(ctx, vp, prim);
      ctx.stroke();
    }
  }

  ctx.restore();
}

function drawEpurePrimitives(ctx, vp, state) {
  const { primitives, showChalk, centerLinks = [], ghostDemo = null } = state;

  // 1. Thin light chalk / silverpoint construction lines & circles
  if (showChalk) {
    for (const prim of primitives) {
      if (prim.kind !== 'construction-line' && prim.kind !== 'construction-circle') continue;
      ctx.save();
      // Subtle sunlit groove shadow + chalk highlight
      ctx.strokeStyle = 'rgba(255, 250, 240, 0.42)';
      ctx.lineWidth = 1.6;
      ctx.translate(0.6, 0.6);
      strokePrimitivePath(ctx, vp, prim);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = 'rgba(92, 74, 52, 0.52)';
      ctx.lineWidth = 1.05;
      strokePrimitivePath(ctx, vp, prim);
      ctx.stroke();
      ctx.restore();
    }

    // Billings-style dashed Lines of Centers (C1 -> T -> C2)
    for (const link of centerLinks) {
      const sFrom = vp.toScreen(link.from);
      const sTo = vp.toScreen(link.to);
      const sThru = vp.toScreen(link.through);
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = 'rgba(148, 92, 24, 0.85)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(sFrom.x, sFrom.y);
      ctx.lineTo(sTo.x, sTo.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Tangent ring highlight on T
      ctx.strokeStyle = '#9e3321';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(sThru.x, sThru.y, 5.5, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }
  }

  // 2. Bold iron-gall ink final geometry lines
  for (const prim of primitives) {
    if (prim.kind !== 'ink-segment' && prim.kind !== 'ink-circle' && prim.kind !== 'ink-arc') {
      continue;
    }
    const ord = prim.order || 1;
    const width = ord === 1 ? 3.4 : ord === 2 ? 2.6 : 1.9;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // Etched sunlit lower lip
    ctx.translate(0.9, 0.9);
    ctx.strokeStyle = 'rgba(255, 250, 238, 0.55)';
    ctx.lineWidth = width + 0.8;
    strokePrimitivePath(ctx, vp, prim);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = ord === 1 ? '#1c140d' : ord === 2 ? '#291e14' : '#3a2b1d';
    ctx.lineWidth = width;
    strokePrimitivePath(ctx, vp, prim);
    ctx.stroke();
    ctx.restore();
  }

  // 3. Optional Ghost Demonstration Overlay (Hint Level 3)
  if (ghostDemo) {
    ctx.save();
    ctx.setLineDash([7, 5]);
    ctx.strokeStyle = 'rgba(180, 118, 22, 0.9)';
    ctx.lineWidth = 2.4;
    strokePrimitivePath(ctx, vp, ghostDemo);
    ctx.stroke();
    ctx.restore();
  }
}

function drawPointsAndInstruments(ctx, vp, state) {
  const {
    floorPoints = [],
    highlightPointIds = [],
    hoverSnap = null,
    showLabels = true,
    draft = null,
  } = state;

  // Discovered intersections & given pins
  for (const p of floorPoints) {
    const sp = vp.toScreen(p);
    const isHighlighted =
      (p.id && highlightPointIds.includes(p.id)) ||
      (p.label && highlightPointIds.includes(p.label));
    const isHovered =
      hoverSnap && Math.hypot(hoverSnap.x - p.x, hoverSnap.y - p.y) < 1e-4;

    if (isHighlighted) {
      ctx.save();
      ctx.strokeStyle = 'rgba(196, 134, 28, 0.85)';
      ctx.fillStyle = 'rgba(232, 180, 72, 0.24)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 9.5, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    const rPin = p.sourceKind === 'given' ? 3.7 : p.label ? 3.1 : 2.1;
    ctx.fillStyle = isHovered
      ? '#b83324'
      : p.sourceKind === 'given'
      ? '#5b3e1b'
      : p.label
      ? '#3d2c1a'
      : 'rgba(76, 58, 38, 0.55)';
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, isHovered ? rPin + 2.2 : rPin, 0, TAU);
    ctx.fill();

    if (showLabels && p.label) {
      ctx.font = '700 12px Palatino, Georgia, serif';
      ctx.fillStyle = 'rgba(255, 250, 238, 0.85)';
      ctx.fillText(p.label, sp.x + 7.8, sp.y - 5.2);
      ctx.fillStyle = isHighlighted ? '#6e2314' : '#2d1f11';
      ctx.fillText(p.label, sp.x + 7, sp.y - 6);
    }
    ctx.restore();
  }

  // Hover snap magnetic halo
  if (hoverSnap) {
    const sh = vp.toScreen(hoverSnap);
    ctx.save();
    ctx.strokeStyle = '#9e2c1c';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(sh.x, sh.y, 7.5, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }

  // Active Brass Compass or Wooden Straightedge live preview!
  if (draft && draft.previewPrim) {
    ctx.save();
    const isInk = draft.isInk;
    ctx.strokeStyle = isInk ? 'rgba(28, 20, 12, 0.85)' : 'rgba(110, 82, 42, 0.78)';
    ctx.lineWidth = isInk ? 3.0 : 1.3;
    ctx.setLineDash(isInk ? [] : [5, 4]);
    strokePrimitivePath(ctx, vp, draft.previewPrim);
    ctx.stroke();
    ctx.setLineDash([]);

    if (draft.center && draft.cursorWorld) {
      drawBrassCompassInstrument(ctx, vp.toScreen(draft.center), vp.toScreen(draft.cursorWorld));
    } else if (draft.startPt && draft.cursorWorld) {
      drawWoodenStraightedgeInstrument(ctx, vp.toScreen(draft.startPt), vp.toScreen(draft.cursorWorld));
    }
    ctx.restore();
  }
}

function drawBrassCompassInstrument(ctx, sc, sp) {
  const dx = sp.x - sc.x;
  const dy = sp.y - sc.y;
  const span = Math.hypot(dx, dy);
  const midX = (sc.x + sp.x) * 0.5;
  const midY = (sc.y + sp.y) * 0.5;
  const hingeH = Math.max(42, Math.min(130, span * 0.62 + 32));
  // Hinge sits slightly elevated above midpoint
  const hx = midX;
  const hy = midY - hingeH;

  ctx.save();
  ctx.lineCap = 'round';
  // Left needle leg (steel tip + brass upper shaft)
  ctx.strokeStyle = '#9b742c';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.lineTo(sc.x, sc.y);
  ctx.stroke();

  // Right nib/chalk leg
  ctx.strokeStyle = '#b68b3a';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.lineTo(sp.x, sp.y);
  ctx.stroke();

  // Brass hinge crown
  ctx.fillStyle = '#c99e44';
  ctx.strokeStyle = '#4a3412';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(hx, hy, 5.5, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Radius dashed chord
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = 'rgba(140, 101, 35, 0.55)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(sc.x, sc.y);
  ctx.lineTo(sp.x, sp.y);
  ctx.stroke();
  ctx.restore();
}

function drawWoodenStraightedgeInstrument(ctx, sa, sb) {
  const dx = sb.x - sa.x;
  const dy = sb.y - sa.y;
  const len = Math.hypot(dx, dy);
  if (len < 4) return;
  const angle = Math.atan2(dy, dx);

  ctx.save();
  ctx.translate(sa.x, sa.y);
  ctx.rotate(angle);
  ctx.fillStyle = 'rgba(168, 124, 72, 0.28)';
  ctx.strokeStyle = 'rgba(88, 58, 24, 0.55)';
  ctx.lineWidth = 1;
  ctx.fillRect(-18, 2, len + 36, 14);
  ctx.strokeRect(-18, 2, len + 36, 14);
  ctx.restore();
}

export function renderTracingStage(canvas, state) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(200, Math.floor(rect.width));
  const h = Math.max(200, Math.floor(rect.height));

  if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
  }

  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const vp = createViewport(w, h, state.zoom || 1, state.panX || 0, state.panY || 0);
  const viewMode = state.viewMode || 'epure';

  if (viewMode === 'epure') {
    drawEpureBackground(ctx, vp);
    drawEpurePrimitives(ctx, vp, state);
    drawPointsAndInstruments(ctx, vp, state);
  } else if (viewMode === 'vitrail') {
    drawCarvedOrVitrailLayer(ctx, vp, state.primitives, true);
    if (state.showChalk) {
      drawPointsAndInstruments(ctx, vp, { ...state, showLabels: state.showLabels });
    }
  } else if (viewMode === 'split') {
    // Billings Split Plate: Left/Top = Pure Épure Skeleton, Right/Bottom = 3D Carved Stonework!
    const splitX = Math.floor(w * ((state.splitPercent ?? 52) / 100));

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, splitX, h);
    ctx.clip();
    drawEpureBackground(ctx, vp);
    drawEpurePrimitives(ctx, vp, { ...state, showChalk: true });
    drawPointsAndInstruments(ctx, vp, state);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rect(splitX, 0, w - splitX, h);
    ctx.clip();
    drawCarvedOrVitrailLayer(ctx, vp, state.primitives, false);
    ctx.restore();

    // Brass dividing plumb line
    ctx.save();
    ctx.strokeStyle = '#c89b3c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(splitX + 0.5, 0);
    ctx.lineTo(splitX + 0.5, h);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
  return vp;
}
