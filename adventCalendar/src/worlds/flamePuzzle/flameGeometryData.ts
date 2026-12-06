/**
 * Exact traced vector silhouette, inner two-tone roaring flame artwork,
 * and interlocking curved jigsaw topology matching the Survivor Flame Puzzle photo.
 *
 * All raw coordinates live in normalized photo-grid space [0..100] x [0..100]
 * with source aspect ratio 560 x 650 (y pointing DOWN like SVG/Canvas).
 */

export type Pt = [number, number];

export const GRID_ASPECT_X = 5.6;
export const GRID_ASPECT_Y = 6.5;

/** World-space scale so the finished flame stands ~4.35 units tall above the pedestal */
export const FLAME_WORLD_SCALE = 0.82;
export const FLAME_CENTER_GX = 47.4;
export const FLAME_BASE_GY = 85.15;

export function gridToWorld(gx: number, gy: number): Pt {
  const wx = ((gx - FLAME_CENTER_GX) / 100) * GRID_ASPECT_X * FLAME_WORLD_SCALE;
  const wy = ((FLAME_BASE_GY - gy) / 100) * GRID_ASPECT_Y * FLAME_WORLD_SCALE;
  return [wx, wy];
}

export function worldToGrid(wx: number, wy: number): Pt {
  const gx = (wx / (GRID_ASPECT_X * FLAME_WORLD_SCALE)) * 100 + FLAME_CENTER_GX;
  const gy = FLAME_BASE_GY - (wy / (GRID_ASPECT_Y * FLAME_WORLD_SCALE)) * 100;
  return [gx, gy];
}

/** Smooth closed or open Catmull-Rom interpolation preserving sharp flame tips when marked */
export interface ControlVertex {
  x: number;
  y: number;
  sharp?: boolean;
}

export function sampleFlameContour(pts: readonly ControlVertex[], stepsPerSeg = 10): Pt[] {
  const n = pts.length;
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p0 = p1.sharp ? p1 : pts[(i - 1 + n) % n];
    const p3 = p2.sharp ? p2 : pts[(i + 2) % n];

    // Standard centripetal-like Catmull-Rom converted to cubic Hermite
    const t0x = p1.sharp ? (p2.x - p1.x) * 0.75 : (p2.x - p0.x) * 0.5;
    const t0y = p1.sharp ? (p2.y - p1.y) * 0.75 : (p2.y - p0.y) * 0.5;
    const t1x = p2.sharp ? (p2.x - p1.x) * 0.75 : (p3.x - p1.x) * 0.5;
    const t1y = p2.sharp ? (p2.y - p1.y) * 0.75 : (p3.y - p1.y) * 0.5;

    for (let s = 0; s < stepsPerSeg; s++) {
      const t = s / stepsPerSeg;
      const t2 = t * t;
      const t3 = t2 * t;
      const h00 = 2 * t3 - 3 * t2 + 1;
      const h10 = t3 - 2 * t2 + t;
      const h01 = -2 * t3 + 3 * t2;
      const h11 = t3 - t2;
      out.push([
        h00 * p1.x + h10 * t0x + h01 * p2.x + h11 * t1x,
        h00 * p1.y + h10 * t0y + h01 * p2.y + h11 * t1y,
      ]);
    }
  }
  return out;
}

/**
 * Outer silhouette of the Survivor Flame Puzzle (clockwise starting at tall top center tip).
 * Faithfully preserves all 7 tips, sharp valleys, and the broad sweeping base curve.
 */
