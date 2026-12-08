/**
 * Concise, mathematically exact builders for Gothic compass-and-straightedge lessons.
 */

import {
  TAU,
  pt,
  dist,
  midpoint,
  polar,
  rotatePt,
  rotatePrimitive,
  makeArc,
  makeArcBetween,
  generateSymmetryEchoes,
} from './geometry.js';

export {
  TAU,
  pt,
  dist,
  midpoint,
  polar,
  rotatePt,
  rotatePrimitive,
  makeArc,
  makeArcBetween,
  generateSymmetryEchoes,
};

export function cLine(p1, p2, extra = {}) {
  return { kind: 'construction-line', p1: { x: p1.x, y: p1.y }, p2: { x: p2.x, y: p2.y }, ...extra };
}

export function cCircle(center, rOrPt, extra = {}) {
  const r = typeof rOrPt === 'number' ? rOrPt : dist(center, rOrPt);
  return { kind: 'construction-circle', cx: center.x, cy: center.y, r, ...extra };
}

export function iSeg(p1, p2, order = 1) {
  return { kind: 'ink-segment', p1: { x: p1.x, y: p1.y }, p2: { x: p2.x, y: p2.y }, order };
}

export function iCircle(center, rOrPt, order = 1) {
  const r = typeof rOrPt === 'number' ? rOrPt : dist(center, rOrPt);
  return { kind: 'ink-circle', cx: center.x, cy: center.y, r, order };
}

export function iArc(center, startPt, endPt, options = {}) {
  const arc = makeArcBetween(center, startPt, endPt, options);
  arc.order = options.order || 1;
  return arc;
}

export function iArcAngles(cx, cy, r, degStart, degEnd, ccw = true, order = 1) {
  const arc = makeArc(cx, cy, r, (degStart * Math.PI) / 180, (degEnd * Math.PI) / 180, ccw);
  arc.order = order;
  return arc;
}

/**
 * Exact Steiner packed foil circle radius inside outer circle of radius R for n-fold symmetry:
 * r_n = R * sin(pi/n) / (1 + sin(pi/n)), center distance d_n = R - r_n.
 */
export function steinerFoil(R, n) {
  const s = Math.sin(Math.PI / n);
  const r = (R * s) / (1 + s);
  const d = R - r;
  return { r, d, innerEyeR: R - 2 * r };
}

/**
 * Create a lesson step definition.
 * - `targets`: primitives the student personally constructs/inks in this step
 * - `echoes`: optional rotational copies that blossom automatically once targets complete
 * - `centerLinks`: optional [{ from, through, to, mode: 'external'|'internal' }] tangent vectors
 * - `demoActions`: hints for animated brass-compass demonstration ({ center, radiusPt, startPt, endPt })
 */
export function makeStep({
  title,
  mode, // 'construction' | 'ink'
  tool, // 'compass' | 'straightedge'
  instruction,
  whyItWorks,
  techniqueTag = '',
  targets,
  echoes = [],
  landmarks = [],
  highlightPoints = [],
  centerLinks = [],
}) {
  return {
    title,
    mode,
    tool,
    instruction,
    whyItWorks,
    techniqueTag,
    targets,
    echoes,
    landmarks,
    highlightPoints,
    centerLinks,
  };
}
