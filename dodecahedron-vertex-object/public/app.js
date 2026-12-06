import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  SHAPE_PRESETS,
  ORTHO_KAPPA,
  DEG2RAD,
  clampNumber,
  vec3,
  add3,
  sub3,
  scale3,
  dot3,
  cross3,
  norm3,
  createSoloCornerFrame,
  buildCornerHexahedronInFrame,
  buildHollowedCornerShellInFrame,
  computeCornerMetrics,
  buildRegularDodecahedron,
  buildTrihedralPentagons,
  computeUnfoldedNet2D,
  buildPrintBedVertexMesh,
  DEFAULT_GRID_GAP_MM,
  buildPrintBedGridMesh,
  generateBinarySTL,
  generateGridBinarySTL,
  generateAsciiSTL,
  generateVertexPieceOBJ
} from './geometry.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const DODEC_EDGE_MM = 140; // Base dodecahedron edge length (scales up automatically if L > 70 mm)

// Application state
const state = {
  mode: 'single', // 'single' | 'dodec' | 'bed'
  presetId: 'goldenCube',
  kappa: 1.0,
  legL: 50,
  fillPct: 100, // 0 = nothing (empty), 100 = original solid shape
  lastHollowFillPct: 28,
  trimPct: 0, // 0 = full 3-corner piece, 100 = 3 upward parallelograms fully cut out from blue dots
  explodePct: 0,
  showFaces: true,
  showPentagrams: true,
  showAngles: true,
  autoOrbit: false,
  activeCameraPreset: 'iso'
};

// Cache canonical dodecahedron and dynamically scale if user enters L > 70 mm
const baseDodecahedron = buildRegularDodecahedron(DODEC_EDGE_MM);
function getActiveDodecahedron() {
  const neededEdge = Math.max(DODEC_EDGE_MM, state.legL * 2);
  if (neededEdge === DODEC_EDGE_MM) return baseDodecahedron;
  return buildRegularDodecahedron(neededEdge);
}

// DOM References
const canvasContainer = document.getElementById('canvas-container');
const modeSingleBtn = document.getElementById('mode-single-btn');
const modeDodecBtn = document.getElementById('mode-dodec-btn');
const modeBedBtn = document.getElementById('mode-bed-btn');
const legendCavityItem = document.getElementById('legend-cavity-item');
const legendBevelItem = document.getElementById('legend-bevel-item');
const hudHollowBtn = document.getElementById('hud-hollow-btn');
const hudExportStlBtn = document.getElementById('hud-export-stl-btn');
const hudExportGridStlBtn = document.getElementById('hud-export-grid-stl-btn');
const camIsoBtn = document.getElementById('cam-iso-btn');
const camCavityBtn = document.getElementById('cam-cavity-btn');
const camTopBtn = document.getElementById('cam-top-btn');
const camSideBtn = document.getElementById('cam-side-btn');
const toggleFacesBtn = document.getElementById('toggle-faces-btn');
const togglePentagramsBtn = document.getElementById('toggle-pentagrams-btn');
const toggleAnglesBtn = document.getElementById('toggle-angles-btn');
const toggleSpinBtn = document.getElementById('toggle-spin-btn');

const presetGrid = document.getElementById('preset-grid');
const presetDescription = document.getElementById('preset-description');
const faceCountBadge = document.getElementById('face-count-badge');

const toggleHollowBtn = document.getElementById('toggle-hollow-btn');
const fillSlider = document.getElementById('fill-slider');
const fillOutput = document.getElementById('fill-output');
const fillDetailLine = document.getElementById('fill-detail-line');

const trimSlider = document.getElementById('trim-slider');
const trimOutput = document.getElementById('trim-output');
const trimDetailLine = document.getElementById('trim-detail-line');

const kappaSlider = document.getElementById('kappa-slider');
const kappaOutput = document.getElementById('kappa-output');
const legSlider = document.getElementById('leg-slider');
const legNumberInput = document.getElementById('leg-number-input');
const explodeSlider = document.getElementById('explode-slider');
const explodeOutput = document.getElementById('explode-output');

const printBedDims = document.getElementById('print-bed-dims');
const printGridDims = document.getElementById('print-grid-dims');
const exportStlBtn = document.getElementById('export-stl-btn');
const exportGridStlBtn = document.getElementById('export-grid-stl-btn');
const exportObjBtn = document.getElementById('export-obj-btn');
const exportAsciiStlBtn = document.getElementById('export-ascii-stl-btn');
const exportStatusMsg = document.getElementById('export-status-msg');

const mHeight = document.getElementById('m-height');
const mHeightRatio = document.getElementById('m-height-ratio');
const mWidth = document.getElementById('m-width');
const mEquator = document.getElementById('m-equator');
const mEquatorRatio = document.getElementById('m-equator-ratio');
const mInnerRidge = document.getElementById('m-inner-ridge');
const mInnerRatio = document.getElementById('m-inner-ratio');
const angleTableBody = document.getElementById('angle-table-body');
const netSvg = document.getElementById('net-svg');
const exportSvgBtn = document.getElementById('export-svg-btn');

// Three.js Core Setup
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  42,
  Math.max(1, canvasContainer.clientWidth) /
    Math.max(1, canvasContainer.clientHeight),
  1,
  4000
);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
canvasContainer.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.autoRotate = false;
controls.autoRotateSpeed = 1.4;
controls.minDistance = 40;
controls.maxDistance = 1400;

// Studio Lighting Rig
const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 1.15);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.1);
keyLight.position.set(220, 340, 260);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.35);
rimLight.position.set(-280, 140, -220);
scene.add(rimLight);

const bottomFill = new THREE.DirectionalLight(0xc4b5fd, 1.25);
bottomFill.position.set(70, -300, 140);
scene.add(bottomFill);

// Subtle Studio Floor Reference Grid (visible when viewing from above in single-vertex mode)
const studioGrid = new THREE.GridHelper(320, 16, 0x334155, 0x1e293b);
studioGrid.position.y = -18;
scene.add(studioGrid);

// Reusable Materials
const outerContactMat = new THREE.MeshStandardMaterial({
  color: 0xf59e0b,
  roughness: 0.28,
  metalness: 0.18,
  side: THREE.DoubleSide,
  polygonOffset: true,
  polygonOffsetFactor: 1,
  polygonOffsetUnits: 1
});

const innerSymmetryMat = new THREE.MeshStandardMaterial({
  color: 0x0ea5e9,
  roughness: 0.3,
  metalness: 0.22,
  side: THREE.DoubleSide,
  polygonOffset: true,
  polygonOffsetFactor: 1,
  polygonOffsetUnits: 1
});

const cavityWallMat = new THREE.MeshStandardMaterial({
  color: 0x7c3aed,
  roughness: 0.34,
  metalness: 0.2,
  side: THREE.DoubleSide,
  polygonOffset: true,
  polygonOffsetFactor: 1,
  polygonOffsetUnits: 1
});

const ghostPentagonMat = new THREE.MeshPhysicalMaterial({
  color: 0x6366f1,
  roughness: 0.2,
  metalness: 0.05,
  transparent: true,
  opacity: 0.16,
  side: THREE.DoubleSide,
  depthWrite: false
});

const objectEdgeMat = new THREE.LineBasicMaterial({
  color: 0xfef3c7
});

const innerEdgeMat = new THREE.LineBasicMaterial({
  color: 0xa5f3fc
});

const cavityEdgeMat = new THREE.LineBasicMaterial({
  color: 0xddd6fe
});

const pentagonBorderMat = new THREE.LineBasicMaterial({
  color: 0x94a3b8,
  transparent: true,
  opacity: 0.65
});

const pentagramStarMat = new THREE.LineBasicMaterial({
  color: 0xc084fc,
  transparent: true,
  opacity: 0.78
});

const axisDashedMat = new THREE.LineDashedMaterial({
  color: 0x38bdf8,
  dashSize: 5,
  gapSize: 3.5,
  transparent: true,
  opacity: 0.85
});

const seatGuideMat = new THREE.LineDashedMaterial({
  color: 0xfbbf24,
  dashSize: 3.5,
  gapSize: 3,
  transparent: true,
  opacity: 0.75
});

// Root dynamic scene group
const dynamicRoot = new THREE.Group();
scene.add(dynamicRoot);

function toThreeVec(v) {
  return new THREE.Vector3(v.x, v.y, v.z);
}

/**
 * Disposes geometries and textures inside a Three.js group before rebuilding.
 */
function clearGroup(group) {
  while (group.children.length > 0) {
    const child = group.children[0];
    group.remove(child);
    if (child.children && child.children.length > 0) {
      clearGroup(child);
    }
    if (child.geometry) {
      child.geometry.dispose();
    }
    if (child.isSprite && child.material) {
      if (child.material.map) child.material.map.dispose();
      child.material.dispose();
    }
  }
}

/**
 * Creates a crisp Retina CanvasTexture 3D label sprite.
 */
