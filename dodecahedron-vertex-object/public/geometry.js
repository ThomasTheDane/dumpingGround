/**
 * Exact 3D & 2D Computational Geometry for Dodecahedron Vertex Objects.
 *
 * Derives a unified 1-parameter family P(L, kappa) of 6-faced planar convex
 * corner polyhedra ("warped cubes") that fit snugly into each of the 20
 * trihedral vertices of a regular dodecahedron where 3 pentagons (and 3
 * inscribed pentagrams) meet at 108 deg face corners and 116.565 deg dihedral
 * angles.
 */

export const PHI = (1 + Math.sqrt(5)) / 2; // 1.618033988749895
export const INV_PHI = 1 / PHI; // 0.6180339887498949
export const DEG2RAD = Math.PI / 180;
export const RAD2DEG = 180 / Math.PI;

// Fundamental dodecahedron vertex constants
export const PENTAGON_CORNER_DEG = 108;
export const COS_108 = (1 - Math.sqrt(5)) / 4; // -1 / (2 * PHI)
export const COS_GAMMA = 1 / (Math.sqrt(3) * PHI); // ~0.3568220897730899
export const SIN_GAMMA = PHI / Math.sqrt(3); // ~0.9341723589627157
export const AXIS_TO_EDGE_DEG = Math.acos(COS_GAMMA) * RAD2DEG; // ~69.09484255 deg
export const DODEC_DIHEDRAL_DEG = Math.acos(-1 / Math.sqrt(5)) * RAD2DEG; // ~116.56505118 deg
export const COS_FACE_SLOPE = Math.sqrt(
  (Math.sqrt(5) + 2) / (3 * Math.sqrt(5))
); // ~0.7946544723
export const FACE_SLOPE_DEG = Math.acos(COS_FACE_SLOPE) * RAD2DEG; // ~37.37736814 deg

export const ORTHO_KAPPA = (2 * PHI) / Math.sqrt(5); // ~1.4472135954999579

export const SHAPE_PRESETS = Object.freeze({
  goldenCube: {
    id: 'goldenCube',
    name: 'Golden-Angle Warped Cube',
    subtitle: 'Equal-Edge 108° Rhombohedron (6 congruent rhombuses)',
    kappa: 1.0,
    description:
      'A true warped cube: all 12 edges have equal length L and all 6 faces are identical 108°/72° rhombuses. Three faces sit flush on the 3 dodecahedron pentagons; the opposite 3 faces form a symmetric inner corner.'
  },
  orthoCube: {
    id: 'orthoCube',
    name: 'Ortho-Seam Warped Cube',
    subtitle: '90° Right-Angle Kite Hexahedron (tiles full dodecahedron)',
    kappa: ORTHO_KAPPA,
    description:
      'Cut by 3 planes perpendicular (90°) to the 3 dodecahedron edges. Its 3 inner kite faces meet every pentagon face and edge at exact 90° right angles. At L = half an edge, 20 copies fill the entire dodecahedron.'
  },
  compactCube: {
    id: 'compactCube',
    name: 'Compact Corner Block',
    subtitle: 'Low-profile 6-faced structural vertex connector',
    kappa: 0.78,
    description:
      'A shallower 6-faced warped cube block that hugs all 3 pentagon surfaces tightly while leaving open clearance in the center of the dodecahedron—ideal for 3D-printed corner brackets.'
  },
  pyramid: {
    id: 'pyramid',
    name: 'Reference Triangular Pyramid',
    subtitle: '4-faced tetrahedron plug from background notes',
    kappa: 0.5,
    description:
      'At κ = 0.5, the 3 inner faces flatten into a single equilateral triangle base (W = φ·L ≈ 1.618 L) with total height H ≈ 0.357 L and three 108°–36°–36° isosceles contact faces.'
  }
});

// Basic 3D vector helpers (plain {x, y, z} objects so module works identically in Node & Browser)
export function vec3(x, y, z) {
  return { x, y, z };
}