export const OUTER_FLAME_CONTROLS: readonly ControlVertex[] = [
  // Tall center apex tip
  { x: 50.2, y: 4.0, sharp: true },
  { x: 55.6, y: 7.4 },
  { x: 58.9, y: 13.8 },
  { x: 58.0, y: 20.8 },
  { x: 54.4, y: 27.0 },
  { x: 50.6, y: 31.8 },
  { x: 49.6, y: 36.4 },
  { x: 51.6, y: 39.8, sharp: true },

  // Mid-right tall flame tongue
  { x: 53.2, y: 34.4 },
  { x: 57.6, y: 29.8 },
  { x: 62.6, y: 26.2 },
  { x: 64.2, y: 23.0 },
  { x: 63.7, y: 21.7, sharp: true },
  { x: 68.5, y: 24.4 },
  { x: 70.6, y: 29.5 },
  { x: 67.8, y: 35.0 },
  { x: 66.2, y: 39.6 },
  { x: 68.2, y: 43.8 },
  { x: 70.6, y: 46.8, sharp: true },

  // Right-outer flame tongue
  { x: 72.5, y: 43.4 },
  { x: 73.0, y: 39.6 },
  { x: 75.5, y: 36.6, sharp: true },
  { x: 78.8, y: 40.4 },
  { x: 81.2, y: 46.4 },
  { x: 83.2, y: 52.8 },
  { x: 82.0, y: 58.2 },
  { x: 79.8, y: 61.6, sharp: true },

  // Far-right small flick
  { x: 83.4, y: 58.3 },
  { x: 87.4, y: 56.8 },
  { x: 90.6, y: 57.9, sharp: true },
  { x: 89.0, y: 61.2 },
  { x: 89.2, y: 65.4 },
  { x: 90.4, y: 69.8 },
  { x: 88.8, y: 74.6 },
  { x: 84.8, y: 78.8 },
  { x: 78.4, y: 81.9 },
  { x: 70.0, y: 83.9 },
  { x: 60.0, y: 84.9 },
  { x: 47.4, y: 85.2 },
  { x: 35.0, y: 84.8 },
  { x: 25.0, y: 83.4 },
  { x: 16.4, y: 80.5 },
  { x: 9.8, y: 76.2 },
  { x: 5.8, y: 71.2 },
  { x: 4.5, y: 67.7, sharp: true },

  // Far bottom-left tiny flick valley
  { x: 8.6, y: 66.8 },
  { x: 12.2, y: 65.5, sharp: true },

  // Left-lower flame tongue
  { x: 8.0, y: 61.6 },
  { x: 5.8, y: 56.2 },
  { x: 6.4, y: 50.8 },
  { x: 8.4, y: 46.8 },
  { x: 8.2, y: 43.7, sharp: true },
  { x: 12.6, y: 44.8 },
  { x: 16.0, y: 48.6 },
  { x: 19.6, y: 51.0, sharp: true },

  // Left-upper flame tongue
  { x: 18.6, y: 45.4 },
  { x: 19.4, y: 39.2 },
  { x: 22.6, y: 33.4 },
  { x: 24.4, y: 29.6 },
  { x: 24.0, y: 27.6, sharp: true },
  { x: 27.6, y: 30.2 },
  { x: 28.4, y: 35.2 },
  { x: 29.2, y: 39.2 },
  { x: 33.4, y: 42.2 },
  { x: 38.0, y: 44.8, sharp: true },

  // Left wall of tall central tongue rising back to apex
  { x: 39.4, y: 40.6 },
  { x: 37.2, y: 36.2 },
  { x: 33.8, y: 32.2 },
  { x: 32.8, y: 27.6 },
  { x: 34.8, y: 23.2 },
  { x: 39.4, y: 19.4 },
  { x: 45.2, y: 15.6 },
  { x: 49.4, y: 11.4 },
  { x: 51.2, y: 7.4 },
];

/**
 * Inner bright orange roaring flame shapes painted over the deep crimson base,
 * faithfully matching the iconic layered 2-tone pattern in the uploaded photo.
 */
