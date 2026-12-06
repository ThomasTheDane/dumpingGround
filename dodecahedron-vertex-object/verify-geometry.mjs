import assert from 'node:assert/strict';
import {
  PHI,
  ORTHO_KAPPA,
  SHAPE_PRESETS,
  createSoloCornerFrame,
  buildCornerHexahedronInFrame,
  computeCornerTrimPlane,
  buildHollowedCornerShellInFrame,
  computeCornerMetrics,
  buildRegularDodecahedron,
  buildTrihedralPentagons,
  computeUnfoldedNet2D,
  buildPrintBedVertexMesh,
  DEFAULT_GRID_GAP_MM,
  polygonClearance2D,
  buildPrintBedGridMesh,
  generateBinarySTL,
  generateGridBinarySTL,
  generateAsciiSTL,
  generateVertexPieceOBJ,
  dist3,
  dot3,
  sub3,
  cross3,
  norm3
} from './public/geometry.js';

console.log('=== Verifying Dodecahedron Vertex Object Mathematics ===\n');

// 1. Verify all 4 shape presets
for (const [key, preset] of Object.entries(SHAPE_PRESETS)) {
  const m = computeCornerMetrics(100, preset.kappa);
  console.log(`Preset [${preset.name}] (kappa = ${preset.kappa.toFixed(6)}, L = 100 mm):`);
  console.log(`  Height H            = ${m.heightH.toFixed(4)} mm`);
  console.log(`  Edge Span W         = ${m.baseSpanW.toFixed(4)} mm (expected ${(100 * PHI).toFixed(4)})`);
  console.log(`  Equator Edge        = ${m.equatorEdgeLen.toFixed(4)} mm`);
  console.log(`  Inner Ridge         = ${m.innerRidgeLen.toFixed(4)} mm`);
  console.log(
    `  Outer Kite Angles   = ${m.outerAngles.apexV0.toFixed(2)}° / ${m.outerAngles.sideE.toFixed(2)}° / ${m.outerAngles.tipF.toFixed(2)}° / ${m.outerAngles.sideE.toFixed(2)}°`
  );
  console.log(
    `  Inner Kite Angles   = ${m.innerAngles.bottomE.toFixed(2)}° / ${m.innerAngles.sideF.toFixed(2)}° / ${m.innerAngles.apexC.toFixed(2)}° / ${m.innerAngles.sideF.toFixed(2)}°`
  );
  console.log(
    `  Dihedrals           = contact ${m.dihedrals.contactToContact.toFixed(2)}°, equator ${m.dihedrals.outerToInner.toFixed(2)}°, inner ${m.dihedrals.innerToInner.toFixed(2)}°`
  );
  console.log(`  Max Planarity Error = ${m.maxPlanarityError.toExponential(3)} mm\n`);

  assert(m.maxPlanarityError < 1e-11, `Planarity error too high for ${key}`);
  assert(Math.abs(m.outerAngles.apexV0 - 108) < 1e-9, 'Contact apex must be 108°');
  assert(
    Math.abs(m.dihedrals.contactToContact - 116.565051177) < 1e-6,
    'Contact dihedral must match dodecahedron 116.565°'
  );
  assert(Math.abs(m.baseSpanW - 100 * PHI) < 1e-9, 'W must equal PHI * L');
}

// Specific checks for Golden-Angle Warped Cube (kappa = 1.0)
const mGolden = computeCornerMetrics(50, 1.0);
assert(Math.abs(mGolden.equatorEdgeLen - 50) < 1e-9, 'All edges must equal L at kappa=1');
assert(Math.abs(mGolden.innerRidgeLen - 50) < 1e-9, 'All inner ridges must equal L at kappa=1');
assert(Math.abs(mGolden.outerAngles.sideE - 72) < 1e-9, 'Rhombus side angle must be 72°');
assert(Math.abs(mGolden.innerAngles.apexC - 108) < 1e-9, 'Inner apex angle must be 108°');