export function add3(a, b) {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

export function sub3(a, b) {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

export function scale3(a, s) {
  return { x: a.x * s, y: a.y * s, z: a.z * s };
}

export function dot3(a, b) {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

export function cross3(a, b) {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x
  };
}

export function len3(a) {
  return Math.hypot(a.x, a.y, a.z);
}

export function dist3(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
}

export function norm3(a) {
  const l = len3(a);
  if (l < 1e-15) return { x: 0, y: 0, z: 0 };
  return { x: a.x / l, y: a.y / l, z: a.z / l };
}

export function angleBetweenDeg(a, b) {
  const na = norm3(a);
  const nb = norm3(b);
  const c = Math.max(-1, Math.min(1, dot3(na, nb)));
  return Math.acos(c) * RAD2DEG;
}

export function clampNumber(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

/**
 * Computes exact axial height h(L, kappa) from V0 to inner apex C'
 * required so that all 3 inner faces (E_k, F_{k-1}, C', F_k) are strictly planar.
 */
export function computeInnerApexHeight(L, kappa) {
  return ((3 * kappa * COS_GAMMA) / (2 - kappa)) * L;
}

/**
 * Builds the 8 vertices and 6 planar quad faces of P(L, kappa) for ANY
 * trihedral dodecahedron vertex frame { origin: V0, uHat, edges: [e0, e1, e2] }.
 */
export function buildCornerHexahedronInFrame(frame, rawL = 50, rawKappa = 1.0) {
  const L = clampNumber(rawL, 1, 1000, 50);
  const kappa = clampNumber(rawKappa, 0.5, 1.85, 1.0);

  const V0 = frame.origin;
  const uHat = norm3(frame.uHat);
  let [e0, e1, e2] = frame.edges.map(norm3);

  // Enforce consistent handedness: (e0 x e1) · uHat < 0 so e0 x e1 points OUTWARD
  if (dot3(cross3(e0, e1), uHat) > 0) {
    const tmp = e1;
    e1 = e2;
    e2 = tmp;
  }
  const edges = [e0, e1, e2];

  const h = computeInnerApexHeight(L, kappa);

  const E = edges.map((ek) => add3(V0, scale3(ek, L)));
  const F = [0, 1, 2].map((k) => {
    const ek = edges[k];
    const ekNext = edges[(k + 1) % 3];
    return add3(V0, scale3(add3(ek, ekNext), kappa * L));
  });
  const C = add3(V0, scale3(uHat, h));

  // 3 Outer contact quads: [V0, E_k, F_k, E_{k+1}] (CCW viewed from outside)
  const outerQuads = [0, 1, 2].map((k) => {
    const kNext = (k + 1) % 3;
    const verts = [V0, E[k], F[k], E[kNext]];
    const normal = norm3(cross3(sub3(E[k], V0), sub3(E[kNext], V0)));
    return { kind: 'outer', index: k, vertices: verts, normal };
  });

  // 3 Inner quads: [E_k, F_{k-1}, C, F_k] (CCW viewed from inside dodecahedron / outside object)
  const innerQuads = [0, 1, 2].map((k) => {
    const kPrev = (k + 2) % 3;
    const verts = [E[k], F[kPrev], C, F[k]];
    const normal = norm3(cross3(sub3(F[kPrev], E[k]), sub3(F[k], E[k])));
    return { kind: 'inner', index: k, vertices: verts, normal };
  });

  // 12 structural edges of the warped cube (with role classification)
  const edgeSegments = [
    // 3 corner contact legs along dodecahedron seams
    { a: V0, b: E[0], role: 'leg' },
    { a: V0, b: E[1], role: 'leg' },
    { a: V0, b: E[2], role: 'leg' },
    // 6 zigzag equator ridges lying flush on the 3 pentagon surfaces
    { a: E[0], b: F[0], role: 'equator' },
    { a: F[0], b: E[1], role: 'equator' },
    { a: E[1], b: F[1], role: 'equator' },
    { a: F[1], b: E[2], role: 'equator' },
    { a: E[2], b: F[2], role: 'equator' },
    { a: F[2], b: E[0], role: 'equator' },
    // 3 inner ridges converging at inner apex C
    { a: F[0], b: C, role: 'inner' },
    { a: F[1], b: C, role: 'inner' },
    { a: F[2], b: C, role: 'inner' }
  ];

  return {
    L,
    kappa,
    h,
    V0,
    E,
    F,
    C,
    uHat,
    unitEdges: edges,
    outerQuads,
    innerQuads,
    allQuads: [...outerQuads, ...innerQuads],
    edgeSegments
  };
}

/**
 * Computes the 3-corner upward-parallelogram cutout parameters for `solid`:
 * - On each of the 3 upward-facing dodecahedron contact faces `[V0, E_k, F_k, E_{k+1}]`,
 *   starting from its outer blue dot `F_k`, cuts out the homothetic parallelogram/kite
 *   `[M_k, A_k, F_k, B_k]` with linear scale `t = trimPct / 100`:
 *     `M_k = t * V0 + (1 - t) * F_k`
 *     `A_k = t * E_k + (1 - t) * F_k`
 *     `B_k = t * E_{k+1} + (1 - t) * F_k`
 * - Because `A_k - M_k = t * (E_k - V0)` and `B_k - M_k = t * (E_{k+1} - V0)`, the cut
 *   edges are strictly parallel to the 3 dodecahedron legs `V0 -> E_k` for all `kappa`,
 *   forming a 3-way T/Y structure from the center white dot `V0` out to the 3 yellow dots `E_k`.
 */
export function computeCornerTrimPlane(solid, rawTrimPct = 0) {
  const trimPct = clampNumber(rawTrimPct, 0, 100, 0);
  const trimFraction = trimPct / 100;
  const armWidthFraction = Math.max(0, 1 - trimFraction);
  const isTrimmed = trimFraction > 1e-6;
  const isFullyCutOut = armWidthFraction <= 1e-5;

  const equatorEdgeLen = dist3(solid.E[0], solid.F[0]);
  const cutoutSideMm = trimFraction * equatorEdgeLen;
  const remainingFlankMm = armWidthFraction * equatorEdgeLen;

  // Perpendicular contact-strip width on each upward face from seam V0 -> E_k
  const e0 = solid.unitEdges[0];
  const f0Rel = sub3(solid.F[0], solid.V0);
  const maxStripWidthMm = len3(cross3(f0Rel, e0));
  const armStripWidthMm = armWidthFraction * maxStripWidthMm;

  // Full horizontal top-down bar width across both strips meeting along seam V0 -> E_k
  const maxTopDownArmWidthMm = Math.sqrt(3) * solid.kappa * solid.L * SIN_GAMMA;
  const topDownArmWidthMm = armWidthFraction * maxTopDownArmWidthMm;

  // Exact 3D vertices [M_k, A_k, F_k, B_k] of the 3 upward parallelograms cut out from F_k
  const cutoutParallelograms = [0, 1, 2].map((k) => {
    const kNext = (k + 1) % 3;
    const Fk = solid.F[k];
    const Mk = add3(
      scale3(solid.V0, trimFraction),
      scale3(Fk, armWidthFraction)
    );
    const Ak = add3(
      scale3(solid.E[k], trimFraction),
      scale3(Fk, armWidthFraction)
    );
    const Bk = add3(
      scale3(solid.E[kNext], trimFraction),
      scale3(Fk, armWidthFraction)
    );
    return [Mk, Ak, Fk, Bk];
  });

  return {
    trimPct,
    trimFraction,
    armWidthFraction,
    isTrimmed,
    isFullyCutOut,
    cutoutCornerCount: isTrimmed ? 3 : 0,
    equatorEdgeLen,
    cutoutSideMm,
    remainingFlankMm,
    maxStripWidthMm,
    armStripWidthMm,
    maxTopDownArmWidthMm,
    topDownArmWidthMm,
    cutoutParallelograms
  };
}

/**
 * Builds an exact, watertight 2-manifold indexed polyhedron in `frame` for any
 * combination of (L, kappa, fillPct, trimPct):
 * - When `trimPct == 0`: preserves exact legacy vertex & face ordering for solid & hollow shells.
 * - When `0 < trimPct < 100`: cuts out the 3 upward-facing parallelograms anchored at the 3 blue
 *   dots `F_0, F_1, F_2` with exact closed-form planar faces (zeroplanarity error, zero T-junctions)
 *   for both solid pieces and uniform-wall hollowed shells.
 */
export function buildIndexedCornerManifoldInFrame(
  frame,
  rawL = 50,
  rawKappa = 1.0,
  rawFillPct = 100,
  rawTrimPct = 0
) {
  const fillPct = clampNumber(rawFillPct, 0, 100, 100);
  const s = fillPct / 100;
  const solid = buildCornerHexahedronInFrame(frame, rawL, rawKappa);
  const trim = computeCornerTrimPlane(solid, rawTrimPct);
  const isPyr = solid.kappa <= 0.5001;
  const isZeroFill = s <= 1e-5;
  const isHollow = !isZeroFill && s < 0.9999;

  if (isZeroFill || trim.isFullyCutOut) {
    return {
      solid,
      trim,
      fillPct: isZeroFill ? 0 : isHollow ? fillPct : 100,
      fillFraction: isZeroFill ? 0 : isHollow ? s : 1,
      isEmpty: true,
      isHollow: isZeroFill ? true : isHollow,
      isPyramid: isPyr,
      vertices: [],
      vertexRoles: [],
      faces: []
    };
  }

  // Fast path when untrimmed (preserves exact legacy vertex & face ordering)
  if (!trim.isTrimmed) {
    const verts = [];
    const vRoles = [];
    let faces;

    if (!isHollow) {
      if (isPyr) {
        verts.push(solid.V0, solid.E[0], solid.E[1], solid.E[2]);
        vRoles.push('peak', 'leg', 'leg', 'leg');
        faces = [
          { indices: [0, 1, 2], role: 'outer', normal: solid.outerQuads[0].normal, sourceIndex: 0 },
          { indices: [0, 2, 3], role: 'outer', normal: solid.outerQuads[1].normal, sourceIndex: 1 },
          { indices: [0, 3, 1], role: 'outer', normal: solid.outerQuads[2].normal, sourceIndex: 2 },
          { indices: [1, 3, 2], role: 'inner', normal: solid.innerQuads[0].normal, sourceIndex: 0 }
        ];
      } else {
        verts.push(
          solid.V0,   // 0
          solid.E[0], // 1
          solid.E[1], // 2
          solid.E[2], // 3
          solid.F[0], // 4
          solid.F[1], // 5
          solid.F[2], // 6
          solid.C     // 7
        );
        vRoles.push('peak', 'leg', 'leg', 'leg', 'inner', 'inner', 'inner', 'inner');
        faces = [
          { indices: [0, 1, 4, 2], role: 'outer', normal: solid.outerQuads[0].normal, sourceIndex: 0 },
          { indices: [0, 2, 5, 3], role: 'outer', normal: solid.outerQuads[1].normal, sourceIndex: 1 },
          { indices: [0, 3, 6, 1], role: 'outer', normal: solid.outerQuads[2].normal, sourceIndex: 2 },
          { indices: [1, 6, 7, 4], role: 'inner', normal: solid.innerQuads[0].normal, sourceIndex: 0 },
          { indices: [2, 4, 7, 5], role: 'inner', normal: solid.innerQuads[1].normal, sourceIndex: 1 },
          { indices: [3, 5, 7, 6], role: 'inner', normal: solid.innerQuads[2].normal, sourceIndex: 2 }
        ];
      }
    } else {
      const lerpToC = (P) => add3(scale3(P, 1 - s), scale3(solid.C, s));
      const V0_in = lerpToC(solid.V0);
      const E_in = solid.E.map(lerpToC);
      const F_in = solid.F.map(lerpToC);

      if (isPyr) {
        verts.push(
          solid.V0,   // 0
          solid.E[0], // 1
          solid.E[1], // 2
          solid.E[2], // 3
          V0_in,      // 4
          E_in[0],    // 5
          E_in[1],    // 6
          E_in[2]     // 7
        );
        vRoles.push('peak', 'leg', 'leg', 'leg', 'cavity', 'cavity', 'cavity', 'cavity');
        const baseNormal = solid.innerQuads[0].normal;
        faces = [
          { indices: [0, 1, 2], role: 'outer', normal: solid.outerQuads[0].normal, sourceIndex: 0 },
          { indices: [0, 2, 3], role: 'outer', normal: solid.outerQuads[1].normal, sourceIndex: 1 },
          { indices: [0, 3, 1], role: 'outer', normal: solid.outerQuads[2].normal, sourceIndex: 2 },
          { indices: [4, 6, 5], role: 'cavity', normal: scale3(solid.outerQuads[0].normal, -1), sourceIndex: 0 },
          { indices: [4, 7, 6], role: 'cavity', normal: scale3(solid.outerQuads[1].normal, -1), sourceIndex: 1 },
          { indices: [4, 5, 7], role: 'cavity', normal: scale3(solid.outerQuads[2].normal, -1), sourceIndex: 2 },
          { indices: [1, 3, 7, 5], role: 'rim', normal: baseNormal, sourceIndex: 2 },
          { indices: [3, 2, 6, 7], role: 'rim', normal: baseNormal, sourceIndex: 1 },
          { indices: [2, 1, 5, 6], role: 'rim', normal: baseNormal, sourceIndex: 0 }
        ];
      } else {
        verts.push(
          solid.V0,   // 0
          solid.E[0], // 1
          solid.E[1], // 2
          solid.E[2], // 3
          solid.F[0], // 4
          solid.F[1], // 5
          solid.F[2], // 6
          V0_in,      // 7
          E_in[0],    // 8
          E_in[1],    // 9
          E_in[2],    // 10
          F_in[0],    // 11
          F_in[1],    // 12
          F_in[2]     // 13
        );
        vRoles.push(
          'peak', 'leg', 'leg', 'leg', 'inner', 'inner', 'inner',
          'cavity', 'cavity', 'cavity', 'cavity', 'cavity', 'cavity', 'cavity'
        );
        faces = [
          { indices: [0, 1, 4, 2], role: 'outer', normal: solid.outerQuads[0].normal, sourceIndex: 0 },
          { indices: [0, 2, 5, 3], role: 'outer', normal: solid.outerQuads[1].normal, sourceIndex: 1 },
          { indices: [0, 3, 6, 1], role: 'outer', normal: solid.outerQuads[2].normal, sourceIndex: 2 },
          { indices: [7, 9, 11, 8], role: 'cavity', normal: scale3(solid.outerQuads[0].normal, -1), sourceIndex: 0 },
          { indices: [7, 10, 12, 9], role: 'cavity', normal: scale3(solid.outerQuads[1].normal, -1), sourceIndex: 1 },
          { indices: [7, 8, 13, 10], role: 'cavity', normal: scale3(solid.outerQuads[2].normal, -1), sourceIndex: 2 },
          { indices: [1, 6, 13, 8], role: 'rim', normal: solid.innerQuads[0].normal, sourceIndex: 0 },
          { indices: [1, 8, 11, 4], role: 'rim', normal: solid.innerQuads[0].normal, sourceIndex: 1 },
          { indices: [2, 4, 11, 9], role: 'rim', normal: solid.innerQuads[1].normal, sourceIndex: 2 },
          { indices: [2, 9, 12, 5], role: 'rim', normal: solid.innerQuads[1].normal, sourceIndex: 3 },
          { indices: [3, 5, 12, 10], role: 'rim', normal: solid.innerQuads[2].normal, sourceIndex: 4 },
          { indices: [3, 10, 13, 6], role: 'rim', normal: solid.innerQuads[2].normal, sourceIndex: 5 }
        ];
      }
    }

    return {
      solid,
      trim,
      fillPct: isHollow ? fillPct : 100,
      fillFraction: isHollow ? s : 1,
      isEmpty: false,
      isHollow,
      isPyramid: isPyr,
      vertices: verts,
      vertexRoles: vRoles,
      faces
    };
  }

  // Exact closed-form 3-corner upward-parallelogram cutout (0 < w < 1):
  // Cuts out [M_k, A_k, F_k, B_k] starting from each blue dot F_k on the 3 upward faces,
  // leaving a 3-way T-shape structure connecting V0 (white dot) to E_0, E_1, E_2 (yellow dots).
  const w = trim.armWidthFraction;
  const t = trim.trimFraction; // 1 - w
  const M = [0, 1, 2].map((k) =>
    add3(scale3(solid.V0, t), scale3(solid.F[k], w))
  );
  const A = [0, 1, 2].map((k) =>
    add3(scale3(solid.E[k], t), scale3(solid.F[k], w))
  );
  const B = [0, 1, 2].map((k) =>
    add3(scale3(solid.E[(k + 1) % 3], t), scale3(solid.F[k], w))
  );

  const hasHollowCavity = isHollow && s < w - 1e-6;

  if (!hasHollowCavity) {
    // Case 1 (Solid s == 1, or wall thickness s >= arm depth w):
    // 17 vertices, 12 exact planar faces (V - E + F = 17 - 27 + 12 = 2)
    const C_hub = add3(scale3(solid.V0, t), scale3(solid.C, w));
    const D = [0, 1, 2].map((k) =>
      add3(scale3(solid.E[k], t), scale3(solid.C, w))
    );
    const underRole = isHollow ? 'cavity' : 'inner';
    const endCapFaceRole = isHollow ? 'rim' : 'inner';

    const verts = [
      solid.V0, // 0
      solid.E[0], solid.E[1], solid.E[2], // 1, 2, 3
      M[0], M[1], M[2], // 4, 5, 6
      A[0], A[1], A[2], // 7, 8, 9
      B[0], B[1], B[2], // 10, 11, 12
      C_hub, // 13
      D[0], D[1], D[2] // 14, 15, 16
    ];
    const vRoles = [
      'peak',
      'leg', 'leg', 'leg',
      'bevel', 'bevel', 'bevel',
      'bevel', 'bevel', 'bevel',
      'bevel', 'bevel', 'bevel',
      underRole,
      underRole, underRole, underRole
    ];

    const faces = [];

    // 3 Upward L-chevron Contact Faces (strictly star-shaped from V0 at index 0)
    for (let k = 0; k < 3; k++) {
      const kNext = (k + 1) % 3;
      faces.push({
        indices: [0, 1 + k, 7 + k, 4 + k, 10 + k, 1 + kNext],
        role: 'outer',
        normal: solid.outerQuads[k].normal,
        sourceIndex: k
      });
    }

    // 3 Arm End-Cap Quads on the original Inner Face planes
    for (let k = 0; k < 3; k++) {
      const kPrev = (k + 2) % 3;
      faces.push({
        indices: [1 + k, 10 + kPrev, 14 + k, 7 + k],
        role: endCapFaceRole,
        normal: solid.innerQuads[k].normal,
        sourceIndex: k
      });
    }

    // 6 Exact Parallelogram Cutout Side Walls (2 per blue-dot notch)
    for (let k = 0; k < 3; k++) {
      const kNext = (k + 1) % 3;
      const nWallA = norm3(cross3(sub3(A[k], M[k]), sub3(C_hub, M[k])));
      const nWallB = norm3(cross3(sub3(C_hub, M[k]), sub3(B[k], M[k])));
      faces.push({
        indices: [4 + k, 7 + k, 14 + k, 13],
        role: 'bevel',
        normal: nWallA,
        sourceIndex: 2 * k
      });
      faces.push({
        indices: [4 + k, 13, 14 + kNext, 10 + k],
        role: 'bevel',
        normal: nWallB,
        sourceIndex: 2 * k + 1
      });
    }

    return {
      solid,
      trim,
      fillPct: isHollow ? fillPct : 100,
      fillFraction: isHollow ? s : 1,
      isEmpty: false,
      isHollow,
      isPyramid: isPyr,
      vertices: verts,
      vertexRoles: vRoles,
      faces
    };
  }

  // Case 2 (Hollow shell with 0 < s < w < 1):
  // 26 vertices, 18 exact planar faces (V - E + F = 26 - 42 + 18 = 2)
  const V0_in = add3(scale3(solid.V0, 1 - s), scale3(solid.C, s));
  const E_in = [0, 1, 2].map((k) =>
    add3(scale3(solid.E[k], 1 - s), scale3(solid.C, s))
  );
  const M_in = [0, 1, 2].map((k) =>
    add3(
      add3(scale3(solid.V0, t), scale3(solid.F[k], w - s)),
      scale3(solid.C, s)
    )
  );
  const A_in = [0, 1, 2].map((k) =>
    add3(
      add3(scale3(solid.E[k], t), scale3(solid.F[k], w - s)),
      scale3(solid.C, s)
    )
  );
  const B_in = [0, 1, 2].map((k) =>
    add3(
      add3(scale3(solid.E[(k + 1) % 3], t), scale3(solid.F[k], w - s)),
      scale3(solid.C, s)
    )
  );

  const verts = [
    solid.V0, // 0
    solid.E[0], solid.E[1], solid.E[2], // 1, 2, 3
    M[0], M[1], M[2], // 4, 5, 6
    A[0], A[1], A[2], // 7, 8, 9
    B[0], B[1], B[2], // 10, 11, 12
    V0_in, // 13
    E_in[0], E_in[1], E_in[2], // 14, 15, 16
    M_in[0], M_in[1], M_in[2], // 17, 18, 19
    A_in[0], A_in[1], A_in[2], // 20, 21, 22
    B_in[0], B_in[1], B_in[2] // 23, 24, 25
  ];
  const vRoles = [
    'peak',
    'leg', 'leg', 'leg',
    'bevel', 'bevel', 'bevel',
    'bevel', 'bevel', 'bevel',
    'bevel', 'bevel', 'bevel',
    'cavity',
    'cavity', 'cavity', 'cavity',
    'cavity', 'cavity', 'cavity',
    'cavity', 'cavity', 'cavity',
    'cavity', 'cavity', 'cavity'
  ];

  const faces = [];

  // 3 Upward L-chevron Contact Faces (star-shaped from V0 at index 0)
  for (let k = 0; k < 3; k++) {
    const kNext = (k + 1) % 3;
    faces.push({
      indices: [0, 1 + k, 7 + k, 4 + k, 10 + k, 1 + kNext],
      role: 'outer',
      normal: solid.outerQuads[k].normal,
      sourceIndex: k
    });
  }

  // 3 Recessed Hollow Cavity L-chevron Faces (star-shaped from V0_in at index 13)
  for (let k = 0; k < 3; k++) {
    const kNext = (k + 1) % 3;
    faces.push({
      indices: [13, 14 + kNext, 23 + k, 17 + k, 20 + k, 14 + k],
      role: 'cavity',
      normal: scale3(solid.outerQuads[k].normal, -1),
      sourceIndex: k
    });
  }

  // 6 Back Collar Rim Quads at the 3 Yellow-Dot Arm Tips
  for (let k = 0; k < 3; k++) {
    const kPrev = (k + 2) % 3;
    const nIn = solid.innerQuads[k].normal;
    faces.push({
      indices: [1 + k, 14 + k, 20 + k, 7 + k],
      role: 'rim',
      normal: nIn,
      sourceIndex: 2 * k
    });
    faces.push({
      indices: [1 + k, 10 + kPrev, 23 + kPrev, 14 + k],
      role: 'rim',
      normal: nIn,
      sourceIndex: 2 * k + 1
    });
  }

  // 6 Exact Parallelogram Cutout Side Walls (2 per blue-dot notch)
  for (let k = 0; k < 3; k++) {
    const nWallA = norm3(cross3(sub3(A[k], M[k]), sub3(M_in[k], M[k])));
    const nWallB = norm3(cross3(sub3(M_in[k], M[k]), sub3(B[k], M[k])));
    faces.push({
      indices: [4 + k, 7 + k, 20 + k, 17 + k],
      role: 'bevel',
      normal: nWallA,
      sourceIndex: 2 * k
    });
    faces.push({
      indices: [4 + k, 17 + k, 23 + k, 10 + k],
      role: 'bevel',
      normal: nWallB,
      sourceIndex: 2 * k + 1
    });
  }

  return {
    solid,
    trim,
    fillPct,
    fillFraction: s,
    isEmpty: false,
    isHollow: true,
    isPyramid: isPyr,
    vertices: verts,
    vertexRoles: vRoles,
    faces
  };
}

/**
 * Builds a solid or hollowed-out 3D shell of P(L, kappa) in `frame` controlled by
 * `rawFillPct` in [0, 100] and optional 3-corner upward-parallelogram cutout `rawTrimPct` in [0, 100]:
 * - `rawFillPct = 100%` -> solid piece; `(0%, 100%)` -> uniform-wall hollow shell; `0%` -> empty.
 * - `rawTrimPct = 0%` -> uncut 3-pentagon piece; `(0%, 100%)` -> cuts out the 3 upward-facing
 *   parallelograms starting from the 3 blue dots `F_0, F_1, F_2` to form a T-shape structure
 *   connecting the center white dot `V0` to the 3 yellow leg dots `E_0, E_1, E_2`.
 */
export function buildHollowedCornerShellInFrame(
  frame,
  rawL = 50,
  rawKappa = 1.0,
  rawFillPct = 100,
  rawTrimPct = 0
) {
  const manifold = buildIndexedCornerManifoldInFrame(
    frame,
    rawL,
    rawKappa,
    rawFillPct,
    rawTrimPct
  );
  const {
    solid,
    trim,
    fillPct,
    fillFraction: s,
    isEmpty,
    isHollow,
    isPyramid: isPyr,
    vertices: mVerts,
    vertexRoles: mRoles,
    faces: mFaces
  } = manifold;

  const effectiveDepth = isEmpty ? 0 : Math.min(s, trim.armWidthFraction);
  const wallThicknessMm = effectiveDepth * solid.h * COS_FACE_SLOPE;
  const axialDepthMm = effectiveDepth * solid.h;

  if (isEmpty) {
    return {
      ...solid,
      fillPct,
      fillFraction: s,
      trimPct: trim.trimPct,
      trimFraction: trim.trimFraction,
      isTrimmed: trim.isTrimmed,
      isFullyCutOut: trim.isFullyCutOut,
      trimPlane: trim,
      isEmpty: true,
      isHollow,
      isPyramid: isPyr,
      wallThicknessMm: 0,
      axialDepthMm: 0,
      outerQuads: [],
      innerQuads: [],
      rimQuads: [],
      cavityQuads: [],
      bevelQuads: [],
      manifoldVertices: [],
      manifoldVertexRoles: [],
      edgeSegments: []
    };
  }

  const lerpToC = (P) => add3(scale3(P, 1 - effectiveDepth), scale3(solid.C, effectiveDepth));
  const V0_in = lerpToC(solid.V0);
  const E_in = solid.E.map(lerpToC);
  const F_in = solid.F.map(lerpToC);

  const outerQuads = [];
  const innerQuads = [];
  const rimQuads = [];
  const cavityQuads = [];
  const bevelQuads = [];

  for (const f of mFaces) {
    const polyObj = {
      kind: f.role,
      index: f.sourceIndex,
      vertices: f.indices.map((idx) => mVerts[idx]),
      normal: f.normal
    };
    if (f.role === 'outer') outerQuads.push(polyObj);
    else if (f.role === 'inner') innerQuads.push(polyObj);
    else if (f.role === 'rim') rimQuads.push(polyObj);
    else if (f.role === 'cavity') cavityQuads.push(polyObj);
    else if (f.role === 'bevel') bevelQuads.push(polyObj);
  }

  // Classify unique undirected polygon boundary edges by adjacent face roles
  const edgeMap = new Map();
  for (const f of mFaces) {
    const n = f.indices.length;
    for (let i = 0; i < n; i++) {
      const u = f.indices[i];
      const v = f.indices[(i + 1) % n];
      const a = u < v ? u : v;
      const b = u < v ? v : u;
      const key = `${a}:${b}`;
      let entry = edgeMap.get(key);
      if (!entry) {
        entry = { a, b, roles: [] };
        edgeMap.set(key, entry);
      }
      entry.roles.push(f.role);
    }
  }

  const edgeSegments = [];
  for (const { a, b, roles } of edgeMap.values()) {
    let segRole = 'inner';
    if (roles.includes('bevel')) {
      segRole = 'bevel';
    } else if (roles.includes('outer')) {
      segRole =
        roles.length === 2 && roles[0] === 'outer' && roles[1] === 'outer'
          ? 'leg'
          : 'equator';
    } else if (roles.includes('cavity')) {
      segRole = 'cavity';
    } else if (isHollow) {
      segRole = 'rim';
    }
    edgeSegments.push({ a: mVerts[a], b: mVerts[b], role: segRole });
  }

  return {
    ...solid,
    fillPct,
    fillFraction: s,
    trimPct: trim.trimPct,
    trimFraction: trim.trimFraction,
    isTrimmed: trim.isTrimmed,
    isFullyCutOut: false,
    trimPlane: trim,
    isEmpty: false,
    isHollow,
    isPyramid: isPyr,
    wallThicknessMm,
    axialDepthMm,
    V0_in,
    E_in,
    F_in,
    outerQuads,
    innerQuads,
    rimQuads,
    cavityQuads,
    bevelQuads,
    manifoldVertices: mVerts,
    manifoldVertexRoles: mRoles,
    edgeSegments
  };
}

/**
 * Canonical solo corner frame in Three.js world space (+Y up):
 * Places inner apex C' at (0, 0, 0) on the studio floor and peak V0 at (0, h, 0)
 * (or inverted if peakUp = false so V0 sits at (0, 0, 0) cradling upward).
 */
export function createSoloCornerFrame(L = 50, kappa = 1.0, peakUp = true) {
  const h = computeInnerApexHeight(
    clampNumber(L, 1, 1000, 50),
    clampNumber(kappa, 0.5, 1.85, 1.0)
  );

  if (peakUp) {
    const origin = vec3(0, h, 0);
    const uHat = vec3(0, -1, 0);
    const edges = [0, 1, 2].map((k) => {
      const theta = (-2 * Math.PI * k) / 3;
      return vec3(
        SIN_GAMMA * Math.cos(theta),
        -COS_GAMMA,
        SIN_GAMMA * Math.sin(theta)
      );
    });
    return { origin, uHat, edges };
  }

  const origin = vec3(0, 0, 0);
  const uHat = vec3(0, 1, 0);
  const edges = [0, 1, 2].map((k) => {
    const theta = (2 * Math.PI * k) / 3;
    return vec3(
      SIN_GAMMA * Math.cos(theta),
      COS_GAMMA,
      SIN_GAMMA * Math.sin(theta)
    );
  });
  return { origin, uHat, edges };
}

/**
 * Computes comprehensive geometric measurements for P(L, kappa) with optional hollowing
 * and optional 3-corner upward-parallelogram cutout (`rawTrimPct` in [0, 100]).
 */
export function computeCornerMetrics(
  rawL = 50,
  rawKappa = 1.0,
  rawFillPct = 100,
  rawTrimPct = 0
) {
  const fillPct = clampNumber(rawFillPct, 0, 100, 100);
  const s = fillPct / 100;
  const frame = createSoloCornerFrame(rawL, rawKappa, true);
  const solidManifold = buildIndexedCornerManifoldInFrame(
    frame,
    rawL,
    rawKappa,
    100,
    rawTrimPct
  );
  const poly = solidManifold.solid;
  const trim = solidManifold.trim;
  const { L, kappa, h, V0, E, F, C, outerQuads, innerQuads } = poly;

  const baseSpanW = dist3(E[0], E[1]); // Always PHI * L
  const outerSlantS = L * Math.cos(54 * DEG2RAD); // Pyramid slant height 0.587785 L
  const outerKiteDiagonal = dist3(V0, F[0]);
  const equatorEdgeLen = dist3(E[0], F[0]);
  const innerRidgeLen = dist3(F[0], C);

  // Outer contact face interior angles [V0, E0, F0, E1]
  const outerAngleV0 = angleBetweenDeg(sub3(E[0], V0), sub3(E[1], V0)); // 108 deg
  const outerAngleE = angleBetweenDeg(sub3(V0, E[0]), sub3(F[0], E[0]));
  const outerAngleF = angleBetweenDeg(sub3(E[0], F[0]), sub3(E[1], F[0]));

  // Inner face interior angles [E0, F2, C, F0]
  const innerAngleE = angleBetweenDeg(sub3(F[2], E[0]), sub3(F[0], E[0]));
  const innerAngleF =
    kappa <= 0.500001
      ? 180
      : angleBetweenDeg(sub3(E[0], F[0]), sub3(C, F[0]));
  const innerAngleC =
    kappa <= 0.500001
      ? 120
      : angleBetweenDeg(sub3(F[2], C), sub3(F[0], C));

  // Dihedral angles (interior solid angles between faces)
  const interiorDihedral = (n1, n2) =>
    180 - Math.acos(Math.max(-1, Math.min(1, dot3(n1, n2)))) * RAD2DEG;

  const contactDihedralDeg = interiorDihedral(
    outerQuads[0].normal,
    outerQuads[1].normal
  ); // 116.565 deg
  const equatorDihedralDeg = interiorDihedral(
    outerQuads[0].normal,
    innerQuads[0].normal
  );
  const innerDihedralDeg = interiorDihedral(
    innerQuads[0].normal,
    innerQuads[1].normal
  );

  const measurePlanarityError = (manifoldObj) => {
    let maxErr = 0;
    for (const f of manifoldObj.faces) {
      if (f.indices.length < 4) continue;
      const a = manifoldObj.vertices[f.indices[0]];
      const b = manifoldObj.vertices[f.indices[1]];
      const c = manifoldObj.vertices[f.indices[2]];
      const n = norm3(cross3(sub3(b, a), sub3(c, a)));
      for (let i = 3; i < f.indices.length; i++) {
        const d = manifoldObj.vertices[f.indices[i]];
        const err = Math.abs(dot3(sub3(d, a), n));
        if (err > maxErr) maxErr = err;
      }
    }
    return maxErr;
  };

  // Coplanarity residual check across all faces of the solid (possibly trimmed) piece
  let maxPlanarityError = measurePlanarityError(solidManifold);

  // Exact surface areas & signed solid volume via divergence theorem
  let outerArea = 0;
  let innerArea = 0;
  let bevelArea = 0;
  let solidVolume = 0;

  for (const f of solidManifold.faces) {
    const a = solidManifold.vertices[f.indices[0]];
    for (let i = 1; i < f.indices.length - 1; i++) {
      const b = solidManifold.vertices[f.indices[i]];
      const c = solidManifold.vertices[f.indices[i + 1]];
      const area = 0.5 * len3(cross3(sub3(b, a), sub3(c, a)));
      if (f.role === 'outer') outerArea += area;
      else if (f.role === 'bevel') bevelArea += area;
      else innerArea += area;
      solidVolume += dot3(a, cross3(b, c)) / 6;
    }
  }

  let volume;
  let faceCount = solidManifold.faces.length;
  let vertexCount = solidManifold.vertices.length;

  if (s <= 1e-5 || trim.isFullyCutOut) {
    volume = 0;
    faceCount = 0;
    vertexCount = 0;
  } else if (s >= 0.9999) {
    volume = solidVolume;
  } else if (!trim.isTrimmed) {
    const cutoutFraction = Math.pow(1 - s, 3);
    volume = solidVolume * (1 - cutoutFraction);
    faceCount = Math.abs(kappa - 0.5) < 1e-4 ? 9 : 12;
    vertexCount = Math.abs(kappa - 0.5) < 1e-4 ? 8 : 14;
  } else {
    const activeManifold = buildIndexedCornerManifoldInFrame(
      frame,
      rawL,
      rawKappa,
      fillPct,
      rawTrimPct
    );
    maxPlanarityError = Math.max(
      maxPlanarityError,
      measurePlanarityError(activeManifold)
    );
    let hollowSignedVol = 0;
    for (const f of activeManifold.faces) {
      const a = activeManifold.vertices[f.indices[0]];
      for (let i = 1; i < f.indices.length - 1; i++) {
        const b = activeManifold.vertices[f.indices[i]];
        const c = activeManifold.vertices[f.indices[i + 1]];
        hollowSignedVol += dot3(a, cross3(b, c)) / 6;
      }
    }
    volume = hollowSignedVol;
    faceCount = activeManifold.faces.length;
    vertexCount = activeManifold.vertices.length;
  }

  // Compare net volume against untrimmed solid volume so user sees total material saved
  const untrimmedSolidManifold = trim.isTrimmed
    ? buildIndexedCornerManifoldInFrame(frame, rawL, rawKappa, 100, 0)
    : solidManifold;
  let untrimmedSolidVolume = solidVolume;
  if (trim.isTrimmed) {
    untrimmedSolidVolume = 0;
    for (const f of untrimmedSolidManifold.faces) {
      const a = untrimmedSolidManifold.vertices[f.indices[0]];
      for (let i = 1; i < f.indices.length - 1; i++) {
        const b = untrimmedSolidManifold.vertices[f.indices[i]];
        const c = untrimmedSolidManifold.vertices[f.indices[i + 1]];
        untrimmedSolidVolume += dot3(a, cross3(b, c)) / 6;
      }
    }
  }

  const cutoutPct =
    untrimmedSolidVolume > 1e-12
      ? Math.max(0, (1 - volume / untrimmedSolidVolume) * 100)
      : 0;
  const effectiveDepthFraction = trim.isFullyCutOut
    ? 0
    : Math.min(s, trim.armWidthFraction);
  const wallThicknessMm = effectiveDepthFraction * h * COS_FACE_SLOPE;
  const axialFillDepthMm = effectiveDepthFraction * h;

  return {
    L,
    kappa,
    fillPct,
    trimPct: trim.trimPct,
    isTrimmed: trim.isTrimmed,
    isFullyCutOut: trim.isFullyCutOut,
    armWidthFraction: trim.armWidthFraction,
    armStripWidthMm: trim.armStripWidthMm,
    maxStripWidthMm: trim.maxStripWidthMm,
    topDownArmWidthMm: trim.topDownArmWidthMm,
    maxTopDownArmWidthMm: trim.maxTopDownArmWidthMm,
    cutoutSideMm: trim.cutoutSideMm,
    cutoutCornerCount: trim.cutoutCornerCount,
    faceCount,
    vertexCount,
    wallThicknessMm,
    axialFillDepthMm,
    cutoutPct,
    heightH: h,
    baseSpanW,
    outerSlantS,
    outerKiteDiagonal,
    equatorEdgeLen,
    innerRidgeLen,
    outerAngles: {
      apexV0: outerAngleV0,
      sideE: outerAngleE,
      tipF: outerAngleF
    },
    innerAngles: {
      bottomE: innerAngleE,
      sideF: innerAngleF,
      apexC: innerAngleC
    },
    dihedrals: {
      contactToContact: contactDihedralDeg,
      outerToInner: equatorDihedralDeg,
      innerToInner: innerDihedralDeg,
      axisToEdge: AXIS_TO_EDGE_DEG,
      faceSlope: FACE_SLOPE_DEG
    },
    outerArea,
    innerArea,
    bevelArea,
    totalArea: outerArea + innerArea + bevelArea,
    untrimmedSolidVolume,
    solidVolume,
    volume,
    isPyramidLimit: Math.abs(kappa - 0.5) < 1e-4,
    maxPlanarityError
  };
}

/**
 * Generates an exact regular dodecahedron centered at (0, 0, 0) with edge length `edgeLen`:
 * - 20 vertices
 * - 30 unique edges
 * - 12 ordered pentagonal faces (each with 5 vertices + 5-pointed inscribed pentagram loop)
 * - 20 vertex frames { origin, uHat, edges: [e0, e1, e2] } ready for `buildCornerHexahedronInFrame`
 */
export function buildRegularDodecahedron(edgeLen = 140) {
  // Unscaled canonical coordinates have edge length 2 / PHI
  const scale = (edgeLen * PHI) / 2;
  const rawVerts = [];

  // 8 cube vertices (±1, ±1, ±1)
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        rawVerts.push(vec3(sx, sy, sz));
      }
    }
  }
  // 12 golden rectangle vertices: (0, ±φ, ±1/φ), (±1/φ, 0, ±φ), (±φ, ±1/φ, 0)
  for (const s1 of [-1, 1]) {
    for (const s2 of [-1, 1]) {
      rawVerts.push(vec3(0, s1 * PHI, s2 * INV_PHI));
      rawVerts.push(vec3(s2 * INV_PHI, 0, s1 * PHI));
      rawVerts.push(vec3(s1 * PHI, s2 * INV_PHI, 0));
    }
  }

  const vertices = rawVerts.map((v) => scale3(v, scale));

  // Find the 3 adjacent neighbor indices for each vertex (unscaled distance == 2 / PHI)
  const targetUnscaledDist = 2 * INV_PHI;
  const neighbors = rawVerts.map((v, i) => {
    const nbrs = [];
    for (let j = 0; j < rawVerts.length; j++) {
      if (i === j) continue;
      if (Math.abs(dist3(v, rawVerts[j]) - targetUnscaledDist) < 1e-5) {
        nbrs.push(j);
      }
    }
    return nbrs;
  });

  // 30 unique edges
  const edges = [];
  for (let i = 0; i < vertices.length; i++) {
    for (const j of neighbors[i]) {
      if (i < j) edges.push([i, j]);
    }
  }

  // 12 exact face normals from dual icosahedron vertices: (0, ±1, ±φ), (±φ, 0, ±1), (±1, ±φ, 0)
  const rawFaceNormals = [];
  for (const s1 of [-1, 1]) {
    for (const s2 of [-1, 1]) {
      rawFaceNormals.push(vec3(0, s1, s2 * PHI));
      rawFaceNormals.push(vec3(s1 * PHI, 0, s2));
      rawFaceNormals.push(vec3(s2, s1 * PHI, 0));
    }
  }

  const targetDot = PHI * PHI; // Each of the 5 vertices on face f satisfies f_raw · v_raw = φ^2
  const faces = rawFaceNormals.map((fnRaw, faceIndex) => {
    const normal = norm3(fnRaw);
    const memberIndices = [];
    for (let i = 0; i < rawVerts.length; i++) {
      if (Math.abs(dot3(fnRaw, rawVerts[i]) - targetDot) < 1e-5) {
        memberIndices.push(i);
      }
    }

    // Build orthonormal tangent basis (t1, t2) on the pentagon plane to sort CCW around outward normal
    const center = scale3(
      memberIndices.reduce((acc, idx) => add3(acc, vertices[idx]), vec3(0, 0, 0)),
      1 / 5
    );
    const t1 = norm3(sub3(vertices[memberIndices[0]], center));
    const t2 = norm3(cross3(normal, t1));

    memberIndices.sort((ia, ib) => {
      const da = sub3(vertices[ia], center);
      const db = sub3(vertices[ib], center);
      const angA = Math.atan2(dot3(da, t2), dot3(da, t1));
      const angB = Math.atan2(dot3(db, t2), dot3(db, t1));
      return angA - angB;
    });

    const pentagonPoints = memberIndices.map((idx) => vertices[idx]);
    // Inscribed pentagram star order: 0 -> 2 -> 4 -> 1 -> 3 -> 0
    const pentagramOrder = [0, 2, 4, 1, 3, 0].map(
      (k) => vertices[memberIndices[k]]
    );

    return {
      index: faceIndex,
      normal,
      center,
      vertexIndices: memberIndices,
      pentagonPoints,
      pentagramPoints: pentagramOrder
    };
  });

  // Deterministic 10-edge perfect matching so pairs of vertex frames point their
  // primary supported 2-pentagon seam (edges[0]) directly toward each other
  const matchedPartner = new Array(vertices.length).fill(-1);
  (function matchVertices(startIdx) {
    let u = startIdx;
    while (u < vertices.length && matchedPartner[u] !== -1) u++;
    if (u >= vertices.length) return true;
    for (const v of neighbors[u]) {
      if (matchedPartner[v] === -1) {
        matchedPartner[u] = v;
        matchedPartner[v] = u;
        if (matchVertices(u + 1)) return true;
        matchedPartner[u] = -1;
        matchedPartner[v] = -1;
      }
    }
    return false;
  })(0);

  // 20 vertex frames for placing corner objects
  const vertexFrames = vertices.map((v, i) => {
    const uHat = norm3(scale3(v, -1)); // Points inward toward dodecahedron center
    const primaryNbr =
      matchedPartner[i] !== -1 ? matchedPartner[i] : neighbors[i][0];
    const restNbrs = neighbors[i].filter((j) => j !== primaryNbr);
    let nbrIndices = [primaryNbr, restNbrs[0], restNbrs[1]];
    let unitEdges = nbrIndices.map((j) => norm3(sub3(vertices[j], v)));
    if (dot3(cross3(unitEdges[0], unitEdges[1]), uHat) > 0) {
      nbrIndices = [nbrIndices[0], nbrIndices[2], nbrIndices[1]];
      unitEdges = [unitEdges[0], unitEdges[2], unitEdges[1]];
    }
    return {
      vertexIndex: i,
      origin: v,
      uHat,
      edges: unitEdges,
      neighborIndices: nbrIndices,
      matchedVertexIndex: primaryNbr
    };
  });

  return {
    edgeLength: edgeLen,
    circumradius: len3(vertices[0]),
    vertices,
    edges,
    faces,
    vertexFrames
  };
}

