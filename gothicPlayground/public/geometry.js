/**
 * Ars Geometriae — Pure Constructive 2D Euclidean Geometry Engine
 * Coordinates live in normalized tracing-floor space: (0,0) = center, +y = North (up).
 */

export const TAU = Math.PI * 2;
export const EPS = 1e-6;
export const FLOOR_EXTENT = 1.75;

export function pt(x, y, label = '', id = '') {
  return { x, y, label, id };
}

export function dist(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

export function midpoint(a, b) {
  return { x: (a.x + b.x) * 0.5, y: (a.y + b.y) * 0.5 };
}

export function lerpPt(a, b, t) {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

export function polar(cx, cy, r, angle) {
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
}

export function angleOf(center, target) {
  return normAngle(Math.atan2(target.y - center.y, target.x - center.x));
}

export function normAngle(angle) {
  let a = angle % TAU;
  if (a < 0) a += TAU;
  return a;
}

/**
 * Counter-clockwise angular span from startAngle to endAngle in [0, 2*PI).
 */
export function ccwSpan(startAngle, endAngle) {
  let d = normAngle(endAngle) - normAngle(startAngle);
  if (d < 0) d += TAU;
  return d;
}

/**
 * Signed angular sweep (>0 for CCW, <0 for CW) for an arc.
 */
export function arcSweep(startAngle, endAngle, ccw = true) {
  const s = ccwSpan(startAngle, endAngle);
  if (ccw) {
    return s < 1e-7 ? TAU : s;
  }
  const cw = TAU - s;
  return -(cw < 1e-7 ? TAU : cw);
}

export function angleIsOnArc(theta, startAngle, endAngle, ccw = true, tol = 1e-4) {
  const a = normAngle(theta);
  const s = normAngle(startAngle);
  const e = normAngle(endAngle);
  if (ccw) {
    const total = ccwSpan(s, e);
    const partial = ccwSpan(s, a);
    return partial <= total + tol || TAU - partial <= tol;
  }
  const totalCw = ccwSpan(e, s);
  const partialCw = ccwSpan(a, s);
  return partialCw <= totalCw + tol || TAU - partialCw <= tol;
}

export function arcEndpoints(arc) {
  return {
    start: polar(arc.cx, arc.cy, arc.r, arc.startAngle),
    end: polar(arc.cx, arc.cy, arc.r, arc.endAngle),
  };
}

export function arcMidpoint(arc) {
  const sweep = arcSweep(arc.startAngle, arc.endAngle, arc.ccw !== false);
  const midAngle = arc.startAngle + sweep * 0.5;
  return polar(arc.cx, arc.cy, arc.r, midAngle);
}

export function rotatePt(p, angle, origin = { x: 0, y: 0 }) {
  const dx = p.x - origin.x;
  const dy = p.y - origin.y;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return {
    x: origin.x + dx * c - dy * s,
    y: origin.y + dx * s + dy * c,
  };
}

export function reflectPtX(p, originX = 0) {
  return { x: 2 * originX - p.x, y: p.y };
}

/**
 * Rotate any geometric primitive around origin by `angle` radians.
 */
export function rotatePrimitive(prim, angle, origin = { x: 0, y: 0 }) {
  if (prim.kind === 'construction-line' || prim.kind === 'ink-segment') {
    return {
      ...prim,
      p1: rotatePt(prim.p1, angle, origin),
      p2: rotatePt(prim.p2, angle, origin),
    };
  }
  if (prim.kind === 'construction-circle' || prim.kind === 'ink-circle') {
    const c = rotatePt({ x: prim.cx, y: prim.cy }, angle, origin);
    return {
      ...prim,
      cx: c.x,
      cy: c.y,
    };
  }
  if (prim.kind === 'ink-arc') {
    const c = rotatePt({ x: prim.cx, y: prim.cy }, angle, origin);
    return {
      ...prim,
      cx: c.x,
      cy: c.y,
      startAngle: normAngle(prim.startAngle + angle),
      endAngle: normAngle(prim.endAngle + angle),
    };
  }
  return { ...prim };
}

/**
 * Reflect any primitive horizontally across x = originX (reversing arc orientation).
 */
export function reflectPrimitiveX(prim, originX = 0) {
  if (prim.kind === 'construction-line' || prim.kind === 'ink-segment') {
    return {
      ...prim,
      p1: reflectPtX(prim.p1, originX),
      p2: reflectPtX(prim.p2, originX),
    };
  }
  if (prim.kind === 'construction-circle' || prim.kind === 'ink-circle') {
    const c = reflectPtX({ x: prim.cx, y: prim.cy }, originX);
    return { ...prim, cx: c.x, cy: c.y };
  }
  if (prim.kind === 'ink-arc') {
    const c = reflectPtX({ x: prim.cx, y: prim.cy }, originX);
    return {
      ...prim,
      cx: c.x,
      cy: c.y,
      startAngle: normAngle(Math.PI - prim.startAngle),
      endAngle: normAngle(Math.PI - prim.endAngle),
      ccw: !(prim.ccw !== false),
    };
  }
  return { ...prim };
}

/**
 * Generate rotational (and optional dihedral mirror) symmetry copies.
 * Returns ONLY the additional echo primitives (excluding k=0 identity if includeSelf=false).
 */
export function generateSymmetryEchoes(prim, order, options = {}) {
  const { origin = { x: 0, y: 0 }, mirror = false, includeSelf = false } = options;
  const out = [];
  if (includeSelf) out.push({ ...prim });
  if (mirror) {
    out.push(reflectPrimitiveX(prim, origin.x));
  }
  for (let k = 1; k < order; k++) {
    const angle = (TAU * k) / order;
    const rotated = rotatePrimitive(prim, angle, origin);
    out.push(rotated);
    if (mirror) {
      out.push(rotatePrimitive(reflectPrimitiveX(prim, origin.x), angle, origin));
    }
  }
  return out;
}

/**
 * Extend a two-point construction line to span the tracing slab cleanly.
 */
export function extendedLineEndpoints(p1, p2, extent = FLOOR_EXTENT) {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy);
  if (len < EPS) return { a: { ...p1 }, b: { ...p2 } };
  const ux = dx / len;
  const uy = dy / len;
  // Project midpoint onto line and span +-extent*1.45
  const proj = p1.x * ux + p1.y * uy;
  const base = { x: p1.x - proj * ux, y: p1.y - proj * uy };
  const reach = extent * 1.45;
  return {
    a: { x: base.x - ux * reach, y: base.y - uy * reach },
    b: { x: base.x + ux * reach, y: base.y + uy * reach },
  };
}

export function pointToInfiniteLineDist(p, l1, l2) {
  const dx = l2.x - l1.x;
  const dy = l2.y - l1.y;
  const len = Math.hypot(dx, dy);
  if (len < EPS) return dist(p, l1);
  return Math.abs((p.x - l1.x) * dy - (p.y - l1.y) * dx) / len;
}

export function projectPointOnLine(p, l1, l2, clampSegment = false) {
  const dx = l2.x - l1.x;
  const dy = l2.y - l1.y;
  const len2 = dx * dx + dy * dy;
  if (len2 < EPS * EPS) return { ...l1, t: 0 };
  let t = ((p.x - l1.x) * dx + (p.y - l1.y) * dy) / len2;
  if (clampSegment) t = Math.max(0, Math.min(1, t));
  return { x: l1.x + t * dx, y: l1.y + t * dy, t };
}

function withinFloor(p, limit = FLOOR_EXTENT) {
  return Math.abs(p.x) <= limit && Math.abs(p.y) <= limit;
}

function pointFitsLinePrimitive(p, prim, tol = 1e-4) {
  if (prim.kind === 'construction-line') {
    return withinFloor(p, FLOOR_EXTENT);
  }
  // ink-segment
  const proj = projectPointOnLine(p, prim.p1, prim.p2, false);
  return proj.t >= -tol && proj.t <= 1 + tol;
}

function pointFitsCircularPrimitive(p, prim, tol = 1.5e-3) {
  if (prim.kind === 'construction-circle' || prim.kind === 'ink-circle') {
    return withinFloor(p, FLOOR_EXTENT);
  }
  if (prim.kind === 'ink-arc') {
    const theta = Math.atan2(p.y - prim.cy, p.x - prim.cx);
    return angleIsOnArc(theta, prim.startAngle, prim.endAngle, prim.ccw !== false, tol);
  }
  return false;
}

/**
 * Exact intersection between two linear primitives (construction-line or ink-segment).
 */
export function intersectLinearLinear(lA, lB) {
  const x1 = lA.p1.x;
  const y1 = lA.p1.y;
  const x2 = lA.p2.x;
  const y2 = lA.p2.y;
  const x3 = lB.p1.x;
  const y3 = lB.p1.y;
  const x4 = lB.p2.x;
  const y4 = lB.p2.y;

  const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(denom) < 1e-9) return [];

  const px = ((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / denom;
  const py = ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / denom;
  const hit = { x: px, y: py };

  if (pointFitsLinePrimitive(hit, lA) && pointFitsLinePrimitive(hit, lB)) {
    return [hit];
  }
  return [];
}

/**
 * Exact intersection between a linear primitive and a circular/arc primitive.
 * Clamps near-zero tangent discriminants so tangent points are reliably found.
 */
export function intersectLinearCircular(linePrim, circPrim) {
  const dx = linePrim.p2.x - linePrim.p1.x;
  const dy = linePrim.p2.y - linePrim.p1.y;
  const len = Math.hypot(dx, dy);
  if (len < EPS) return [];

  const ux = dx / len;
  const uy = dy / len;
  const fx = circPrim.cx - linePrim.p1.x;
  const fy = circPrim.cy - linePrim.p1.y;
  const proj = fx * ux + fy * uy;
  const closestX = linePrim.p1.x + proj * ux;
  const closestY = linePrim.p1.y + proj * uy;

  const perp2 = (circPrim.cx - closestX) ** 2 + (circPrim.cy - closestY) ** 2;
  let h2 = circPrim.r * circPrim.r - perp2;
  if (h2 < -1e-5) return [];
  if (h2 < 0) h2 = 0;

  const h = Math.sqrt(h2);
  const candidates = h < 1e-6
    ? [{ x: closestX, y: closestY }]
    : [
        { x: closestX - ux * h, y: closestY - uy * h },
        { x: closestX + ux * h, y: closestY + uy * h },
      ];

  return candidates.filter(
    (c) => pointFitsLinePrimitive(c, linePrim) && pointFitsCircularPrimitive(c, circPrim)
  );
}

/**
 * Exact intersection between two circular/arc primitives.
 * Clamps near-tangent circles so kissing points are reliably discovered.
 */
export function intersectCircularCircular(cA, cB) {
  const dx = cB.cx - cA.cx;
  const dy = cB.cy - cA.cy;
  const d = Math.hypot(dx, dy);
  if (d < 1e-7) return []; // concentric

  const r1 = cA.r;
  const r2 = cB.r;
  const sumR = r1 + r2;
  const diffR = Math.abs(r1 - r2);

  if (d > sumR + 1e-5 || d < diffR - 1e-5) return [];

  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  let h2 = r1 * r1 - a * a;
  if (h2 < -1e-5) return [];
  if (h2 < 0) h2 = 0;

  const h = Math.sqrt(h2);
  const ux = dx / d;
  const uy = dy / d;
  const mx = cA.cx + a * ux;
  const my = cA.cy + a * uy;

  const candidates = h < 1e-6
    ? [{ x: mx, y: my }]
    : [
        { x: mx - h * uy, y: my + h * ux },
        { x: mx + h * uy, y: my - h * ux },
      ];

  return candidates.filter(
    (c) => pointFitsCircularPrimitive(c, cA) && pointFitsCircularPrimitive(c, cB)
  );
}

function isLinear(prim) {
  return prim.kind === 'construction-line' || prim.kind === 'ink-segment';
}

function isCircular(prim) {
  return (
    prim.kind === 'construction-circle' ||
    prim.kind === 'ink-circle' ||
    prim.kind === 'ink-arc'
  );
}

export function intersectPrimitives(pA, pB) {
  if (isLinear(pA) && isLinear(pB)) return intersectLinearLinear(pA, pB);
  if (isLinear(pA) && isCircular(pB)) return intersectLinearCircular(pA, pB);
  if (isCircular(pA) && isLinear(pB)) return intersectLinearCircular(pB, pA);
  if (isCircular(pA) && isCircular(pB)) return intersectCircularCircular(pA, pB);
  return [];
}

/**
 * Compute deduplicated set of all points (seed points + intersections of primitives).
 * Known/expected landmarks get matched and upgraded with clean labels!
 */
export function computeFloorPoints(seedPoints, primitives, landmarkCatalog = [], dedupTol = 2.5e-3) {
  const result = [];

  function addUnique(candidate, sourceKind = 'intersection') {
    if (!Number.isFinite(candidate.x) || !Number.isFinite(candidate.y)) return;
    if (!withinFloor(candidate, FLOOR_EXTENT)) return;

    for (const existing of result) {
      if (Math.hypot(existing.x - candidate.x, existing.y - candidate.y) <= dedupTol) {
        if (!existing.label && candidate.label) {
          existing.label = candidate.label;
        }
        if (candidate.priority && !existing.priority) {
          existing.priority = true;
        }
        return;
      }
    }
    result.push({
      x: candidate.x,
      y: candidate.y,
      label: candidate.label || '',
      id: candidate.id || '',
      sourceKind: candidate.sourceKind || sourceKind,
      priority: Boolean(candidate.priority || candidate.label),
    });
  }

  for (const sp of seedPoints) {
    addUnique({ ...sp, sourceKind: 'given', priority: true }, 'given');
  }

  // Also add endpoints of ink segments/arcs and centers of drawn circles as valid snap pins!
  for (const prim of primitives) {
    if (prim.kind === 'ink-segment' || prim.kind === 'construction-line') {
      if (prim.p1) addUnique(prim.p1, 'anchor');
      if (prim.p2) addUnique(prim.p2, 'anchor');
    } else if (isCircular(prim)) {
      addUnique({ x: prim.cx, y: prim.cy }, 'center');
      if (prim.kind === 'ink-arc') {
        const ends = arcEndpoints(prim);
        addUnique(ends.start, 'anchor');
        addUnique(ends.end, 'anchor');
      }
    }
  }

  // Pairwise intersections
  const cap = Math.min(primitives.length, 160);
  for (let i = 0; i < cap; i++) {
    for (let j = i + 1; j < cap; j++) {
      const hits = intersectPrimitives(primitives[i], primitives[j]);
      for (const hit of hits) {
        addUnique(hit, 'intersection');
      }
    }
  }

  // Attach pedagogical labels from landmarkCatalog when discovered!
  for (const lm of landmarkCatalog) {
    for (const ptItem of result) {
      if (Math.hypot(ptItem.x - lm.x, ptItem.y - lm.y) <= 6e-3) {
        if (lm.label) ptItem.label = lm.label;
        if (lm.id) ptItem.id = lm.id;
        ptItem.priority = true;
      }
    }
  }

  return result;
}

/**
 * Determine directed arc parameters from center C, start point P1, end point P2,
 * and optional cursor sweep hint (`viaAngle` or `flipMajor`).
 */
export function buildArcFromThreeInputs(center, startPt, endPt, options = {}) {
  const r = dist(center, startPt);
  const startAngle = angleOf(center, startPt);
  const endAngle = angleOf(center, endPt);
  const { viaAngle = null, preferMajor = false } = options;

  const spanCCW = ccwSpan(startAngle, endAngle);
  let ccw = spanCCW <= Math.PI; // default minor arc
  if (preferMajor) {
    ccw = !ccw;
  } else if (viaAngle !== null && viaAngle !== undefined) {
    const dStart = Math.min(ccwSpan(startAngle, viaAngle), ccwSpan(viaAngle, startAngle));
    const dEnd = Math.min(ccwSpan(endAngle, viaAngle), ccwSpan(viaAngle, endAngle));
    if (dStart > 0.08 && dEnd > 0.08) {
      ccw = angleIsOnArc(viaAngle, startAngle, endAngle, true, 1e-4);
    }
  }

  return {
    kind: 'ink-arc',
    cx: center.x,
    cy: center.y,
    r,
    startAngle,
    endAngle,
    ccw,
  };
}

/**
 * Build an arc directly from center, radius, and angular bounds (degrees or radians).
 */
export function makeArc(cx, cy, r, startAngle, endAngle, ccw = true) {
  return {
    kind: 'ink-arc',
    cx,
    cy,
    r,
    startAngle: normAngle(startAngle),
    endAngle: normAngle(endAngle),
    ccw,
  };
}

/**
 * Build an arc connecting startPt -> endPt around center, picking minor or major side
 * or passing through a known interior point `throughPt`.
 */
export function makeArcBetween(center, startPt, endPt, options = {}) {
  const { throughPt = null, major = false } = options;
  const viaAngle = throughPt ? angleOf(center, throughPt) : null;
  return buildArcFromThreeInputs(center, startPt, endPt, {
    viaAngle,
    preferMajor: major,
  });
}

// ============================================================================
// Geometric Equivalence Matchers for Interactive Step Verification
// ============================================================================

export function matchesConstructionLine(drawn, target, tol = 0.024) {
  if (drawn.kind !== 'construction-line') return false;
  if (dist(drawn.p1, drawn.p2) < 1e-3) return false;
  const d1 = pointToInfiniteLineDist(target.p1, drawn.p1, drawn.p2);
  const d2 = pointToInfiniteLineDist(target.p2, drawn.p1, drawn.p2);
  return d1 <= tol && d2 <= tol;
}

export function matchesCircle(drawn, target, expectedKind, tol = 0.024) {
  if (drawn.kind !== expectedKind) return false;
  const cErr = Math.hypot(drawn.cx - target.cx, drawn.cy - target.cy);
  const rErr = Math.abs(drawn.r - target.r);
  return cErr <= tol && rErr <= tol;
}

export function matchesInkSegment(drawn, target, tol = 0.026) {
  if (drawn.kind !== 'ink-segment') return false;
  const direct = dist(drawn.p1, target.p1) <= tol && dist(drawn.p2, target.p2) <= tol;
  const reverse = dist(drawn.p1, target.p2) <= tol && dist(drawn.p2, target.p1) <= tol;
  return direct || reverse;
}

export function matchesInkArc(drawn, target, tol = 0.03) {
  if (drawn.kind !== 'ink-arc') return false;
  const cErr = Math.hypot(drawn.cx - target.cx, drawn.cy - target.cy);
  const rErr = Math.abs(drawn.r - target.r);
  if (cErr > tol || rErr > tol) return false;

  const dEnds = arcEndpoints(drawn);
  const tEnds = arcEndpoints(target);
  const endTol = tol * 1.35;
  const sameOrder =
    dist(dEnds.start, tEnds.start) <= endTol && dist(dEnds.end, tEnds.end) <= endTol;
  const swappedOrder =
    dist(dEnds.start, tEnds.end) <= endTol && dist(dEnds.end, tEnds.start) <= endTol;
  if (!sameOrder && !swappedOrder) return false;

  const dMid = arcMidpoint(drawn);
  const tMid = arcMidpoint(target);
  return dist(dMid, tMid) <= tol * 1.5;
}

export function matchesTargetPrimitive(drawn, target, tol = 0.025) {
  switch (target.kind) {
    case 'construction-line':
      return matchesConstructionLine(drawn, target, tol);
    case 'construction-circle':
      return matchesCircle(drawn, target, 'construction-circle', tol);
    case 'ink-circle':
      return matchesCircle(drawn, target, 'ink-circle', tol);
    case 'ink-segment':
      return matchesInkSegment(drawn, target, tol);
    case 'ink-arc':
      return matchesInkArc(drawn, target, tol * 1.15);
    default:
      return false;
  }
}

/**
 * Check if a user drew the right geometric shape, but in the wrong stroke weight
 * (e.g., drew thin construction instead of bold ink, or drew full circle instead of arc).
 */
export function checkNearMissFeedback(drawn, remainingTargets, tol = 0.028) {
  for (const t of remainingTargets) {
    if (t.kind === 'ink-segment' && drawn.kind === 'construction-line') {
      if (matchesConstructionLine(drawn, t, tol)) {
        return 'Exact line! Switch to Bold Ink [2] with the Straightedge to carve this final mullion.';
      }
    }
    if (t.kind === 'construction-line' && drawn.kind === 'ink-segment') {
      if (
        pointToInfiniteLineDist(drawn.p1, t.p1, t.p2) <= tol &&
        pointToInfiniteLineDist(drawn.p2, t.p1, t.p2) <= tol
      ) {
        return 'Right alignment! Use Thin Chalk [1] so the construction ray extends across the slab.';
      }
    }
    if (t.kind === 'ink-circle' && drawn.kind === 'construction-circle') {
      if (matchesCircle(drawn, t, 'construction-circle', tol)) {
        return 'Exact circle! Switch to Bold Ink [2] (Full Circle) to carve this final ring.';
      }
    }
    if (t.kind === 'construction-circle' && (drawn.kind === 'ink-circle' || drawn.kind === 'ink-arc')) {
      if (Math.hypot(drawn.cx - t.cx, drawn.cy - t.cy) <= tol && Math.abs(drawn.r - t.r) <= tol) {
        return 'Good center and radius! Switch to Thin Chalk [1] for light construction circles.';
      }
    }
    if (t.kind === 'ink-arc' && drawn.kind === 'construction-circle') {
      if (Math.hypot(drawn.cx - t.cx, drawn.cy - t.cy) <= tol && Math.abs(drawn.r - t.r) <= tol) {
        return 'Exact compass circle! Now switch to Bold Ink Arc [2] to ink just the arch span.';
      }
    }
    if (t.kind === 'ink-arc' && drawn.kind === 'ink-circle') {
      if (Math.hypot(drawn.cx - t.cx, drawn.cy - t.cy) <= tol && Math.abs(drawn.r - t.r) <= tol) {
        return 'Right center and radius! Use Bold Ink Arc (not Full Circle) to stop cleanly at the cusps.';
      }
    }
  }
  return null;
}
