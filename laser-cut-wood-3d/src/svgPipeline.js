/**
 * True Vector SVG → Multi-Layer 3D Laser-Cut Wood Pipeline.
 *
 * Unlike the raster pixel segmentation pipeline, this preserves pure smooth
 * vector geometry with zero pixelation:
 *  1. Parses SVG via Three.js SVGLoader + live DOM inspection (honoring exact
 *     CSS colors, <style>, currentColor, gradient stop fallback, visibility /
 *     display:none, ancestor opacity, fill-rule, paint-order, stroke-dasharray,
 *     and transform-scaled stroke-width).
 *  2. Adaptively flattens cubic/quadratic Beziers and arcs using recursive
 *     De Casteljau / analytical sagitta flatness error (no coarse fixed-step
 *     polygonal faceting!).
 *  3. Expands / flattens all stroked lines & curves into exact closed 2D fill
 *     polygons (round/square/butt caps, round/miter/bevel joins, miter limits,
 *     dashed strokes, and self-intersection-safe boolean unioning), treating
 *     strokes identically to filled shapes of the same exact color.
 *  4. Groups elements by exact normalized #rrggbb color (with optional near-
 *     color merge tolerance defaulting strictly to 0 = exact match).
 *  5. Resolves exact 2D boolean painter's-order occlusion (AABB-accelerated,
 *     balanced divide-and-conquer polygon-clipping) and builds strictly
 *     additive cumulative wood sheets (sheet[L] = union(colors >= L)).
 *  6. Triangulates each sheet via Earcut (ShapeUtils.triangulateShape) and
 *     extrudes crease-aware smooth vertical charred laser-cut walls, plus
 *     synchronized high-resolution HalfFloat height/SDF/palette textures for
 *     the GPU Horizon AO & softbox shadow bakers.
 */

import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import polygonClipping from 'polygon-clipping';

import { rgbToOklab } from './segmentation.js';
import { computeChamferDistance, Float32Builder } from './meshBuilder.js';

const CREASE_COS = Math.cos((42 * Math.PI) / 180);
const QUANT = 100000; // 1e-5 world-unit snapping for exact boolean predicates
const MIN_SEG_LEN = 0.00018;
const MIN_RING_AREA = 1.5e-5;

export const SVG_SMOOTHNESS_TOL = {
  standard: 0.009,
  smooth: 0.0032,
  ultra: 0.0012
};

const q = (v) => Math.round(v * QUANT) / QUANT;

// Reusable tiny canvas context for exact browser CSS Color Level 4 normalization
let _colorCtx = null;
function getColorCtx() {
  if (!_colorCtx) {
    const c = document.createElement('canvas');
    c.width = 1;
    c.height = 1;
    _colorCtx = c.getContext('2d', { willReadFrequently: true });
  }
  return _colorCtx;
}

function getInlineOrAttr(node, propName) {
  if (!node || node.nodeType !== 1) return null;
  if (node.style && node.style.getPropertyValue) {
    const inlineVal = node.style.getPropertyValue(propName);
    if (inlineVal && inlineVal.trim()) return inlineVal.trim();
  }
  const attrVal = node.getAttribute ? node.getAttribute(propName) : null;
  if (attrVal && attrVal.trim()) return attrVal.trim();
  return null;
}

function getInheritedProp(node, propName, fallback = null) {
  let cur = node;
  while (cur && cur.nodeType === 1) {
    const v = getInlineOrAttr(cur, propName);
    if (v && v !== 'inherit') return v;
    cur = cur.parentNode;
  }
  return fallback;
}

function isNodeHidden(node) {
  let cur = node;
  while (cur && cur.nodeType === 1) {
    const disp = getInlineOrAttr(cur, 'display');
    if (disp && disp.toLowerCase() === 'none') return true;
    const vis = getInlineOrAttr(cur, 'visibility');
    if (vis) {
      const vl = vis.toLowerCase();
      if (vl === 'hidden' || vl === 'collapse') return true;
    }
    cur = cur.parentNode;
  }
  return false;
}

function getCumulativeOpacity(node) {
  let op = 1.0;
  let cur = node;
  while (cur && cur.nodeType === 1) {
    const raw = getInlineOrAttr(cur, 'opacity');
    if (raw !== null) {
      const parsed = Number.parseFloat(raw);
      if (Number.isFinite(parsed)) op *= Math.max(0, Math.min(1, parsed));
    }
    cur = cur.parentNode;
  }
  return op;
}

/**
 * Compute isotropic scale factor sqrt(|det(M)|) from ancestor SVG transform
 * attributes so stroke-width scales accurately inside transformed groups.
 */
function parseTransformDetScale(transformStr) {
  if (!transformStr) return 1.0;
  let det = 1.0;
  const re = /([a-zA-Z]+)\s*\(([^)]*)\)/g;
  let m;
  while ((m = re.exec(transformStr)) !== null) {
    const fn = m[1].toLowerCase();
    const nums = m[2]
      .trim()
      .split(/[\s,]+/)
      .map(Number)
      .filter(Number.isFinite);
    if (fn === 'scale' && nums.length >= 1) {
      const sx = nums[0];
      const sy = nums.length >= 2 ? nums[1] : sx;
      det *= Math.abs(sx * sy);
    } else if (fn === 'matrix' && nums.length >= 6) {
      const [a, b, c, d] = nums;
      det *= Math.abs(a * d - b * c);
    }
  }
  return det > 0 ? Math.sqrt(det) : 1.0;
}

function getAncestorStrokeScale(node) {
  const vecEffect = getInlineOrAttr(node, 'vector-effect');
  if (vecEffect && vecEffect.includes('non-scaling-stroke')) return 1.0;

  let scale = 1.0;
  let cur = node;
  while (cur && cur.nodeType === 1) {
    const tf = cur.getAttribute ? cur.getAttribute('transform') : null;
    if (tf) scale *= parseTransformDetScale(tf);
    cur = cur.parentNode;
  }
  return scale;
}

function buildGradientStopMap(xml) {
  const map = new Map();
  if (!xml || !xml.querySelectorAll) return map;
  const grads = xml.querySelectorAll('linearGradient, radialGradient');
  for (const g of grads) {
    const id = g.getAttribute('id');
    if (!id) continue;
    const stop = g.querySelector('stop');
    if (!stop) continue;
    const col = getInlineOrAttr(stop, 'stop-color');
    if (col) map.set(id, col);
  }
  return map;
}

/**
 * Parse all <style> blocks in an SVG into { selector, props: Map<kebabProp, value> }
 * so hyphenated CSS properties (stroke-width, stroke-linecap, stroke-linejoin,
 * stroke-miterlimit, stroke-dasharray, fill-rule, paint-order, etc.) resolve
 * accurately — fixing Three.js SVGLoader's camelCase lookup gap on Illustrator SVGs.
 */
function parseSvgStyleRules(xml) {
  const rules = [];
  if (!xml || !xml.querySelectorAll) return rules;
  const styleNodes = xml.querySelectorAll('style');
  for (const sn of styleNodes) {
    const raw = (sn.textContent || '').replace(/\/\*[\s\S]*?\*\//g, '');
    const blockRe = /([^{}]+)\{([^{}]+)\}/g;
    let m;
    while ((m = blockRe.exec(raw)) !== null) {
      const selectors = m[1]
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s && !s.startsWith('@'));
      const props = new Map();
      const decls = m[2].split(';');
      for (const decl of decls) {
        const colon = decl.indexOf(':');
        if (colon < 1) continue;
        const prop = decl.slice(0, colon).trim().toLowerCase();
        const val = decl
          .slice(colon + 1)
          .replace(/!important/i, '')
          .trim();
        if (prop && val) props.set(prop, val);
      }
      if (props.size === 0) continue;
      for (const selector of selectors) {
        rules.push({ selector, props });
      }
    }
  }
  return rules;
}

function getCssRuleProp(node, propName, styleRules) {
  if (!node || node.nodeType !== 1 || !node.matches || styleRules.length === 0) return null;
  let found = null;
  for (let i = 0; i < styleRules.length; i++) {
    const r = styleRules[i];
    if (!r.props.has(propName)) continue;
    try {
      if (node.matches(r.selector)) {
        found = r.props.get(propName);
      }
    } catch {
      // Ignore unsupported/malformed selector syntax
    }
  }
  return found;
}

/**
 * Resolve an inherited SVG CSS property respecting cascade order:
 * inline style > <style> sheet rule > presentation attribute > ancestor inheritance.
 */
function resolveSvgProp(node, propName, styleRules, fallback = null) {
  let cur = node;
  while (cur && cur.nodeType === 1) {
    if (cur.style && cur.style.getPropertyValue) {
      const inlineVal = cur.style.getPropertyValue(propName);
      if (inlineVal && inlineVal.trim() && inlineVal.trim() !== 'inherit') {
        return inlineVal.trim();
      }
    }
    const cssVal = getCssRuleProp(cur, propName, styleRules);
    if (cssVal && cssVal !== 'inherit') return cssVal;

    const attrVal = cur.getAttribute ? cur.getAttribute(propName) : null;
    if (attrVal && attrVal.trim() && attrVal.trim() !== 'inherit') {
      return attrVal.trim();
    }
    cur = cur.parentNode;
  }
  return fallback;
}