/**
 * Builds the 3 full regular pentagons (and inscribed pentagrams) meeting at
 * the solo corner frame's origin V0, with dodecahedron edge length `pentagonEdgeLen`.
 */
export function buildTrihedralPentagons(frame, pentagonEdgeLen = 120) {
  const V0 = frame.origin;
  const uHat = norm3(frame.uHat);
  let [e0, e1, e2] = frame.edges.map(norm3);
  if (dot3(cross3(e0, e1), uHat) > 0) {
    const tmp = e1;
    e1 = e2;
    e2 = tmp;
  }
  const unitEdges = [e0, e1, e2];
  const a = pentagonEdgeLen;

  // In a regular pentagon with consecutive sides along eA and eB from V0:
  // P0 = V0
  // P1 = V0 + a * eA
  // P4 = V0 + a * eB
  // Diagonal P1 -> P4 has length φ * a; edge P2 -> P3 is parallel to P1 -> P4!
  // Exact vector expressions in span(eA, eB):
  // P2 = V0 + a * (φ * eA + (φ - 1) * eB) ? Let's check |P2 - P1|:
  // In a regular pentagon with vertices Q0=(0,0), Q1=a*eA, Q4=a*eB (eA·eB = cos 108° = -1/(2φ)):
  // Q1 + Q4 = a*(eA + eB). What about Q2?
  // Note Q2 - Q4 is parallel to eA with length φ*a! Wait: diagonal Q4 -> Q2 is parallel to edge Q0 -> Q1 (eA)!!
  // YES! In a regular pentagon, every diagonal is parallel to the opposite side with length φ * a!
  // Therefore:
  //   P2 = P4 + (φ * a) * eA = V0 + a * (φ * eA + eB)
  //   P3 = P1 + (φ * a) * eB = V0 + a * (eA + φ * eB)
  return [0, 1, 2].map((k) => {
    const eA = unitEdges[k];
    const eB = unitEdges[(k + 1) % 3];
    const p0 = V0;
    const p1 = add3(V0, scale3(eA, a));
    const p2 = add3(V0, scale3(add3(scale3(eA, PHI), eB), a));
    const p3 = add3(V0, scale3(add3(eA, scale3(eB, PHI)), a));
    const p4 = add3(V0, scale3(eB, a));
    const pts = [p0, p1, p2, p3, p4];
    const normal = norm3(cross3(eA, eB));
    const pentagram = [0, 2, 4, 1, 3, 0].map((idx) => pts[idx]);
    return {
      index: k,
      points: pts,
      pentagramPoints: pentagram,
      normal
    };
  });
}