export const INNER_ORANGE_REGIONS: readonly (readonly ControlVertex[])[] = [
  // 1) Main tall central flame tongue + flanking inner mid-right & mid-left orange streams
  [
    { x: 53.5, y: 9.2, sharp: true },
    { x: 56.6, y: 14.0 },
    { x: 55.6, y: 20.8 },
    { x: 51.6, y: 27.4 },
    { x: 48.0, y: 32.6 },
    { x: 48.0, y: 37.6 },
    { x: 52.0, y: 42.2 },
    { x: 55.4, y: 45.0, sharp: true },
    // Curves up into mid-right inner tongue
    { x: 55.4, y: 36.8 },
    { x: 59.6, y: 32.2 },
    { x: 65.0, y: 28.0 },
    { x: 67.2, y: 25.8, sharp: true },
    { x: 68.4, y: 29.6 },
    { x: 65.2, y: 35.6 },
    { x: 64.0, y: 40.8 },
    { x: 66.8, y: 46.2 },
    { x: 65.2, y: 52.2 },
    { x: 60.6, y: 56.6 },
    { x: 59.6, y: 60.4, sharp: true },
    // Sweeps right into right-outer orange tongue
    { x: 68.0, y: 56.4 },
    { x: 74.6, y: 52.0 },
    { x: 77.2, y: 46.2 },
    { x: 77.2, y: 44.0, sharp: true },
    { x: 79.8, y: 48.4 },
    { x: 80.5, y: 54.4 },
    { x: 78.0, y: 60.2 },
    { x: 72.2, y: 63.4 },
    { x: 65.0, y: 64.2 },
    { x: 59.4, y: 67.6 },
    { x: 55.0, y: 71.2, sharp: true },
    // Inner valley dipping back up along dark crimson core
    { x: 57.6, y: 63.8 },
    { x: 55.4, y: 58.0 },
    { x: 58.2, y: 53.0 },
    { x: 56.0, y: 49.4, sharp: true },
    { x: 52.4, y: 53.2 },
    { x: 49.8, y: 51.0 },
    { x: 51.2, y: 45.4 },
    { x: 48.8, y: 41.2, sharp: true },
    { x: 45.6, y: 45.6 },
    { x: 43.4, y: 48.4 },
    { x: 42.6, y: 44.6, sharp: true },
    { x: 40.6, y: 48.4 },
    { x: 42.4, y: 53.4 },
    { x: 39.2, y: 59.2 },
    { x: 38.2, y: 63.6, sharp: true },
    { x: 36.2, y: 57.8 },
    { x: 34.4, y: 54.4 },
    { x: 32.8, y: 60.2 },
    { x: 31.4, y: 65.8, sharp: true },
    // Outer left of left-upper inner tongue
    { x: 30.6, y: 57.8 },
    { x: 27.6, y: 52.0 },
    { x: 22.8, y: 48.2 },
    { x: 21.0, y: 43.6 },
    { x: 24.4, y: 44.6, sharp: true },
    { x: 22.0, y: 39.8 },
    { x: 24.4, y: 35.0 },
    { x: 25.4, y: 33.2, sharp: true },
    { x: 26.8, y: 38.4 },
    { x: 29.8, y: 43.2 },
    { x: 34.6, y: 46.2 },
    { x: 35.6, y: 51.8, sharp: true },
    { x: 37.8, y: 47.4 },
    { x: 41.2, y: 43.4 },
    { x: 41.6, y: 37.6 },
    { x: 37.4, y: 32.4 },
    { x: 35.2, y: 27.8 },
    { x: 37.6, y: 23.6 },
    { x: 43.0, y: 19.6 },
    { x: 49.0, y: 15.0 },
  ],
  // 2) Far-left lower roaring orange tongue
  [
    { x: 10.6, y: 48.6, sharp: true },
    { x: 14.0, y: 53.2 },
    { x: 20.6, y: 56.2 },
    { x: 26.6, y: 59.0 },
    { x: 30.0, y: 63.8 },
    { x: 34.0, y: 66.8 },
    { x: 35.2, y: 71.2, sharp: true },
    { x: 29.8, y: 69.2 },
    { x: 26.2, y: 65.4 },
    { x: 23.2, y: 63.4 },
    { x: 24.8, y: 69.8 },
    { x: 27.4, y: 74.2, sharp: true },
    { x: 21.4, y: 73.6 },
    { x: 17.8, y: 71.0 },
    { x: 21.0, y: 77.2 },
    { x: 27.6, y: 80.2 },
    { x: 36.2, y: 82.8, sharp: true },
    { x: 25.4, y: 81.6 },
    { x: 16.0, y: 78.2 },
    { x: 9.4, y: 73.2 },
    { x: 7.4, y: 70.0, sharp: true },
    { x: 13.8, y: 71.0 },
    { x: 16.8, y: 68.8 },
    { x: 14.6, y: 64.0 },
    { x: 10.2, y: 59.2 },
    { x: 8.6, y: 54.0 },
  ],
  // 3) Far-right sweeping lower orange flame wing
  [
    { x: 86.4, y: 61.6, sharp: true },
    { x: 87.6, y: 66.4 },
    { x: 86.2, y: 72.2 },
    { x: 81.4, y: 76.8 },
    { x: 73.2, y: 80.2 },
    { x: 62.6, y: 82.0, sharp: true },
    { x: 69.4, y: 78.4 },
    { x: 71.2, y: 74.8 },
    { x: 66.2, y: 76.0 },
    { x: 62.2, y: 74.8, sharp: true },
    { x: 66.4, y: 70.0 },
    { x: 68.4, y: 65.2 },
    { x: 66.6, y: 64.0 },
    { x: 71.2, y: 60.4 },
    { x: 74.8, y: 61.6 },
    { x: 73.2, y: 66.4 },
    { x: 71.2, y: 70.2 },
    { x: 76.8, y: 69.2 },
    { x: 82.6, y: 66.0 },
  ],
  // 4) Iconic inner central roaring heart flame
  [
    { x: 47.6, y: 55.2, sharp: true },
    { x: 50.6, y: 58.6 },
    { x: 50.8, y: 63.4 },
    { x: 54.4, y: 66.4 },
    { x: 56.2, y: 69.6 },
    { x: 59.6, y: 72.8 },
    { x: 60.8, y: 77.6 },
    { x: 55.6, y: 82.0 },
    { x: 52.6, y: 82.6, sharp: true },
    { x: 54.4, y: 78.4 },
    { x: 50.2, y: 79.6 },
    { x: 49.0, y: 76.0 },
    { x: 45.6, y: 77.6 },
    { x: 44.2, y: 74.2 },
    { x: 41.2, y: 72.2 },
    { x: 38.6, y: 69.2 },
    { x: 37.8, y: 66.6, sharp: true },
    { x: 41.6, y: 68.2 },
    { x: 43.2, y: 64.6 },
    { x: 43.8, y: 59.8 },
  ],
  // 5) Small lower-left dancing inner orange lick
  [
    { x: 32.8, y: 71.4, sharp: true },
    { x: 37.6, y: 73.2 },
    { x: 42.0, y: 76.4 },
    { x: 43.8, y: 81.2 },
    { x: 39.4, y: 82.6 },
    { x: 34.4, y: 81.2 },
    { x: 31.4, y: 77.4 },
    { x: 31.6, y: 73.6 },
  ],
];