function createLabelSprite(text, accentHex = '#fbbf24', scaleSize = 22) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const font = '600 24px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.font = font;
  const metrics = ctx.measureText(text);
  const padX = 20;
  const width = Math.ceil(metrics.width + padX * 2);
  const height = 46;
  canvas.width = width;
  canvas.height = height;

  // Pill background
  ctx.fillStyle = 'rgba(9, 13, 22, 0.88)';
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 2.5;
  const r = 12;
  ctx.beginPath();
  ctx.moveTo(r, 2);
  ctx.lineTo(width - r, 2);
  ctx.quadraticCurveTo(width - 2, 2, width - 2, r);
  ctx.lineTo(width - 2, height - r);
  ctx.quadraticCurveTo(width - 2, height - 2, width - r, height - 2);
  ctx.lineTo(r, height - 2);
  ctx.quadraticCurveTo(2, height - 2, 2, height - r);
  ctx.lineTo(2, r);
  ctx.quadraticCurveTo(2, 2, r, 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.font = font;
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const spriteMat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false
  });
  const sprite = new THREE.Sprite(spriteMat);
  const aspect = width / height;
  sprite.scale.set(scaleSize * aspect * 0.42, scaleSize * 0.42, 1);
  sprite.renderOrder = 10;
  return sprite;
}

const arcMatCache = new Map();
function getArcMaterial(colorHex) {
  let mat = arcMatCache.get(colorHex);
  if (!mat) {
    mat = new THREE.LineBasicMaterial({ color: colorHex });
    arcMatCache.set(colorHex, mat);
  }
  return mat;
}

const peakDotMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
const legDotMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
const innerDotMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
const ghostBlueDotMat = new THREE.MeshBasicMaterial({
  color: 0x38bdf8,
  transparent: true,
  opacity: 0.48
});
const cavityDotMat = new THREE.MeshBasicMaterial({ color: 0xc4b5fd });
const bevelDotMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });

const bevelCutMat = new THREE.MeshStandardMaterial({
  color: 0x10b981,
  roughness: 0.28,
  metalness: 0.2,
  side: THREE.DoubleSide,
  polygonOffset: true,
  polygonOffsetFactor: 1,
  polygonOffsetUnits: 1
});

const bevelEdgeMat = new THREE.LineBasicMaterial({
  color: 0x6ee7b7
});

const cutoutGuideDashedMat = new THREE.LineDashedMaterial({
  color: 0x38bdf8,
  dashSize: 3.5,
  gapSize: 2.5,
  transparent: true,
  opacity: 0.72
});

function pushPolygonFanPositions(targetArr, verts) {
  if (!verts || verts.length < 3) return;
  const a = verts[0];
  for (let i = 1; i < verts.length - 1; i++) {
    const b = verts[i];
    const c = verts[i + 1];
    targetArr.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  }
}

/**
 * Builds a 3D circular arc between two directions uA and uB centered at `origin`.
 */
function create3DAngleArc(origin, dirA, dirB, radius, colorHex, segments = 28) {
  const a = norm3(dirA);
  const b = norm3(dirB);
  const cosTheta = Math.max(-1, Math.min(1, dot3(a, b)));
  const theta = Math.acos(cosTheta);
  const axis = norm3(cross3(a, b));
  const perp = norm3(cross3(axis, a));

  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const t = (theta * i) / segments;
    const dir = add3(scale3(a, Math.cos(t)), scale3(perp, Math.sin(t)));
    pts.push(toThreeVec(add3(origin, scale3(dir, radius))));
  }

  const geom = new THREE.BufferGeometry().setFromPoints(pts);
  const line = new THREE.Line(geom, getArcMaterial(colorHex));

  const midT = theta / 2;
  const midDir = add3(scale3(a, Math.cos(midT)), scale3(perp, Math.sin(midT)));
  const midPos = add3(origin, scale3(midDir, radius * 1.24));

  return { line, midPos };
}

/**
 * Creates a Three.js Group containing one Corner Warped-Cube Object P(L, kappa, fillPct, trimPct).
 */
function buildCornerMeshGroup(poly, showVertexDots = true) {
  const group = new THREE.Group();
  if (poly.isEmpty) {
    // At 100% 3-corner cutout (with non-zero fill), show the limiting T-shape skeleton
    // connecting the white center dot V0 out to the 3 yellow leg dots E[0..2].
    if (poly.isFullyCutOut && poly.fillPct > 0) {
      const skelPts = [];
      for (let k = 0; k < 3; k++) {
        skelPts.push(toThreeVec(poly.V0), toThreeVec(poly.E[k]));
      }
      const skelGeom = new THREE.BufferGeometry().setFromPoints(skelPts);
      group.add(new THREE.LineSegments(skelGeom, objectEdgeMat));

      if (showVertexDots) {
        const dotRadius = Math.max(1.0, poly.L * 0.025);
        const sphereGeom = new THREE.SphereGeometry(dotRadius, 14, 14);
        const peakDot = new THREE.Mesh(sphereGeom, peakDotMat);
        peakDot.position.copy(toThreeVec(poly.V0));
        group.add(peakDot);
        for (let k = 0; k < 3; k++) {
          const legDot = new THREE.Mesh(sphereGeom, legDotMat);
          legDot.position.copy(toThreeVec(poly.E[k]));
          group.add(legDot);
        }
      }
    }
    return group;
  }

  // 1. Outer Dodecahedron Contact Faces
  const outerPositions = [];
  for (const q of poly.outerQuads) {
    pushPolygonFanPositions(outerPositions, q.vertices);
  }
  if (outerPositions.length > 0) {
    const outerGeom = new THREE.BufferGeometry();
    outerGeom.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(outerPositions, 3)
    );
    outerGeom.computeVertexNormals();
    group.add(new THREE.Mesh(outerGeom, outerContactMat));
  }

  // 2. Inner Faces (Solid) OR Back Collar Rim + Recessed Hollow Cavity Walls
  if (poly.isHollow) {
    const rimPositions = [];
    for (const q of poly.rimQuads) {
      pushPolygonFanPositions(rimPositions, q.vertices);
    }
    if (rimPositions.length > 0) {
      const rimGeom = new THREE.BufferGeometry();
      rimGeom.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(rimPositions, 3)
      );
      rimGeom.computeVertexNormals();
      group.add(new THREE.Mesh(rimGeom, innerSymmetryMat));
    }

    const cavityPositions = [];
    for (const q of poly.cavityQuads) {
      pushPolygonFanPositions(cavityPositions, q.vertices);
    }
    if (cavityPositions.length > 0) {
      const cavityGeom = new THREE.BufferGeometry();
      cavityGeom.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(cavityPositions, 3)
      );
      cavityGeom.computeVertexNormals();
      group.add(new THREE.Mesh(cavityGeom, cavityWallMat));
    }
  } else {
    const innerPositions = [];
    for (const q of poly.innerQuads) {
      pushPolygonFanPositions(innerPositions, q.vertices);
    }
    if (innerPositions.length > 0) {
      const innerGeom = new THREE.BufferGeometry();
      innerGeom.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(innerPositions, 3)
      );
      innerGeom.computeVertexNormals();
      group.add(new THREE.Mesh(innerGeom, innerSymmetryMat));
    }
  }

  // 3. Planar 3-Corner T-Trim Bevel Cut Faces (when trimPct > 0)
  if (poly.bevelQuads && poly.bevelQuads.length > 0) {
    const bevelPositions = [];
    for (const q of poly.bevelQuads) {
      pushPolygonFanPositions(bevelPositions, q.vertices);
    }
    if (bevelPositions.length > 0) {
      const bevelGeom = new THREE.BufferGeometry();
      bevelGeom.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(bevelPositions, 3)
      );
      bevelGeom.computeVertexNormals();
      group.add(new THREE.Mesh(bevelGeom, bevelCutMat));
    }
  }

  // 4. Crisp Wireframe Boundary Edges classified by role
  const contactEdgePts = [];
  const innerEdgePts = [];
  const cavityEdgePts = [];
  const bevelEdgePts = [];

  for (const seg of poly.edgeSegments) {
    if (seg.role === 'bevel') {
      bevelEdgePts.push(toThreeVec(seg.a), toThreeVec(seg.b));
    } else if (seg.role === 'leg' || seg.role === 'equator') {
      contactEdgePts.push(toThreeVec(seg.a), toThreeVec(seg.b));
    } else if (seg.role === 'cavity') {
      cavityEdgePts.push(toThreeVec(seg.a), toThreeVec(seg.b));
    } else {
      innerEdgePts.push(toThreeVec(seg.a), toThreeVec(seg.b));
    }
  }

  if (contactEdgePts.length > 0) {
    const contactLinesGeom = new THREE.BufferGeometry().setFromPoints(
      contactEdgePts
    );
    group.add(new THREE.LineSegments(contactLinesGeom, objectEdgeMat));
  }

  if (innerEdgePts.length > 0) {
    const innerLinesGeom = new THREE.BufferGeometry().setFromPoints(
      innerEdgePts
    );
    group.add(new THREE.LineSegments(innerLinesGeom, innerEdgeMat));
  }

  if (cavityEdgePts.length > 0) {
    const cavityLinesGeom = new THREE.BufferGeometry().setFromPoints(
      cavityEdgePts
    );
    group.add(new THREE.LineSegments(cavityLinesGeom, cavityEdgeMat));
  }

  if (bevelEdgePts.length > 0) {
    const bevelLinesGeom = new THREE.BufferGeometry().setFromPoints(
      bevelEdgePts
    );
    group.add(new THREE.LineSegments(bevelLinesGeom, bevelEdgeMat));
  }

  // Optional vertex spheres in closeup mode (uses surviving manifold vertices)
  if (showVertexDots && poly.manifoldVertices) {
    const dotRadius = Math.max(1.0, poly.L * 0.025);
    const sphereGeom = new THREE.SphereGeometry(dotRadius, 14, 14);
    for (let i = 0; i < poly.manifoldVertices.length; i++) {
      const v = poly.manifoldVertices[i];
      const role = poly.manifoldVertexRoles?.[i] ?? 'inner';
      const mat =
        role === 'peak'
          ? peakDotMat
          : role === 'leg'
          ? legDotMat
          : role === 'cavity'
          ? cavityDotMat
          : role === 'bevel'
          ? bevelDotMat
          : innerDotMat;
      const m = new THREE.Mesh(sphereGeom, mat);
      m.position.copy(toThreeVec(v));
      group.add(m);
    }
  }

  return group;
}