function parseSvgLengthPx(raw, fallback = null) {
  if (raw === null || raw === undefined) return fallback;
  const m = String(raw).trim().match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*([a-z%]*)$/i);
  if (!m) return fallback;
  const num = Number.parseFloat(m[1]);
  if (!Number.isFinite(num)) return fallback;
  const unit = (m[2] || '').toLowerCase();
  // Standard CSS/SVG 96 DPI unit conversions
  switch (unit) {
    case '':
    case 'px': return num;
    case 'pt': return num * (96 / 72);
    case 'pc': return num * 16;
    case 'in': return num * 96;
    case 'cm': return num * (96 / 2.54);
    case 'mm': return num * (96 / 25.4);
    default: return num;
  }
}

/**
 * Normalize any valid CSS color (hex3/4/6/8, rgb/rgba, hsl/hsla, named color,
 * currentColor, gradient url fallback) into exact canonical { hex: '#rrggbb', alpha }.
 */
function normalizeCssColor(rawColor, node, gradientMap) {
  if (!rawColor) return null;
  let str = String(rawColor).trim();
  if (!str) return null;
  const lower = str.toLowerCase();
  if (lower === 'none' || lower === 'transparent') return null;

  if (lower === 'currentcolor') {
    str = getInheritedProp(node, 'color', '#000000');
  } else if (lower.startsWith('url(')) {
    const idMatch = str.match(/url\(\s*['"]?#([^'")\s]+)['"]?\s*\)/i);
    if (idMatch && gradientMap.has(idMatch[1])) {
      str = gradientMap.get(idMatch[1]);
    } else {
      return null;
    }
  }

  const ctx = getColorCtx();
  ctx.clearRect(0, 0, 1, 1);
  // Reset to a sentinel first to verify the browser accepted the color syntax
  ctx.fillStyle = 'rgba(0, 0, 0, 0)';
  ctx.fillStyle = str;
  const parsed = ctx.fillStyle;
  if (parsed === 'rgba(0, 0, 0, 0)' && !lower.includes('0')) return null;

  if (parsed.startsWith('#') && parsed.length === 7) {
    return { hex: parsed.toLowerCase(), alpha: 1.0 };
  }

  const rgbaMatch = parsed.match(
    /rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/i
  );
  if (rgbaMatch) {
    const r = Math.max(0, Math.min(255, Math.round(Number(rgbaMatch[1]))));
    const g = Math.max(0, Math.min(255, Math.round(Number(rgbaMatch[2]))));
    const b = Math.max(0, Math.min(255, Math.round(Number(rgbaMatch[3]))));
    const a = rgbaMatch[4] !== undefined ? Math.max(0, Math.min(1, Number(rgbaMatch[4]))) : 1.0;
    if (a <= 0.005) return null;
    const h = (v) => v.toString(16).padStart(2, '0');
    return { hex: `#${h(r)}${h(g)}${h(b)}`, alpha: a };
  }

  // Fallback pixel rasterization (handles exotic CSS Color 4 formats like oklch/lab/color())
  ctx.fillRect(0, 0, 1, 1);
  const px = ctx.getImageData(0, 0, 1, 1).data;
  if (px[3] <= 1) return null;
  const h = (v) => v.toString(16).padStart(2, '0');
  return { hex: `#${h(px[0])}${h(px[1])}${h(px[2])}`, alpha: px[3] / 255 };
}

function parseDashArray(raw, scale) {
  if (!raw || raw.toLowerCase() === 'none') return null;
  const vals = raw
    .trim()
    .split(/[\s,]+/)
    .map((s) => Number.parseFloat(s) * scale)
    .filter((v) => Number.isFinite(v) && v >= 0);
  if (vals.length === 0) return null;
  const total = vals.reduce((acc, v) => acc + v, 0);
  if (total <= 1e-6) return null;
  // Per SVG spec, odd-length dasharray is duplicated to become even-length
  return vals.length % 2 === 1 ? vals.concat(vals) : vals;
}

// ---------------------------------------------------------------------------
// Adaptive Curve Flattening (De Casteljau + Exact Analytical Ellipse Sagitta)
// ---------------------------------------------------------------------------

function pointToSegDistSq(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-12) return (px - ax) ** 2 + (py - ay) ** 2;
  const cross = (px - ax) * dy - (py - ay) * dx;
  return (cross * cross) / lenSq;
}

function subdivideQuad(x0, y0, x1, y1, x2, y2, tolSq, out, depth = 0) {
  // Exact quadratic Bezier flatness bound: distance(P1, chord) / 2 <= tol
  if (depth >= 9 || pointToSegDistSq(x1, y1, x0, y0, x2, y2) <= tolSq * 4.0) {
    out.push([x2, y2]);
    return;
  }
  const x01 = (x0 + x1) * 0.5, y01 = (y0 + y1) * 0.5;
  const x12 = (x1 + x2) * 0.5, y12 = (y1 + y2) * 0.5;
  const x012 = (x01 + x12) * 0.5, y012 = (y01 + y12) * 0.5;
  subdivideQuad(x0, y0, x01, y01, x012, y012, tolSq, out, depth + 1);
  subdivideQuad(x012, y012, x12, y12, x2, y2, tolSq, out, depth + 1);
}

function subdivideCubic(x0, y0, x1, y1, x2, y2, x3, y3, tolSq, out, depth = 0) {
  // Exact cubic Bezier flatness bound: 0.75 * max(d(P1, chord), d(P2, chord)) <= tol
  if (depth >= 9) {
    out.push([x3, y3]);
    return;
  }
  const d1 = pointToSegDistSq(x1, y1, x0, y0, x3, y3);
  const d2 = pointToSegDistSq(x2, y2, x0, y0, x3, y3);
  if (Math.max(d1, d2) <= tolSq * 1.7778) {
    // Also verify midpoint stays close when control points lie near collinear cusp/loop
    const mx = (x0 + 3 * x1 + 3 * x2 + x3) * 0.125;
    const my = (y0 + 3 * y1 + 3 * y2 + y3) * 0.125;
    if (pointToSegDistSq(mx, my, x0, y0, x3, y3) <= tolSq) {
      out.push([x3, y3]);
      return;
    }
  }
  const x01 = (x0 + x1) * 0.5, y01 = (y0 + y1) * 0.5;
  const x12 = (x1 + x2) * 0.5, y12 = (y1 + y2) * 0.5;
  const x23 = (x2 + x3) * 0.5, y23 = (y2 + y3) * 0.5;
  const x012 = (x01 + x12) * 0.5, y012 = (y01 + y12) * 0.5;
  const x123 = (x12 + x23) * 0.5, y123 = (y12 + y23) * 0.5;
  const x0123 = (x012 + x123) * 0.5, y0123 = (y012 + y123) * 0.5;
  subdivideCubic(x0, y0, x01, y01, x012, y012, x0123, y0123, tolSq, out, depth + 1);
  subdivideCubic(x0123, y0123, x123, y123, x23, y23, x3, y3, tolSq, out, depth + 1);
}

/**
 * Sample a Three.js Path (subPath) adaptively into clean world-space [x, z] points.
 */
function flattenSubPathToWorld(subPath, centerX, centerY, worldScale, worldTol) {
  const curves = subPath.curves;
  if (!curves || curves.length === 0) return { points: [], isClosed: false };

  const toW = (p) => [(p.x - centerX) * worldScale, (p.y - centerY) * worldScale];
  const tolSq = worldTol * worldTol;
  const raw = [];

  for (let i = 0; i < curves.length; i++) {
    const c = curves[i];
    if (c.type === 'LineCurve') {
      const a = toW(c.v1);
      const b = toW(c.v2);
      if (raw.length === 0) raw.push(a);
      raw.push(b);
    } else if (c.type === 'QuadraticBezierCurve') {
      const a = toW(c.v0);
      const b = toW(c.v1);
      const d = toW(c.v2);
      if (raw.length === 0) raw.push(a);
      subdivideQuad(a[0], a[1], b[0], b[1], d[0], d[1], tolSq, raw);
    } else if (c.type === 'CubicBezierCurve') {
      const a = toW(c.v0);
      const b = toW(c.v1);
      const d = toW(c.v2);
      const e = toW(c.v3);
      if (raw.length === 0) raw.push(a);
      subdivideCubic(a[0], a[1], b[0], b[1], d[0], d[1], e[0], e[1], tolSq, raw);
    } else if (c.type === 'EllipseCurve') {
      const rMax = Math.max(Math.abs(c.xRadius), Math.abs(c.yRadius)) * worldScale;
      let dAngle = c.aEndAngle - c.aStartAngle;
      if (c.aClockwise) {
        while (dAngle >= 0) dAngle -= Math.PI * 2;
        if (Math.abs(c.aEndAngle - c.aStartAngle) < 1e-6) dAngle = 0;
      } else {
        while (dAngle <= 0 && Math.abs(c.aEndAngle - c.aStartAngle) > 1e-6) {
          dAngle += Math.PI * 2;
        }
      }
      const absDelta = Math.abs(dAngle);
      let steps = 8;
      if (rMax > worldTol * 1.1 && absDelta > 1e-5) {
        const cosVal = Math.max(-1, Math.min(1, 1 - worldTol / rMax));
        const stepAngle = Math.max(0.025, 2 * Math.acos(cosVal));
        steps = Math.max(6, Math.min(220, Math.ceil(absDelta / stepAngle)));
      }
      const pts = c.getPoints(steps);
      for (let k = raw.length === 0 ? 0 : 1; k < pts.length; k++) {
        raw.push(toW(pts[k]));
      }
    } else {
      const pts = c.getPoints(32);
      for (let k = raw.length === 0 ? 0 : 1; k < pts.length; k++) {
        raw.push(toW(pts[k]));
      }
    }
  }

  // Quantize & deduplicate consecutive coincident vertices
  const pts = [];
  for (let i = 0; i < raw.length; i++) {
    const x = q(raw[i][0]);
    const y = q(raw[i][1]);
    if (pts.length > 0) {
      const prev = pts[pts.length - 1];
      if (Math.hypot(x - prev[0], y - prev[1]) < MIN_SEG_LEN) continue;
    }
    pts.push([x, y]);
  }

  let isClosed = Boolean(subPath.autoClose);
  if (pts.length >= 2) {
    const first = pts[0];
    const last = pts[pts.length - 1];
    if (Math.hypot(last[0] - first[0], last[1] - first[1]) < 0.0012) {
      isClosed = true;
      pts.pop();
    }
  }
  return { points: pts, isClosed };
}