/** Deep crimson negative-space swirl pockets layered back on top for rich fidelity */
export const INNER_RED_ACCENTS: readonly (readonly ControlVertex[])[] = [
  [
    { x: 20.6, y: 64.2, sharp: true },
    { x: 23.0, y: 67.2 },
    { x: 23.2, y: 71.2 },
    { x: 19.8, y: 70.2 },
    { x: 18.8, y: 66.8 },
  ],
];

/**
 * Generates an organic, rounded mushroom-tab jigsaw curve from p0 to p1.
 * Reversing the resulting point array guarantees 100% mathematically watertight
 * interlocking seams between adjacent pieces.
 */
export interface TabSpec {
  /** Position along segment [0.22..0.78] */
  t: number;
  /** Direction perpendicular to p0->p1 (+1 = left normal, -1 = right normal) */
  side: 1 | -1;
  /** Neck & bulb width as fraction of segment length (clamped to world units) */
  size?: number;
  /** Slight organic skew */
  skew?: number;
}

function cubicBezier(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return [
    mt2 * mt * p0[0] + 3 * mt2 * t * p1[0] + 3 * mt * t2 * p2[0] + t2 * t * p3[0],
    mt2 * mt * p0[1] + 3 * mt2 * t * p1[1] + 3 * mt * t2 * p2[1] + t2 * t * p3[1],
  ];
}