/**
 * Computes an exact, overlap-free 2D Unfolded Fabrication Net (3-fold symmetric
 * pinwheel centered at inner apex C', plus exact L-shaped contact chevrons,
 * dashed upward-parallelogram cutout guides, and unfolded parallelogram cutout walls
 * when `rawTrimPct > 0`) for any P(L, kappa) with kappa in [0.5, 1.85].
 * At kappa = 0.5, the 3 inner kites coalesce into the single Equilateral Base Triangle
 * and the 3 outer triangles unfold across its 3 sides (matching Diagram C).
 */
export function computeUnfoldedNet2D(
  rawL = 50,
  rawKappa = 1.0,
  rawTrimPct = 0
) {
  const frame = createSoloCornerFrame(rawL, rawKappa, true);
  const poly = buildCornerHexahedronInFrame(frame, rawL, rawKappa);
  const trim = computeCornerTrimPlane(poly, rawTrimPct);
  const { L, kappa, V0, E, F, C } = poly;

  // True 3D lengths & angles of Inner Kite I_0 = [C, F_2, E_0, F_0]
  const dCF = dist3(C, F[0]);
  const dCE = dist3(C, E[0]);
  const isPyr = Math.abs(kappa - 0.5) < 1e-4;
  const alphaC = isPyr
    ? 120 * DEG2RAD
    : angleBetweenDeg(sub3(F[2], C), sub3(F[0], C)) * DEG2RAD;

  // True 3D lengths of Outer Contact Kite O_0 = [V0, E_0, F_0, E_1]
  // Shared fold edge is E_0 -> F_0
  const dEF = dist3(E[0], F[0]);
  const dEV = L; // |V0 - E_0| = L
  const dFV = dist3(F[0], V0);
  const dFE1 = dist3(F[0], E[1]); // equals dEF by symmetry
  const dVE1 = L; // |E_1 - V0| = L

  // Helper: place point P on the side of directed segment A -> B opposite to refPoint
  // given distances |P - A| = rA and |P - B| = rB.
  function placePointAcrossEdge(A, B, rA, rB, refPoint) {
    const dx = B.x - A.x;
    const dy = B.y - A.y;
    const d = Math.hypot(dx, dy);
    if (d < 1e-12) return { x: A.x, y: A.y };
    const ux = dx / d;
    const uy = dy / d;
    const xProj = (rA * rA - rB * rB + d * d) / (2 * d);
    const hSq = Math.max(0, rA * rA - xProj * xProj);
    const hPerp = Math.sqrt(hSq);
    const cand1 = {
      x: A.x + xProj * ux - hPerp * uy,
      y: A.y + xProj * uy + hPerp * ux
    };
    const cand2 = {
      x: A.x + xProj * ux + hPerp * uy,
      y: A.y + xProj * uy - hPerp * ux
    };
    const side = (P) => (B.x - A.x) * (P.y - A.y) - (B.y - A.y) * (P.x - A.x);
    const refSide = side(refPoint);
    return side(cand1) * refSide <= 0 ? cand1 : cand2;
  }

  // Exact rigid 3D-to-2D plane isometry from 3 non-collinear reference points
  function makePlaneIsometry3Dto2D(A3, B3, C3, A2, B2, C2) {
    const u3 = norm3(sub3(B3, A3));
    const w3 = sub3(C3, A3);
    const v3 = norm3(sub3(w3, scale3(u3, dot3(w3, u3))));

    const dx2 = B2.x - A2.x;
    const dy2 = B2.y - A2.y;
    const lenU2 = Math.hypot(dx2, dy2) || 1;
    const ux2 = dx2 / lenU2;
    const uy2 = dy2 / lenU2;

    const wx2 = C2.x - A2.x;
    const wy2 = C2.y - A2.y;
    const dotW = wx2 * ux2 + wy2 * uy2;
    const rvx = wx2 - dotW * ux2;
    const rvy = wy2 - dotW * uy2;
    const lenV2 = Math.hypot(rvx, rvy) || 1;
    const vx2 = rvx / lenV2;
    const vy2 = rvy / lenV2;

    return (P3) => {
      const rel = sub3(P3, A3);
      const xLoc = dot3(rel, u3);
      const yLoc = dot3(rel, v3);
      return {
        x: A2.x + xLoc * ux2 + yLoc * vx2,
        y: A2.y + xLoc * uy2 + yLoc * vy2
      };
    };
  }

  const center2D = { x: 0, y: 0 };
  const baseInnerFrames = [];
  const baseOuterFrames = [];

  for (let k = 0; k < 3; k++) {
    // Centerline angle for petal k (-90 deg points UP in SVG coordinates where +y is down)
    const psi = (-90 + k * 120) * DEG2RAD;
    const fPrev2D = {
      x: dCF * Math.cos(psi - alphaC / 2),
      y: dCF * Math.sin(psi - alphaC / 2)
    };
    const e2D = {
      x: dCE * Math.cos(psi),
      y: dCE * Math.sin(psi)
    };
    const fCurr2D = {
      x: dCF * Math.cos(psi + alphaC / 2),
      y: dCF * Math.sin(psi + alphaC / 2)
    };

    baseInnerFrames.push({ fPrev2D, e2D, fCurr2D });

    // Unfold Outer Contact Kite [E_k, F_k, E_{k+1}', V0'] across shared fold edge (e2D -> fCurr2D)
    const v0_2D = placePointAcrossEdge(e2D, fCurr2D, dEV, dFV, center2D);
    const eNext_2D = placePointAcrossEdge(v0_2D, fCurr2D, dVE1, dFE1, e2D);
    baseOuterFrames.push({ v0_2D, e2D, fCurr2D, eNext_2D });
  }

  const innerPolys = [];
  const outerPolys = [];
  const bevelPolys = [];
  const cutoutPolys = [];
  const foldLines = [];
  const allPoints = [];

  if (!trim.isTrimmed) {
    allPoints.push(center2D);
    for (let k = 0; k < 3; k++) {
      const { fPrev2D, e2D, fCurr2D } = baseInnerFrames[k];
      const { v0_2D, eNext_2D } = baseOuterFrames[k];

      innerPolys.push({
        index: k,
        kind: 'inner',
        label: isPyr ? 'Base' : `Inner ${k + 1}`,
        points: [center2D, fPrev2D, e2D, fCurr2D]
      });

      outerPolys.push({
        index: k,
        kind: 'outer',
        label: `Contact ${String.fromCharCode(65 + k)}`,
        points: isPyr
          ? [v0_2D, e2D, eNext_2D]
          : [v0_2D, e2D, fCurr2D, eNext_2D],
        apex: v0_2D,
        eCurr: e2D,
        fCurr: fCurr2D,
        eNext: eNext_2D
      });

      foldLines.push({ a: e2D, b: isPyr ? eNext_2D : fCurr2D });
      allPoints.push(fPrev2D, e2D, fCurr2D, v0_2D, eNext_2D);
    }
  } else {
    const outerMappers = [0, 1, 2].map((k) => {
      const { v0_2D, e2D, eNext_2D } = baseOuterFrames[k];
      return makePlaneIsometry3Dto2D(
        V0,
        E[k],
        E[(k + 1) % 3],
        v0_2D,
        e2D,
        eNext_2D
      );
    });

    // Always emit the 3 upward parallelogram cutout outlines (anchored at the 3 blue dots F_k)
    for (let k = 0; k < 3; k++) {
      const cpPts2D = trim.cutoutParallelograms[k].map((pt3) =>
        outerMappers[k](pt3)
      );
      cutoutPolys.push({
        index: k,
        kind: 'cutout',
        label: `Cutout ${k + 1}`,
        points: cpPts2D,
        blueDot2D: outerMappers[k](F[k])
      });
      allPoints.push(...cpPts2D);
    }

    if (!trim.isFullyCutOut) {
      const solidManifold = buildIndexedCornerManifoldInFrame(
        frame,
        rawL,
        rawKappa,
        100,
        rawTrimPct
      );
      const mVerts = solidManifold.vertices;

      const innerMappers = [0, 1, 2].map((k) => {
        if (isPyr) {
          return makePlaneIsometry3Dto2D(
            E[0],
            E[1],
            E[2],
            baseInnerFrames[0].e2D,
            baseInnerFrames[1].e2D,
            baseInnerFrames[2].e2D
          );
        }
        return makePlaneIsometry3Dto2D(
          C,
          E[k],
          F[k],
          center2D,
          baseInnerFrames[k].e2D,
          baseInnerFrames[k].fCurr2D
        );
      });

      const innerBySource = new Map();
      const outerBySource = new Map();

      for (const f of solidManifold.faces) {
        if (f.role === 'inner') {
          const k = f.sourceIndex;
          const pts2D = f.indices.map((idx) => innerMappers[k](mVerts[idx]));
          const pObj = {
            index: k,
            kind: 'inner',
            label: isPyr ? `Base ${k + 1}` : `Inner ${k + 1}`,
            points: pts2D,
            refInterior2D: baseInnerFrames[k].e2D,
            vertexIndices3D: f.indices
          };
          innerPolys.push(pObj);
          innerBySource.set(k, pObj);
          allPoints.push(...pts2D);
        } else if (f.role === 'outer') {
          const k = f.sourceIndex;
          const pts2D = f.indices.map((idx) => outerMappers[k](mVerts[idx]));
          const { v0_2D, e2D, fCurr2D, eNext_2D } = baseOuterFrames[k];
          const pObj = {
            index: k,
            kind: 'outer',
            label: `Contact ${String.fromCharCode(65 + k)}`,
            points: pts2D,
            apex: v0_2D,
            eCurr: e2D,
            fCurr: fCurr2D,
            eNext: eNext_2D,
            refInterior2D: v0_2D,
            vertexIndices3D: f.indices
          };
          outerPolys.push(pObj);
          outerBySource.set(k, pObj);
          allPoints.push(...pts2D);
        }
      }

      // Emit fold lines where each Outer k shares a 3D fold edge (E_k -> A_k) with Inner k
      for (const [k, outPoly] of outerBySource.entries()) {
        const inPoly = innerBySource.get(k);
        if (!inPoly) continue;
        const inIdx = inPoly.vertexIndices3D;
        const outIdx = outPoly.vertexIndices3D;
        for (let i = 0; i < outIdx.length; i++) {
          const u = outIdx[i];
          const v = outIdx[(i + 1) % outIdx.length];
          for (let j = 0; j < inIdx.length; j++) {
            if (inIdx[j] === v && inIdx[(j + 1) % inIdx.length] === u) {
              foldLines.push({
                a: outPoly.points[i],
                b: outPoly.points[(i + 1) % outIdx.length]
              });
            }
          }
        }
      }

      // Unfold the 6 parallelogram cutout walls symmetrically:
      // - Wall_A[k] (sourceIndex = 2*k) unfolds across M_k -> A_k off Outer[k] into the notch
      // - Wall_B[k] (sourceIndex = 2*k + 1) unfolds across D_{k+1} -> B_k off Inner[k+1] toward center
      const bevelFaces = solidManifold.faces.filter((f) => f.role === 'bevel');
      for (const bf of bevelFaces) {
        const k = Math.floor(bf.sourceIndex / 2);
        const isWallB = bf.sourceIndex % 2 === 1;
        const host = isWallB
          ? innerBySource.get((k + 1) % 3)
          : outerBySource.get(k);
        if (!host) continue;

        const bIdx = bf.indices;
        const hIdx = host.vertexIndices3D;
        let placed = false;

        for (let i = 0; i < bIdx.length && !placed; i++) {
          const u = bIdx[i];
          const v = bIdx[(i + 1) % bIdx.length];
          if (dist3(mVerts[u], mVerts[v]) < 1e-5) continue;

          for (let j = 0; j < hIdx.length; j++) {
            if (hIdx[j] === v && hIdx[(j + 1) % hIdx.length] === u) {
              const Qu = host.points[(j + 1) % hIdx.length];
              const Qv = host.points[j];
              const Pu = mVerts[u];
              const Pv = mVerts[v];
              const edgeDir3 = norm3(sub3(Pv, Pu));

              let bestW = -1;
              let bestDist = -1;
              for (const candIdx of bIdx) {
                if (candIdx === u || candIdx === v) continue;
                const dLine = len3(cross3(sub3(mVerts[candIdx], Pu), edgeDir3));
                if (dLine > bestDist) {
                  bestDist = dLine;
                  bestW = candIdx;
                }
              }

              if (bestW !== -1 && bestDist > 1e-6) {
                const Pw = mVerts[bestW];
                const Qw = placePointAcrossEdge(
                  Qu,
                  Qv,
                  dist3(Pw, Pu),
                  dist3(Pw, Pv),
                  host.refInterior2D
                );
                const mapBevel = makePlaneIsometry3Dto2D(
                  Pu,
                  Pv,
                  Pw,
                  Qu,
                  Qv,
                  Qw
                );
                const bevelPts2D = bIdx.map((idx) => mapBevel(mVerts[idx]));
                bevelPolys.push({
                  index: bf.sourceIndex,
                  kind: 'bevel',
                  label: `Wall ${bf.sourceIndex + 1}`,
                  points: bevelPts2D
                });
                foldLines.push({ a: Qu, b: Qv });
                allPoints.push(...bevelPts2D);
                placed = true;
                break;
              }
            }
          }
        }
      }
    }
  }

  // Compute bounding box
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of allPoints) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  }
  if (!Number.isFinite(minX)) {
    minX = -10;
    minY = -10;
    maxX = 10;
    maxY = 10;
  }

  return {
    L,
    kappa,
    trimPct: trim.trimPct,
    isTrimmed: trim.isTrimmed,
    isFullyCutOut: trim.isFullyCutOut,
    isPyramid: isPyr,
    innerPolys,
    outerPolys,
    bevelPolys,
    cutoutPolys,
    foldLines,
    bounds: {
      minX,
      minY,
      maxX,
      maxY,
      width: maxX - minX,
      height: maxY - minY
    }
  };
}