// Specific checks for Ortho-Seam Warped Cube (kappa = 2*PHI/sqrt(5))
const mOrtho = computeCornerMetrics(50, ORTHO_KAPPA);
assert(Math.abs(mOrtho.outerAngles.sideE - 90) < 1e-9, 'Ortho outer side angle must be 90°');
assert(Math.abs(mOrtho.innerAngles.sideF - 90) < 1e-9, 'Ortho inner side angle must be 90°');
assert(Math.abs(mOrtho.dihedrals.outerToInner - 90) < 1e-9, 'Ortho equator dihedral must be 90°');
assert(Math.abs(mOrtho.dihedrals.innerToInner - 72) < 1e-9, 'Ortho inner dihedral must be 72°');

// Specific checks for Reference Pyramid (kappa = 0.5) against user's scale table
const mPyr50 = computeCornerMetrics(50, 0.5);
assert(Math.abs(mPyr50.baseSpanW - 80.901699) < 1e-4);
assert(Math.abs(mPyr50.outerSlantS - 29.389262) < 1e-4);
assert(Math.abs(mPyr50.heightH - 17.841104) < 1e-4);

// 2. Verify all outward normals point away from centroid
const soloFrame = createSoloCornerFrame(50, 1.0, true);
const soloPoly = buildCornerHexahedronInFrame(soloFrame, 50, 1.0);
const center = { x: 0, y: soloPoly.h / 2, z: 0 };
for (const q of soloPoly.allQuads) {
  const outwardDot = dot3(q.normal, sub3(q.vertices[0], center));
  assert(outwardDot > 0, `Quad ${q.kind}[${q.index}] normal points inward!`);
}

// 3. Verify trihedral pentagons are regular pentagons of side a
const triPents = buildTrihedralPentagons(soloFrame, 120);
for (const pent of triPents) {
  for (let i = 0; i < 5; i++) {
    const d = dist3(pent.points[i], pent.points[(i + 1) % 5]);
    assert(Math.abs(d - 120) < 1e-9, `Pentagon side ${i} length mismatch: ${d}`);
  }
}

// 4. Verify Full Regular Dodecahedron & 20 Vertex Placements
const dodec = buildRegularDodecahedron(100);
assert.equal(dodec.vertices.length, 20);
assert.equal(dodec.edges.length, 30);
assert.equal(dodec.faces.length, 12);

// At L = 50 (half edge length) and kappa = ORTHO_KAPPA, all 20 inner apices C' must meet at (0,0,0)!
// And 20 * volume(single ortho cube) must equal the exact volume of the regular dodecahedron!
const dodecExactVolume = ((15 + 7 * Math.sqrt(5)) / 4) * Math.pow(100, 3);
let sum20Volumes = 0;
for (const vf of dodec.vertexFrames) {
  const piece = buildCornerHexahedronInFrame(vf, 50, ORTHO_KAPPA);
  const distToOrigin = Math.hypot(piece.C.x, piece.C.y, piece.C.z);
  assert(distToOrigin < 1e-9, `Ortho piece inner apex missed dodecahedron center: ${distToOrigin}`);

  // Also verify every outer quad's 4 vertices lie strictly on one of the 12 dodecahedron face planes!
  for (const oq of piece.outerQuads) {
    const matchingFace = dodec.faces.find((f) => {
      const planeD = dot3(f.normal, f.center);
      return oq.vertices.every((v) => Math.abs(dot3(f.normal, v) - planeD) < 1e-8);
    });
    assert(matchingFace, `Vertex ${vf.vertexIndex} outer quad ${oq.index} not flush with any dodecahedron face!`);
  }
  sum20Volumes += computeCornerMetrics(50, ORTHO_KAPPA).volume;
}
assert(
  Math.abs(sum20Volumes - dodecExactVolume) < 1e-5,
  `20 ortho cubes volume ${sum20Volumes} != dodecahedron volume ${dodecExactVolume}`
);
console.log(
  `Verified: 20 Ortho-Seam Warped Cubes at L = a/2 sum to exact dodecahedron volume (${sum20Volumes.toFixed(2)} == ${dodecExactVolume.toFixed(2)})!`
);

