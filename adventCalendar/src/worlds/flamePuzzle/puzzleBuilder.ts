import * as THREE from 'three';
import polygonClipping from 'polygon-clipping';
import {
  OUTER_FLAME_CONTROLS,
  PUZZLE_CELLS,
  Pt,
  buildCellPolygon,
  gridToWorld,
  sampleFlameContour,
  worldToGrid,
} from './flameGeometryData';

export const PIECE_DEPTH = 0.2;
export const PIECE_BEVEL = 0.015;
export const PIECE_BEVEL_THICKNESS = 0.018;

export interface BuiltPuzzlePiece {
  id: string;
  label: string;
  row: number;
  hasMessage: boolean;
  /** Group placed at piece centroid; when assembled sits exactly at targetPosition */
  group: THREE.Group;
  mesh: THREE.Mesh;
  /** Target world position relative to the puzzle frame origin (base rim at y = 0) */
  targetPosition: THREE.Vector3;
  /** Optional glowing hint silhouette outline positioned at targetPosition */
  hintLine: THREE.LineLoop;
  /** Approximate piece radius in world units for tidy tray spacing */
  radius: number;
  /** Discrete 90-degree rotation step when Rotate Challenge mode is active (0 = solved) */
  rotationStep: number;
  /** Current visual state */
  placed: boolean;
  /** Resting pose on the flanking display table when unplaced */
  restPosition: THREE.Vector3;
  restQuaternion: THREE.Quaternion;
  /** Animation helper values */
  snapAnim: number;
  hoverAmount: number;
  /** Optional orange trapezoidal tenon attached to the bottom keystone piece */
  tenonMesh?: THREE.Mesh;
}

export interface PedestalRig {
  group: THREE.Group;
  standMat: THREE.MeshStandardMaterial;
  tenonCollarMat: THREE.MeshStandardMaterial;
}

function polygonArea(ring: readonly Pt[]): number {
  let sum = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[(i + 1) % ring.length];
    sum += x1 * y2 - x2 * y1;
  }
  return Math.abs(sum) * 0.5;
}

function polygonCentroid(ring: readonly Pt[]): Pt {
  let signedArea = 0;
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x0, y0] = ring[i];
    const [x1, y1] = ring[(i + 1) % ring.length];
    const cross = x0 * y1 - x1 * y0;
    signedArea += cross;
    cx += (x0 + x1) * cross;
    cy += (y0 + y1) * cross;
  }
  if (Math.abs(signedArea) < 1e-6) {
    const avgX = ring.reduce((s, p) => s + p[0], 0) / Math.max(1, ring.length);
    const avgY = ring.reduce((s, p) => s + p[1], 0) / Math.max(1, ring.length);
    return [avgX, avgY];
  }
  const f = 1 / (3 * signedArea);
  return [cx * f, cy * f];
}

/** Remove consecutive near-duplicate vertices so ExtrudeGeometry earcut stays rock solid */
function cleanRing(ring: readonly Pt[], eps = 0.0025): Pt[] {
  const out: Pt[] = [];
  for (const pt of ring) {
    if (out.length === 0) {
      out.push(pt);
    } else {
      const prev = out[out.length - 1];
      if (Math.hypot(pt[0] - prev[0], pt[1] - prev[1]) > eps) {
        out.push(pt);
      }
    }
  }
  if (out.length > 1) {
    const first = out[0];
    const last = out[out.length - 1];
    if (Math.hypot(first[0] - last[0], first[1] - last[1]) <= eps) {
      out.pop();
    }
  }
  return out;
}

/**
 * Split ExtrudeGeometry's non-indexed material group 0 (front + back caps) into:
 *   group 0 -> front face (+Z normal) showing the two-tone artwork + curved secret message
 *   group 1 -> extruded side walls & bevels catching groove light
 *   group 2 -> back face (-Z normal) showing clean two-tone flame artwork without mirrored text
 */