export function buildJigsawEdge(
  p0: Pt,
  p1: Pt,
  tabs: readonly TabSpec[],
  bow = 0,
): Pt[] {
  const dx = p1[0] - p0[0];
  const dy = p1[1] - p0[1];
  const len = Math.hypot(dx, dy);
  if (len < 0.001) return [p0, p1];

  const tx = dx / len;
  const ty = dy / len;
  // Left-hand perpendicular unit normal in grid coords
  const nx = -ty;
  const ny = tx;

  const evalAt = (s: number, n: number): Pt => {
    // Gentle organic S/arc bow along the seam so grooves echo real flowing flames
    const arc = Math.sin(s * Math.PI) * bow;
    return [
      p0[0] + tx * (s * len) + nx * (n + arc),
      p0[1] + ty * (s * len) + ny * (n + arc),
    ];
  };

  if (tabs.length === 0) {
    const pts: Pt[] = [];
    const steps = 8;
    for (let i = 0; i <= steps; i++) {
      pts.push(evalAt(i / steps, 0));
    }
    return pts;
  }

  const sorted = [...tabs].sort((a, b) => a.t - b.t);
  const out: Pt[] = [p0];
  let cursorS = 0;

  for (const tab of sorted) {
    // Classic rounded Survivor-puzzle jigsaw ear dimensions in photo-grid units
    const radius = Math.min(tab.size ?? 2.35, len * 0.22);
    const halfSpanS = (radius * 1.12) / len;
    const neckHalfS = (radius * 0.44) / len;
    const bulbHalfS = (radius * 0.96) / len;
    const height = radius * 1.48 * tab.side;
    const dip = -radius * 0.14 * tab.side;
    const skewS = ((tab.skew ?? 0) * radius) / len;

    const sStart = Math.max(cursorS + 0.02, tab.t - halfSpanS);
    const sEnd = Math.min(0.98, tab.t + halfSpanS);
    if (sEnd - sStart < 0.06) continue;

    // Gentle lead-in segment up to start of tab
    const leadSteps = 3;
    for (let k = 1; k <= leadSteps; k++) {
      out.push(evalAt(cursorS + ((sStart - cursorS) * k) / leadSteps, 0));
    }

    const sMid = (sStart + sEnd) * 0.5 + skewS;
    const sNeckL = sMid - neckHalfS;
    const sNeckR = sMid + neckHalfS;
    const sBulbL = sMid - bulbHalfS;
    const sBulbR = sMid + bulbHalfS;

    // Four smooth cubic Bézier segments defining the pinched neck & round interlocking ear
    const a0 = evalAt(sStart, 0);
    const a1 = evalAt(sStart + (sNeckL - sStart) * 0.7, dip);
    const a2 = evalAt(sNeckL - neckHalfS * 0.12, height * 0.16);
    const a3 = evalAt(sNeckL, height * 0.42);

    const b1 = evalAt(sBulbL - neckHalfS * 0.18, height * 0.72);
    const b2 = evalAt(sBulbL + bulbHalfS * 0.2, height * 1.04);
    const b3 = evalAt(sMid, height);

    const c1 = evalAt(sBulbR - bulbHalfS * 0.2, height * 1.04);
    const c2 = evalAt(sBulbR + neckHalfS * 0.18, height * 0.72);
    const c3 = evalAt(sNeckR, height * 0.42);

    const d1 = evalAt(sNeckR + neckHalfS * 0.12, height * 0.16);
    const d2 = evalAt(sEnd - (sEnd - sNeckR) * 0.7, dip);
    const d3 = evalAt(sEnd, 0);

    const segs: [Pt, Pt, Pt, Pt][] = [
      [a0, a1, a2, a3],
      [a3, b1, b2, b3],
      [b3, c1, c2, c3],
      [c3, d1, d2, d3],
    ];
    for (const [q0, q1, q2, q3] of segs) {
      for (let k = 1; k <= 6; k++) {
        out.push(cubicBezier(q0, q1, q2, q3, k / 6));
      }
    }

    cursorS = sEnd;
  }

  // Trailing segment to p1
  const tailSteps = 3;
  for (let k = 1; k <= tailSteps; k++) {
    out.push(evalAt(cursorS + ((1 - cursorS) * k) / tailSteps, 0));
  }
  return out;
}

/**
 * Curved baseline path along the broad bottom row of the flame where the secret message
 * "let's make a game together!" is engraved across the bottom interlocking pieces.
 */
export const SECRET_MESSAGE = "let's make a game together!";

/** Evaluates (gx, gy, tangentAngleRad) along the graceful bottom message smile curve, t in [0..1] */
export function evalMessageCurve(t: number): { gx: number; gy: number; angle: number } {
  // Spans x = 15.8 .. 79.4 safely inside the solid flame body above the bottom rim
  const p0: Pt = [15.4, 73.2];
  const p1: Pt = [34.5, 81.2];
  const p2: Pt = [60.8, 81.2];
  const p3: Pt = [79.8, 73.4];

  const [gx, gy] = cubicBezier(p0, p1, p2, p3, t);
  const dt = 0.002;
  const [ax, ay] = cubicBezier(p0, p1, p2, p3, Math.max(0, t - dt));
  const [bx, by] = cubicBezier(p0, p1, p2, p3, Math.min(1, t + dt));
  // Compute tangent angle in true pixel/world aspect ratio so characters stand perpendicular
  const angle = Math.atan2((by - ay) * GRID_ASPECT_Y, (bx - ax) * GRID_ASPECT_X);
  return { gx, gy, angle };
}