/**
 * Helper to create a translucent pentagon mesh + outline + optional pentagram star.
 */
function buildPentagonSurfaceGroup(pentagonPts, pentagramPts) {
  const grp = new THREE.Group();

  if (state.showFaces) {
    const triPts = [];
    const p0 = pentagonPts[0];
    for (let i = 1; i < 4; i++) {
      const p1 = pentagonPts[i];
      const p2 = pentagonPts[i + 1];
      triPts.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
    }
    const meshGeom = new THREE.BufferGeometry();
    meshGeom.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(triPts, 3)
    );
    meshGeom.computeVertexNormals();
    grp.add(new THREE.Mesh(meshGeom, ghostPentagonMat));

    const loopPts = [...pentagonPts, pentagonPts[0]].map(toThreeVec);
    const borderGeom = new THREE.BufferGeometry().setFromPoints(loopPts);
    grp.add(new THREE.Line(borderGeom, pentagonBorderMat));
  }

  if (state.showPentagrams) {
    const starVecs = pentagramPts.map(toThreeVec);
    const starGeom = new THREE.BufferGeometry().setFromPoints(starVecs);
    grp.add(new THREE.Line(starGeom, pentagramStarMat));
  }

  return grp;
}

/**
 * Rebuilds the entire 3D scene according to current state.
 */