// 5. Verify 2D Unfolded Net & 3D Printer CAD Exports (Single Piece Only, Watertight, Z=0 Bed)
for (const preset of Object.values(SHAPE_PRESETS)) {
  const net = computeUnfoldedNet2D(50, preset.kappa);
  assert(net.bounds.width > 50 && net.bounds.height > 50);

  const mesh = buildPrintBedVertexMesh(50, preset.kappa);
  // Strictly single piece: 4 verts for pyramid, 8 verts for warped cube
  assert.equal(mesh.vertices.length, mesh.isPyramid ? 4 : 8);
  assert.equal(mesh.triangles.length, mesh.isPyramid ? 4 : 12);

  // Verify flat on Z = 0 build plate (at least 3 vertices at z == 0, no vertex < 0)
  let zeroZCount = 0;
  for (const v of mesh.vertices) {
    assert(v.z >= -1e-12, `Vertex below Z=0 print bed: ${v.z}`);
    if (Math.abs(v.z) < 1e-9) zeroZCount++;
  }
  assert(
    zeroZCount >= (mesh.isPyramid ? 3 : 4),
    `Expected flat base on Z=0, found only ${zeroZCount} bed vertices`
  );

  // Verify 100% 2-manifold watertightness: every directed edge (a->b) has exact reverse (b->a)
  const halfEdges = new Set();
  let signedVolume = 0;
  for (const [ia, ib, ic] of mesh.triangles) {
    for (const [u, v] of [
      [ia, ib],
      [ib, ic],
      [ic, ia]
    ]) {
      const key = `${u}->${v}`;
      assert(!halfEdges.has(key), `Duplicate half-edge ${key} in ${preset.name}`);
      halfEdges.add(key);
    }
    const a = mesh.vertices[ia];
    const b = mesh.vertices[ib];
    const c = mesh.vertices[ic];
    signedVolume += dot3(a, cross3(b, c)) / 6;
  }
  for (const key of halfEdges) {
    const [u, v] = key.split('->');
    assert(halfEdges.has(`${v}->${u}`), `Open/non-manifold edge ${key} in ${preset.name}`);
  }

  // Verify outward normals give positive signed volume matching exact analytical volume
  const expectedVol = computeCornerMetrics(50, preset.kappa).volume;
  assert(
    Math.abs(signedVolume - expectedVol) < 1e-5,
    `Signed mesh volume ${signedVolume} != expected ${expectedVol}`
  );

  // Verify Binary STL byte format
  const binStl = generateBinarySTL(50, preset.kappa);
  assert.equal(binStl.byteLength, 84 + 50 * mesh.triangles.length);
  const dv = new DataView(binStl.buffer);
  assert.equal(dv.getUint32(80, true), mesh.triangles.length);

  // Verify ASCII STL & Wavefront OBJ
  const asciiStl = generateAsciiSTL(50, preset.kappa);
  assert(
    asciiStl.includes('facet normal') &&
      asciiStl.endsWith('endsolid dodecahedron_vertex_piece')
  );
  const objText = generateVertexPieceOBJ(50, preset.kappa);
  const vLines = objText.split('\n').filter((l) => l.startsWith('v '));
  const fLines = objText.split('\n').filter((l) => l.startsWith('f '));
  assert.equal(vLines.length, mesh.vertices.length);
  assert.equal(fLines.length, mesh.faces.length);

  // 6. Verify Hollowed Shell (0% empty, 15%, 35%, 75%, 100% solid)
  const emptyMesh = buildPrintBedVertexMesh(50, preset.kappa, 0);
  assert(emptyMesh.isEmpty && emptyMesh.triangles.length === 0);
  assert.equal(computeCornerMetrics(50, preset.kappa, 0).volume, 0);

  for (const fillPct of [15, 35, 75]) {
    const hMesh = buildPrintBedVertexMesh(50, preset.kappa, fillPct);
    assert.equal(hMesh.vertices.length, hMesh.isPyramid ? 8 : 14);
    assert.equal(hMesh.triangles.length, hMesh.isPyramid ? 12 : 24);

    // Check Z=0 flat print bed
    let bedVerts = 0;
    for (const v of hMesh.vertices) {
      assert(v.z >= -1e-12, `Hollow vertex below Z=0: ${v.z}`);
      if (Math.abs(v.z) < 1e-9) bedVerts++;
    }
    assert(bedVerts >= (hMesh.isPyramid ? 3 : 4));

    // Check 100% 2-manifold watertightness & exact signed hollowed volume
    const hEdges = new Set();
    let hSignedVol = 0;
    for (const [ia, ib, ic] of hMesh.triangles) {
      for (const [u, v] of [
        [ia, ib],
        [ib, ic],
        [ic, ia]
      ]) {
        const k = `${u}->${v}`;
        assert(!hEdges.has(k), `Duplicate hollow half-edge ${k} in ${preset.name}`);
        hEdges.add(k);
      }
      hSignedVol +=
        dot3(
          hMesh.vertices[ia],
          cross3(hMesh.vertices[ib], hMesh.vertices[ic])
        ) / 6;
    }
    for (const k of hEdges) {
      const [u, v] = k.split('->');
      assert(hEdges.has(`${v}->${u}`), `Open hollow edge ${k} in ${preset.name}`);
    }

    const hMetrics = computeCornerMetrics(50, preset.kappa, fillPct);
    assert(
      Math.abs(hSignedVol - hMetrics.volume) < 1e-5,
      `Hollow signed volume ${hSignedVol} != analytical ${hMetrics.volume} at ${fillPct}%`
    );

    const hBin = generateBinarySTL(50, preset.kappa, fillPct);
    assert.equal(hBin.byteLength, 84 + 50 * hMesh.triangles.length);
  }

  // 7. Verify Tight Staggered 4x4 Grid (16 pieces): exact 2D polygon clearance, area savings, Z=0 contact face, and upward cavity
  for (const fillPct of [28, 100]) {
    const grid = buildPrintBedGridMesh(25, preset.kappa, fillPct, 4, 4, DEFAULT_GRID_GAP_MM);
    assert.equal(grid.pieceCount, 16);
    assert.equal(grid.pieceBoxes.length, 16);
    assert.equal(grid.pieceHulls2D.length, 16);
    assert.notEqual(grid.packingMode, 'rect', `Expected staggered packing for ${preset.name}`);
    if (Math.abs(preset.kappa - 1.0) < 1e-6) {
      assert.equal(grid.packingMode, 'honeycomb-col');
    }

    // Verify staggered layout significantly eliminates giant holes vs naive rectangular 4x4 grid
    const naiveRectWidth = 4 * grid.singleBounds.sizeX + 3 * DEFAULT_GRID_GAP_MM;
    const naiveRectHeight = 4 * grid.singleBounds.sizeY + 3 * DEFAULT_GRID_GAP_MM;
    const naiveRectArea = naiveRectWidth * naiveRectHeight;
    const packedArea = grid.bounds.sizeX * grid.bounds.sizeY;
    assert(
      packedArea < naiveRectArea * 0.87,
      `Expected staggered 4x4 area (${packedArea.toFixed(1)}) < 87% of naive rect area (${naiveRectArea.toFixed(1)}) for ${preset.name}`
    );

    // Every pair of pieces (120 pairs) must have exact 2D polygon clearance >= DEFAULT_GRID_GAP_MM
    // AND minimum neighbor clearance must tightly match DEFAULT_GRID_GAP_MM
    let minPairClearance = Infinity;
    for (let i = 0; i < grid.pieceHulls2D.length; i++) {
      for (let j = i + 1; j < grid.pieceHulls2D.length; j++) {
        const clr = polygonClearance2D(grid.pieceHulls2D[i], grid.pieceHulls2D[j]);
        assert(
          clr >= DEFAULT_GRID_GAP_MM - 1e-6,
          `Pieces ${i} and ${j} overlap or gap too small in ${preset.name}: ${clr} mm < ${DEFAULT_GRID_GAP_MM} mm`
        );
        if (clr < minPairClearance) minPairClearance = clr;
      }
    }
    assert(
      Math.abs(minPairClearance - DEFAULT_GRID_GAP_MM) < 1e-4,
      `Expected tight neighbor gap ${DEFAULT_GRID_GAP_MM} mm, got ${minPairClearance} mm`
    );

    // Verify Outer Contact Face A sits on Z=0 for all 16 pieces and hollowed cavity faces UP (+Z)
    let bedOuterTris = 0;
    for (let t = 0; t < grid.triangles.length; t++) {
      const [ia, ib, ic] = grid.triangles[t];
      const va = grid.vertices[ia];
      const vb = grid.vertices[ib];
      const vc = grid.vertices[ic];
      assert(va.z >= -1e-12 && vb.z >= -1e-12 && vc.z >= -1e-12);

      const n = norm3(cross3(sub3(vb, va), sub3(vc, va)));
      const role = grid.triangleRoles[t];

      if (Math.abs(va.z) < 1e-9 && Math.abs(vb.z) < 1e-9 && Math.abs(vc.z) < 1e-9) {
        assert.equal(role, 'outer', 'Face resting on Z=0 bed must be a dodecahedron outer contact face');
        assert(Math.abs(n.z + 1) < 1e-9, `Bed contact face normal must be (0,0,-1), got nz=${n.z}`);
        bedOuterTris++;
      }

      if (role === 'cavity') {
        assert(
          n.z > 0.44,
          `Hollowed cavity wall must face upward into the air (+Z), got nz=${n.z}`
        );
      }
    }
    assert.equal(bedOuterTris, 16 * (grid.isPyramid ? 1 : 2));

    // Verify 2-manifold watertightness & exact 16x volume
    const gEdges = new Set();
    let gVol = 0;
    for (const [ia, ib, ic] of grid.triangles) {
      for (const [u, v] of [
        [ia, ib],
        [ib, ic],
        [ic, ia]
      ]) {
        const k = `${u}->${v}`;
        assert(!gEdges.has(k), `Duplicate grid half-edge ${k}`);
        gEdges.add(k);
      }
      gVol +=
        dot3(
          grid.vertices[ia],
          cross3(grid.vertices[ib], grid.vertices[ic])
        ) / 6;
    }
    for (const k of gEdges) {
      const [u, v] = k.split('->');
      assert(gEdges.has(`${v}->${u}`), `Open grid half-edge ${k}`);
    }
    const singleExpectedVol = computeCornerMetrics(25, preset.kappa, fillPct).volume;
    assert(
      Math.abs(gVol - 16 * singleExpectedVol) < 1e-4,
      `16-piece grid volume ${gVol} != 16 * ${singleExpectedVol}`
    );

    const gridStl = generateGridBinarySTL(25, preset.kappa, fillPct, 4, 4, DEFAULT_GRID_GAP_MM);
    assert.equal(gridStl.byteLength, 84 + 50 * grid.triangles.length);
  }
}
console.log(
  'Verified: 1-Piece & Staggered 4x4 Grid (16x) Solid/Hollowed STL & OBJ exports are 100% watertight, tightly nested with exact 3.0 mm clearance, flat on a dodecahedron contact face at Z=0, with hollow cavities facing upward (+Z).\n'
);