/**
 * Shared edge-lattice describing the 20 interlocking Survivor flame puzzle cells.
 * Every interior edge is built once and shared (reversed) between adjacent cells
 * so physical tabs and sockets interlock with zero cracks.
 */
export interface RawCellSpec {
  id: string;
  label: string;
  /** Row index 0 (apex) .. 5 (bottom message row) */
  row: number;
  /** True for pieces along the bottom curved tier carrying the secret message */
  hasMessage: boolean;
  /** Ordered vertex keys forming a clockwise closed cell polygon */
  verts: readonly string[];
}

export const LATTICE_NODES: Readonly<Record<string, Pt>> = {
  // Top boundary (above apex)
  T0: [0, 0],
  T1: [32, 0],
  T2: [61, 0],
  T3: [70.8, 0],
  T4: [100, 0],

  // Seam H1 (~y = 18.2: upper-most cut on the tall central flame tip, exact photo match!)
  A0: [0, 18.0],
  A1: [31.5, 17.8],
  A2: [60.8, 18.2],

  // Seam H2 (~y = 28.6: second cut across upper center flame belly)
  B1: [31.2, 28.4],
  B2: [55.2, 29.0],

  // Seam H3 (~y = 40.4: sweeps across upper-left tip, center waist, mid-right tongue)
  C0: [0, 40.8],
  C1: [17.0, 40.8],
  C2: [35.2, 40.4],
  C3: [52.0, 40.2],
  C4: [70.6, 42.5],

  // Seam H4 (~y = 51.6: cuts through heart of flame, right-outer tip, mid-left flank)
  D0: [0, 52.0],
  D1: [19.8, 51.6],
  D2: [35.4, 51.4],
  D3: [51.8, 51.6],
  D4: [69.6, 51.2],
  D5: [100, 49.5],

  // Seam H5 (~y = 62.6: lower-mid body across all 5 bands)
  E0: [0, 62.0],
  E1: [21.5, 62.0],
  E2: [36.2, 62.6],
  E3: [52.6, 62.4],
  E4: [68.8, 62.0],
  E5: [79.7, 61.6],
  E6: [88.0, 51.5],

  // Seam H6 (graceful upward smile curve separating the bottom secret-message row!)
  F0: [0, 67.4],
  F1: [24.2, 70.0],
  F2: [39.2, 71.8],
  F3: [54.6, 71.8],
  F4: [68.4, 69.8],
  F5: [100, 67.2],

  // Bottom boundary (below base rim)
  G0: [0, 92],
  G1: [26.8, 92],
  G2: [40.4, 92],
  G3: [54.2, 92],
  G4: [67.8, 92],
  G5: [100, 92],
};

interface SharedEdgeDef {
  tabs: readonly TabSpec[];
  bow?: number;
}

/** Key helper for canonical undirected edge lookup */
function edgeKey(a: string, b: string): string {
  return `${a}->${b}`;
}

/**
 * Interior interlocking jigsaw tab specifications tuned specifically to match
 * the curved rounded grooves visible in the uploaded Survivor Flame Puzzle photo.
 */