function rebuildScene3D() {
  clearGroup(dynamicRoot);

  if (state.mode === 'single') {
    const baseFrame = createSoloCornerFrame(state.legL, state.kappa, true);
    const explodeOffsetDist = (state.explodePct / 100) * state.legL * 0.85;

    // Lift translucent dodecahedron corner cap along -uHat when exploded
    const capLift = scale3(baseFrame.uHat, -explodeOffsetDist);
    const pentFrame = {
      origin: add3(baseFrame.origin, capLift),
      uHat: baseFrame.uHat,
      edges: baseFrame.edges
    };

    const triPentagons = buildTrihedralPentagons(
      pentFrame,
      Math.max(115, state.legL * 1.85)
    );
    for (const pent of triPentagons) {
      dynamicRoot.add(
        buildPentagonSurfaceGroup(pent.points, pent.pentagramPoints)
      );
    }

    // Build solid or hollowed (and optionally 3-corner T-trimmed) corner shell sitting at y >= 0
    const poly = buildHollowedCornerShellInFrame(
      baseFrame,
      state.legL,
      state.kappa,
      state.fillPct,
      state.trimPct
    );
    dynamicRoot.add(buildCornerMeshGroup(poly, true));

    // Dashed seating guide lines when exploded and non-empty fill
    if (explodeOffsetDist > 0.5 && state.fillPct > 0) {
      const guidePts = [
        toThreeVec(poly.V0),
        toThreeVec(pentFrame.origin),
        toThreeVec(poly.E[0]),
        toThreeVec(add3(poly.E[0], capLift)),
        toThreeVec(poly.E[1]),
        toThreeVec(add3(poly.E[1], capLift)),
        toThreeVec(poly.E[2]),
        toThreeVec(add3(poly.E[2], capLift))
      ];
      const guideGeom = new THREE.BufferGeometry().setFromPoints(guidePts);
      const guideLines = new THREE.LineSegments(guideGeom, seatGuideMat);
      guideLines.computeLineDistances();
      dynamicRoot.add(guideLines);
    }

    // 3D Angle Arcs, Symmetry Axis, and Labels
    if (state.showAngles) {
      const annGroup = new THREE.Group();

      // 1. Central 3-Fold Symmetry Axis line
      const axisTop = add3(pentFrame.origin, scale3(baseFrame.uHat, -32));
      const axisBot = vec3(0, -18, 0);
      const axisGeom = new THREE.BufferGeometry().setFromPoints([
        toThreeVec(axisBot),
        toThreeVec(axisTop)
      ]);
      const axisLine = new THREE.Line(axisGeom, axisDashedMat);
      axisLine.computeLineDistances();
      annGroup.add(axisLine);

      const axisLabel = createLabelSprite('3-Fold Axis', '#38bdf8', 20);
      axisLabel.position.copy(toThreeVec(add3(axisTop, vec3(0, 8, 0))));
      annGroup.add(axisLabel);

      // 2. 108.00 deg Face Corner Angle Arc (between e0 and e1 near V0)
      const r108 = Math.max(14, state.legL * 0.42);
      const arc108 = create3DAngleArc(
        poly.V0,
        poly.unitEdges[0],
        poly.unitEdges[1],
        r108,
        0xf59e0b
      );
      annGroup.add(arc108.line);
      const lbl108 = createLabelSprite('108.00° Face', '#f59e0b', 20);
      lbl108.position.copy(toThreeVec(arc108.midPos));
      annGroup.add(lbl108);

      // 3. 69.09 deg Axis-to-Edge Arc (between uHat and e0)
      const r69 = Math.max(16, state.legL * 0.52);
      const arc69 = create3DAngleArc(
        poly.V0,
        poly.uHat,
        poly.unitEdges[0],
        r69,
        0x38bdf8
      );
      annGroup.add(arc69.line);
      const lbl69 = createLabelSprite('69.09° Axis', '#38bdf8', 20);
      lbl69.position.copy(toThreeVec(arc69.midPos));
      annGroup.add(lbl69);

      // 4. 116.57 deg Dihedral Angle Arc perpendicular to seam e0 at midpoint 0.62*L
      const seamPt = add3(poly.V0, scale3(poly.unitEdges[0], state.legL * 0.62));
      const tFace01 = norm3(
        sub3(
          poly.unitEdges[1],
          scale3(poly.unitEdges[0], dot3(poly.unitEdges[1], poly.unitEdges[0]))
        )
      );
      const tFace20 = norm3(
        sub3(
          poly.unitEdges[2],
          scale3(poly.unitEdges[0], dot3(poly.unitEdges[2], poly.unitEdges[0]))
        )
      );
      const arc116 = create3DAngleArc(
        seamPt,
        tFace01,
        tFace20,
        Math.max(12, state.legL * 0.34),
        0x10b981
      );
      annGroup.add(arc116.line);
      const lbl116 = createLabelSprite('116.57° Dihedral', '#10b981', 20);
      lbl116.position.copy(toThreeVec(arc116.midPos));
      annGroup.add(lbl116);

      // 5. Leg length L badge along e2
      const legMid = add3(
        poly.V0,
        scale3(poly.unitEdges[2], state.legL * 0.5)
      );
      const lblL = createLabelSprite(
        `L = ${state.legL.toFixed(1)} mm`,
        '#fde68a',
        19
      );
      lblL.position.copy(toThreeVec(add3(legMid, vec3(-8, 6, -8))));
      annGroup.add(lblL);

      // 6. Upward-Parallelogram Cutout guides from the 3 blue dots F[0..2] + T-Arm badge
      if (poly.isTrimmed && state.fillPct > 0) {
        const cutoutSegPts = [];
        const ghostRadius = Math.max(0.95, poly.L * 0.022);
        const ghostDotGeom = new THREE.SphereGeometry(ghostRadius, 12, 12);

        for (let k = 0; k < 3; k++) {
          const [Mk, Ak, Fk, Bk] = poly.trimPlane.cutoutParallelograms[k];
          cutoutSegPts.push(
            toThreeVec(Ak),
            toThreeVec(Fk),
            toThreeVec(Fk),
            toThreeVec(Bk)
          );
          if (poly.isFullyCutOut) {
            cutoutSegPts.push(
              toThreeVec(Mk),
              toThreeVec(Ak),
              toThreeVec(Mk),
              toThreeVec(Bk)
            );
          }
          const ghostDot = new THREE.Mesh(ghostDotGeom, ghostBlueDotMat);
          ghostDot.position.copy(toThreeVec(Fk));
          annGroup.add(ghostDot);
        }

        const cutoutGeom = new THREE.BufferGeometry().setFromPoints(
          cutoutSegPts
        );
        const cutoutLines = new THREE.LineSegments(
          cutoutGeom,
          cutoutGuideDashedMat
        );
        cutoutLines.computeLineDistances();
        annGroup.add(cutoutLines);

        const [M0, , F0] = poly.trimPlane.cutoutParallelograms[0];
        const notchMid = scale3(add3(M0, F0), 0.5);
        const lblTrim = createLabelSprite(
          poly.isFullyCutOut
            ? '100% Upward Cutout (T-Skeleton)'
            : `T-Cutout ${Math.round(poly.trimPct)}% · Arm ${poly.trimPlane.topDownArmWidthMm.toFixed(
                1
              )} mm`,
          '#10b981',
          19
        );
        lblTrim.position.copy(toThreeVec(add3(notchMid, vec3(0, 10, 0))));
        annGroup.add(lblTrim);
      }

      // 7. Wall Thickness badge inside cavity when hollowed
      if (poly.isHollow && !poly.isEmpty) {
        const lblWall = createLabelSprite(
          `Wall = ${poly.wallThicknessMm.toFixed(1)} mm (${Math.round(
            poly.fillPct
          )}%)`,
          '#a78bfa',
          19
        );
        lblWall.position.copy(toThreeVec(add3(poly.V0_in, vec3(0, -10, 0))));
        annGroup.add(lblWall);
      }

      dynamicRoot.add(annGroup);
    }
  } else if (state.mode === 'dodec') {
    // Full Dodecahedron Mode: 12 pentagonal faces + 20 snug vertex objects
    const dodec = getActiveDodecahedron();

    for (const face of dodec.faces) {
      dynamicRoot.add(
        buildPentagonSurfaceGroup(face.pentagonPoints, face.pentagramPoints)
      );
    }

    const radialExplode = (state.explodePct / 100) * (dodec.edgeLength * 0.4);

    if (state.fillPct > 0) {
      for (const vf of dodec.vertexFrames) {
        const shiftedFrame = {
          origin: add3(vf.origin, scale3(vf.uHat, -radialExplode)),
          uHat: vf.uHat,
          edges: vf.edges
        };
        const piece = buildHollowedCornerShellInFrame(
          shiftedFrame,
          state.legL,
          state.kappa,
          state.fillPct,
          state.trimPct
        );
        dynamicRoot.add(buildCornerMeshGroup(piece, false));
      }
    }

    if (state.showAngles) {
      const v0 = dodec.vertexFrames[0].origin;
      const outerRay = scale3(v0, 1.35);
      const axisGeom = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        toThreeVec(outerRay)
      ]);
      const axisLine = new THREE.Line(axisGeom, axisDashedMat);
      axisLine.computeLineDistances();
      dynamicRoot.add(axisLine);

      const badge = createLabelSprite(
        state.trimPct > 0
          ? `20 T-Shape Vertex Hubs (${Math.round(state.trimPct)}% Upward Cutout)`
          : '20 Identical Trihedral Vertices',
        state.trimPct > 0 ? '#10b981' : '#fbbf24',
        28
      );
      badge.position.set(0, dodec.circumradius + 42, 0);
      dynamicRoot.add(badge);
    }
  } else {
    // 4×4 Print Bed Mode (16 non-overlapping pieces flat on Contact Face A at Z=0, hollow & bevel sides up)
    const gridMesh = buildPrintBedGridMesh(
      state.legL,
      state.kappa,
      state.fillPct,
      4,
      4,
      DEFAULT_GRID_GAP_MM,
      state.trimPct
    );
    const bedToThree = (v) => new THREE.Vector3(v.x, v.z, -v.y);

    // Draw printer build-plate boundary rectangle on Y = 0 (representing CAD Z = 0)
    const platePad = 14;
    const halfW = Math.max(70, gridMesh.bounds.sizeX / 2 + platePad);
    const halfD = Math.max(70, gridMesh.bounds.sizeY / 2 + platePad);
    const plateBorderPts = [
      new THREE.Vector3(-halfW, 0, -halfD),
      new THREE.Vector3(halfW, 0, -halfD),
      new THREE.Vector3(halfW, 0, halfD),
      new THREE.Vector3(-halfW, 0, halfD),
      new THREE.Vector3(-halfW, 0, -halfD)
    ];
    const plateBorderGeom = new THREE.BufferGeometry().setFromPoints(
      plateBorderPts
    );
    dynamicRoot.add(new THREE.Line(plateBorderGeom, innerEdgeMat));

    if (!gridMesh.isEmpty) {
      const outerTris = [];
      const rimTris = [];
      const cavityTris = [];
      const bevelTris = [];
      const bevelEdgeTriCount = new Map();

      for (let t = 0; t < gridMesh.triangles.length; t++) {
        const [ia, ib, ic] = gridMesh.triangles[t];
        const a = bedToThree(gridMesh.vertices[ia]);
        const b = bedToThree(gridMesh.vertices[ib]);
        const c = bedToThree(gridMesh.vertices[ic]);
        const role = gridMesh.triangleRoles[t];
        if (role === 'bevel') {
          for (const [u, v] of [
            [ia, ib],
            [ib, ic],
            [ic, ia]
          ]) {
            const key = u < v ? `${u}:${v}` : `${v}:${u}`;
            bevelEdgeTriCount.set(key, (bevelEdgeTriCount.get(key) ?? 0) + 1);
          }
        }
        const bucket =
          role === 'outer'
            ? outerTris
            : role === 'cavity'
            ? cavityTris
            : role === 'bevel'
            ? bevelTris
            : rimTris;
        bucket.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
      }

      if (outerTris.length > 0) {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(outerTris, 3));
        g.computeVertexNormals();
        dynamicRoot.add(new THREE.Mesh(g, outerContactMat));
      }
      if (rimTris.length > 0) {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(rimTris, 3));
        g.computeVertexNormals();
        dynamicRoot.add(new THREE.Mesh(g, innerSymmetryMat));
      }
      if (cavityTris.length > 0) {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(cavityTris, 3));
        g.computeVertexNormals();
        dynamicRoot.add(new THREE.Mesh(g, cavityWallMat));
      }
      if (bevelTris.length > 0) {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(bevelTris, 3));
        g.computeVertexNormals();
        dynamicRoot.add(new THREE.Mesh(g, bevelCutMat));
      }

      // Crisp polygon boundary wireframe across all 16 pieces
      const edgePts = [];
      const bevelWirePts = [];
      const seenUndirected = new Set();
      for (const face of gridMesh.faces) {
        for (let i = 0; i < face.length; i++) {
          const u = face[i];
          const v = face[(i + 1) % face.length];
          const key = u < v ? `${u}:${v}` : `${v}:${u}`;
          if (!seenUndirected.has(key)) {
            seenUndirected.add(key);
            const bCnt = bevelEdgeTriCount.get(key) ?? 0;
            if (bCnt >= 1) {
              bevelWirePts.push(
                bedToThree(gridMesh.vertices[u]),
                bedToThree(gridMesh.vertices[v])
              );
            } else {
              edgePts.push(
                bedToThree(gridMesh.vertices[u]),
                bedToThree(gridMesh.vertices[v])
              );
            }
          }
        }
      }
      if (edgePts.length > 0) {
        const edgeGeom = new THREE.BufferGeometry().setFromPoints(edgePts);
        dynamicRoot.add(new THREE.LineSegments(edgeGeom, objectEdgeMat));
      }
      if (bevelWirePts.length > 0) {
        const bevelGeom = new THREE.BufferGeometry().setFromPoints(bevelWirePts);
        dynamicRoot.add(new THREE.LineSegments(bevelGeom, bevelEdgeMat));
      }
    }

    if (state.showAngles) {
      const packLabel = gridMesh.packingMode.startsWith('honeycomb')
        ? 'Honeycomb Staggered'
        : gridMesh.packingMode.includes('interlock')
        ? '180° Interlocked'
        : '4×4 Grid';
      const trimTag =
        state.trimPct > 0 ? ` · ${Math.round(state.trimPct)}% T-Cutout` : '';
      const orientText =
        state.fillPct < 100 && state.fillPct > 0
          ? `4×4 ${packLabel} (16× · ${DEFAULT_GRID_GAP_MM} mm gap${trimTag} · Contact Face on Z=0 · Hollow Up)`
          : `4×4 ${packLabel} (16× · ${DEFAULT_GRID_GAP_MM} mm gap${trimTag} · Contact Face Flat on Z=0)`;
      const badge = createLabelSprite(orientText, '#22d3ee', 24);
      badge.position.set(0, Math.max(24, gridMesh.bounds.sizeZ + 26), -halfD * 0.78);
      dynamicRoot.add(badge);
    }
  }
}