// ---------------------------------------------------------------------------
// Geometry & Boolean Helpers (polygon-clipping GeoJSON MultiPolygon)
// ---------------------------------------------------------------------------

/** Signed double-area of an open or closed ring in (X right, Z down) coords. */
function ringSignedArea2(ring) {
  let n = ring.length;
  if (n >= 2 && ring[0][0] === ring[n - 1][0] && ring[0][1] === ring[n - 1][1]) n--;
  if (n < 3) return 0;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    sum += a[0] * b[1] - b[0] * a[1];
  }
  return sum;
}

function makeClosedRing(openPts) {
  const out = [];
  for (let i = 0; i < openPts.length; i++) {
    const x = q(openPts[i][0]);
    const y = q(openPts[i][1]);
    if (out.length > 0) {
      const p = out[out.length - 1];
      if (Math.abs(x - p[0]) < 1e-6 && Math.abs(y - p[1]) < 1e-6) continue;
    }
    out.push([x, y]);
  }
  while (
    out.length > 1 &&
    Math.abs(out[0][0] - out[out.length - 1][0]) < 1e-6 &&
    Math.abs(out[0][1] - out[out.length - 1][1]) < 1e-6
  ) {
    out.pop();
  }
  if (out.length < 3) return null;
  if (Math.abs(ringSignedArea2(out)) * 0.5 < MIN_RING_AREA) return null;
  out.push([out[0][0], out[0][1]]);
  return out;
}

function pointInRing(px, py, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1];
    const xj = ring[j][0], yj = ring[j][1];
    if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function computeMultiPolyBBox(mp) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (let i = 0; i < mp.length; i++) {
    const outer = mp[i][0];
    for (let j = 0; j < outer.length; j++) {
      const x = outer[j][0], y = outer[j][1];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  return minX <= maxX ? [minX, minY, maxX, maxY] : null;
}

function bboxesOverlap(a, b) {
  return !(a[2] < b[0] || b[2] < a[0] || a[3] < b[1] || b[3] < a[1]);
}

function sanitizeMultiPoly(mp) {
  if (!mp || mp.length === 0) return [];
  const res = [];
  for (let i = 0; i < mp.length; i++) {
    const poly = mp[i];
    if (!poly || poly.length === 0) continue;
    const outer = makeClosedRing(poly[0]);
    if (!outer) continue;
    const cleaned = [outer];
    for (let h = 1; h < poly.length; h++) {
      const hole = makeClosedRing(poly[h]);
      if (hole) cleaned.push(hole);
    }
    res.push(cleaned);
  }
  return res;
}

function safeUnion(a, b) {
  if (!a || a.length === 0) return b || [];
  if (!b || b.length === 0) return a;
  try {
    return sanitizeMultiPoly(polygonClipping.union(a, b));
  } catch (err) {
    console.warn('SVG boolean union fallback:', err);
    return a.concat(b);
  }
}

function safeDifference(subject, clip) {
  if (!subject || subject.length === 0) return [];
  if (!clip || clip.length === 0) return subject;
  try {
    return sanitizeMultiPoly(polygonClipping.difference(subject, clip));
  } catch (err) {
    console.warn('SVG boolean difference fallback:', err);
    return subject;
  }
}

function safeXor(a, b) {
  if (!a || a.length === 0) return b || [];
  if (!b || b.length === 0) return a;
  try {
    return sanitizeMultiPoly(polygonClipping.xor(a, b));
  } catch (err) {
    console.warn('SVG boolean xor fallback:', err);
    return safeUnion(a, b);
  }
}

/**
 * Balanced divide-and-conquer binary-tree union: O(M log M) instead of O(M^2).
 */
function unionMany(multiPolys) {
  let queue = multiPolys.filter((mp) => mp && mp.length > 0);
  if (queue.length === 0) return [];
  while (queue.length > 1) {
    const next = [];
    for (let i = 0; i < queue.length; i += 2) {
      if (i + 1 < queue.length) {
        next.push(safeUnion(queue[i], queue[i + 1]));
      } else {
        next.push(queue[i]);
      }
    }
    queue = next;
  }
  return queue[0];
}

// ---------------------------------------------------------------------------
// Compound Fill Path Builder (Exact nonzero & evenodd fill-rule)
// ---------------------------------------------------------------------------

function buildFillMultiPolygon(subPathDataList, fillRule = 'nonzero') {
  const closedRings = [];
  for (const sp of subPathDataList) {
    if (sp.points.length < 3) continue;
    const ring = makeClosedRing(sp.points);
    if (!ring) continue;
    const area2 = ringSignedArea2(ring);
    if (Math.abs(area2) * 0.5 < MIN_RING_AREA) continue;
    closedRings.push({
      ring,
      area2,
      absArea: Math.abs(area2) * 0.5,
      sign: area2 > 0 ? 1 : -1,
      bbox: computeMultiPolyBBox([[ring]])
    });
  }
  if (closedRings.length === 0) return [];
  if (closedRings.length === 1) {
    // Run single-ring union to cleanly resolve any self-intersecting simple polygon (e.g. 5-pt star)
    try {
      return sanitizeMultiPoly(polygonClipping.union([[closedRings[0].ring]]));
    } catch {
      return [[closedRings[0].ring]];
    }
  }

  if (fillRule === 'evenodd') {
    let acc = [];
    for (const item of closedRings) {
      acc = safeXor(acc, [[item.ring]]);
    }
    return acc;
  }

  // Exact nonzero winding hierarchy: sort largest -> smallest area
  closedRings.sort((a, b) => b.absArea - a.absArea);
  const n = closedRings.length;
  const parent = new Int32Array(n).fill(-1);

  for (let i = 0; i < n; i++) {
    const testPt = closedRings[i].ring[0];
    // Walk backward from i-1 -> 0 to find smallest enclosing parent ring
    for (let j = i - 1; j >= 0; j--) {
      const pb = closedRings[j].bbox;
      if (testPt[0] < pb[0] || testPt[0] > pb[2] || testPt[1] < pb[1] || testPt[1] > pb[3]) {
        continue;
      }
      if (pointInRing(testPt[0], testPt[1], closedRings[j].ring)) {
        parent[i] = j;
        break;
      }
    }
  }

  // Accumulate winding number top-down (largest outer rings first)
  const winding = new Int32Array(n);
  let result = [];
  for (let i = 0; i < n; i++) {
    const p = parent[i];
    const parentW = p >= 0 ? winding[p] : 0;
    const curW = parentW + closedRings[i].sign;
    winding[i] = curW;

    const ringMp = [[closedRings[i].ring]];
    if (parentW === 0 && curW !== 0) {
      result = safeUnion(result, ringMp);
    } else if (parentW !== 0 && curW === 0) {
      result = safeDifference(result, ringMp);
    } else if (curW !== 0) {
      // Overlapping same-sign solid ring
      result = safeUnion(result, ringMp);
    }
  }
  return result;
}

// ---------------------------------------------------------------------------
// Smooth, Self-Intersection-Safe 2D Stroke Expansion (Lines → Fill Polygons)
// ---------------------------------------------------------------------------

function splitPolylineByDashes(points, isClosed, dashArray, dashOffset = 0) {
  const segPts = isClosed ? points.concat([points[0]]) : points;
  if (segPts.length < 2) return [];

  const totalPattern = dashArray.reduce((a, b) => a + b, 0);
  let offset = ((dashOffset % totalPattern) + totalPattern) % totalPattern;

  // Advance pattern cursor to initial dashOffset
  let patIdx = 0;
  let patRem = dashArray[0];
  while (offset > patRem) {
    offset -= patRem;
    patIdx = (patIdx + 1) % dashArray.length;
    patRem = dashArray[patIdx];
  }
  patRem -= offset;

  const outPolylines = [];
  let curDash = patIdx % 2 === 0 ? [segPts[0]] : null;

  for (let i = 0; i < segPts.length - 1; i++) {
    let ax = segPts[i][0], ay = segPts[i][1];
    const bx = segPts[i + 1][0], by = segPts[i + 1][1];
    let segRem = Math.hypot(bx - ax, by - ay);
    if (segRem < 1e-8) continue;
    const ux = (bx - ax) / segRem;
    const uy = (by - ay) / segRem;

    while (segRem > 1e-8) {
      const step = Math.min(segRem, patRem);
      const nx = ax + ux * step;
      const ny = ay + uy * step;
      if (curDash) curDash.push([q(nx), q(ny)]);

      ax = nx; ay = ny;
      segRem -= step;
      patRem -= step;

      if (patRem <= 1e-8) {
        patIdx = (patIdx + 1) % dashArray.length;
        patRem = dashArray[patIdx];
        const isDraw = patIdx % 2 === 0;
        if (isDraw) {
          curDash = [[q(ax), q(ay)]];
        } else if (curDash) {
          if (curDash.length >= 2) outPolylines.push({ points: curDash, isClosed: false });
          curDash = null;
        }
      }
    }
  }
  if (curDash && curDash.length >= 2) {
    outPolylines.push({ points: curDash, isClosed: false });
  }
  return outPolylines;
}

function buildArcPoints(cx, cy, r, startAngle, deltaAngle, worldTol) {
  const absDelta = Math.abs(deltaAngle);
  if (absDelta < 1e-4) return [];
  const cosVal = r > worldTol * 1.1 ? Math.max(-1, Math.min(1, 1 - worldTol / r)) : 0.85;
  const maxStep = Math.max(0.08, 2 * Math.acos(cosVal));
  const steps = Math.max(2, Math.min(48, Math.ceil(absDelta / maxStep)));
  const pts = [];
  for (let k = 1; k < steps; k++) {
    const a = startAngle + (deltaAngle * k) / steps;
    pts.push([q(cx + Math.cos(a) * r), q(cy + Math.sin(a) * r)]);
  }
  return pts;
}

function buildCirclePolygon(cx, cy, r, worldTol) {
  const cosVal = r > worldTol * 1.1 ? Math.max(-1, Math.min(1, 1 - worldTol / r)) : 0.85;
  const maxStep = Math.max(0.06, 2 * Math.acos(cosVal));
  const steps = Math.max(12, Math.min(96, Math.ceil((Math.PI * 2) / maxStep)));
  const pts = [];
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    pts.push([q(cx + Math.cos(a) * r), q(cy + Math.sin(a) * r)]);
  }
  const ring = makeClosedRing(pts);
  return ring ? [[ring]] : [];
}