/**
 * Builds an indexed, 100% watertight (2-manifold) 3D-printable mesh of ONLY the
 * single vertex piece (solid or hollowed according to `rawFillPct` in [0, 100],
 * and optionally 3-corner T-cutout according to `rawTrimPct` in [0, 100],
 * excluding the dodecahedron), pre-oriented with Outer Contact Face A resting flat
 * on the Z = 0 build plate and centered at (X = 0, Y = 0) in millimeters for
 * support-free FDM / SLA 3D printing.
 */
export function buildPrintBedVertexMesh(
  rawL = 50,
  rawKappa = 1.0,
  rawFillPct = 100,
  rawTrimPct = 0
) {
  const frame = createSoloCornerFrame(rawL, rawKappa, true);
  const manifold = buildIndexedCornerManifoldInFrame(
    frame,
    rawL,
    rawKappa,
    rawFillPct,
    rawTrimPct
  );
  const {
    solid: poly,
    trim,
    fillPct,
    isEmpty,
    isHollow,
    isPyramid: isPyr
  } = manifold;

  if (isEmpty) {
    return {
      L: poly.L,
      kappa: poly.kappa,
      fillPct,
      trimPct: trim.trimPct,
      isTrimmed: trim.isTrimmed,
      isFullyCutOut: trim.isFullyCutOut,
      isEmpty: true,
      isHollow,
      isPyramid: isPyr,
      bedFaceLabel: trim.isFullyCutOut
        ? 'Empty (100% 3-corner cutout)'
        : 'Empty (0% fill thickness)',
      vertices: [],
      faces: [],
      triangles: [],
      triangleRoles: [],
      bounds: { sizeX: 0, sizeY: 0, sizeZ: 0 }
    };
  }

  // Orthonormal right-handed basis resting Outer Contact Face 0 flat on Z = 0 (det = +1).
  // Contact Face A's L-shaped chevron rests flat on Z = 0 across both legs V0 -> E0 and V0 -> E1,
  // while all cavity walls (+0.4472 / +1.000) and parallelogram cutout walls face upward!
  const n0 = poly.outerQuads[0].normal;
  const kBed = scale3(n0, -1);
  const iBed = norm3(sub3(poly.F[0], poly.V0));
  const jBed = norm3(cross3(kBed, iBed));
  const contactFace0Transform = (p) => {
    const rel = sub3(p, poly.V0);
    return vec3(dot3(rel, iBed), dot3(rel, jBed), dot3(rel, kBed));
  };

  let bedFaceLabel;
  if (!isHollow) {
    bedFaceLabel = trim.isTrimmed
      ? `Contact Face A L-chevron flat on Z = 0 (${trim.trimPct.toFixed(0)}% 3-corner T-cutout, no supports needed)`
      : 'Dodecahedron Contact Face A flat on Z = 0 (no supports needed)';
  } else {
    bedFaceLabel = trim.isTrimmed
      ? `Contact Face A L-chevron flat on Z = 0 (${trim.trimPct.toFixed(0)}% T-cutout + upward hollow cavity, no supports needed)`
      : 'Intact Dodecahedron Contact Face A flat on Z = 0 (hollow cavity opens upward, no supports needed)';
  }

  const rawVerts = manifold.vertices;
  const faces = manifold.faces.map((f) => f.indices);
  const triangles = [];
  const triangleRoles = [];

  for (const f of manifold.faces) {
    const idx = f.indices;
    for (let i = 1; i < idx.length - 1; i++) {
      triangles.push([idx[0], idx[i], idx[i + 1]]);
      triangleRoles.push(f.role);
    }
  }

  const transformed = rawVerts.map(contactFace0Transform);

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;

  for (const v of transformed) {
    if (v.x < minX) minX = v.x;
    if (v.x > maxX) maxX = v.x;
    if (v.y < minY) minY = v.y;
    if (v.y > maxY) maxY = v.y;
    if (v.z < minZ) minZ = v.z;
    if (v.z > maxZ) maxZ = v.z;
  }

  const midX = (minX + maxX) / 2;
  const midY = (minY + maxY) / 2;

  const vertices = transformed.map((v) => {
    const zShifted = v.z - minZ;
    return vec3(
      v.x - midX,
      v.y - midY,
      Math.abs(zShifted) < 1e-11 ? 0 : zShifted
    );
  });

  return {
    L: poly.L,
    kappa: poly.kappa,
    fillPct,
    trimPct: trim.trimPct,
    isTrimmed: trim.isTrimmed,
    isFullyCutOut: false,
    isEmpty: false,
    isHollow,
    isPyramid: isPyr,
    bedFaceLabel,
    vertices,
    faces,
    triangles,
    triangleRoles,
    bounds: {
      sizeX: maxX - minX,
      sizeY: maxY - minY,
      sizeZ: maxZ - minZ
    }
  };
}