/**
 * Smoothly positions camera for the 4 diagram views across Single, Dodecahedron, and 4x4 Print Bed modes.
 */
function applyCameraPreset(presetName) {
  state.activeCameraPreset = presetName;
  for (const [btn, id] of [
    [camIsoBtn, 'iso'],
    [camCavityBtn, 'cavity'],
    [camTopBtn, 'top'],
    [camSideBtn, 'side']
  ]) {
    btn.classList.toggle('is-active', id === presetName);
  }

  if (state.mode === 'single') {
    const metrics = computeCornerMetrics(
      state.legL,
      state.kappa,
      state.fillPct,
      state.trimPct
    );
    const midY = metrics.heightH * 0.5;
    const dist = Math.max(165, state.legL * 3.7 + metrics.heightH * 0.8);

    controls.target.set(0, midY, 0);
    if (presetName === 'iso') {
      camera.position.set(dist * 0.72, midY + dist * 0.48, dist * 0.78);
    } else if (presetName === 'cavity') {
      // Under-isometric angle looking directly up into the hollowed-out trihedral interior
      controls.target.set(0, metrics.heightH * 0.42, 0);
      camera.position.set(dist * 0.66, -dist * 0.46, dist * 0.72);
    } else if (presetName === 'top') {
      // Diagram A: Straight down the 3-fold symmetry axis showing the 120 deg symmetric "Y" / "T"
      camera.position.set(0.01, midY + dist * 1.15, 0.01);
    } else if (presetName === 'side') {
      // Diagram B: Cross-section perpendicular to symmetry plane of Edge 0 (which lies in XY plane, z=0)
      camera.position.set(0, midY, dist * 1.12);
    }
  } else if (state.mode === 'dodec') {
    const dodec = getActiveDodecahedron();
    const R = dodec.circumradius;
    controls.target.set(0, 0, 0);
    if (presetName === 'iso') {
      camera.position.set(R * 1.85, R * 1.35, R * 2.05);
    } else if (presetName === 'cavity') {
      camera.position.set(R * 1.75, -R * 1.35, R * 1.9);
    } else if (presetName === 'top') {
      // Look straight down vertex #0's 3-fold symmetry axis
      const v0Dir = norm3(dodec.vertices[0]);
      camera.position.copy(toThreeVec(scale3(v0Dir, R * 3.1)));
    } else if (presetName === 'side') {
      camera.position.set(0, 0, R * 3.1);
    }
  } else {
    // 4×4 Print Bed Mode
    const gridMesh = buildPrintBedGridMesh(
      state.legL,
      state.kappa,
      Math.max(1, state.fillPct),
      4,
      4,
      DEFAULT_GRID_GAP_MM,
      Math.min(99, state.trimPct)
    );
    const span = Math.max(150, gridMesh.bounds.sizeX, gridMesh.bounds.sizeY);
    const midH = gridMesh.bounds.sizeZ * 0.35;
    controls.target.set(0, midH, 0);
    if (presetName === 'iso') {
      camera.position.set(span * 0.82, span * 0.72, span * 0.92);
    } else if (presetName === 'cavity') {
      // Closer overhead angle looking right into the upward-facing hollowed cavities on the bed
      camera.position.set(span * 0.48, span * 0.85, span * 0.56);
    } else if (presetName === 'top') {
      // Top-down view verifying even non-overlapping 4x4 spacing and gaps
      camera.position.set(0.01, span * 1.45, 0.01);
    } else if (presetName === 'side') {
      // Bed-level profile verifying flat Z=0 contact face seating
      camera.position.set(0, Math.max(12, midH), span * 1.22);
    }
  }
  controls.update();
}

/**
 * Safely populates the Angle & Properties table without innerHTML.
 */
function updateMetricsPanel(m) {
  if (m.fillPct <= 0) {
    faceCountBadge.textContent = 'Empty (0% Fill)';
  } else if (m.isFullyCutOut) {
    faceCountBadge.textContent = '1D T-Skeleton (100% Cut)';
  } else if (m.isTrimmed) {
    const prefix = m.fillPct < 100 ? 'Hollow T · ' : 'T-Shape · ';
    faceCountBadge.textContent = `${prefix}${m.faceCount} Faces · ${m.vertexCount} Verts`;
  } else if (m.fillPct < 100) {
    faceCountBadge.textContent = m.isPyramidLimit
      ? 'Hollow Shell · 8 Verts'
      : 'Hollow Shell · 14 Verts';
  } else {
    faceCountBadge.textContent = m.isPyramidLimit
      ? '4 Faces · 4 Verts'
      : '6 Faces · 8 Verts';
  }

  mHeight.textContent = `${m.heightH.toFixed(2)} mm`;
  mHeightRatio.textContent = `${(m.heightH / m.L).toFixed(4)} × L`;

  mWidth.textContent = `${m.baseSpanW.toFixed(2)} mm`;

  mEquator.textContent = `${m.equatorEdgeLen.toFixed(2)} mm`;
  mEquatorRatio.textContent = `${(m.equatorEdgeLen / m.L).toFixed(4)} × L`;

  mInnerRidge.textContent = `${m.innerRidgeLen.toFixed(2)} mm`;
  mInnerRatio.textContent = `${(m.innerRidgeLen / m.L).toFixed(4)} × L`;

  const wallText =
    m.fillPct >= 100
      ? '100% (Original Solid)'
      : m.fillPct <= 0
      ? '0% (0.00 mm · Empty)'
      : `${Math.round(m.fillPct)}% (${m.wallThicknessMm.toFixed(2)} mm)`;

  const volumeText =
    m.fillPct >= 100 && !m.isTrimmed
      ? `${(m.volume / 1000).toFixed(2)} cm³`
      : `${(m.volume / 1000).toFixed(2)} cm³ (−${m.cutoutPct.toFixed(1)}%)`;

  const tArmWidthText = m.isTrimmed
    ? `${m.topDownArmWidthMm.toFixed(2)} mm (${Math.round(m.trimPct)}% Cutout)`
    : `${m.maxTopDownArmWidthMm.toFixed(2)} mm (0% Uncut)`;

  const rows = [
    ['Dodecahedron Dihedral (Contact)', `${m.dihedrals.contactToContact.toFixed(2)}°`],
    ['Pentagon Face Corner (Apex)', `${m.outerAngles.apexV0.toFixed(2)}°`],
    ['Axis-to-Edge Angle', `${m.dihedrals.axisToEdge.toFixed(2)}°`],
    ['Contact Face Slope (vs Base)', `${m.dihedrals.faceSlope.toFixed(2)}°`],
    ['Outer→Inner Seam Dihedral', `${m.dihedrals.outerToInner.toFixed(2)}°`],
    [
      'Inner→Inner Apex Dihedral',
      m.isPyramidLimit
        ? '180.00° (Flat Base)'
        : `${m.dihedrals.innerToInner.toFixed(2)}°`
    ],
    [
      'Outer Contact Face Angles',
      m.isPyramidLimit
        ? '108° · 36° · 36°'
        : `108° · ${m.outerAngles.sideE.toFixed(1)}° · ${m.outerAngles.tipF.toFixed(1)}° · ${m.outerAngles.sideE.toFixed(1)}°`
    ],
    ['T-Arm Width (Top-Down)', tArmWidthText],
    ['Wall Thickness (⊥ Contact)', wallText],
    ['Net Material Volume', volumeText]
  ];

  const fragment = document.createDocumentFragment();
  for (const [label, val] of rows) {
    const tr = document.createElement('tr');
    const tdLabel = document.createElement('td');
    tdLabel.textContent = label;
    const tdVal = document.createElement('td');
    tdVal.textContent = val;
    tr.appendChild(tdLabel);
    tr.appendChild(tdVal);
    fragment.appendChild(tr);
  }
  angleTableBody.replaceChildren(fragment);
}

/**
 * Safely renders the 2D Unfolded Pattern Net using createElementNS (zero innerHTML).
 */