function buildJoinPolygon(px, py, n1x, n1y, n2x, n2y, t1x, t1y, t2x, t2y, r, lineJoin, miterLimit, worldTol) {
  const cross = t1x * t2y - t1y * t2x;
  if (Math.abs(cross) < 1e-4) return null;

  // Choose outward normal side of the bend
  // Left normal is (-ty, tx). If cross > 0 (turning toward +left), outer side is RIGHT (-n).
  // If cross < 0 (turning toward +right), outer side is LEFT (+n).
  const sign = cross > 0 ? -1 : 1;
  const o1x = n1x * sign, o1y = n1y * sign;
  const o2x = n2x * sign, o2y = n2y * sign;

  const p1 = [q(px + o1x * r), q(py + o1y * r)];
  const p2 = [q(px + o2x * r), q(py + o2y * r)];
  const center = [q(px), q(py)];

  if (lineJoin === 'round') {
    const a1 = Math.atan2(o1y, o1x);
    let a2 = Math.atan2(o2y, o2x);
    let delta = a2 - a1;
    // Sweep around the short exterior angle
    while (delta > Math.PI) delta -= Math.PI * 2;
    while (delta < -Math.PI) delta += Math.PI * 2;
    const arc = buildArcPoints(px, py, r, a1, delta, worldTol);
    const ring = makeClosedRing([center, p1, ...arc, p2]);
    return ring ? [[ring]] : null;
  }

  if (lineJoin === 'miter') {
    const bx = o1x + o2x;
    const by = o1y + o2y;
    const bLen = Math.hypot(bx, by);
    if (bLen > 1e-5) {
      const ubx = bx / bLen;
      const uby = by / bLen;
      const cosHalf = ubx * o1x + uby * o1y;
      if (cosHalf > 1e-4) {
        const miterRatio = 1.0 / cosHalf;
        if (miterRatio <= miterLimit) {
          const mLen = r * miterRatio;
          const mPt = [q(px + ubx * mLen), q(py + uby * mLen)];
          const ring = makeClosedRing([center, p1, mPt, p2]);
          return ring ? [[ring]] : null;
        }
      }
    }
    // Exceeds miterLimit -> fall back to exact SVG bevel
  }

  // Bevel join
  const ring = makeClosedRing([center, p1, p2]);
  return ring ? [[ring]] : null;
}

function buildCapPolygon(px, py, tx, ty, r, lineCap, worldTol) {
  // tx, ty points OUTWARD from the polyline endpoint
  const nx = -ty, ny = tx;
  if (lineCap === 'square') {
    const ring = makeClosedRing([
      [q(px + nx * r), q(py + ny * r)],
      [q(px + (nx + tx) * r), q(py + (ny + ty) * r)],
      [q(px + (-nx + tx) * r), q(py + (-ny + ty) * r)],
      [q(px - nx * r), q(py - ny * r)]
    ]);
    return ring ? [[ring]] : null;
  }
  if (lineCap === 'round') {
    const startAngle = Math.atan2(-ny, -nx);
    // Sweep +PI through the outward tangent direction (+tx, +ty)
    const midA = startAngle + Math.PI * 0.5;
    const testDot = Math.cos(midA) * tx + Math.sin(midA) * ty;
    const delta = testDot >= 0 ? Math.PI : -Math.PI;
    const pStart = [q(px - nx * r), q(py - ny * r)];
    const pEnd = [q(px + nx * r), q(py + ny * r)];
    const arc = buildArcPoints(px, py, r, startAngle, delta, worldTol);
    const ring = makeClosedRing([pStart, ...arc, pEnd]);
    return ring ? [[ring]] : null;
  }
  return null;
}

/**
 * Expand a single open or closed polyline into a list of clean simple MultiPolygons
 * ready for balanced union (guaranteed zero inner-rail fold-backs or bow-ties!).
 */
function expandSinglePolyline(points, isClosed, r, style, worldTol) {
  const { lineCap, lineJoin, miterLimit } = style;
  const pieces = [];

  if (points.length === 0) return pieces;
  if (points.length === 1) {
    if (lineCap === 'round') {
      const c = buildCirclePolygon(points[0][0], points[0][1], r, worldTol);
      if (c.length) pieces.push(c);
    } else if (lineCap === 'square') {
      const [x, y] = points[0];
      const ring = makeClosedRing([
        [q(x - r), q(y - r)],
        [q(x + r), q(y - r)],
        [q(x + r), q(y + r)],
        [q(x - r), q(y + r)]
      ]);
      if (ring) pieces.push([[ring]]);
    }
    return pieces;
  }

  // Build valid non-zero segments
  const segCount = isClosed ? points.length : points.length - 1;
  const segs = [];
  for (let i = 0; i < segCount; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy);
    if (len < 1e-6) continue;
    const tx = dx / len;
    const ty = dy / len;
    segs.push({ ax: a[0], ay: a[1], bx: b[0], by: b[1], tx, ty, nx: -ty, ny: tx, len });
  }
  if (segs.length === 0) return pieces;

  // Group consecutive gentle non-folding segments into clean mitered ribbon strips
  // (up to 14 segments per strip) -> ~12x fewer boolean ops while remaining 100% simple!
  const MAX_STRIP_SEGS = 14;
  const GENTLE_COS = Math.cos((16 * Math.PI) / 180);

  let stripL = [];
  let stripR = [];
  let stripLen = 0;

  const flushStrip = () => {
    if (stripL.length >= 2) {
      const pts = stripL.concat(stripR.slice().reverse());
      const ring = makeClosedRing(pts);
      if (ring) pieces.push([[ring]]);
    }
    stripL = [];
    stripR = [];
    stripLen = 0;
  };

  for (let i = 0; i < segs.length; i++) {
    const s = segs[i];
    if (stripLen === 0) {
      stripL.push([q(s.ax + s.nx * r), q(s.ay + s.ny * r)]);
      stripR.push([q(s.ax - s.nx * r), q(s.ay - s.ny * r)]);
    }

    const hasNext = i + 1 < segs.length;
    let canContinueMiter = false;
    let mxL = 0, myL = 0, mxR = 0, myR = 0;

    if (hasNext && stripLen + 1 < MAX_STRIP_SEGS) {
      const ns = segs[i + 1];
      const dot = s.tx * ns.tx + s.ty * ns.ty;
      if (dot >= GENTLE_COS) {
        const bx = s.nx + ns.nx;
        const by = s.ny + ns.ny;
        const bLen = Math.hypot(bx, by);
        if (bLen > 1e-5) {
          const ubx = bx / bLen;
          const uby = by / bLen;
          const cosHalf = ubx * s.nx + uby * s.ny;
          const sinHalf = Math.sqrt(Math.max(0, 1 - cosHalf * cosHalf));
          // Ensure inner offset vertex cannot fold past either segment midpoint!
          const innerPull = sinHalf > 1e-5 ? (r * sinHalf) / cosHalf : 0;
          if (cosHalf > 0.85 && innerPull < Math.min(s.len, ns.len) * 0.42) {
            const d = r / cosHalf;
            mxL = q(s.bx + ubx * d);
            myL = q(s.by + uby * d);
            mxR = q(s.bx - ubx * d);
            myR = q(s.by - uby * d);
            canContinueMiter = true;
          }
        }
      }
    }

    if (canContinueMiter) {
      stripL.push([mxL, myL]);
      stripR.push([mxR, myR]);
      stripLen++;
    } else {
      stripL.push([q(s.bx + s.nx * r), q(s.by + s.ny * r)]);
      stripR.push([q(s.bx - s.nx * r), q(s.by - s.ny * r)]);
      flushStrip();

      // Emit exact outer join polygon to weld cleanly to the next segment
      if (hasNext) {
        const ns = segs[i + 1];
        const jPoly = buildJoinPolygon(
          s.bx, s.by, s.nx, s.ny, ns.nx, ns.ny, s.tx, s.ty, ns.tx, ns.ty,
          r, lineJoin, miterLimit, worldTol
        );
        if (jPoly) pieces.push(jPoly);
      }
    }
  }
  flushStrip();

  // Close the seam between last and first segment if closed; otherwise add endcaps
  if (isClosed && segs.length >= 2) {
    const last = segs[segs.length - 1];
    const first = segs[0];
    const jPoly = buildJoinPolygon(
      first.ax, first.ay, last.nx, last.ny, first.nx, first.ny, last.tx, last.ty, first.tx, first.ty,
      r, lineJoin, miterLimit, worldTol
    );
    if (jPoly) pieces.push(jPoly);
  } else {
    const first = segs[0];
    const last = segs[segs.length - 1];
    const startCap = buildCapPolygon(first.ax, first.ay, -first.tx, -first.ty, r, lineCap, worldTol);
    const endCap = buildCapPolygon(last.bx, last.by, last.tx, last.ty, r, lineCap, worldTol);
    if (startCap) pieces.push(startCap);
    if (endCap) pieces.push(endCap);
  }

  return pieces;
}