export const DEFAULT_GRID_GAP_MM = 3.0;

/**
 * Computes the 2D counter-clockwise (CCW) convex hull of a set of points
 * projected onto the build-plate (X, Y) plane using Andrew's monotone chain.
 */
export function computeConvexHull2D(points) {
  const sorted = points
    .map((p) => ({ x: p.x, y: p.y }))
    .sort((a, b) => (Math.abs(a.x - b.x) > 1e-9 ? a.x - b.x : a.y - b.y));

  const unique = [];
  for (const p of sorted) {
    const prev = unique[unique.length - 1];
    if (!prev || Math.hypot(p.x - prev.x, p.y - prev.y) > 1e-9) {
      unique.push(p);
    }
  }
  if (unique.length <= 2) {
    return unique;
  }

  const cross2 = (o, a, b) =>
    (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

  const lower = [];
  for (const p of unique) {
    while (
      lower.length >= 2 &&
      cross2(lower[lower.length - 2], lower[lower.length - 1], p) <= 1e-10
    ) {
      lower.pop();
    }
    lower.push(p);
  }

  const upper = [];
  for (let i = unique.length - 1; i >= 0; i--) {
    const p = unique[i];
    while (
      upper.length >= 2 &&
      cross2(upper[upper.length - 2], upper[upper.length - 1], p) <= 1e-10
    ) {
      upper.pop();
    }
    upper.push(p);
  }

  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

function pointToSegmentDistSq2D(p, a, b) {
  const abx = b.x - a.x;
  const aby = b.y - a.y;
  const lenSq = abx * abx + aby * aby;
  if (lenSq <= 1e-18) {
    const dx = p.x - a.x;
    const dy = p.y - a.y;
    return dx * dx + dy * dy;
  }
  const t = Math.max(
    0,
    Math.min(1, ((p.x - a.x) * abx + (p.y - a.y) * aby) / lenSq)
  );
  const dx = p.x - (a.x + t * abx);
  const dy = p.y - (a.y + t * aby);
  return dx * dx + dy * dy;
}

/**
 * Exact 2D Euclidean clearance between two CCW convex polygons:
 * - Returns <= 0 if the polygons overlap or touch (signed separating-axis overlap).
 * - Returns > 0 exact minimum Euclidean boundary-to-boundary distance when disjoint.
 */
export function polygonClearance2D(polyA, polyB) {
  if (!polyA.length || !polyB.length) return Infinity;

  let maxAxisSep = -Infinity;
  for (const poly of [polyA, polyB]) {
    const n = poly.length;
    for (let i = 0; i < n; i++) {
      const p0 = poly[i];
      const p1 = poly[(i + 1) % n];
      const ex = p1.x - p0.x;
      const ey = p1.y - p0.y;
      const len = Math.hypot(ex, ey);
      if (len <= 1e-12) continue;
      const nx = ey / len;
      const ny = -ex / len;

      let minA = Infinity;
      let maxA = -Infinity;
      for (const a of polyA) {
        const proj = a.x * nx + a.y * ny;
        if (proj < minA) minA = proj;
        if (proj > maxA) maxA = proj;
      }

      let minB = Infinity;
      let maxB = -Infinity;
      for (const b of polyB) {
        const proj = b.x * nx + b.y * ny;
        if (proj < minB) minB = proj;
        if (proj > maxB) maxB = proj;
      }

      const sep = Math.max(minB - maxA, minA - maxB);
      if (sep > maxAxisSep) maxAxisSep = sep;
    }
  }

  if (maxAxisSep <= 0) {
    return maxAxisSep;
  }

  let minSq = Infinity;
  for (const a of polyA) {
    for (let j = 0; j < polyB.length; j++) {
      const dSq = pointToSegmentDistSq2D(
        a,
        polyB[j],
        polyB[(j + 1) % polyB.length]
      );
      if (dSq < minSq) minSq = dSq;
    }
  }
  for (const b of polyB) {
    for (let i = 0; i < polyA.length; i++) {
      const dSq = pointToSegmentDistSq2D(
        b,
        polyA[i],
        polyA[(i + 1) % polyA.length]
      );
      if (dSq < minSq) minSq = dSq;
    }
  }
  return Math.sqrt(minSq);
}

/**
 * Builds the exact dilated Minkowski difference body (polyA ⊖ polyB) ⊕ Disk(gapMm)
 * and provides closed-form horizontal/vertical line-slice intervals.
 */
function buildMinkowskiBody2D(polyA, polyB, gapMm) {
  const diffs = [];
  for (const a of polyA) {
    for (const b of polyB) {
      diffs.push({ x: a.x - b.x, y: a.y - b.y });
    }
  }
  const P = computeConvexHull2D(diffs);
  const n = P.length;
  const shiftedEdges = [];
  for (let i = 0; i < n; i++) {
    const p0 = P[i];
    const p1 = P[(i + 1) % n];
    const ex = p1.x - p0.x;
    const ey = p1.y - p0.y;
    const len = Math.hypot(ex, ey);
    if (len <= 1e-12) continue;
    const ox = (ey / len) * gapMm;
    const oy = (-ex / len) * gapMm;
    shiftedEdges.push({
      ax: p0.x + ox,
      ay: p0.y + oy,
      bx: p1.x + ox,
      by: p1.y + oy
    });
  }
  const gapSq = gapMm * gapMm;

  return {
    sliceYAtX(tx) {
      let minY = Infinity;
      let maxY = -Infinity;
      for (let i = 0; i < n; i++) {
        const v = P[i];
        const dx = tx - v.x;
        const rem = gapSq - dx * dx;
        if (rem >= 0) {
          const r = Math.sqrt(rem);
          if (v.y - r < minY) minY = v.y - r;
          if (v.y + r > maxY) maxY = v.y + r;
        }
      }
      for (let i = 0; i < shiftedEdges.length; i++) {
        const e = shiftedEdges[i];
        const lo = e.ax < e.bx ? e.ax : e.bx;
        const hi = e.ax > e.bx ? e.ax : e.bx;
        if (tx >= lo - 1e-12 && tx <= hi + 1e-12) {
          const span = e.bx - e.ax;
          if (Math.abs(span) <= 1e-12) {
            if (e.ay < minY) minY = e.ay;
            if (e.by < minY) minY = e.by;
            if (e.ay > maxY) maxY = e.ay;
            if (e.by > maxY) maxY = e.by;
          } else {
            const t = Math.max(0, Math.min(1, (tx - e.ax) / span));
            const y = e.ay + t * (e.by - e.ay);
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      return minY <= maxY ? [minY, maxY] : null;
    },

    sliceXAtY(ty) {
      let minX = Infinity;
      let maxX = -Infinity;
      for (let i = 0; i < n; i++) {
        const v = P[i];
        const dy = ty - v.y;
        const rem = gapSq - dy * dy;
        if (rem >= 0) {
          const r = Math.sqrt(rem);
          if (v.x - r < minX) minX = v.x - r;
          if (v.x + r > maxX) maxX = v.x + r;
        }
      }
      for (let i = 0; i < shiftedEdges.length; i++) {
        const e = shiftedEdges[i];
        const lo = e.ay < e.by ? e.ay : e.by;
        const hi = e.ay > e.by ? e.ay : e.by;
        if (ty >= lo - 1e-12 && ty <= hi + 1e-12) {
          const span = e.by - e.ay;
          if (Math.abs(span) <= 1e-12) {
            if (e.ax < minX) minX = e.ax;
            if (e.bx < minX) minX = e.bx;
            if (e.ax > maxX) maxX = e.ax;
            if (e.bx > maxX) maxX = e.bx;
          } else {
            const t = Math.max(0, Math.min(1, (ty - e.ay) / span));
            const x = e.ax + t * (e.bx - e.ax);
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
          }
        }
      }
      return minX <= maxX ? [minX, maxX] : null;
    }
  };
}

let cachedGridPackingKey = '';
let cachedGridPackingResult = null;

/**
 * Computes the tightest staggered 2D build-plate packing for cols × rows pieces
 * based on the exact top-down 2D convex hull of the piece, eliminating giant
 * diamond holes while maintaining at least `gapMm` clearance everywhere.
 *
 * Evaluates both uniform-orientation honeycomb staggering (offsetting alternating
 * columns or rows by half a pitch so pointed tips nest into V-notches) and
 * alternating-180° Z-rotated row/column interlocking (which preserves Contact Face A
 * flat on Z = 0 and upward +Z hollow cavities while nesting asymmetric triangles/kites).
 */
function computeOptimalGridPacking(single, cols, rows, gapMm) {
  const trimVal = single.trimPct ?? 0;
  const cacheKey = `${single.L.toFixed(4)}:${single.kappa.toFixed(5)}:${single.fillPct.toFixed(2)}:${trimVal.toFixed(2)}:${cols}:${rows}:${gapMm.toFixed(4)}`;
  if (cacheKey === cachedGridPackingKey && cachedGridPackingResult) {
    return cachedGridPackingResult;
  }

  const hull0 = computeConvexHull2D(single.vertices);
  const hull180 = hull0.map((p) => ({ x: -p.x, y: -p.y }));
  const W = single.bounds.sizeX;
  const H = single.bounds.sizeY;

  if (cols === 1 && rows === 1) {
    const res = {
      packingMode: 'single',
      hull0,
      hull180,
      sizeX: W,
      sizeY: H,
      placements: [{ row: 0, col: 0, offsetX: 0, offsetY: 0, rot180: false }]
    };
    cachedGridPackingKey = cacheKey;
    cachedGridPackingResult = res;
    return res;
  }

  const M00 = buildMinkowskiBody2D(hull0, hull0, gapMm);
  const M01 = buildMinkowskiBody2D(hull0, hull180, gapMm);

  let minX0 = Infinity;
  let maxX0 = -Infinity;
  let minY0 = Infinity;
  let maxY0 = -Infinity;
  for (const p of hull0) {
    if (p.x < minX0) minX0 = p.x;
    if (p.x > maxX0) maxX0 = p.x;
    if (p.y < minY0) minY0 = p.y;
    if (p.y > maxY0) maxY0 = p.y;
  }

  function evaluateCandidate(packingMode, getPose, preferBonus = 1.0) {
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    const rawPoses = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const pose = getPose(r, c);
        rawPoses.push({ row: r, col: c, ...pose });
        const loX = (pose.rot180 ? -maxX0 : minX0) + pose.x;
        const hiX = (pose.rot180 ? -minX0 : maxX0) + pose.x;
        const loY = (pose.rot180 ? -maxY0 : minY0) + pose.y;
        const hiY = (pose.rot180 ? -minY0 : maxY0) + pose.y;
        if (loX < minX) minX = loX;
        if (hiX > maxX) maxX = hiX;
        if (loY < minY) minY = loY;
        if (hiY > maxY) maxY = hiY;
      }
    }

    const sizeX = maxX - minX;
    const sizeY = maxY - minY;
    const aspect = Math.max(
      sizeX / Math.max(1e-6, sizeY),
      sizeY / Math.max(1e-6, sizeX)
    );
    const score =
      sizeX *
      sizeY *
      preferBonus *
      (1 + 0.03 * Math.max(0, aspect - 1.35));

    return {
      packingMode,
      rawPoses,
      minX,
      maxX,
      minY,
      maxY,
      sizeX,
      sizeY,
      score
    };
  }

  const dxSame = M00.sliceXAtY(0)?.[1] ?? W + gapMm;
  const dySame = M00.sliceYAtX(0)?.[1] ?? H + gapMm;

  let best = evaluateCandidate(
    'rect',
    (r, c) => ({ x: c * dxSame, y: r * dySame, rot180: false }),
    1.0
  );
  const consider = (cand) => {
    if (cand.score < best.score) {
      best = cand;
    }
  };

  // 1. Uniform-orientation Honeycomb Column Stagger (odd columns offset by +0.5 * dy)
  {
    const dy = dySame;
    let dx = gapMm;
    for (let dc = 1; dc < cols; dc++) {
      const shiftY = dc % 2 === 1 ? 0.5 * dy : 0;
      for (let dr = -(rows - 1); dr <= rows - 1; dr++) {
        const iv = M00.sliceXAtY(dr * dy + shiftY);
        if (iv && iv[1] / dc > dx) dx = iv[1] / dc;
      }
    }
    consider(
      evaluateCandidate(
        'honeycomb-col',
        (r, c) => ({
          x: c * dx,
          y: r * dy + (c % 2 === 1 ? 0.5 * dy : 0),
          rot180: false
        }),
        0.985
      )
    );
  }

  // 2. Uniform-orientation Honeycomb Row Stagger (odd rows offset by +0.5 * dx)
  {
    const dx = dxSame;
    let dy = gapMm;
    for (let dr = 1; dr < rows; dr++) {
      const shiftX = dr % 2 === 1 ? 0.5 * dx : 0;
      for (let dc = -(cols - 1); dc <= cols - 1; dc++) {
        const iv = M00.sliceYAtX(dc * dx + shiftX);
        if (iv && iv[1] / dr > dy) dy = iv[1] / dr;
      }
    }
    consider(
      evaluateCandidate(
        'honeycomb-row',
        (r, c) => ({
          x: c * dx + (r % 2 === 1 ? 0.5 * dx : 0),
          y: r * dy,
          rot180: false
        }),
        0.985
      )
    );
  }

  // 3A. Alternating-180° Row Interlock (tight same-row dx, sweep horizontal stagger sx)
  for (let f = -0.5; f <= 0.5001; f += 0.025) {
    const dx = dxSame;
    const sx = f * dx;
    let dy = gapMm;
    for (let dr = 1; dr < rows; dr++) {
      for (let dc = -(cols - 1); dc <= cols - 1; dc++) {
        if (dr % 2 === 0) {
          const iv = M00.sliceYAtX(dc * dx);
          if (iv && iv[1] / dr > dy) dy = iv[1] / dr;
        } else {
          const ivEO = M01.sliceYAtX(dc * dx + sx);
          if (ivEO && ivEO[1] / dr > dy) dy = ivEO[1] / dr;
          const ivOE = M01.sliceYAtX(sx - dc * dx);
          if (ivOE && -ivOE[0] / dr > dy) dy = -ivOE[0] / dr;
        }
      }
    }
    consider(
      evaluateCandidate(
        'interlock-row-180',
        (r, c) => ({
          x: c * dx + (r % 2 === 1 ? sx : 0),
          y: r * dy,
          rot180: r % 2 === 1
        }),
        1.0
      )
    );
  }

  // 3B. Alternating-180° Row Interlock (tight single-column dy for stagger sx, solve exact dx)
  for (let f = -0.6; f <= 0.6001; f += 0.025) {
    const sx = f * W;
    const iv0 = M01.sliceYAtX(sx);
    const dy = Math.max(
      gapMm,
      iv0 ? iv0[1] : 0,
      iv0 ? -iv0[0] : 0,
      rows >= 3 ? dySame / 2 : 0
    );
    let dx = cols >= 2 ? dxSame : gapMm;
    for (let dc = 1; dc < cols; dc++) {
      for (let dr = -(rows - 1); dr <= rows - 1; dr++) {
        if (Math.abs(dr) % 2 === 0) {
          const iv = M00.sliceXAtY(dr * dy);
          if (iv && iv[1] / dc > dx) dx = iv[1] / dc;
        } else {
          const ivEO = M01.sliceXAtY(dr * dy);
          if (ivEO && (ivEO[1] - sx) / dc > dx) dx = (ivEO[1] - sx) / dc;
          const ivOE = M01.sliceXAtY(-dr * dy);
          if (ivOE && (sx - ivOE[0]) / dc > dx) dx = (sx - ivOE[0]) / dc;
        }
      }
    }
    consider(
      evaluateCandidate(
        'interlock-row-180',
        (r, c) => ({
          x: c * dx + (r % 2 === 1 ? sx : 0),
          y: r * dy,
          rot180: r % 2 === 1
        }),
        1.0
      )
    );
  }

  // 4A. Alternating-180° Column Interlock (tight same-col dy, sweep vertical stagger sy)
  for (let f = -0.5; f <= 0.5001; f += 0.025) {
    const dy = dySame;
    const sy = f * dy;
    let dx = gapMm;
    for (let dc = 1; dc < cols; dc++) {
      for (let dr = -(rows - 1); dr <= rows - 1; dr++) {
        if (dc % 2 === 0) {
          const iv = M00.sliceXAtY(dr * dy);
          if (iv && iv[1] / dc > dx) dx = iv[1] / dc;
        } else {
          const ivEO = M01.sliceXAtY(dr * dy + sy);
          if (ivEO && ivEO[1] / dc > dx) dx = ivEO[1] / dc;
          const ivOE = M01.sliceXAtY(sy - dr * dy);
          if (ivOE && -ivOE[0] / dc > dx) dx = -ivOE[0] / dc;
        }
      }
    }
    consider(
      evaluateCandidate(
        'interlock-col-180',
        (r, c) => ({
          x: c * dx,
          y: r * dy + (c % 2 === 1 ? sy : 0),
          rot180: c % 2 === 1
        }),
        1.0
      )
    );
  }

  // 4B. Alternating-180° Column Interlock (tight single-row dx for stagger sy, solve exact dy)
  for (let f = -0.6; f <= 0.6001; f += 0.025) {
    const sy = f * H;
    const iv0 = M01.sliceXAtY(sy);
    const dx = Math.max(
      gapMm,
      iv0 ? iv0[1] : 0,
      iv0 ? -iv0[0] : 0,
      cols >= 3 ? dxSame / 2 : 0
    );
    let dy = rows >= 2 ? dySame : gapMm;
    for (let dr = 1; dr < rows; dr++) {
      for (let dc = -(cols - 1); dc <= cols - 1; dc++) {
        if (Math.abs(dc) % 2 === 0) {
          const iv = M00.sliceYAtX(dc * dx);
          if (iv && iv[1] / dr > dy) dy = iv[1] / dr;
        } else {
          const ivEO = M01.sliceYAtX(dc * dx);
          if (ivEO && (ivEO[1] - sy) / dr > dy) dy = (ivEO[1] - sy) / dr;
          const ivOE = M01.sliceYAtX(-dc * dx);
          if (ivOE && (sy - ivOE[0]) / dr > dy) dy = (sy - ivOE[0]) / dr;
        }
      }
    }
    consider(
      evaluateCandidate(
        'interlock-col-180',
        (r, c) => ({
          x: c * dx,
          y: r * dy + (c % 2 === 1 ? sy : 0),
          rot180: c % 2 === 1
        }),
        1.0
      )
    );
  }

  const centerShiftX = 0.5 * (best.minX + best.maxX);
  const centerShiftY = 0.5 * (best.minY + best.maxY);

  const placements = best.rawPoses.map((p) => ({
    row: p.row,
    col: p.col,
    offsetX: p.x - centerShiftX,
    offsetY: p.y - centerShiftY,
    rot180: p.rot180
  }));

  const result = {
    packingMode: best.packingMode,
    hull0,
    hull180,
    sizeX: best.sizeX,
    sizeY: best.sizeY,
    placements
  };

  cachedGridPackingKey = cacheKey;
  cachedGridPackingResult = result;
  return result;
}

/**
 * Builds a tightly packed, non-overlapping staggered cols × rows (default 4×4 = 16 pieces)
 * 3D-printer build-plate array of JUST the vertex pieces:
 * - Offsets alternating columns/rows (honeycomb or 180° Z-interlocking depending on top-down
 *   2D convex silhouette) so pointed corners nest into adjacent V-notches with zero giant holes.
 * - Guarantees at least `gapMm` (default 3.0 mm) uniform 2D clearance between every pair of pieces.
 * - Every piece rests flat on `Z = 0` on one of its dodecahedron contact sides
 *   (Outer Contact Face A) while the hollowed-out cavity sticks upward into `+Z`.
 */
export function buildPrintBedGridMesh(
  rawL = 50,
  rawKappa = 1.0,
  rawFillPct = 100,
  rawCols = 4,
  rawRows = 4,
  rawGapMm = DEFAULT_GRID_GAP_MM,
  rawTrimPct = 0
) {
  const cols = Math.max(1, Math.min(10, Math.round(clampNumber(rawCols, 1, 10, 4))));
  const rows = Math.max(1, Math.min(10, Math.round(clampNumber(rawRows, 1, 10, 4))));
  const gapMm = clampNumber(rawGapMm, 0.5, 100, DEFAULT_GRID_GAP_MM);
  const single = buildPrintBedVertexMesh(rawL, rawKappa, rawFillPct, rawTrimPct);

  if (single.isEmpty) {
    return {
      ...single,
      cols,
      rows,
      gapMm,
      pieceCount: 0,
      packingMode: 'empty',
      singleBounds: single.bounds,
      pieceOffsets: [],
      pieceBoxes: [],
      pieceHulls2D: []
    };
  }

  const packing = computeOptimalGridPacking(single, cols, rows, gapMm);
  const pieceCount = packing.placements.length;
  const vertsPerPiece = single.vertices.length;

  const vertices = [];
  const faces = [];
  const triangles = [];
  const triangleRoles = [];
  const pieceOffsets = [];
  const pieceBoxes = [];
  const pieceHulls2D = [];

  for (let pIdx = 0; pIdx < pieceCount; pIdx++) {
    const place = packing.placements[pIdx];
    const { row, col, offsetX, offsetY, rot180 } = place;
    const baseV = pIdx * vertsPerPiece;
    pieceOffsets.push({ row, col, offsetX, offsetY, rot180 });

    let pMinX = Infinity;
    let pMaxX = -Infinity;
    let pMinY = Infinity;
    let pMaxY = -Infinity;

    // 180° rotation about the vertical Z axis: (x, y, z) -> (-x, -y, z) has det = +1,
    // preserving CCW triangle winding, outward normals, flat Z = 0 contact face, and +Z cavity.
    for (const v of single.vertices) {
      const vx = (rot180 ? -v.x : v.x) + offsetX;
      const vy = (rot180 ? -v.y : v.y) + offsetY;
      vertices.push(vec3(vx, vy, v.z));
      if (vx < pMinX) pMinX = vx;
      if (vx > pMaxX) pMaxX = vx;
      if (vy < pMinY) pMinY = vy;
      if (vy > pMaxY) pMaxY = vy;
    }

    pieceBoxes.push({
      row,
      col,
      rot180,
      minX: pMinX,
      maxX: pMaxX,
      minY: pMinY,
      maxY: pMaxY,
      minZ: 0,
      maxZ: single.bounds.sizeZ
    });

    const baseHull = rot180 ? packing.hull180 : packing.hull0;
    pieceHulls2D.push(
      baseHull.map((pt) => ({ x: pt.x + offsetX, y: pt.y + offsetY }))
    );

    for (const face of single.faces) {
      faces.push(face.map((idx) => baseV + idx));
    }

    for (let t = 0; t < single.triangles.length; t++) {
      const [ia, ib, ic] = single.triangles[t];
      triangles.push([baseV + ia, baseV + ib, baseV + ic]);
      triangleRoles.push(single.triangleRoles[t]);
    }
  }

  return {
    L: single.L,
    kappa: single.kappa,
    fillPct: single.fillPct,
    trimPct: single.trimPct,
    isTrimmed: single.isTrimmed,
    cols,
    rows,
    gapMm,
    pieceCount,
    packingMode: packing.packingMode,
    isEmpty: false,
    isHollow: single.isHollow,
    isPyramid: single.isPyramid,
    bedFaceLabel: single.bedFaceLabel,
    singleBounds: single.bounds,
    vertices,
    faces,
    triangles,
    triangleRoles,
    pieceOffsets,
    pieceBoxes,
    pieceHulls2D,
    bounds: {
      sizeX: packing.sizeX,
      sizeY: packing.sizeY,
      sizeZ: single.bounds.sizeZ
    }
  };
}

/**
 * Shared Binary STL serializer (little-endian IEEE-754, millimeter units).
 */
function serializeMeshToBinarySTL(mesh, headerText) {
  const triCount = mesh.triangles.length;
  const buffer = new ArrayBuffer(84 + triCount * 50);
  const view = new DataView(buffer);

  for (let i = 0; i < 80; i++) {
    view.setUint8(i, i < headerText.length ? headerText.charCodeAt(i) : 0x20);
  }

  view.setUint32(80, triCount, true);

  let offset = 84;
  for (const [ia, ib, ic] of mesh.triangles) {
    const a = mesh.vertices[ia];
    const b = mesh.vertices[ib];
    const c = mesh.vertices[ic];
    const n = norm3(cross3(sub3(b, a), sub3(c, a)));

    view.setFloat32(offset, n.x, true);
    view.setFloat32(offset + 4, n.y, true);
    view.setFloat32(offset + 8, n.z, true);

    view.setFloat32(offset + 12, a.x, true);
    view.setFloat32(offset + 16, a.y, true);
    view.setFloat32(offset + 20, a.z, true);

    view.setFloat32(offset + 24, b.x, true);
    view.setFloat32(offset + 28, b.y, true);
    view.setFloat32(offset + 32, b.z, true);

    view.setFloat32(offset + 36, c.x, true);
    view.setFloat32(offset + 40, c.y, true);
    view.setFloat32(offset + 44, c.z, true);

    view.setUint16(offset + 48, 0, true);
    offset += 50;
  }

  return new Uint8Array(buffer);
}

/**
 * Generates an industry-standard Binary STL (Uint8Array, millimeter units) of ONLY
 * 1 vertex piece (solid or hollowed, optionally 3-corner T-cutout), pre-oriented flat on Z = 0 on Contact Face A.
 */
export function generateBinarySTL(
  rawL = 50,
  rawKappa = 1.0,
  rawFillPct = 100,
  rawTrimPct = 0
) {
  const mesh = buildPrintBedVertexMesh(rawL, rawKappa, rawFillPct, rawTrimPct);
  const trimSuffix = mesh.isTrimmed ? ` cutout=${mesh.trimPct.toFixed(0)}%` : '';
  const headerText = `BIN-STL 1x Vertex Piece L=${mesh.L.toFixed(1)}mm k=${mesh.kappa.toFixed(2)} fill=${mesh.fillPct.toFixed(0)}%${trimSuffix}`;
  return serializeMeshToBinarySTL(mesh, headerText);
}

/**
 * Generates an industry-standard Binary STL (Uint8Array, millimeter units) of an
 * evenly spaced cols × rows (default 4×4 = 16 pieces) grid of vertex pieces on Z = 0.
 */
export function generateGridBinarySTL(
  rawL = 50,
  rawKappa = 1.0,
  rawFillPct = 100,
  cols = 4,
  rows = 4,
  gapMm = DEFAULT_GRID_GAP_MM,
  rawTrimPct = 0
) {
  const gridMesh = buildPrintBedGridMesh(
    rawL,
    rawKappa,
    rawFillPct,
    cols,
    rows,
    gapMm,
    rawTrimPct
  );
  const trimSuffix = gridMesh.isTrimmed
    ? ` cutout=${gridMesh.trimPct.toFixed(0)}%`
    : '';
  const headerText = `BIN-STL ${gridMesh.cols}x${gridMesh.rows} Grid (${gridMesh.pieceCount}x) L=${gridMesh.L.toFixed(1)}mm fill=${gridMesh.fillPct.toFixed(0)}%${trimSuffix}`;
  return serializeMeshToBinarySTL(gridMesh, headerText);
}

/**
 * Exports a watertight ASCII STL string (in millimeters) of ONLY 1 vertex piece
 * (solid or hollowed, optionally 3-corner T-cutout), flat on the Z = 0 print bed.
 */
export function generateAsciiSTL(
  rawL = 50,
  rawKappa = 1.0,
  rawFillPct = 100,
  rawTrimPct = 0
) {
  const mesh = buildPrintBedVertexMesh(rawL, rawKappa, rawFillPct, rawTrimPct);
  const lines = [`solid dodecahedron_vertex_piece`];

  for (const [ia, ib, ic] of mesh.triangles) {
    const a = mesh.vertices[ia];
    const b = mesh.vertices[ib];
    const c = mesh.vertices[ic];
    const n = norm3(cross3(sub3(b, a), sub3(c, a)));
    lines.push(
      `  facet normal ${n.x.toFixed(6)} ${n.y.toFixed(6)} ${n.z.toFixed(6)}`
    );
    lines.push(`    outer loop`);
    lines.push(`      vertex ${a.x.toFixed(6)} ${a.y.toFixed(6)} ${a.z.toFixed(6)}`);
    lines.push(`      vertex ${b.x.toFixed(6)} ${b.y.toFixed(6)} ${b.z.toFixed(6)}`);
    lines.push(`      vertex ${c.x.toFixed(6)} ${c.y.toFixed(6)} ${c.z.toFixed(6)}`);
    lines.push(`    endloop`);
    lines.push(`  endfacet`);
  }

  lines.push(`endsolid dodecahedron_vertex_piece`);
  return lines.join('\n');
}

/**
 * Exports a clean Wavefront OBJ CAD/mesh model (in millimeters) of ONLY 1
 * vertex piece (solid or hollowed, optionally 3-corner T-cutout) with exact planar polygon faces, resting flat on Z = 0.
 */
export function generateVertexPieceOBJ(
  rawL = 50,
  rawKappa = 1.0,
  rawFillPct = 100,
  rawTrimPct = 0
) {
  const mesh = buildPrintBedVertexMesh(rawL, rawKappa, rawFillPct, rawTrimPct);
  const lines = [
    `# Dodecahedron Snug Vertex Piece (Single Corner Object Only)`,
    `# Units: millimeters (mm)`,
    `# Contact Leg Length L = ${mesh.L.toFixed(3)} mm, Warp Factor kappa = ${mesh.kappa.toFixed(4)}, Fill = ${mesh.fillPct.toFixed(1)}%, 3-Corner Cutout = ${mesh.trimPct.toFixed(1)}%`,
    `# Orientation: ${mesh.bedFaceLabel}`,
    `o dodecahedron_vertex_piece`
  ];

  for (const v of mesh.vertices) {
    lines.push(`v ${v.x.toFixed(6)} ${v.y.toFixed(6)} ${v.z.toFixed(6)}`);
  }

  for (const face of mesh.faces) {
    const indices1Based = face.map((idx) => idx + 1).join(' ');
    lines.push(`f ${indices1Based}`);
  }

  return lines.join('\n') + '\n';
}