function renderUnfoldedNetSVG() {
  const net = computeUnfoldedNet2D(state.legL, state.kappa, state.trimPct);
  const pad = Math.max(net.bounds.width, net.bounds.height) * 0.14;
  const vx = net.bounds.minX - pad;
  const vy = net.bounds.minY - pad;
  const vw = net.bounds.width + pad * 2;
  const vh = net.bounds.height + pad * 2;

  netSvg.setAttribute(
    'viewBox',
    `${vx.toFixed(2)} ${vy.toFixed(2)} ${vw.toFixed(2)} ${vh.toFixed(2)}`
  );

  const frag = document.createDocumentFragment();
  const fontScale = Math.max(vw, vh) / 230;

  // 1. Inner polygons (or single Equilateral Base when untrimmed pyramid)
  if (net.isPyramid && !net.isTrimmed) {
    const basePts = net.outerPolys
      .map((op) => `${op.eCurr.x.toFixed(2)},${op.eCurr.y.toFixed(2)}`)
      .join(' ');
    const polyEl = document.createElementNS(SVG_NS, 'polygon');
    polyEl.setAttribute('points', basePts);
    polyEl.setAttribute('class', 'net-poly-inner');
    frag.appendChild(polyEl);

    const baseLbl = document.createElementNS(SVG_NS, 'text');
    baseLbl.setAttribute('x', '0');
    baseLbl.setAttribute('y', '0');
    baseLbl.setAttribute('class', 'net-label');
    baseLbl.setAttribute('font-size', (8.5 * fontScale).toFixed(2));
    baseLbl.textContent = 'Equilateral Base (60°)';
    frag.appendChild(baseLbl);
  } else {
    for (const ip of net.innerPolys) {
      const ptsStr = ip.points
        .map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)
        .join(' ');
      const polyEl = document.createElementNS(SVG_NS, 'polygon');
      polyEl.setAttribute('points', ptsStr);
      polyEl.setAttribute('class', 'net-poly-inner');
      frag.appendChild(polyEl);

      if (!net.isTrimmed || net.trimPct <= 78) {
        const cx =
          ip.points.reduce((acc, p) => acc + p.x, 0) / ip.points.length;
        const cy =
          ip.points.reduce((acc, p) => acc + p.y, 0) / ip.points.length;
        const lbl = document.createElementNS(SVG_NS, 'text');
        lbl.setAttribute('x', cx.toFixed(2));
        lbl.setAttribute('y', cy.toFixed(2));
        lbl.setAttribute('class', 'net-label');
        lbl.setAttribute('font-size', (7.8 * fontScale).toFixed(2));
        lbl.textContent = ip.label;
        frag.appendChild(lbl);
      }
    }
  }

  // 2. Outer Contact Polygons (L-chevrons when trimmed)
  for (const op of net.outerPolys) {
    const ptsStr = op.points
      .map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)
      .join(' ');
    const polyEl = document.createElementNS(SVG_NS, 'polygon');
    polyEl.setAttribute('points', ptsStr);
    polyEl.setAttribute('class', 'net-poly-outer');
    frag.appendChild(polyEl);

    if (!net.isTrimmed || net.trimPct <= 82) {
      const cx = op.points.reduce((acc, p) => acc + p.x, 0) / op.points.length;
      const cy = op.points.reduce((acc, p) => acc + p.y, 0) / op.points.length;
      const lbl = document.createElementNS(SVG_NS, 'text');
      lbl.setAttribute('x', cx.toFixed(2));
      lbl.setAttribute('y', cy.toFixed(2));
      lbl.setAttribute('class', 'net-label');
      lbl.setAttribute('font-size', (8.2 * fontScale).toFixed(2));
      lbl.textContent = `${op.label} (108°)`;
      frag.appendChild(lbl);
    }
  }

  // 3. Dashed Upward-Parallelogram Cutout Guides (anchored at the 3 blue dots F_k)
  if (net.cutoutPolys && net.cutoutPolys.length > 0) {
    for (const cp of net.cutoutPolys) {
      const ptsStr = cp.points
        .map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)
        .join(' ');
      const polyEl = document.createElementNS(SVG_NS, 'polygon');
      polyEl.setAttribute('points', ptsStr);
      polyEl.setAttribute('class', 'net-poly-cutout');
      frag.appendChild(polyEl);
    }
  }

  // 4. Unfolded Parallelogram Cutout Side Walls (when 0% < trimPct < 100%)
  if (net.bevelPolys && net.bevelPolys.length > 0) {
    for (const bp of net.bevelPolys) {
      const ptsStr = bp.points
        .map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)
        .join(' ');
      const polyEl = document.createElementNS(SVG_NS, 'polygon');
      polyEl.setAttribute('points', ptsStr);
      polyEl.setAttribute('class', 'net-poly-bevel');
      frag.appendChild(polyEl);

      if (net.trimPct >= 24 && net.trimPct <= 78) {
        const cx = bp.points.reduce((acc, p) => acc + p.x, 0) / bp.points.length;
        const cy = bp.points.reduce((acc, p) => acc + p.y, 0) / bp.points.length;
        const lbl = document.createElementNS(SVG_NS, 'text');
        lbl.setAttribute('x', cx.toFixed(2));
        lbl.setAttribute('y', cy.toFixed(2));
        lbl.setAttribute('class', 'net-label');
        lbl.setAttribute('font-size', (7.2 * fontScale).toFixed(2));
        lbl.textContent = bp.label;
        frag.appendChild(lbl);
      }
    }
  }

  // 5. Dashed Fold Seams
  for (const fl of net.foldLines) {
    const lineEl = document.createElementNS(SVG_NS, 'line');
    lineEl.setAttribute('x1', fl.a.x.toFixed(2));
    lineEl.setAttribute('y1', fl.a.y.toFixed(2));
    lineEl.setAttribute('x2', fl.b.x.toFixed(2));
    lineEl.setAttribute('y2', fl.b.y.toFixed(2));
    lineEl.setAttribute('class', 'net-fold-line');
    frag.appendChild(lineEl);
  }

  // 6. Dimension annotation on Contact A's leg L
  const firstOuter = net.outerPolys[0];
  if (firstOuter) {
    const midLegX = (firstOuter.apex.x + firstOuter.eCurr.x) / 2;
    const midLegY = (firstOuter.apex.y + firstOuter.eCurr.y) / 2;
    const dimTxt = document.createElementNS(SVG_NS, 'text');
    dimTxt.setAttribute('x', (midLegX - 10 * fontScale).toFixed(2));
    dimTxt.setAttribute('y', (midLegY - 5 * fontScale).toFixed(2));
    dimTxt.setAttribute('class', 'net-dim-label');
    dimTxt.setAttribute('font-size', (8.2 * fontScale).toFixed(2));
    dimTxt.textContent = `L=${net.L.toFixed(0)}mm`;
    frag.appendChild(dimTxt);
  }

  netSvg.replaceChildren(frag);
}

/**
 * Builds the 4 preset cards safely using DOM APIs.
 */
function initPresetCards() {
  const frag = document.createDocumentFragment();
  for (const preset of Object.values(SHAPE_PRESETS)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'preset-card';
    btn.dataset.presetId = preset.id;

    const titleSpan = document.createElement('span');
    titleSpan.className = 'preset-card-title';
    titleSpan.textContent = preset.name;

    const kappaSpan = document.createElement('span');
    kappaSpan.className = 'preset-card-kappa';
    kappaSpan.textContent = `κ = ${preset.kappa.toFixed(3)}`;

    btn.appendChild(titleSpan);
    btn.appendChild(kappaSpan);

    btn.addEventListener('click', () => {
      state.presetId = preset.id;
      state.kappa = preset.kappa;
      kappaSlider.value = String(preset.kappa);
      syncAllUIAndScene();
    });

    frag.appendChild(btn);
  }
  presetGrid.replaceChildren(frag);
}

function updatePresetHighlight() {
  let matchedPreset = null;
  for (const preset of Object.values(SHAPE_PRESETS)) {
    if (Math.abs(state.kappa - preset.kappa) < 0.008) {
      matchedPreset = preset;
      break;
    }
  }

  for (const card of presetGrid.querySelectorAll('.preset-card')) {
    const isMatch = matchedPreset && card.dataset.presetId === matchedPreset.id;
    card.classList.toggle('is-active', Boolean(isMatch));
  }

  if (matchedPreset) {
    presetDescription.textContent = matchedPreset.description;
  } else {
    presetDescription.textContent = `Custom planar 6-faced corner hexahedron (κ = ${state.kappa.toFixed(
      3
    )}). All 3 outer kite faces sit 100% flush against the 3 meeting pentagons at 108° corners and 116.57° dihedral angles.`;
  }
}