function preparePieceGeometry(geo: THREE.ExtrudeGeometry, centroidWx: number, centroidWy: number): void {
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  const norm = geo.attributes.normal as THREE.BufferAttribute;

  // Map every vertex UV directly to global normalized flame texture coordinates [0..1] x [0..1]
  for (let i = 0; i < pos.count; i++) {
    const wx = pos.getX(i) + centroidWx;
    const wy = pos.getY(i) + centroidWy;
    const [gx, gy] = worldToGrid(wx, wy);
    uv.setXY(i, gx / 100, 1 - gy / 100);
  }
  uv.needsUpdate = true;

  // Reassign groups per triangle so front cap (+Z) and back cap (-Z) use separate materials
  const origGroups = geo.groups.map((g) => ({ ...g }));
  geo.clearGroups();

  for (const grp of origGroups) {
    if (grp.materialIndex === 1) {
      geo.addGroup(grp.start, grp.count, 1);
      continue;
    }
    let runStart = grp.start;
    let runMat = -1;
    for (let v = grp.start; v < grp.start + grp.count; v += 3) {
      const avgNz = (norm.getZ(v) + norm.getZ(v + 1) + norm.getZ(v + 2)) / 3;
      const matIdx = avgNz >= 0 ? 0 : 2;
      if (runMat === -1) {
        runMat = matIdx;
        runStart = v;
      } else if (matIdx !== runMat) {
        geo.addGroup(runStart, v - runStart, runMat);
        runStart = v;
        runMat = matIdx;
      }
    }
    if (runMat !== -1) {
      geo.addGroup(runStart, grp.start + grp.count - runStart, runMat);
    }
  }
}

/**
 * Intersect all 22 interlocking jigsaw cells against the exact Survivor Flame silhouette
 * and extrude each into a beveled, double-sided, world-UV-mapped 3D mesh.
 */