function expandSubPathsStroke(subPathDataList, strokeWidthWorld, style, worldTol) {
  const r = strokeWidthWorld * 0.5;
  if (r < 0.0004) return [];

  const pieces = [];
  for (const sp of subPathDataList) {
    if (style.dashArray) {
      const dashes = splitPolylineByDashes(sp.points, sp.isClosed, style.dashArray, style.dashOffset);
      for (const d of dashes) {
        const expanded = expandSinglePolyline(d.points, false, r, style, worldTol);
        for (const p of expanded) pieces.push(p);
      }
    } else {
      const expanded = expandSinglePolyline(sp.points, sp.isClosed, r, style, worldTol);
      for (const p of expanded) pieces.push(p);
    }
  }
  return unionMany(pieces);
}

// ---------------------------------------------------------------------------
// Direct Vector MultiPolygon → Watertight Smooth 3D Wood Layer Geometry
// ---------------------------------------------------------------------------

function ensureWindingXZ(openPts, wantCCWFromPlusY) {
  // In (X right, Z down), shoelace sum < 0 is CCW looking down from +Y (outer ring)
  // and shoelace sum > 0 is CW looking down from +Y (hole ring).
  const area2 = ringSignedArea2(openPts);
  const isCCW = area2 < 0;
  if (isCCW !== wantCCWFromPlusY) {
    return openPts.slice().reverse();
  }
  return openPts;
}

function cleanOpenRing(closedRing) {
  const out = [];
  for (let i = 0; i < closedRing.length; i++) {
    const x = closedRing[i][0];
    const y = closedRing[i][1];
    if (out.length > 0) {
      const p = out[out.length - 1];
      if (Math.hypot(x - p[0], y - p[1]) < 1e-5) continue;
    }
    out.push([x, y]);
  }
  while (out.length > 1 && Math.hypot(out[0][0] - out[out.length - 1][0], out[0][1] - out[out.length - 1][1]) < 1e-5) {
    out.pop();
  }
  return out;
}

function buildVectorLayerGeometries(multiPoly, texWorldWidth, texWorldHeight) {
  const facePos = new Float32Builder(16384);
  const faceNorm = new Float32Builder(16384);
  const faceUv = new Float32Builder(10922);

  const wallPos = new Float32Builder(16384);
  const wallNorm = new Float32Builder(16384);
  const wallUv = new Float32Builder(10922);

  const invTexW = 1.0 / texWorldWidth;
  const invTexH = 1.0 / texWorldHeight;
  const toU = (wx) => wx * invTexW + 0.5;
  const toV = (wz) => wz * invTexH + 0.5;
  const wallUvFreq = 1.65;

  const emitWallLoop = (ring) => {
    const n = ring.length;
    if (n < 3) return;

    const segNx = new Float32Array(n);
    const segNz = new Float32Array(n);
    const segLen = new Float32Array(n);

    for (let i = 0; i < n; i++) {
      const a = ring[i];
      const b = ring[(i + 1) % n];
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const len = Math.hypot(dx, dz);
      segLen[i] = len;
      if (len > 1e-7) {
        // Outward normal for CCW outer & CW hole in (X right, Z down): (-dz, dx)
        segNx[i] = -dz / len;
        segNz[i] = dx / len;
      } else {
        segNx[i] = 1;
        segNz[i] = 0;
      }
    }

    let arc = 0;
    for (let i = 0; i < n; i++) {
      const len = segLen[i];
      if (len < 1e-6) continue;
      const a = ring[i];
      const b = ring[(i + 1) % n];
      const fnx = segNx[i];
      const fnz = segNz[i];

      const prevI = (i - 1 + n) % n;
      const nextI = (i + 1) % n;

      // Smooth normals across curves (< 42 deg turn), crisp normals at sharp corners
      let anx = fnx, anz = fnz;
      if (fnx * segNx[prevI] + fnz * segNz[prevI] > CREASE_COS) {
        const sx = fnx + segNx[prevI];
        const sz = fnz + segNz[prevI];
        const sl = Math.hypot(sx, sz);
        if (sl > 1e-5) { anx = sx / sl; anz = sz / sl; }
      }

      let bnx = fnx, bnz = fnz;
      if (fnx * segNx[nextI] + fnz * segNz[nextI] > CREASE_COS) {
        const sx = fnx + segNx[nextI];
        const sz = fnz + segNz[nextI];
        const sl = Math.hypot(sx, sz);
        if (sl > 1e-5) { bnx = sx / sl; bnz = sz / sl; }
      }

      const u0 = arc * wallUvFreq;
      arc += len;
      const u1 = arc * wallUvFreq;

      // Outward-facing vertical quad: (A_top, A_bot, B_bot) & (A_top, B_bot, B_top)
      wallPos.push3(a[0], 1.0, a[1]);
      wallPos.push3(a[0], 0.0, a[1]);
      wallPos.push3(b[0], 0.0, b[1]);
      wallNorm.push3(anx, 0, anz);
      wallNorm.push3(anx, 0, anz);
      wallNorm.push3(bnx, 0, bnz);
      wallUv.push2(u0, 1.0);
      wallUv.push2(u0, 0.0);
      wallUv.push2(u1, 0.0);

      wallPos.push3(a[0], 1.0, a[1]);
      wallPos.push3(b[0], 0.0, b[1]);
      wallPos.push3(b[0], 1.0, b[1]);
      wallNorm.push3(anx, 0, anz);
      wallNorm.push3(bnx, 0, bnz);
      wallNorm.push3(bnx, 0, bnz);
      wallUv.push2(u0, 1.0);
      wallUv.push2(u1, 0.0);
      wallUv.push2(u1, 1.0);
    }
  };

  for (let p = 0; p < multiPoly.length; p++) {
    const poly = multiPoly[p];
    if (!poly || poly.length === 0) continue;

    const rawOuter = cleanOpenRing(poly[0]);
    if (rawOuter.length < 3 || Math.abs(ringSignedArea2(rawOuter)) * 0.5 < MIN_RING_AREA) continue;
    const outer = ensureWindingXZ(rawOuter, true);

    const holes = [];
    for (let h = 1; h < poly.length; h++) {
      const rawHole = cleanOpenRing(poly[h]);
      if (rawHole.length < 3 || Math.abs(ringSignedArea2(rawHole)) * 0.5 < MIN_RING_AREA) continue;
      holes.push(ensureWindingXZ(rawHole, false));
    }

    // Build flat vertex list matching ShapeUtils.triangulateShape index order
    const allPts = [];
    const outerVec2 = outer.map((pt) => {
      allPts.push(pt);
      return new THREE.Vector2(pt[0], pt[1]);
    });
    const holeVec2s = holes.map((hole) =>
      hole.map((pt) => {
        allPts.push(pt);
        return new THREE.Vector2(pt[0], pt[1]);
      })
    );

    const tris = THREE.ShapeUtils.triangulateShape(outerVec2, holeVec2s);
    for (let t = 0; t < tris.length; t++) {
      const a = allPts[tris[t][0]];
      let b = allPts[tris[t][1]];
      let c = allPts[tris[t][2]];

      // Enforce exact +Y upward normal: (b-a) x (c-a) has y = (bz-az)*(cx-ax) - (bx-ax)*(cz-az)
      const ny = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]);
      if (Math.abs(ny) < 1e-11) continue;
      if (ny < 0) {
        const tmp = b; b = c; c = tmp;
      }

      const ua = toU(a[0]), va = toV(a[1]);
      const ub = toU(b[0]), vb = toV(b[1]);
      const uc = toU(c[0]), vc = toV(c[1]);

      // Top face (y = 1.0, normal +Y)
      facePos.push3(a[0], 1.0, a[1]);
      facePos.push3(b[0], 1.0, b[1]);
      facePos.push3(c[0], 1.0, c[1]);
      faceNorm.push3(0, 1, 0);
      faceNorm.push3(0, 1, 0);
      faceNorm.push3(0, 1, 0);
      faceUv.push2(ua, va);
      faceUv.push2(ub, vb);
      faceUv.push2(uc, vc);

      // Bottom face (y = 0.0, normal -Y)
      facePos.push3(a[0], 0.0, a[1]);
      facePos.push3(c[0], 0.0, c[1]);
      facePos.push3(b[0], 0.0, b[1]);
      faceNorm.push3(0, -1, 0);
      faceNorm.push3(0, -1, 0);
      faceNorm.push3(0, -1, 0);
      faceUv.push2(ua, va);
      faceUv.push2(uc, vc);
      faceUv.push2(ub, vb);
    }

    // Extrude crisp smooth-normal vertical walls for outer ring & every interior hole
    emitWallLoop(outer);
    for (let h = 0; h < holes.length; h++) emitWallLoop(holes[h]);
  }

  const faceGeo = new THREE.BufferGeometry();
  faceGeo.setAttribute('position', new THREE.BufferAttribute(facePos.toFloat32Array(), 3));
  faceGeo.setAttribute('normal', new THREE.BufferAttribute(faceNorm.toFloat32Array(), 3));
  faceGeo.setAttribute('uv', new THREE.BufferAttribute(faceUv.toFloat32Array(), 2));
  faceGeo.computeBoundingBox();
  faceGeo.computeBoundingSphere();

  const wallGeo = new THREE.BufferGeometry();
  wallGeo.setAttribute('position', new THREE.BufferAttribute(wallPos.toFloat32Array(), 3));
  wallGeo.setAttribute('normal', new THREE.BufferAttribute(wallNorm.toFloat32Array(), 3));
  wallGeo.setAttribute('uv', new THREE.BufferAttribute(wallUv.toFloat32Array(), 2));
  wallGeo.computeBoundingBox();
  wallGeo.computeBoundingSphere();

  return { faceGeo, wallGeo, triCount: facePos.length / 9 + wallPos.length / 9 };
}