function syncAllUIAndScene() {
  const m = computeCornerMetrics(
    state.legL,
    state.kappa,
    state.fillPct,
    state.trimPct
  );
  const isHollowed = state.fillPct < 100;
  const isZeroFill = state.fillPct <= 0;
  const isUnprintable = isZeroFill || m.isFullyCutOut;

  kappaOutput.textContent = state.kappa.toFixed(3);
  if (document.activeElement !== legNumberInput) {
    legNumberInput.value = Number(state.legL.toFixed(2)).toString();
  }
  legSlider.value = String(Math.max(10, Math.min(70, state.legL)));
  fillSlider.value = String(Math.round(state.fillPct));
  trimSlider.value = String(Math.round(state.trimPct));
  explodeOutput.textContent =
    state.explodePct === 0 ? '0% (Flush)' : `${state.explodePct}%`;

  // Sync Hollow Out Inside buttons & legend
  hudHollowBtn.classList.toggle('is-active', isHollowed);
  hudHollowBtn.setAttribute('aria-pressed', String(isHollowed));
  hudHollowBtn.textContent = isHollowed
    ? isZeroFill
      ? 'Hollowed (0% Empty)'
      : `Hollowed (${Math.round(state.fillPct)}% Fill)`
    : 'Hollow Out Inside';

  toggleHollowBtn.classList.toggle('is-active', isHollowed);
  toggleHollowBtn.setAttribute('aria-pressed', String(isHollowed));
  toggleHollowBtn.textContent = isHollowed
    ? 'Restore Solid Shape (100%)'
    : 'Hollow Out Inside';

  legendCavityItem.hidden = !(state.fillPct > 0 && state.fillPct < 100 && !m.isFullyCutOut);
  legendBevelItem.hidden = !(state.fillPct > 0 && m.isTrimmed && !m.isFullyCutOut);

  if (isZeroFill) {
    fillOutput.textContent = '0% (Nothing)';
    fillDetailLine.textContent =
      '0.00 mm wall · 100% cut out — move slider > 0% to render & 3D print';
  } else if (!isHollowed && !m.isTrimmed) {
    fillOutput.textContent = '100% (Original Solid)';
    fillDetailLine.textContent = `Original solid shape (${m.heightH.toFixed(
      1
    )} mm axial depth · 0% cut out)`;
  } else if (!isHollowed) {
    fillOutput.textContent = '100% (Solid Wall)';
    fillDetailLine.textContent = `Solid T-shape piece (${m.cutoutPct.toFixed(
      1
    )}% upward-parallelogram volume cut out)`;
  } else {
    fillOutput.textContent = `${Math.round(
      state.fillPct
    )}% (${m.wallThicknessMm.toFixed(1)} mm wall)`;
    fillDetailLine.textContent = `⊥ Contact wall: ${m.wallThicknessMm.toFixed(
      2
    )} mm · ${m.cutoutPct.toFixed(1)}% total material saved`;
  }

  // Sync 3-Corner Slide-Off (Upward T-Cutout) readout & quick buttons
  if (!m.isTrimmed) {
    trimOutput.textContent = '0% (Full 3-Corner)';
    trimDetailLine.textContent = `Uncut (${m.maxTopDownArmWidthMm.toFixed(
      1
    )} mm full width) · cuts 3 upward parallelograms from blue dots`;
  } else if (m.isFullyCutOut) {
    trimOutput.textContent = '100% (Full 3-Face Cutout)';
    trimDetailLine.textContent =
      '3 upward parallelograms 100% cut out · center white dot to 3 yellow dots';
  } else {
    trimOutput.textContent = `${Math.round(
      state.trimPct
    )}% (${m.topDownArmWidthMm.toFixed(1)} mm T-Arm)`;
    trimDetailLine.textContent = `Cut ${m.cutoutSideMm.toFixed(
      1
    )} mm from 3 blue dots · ${m.topDownArmWidthMm.toFixed(
      1
    )} mm T-arms to yellow dots`;
  }

  for (const btn of document.querySelectorAll('.mini-trim-btn[data-trim]')) {
    const btnVal = Number(btn.dataset.trim);
    btn.classList.toggle(
      'is-selected',
      Math.abs(btnVal - state.trimPct) < 0.8
    );
  }

  // Sync 3D print bounding box & disable CAD download when 0% fill or 100% cutout
  hudExportStlBtn.disabled = isUnprintable;
  hudExportGridStlBtn.disabled = isUnprintable;
  exportStlBtn.disabled = isUnprintable;
  exportGridStlBtn.disabled = isUnprintable;
  exportObjBtn.disabled = isUnprintable;
  exportAsciiStlBtn.disabled = isUnprintable;

  if (isZeroFill) {
    printBedDims.textContent = '0.0 × 0.0 × 0.0 mm (0% Empty)';
    printGridDims.textContent = '0.0 × 0.0 × 0.0 mm (0% Empty)';
  } else if (m.isFullyCutOut) {
    printBedDims.textContent = '0.0 × 0.0 × 0.0 mm (100% Cutout)';
    printGridDims.textContent = '0.0 × 0.0 × 0.0 mm (100% Cutout)';
  } else {
    const gridMesh = buildPrintBedGridMesh(
      state.legL,
      state.kappa,
      state.fillPct,
      4,
      4,
      DEFAULT_GRID_GAP_MM,
      state.trimPct
    );
    printBedDims.textContent = `${gridMesh.singleBounds.sizeX.toFixed(
      1
    )} × ${gridMesh.singleBounds.sizeY.toFixed(
      1
    )} × ${gridMesh.singleBounds.sizeZ.toFixed(1)} mm`;
    printGridDims.textContent = `${gridMesh.bounds.sizeX.toFixed(
      1
    )} × ${gridMesh.bounds.sizeY.toFixed(
      1
    )} × ${gridMesh.bounds.sizeZ.toFixed(1)} mm`;
  }

  for (const btn of document.querySelectorAll('.mini-btn[data-leg]')) {
    const btnVal = Number(btn.dataset.leg);
    btn.classList.toggle('is-selected', Math.abs(btnVal - state.legL) < 0.25);
  }

  updatePresetHighlight();
  updateMetricsPanel(m);
  renderUnfoldedNetSVG();
  rebuildScene3D();
}

// Event Listeners
function setVisualizationMode(nextMode) {
  if (state.mode === nextMode) return;
  state.mode = nextMode;
  for (const [btn, id] of [
    [modeSingleBtn, 'single'],
    [modeDodecBtn, 'dodec'],
    [modeBedBtn, 'bed']
  ]) {
    const active = id === nextMode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  }
  rebuildScene3D();
  if (nextMode === 'single') {
    applyCameraPreset(state.fillPct < 100 ? 'cavity' : 'iso');
  } else {
    applyCameraPreset('iso');
  }
}

modeSingleBtn.addEventListener('click', () => setVisualizationMode('single'));
modeDodecBtn.addEventListener('click', () => setVisualizationMode('dodec'));
modeBedBtn.addEventListener('click', () => setVisualizationMode('bed'));

camIsoBtn.addEventListener('click', () => applyCameraPreset('iso'));
camCavityBtn.addEventListener('click', () => applyCameraPreset('cavity'));
camTopBtn.addEventListener('click', () => applyCameraPreset('top'));
camSideBtn.addEventListener('click', () => applyCameraPreset('side'));

function toggleHollowInside() {
  if (state.fillPct >= 100) {
    state.fillPct = clampNumber(state.lastHollowFillPct, 5, 95, 28);
    syncAllUIAndScene();
    if (state.mode === 'single' && camera.position.y > 5) {
      applyCameraPreset('cavity');
    }
  } else {
    if (state.fillPct > 0) {
      state.lastHollowFillPct = state.fillPct;
    }
    state.fillPct = 100;
    syncAllUIAndScene();
  }
}

hudHollowBtn.addEventListener('click', toggleHollowInside);
toggleHollowBtn.addEventListener('click', toggleHollowInside);

fillSlider.addEventListener('input', () => {
  const wasSolid = state.fillPct >= 100;
  state.fillPct = clampNumber(fillSlider.value, 0, 100, 100);
  if (state.fillPct > 0 && state.fillPct < 100) {
    state.lastHollowFillPct = state.fillPct;
  }
  syncAllUIAndScene();
  if (
    wasSolid &&
    state.fillPct < 100 &&
    state.mode === 'single' &&
    camera.position.y > 15
  ) {
    applyCameraPreset('cavity');
  }
});

trimSlider.addEventListener('input', () => {
  state.trimPct = clampNumber(trimSlider.value, 0, 100, 0);
  syncAllUIAndScene();
});

for (const btn of document.querySelectorAll('.mini-trim-btn[data-trim]')) {
  btn.addEventListener('click', () => {
    const val = clampNumber(btn.dataset.trim, 0, 100, 0);
    state.trimPct = val;
    trimSlider.value = String(val);
    syncAllUIAndScene();
  });
}

toggleFacesBtn.addEventListener('click', () => {
  state.showFaces = !state.showFaces;
  toggleFacesBtn.classList.toggle('is-active', state.showFaces);
  rebuildScene3D();
});

togglePentagramsBtn.addEventListener('click', () => {
  state.showPentagrams = !state.showPentagrams;
  togglePentagramsBtn.classList.toggle('is-active', state.showPentagrams);
  rebuildScene3D();
});

toggleAnglesBtn.addEventListener('click', () => {
  state.showAngles = !state.showAngles;
  toggleAnglesBtn.classList.toggle('is-active', state.showAngles);
  rebuildScene3D();
});