// 8. Verify 3-Corner Slide-Off (Upward Parallelogram Cutout -> T-Shape Structure)
{
  // 8a. Verify dodecahedron vertex frame 10-edge matching remains valid
  for (const vf of dodec.vertexFrames) {
    const partnerIdx = vf.matchedVertexIndex;
    assert(partnerIdx >= 0 && partnerIdx < 20 && partnerIdx !== vf.vertexIndex);
    assert.equal(
      dodec.vertexFrames[partnerIdx].matchedVertexIndex,
      vf.vertexIndex,
      'Dodecahedron vertex frame matching must be symmetric'
    );
  }

  // 8b. Sweep all presets, fill thicknesses, and 3-corner upward-parallelogram cutout percentages
  for (const preset of Object.values(SHAPE_PRESETS)) {
    const f0 = createSoloCornerFrame(50, preset.kappa, true);
    const solid0 = buildCornerHexahedronInFrame(f0, 50, preset.kappa);
    const tp50 = computeCornerTrimPlane(solid0, 50);

    assert.equal(tp50.cutoutParallelograms.length, 3);
    for (let k = 0; k < 3; k++) {
      const kNext = (k + 1) % 3;
      const [Mk, Ak, Fk, Bk] = tp50.cutoutParallelograms[k];

      // Anchored at the outer blue dot F[k]
      assert(dist3(Fk, solid0.F[k]) < 1e-12, 'Cutout must start at blue dot F[k]');

      // Lies strictly on upward Contact Face k
      const nOut = solid0.outerQuads[k].normal;
      for (const pt of [Mk, Ak, Fk, Bk]) {
        assert(
          Math.abs(dot3(sub3(pt, solid0.V0), nOut)) < 1e-11,
          'Cutout parallelogram vertex must lie on upward contact face plane'
        );
      }

      // Cut edges Mk->Ak and Mk->Bk are strictly parallel to legs V0->E[k] and V0->E[k+1]
      const dirMA = norm3(sub3(Ak, Mk));
      const dirMB = norm3(sub3(Bk, Mk));
      assert(
        dot3(dirMA, solid0.unitEdges[k]) > 1 - 1e-12,
        'Cut edge Mk->Ak must be parallel to leg V0->E[k]'
      );
      assert(
        dot3(dirMB, solid0.unitEdges[kNext]) > 1 - 1e-12,
        'Cut edge Mk->Bk must be parallel to leg V0->E[k+1]'
      );

      // At kappa = 1.0 (Golden-Angle Warped Cube), [Mk, Ak, Fk, Bk] is an exact parallelogram
      if (Math.abs(preset.kappa - 1.0) < 1e-6) {
        const side1 = sub3(Ak, Mk);
        const opp1 = sub3(Fk, Bk);
        const side2 = sub3(Bk, Mk);
        const opp2 = sub3(Fk, Ak);
        assert(
          dist3(side1, opp1) < 1e-11 && dist3(side2, opp2) < 1e-11,
          'Upward cutout at kappa=1.0 must be an exact parallelogram'
        );
      }
    }

    // Verify 100% cutout limit
    const m100 = computeCornerMetrics(50, preset.kappa, 100, 100);
    assert(m100.isFullyCutOut && m100.volume === 0 && m100.faceCount === 0);
    const shell100 = buildHollowedCornerShellInFrame(f0, 50, preset.kappa, 100, 100);
    assert(shell100.isEmpty && shell100.isFullyCutOut && shell100.fillPct === 100);

    // Include exact Case 1 / Case 2 transition boundaries (trimPct = 100 - fillPct => 72% for 28% fill, 40% for 60% fill)
    const trimSweep = [10, 25, 35, 40, 55, 72, 75, 90];

    for (const fillPct of [28, 60, 100]) {
      let prevVol = computeCornerMetrics(50, preset.kappa, fillPct, 0).volume;

      for (const trimPct of trimSweep) {
        const mTrim = computeCornerMetrics(50, preset.kappa, fillPct, trimPct);
        assert(
          mTrim.maxPlanarityError < 1e-11,
          `T-cutout planarity error too high: ${mTrim.maxPlanarityError}`
        );
        assert(
          mTrim.volume > 1e-3,
          `Expected positive volume at kappa=${preset.kappa}, fill=${fillPct}%, trim=${trimPct}%, got ${mTrim.volume}`
        );
        assert(
          mTrim.volume < prevVol - 1e-5,
          `Volume must decrease monotonically as trimPct increases (${mTrim.volume} vs ${prevVol} at trim=${trimPct}%)`
        );
        prevVol = mTrim.volume;

        // Verify white dot V0 and all 3 yellow dots E[0..2] survive, while all 3 blue dots F[0..2] are cut out
        const shell = buildHollowedCornerShellInFrame(
          f0,
          50,
          preset.kappa,
          fillPct,
          trimPct
        );
        assert(shell.isTrimmed && !shell.isFullyCutOut);
        assert.equal(shell.bevelQuads.length, 6, 'Expected 6 parallelogram cutout side walls');
        assert(
          shell.manifoldVertices.some(
            (v, i) => shell.manifoldVertexRoles[i] === 'peak' && dist3(v, solid0.V0) < 1e-11
          ),
          'Center white dot V0 must remain intact'
        );
        for (let k = 0; k < 3; k++) {
          assert(
            shell.manifoldVertices.some(
              (v, i) => shell.manifoldVertexRoles[i] === 'leg' && dist3(v, solid0.E[k]) < 1e-11
            ),
            `Yellow leg dot E[${k}] must remain intact`
          );
          assert(
            shell.manifoldVertices.every((v) => dist3(v, solid0.F[k]) > 1e-3),
            `Blue dot F[${k}] must be cut out when trimPct=${trimPct}%`
          );
        }

        // Verify Euler characteristic V - E + F = 2 on the polygon manifold
        const s = fillPct / 100;
        const w = 1 - trimPct / 100;
        const expectedCase2 = fillPct < 99.99 && s < w - 1e-6;
        assert.equal(
          shell.manifoldVertices.length,
          expectedCase2 ? 26 : 17,
          `Unexpected vertex count at fill=${fillPct}%, trim=${trimPct}%`
        );
        assert.equal(
          mTrim.faceCount,
          expectedCase2 ? 18 : 12,
          `Unexpected face count at fill=${fillPct}%, trim=${trimPct}%`
        );
        assert.equal(
          shell.edgeSegments.length,
          expectedCase2 ? 42 : 27,
          `Unexpected edge count at fill=${fillPct}%, trim=${trimPct}%`
        );
        assert.equal(
          shell.manifoldVertices.length - shell.edgeSegments.length + mTrim.faceCount,
          2,
          'Euler characteristic V - E + F must equal 2'
        );

        // Single print-bed mesh must be 100% 2-manifold watertight & support-free on Z=0
        const tMesh = buildPrintBedVertexMesh(50, preset.kappa, fillPct, trimPct);
        const halfEdges = new Set();
        let signedVol = 0;
        let bedOuterTriCount = 0;
        let bevelTriCount = 0;

        for (let t = 0; t < tMesh.triangles.length; t++) {
          const [ia, ib, ic] = tMesh.triangles[t];
          for (const [u, v] of [
            [ia, ib],
            [ib, ic],
            [ic, ia]
          ]) {
            const k = `${u}->${v}`;
            assert(
              !halfEdges.has(k),
              `Duplicate T-cutout half-edge ${k} in ${preset.name} (fill=${fillPct}%, trim=${trimPct}%)`
            );
            halfEdges.add(k);
          }

          const va = tMesh.vertices[ia];
          const vb = tMesh.vertices[ib];
          const vc = tMesh.vertices[ic];
          assert(va.z >= -1e-12 && vb.z >= -1e-12 && vc.z >= -1e-12);
          signedVol += dot3(va, cross3(vb, vc)) / 6;

          const n = norm3(cross3(sub3(vb, va), sub3(vc, va)));
          const role = tMesh.triangleRoles[t];
          if (
            Math.abs(va.z) < 1e-9 &&
            Math.abs(vb.z) < 1e-9 &&
            Math.abs(vc.z) < 1e-9
          ) {
            assert.equal(role, 'outer', 'Trimmed Z=0 bed face must remain Outer Contact Face A');
            assert(Math.abs(n.z + 1) < 1e-9);
            bedOuterTriCount++;
          }
          if (role === 'cavity') {
            assert(n.z > 0.44, `Trimmed cavity normal must face upward, got nz=${n.z}`);
          }
          if (role === 'bevel') {
            bevelTriCount++;
            if (preset.kappa <= 1.0001) {
              assert(
                n.z > 0.44,
                `Cutout side wall normal must face upward (+Z) for kappa<=1, got nz=${n.z}`
              );
            } else {
              // At ORTHO_KAPPA, cutout walls are exact 90-degree vertical walls (n.z == 0)
              assert(
                n.z >= -1e-9,
                `Cutout side wall normal must be non-overhanging (nz >= 0), got nz=${n.z}`
              );
            }
          }
        }

        for (const k of halfEdges) {
          const [u, v] = k.split('->');
          assert(
            halfEdges.has(`${v}->${u}`),
            `Open T-cutout half-edge ${k} in ${preset.name} (fill=${fillPct}%, trim=${trimPct}%)`
          );
        }

        assert.equal(bedOuterTriCount, 4, 'Expected 4 triangles of Contact Face A L-chevron flat on Z=0');
        assert.equal(bevelTriCount, 12, 'Expected 12 triangles across 6 parallelogram cutout walls');
        assert(
          Math.abs(signedVol - mTrim.volume) < 1e-5,
          `T-cutout signed volume ${signedVol} != metrics volume ${mTrim.volume}`
        );

        // Verify STL & OBJ exports with trimPct
        const binBytes = generateBinarySTL(50, preset.kappa, fillPct, trimPct);
        assert.equal(binBytes.byteLength, 84 + 50 * tMesh.triangles.length);
        const objStr = generateVertexPieceOBJ(50, preset.kappa, fillPct, trimPct);
        assert(objStr.includes('3-Corner Cutout ='));
      }
    }

    // 8c. Verify 2D Unfolded Net L-chevrons, 3 dashed cutout guides, and 6 unfolded cutout side walls
    for (const trimPct of [35, 55, 75]) {
      const tNet = computeUnfoldedNet2D(50, preset.kappa, trimPct);
      assert(tNet.isTrimmed && !tNet.isFullyCutOut);
      assert(tNet.bounds.width > 30 && tNet.bounds.height > 30);
      assert.equal(tNet.outerPolys.length, 3, 'All 3 L-chevron contact faces must be present');
      assert.equal(tNet.innerPolys.length, 3, 'All 3 arm end-caps must be present');
      assert.equal(tNet.cutoutPolys.length, 3, 'Expected 3 upward-parallelogram cutout guides');
      assert.equal(tNet.bevelPolys.length, 6, 'Expected 6 unfolded parallelogram cutout side walls');
    }
    const tNet100 = computeUnfoldedNet2D(50, preset.kappa, 100);
    assert(tNet100.isTrimmed && tNet100.isFullyCutOut && tNet100.cutoutPolys.length === 3);

    // 8d. Verify 4x4 Staggered Grid packing with T-shape pieces
    for (const trimPct of [35, 65]) {
      const tGrid = buildPrintBedGridMesh(
        25,
        preset.kappa,
        28,
        4,
        4,
        DEFAULT_GRID_GAP_MM,
        trimPct
      );
      assert.equal(tGrid.pieceCount, 16);
      let minClr = Infinity;
      for (let i = 0; i < tGrid.pieceHulls2D.length; i++) {
        for (let j = i + 1; j < tGrid.pieceHulls2D.length; j++) {
          const clr = polygonClearance2D(
            tGrid.pieceHulls2D[i],
            tGrid.pieceHulls2D[j]
          );
          assert(
            clr >= DEFAULT_GRID_GAP_MM - 1e-6,
            `T-shape grid overlap in ${preset.name} at trim=${trimPct}%: ${clr} mm`
          );
          if (clr < minClr) minClr = clr;
        }
      }
      assert(Math.abs(minClr - DEFAULT_GRID_GAP_MM) < 1e-4);
    }
  }
}
console.log(
  'Verified: 3-Corner Slide-Off cuts the 3 upward parallelograms from the blue dots F[0..2] into an exact planar, 100% watertight 2-manifold T-shape connecting white dot V0 to yellow dots E[0..2] across solid & hollow shells, print bed, 2D SVG net, and 4x4 grids.\n'
);
console.log('ALL GEOMETRY TESTS PASSED!');