// ---------------------------------------------------------------------------
// High-Res Synchronized Height/SDF/Palette Textures for GPU AO & Soft Shadows
// ---------------------------------------------------------------------------

function traceMultiPolyOnCanvas(ctx, multiPoly, texW, texH, texWorldW, texWorldH) {
  const sx = texW / texWorldW;
  const sy = texH / texWorldH;
  const ox = texW * 0.5;
  const oy = texH * 0.5;

  ctx.beginPath();
  for (let p = 0; p < multiPoly.length; p++) {
    const poly = multiPoly[p];
    for (let r = 0; r < poly.length; r++) {
      const ring = poly[r];
      if (ring.length < 3) continue;
      ctx.moveTo(ring[0][0] * sx + ox, ring[0][1] * sy + oy);
      for (let k = 1; k < ring.length; k++) {
        ctx.lineTo(ring[k][0] * sx + ox, ring[k][1] * sy + oy);
      }
      ctx.closePath();
    }
  }
}

function buildSynchronizedVectorTextures(
  sheetMultiPolys,
  rankToHex,
  texWorldW,
  texWorldH,
  maxTexDim = 768
) {
  const activeLayerCount = sheetMultiPolys.length;
  const scale = maxTexDim / Math.max(texWorldW, texWorldH);
  const width = Math.max(64, Math.round(texWorldW * scale));
  const height = Math.max(64, Math.round(texWorldH * scale));
  const total = width * height;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  // Accumulate exact anti-aliased float height [0..activeLayerCount] AND discrete heightGrid
  const smoothHeight = new Float32Array(total);
  const heightGrid = new Uint8Array(total);
  const paletteBytes = new Uint8Array(total * 4);
  for (let i = 0; i < total; i++) {
    paletteBytes[i * 4] = 225;
    paletteBytes[i * 4 + 1] = 204;
    paletteBytes[i * 4 + 2] = 170;
    paletteBytes[i * 4 + 3] = 255;
  }

  for (let idx = 0; idx < activeLayerCount; idx++) {
    const rank = idx + 1;
    const mp = sheetMultiPolys[idx];
    if (!mp || mp.length === 0) continue;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#ffffff';
    traceMultiPolyOnCanvas(ctx, mp, width, height, texWorldW, texWorldH);
    ctx.fill('evenodd');

    const img = ctx.getImageData(0, 0, width, height).data;
    const hex = rankToHex.get(rank) || '#d8bc8e';
    const r8 = parseInt(hex.slice(1, 3), 16);
    const g8 = parseInt(hex.slice(3, 5), 16);
    const b8 = parseInt(hex.slice(5, 7), 16);

    for (let i = 0; i < total; i++) {
      const a = img[i * 4 + 3];
      if (a === 0) continue;
      const cov = a / 255;
      smoothHeight[i] += cov;
      if (a >= 128) {
        heightGrid[i] = rank;
        const p = i * 4;
        paletteBytes[p] = r8;
        paletteBytes[p + 1] = g8;
        paletteBytes[p + 2] = b8;
        paletteBytes[p + 3] = 255;
      }
    }
  }

  // Compute cut-edge & rising-wall base distance transforms for subtle laser scorch & glue seam AO
  const cutSeeds = new Uint8Array(total);
  const wallSeeds = new Uint8Array(total);
  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const i = row + x;
      const h = heightGrid[i];
      if (h === 0) {
        cutSeeds[i] = 1;
        continue;
      }
      let hasLower = x === 0 || y === 0 || x === width - 1 || y === height - 1;
      let hasHigher = false;
      if (x > 0) {
        const nh = heightGrid[i - 1];
        if (nh < h) hasLower = true;
        if (nh > h) hasHigher = true;
      }
      if (x + 1 < width) {
        const nh = heightGrid[i + 1];
        if (nh < h) hasLower = true;
        if (nh > h) hasHigher = true;
      }
      if (y > 0) {
        const nh = heightGrid[i - width];
        if (nh < h) hasLower = true;
        if (nh > h) hasHigher = true;
      }
      if (y + 1 < height) {
        const nh = heightGrid[i + width];
        if (nh < h) hasLower = true;
        if (nh > h) hasHigher = true;
      }
      if (hasLower) cutSeeds[i] = 1;
      if (hasHigher) wallSeeds[i] = 1;
    }
  }

  const cutDist = computeChamferDistance(cutSeeds, width, height, 10);
  const wallDist = computeChamferDistance(wallSeeds, width, height, 10);

  const heightInfoHalf = new Uint16Array(total * 4);
  const invLayers = activeLayerCount > 0 ? 1.0 / activeLayerCount : 1.0;
  const toHalf = THREE.DataUtils.toHalfFloat;

  for (let i = 0; i < total; i++) {
    const p = i * 4;
    heightInfoHalf[p] = toHalf(Math.min(1.0, smoothHeight[i] * invLayers));
    // Slightly softer radius scale so laser-scorch halo feels silky-smooth on vector surfaces
    heightInfoHalf[p + 1] = toHalf(Math.min(1.0, (cutDist[i] + 0.45) / 7.5));
    heightInfoHalf[p + 2] = toHalf(Math.min(1.0, wallDist[i] / 7.5));
    heightInfoHalf[p + 3] = toHalf(heightGrid[i] * invLayers);
  }

  const heightInfoTexture = new THREE.DataTexture(
    heightInfoHalf,
    width,
    height,
    THREE.RGBAFormat,
    THREE.HalfFloatType
  );
  heightInfoTexture.minFilter = THREE.LinearFilter;
  heightInfoTexture.magFilter = THREE.LinearFilter;
  heightInfoTexture.wrapS = THREE.ClampToEdgeWrapping;
  heightInfoTexture.wrapT = THREE.ClampToEdgeWrapping;
  heightInfoTexture.flipY = false;
  heightInfoTexture.generateMipmaps = false;
  heightInfoTexture.needsUpdate = true;

  const paletteTexture = new THREE.DataTexture(
    paletteBytes,
    width,
    height,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  );
  paletteTexture.colorSpace = THREE.SRGBColorSpace;
  paletteTexture.minFilter = THREE.LinearFilter;
  paletteTexture.magFilter = THREE.LinearFilter;
  paletteTexture.wrapS = THREE.ClampToEdgeWrapping;
  paletteTexture.wrapT = THREE.ClampToEdgeWrapping;
  paletteTexture.flipY = false;
  paletteTexture.generateMipmaps = false;
  paletteTexture.needsUpdate = true;

  return { width, height, heightGrid, heightInfoTexture, paletteTexture };
}

function multiPolyArea(mp) {
  let area = 0;
  for (let i = 0; i < mp.length; i++) {
    const poly = mp[i];
    if (!poly || poly.length === 0) continue;
    area += Math.abs(ringSignedArea2(poly[0])) * 0.5;
    for (let h = 1; h < poly.length; h++) {
      area -= Math.abs(ringSignedArea2(poly[h])) * 0.5;
    }
  }
  return Math.max(0, area);
}

// ---------------------------------------------------------------------------
// Public Entry Points
// ---------------------------------------------------------------------------

/**
 * Parse an SVG text string into flat, stroke-expanded vector items ordered in
 * exact SVG painter's order, normalized to a 10-world-unit studio footprint.
 */