toggleSpinBtn.addEventListener('click', () => {
  state.autoOrbit = !state.autoOrbit;
  controls.autoRotate = state.autoOrbit;
  toggleSpinBtn.classList.toggle('is-active', state.autoOrbit);
});

kappaSlider.addEventListener('input', () => {
  state.kappa = clampNumber(kappaSlider.value, 0.5, 1.65, 1.0);
  syncAllUIAndScene();
});

legSlider.addEventListener('input', () => {
  state.legL = clampNumber(legSlider.value, 10, 70, 50);
  legNumberInput.value = Number(state.legL.toFixed(2)).toString();
  syncAllUIAndScene();
});

legNumberInput.addEventListener('input', () => {
  const parsed = Number(legNumberInput.value);
  if (!Number.isFinite(parsed) || parsed < 5) return;
  state.legL = clampNumber(parsed, 5, 250, 50);
  syncAllUIAndScene();
});

legNumberInput.addEventListener('change', () => {
  state.legL = clampNumber(legNumberInput.value, 5, 250, 50);
  legNumberInput.value = Number(state.legL.toFixed(2)).toString();
  syncAllUIAndScene();
});

for (const btn of document.querySelectorAll('.mini-btn[data-leg]')) {
  btn.addEventListener('click', () => {
    const val = clampNumber(btn.dataset.leg, 10, 70, 50);
    state.legL = val;
    legSlider.value = String(val);
    legNumberInput.value = String(val);
    syncAllUIAndScene();
  });
}

explodeSlider.addEventListener('input', () => {
  state.explodePct = clampNumber(explodeSlider.value, 0, 100, 0);
  syncAllUIAndScene();
});

function buildExportFilenameSuffix() {
  let suffix = `L${state.legL.toFixed(1)}mm-k${state.kappa.toFixed(3)}`;
  if (state.fillPct < 100) {
    suffix += `-hollow${Math.round(state.fillPct)}pct`;
  }
  if (state.trimPct > 0) {
    suffix += `-tcut${Math.round(state.trimPct)}pct`;
  }
  return suffix;
}

function guardNonZeroFillForExport() {
  if (state.fillPct <= 0) {
    exportStatusMsg.hidden = false;
    exportStatusMsg.classList.add('is-warning');
    exportStatusMsg.textContent =
      'Interior fill is 0% (empty). Move the Interior Fill Thickness slider above 0% to download a printable 3D model.';
    return false;
  }
  if (state.trimPct >= 99.999) {
    exportStatusMsg.hidden = false;
    exportStatusMsg.classList.add('is-warning');
    exportStatusMsg.textContent =
      '3-Corner Slide-Off is at 100% (zero T-arm width). Set cutout below 100% to download a 3D-printable T-shape model.';
    return false;
  }
  exportStatusMsg.classList.remove('is-warning');
  return true;
}

function showExportConfirmation(filename, formatLabel, countNote = '1 vertex piece') {
  const m = computeCornerMetrics(
    state.legL,
    state.kappa,
    state.fillPct,
    state.trimPct
  );
  const shellNote =
    state.fillPct < 100
      ? `hollow shell (${m.wallThicknessMm.toFixed(1)} mm wall, hollow side up)`
      : 'solid';
  const trimNote = m.isTrimmed
    ? ` · ${Math.round(m.trimPct)}% T-cutout (${m.topDownArmWidthMm.toFixed(
        1
      )} mm T-arm)`
    : '';
  exportStatusMsg.hidden = false;
  exportStatusMsg.classList.remove('is-warning');
  exportStatusMsg.textContent = `Downloaded ${filename} (${formatLabel} · ${countNote} · ${shellNote}${trimNote} · contact face flat on Z=0)`;
}

function triggerSafeDownload(filename, mimeType, payload) {
  const blob = new Blob([payload], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadSingleVertexBinarySTL() {
  if (!guardNonZeroFillForExport()) return;
  const binBytes = generateBinarySTL(
    state.legL,
    state.kappa,
    state.fillPct,
    state.trimPct
  );
  const fname = `dodecahedron-vertex-piece-${buildExportFilenameSuffix()}.stl`;
  triggerSafeDownload(fname, 'model/stl', binBytes);
  showExportConfirmation(fname, 'Binary STL', '1 vertex piece');
}

function download4x4GridBinarySTL() {
  if (!guardNonZeroFillForExport()) return;
  const binBytes = generateGridBinarySTL(
    state.legL,
    state.kappa,
    state.fillPct,
    4,
    4,
    DEFAULT_GRID_GAP_MM,
    state.trimPct
  );
  const fname = `dodecahedron-vertex-4x4-staggered-16pcs-${buildExportFilenameSuffix()}.stl`;
  triggerSafeDownload(fname, 'model/stl', binBytes);
  showExportConfirmation(
    fname,
    'Binary STL',
    `staggered 4×4 = 16 pieces (${DEFAULT_GRID_GAP_MM} mm uniform gap)`
  );
}

hudExportStlBtn.addEventListener('click', downloadSingleVertexBinarySTL);
exportStlBtn.addEventListener('click', downloadSingleVertexBinarySTL);
hudExportGridStlBtn.addEventListener('click', download4x4GridBinarySTL);
exportGridStlBtn.addEventListener('click', download4x4GridBinarySTL);

exportAsciiStlBtn.addEventListener('click', () => {
  if (!guardNonZeroFillForExport()) return;
  const asciiStl = generateAsciiSTL(
    state.legL,
    state.kappa,
    state.fillPct,
    state.trimPct
  );
  const fname = `dodecahedron-vertex-piece-ascii-${buildExportFilenameSuffix()}.stl`;
  triggerSafeDownload(fname, 'model/stl;charset=utf-8', asciiStl);
  showExportConfirmation(fname, 'ASCII STL', '1 vertex piece');
});

exportObjBtn.addEventListener('click', () => {
  if (!guardNonZeroFillForExport()) return;
  const objText = generateVertexPieceOBJ(
    state.legL,
    state.kappa,
    state.fillPct,
    state.trimPct
  );
  const fname = `dodecahedron-vertex-piece-${buildExportFilenameSuffix()}.obj`;
  triggerSafeDownload(fname, 'model/obj;charset=utf-8', objText);
  showExportConfirmation(fname, 'Wavefront OBJ', '1 vertex piece');
});

exportSvgBtn.addEventListener('click', () => {
  // Clone SVG and inject standalone styling for laser/cutter/cardstock printing
  const clone = netSvg.cloneNode(true);
  clone.setAttribute('xmlns', SVG_NS);
  clone.setAttribute('width', '210mm');
  clone.setAttribute('height', '210mm');

  const styleEl = document.createElementNS(SVG_NS, 'style');
  styleEl.textContent = `
    .net-poly-outer { fill: #fef3c7; stroke: #b45309; stroke-width: 0.8; stroke-linejoin: round; }
    .net-poly-inner { fill: #e0f2fe; stroke: #0369a1; stroke-width: 0.8; stroke-linejoin: round; }
    .net-poly-bevel { fill: #d1fae5; stroke: #047857; stroke-width: 0.8; stroke-linejoin: round; }
    .net-poly-cutout { fill: #f0f9ff; stroke: #0284c7; stroke-width: 0.6; stroke-dasharray: 2.5 2; stroke-linejoin: round; }
    .net-fold-line { stroke: #334155; stroke-width: 0.6; stroke-dasharray: 3 2; }
    .net-label { fill: #0f172a; font-family: monospace; text-anchor: middle; dominant-baseline: middle; }
    .net-dim-label { fill: #b45309; font-family: monospace; text-anchor: middle; dominant-baseline: middle; }
  `;
  clone.insertBefore(styleEl, clone.firstChild);

  const serializer = new XMLSerializer();
  const svgStr = serializer.serializeToString(clone);
  const trimPart =
    state.trimPct > 0 ? `-tcut${Math.round(state.trimPct)}pct` : '';
  const fname = `dodecahedron-vertex-net-L${state.legL.toFixed(0)}mm-k${state.kappa.toFixed(2)}${trimPart}.svg`;
  triggerSafeDownload(fname, 'image/svg+xml;charset=utf-8', svgStr);
});

// Resize handler
window.addEventListener('resize', () => {
  const w = Math.max(1, canvasContainer.clientWidth);
  const h = Math.max(1, canvasContainer.clientHeight);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
});

// Initialize & Start Render Loop
controls.maxDistance = 3000;
initPresetCards();
syncAllUIAndScene();
applyCameraPreset('iso');

function animate() {
  requestAnimationFrame(animate);
  if (state.mode === 'bed') {
    studioGrid.position.y = -0.25;
    studioGrid.visible = camera.position.y >= -5;
  } else {
    studioGrid.position.y = -18;
    studioGrid.visible = state.mode === 'single' && camera.position.y >= 2;
  }
  controls.update();
  renderer.render(scene, camera);
}
animate();