const EDGE_SPECS: Readonly<Record<string, SharedEdgeDef>> = {
  // H1 across top center flame tip
  'A1->A2': { tabs: [{ t: 0.72, side: 1, size: 2.15, skew: -0.08 }], bow: 0.9 },

  // H2 across upper center flame tongue (iconic swirling cut from photo!)
  'B1->B2': { tabs: [{ t: 0.28, side: -1, size: 1.95 }, { t: 0.68, side: 1, size: 2.2 }], bow: 0.4 },

  // H3 across left-upper, center waist, and mid-right
  'C1->C2': { tabs: [{ t: 0.5, side: 1, size: 2.05 }], bow: 0.5 },
  'C2->C3': { tabs: [{ t: 0.54, side: -1, size: 2.25 }], bow: -0.5 },
  'C3->C4': { tabs: [{ t: 0.5, side: 1, size: 2.2 }], bow: 0.6 },

  // H4 across the middle flame band
  'D1->D2': { tabs: [{ t: 0.48, side: -1, size: 2.15 }], bow: 0.3 },
  'D2->D3': { tabs: [{ t: 0.52, side: 1, size: 2.25 }], bow: -0.4 },
  'D3->D4': { tabs: [{ t: 0.5, side: -1, size: 2.25 }], bow: 0.5 },
  'D4->D5': { tabs: [{ t: 0.24, side: 1, size: 2.05 }], bow: 0.4 },

  // H5 across the lower-mid body
  'E0->E1': { tabs: [{ t: 0.62, side: 1, size: 2.0 }], bow: -0.4 },
  'E1->E2': { tabs: [{ t: 0.48, side: 1, size: 2.15 }], bow: 0.4 },
  'E2->E3': { tabs: [{ t: 0.52, side: -1, size: 2.25 }], bow: -0.3 },
  'E3->E4': { tabs: [{ t: 0.48, side: 1, size: 2.2 }], bow: 0.4 },
  'E4->E5': { tabs: [{ t: 0.52, side: -1, size: 2.05 }], bow: -0.3 },

  // H6 smile seam directly above the curved bottom message band!
  'F0->F1': { tabs: [{ t: 0.62, side: -1, size: 1.85 }], bow: -0.6 },
  'F1->F2': { tabs: [{ t: 0.5, side: 1, size: 1.95 }], bow: 0.3 },
  'F2->F3': { tabs: [{ t: 0.5, side: -1, size: 2.0 }], bow: 0.2 },
  'F3->F4': { tabs: [{ t: 0.5, side: 1, size: 1.95 }], bow: 0.3 },
  'F4->F5': { tabs: [{ t: 0.34, side: -1, size: 1.9 }], bow: -0.6 },

  // Vertical fanning seams between adjacent columns
  'C2->D2': { tabs: [{ t: 0.5, side: 1, size: 2.0 }], bow: -0.3 },
  'C3->D3': { tabs: [{ t: 0.48, side: -1, size: 2.05 }], bow: 0.3 },
  'C4->D4': { tabs: [{ t: 0.55, side: 1, size: 1.8 }], bow: -0.2 },

  'D1->E1': { tabs: [{ t: 0.5, side: -1, size: 1.95 }], bow: 0.3 },
  'D2->E2': { tabs: [{ t: 0.52, side: -1, size: 2.05 }], bow: -0.3 },
  'D3->E3': { tabs: [{ t: 0.48, side: 1, size: 2.1 }], bow: 0.3 },
  'D4->E4': { tabs: [{ t: 0.52, side: -1, size: 2.05 }], bow: -0.3 },

  'E1->F1': { tabs: [{ t: 0.5, side: 1, size: 1.65 }], bow: 0.2 },
  'E2->F2': { tabs: [{ t: 0.5, side: 1, size: 1.75 }], bow: -0.2 },
  'E3->F3': { tabs: [{ t: 0.5, side: -1, size: 1.75 }], bow: 0.2 },
  'E4->F4': { tabs: [{ t: 0.5, side: 1, size: 1.7 }], bow: -0.2 },

  // Vertical seams dividing the 5 bottom secret-message pieces (compact tabs so letters stay crisp!)
  'F1->G1': { tabs: [{ t: 0.38, side: -1, size: 1.8 }], bow: 0.2 },
  'F2->G2': { tabs: [{ t: 0.42, side: 1, size: 1.85 }], bow: -0.2 },
  'F3->G3': { tabs: [{ t: 0.42, side: -1, size: 1.85 }], bow: 0.2 },
  'F4->G4': { tabs: [{ t: 0.38, side: 1, size: 1.8 }], bow: -0.2 },
};