export function parseSvgToVectorItems(svgText, options = {}) {
  const { smoothness = 'smooth' } = options;
  const worldTol = SVG_SMOOTHNESS_TOL[smoothness] ?? SVG_SMOOTHNESS_TOL.smooth;

  const loader = new SVGLoader();
  const parsed = loader.parse(svgText);
  const gradientMap = buildGradientStopMap(parsed.xml);
  const styleRules = parseSvgStyleRules(parsed.xml);

  // Pass 1: Collect visible paths and compute exact world bounding box (including stroke half-widths)
  const visibleEntries = [];
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

  for (const shapePath of parsed.paths) {
    const node = shapePath.userData?.node;
    const style = shapePath.userData?.style || {};
    if (!shapePath.subPaths || shapePath.subPaths.length === 0) continue;
    if (node && isNodeHidden(node)) continue;
    if (node) {
      const cssDisp = getCssRuleProp(node, 'display', styleRules);
      if (cssDisp && cssDisp.toLowerCase() === 'none') continue;
      const cssVis = resolveSvgProp(node, 'visibility', styleRules, 'visible');
      if (cssVis && (cssVis.toLowerCase() === 'hidden' || cssVis.toLowerCase() === 'collapse')) continue;
    }

    const cumOpacity = node ? getCumulativeOpacity(node) : 1.0;
    if (cumOpacity <= 0.005) continue;

    const fillRaw = (node && resolveSvgProp(node, 'fill', styleRules, null)) ?? style.fill;
    const strokeRaw = (node && resolveSvgProp(node, 'stroke', styleRules, null)) ?? style.stroke;

    const fillOpStr = node ? resolveSvgProp(node, 'fill-opacity', styleRules, null) : null;
    const strokeOpStr = node ? resolveSvgProp(node, 'stroke-opacity', styleRules, null) : null;
    const fillOpacity =
      (fillOpStr !== null && Number.isFinite(Number.parseFloat(fillOpStr))
        ? Math.max(0, Math.min(1, Number.parseFloat(fillOpStr)))
        : (style.fillOpacity ?? 1.0)) * cumOpacity;
    const strokeOpacity =
      (strokeOpStr !== null && Number.isFinite(Number.parseFloat(strokeOpStr))
        ? Math.max(0, Math.min(1, Number.parseFloat(strokeOpStr)))
        : (style.strokeOpacity ?? 1.0)) * cumOpacity;

    const fillColor = fillOpacity > 0.005 ? normalizeCssColor(fillRaw, node, gradientMap) : null;
    const strokeColor = strokeOpacity > 0.005 ? normalizeCssColor(strokeRaw, node, gradientMap) : null;

    const strokeScale = node ? getAncestorStrokeScale(node) : 1.0;
    const swRawCss = node ? resolveSvgProp(node, 'stroke-width', styleRules, null) : null;
    const rawStrokeW =
      parseSvgLengthPx(swRawCss, null) ??
      (Number.isFinite(style.strokeWidth) ? style.strokeWidth : 1.0);
    const strokeWidthSvg = strokeColor && rawStrokeW > 0 ? rawStrokeW * strokeScale : 0;

    if (!fillColor && strokeWidthSvg <= 0) continue;

    const pad = strokeWidthSvg * 0.5;
    for (const sp of shapePath.subPaths) {
      const samplePts = sp.getPoints(16);
      for (let i = 0; i < samplePts.length; i++) {
        const px = samplePts[i].x;
        const py = samplePts[i].y;
        if (px - pad < minX) minX = px - pad;
        if (px + pad > maxX) maxX = px + pad;
        if (py - pad < minY) minY = py - pad;
        if (py + pad > maxY) maxY = py + pad;
      }
    }

    const paintOrderRaw = node
      ? resolveSvgProp(node, 'paint-order', styleRules, 'fill stroke')
      : 'fill stroke';
    const strokeFirst =
      paintOrderRaw &&
      paintOrderRaw.indexOf('stroke') >= 0 &&
      (paintOrderRaw.indexOf('fill') < 0 ||
        paintOrderRaw.indexOf('stroke') < paintOrderRaw.indexOf('fill'));

    const fillRule = (
      (node && resolveSvgProp(node, 'fill-rule', styleRules, null)) ||
      style.fillRule ||
      'nonzero'
    ).toLowerCase();
    const lineCap = (
      (node && resolveSvgProp(node, 'stroke-linecap', styleRules, null)) ||
      style.strokeLineCap ||
      'butt'
    ).toLowerCase();
    const lineJoin = (
      (node && resolveSvgProp(node, 'stroke-linejoin', styleRules, null)) ||
      style.strokeLineJoin ||
      'miter'
    ).toLowerCase();
    const miterRaw = node ? resolveSvgProp(node, 'stroke-miterlimit', styleRules, null) : null;
    const miterNum = miterRaw !== null ? Number.parseFloat(miterRaw) : style.strokeMiterLimit;

    const dashRaw = node ? resolveSvgProp(node, 'stroke-dasharray', styleRules, null) : null;
    const dashOffRaw = node ? resolveSvgProp(node, 'stroke-dashoffset', styleRules, '0') : '0';

    visibleEntries.push({
      shapePath,
      fillColor: fillColor ? fillColor.hex : null,
      fillRule,
      strokeColor: strokeWidthSvg > 0 && strokeColor ? strokeColor.hex : null,
      strokeWidthSvg,
      strokeScale,
      lineCap,
      lineJoin,
      miterLimit: Number.isFinite(miterNum) ? Math.max(1, miterNum) : 4,
      dashRaw,
      dashOffSvg: (parseSvgLengthPx(dashOffRaw, 0) || 0) * strokeScale,
      strokeFirst
    });
  }

  if (visibleEntries.length === 0 || !Number.isFinite(minX)) {
    return {
      items: [],
      worldWidth: 10,
      worldHeight: 10,
      texWorldWidth: 10.6,
      texWorldHeight: 10.6,
      strokeCount: 0,
      fillCount: 0
    };
  }

  const bboxW = Math.max(1e-4, maxX - minX);
  const bboxH = Math.max(1e-4, maxY - minY);
  const centerX = (minX + maxX) * 0.5;
  const centerY = (minY + maxY) * 0.5;
  const worldScale = 10.0 / Math.max(bboxW, bboxH);
  const worldWidth = bboxW * worldScale;
  const worldHeight = bboxH * worldScale;
  // Small margin around the silhouette inside the AO/shadow texture for crisp perimeter contact shadows
  const margin = 0.35;
  const texWorldWidth = worldWidth + margin * 2;
  const texWorldHeight = worldHeight + margin * 2;

  // Pass 2: Adaptively flatten curves & expand strokes into exact closed MultiPolygons
  const items = [];
  let strokeCount = 0;
  let fillCount = 0;

  for (const entry of visibleEntries) {
    const subPathDataList = entry.shapePath.subPaths
      .map((sp) => flattenSubPathToWorld(sp, centerX, centerY, worldScale, worldTol))
      .filter((sp) => sp.points.length >= 1);
    if (subPathDataList.length === 0) continue;

    const emitFill = () => {
      if (!entry.fillColor) return;
      const mp = buildFillMultiPolygon(subPathDataList, entry.fillRule);
      if (mp.length === 0) return;
      const bbox = computeMultiPolyBBox(mp);
      if (!bbox) return;
      items.push({ hex: entry.fillColor, poly: mp, bbox, kind: 'fill' });
      fillCount++;
    };

    const emitStroke = () => {
      if (!entry.strokeColor || entry.strokeWidthSvg <= 0) return;
      const swWorld = entry.strokeWidthSvg * worldScale;
      const dashArray = parseDashArray(entry.dashRaw, entry.strokeScale * worldScale);
      const mp = expandSubPathsStroke(
        subPathDataList,
        swWorld,
        {
          lineCap: entry.lineCap,
          lineJoin: entry.lineJoin,
          miterLimit: entry.miterLimit,
          dashArray,
          dashOffset: entry.dashOffSvg * worldScale
        },
        worldTol
      );
      if (mp.length === 0) return;
      const bbox = computeMultiPolyBBox(mp);
      if (!bbox) return;
      items.push({ hex: entry.strokeColor, poly: mp, bbox, kind: 'stroke' });
      strokeCount++;
    };

    if (entry.strokeFirst) {
      emitStroke();
      emitFill();
    } else {
      emitFill();
      emitStroke();
    }
  }

  return {
    items,
    worldWidth,
    worldHeight,
    texWorldWidth,
    texWorldHeight,
    strokeCount,
    fillCount
  };
}

/**
 * Group vector items by exact #rrggbb hex color (or optional OKLab merge tolerance),
 * resolve painter's-order boolean occlusion, build strictly additive wood sheets,
 * and extrude smooth unpixelated Three.js BufferGeometries + AO/SDF textures.
 */
