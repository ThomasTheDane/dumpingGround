/**
 * Smooth sub-pixel Marching Squares 3D layer mesh builder & height/SDF packer.
 *
 * For each strictly additive sheet L in [1..activeLayerCount]:
 *  - Computes a gently smoothed scalar field S_L (preserving 1px filigree lines
 *    while turning jagged diagonal pixel staircases into smooth sub-pixel edges).
 *  - Runs exact 16-case in-cell Marching Squares triangulation with 2D greedy
 *    rectangle merging for interior flat cells (100% watertight, zero Earcut
 *    self-intersection risk, ~10x fewer flat triangles).
 *  - Extracts oriented contour wall segments, stitches continuous arc-length UVs,
 *    and computes crease-aware smooth normals (smooth curves + razor corners).
 *  - Produces normalized unit-thickness local geometry (y in [0, 1]) so sheet
 *    thickness and layer explode-spacing animate smoothly at 60 FPS with zero
 *    mesh rebuild!
 */

import * as THREE from 'three';

const ISO = 0.5;
const CREASE_COS = Math.cos((42 * Math.PI) / 180);

/**
 * Separable 3-tap smoothing kernel [w, 1 - 2w, w] on a (pw x ph) Float32 grid.
 * Using w = 0.15 preserves 1-pixel bridges/tips (> 0.5) while removing stair-stepping.
 */
function smoothScalarField(src, pw, ph, weight = 0.15) {
  const center = 1.0 - 2.0 * weight;
  const tmp = new Float32Array(pw * ph);
  const dst = new Float32Array(pw * ph);

  // Horizontal pass (keep 1-px outer border strictly 0)
  for (let y = 1; y < ph - 1; y++) {
    const row = y * pw;
    for (let x = 1; x < pw - 1; x++) {
      const i = row + x;
      tmp[i] = weight * src[i - 1] + center * src[i] + weight * src[i + 1];
    }
  }

  // Vertical pass
  for (let y = 1; y < ph - 1; y++) {
    const row = y * pw;
    for (let x = 1; x < pw - 1; x++) {
      const i = row + x;
      dst[i] = weight * tmp[i - pw] + center * tmp[i] + weight * tmp[i + pw];
    }
  }
  return dst;
}

/**
 * Fast 2-pass Chamfer 3-4 Euclidean distance transform from seed pixels (seed[i] === 1).
 * Returns distance in pixels as Float32Array.
 */
export function computeChamferDistance(seedMask, width, height, maxDist = 12) {
  const total = width * height;
  const INF = maxDist + 2;
  const dist = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    dist[i] = seedMask[i] ? 0 : INF;
  }

  const d1 = 1.0;
  const d2 = 1.41421356;

  // Forward pass (top-left -> bottom-right)
  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const i = row + x;
      let v = dist[i];
      if (v === 0) continue;
      if (x > 0) {
        const c = dist[i - 1] + d1;
        if (c < v) v = c;
      }
      if (y > 0) {
        const up = i - width;
        const c = dist[up] + d1;
        if (c < v) v = c;
        if (x > 0) {
          const c2 = dist[up - 1] + d2;
          if (c2 < v) v = c2;
        }
        if (x + 1 < width) {
          const c3 = dist[up + 1] + d2;
          if (c3 < v) v = c3;
        }
      }
      dist[i] = v;
    }
  }

  // Backward pass (bottom-right -> top-left)
  for (let y = height - 1; y >= 0; y--) {
    const row = y * width;
    for (let x = width - 1; x >= 0; x--) {
      const i = row + x;
      let v = dist[i];
      if (v === 0) continue;
      if (x + 1 < width) {
        const c = dist[i + 1] + d1;
        if (c < v) v = c;
      }
      if (y + 1 < height) {
        const dn = i + width;
        const c = dist[dn] + d1;
        if (c < v) v = c;
        if (x + 1 < width) {
          const c2 = dist[dn + 1] + d2;
          if (c2 < v) v = c2;
        }
        if (x > 0) {
          const c3 = dist[dn - 1] + d2;
          if (c3 < v) v = c3;
        }
      }
      dist[i] = v;
    }
  }
  return dist;
}