export function buildFlamePuzzlePieces(
  frontMat: THREE.MeshStandardMaterial,
  sideMat: THREE.MeshStandardMaterial,
  backMat: THREE.MeshStandardMaterial,
  tenonMat: THREE.MeshStandardMaterial,
): BuiltPuzzlePiece[] {
  const outerGrid = sampleFlameContour(OUTER_FLAME_CONTROLS, 12);
  const outerPoly: polygonClipping.Polygon = [[...outerGrid, outerGrid[0]]];

  const pieces: BuiltPuzzlePiece[] = [];

  for (const cell of PUZZLE_CELLS) {
    const cellRing = buildCellPolygon(cell);
    const cellPoly: polygonClipping.Polygon = [[...cellRing, cellRing[0]]];
    const clipped = polygonClipping.intersection(outerPoly, cellPoly);
    if (clipped.length === 0) continue;

    // Pick largest ring (verified earlier: all 22 cells yield strictly 1 clean polygon!)
    let bestRing = clipped[0][0] as Pt[];
    let bestArea = polygonArea(bestRing);
    for (let i = 1; i < clipped.length; i++) {
      const candidate = clipped[i][0] as Pt[];
      const a = polygonArea(candidate);
      if (a > bestArea) {
        bestArea = a;
        bestRing = candidate;
      }
    }

    // Convert to world coordinates
    const worldPts = cleanRing(bestRing.map(([gx, gy]) => gridToWorld(gx, gy)));
    if (worldPts.length < 3) continue;

    const [cx, cy] = polygonCentroid(worldPts);

    // Slight microscopic clearance (0.996 toward centroid) highlights the beveled interlocking grooves
    // while staying visibly tight when snapped together — matching the real photo's subtle seams!
    const shape = new THREE.Shape();
    let maxRad = 0;
    const outlinePts: THREE.Vector3[] = [];
    for (let i = 0; i < worldPts.length; i++) {
      const lx = worldPts[i][0] - cx;
      const ly = worldPts[i][1] - cy;
      maxRad = Math.max(maxRad, Math.hypot(lx, ly));
      const sx = lx * 0.996;
      const sy = ly * 0.996;
      if (i === 0) shape.moveTo(sx, sy);
      else shape.lineTo(sx, sy);
      outlinePts.push(new THREE.Vector3(lx, ly, 0.01));
    }
    shape.closePath();

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: PIECE_DEPTH,
      bevelEnabled: true,
      bevelThickness: PIECE_BEVEL_THICKNESS,
      bevelSize: PIECE_BEVEL,
      bevelSegments: 2,
      curveSegments: 1,
    });
    // Center extrusion along Z = 0
    extrudeGeo.translate(0, 0, -PIECE_DEPTH / 2);
    preparePieceGeometry(extrudeGeo, cx, cy);
    extrudeGeo.computeBoundingSphere();

    // Clone lightweight material wrapper per piece so hover highlight / snap flash works individually
    const mesh = new THREE.Mesh(extrudeGeo, [frontMat, sideMat, backMat]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.pieceId = cell.id;

    // Subtle dark groove hairline on the front face makes interlocking seams read clearly like the photo
    const seamGeo = new THREE.BufferGeometry().setFromPoints(outlinePts);
    const seamMat = new THREE.LineBasicMaterial({
      color: '#2c0404',
      transparent: true,
      opacity: 0.36,
    });
    const seamFront = new THREE.LineLoop(seamGeo, seamMat);
    seamFront.position.z = PIECE_DEPTH / 2 + PIECE_BEVEL_THICKNESS + 0.002;
    mesh.add(seamFront);

    const group = new THREE.Group();
    group.add(mesh);
    group.userData.pieceId = cell.id;

    // Attach the iconic orange trapezoidal base tenon beneath the center keystone piece (r6-msg-2)
    let tenonMesh: THREE.Mesh | undefined;
    if (cell.id === 'r6-msg-2') {
      const tShape = new THREE.Shape();
      // Spans directly beneath the curved bottom center, sloping outward into the red stand slot
      tShape.moveTo(-0.46, 0.04);
      tShape.lineTo(0.46, 0.04);
      tShape.lineTo(0.56, -0.18);
      tShape.lineTo(-0.56, -0.18);
      tShape.closePath();
      const tGeo = new THREE.ExtrudeGeometry(tShape, {
        depth: PIECE_DEPTH * 0.94,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.01,
        bevelSegments: 1,
      });
      tGeo.translate(0, 0, -(PIECE_DEPTH * 0.94) / 2);
      tenonMesh = new THREE.Mesh(tGeo, tenonMat);
      tenonMesh.position.set(-cx, -cy + 0.02, 0);
      tenonMesh.castShadow = true;
      tenonMesh.receiveShadow = true;
      tenonMesh.userData.pieceId = cell.id;
      group.add(tenonMesh);
    }

    // Glowing hint silhouette line sitting on the vertical target frame (hidden unless hinted/hovered close)
    const hintGeo = new THREE.BufferGeometry().setFromPoints(outlinePts);
    const hintMat = new THREE.LineBasicMaterial({
      color: '#ffdf85',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const hintLine = new THREE.LineLoop(hintGeo, hintMat);
    hintLine.position.set(cx, cy, 0.04);

    pieces.push({
      id: cell.id,
      label: cell.label,
      row: cell.row,
      hasMessage: cell.hasMessage,
      group,
      mesh,
      targetPosition: new THREE.Vector3(cx, cy, 0),
      hintLine,
      radius: maxRad,
      rotationStep: 0,
      placed: false,
      restPosition: new THREE.Vector3(),
      restQuaternion: new THREE.Quaternion(),
      snapAnim: 0,
      hoverAmount: 0,
      tenonMesh,
    });
  }

  return pieces;
}

/** Build the ghostly translucent flame silhouette guide standing upright on the pedestal */
export function buildFlameGuideMesh(): THREE.Group {
  const group = new THREE.Group();
  const outerGrid = sampleFlameContour(OUTER_FLAME_CONTROLS, 12);
  const shape = new THREE.Shape();
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < outerGrid.length; i++) {
    const [wx, wy] = gridToWorld(outerGrid[i][0], outerGrid[i][1]);
    if (i === 0) shape.moveTo(wx, wy);
    else shape.lineTo(wx, wy);
    pts.push(new THREE.Vector3(wx, wy, 0));
  }
  shape.closePath();

  const fillGeo = new THREE.ShapeGeometry(shape);
  const fillMat = new THREE.MeshBasicMaterial({
    color: '#ff9640',
    transparent: true,
    opacity: 0.065,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const fill = new THREE.Mesh(fillGeo, fillMat);
  fill.position.z = -0.02;
  group.add(fill);

  const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
  const lineMat = new THREE.LineBasicMaterial({
    color: '#ffca7a',
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });
  const frontLine = new THREE.LineLoop(lineGeo, lineMat);
  frontLine.position.z = 0.005;
  group.add(frontLine);

  // Faint curved bottom slot marker hinting that a secret message spans the base row
  const grooveShape = new THREE.BufferGeometry();
  const hintArc: THREE.Vector3[] = [];
  for (let i = 0; i <= 24; i++) {
    const gx = 16 + (i / 24) * 63;
    const t = i / 24;
    const gy = 73.2 + Math.sin(t * Math.PI) * 5.6;
    const [wx, wy] = gridToWorld(gx, gy);
    hintArc.push(new THREE.Vector3(wx, wy, 0.01));
  }
  grooveShape.setFromPoints(hintArc);
  const arcLine = new THREE.Line(
    grooveShape,
    new THREE.LineBasicMaterial({
      color: '#ffe1a0',
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    }),
  );
  group.add(arcLine);

  return group;
}

/**
 * Build the iconic slotted trapezoidal pedestal stand directly matching the photo!
 * Origin is at the flame base rim (y = 0); stand descends from y = -0.14 down to y = -0.78.
 */
export function buildPedestalStand(standColorHex: string, tenonColorHex: string): PedestalRig {
  const group = new THREE.Group();

  const standMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(standColorHex),
    roughness: 0.44,
    metalness: 0.06,
  });

  const tenonCollarMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(tenonColorHex),
    roughness: 0.48,
    metalness: 0.04,
  });

  // Main trapezoidal block (slightly wider at bottom just like the 3D-printed stand in the photo)
  const frontWallShape = new THREE.Shape();
  frontWallShape.moveTo(-0.88, -0.78);
  frontWallShape.lineTo(0.88, -0.78);
  frontWallShape.lineTo(0.76, -0.14);
  frontWallShape.lineTo(-0.76, -0.14);
  frontWallShape.closePath();

  const wallDepth = 0.24;
  const frontWallGeo = new THREE.ExtrudeGeometry(frontWallShape, {
    depth: wallDepth,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2,
  });

  const frontWall = new THREE.Mesh(frontWallGeo, standMat);
  frontWall.position.z = 0.13;
  frontWall.castShadow = true;
  frontWall.receiveShadow = true;
  group.add(frontWall);

  const backWall = new THREE.Mesh(frontWallGeo, standMat);
  backWall.position.z = -0.13 - wallDepth;
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  group.add(backWall);

  // Lower solid core bridging front & back walls, leaving a real recessed slot up top for the flame tenon!
  const coreShape = new THREE.Shape();
  coreShape.moveTo(-0.86, -0.78);
  coreShape.lineTo(0.86, -0.78);
  coreShape.lineTo(0.78, -0.26);
  coreShape.lineTo(-0.78, -0.26);
  coreShape.closePath();
  const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
    depth: 0.28,
    bevelEnabled: false,
  });
  coreGeo.translate(0, 0, -0.14);
  const core = new THREE.Mesh(coreGeo, standMat);
  core.castShadow = true;
  core.receiveShadow = true;
  group.add(core);

  // Dark inner slot shadow lining so the empty tenon groove clearly invites the bottom keystone piece
  const slotMat = new THREE.MeshBasicMaterial({ color: '#1b0304' });
  const slotFloor = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 0.24), slotMat);
  slotFloor.rotation.x = -Math.PI / 2;
  slotFloor.position.set(0, -0.252, 0);
  group.add(slotFloor);

  // Subtle brass nameplate trim rim resting flush where the stand meets the wooden table
  const rimGeo = new THREE.BoxGeometry(1.88, 0.04, 0.86);
  const rimMat = new THREE.MeshStandardMaterial({
    color: '#241710',
    roughness: 0.72,
    metalness: 0.18,
  });
  const rim = new THREE.Mesh(rimGeo, rimMat);
  rim.position.set(0, -0.8, 0);
  rim.receiveShadow = true;
  group.add(rim);

  return { group, standMat, tenonCollarMat };
}