export function buildVectorWoodModel(parsedSvg, options = {}) {
  const {
    invertOrder = false,
    whiteAsHole = true,
    layeringMode = 'painters-additive', // 'painters-additive' | 'direct-additive'
    colorMergeTol = 0.0, // 0.0 = strict exact #rrggbb color match!
    disabledColors = null, // Set<string> canonical hex keys forced to through-hole
    enabledColors = null, // Set<string> canonical hex keys explicitly overridden to solid (e.g. un-hole #ffffff)
    hiddenColors = null // Set<string> canonical hex keys temporarily hidden
  } = options;

  const { items, texWorldWidth, texWorldHeight, strokeCount, fillCount } = parsedSvg;
  if (!items || items.length === 0) {
    return {
      segResult: {
        width: 64,
        height: 64,
        clusters: [],
        activeLayerCount: 0,
        heightGrid: new Uint8Array(64 * 64),
        isVector: true,
        strokeCount: 0,
        fillCount: 0
      },
      modelData: null
    };
  }

  // 1. Canonical color mapping (strict exact hex when colorMergeTol === 0)
  const hexStats = new Map();
  for (const it of items) {
    const cur = hexStats.get(it.hex) || { hex: it.hex, area: 0, count: 0 };
    cur.area += multiPolyArea(it.poly);
    cur.count++;
    hexStats.set(it.hex, cur);
  }

  // Sort unique hexes by area descending so near-color merges snap tiny variants to dominant exact hex
  const uniqueList = Array.from(hexStats.values()).sort((a, b) => b.area - a.area);
  const canonicalOf = new Map();
  const reps = [];

  for (const u of uniqueList) {
    const r = parseInt(u.hex.slice(1, 3), 16);
    const g = parseInt(u.hex.slice(3, 5), 16);
    const b = parseInt(u.hex.slice(5, 7), 16);
    const [L, a, bl] = rgbToOklab(r, g, b);

    let matched = null;
    if (colorMergeTol > 0.0001) {
      const tolSq = colorMergeTol * colorMergeTol;
      for (const rep of reps) {
        const dSq = (L - rep.L) ** 2 + (a - rep.a) ** 2 + (bl - rep.b) ** 2;
        if (dSq <= tolSq) {
          matched = rep.hex;
          break;
        }
      }
    }

    if (matched) {
      canonicalOf.set(u.hex, matched);
    } else {
      canonicalOf.set(u.hex, u.hex);
      reps.push({ hex: u.hex, L, a, b: bl, fillCount: 0, strokeCount: 0 });
    }
  }

  const repMap = new Map(reps.map((r) => [r.hex, r]));
  const isColorEmpty = (hex) => {
    if (disabledColors && disabledColors.has(hex)) return true;
    if (enabledColors && enabledColors.has(hex)) return false;
    if (whiteAsHole && hex === '#ffffff') return true;
    return false;
  };

  // Track fill/stroke element counts per canonical color
  for (const it of items) {
    const cHex = canonicalOf.get(it.hex);
    const rep = repMap.get(cHex);
    if (rep) {
      if (it.kind === 'stroke') rep.strokeCount++;
      else rep.fillCount++;
    }
  }

  // 2. Resolve visible polygon contribution per exact canonical color
  const colorPolysList = new Map();
  for (const r of reps) colorPolysList.set(r.hex, []);

  if (layeringMode === 'painters-additive') {
    // Batch consecutive same-color items first for big speedups on tiled vector groups
    const runs = [];
    for (const it of items) {
      const cHex = canonicalOf.get(it.hex);
      if (runs.length > 0 && runs[runs.length - 1].hex === cHex) {
        runs[runs.length - 1].polys.push(it.poly);
      } else {
        runs.push({ hex: cHex, polys: [it.poly] });
      }
    }
    const mergedRuns = runs
      .map((run) => {
        const poly = unionMany(run.polys);
        return { hex: run.hex, poly, bbox: computeMultiPolyBBox(poly) };
      })
      .filter((r) => r.poly.length > 0 && r.bbox);

    // Walk front-to-back with AABB-filtered occlusion clipping so elements drawn on top
    // (including darker inset cutouts, bright strokes over dark fills, & white hole punches!)
    // cleanly clip whatever lies underneath them in SVG painter's order.
    const occluders = [];
    for (let i = mergedRuns.length - 1; i >= 0; i--) {
      const run = mergedRuns[i];
      let visible = run.poly;

      if (occluders.length > 0) {
        const overlapping = [];
        for (let j = 0; j < occluders.length; j++) {
          if (bboxesOverlap(run.bbox, occluders[j].bbox)) {
            overlapping.push(occluders[j].poly);
          }
        }
        if (overlapping.length > 0) {
          const clipMask = unionMany(overlapping);
          visible = safeDifference(visible, clipMask);
        }
      }

      if (visible.length > 0) {
        colorPolysList.get(run.hex).push(visible);
        const vb = computeMultiPolyBBox(visible);
        if (vb) occluders.push({ poly: visible, bbox: vb });
      }
    }
  } else {
    // Direct Additive by Color: union every fill & stroke of each exact color independently,
    // and punch any Hole / white cutout colors cleanly through all solid layers.
    const holePolys = [];
    for (const it of items) {
      const cHex = canonicalOf.get(it.hex);
      if (isColorEmpty(cHex)) {
        holePolys.push(it.poly);
      } else {
        colorPolysList.get(cHex).push(it.poly);
      }
    }
    if (holePolys.length > 0) {
      const holeMask = unionMany(holePolys);
      const holeBBox = computeMultiPolyBBox(holeMask);
      if (holeBBox) {
        for (const [hex, list] of colorPolysList.entries()) {
          if (isColorEmpty(hex) || list.length === 0) continue;
          const u = unionMany(list);
          const ub = computeMultiPolyBBox(u);
          colorPolysList.set(hex, ub && bboxesOverlap(ub, holeBBox) ? [safeDifference(u, holeMask)] : [u]);
        }
      }
    }
  }

  // Consolidate per-color visible MultiPolygons & areas
  const visibleByHex = new Map();
  let totalVisibleArea = 0;
  for (const r of reps) {
    const mp = unionMany(colorPolysList.get(r.hex));
    visibleByHex.set(r.hex, mp);
    const area = multiPolyArea(mp);
    r.visibleArea = area;
    if (!isColorEmpty(r.hex)) totalVisibleArea += area;
  }

  // Sort detected exact colors by OKLab lightness (darkest = bottom sheet, brightest = top sheet)
  reps.sort((u, v) => (invertOrder ? v.L - u.L : u.L - v.L));

  const clusters = [];
  const rankToHex = new Map();
  let activeRank = 0;

  for (let k = 0; k < reps.length; k++) {
    const r = reps[k];
    const isEmpty = isColorEmpty(r.hex);
    const isHidden = hiddenColors ? hiddenColors.has(r.hex) : false;
    // Skip completely occluded colors with zero visible area unless marked empty by user
    if (r.visibleArea < MIN_RING_AREA && !isEmpty) continue;

    let heightRank = 0;
    if (!isEmpty) {
      activeRank++;
      heightRank = activeRank;
      rankToHex.set(heightRank, r.hex);
    }

    clusters.push({
      id: r.hex, // canonical #rrggbb key
      heightRank,
      L: r.L,
      a: r.a,
      b: r.b,
      hex: r.hex,
      ratio: isEmpty ? 0 : r.visibleArea / Math.max(1e-6, totalVisibleArea),
      fillCount: r.fillCount,
      strokeCount: r.strokeCount,
      isEmpty,
      isHidden
    });
  }

  // 3. Build strictly additive cumulative vector wood sheets (top -> bottom):
  //    sheet[K] = color[K]
  //    sheet[L] = sheet[L + 1] ∪ color[L]
  const sheetMultiPolys = new Array(activeRank);
  let accumSheet = [];
  for (let rank = activeRank; rank >= 1; rank--) {
    const hex = rankToHex.get(rank);
    const layerMp = visibleByHex.get(hex) || [];
    accumSheet = safeUnion(accumSheet, layerMp);
    sheetMultiPolys[rank - 1] = accumSheet;
  }

  // 4. Extrude smooth pure-vector 3D meshes for each wood sheet
  const rankClusterMeta = new Map();
  for (const cl of clusters) {
    if (cl.heightRank > 0) rankClusterMeta.set(cl.heightRank, cl);
  }

  const layerGeometries = [];
  let totalTriangles = 0;

  for (let rank = 1; rank <= activeRank; rank++) {
    const mp = sheetMultiPolys[rank - 1];
    const { faceGeo, wallGeo, triCount } = buildVectorLayerGeometries(
      mp,
      texWorldWidth,
      texWorldHeight
    );
    totalTriangles += triCount;

    const meta = rankClusterMeta.get(rank);
    layerGeometries.push({
      rank,
      clusterId: meta.id,
      hex: meta.hex,
      isHidden: meta.isHidden,
      faceGeo,
      wallGeo,
      triCount
    });
  }

  // 5. Generate synchronized high-res HalfFloat height/SDF/palette textures for GPU AO & soft shadows
  const texData = buildSynchronizedVectorTextures(
    sheetMultiPolys,
    rankToHex,
    texWorldWidth,
    texWorldHeight,
    768
  );

  // Build diagnostic clusterMap for the 2D preview strip
  const clusterIndexByRank = new Int16Array(activeRank + 1).fill(-1);
  for (let i = 0; i < clusters.length; i++) {
    if (clusters[i].heightRank > 0) {
      clusterIndexByRank[clusters[i].heightRank] = i;
    }
  }
  const totalPx = texData.width * texData.height;
  const clusterMap = new Int16Array(totalPx).fill(-1);
  for (let i = 0; i < totalPx; i++) {
    const h = texData.heightGrid[i];
    if (h > 0) clusterMap[i] = clusterIndexByRank[h];
  }

  return {
    segResult: {
      width: texData.width,
      height: texData.height,
      clusters,
      clusterMap,
      heightGrid: texData.heightGrid,
      activeLayerCount: activeRank,
      isVector: true,
      strokeCount,
      fillCount
    },
    modelData: {
      width: texData.width,
      height: texData.height,
      worldWidth: texWorldWidth,
      worldHeight: texWorldHeight,
      activeLayerCount: activeRank,
      layerGeometries,
      totalTriangles,
      heightInfoTexture: texData.heightInfoTexture,
      paletteTexture: texData.paletteTexture,
      isVector: true
    }
  };
}