/** 22 watertight interlocking cells clipped against the outer Survivor flame silhouette */
export const PUZZLE_CELLS: readonly RawCellSpec[] = [
  // Row 0: Center Apex Tip
  { id: 'r0-apex', label: 'Center Apex', row: 0, hasMessage: false, verts: ['T1', 'T2', 'A2', 'A1'] },

  // Row 1: Upper Center Flame
  { id: 'r1-upper', label: 'Upper Crown', row: 1, hasMessage: false, verts: ['A1', 'A2', 'B2', 'B1'] },

  // Row 2: Three rising tongues (Left-upper tip, Center waist, Mid-right tall tip)
  { id: 'r2-left', label: 'Left Spire', row: 2, hasMessage: false, verts: ['T0', 'T1', 'A1', 'B1', 'C2', 'C1', 'C0', 'A0'] },
  { id: 'r2-center', label: 'Center Waist', row: 2, hasMessage: false, verts: ['B1', 'B2', 'C3', 'C2'] },
  { id: 'r2-right', label: 'Right Spire', row: 2, hasMessage: false, verts: ['T2', 'T3', 'C4', 'C3', 'B2', 'A2'] },

  // Row 3: Upper Heart & Right Outer Tip
  { id: 'r3-left', label: 'Left Shoulder', row: 3, hasMessage: false, verts: ['C1', 'C2', 'D2', 'D1'] },
  { id: 'r3-center', label: 'Inner Blaze', row: 3, hasMessage: false, verts: ['C2', 'C3', 'D3', 'D2'] },
  { id: 'r3-right', label: 'Right Shoulder', row: 3, hasMessage: false, verts: ['C3', 'C4', 'D4', 'D3'] },
  { id: 'r3-far-right', label: 'East Tip', row: 3, hasMessage: false, verts: ['T3', 'T4', 'D5', 'D4', 'C4'] },

  // Row 4: Full Roaring Mid-Section (5 interlocking pieces)
  { id: 'r4-far-left', label: 'West Tongue', row: 4, hasMessage: false, verts: ['C0', 'C1', 'D1', 'E1', 'E0', 'D0'] },
  { id: 'r4-left', label: 'Left Hearth', row: 4, hasMessage: false, verts: ['D1', 'D2', 'E2', 'E1'] },
  { id: 'r4-center', label: 'Flame Heart', row: 4, hasMessage: false, verts: ['D2', 'D3', 'E3', 'E2'] },
  { id: 'r4-right', label: 'Right Hearth', row: 4, hasMessage: false, verts: ['D3', 'D4', 'E4', 'E3'] },
  { id: 'r4-far-right', label: 'East Flank', row: 4, hasMessage: false, verts: ['D4', 'D5', 'E6', 'E5', 'E4'] },

  // Row 5: Lower Ember Band (3 inner core pieces flanking the sweeping outer wings)
  { id: 'r5-left', label: 'Lower Left', row: 5, hasMessage: false, verts: ['E1', 'E2', 'F2', 'F1'] },
  { id: 'r5-center', label: 'Ember Core', row: 5, hasMessage: false, verts: ['E2', 'E3', 'F3', 'F2'] },
  { id: 'r5-right', label: 'Lower Right', row: 5, hasMessage: false, verts: ['E3', 'E4', 'F4', 'F3'] },

  // Row 6: Broad Curved Bottom Row — holds the secret message "let's make a game together!"
  { id: 'r6-msg-0', label: 'Base Left Wing', row: 6, hasMessage: true, verts: ['E0', 'E1', 'F1', 'G1', 'G0', 'F0'] },
  { id: 'r6-msg-1', label: 'Base Inner Left', row: 6, hasMessage: true, verts: ['F1', 'F2', 'G2', 'G1'] },
  { id: 'r6-msg-2', label: 'Base Keystone', row: 6, hasMessage: true, verts: ['F2', 'F3', 'G3', 'G2'] },
  { id: 'r6-msg-3', label: 'Base Inner Right', row: 6, hasMessage: true, verts: ['F3', 'F4', 'G4', 'G3'] },
  { id: 'r6-msg-4', label: 'Base Right Wing', row: 6, hasMessage: true, verts: ['E4', 'E5', 'E6', 'F5', 'G5', 'G4', 'F4'] },
];

/** Construct the closed grid-space polygon ring for a RawCellSpec with guaranteed shared seams */
export function buildCellPolygon(cell: RawCellSpec): Pt[] {
  const ring: Pt[] = [];
  const vs = cell.verts;
  for (let i = 0; i < vs.length; i++) {
    const aKey = vs[i];
    const bKey = vs[(i + 1) % vs.length];
    const pA = LATTICE_NODES[aKey];
    const pB = LATTICE_NODES[bKey];
    const fwd = EDGE_SPECS[edgeKey(aKey, bKey)];
    const rev = EDGE_SPECS[edgeKey(bKey, aKey)];

    let seg: Pt[];
    if (fwd) {
      seg = buildJigsawEdge(pA, pB, fwd.tabs, fwd.bow ?? 0);
    } else if (rev) {
      seg = buildJigsawEdge(pB, pA, rev.tabs, rev.bow ?? 0).reverse();
    } else {
      seg = [pA, pB];
    }

    // Avoid duplicating corner vertex between consecutive edges
    for (let k = 0; k < seg.length - 1; k++) {
      ring.push(seg[k]);
    }
  }
  return ring;
}