/**
 * Dynamic typed-array builder to avoid huge JS arrays and GC pressure.
 */
export class Float32Builder {
  constructor(initialCapacity = 8192) {
    this.data = new Float32Array(initialCapacity);
    this.length = 0;
  }
  ensure(extra) {
    const needed = this.length + extra;
    if (needed <= this.data.length) return;
    let nextCap = this.data.length * 2;
    while (nextCap < needed) nextCap *= 2;
    const next = new Float32Array(nextCap);
    next.set(this.data.subarray(0, this.length));
    this.data = next;
  }
  push2(a, b) {
    this.ensure(2);
    const i = this.length;
    this.data[i] = a;
    this.data[i + 1] = b;
    this.length = i + 2;
  }
  push3(a, b, c) {
    this.ensure(3);
    const i = this.length;
    this.data[i] = a;
    this.data[i + 1] = b;
    this.data[i + 2] = c;
    this.length = i + 3;
  }
  toFloat32Array() {
    return this.data.slice(0, this.length);
  }
}

/**
 * Build both top/bottom flat geometry AND smooth-normal vertical charred wall
 * geometry for a single additive layer L from its padded scalar field S.
 */
function buildSingleLayerGeometries(field, pw, ph, width, height, worldScale) {
  const halfW = width * 0.5 * worldScale;
  const halfH = height * 0.5 * worldScale;
  const invW = 1.0 / width;
  const invH = 1.0 / height;

  const toWX = (gx) => (gx - 0.5) * worldScale - halfW;
  const toWZ = (gy) => (gy - 0.5) * worldScale - halfH;
  const toU = (gx) => (gx - 0.5) * invW;
  const toV = (gy) => (gy - 0.5) * invH;

  const facePos = new Float32Builder(32768);
  const faceNorm = new Float32Builder(32768);
  const faceUv = new Float32Builder(21845);

  const cellsW = pw - 1;
  const cellsH = ph - 1;
  const fullGrid = new Uint8Array(cellsW * cellsH);

  // Raw wall segments: [ax, az, bx, bz] in padded grid coords
  const wallSegs = [];

  const emitFaceTri = (ax, ay, bx, by, cx, cy) => {
    const wax = toWX(ax), waz = toWZ(ay);
    const wbx = toWX(bx), wbz = toWZ(by);
    const wcx = toWX(cx), wcz = toWZ(cy);
    const ua = toU(ax), va = toV(ay);
    const ub = toU(bx), vb = toV(by);
    const uc = toU(cx), vc = toV(cy);

    // Top face (y = 1, CCW looking down from +Y -> normal +Y)
    facePos.push3(wax, 1.0, waz);
    facePos.push3(wbx, 1.0, wbz);
    facePos.push3(wcx, 1.0, wcz);
    faceNorm.push3(0, 1, 0);
    faceNorm.push3(0, 1, 0);
    faceNorm.push3(0, 1, 0);
    faceUv.push2(ua, va);
    faceUv.push2(ub, vb);
    faceUv.push2(uc, vc);

    // Bottom face (y = 0, reversed winding -> normal -Y)
    facePos.push3(wax, 0.0, waz);
    facePos.push3(wcx, 0.0, wcz);
    facePos.push3(wbx, 0.0, wbz);
    faceNorm.push3(0, -1, 0);
    faceNorm.push3(0, -1, 0);
    faceNorm.push3(0, -1, 0);
    faceUv.push2(ua, va);
    faceUv.push2(uc, vc);
    faceUv.push2(ub, vb);
  };

  const interp = (ax, ay, va, bx, by, vb) => {
    const denom = vb - va;
    let t = Math.abs(denom) > 1e-6 ? (ISO - va) / denom : 0.5;
    if (t < 0.025) t = 0.025;
    else if (t > 0.975) t = 0.975;
    return [ax + t * (bx - ax), ay + t * (by - ay)];
  };

  // Pass 1: Marching Squares over all cells
  for (let gy = 0; gy < cellsH; gy++) {
    const row0 = gy * pw;
    const row1 = row0 + pw;
    const cellRow = gy * cellsW;
    for (let gx = 0; gx < cellsW; gx++) {
      const v0 = field[row0 + gx];         // P0: (gx, gy)
      const v1 = field[row0 + gx + 1];     // P1: (gx+1, gy)
      const v2 = field[row1 + gx + 1];     // P2: (gx+1, gy+1)
      const v3 = field[row1 + gx];         // P3: (gx, gy+1)

      const b0 = v0 >= ISO ? 1 : 0;
      const b1 = v1 >= ISO ? 1 : 0;
      const b2 = v2 >= ISO ? 1 : 0;
      const b3 = v3 >= ISO ? 1 : 0;
      const mask = b0 | (b1 << 1) | (b2 << 2) | (b3 << 3);

      if (mask === 0) continue;
      if (mask === 15) {
        fullGrid[cellRow + gx] = 1;
        continue;
      }

      // Saddle Case 1: P0 & P2 inside (mask === 5)
      if (mask === 5) {
        const e01 = interp(gx, gy, v0, gx, gy + 1, v3);
        const e12 = interp(gx, gy + 1, v3, gx + 1, gy + 1, v2);
        const e23 = interp(gx + 1, gy + 1, v2, gx + 1, gy, v1);
        const e30 = interp(gx + 1, gy, v1, gx, gy, v0);
        const vc = 0.25 * (v0 + v1 + v2 + v3);
        if (vc >= ISO) {
          emitFaceTri(gx, gy, e01[0], e01[1], e12[0], e12[1]);
          emitFaceTri(gx, gy, e12[0], e12[1], gx + 1, gy + 1);
          emitFaceTri(gx, gy, gx + 1, gy + 1, e23[0], e23[1]);
          emitFaceTri(gx, gy, e23[0], e23[1], e30[0], e30[1]);
          wallSegs.push(e01[0], e01[1], e12[0], e12[1]);
          wallSegs.push(e23[0], e23[1], e30[0], e30[1]);
        } else {
          emitFaceTri(gx, gy, e01[0], e01[1], e30[0], e30[1]);
          emitFaceTri(gx + 1, gy + 1, e23[0], e23[1], e12[0], e12[1]);
          wallSegs.push(e01[0], e01[1], e30[0], e30[1]);
          wallSegs.push(e23[0], e23[1], e12[0], e12[1]);
        }
        continue;
      }

      // Saddle Case 2: P1 & P3 inside (mask === 10)
      if (mask === 10) {
        const e01 = interp(gx, gy, v0, gx, gy + 1, v3);
        const e12 = interp(gx, gy + 1, v3, gx + 1, gy + 1, v2);
        const e23 = interp(gx + 1, gy + 1, v2, gx + 1, gy, v1);
        const e30 = interp(gx + 1, gy, v1, gx, gy, v0);
        const vc = 0.25 * (v0 + v1 + v2 + v3);
        if (vc >= ISO) {
          emitFaceTri(gx, gy + 1, e12[0], e12[1], e23[0], e23[1]);
          emitFaceTri(gx, gy + 1, e23[0], e23[1], gx + 1, gy);
          emitFaceTri(gx, gy + 1, gx + 1, gy, e30[0], e30[1]);
          emitFaceTri(gx, gy + 1, e30[0], e30[1], e01[0], e01[1]);
          wallSegs.push(e12[0], e12[1], e23[0], e23[1]);
          wallSegs.push(e30[0], e30[1], e01[0], e01[1]);
        } else {
          emitFaceTri(gx, gy + 1, e12[0], e12[1], e01[0], e01[1]);
          emitFaceTri(gx + 1, gy, e30[0], e30[1], e23[0], e23[1]);
          wallSegs.push(e12[0], e12[1], e01[0], e01[1]);
          wallSegs.push(e30[0], e30[1], e23[0], e23[1]);
        }
        continue;
      }

      // All 12 non-saddle boundary cases: walk CCW [P0, P3, P2, P1]
      const cx = [gx, gx, gx + 1, gx + 1];
      const cy = [gy, gy + 1, gy + 1, gy];
      const cv = [v0, v3, v2, v1];
      const cin = [b0, b3, b2, b1];

      const polyX = [];
      const polyY = [];
      let exitX = 0, exitY = 0, enterX = 0, enterY = 0;

      for (let e = 0; e < 4; e++) {
        const ne = (e + 1) & 3;
        if (cin[e]) {
          polyX.push(cx[e]);
          polyY.push(cy[e]);
        }
        if (cin[e] && !cin[ne]) {
          const p = interp(cx[e], cy[e], cv[e], cx[ne], cy[ne], cv[ne]);
          polyX.push(p[0]);
          polyY.push(p[1]);
          exitX = p[0];
          exitY = p[1];
        } else if (!cin[e] && cin[ne]) {
          const p = interp(cx[e], cy[e], cv[e], cx[ne], cy[ne], cv[ne]);
          polyX.push(p[0]);
          polyY.push(p[1]);
          enterX = p[0];
          enterY = p[1];
        }
      }

      for (let i = 1; i + 1 < polyX.length; i++) {
        emitFaceTri(polyX[0], polyY[0], polyX[i], polyY[i], polyX[i + 1], polyY[i + 1]);
      }
      wallSegs.push(exitX, exitY, enterX, enterY);
    }
  }

  // Pass 2: 2D Greedy Rectangle Merging for full interior cells (massive triangle reduction,
  // axis-aligned edges have exact IEEE-754 alignment -> zero cracks!)
  for (let gy = 0; gy < cellsH; gy++) {
    const rowBase = gy * cellsW;
    for (let gx = 0; gx < cellsW; gx++) {
      if (!fullGrid[rowBase + gx]) continue;

      let rw = 1;
      while (gx + rw < cellsW && fullGrid[rowBase + gx + rw]) rw++;

      let rh = 1;
      outer: while (gy + rh < cellsH) {
        const nextRow = (gy + rh) * cellsW;
        for (let dx = 0; dx < rw; dx++) {
          if (!fullGrid[nextRow + gx + dx]) break outer;
        }
        rh++;
      }

      for (let dy = 0; dy < rh; dy++) {
        const clearRow = (gy + dy) * cellsW;
        for (let dx = 0; dx < rw; dx++) {
          fullGrid[clearRow + gx + dx] = 0;
        }
      }

      const x0 = gx;
      const y0 = gy;
      const x1 = gx + rw;
      const y1 = gy + rh;
      // CCW quad: (x0, y0) -> (x0, y1) -> (x1, y1) -> (x1, y0)
      emitFaceTri(x0, y0, x0, y1, x1, y1);
      emitFaceTri(x0, y0, x1, y1, x1, y0);
    }
  }

  // Pass 3: Stitch contour wall segments into chains for crease-aware smooth normals
  // & seamless continuous arc-length UVs!
  const segCount = wallSegs.length / 4;
  const wallPos = new Float32Builder(Math.max(1024, segCount * 18));
  const wallNorm = new Float32Builder(Math.max(1024, segCount * 18));
  const wallUv = new Float32Builder(Math.max(1024, segCount * 12));

  // Precompute segment face normals & endpoint adjacency maps
  const segNx = new Float32Array(segCount);
  const segNz = new Float32Array(segCount);
  const segLen = new Float32Array(segCount);

  const keyOf = (x, y) => `${Math.round(x * 1024)},${Math.round(y * 1024)}`;
  const outgoingMap = new Map();
  const incomingMap = new Map();

  for (let s = 0; s < segCount; s++) {
    const o = s * 4;
    const ax = wallSegs[o];
    const ay = wallSegs[o + 1];
    const bx = wallSegs[o + 2];
    const by = wallSegs[o + 3];
    const dx = bx - ax;
    const dz = by - ay;
    const len = Math.hypot(dx, dz);
    segLen[s] = len;
    if (len > 1e-7) {
      // Outward 2D normal for CCW contour A -> B: (-dz, dx)
      segNx[s] = -dz / len;
      segNz[s] = dx / len;
    } else {
      segNx[s] = 1;
      segNz[s] = 0;
    }
    const kA = keyOf(ax, ay);
    const kB = keyOf(bx, by);
    if (!outgoingMap.has(kA)) outgoingMap.set(kA, s);
    if (!incomingMap.has(kB)) incomingMap.set(kB, s);
  }

  // Walk closed loops to assign seamless cumulative perimeter U coordinate
  const visitedSeg = new Uint8Array(segCount);
  const segU0 = new Float32Array(segCount);
  const segU1 = new Float32Array(segCount);
  const wallUvFreq = 1.65; // world units -> char texture repeats

  for (let start = 0; start < segCount; start++) {
    if (visitedSeg[start]) continue;
    let cur = start;
    let arc = 0;
    let guard = 0;
    while (cur !== undefined && !visitedSeg[cur] && guard < segCount + 2) {
      visitedSeg[cur] = 1;
      const worldLen = segLen[cur] * worldScale;
      segU0[cur] = arc * wallUvFreq;
      arc += worldLen;
      segU1[cur] = arc * wallUvFreq;

      const o = cur * 4;
      const kNext = keyOf(wallSegs[o + 2], wallSegs[o + 3]);
      cur = outgoingMap.get(kNext);
      guard++;
    }
  }

  // Emit smooth crease-aware wall quads
  for (let s = 0; s < segCount; s++) {
    if (segLen[s] < 1e-6) continue;
    const o = s * 4;
    const ax = wallSegs[o];
    const ay = wallSegs[o + 1];
    const bx = wallSegs[o + 2];
    const by = wallSegs[o + 3];

    const fnx = segNx[s];
    const fnz = segNz[s];

    // Smooth vertex normal at A with previous incoming segment if angle < 42°
    let anx = fnx, anz = fnz;
    const prevS = incomingMap.get(keyOf(ax, ay));
    if (prevS !== undefined && prevS !== s) {
      const dot = fnx * segNx[prevS] + fnz * segNz[prevS];
      if (dot > CREASE_COS) {
        const sx = fnx + segNx[prevS];
        const sz = fnz + segNz[prevS];
        const sl = Math.hypot(sx, sz);
        if (sl > 1e-5) { anx = sx / sl; anz = sz / sl; }
      }
    }

    // Smooth vertex normal at B with next outgoing segment if angle < 42°
    let bnx = fnx, bnz = fnz;
    const nextS = outgoingMap.get(keyOf(bx, by));
    if (nextS !== undefined && nextS !== s) {
      const dot = fnx * segNx[nextS] + fnz * segNz[nextS];
      if (dot > CREASE_COS) {
        const sx = fnx + segNx[nextS];
        const sz = fnz + segNz[nextS];
        const sl = Math.hypot(sx, sz);
        if (sl > 1e-5) { bnx = sx / sl; bnz = sz / sl; }
      }
    }

    const wax = toWX(ax), waz = toWZ(ay);
    const wbx = toWX(bx), wbz = toWZ(by);
    const u0 = segU0[s];
    const u1 = segU1[s];

    // Quad triangles facing outward: (A_top, A_bot, B_bot) and (A_top, B_bot, B_top)
    wallPos.push3(wax, 1.0, waz);
    wallPos.push3(wax, 0.0, waz);
    wallPos.push3(wbx, 0.0, wbz);
    wallNorm.push3(anx, 0, anz);
    wallNorm.push3(anx, 0, anz);
    wallNorm.push3(bnx, 0, bnz);
    wallUv.push2(u0, 1.0);
    wallUv.push2(u0, 0.0);
    wallUv.push2(u1, 0.0);

    wallPos.push3(wax, 1.0, waz);
    wallPos.push3(wbx, 0.0, wbz);
    wallPos.push3(wbx, 1.0, wbz);
    wallNorm.push3(anx, 0, anz);
    wallNorm.push3(bnx, 0, bnz);
    wallNorm.push3(bnx, 0, bnz);
    wallUv.push2(u0, 1.0);
    wallUv.push2(u1, 0.0);
    wallUv.push2(u1, 1.0);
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

  const triCount = facePos.length / 9 + wallPos.length / 9;
  return { faceGeo, wallGeo, triCount };
}

/**
 * Build all stacked additive wood layer geometries AND pack the synchronized
 * height + cut-edge SDF + wall-base SDF + palette DataTextures for GPU AO & shaders.
 */
export function buildLayeredWoodModelData(segResult, options = {}) {
  const { smoothStrength = 0.15 } = options;
  const { width, height, heightGrid, clusterMap, clusters, activeLayerCount } = segResult;

  const maxDim = Math.max(width, height);
  const worldScale = 10.0 / maxDim;
  const worldWidth = width * worldScale;
  const worldHeight = height * worldScale;

  const pw = width + 2;
  const ph = height + 2;
  const rawField = new Float32Array(pw * ph);
  const accumSmoothHeight = new Float32Array(width * height);

  const layerGeometries = [];
  let totalTriangles = 0;

  // Map heightRank (1..activeLayerCount) back to its representative cluster metadata
  const rankClusterMeta = new Map();
  for (const cl of clusters) {
    if (cl.heightRank > 0) rankClusterMeta.set(cl.heightRank, cl);
  }

  for (let L = 1; L <= activeLayerCount; L++) {
    rawField.fill(0);
    let solidPixels = 0;
    for (let y = 0; y < height; y++) {
      const srcRow = y * width;
      const dstRow = (y + 1) * pw + 1;
      for (let x = 0; x < width; x++) {
        if (heightGrid[srcRow + x] >= L) {
          rawField[dstRow + x] = 1.0;
          solidPixels++;
        }
      }
    }

    const smoothed =
      smoothStrength > 0.001
        ? smoothScalarField(rawField, pw, ph, smoothStrength)
        : rawField;

    // Accumulate exact sub-pixel smoothed height for GPU AO baker & ray-marched shadows
    for (let y = 0; y < height; y++) {
      const sRow = (y + 1) * pw + 1;
      const dRow = y * width;
      for (let x = 0; x < width; x++) {
        accumSmoothHeight[dRow + x] += smoothed[sRow + x];
      }
    }

    const { faceGeo, wallGeo, triCount } = buildSingleLayerGeometries(
      smoothed,
      pw,
      ph,
      width,
      height,
      worldScale
    );
    totalTriangles += triCount;

    const meta = rankClusterMeta.get(L) || {
      id: L - 1,
      hex: '#d8bc8e',
      isHidden: false
    };

    layerGeometries.push({
      rank: L, // 1 = bottom sheet, activeLayerCount = top sheet
      clusterId: meta.id,
      hex: meta.hex,
      isHidden: meta.isHidden,
      solidRatio: solidPixels / (width * height),
      faceGeo,
      wallGeo,
      triCount
    });
  }

  // Compute exact laser-cut edge distance & rising-wall glue-seam distance masks
  const total = width * height;
  const cutEdgeSeeds = new Uint8Array(total);
  const wallBaseSeeds = new Uint8Array(total);

  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const i = row + x;
      const h = heightGrid[i];
      if (h === 0) {
        cutEdgeSeeds[i] = 1;
        continue;
      }

      // Check 8 neighbors for step-down (cut edge) and step-up (wall sitting on this layer)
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
      // Diagonals for cleaner corner scorch
      if (!hasLower || !hasHigher) {
        if (x > 0 && y > 0) {
          const nh = heightGrid[i - width - 1];
          if (nh < h) hasLower = true;
          if (nh > h) hasHigher = true;
        }
        if (x + 1 < width && y > 0) {
          const nh = heightGrid[i - width + 1];
          if (nh < h) hasLower = true;
          if (nh > h) hasHigher = true;
        }
        if (x > 0 && y + 1 < height) {
          const nh = heightGrid[i + width - 1];
          if (nh < h) hasLower = true;
          if (nh > h) hasHigher = true;
        }
        if (x + 1 < width && y + 1 < height) {
          const nh = heightGrid[i + width + 1];
          if (nh < h) hasLower = true;
          if (nh > h) hasHigher = true;
        }
      }

      if (hasLower) cutEdgeSeeds[i] = 1;
      if (hasHigher) wallBaseSeeds[i] = 1;
    }
  }

  const cutDist = computeChamferDistance(cutEdgeSeeds, width, height, 8);
  const wallDist = computeChamferDistance(wallBaseSeeds, width, height, 8);

  // Pack RGBA HalfFloat (16-bit) heightInfo texture — guaranteed LinearFilterable
  // across 100% of WebGL2 GPUs & software renderers without optional float extensions!
  // R: normalized smooth height [0..1]
  // G: normalized cut-edge distance [0..1] (0 at laser cut edge, 1 at >= 5.5px inside)
  // B: normalized rising-wall base distance [0..1] (0 at glue seam, 1 at >= 6px away)
  // A: discrete exact height normalized [0..1]
  const heightInfoHalf = new Uint16Array(total * 4);
  const invLayers = activeLayerCount > 0 ? 1.0 / activeLayerCount : 1.0;
  const toHalf = THREE.DataUtils.toHalfFloat;

  for (let i = 0; i < total; i++) {
    const p = i * 4;
    heightInfoHalf[p] = toHalf(Math.min(1.0, accumSmoothHeight[i] * invLayers));
    heightInfoHalf[p + 1] = toHalf(Math.min(1.0, cutDist[i] / 5.5));
    heightInfoHalf[p + 2] = toHalf(Math.min(1.0, wallDist[i] / 6.0));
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

  // Pack original color palette texture (for optional "Stained Palette" wood mode)
  const paletteBytes = new Uint8Array(total * 4);
  const rgbLUT = clusters.map((c) => [
    parseInt(c.hex.slice(1, 3), 16),
    parseInt(c.hex.slice(3, 5), 16),
    parseInt(c.hex.slice(5, 7), 16)
  ]);

  for (let i = 0; i < total; i++) {
    const p = i * 4;
    const c = clusterMap[i];
    if (c >= 0 && rgbLUT[c]) {
      paletteBytes[p] = rgbLUT[c][0];
      paletteBytes[p + 1] = rgbLUT[c][1];
      paletteBytes[p + 2] = rgbLUT[c][2];
      paletteBytes[p + 3] = 255;
    } else {
      paletteBytes[p] = 220;
      paletteBytes[p + 1] = 200;
      paletteBytes[p + 2] = 170;
      paletteBytes[p + 3] = 255;
    }
  }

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

  return {
    width,
    height,
    worldWidth,
    worldHeight,
    worldScale,
    activeLayerCount,
    layerGeometries,
    totalTriangles,
    heightInfoTexture,
    paletteTexture
  };
}
