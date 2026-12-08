/**
 * Rank III (Master of Flowing & Flamboyant Tracery) &
 * Rank IV (Magister of R.W. Billings' Infinity of Design Rose Roundels)
 * Lessons 8–14: Cinquefoils, Carlisle Cathedral Plates, and Billings Roundels XVII–XX.
 */

import {
  pt,
  dist,
  polar,
  midpoint,
  rotatePrimitive,
  cLine,
  cCircle,
  iSeg,
  iCircle,
  iArc,
  steinerFoil,
  generateSymmetryEchoes,
  makeStep,
} from './curriculum-helpers.js';

// 8. Ad Pentagonum Golden Cinquefoil Rose
function buildGoldenCinquefoilLesson() {
  const R = 0.82;
  const O = pt(0, 0, 'O', 'O');
  const N = pt(0, R, 'N', 'N');
  const S = pt(0, -R, 'S', 'S');
  const E = pt(R, 0, 'E', 'E');
  const W = pt(-R, 0, 'W', 'W');

  const qTop = pt(0.5 * R, (Math.sqrt(3) / 2) * R, 'Q₁', 'Q1');
  const qBot = pt(0.5 * R, -(Math.sqrt(3) / 2) * R, 'Q₂', 'Q2');
  const M = pt(0.5 * R, 0, 'M', 'M');
  const radMN = Math.hypot(0.5 * R, R);
  const P = pt(0.5 * R - radMN, 0, 'P', 'P');
  const pentSide = dist(N, P);

  const verts = [0, 1, 2, 3, 4].map((k) => {
    const p = polar(0, 0, R, Math.PI / 2 + (k * 2 * Math.PI) / 5);
    p.label = k === 0 ? 'N' : `V_${k + 1}`;
    p.id = k === 0 ? 'N' : `V${k + 1}`;
    return p;
  });

  // Opposite vertex V3 (234 deg) extended through O gives exact 54 deg ray (36 deg from ON!)
  const Ksq = pt(R, R, 'K_sq', 'Ksq');
  const K5 = pt(R * Math.tan(Math.PI / 5), R, 'K', 'K5'); // (0.7265 R, R)
  const lenKN = K5.x;
  const uDir = { x: -K5.x / Math.hypot(K5.x, K5.y), y: -K5.y / Math.hypot(K5.x, K5.y) };
  const U5 = pt(K5.x + lenKN * uDir.x, K5.y + lenKN * uDir.y, 'U', 'U5');

  const { r: r5, d: d5 } = steinerFoil(R, 5);
  const C1 = pt(0, d5, 'C₁', 'C1');
  const B5 = pt(
    0.5 * (N.x + U5.x) + (Math.sqrt(3) / 2) * (U5.y - N.y),
    0.5 * (N.y + U5.y) - (Math.sqrt(3) / 2) * (U5.x - N.x),
    'B',
    'B5'
  );

  // Cusps on 54 deg and 126 deg rays at distance d5 * cos(36 deg)
  const cuspR = polar(0, 0, d5 * Math.cos(Math.PI / 5), (3 * Math.PI) / 10);
  cuspR.label = 'T₁';
  cuspR.id = 'TR';
  const cuspL = polar(0, 0, d5 * Math.cos(Math.PI / 5), (7 * Math.PI) / 10);
  cuspL.label = 'T₂';
  cuspL.id = 'TL';

  const masterLobe = iArc(C1, cuspR, cuspL, { throughPt: N, order: 2 });
  const lobeEchoes = generateSymmetryEchoes(masterLobe, 5);
  const starEchoes = [0, 1, 2, 3, 4].map((k) => {
    const a1 = Math.PI / 2 + (k * 2 * Math.PI) / 5;
    const a2 = Math.PI / 2 + (((k + 2) % 5) * 2 * Math.PI) / 5;
    const rHub = R - 2 * r5;
    return iSeg(polar(0, 0, rHub, a1), polar(0, 0, rHub, a2), 3);
  });

  return {
    id: 'golden-cinquefoil',
    rank: 3,
    number: 8,
    title: 'The Ad Pentagonum Golden Cinquefoil Rose',
    subtitle: 'Saint-Denis & Orvieto · Ptolemy’s √5 Compass Engine',
    difficulty: 'Master',
    symmetryOrder: 5,
    estimatedMinutes: 6,
    historicalNote:
      'Five-fold roses require the Golden Ratio φ: swinging √5/2·R from a bisected radius constructs the regular pentagon in two strokes, then the Universal Incenter Method packs five tangent lobes.',
    seedPoints: [O, N, E, W, S],
    initialPrimitives: [cLine(W, E), cLine(S, N), iCircle(O, R, 1)],
    steps: [
      makeStep({
        title: 'Bisect Radius OE & Locate Square Corner K_sq',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Radius Midpoint Setup',
        instruction: 'Strike Thin Chalk circles (E, O) and (N, O): (E, O) marks Q₁ and Q₂ on the oculus, while both circles meet at K_sq(R, R).',
        whyItWorks: 'Circle (E, R) simultaneously prepares midpoint M on OE and the horizontal tangent line at N!',
        targets: [cCircle(E, R), cCircle(N, R)],
        landmarks: [qTop, qBot, Ksq],
        highlightPoints: ['E', 'N', 'O'],
      }),
      makeStep({
        title: 'Drop Midpoint M & Erect Top Tangent Line',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Tangent Datum',
        instruction: 'Connect Q₁→Q₂ to bisect OE at M, and draw horizontal tangent N→K_sq across the top of the oculus.',
        whyItWorks: 'M(R/2, 0) is the pivot for Ptolemy’s √5 swing; tangent NK_sq will catch our 36° sector ray.',
        targets: [cLine(qTop, qBot), cLine(N, Ksq)],
        landmarks: [M],
        highlightPoints: ['Q1', 'Q2', 'N', 'Ksq'],
      }),
      makeStep({
        title: 'Swing Ptolemy’s √5 Arc from M through N',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Technique VII · Ad Pentagonum',
        instruction: 'Plant Thin Chalk Compass at M and open to north pole N: notice it crosses horizontal radius OW at golden point P!',
        whyItWorks: 'In right △MON, |MN| = (√5/2)R, so |OP| = ((√5−1)/2)R (the Golden Ratio!) and chord |NP| is the exact pentagon side!',
        targets: [cCircle(M, radMN)],
        landmarks: [P],
        highlightPoints: ['M', 'N', 'P'],
      }),
      makeStep({
        title: 'Step Pentagon Chord |NP| Around the Oculus',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: '72° Division',
        instruction: 'Plant Compass at N and open to P to mark V₂ and V₅ on the oculus; then plant at V₂ through N to mark V₃!',
        whyItWorks: 'Chord |NP| subtends 72° exactly, dividing 360° into five equal Gothic bays.',
        targets: [cCircle(N, pentSide), cCircle(verts[1], pentSide)],
        echoes: [cCircle(verts[4], pentSide)],
        landmarks: [verts[1], verts[2], verts[3], verts[4]],
        highlightPoints: ['N', 'P', 'V2'],
      }),
      makeStep({
        title: 'Project Opposite Spoke V₃ → O to Hit Tangent Corner K',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Technique IV · 36° Sector Wall',
        instruction: 'Draw Thin Chalk line from V₃ straight through O: extending into the top-right, it automatically forms the 36° sector wall and hits tangent NK_sq at K!',
        whyItWorks: 'Since V₃ sits at 234°, ray V₃→O points along 54°—making angle 90° − 54° = 36° = π/5 with ON for free!',
        targets: [cLine(verts[2], O)],
        landmarks: [K5],
        highlightPoints: ['V3', 'O', 'K5'],
      }),
      makeStep({
        title: 'Bisect Tangent Corner ∠OKN to Find Lobe Center C₁',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Universal Incenter Method',
        instruction: 'Strike circle (K, N) to mark U on KO, then strike equal circles (N, U) and (U, N)? Even faster: strike (K, N), then (N, U) and (U, N) to bisect ∠OKN!',
        whyItWorks: 'Equidistant arcs from N and U locate bisector guide B so ray KB bisects ∠OKN.',
        targets: [cCircle(K5, lenKN), cCircle(N, dist(N, U5)), cCircle(U5, dist(N, U5))],
        landmarks: [U5, B5],
        highlightPoints: ['K5', 'N', 'U5'],
      }),
      makeStep({
        title: 'Draw Incenter Bisector & Strike Center Ring',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Steiner 5-Circle Center',
        instruction: 'Draw Thin Chalk bisector line K→B to mark exact lobe center C₁ on ON!',
        whyItWorks: 'By Euclid IV.4, C₁ is equidistant from top tangent NK and 36° sector wall OK!',
        targets: [cLine(K5, B5)],
        echoes: [cCircle(C1, r5), ...generateSymmetryEchoes(cCircle(C1, r5), 5)],
        landmarks: [C1, cuspR, cuspL],
        highlightPoints: ['K5', 'B5', 'C1'],
      }),
      makeStep({
        title: 'Carve the Five-Lobed Golden Cinquefoil & Star Hub',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Cinquefoil Medallion',
        instruction: 'Switch to Bold Ink Compass Arc: plant at C₁ and sweep the outer lobe from T₁ around N to T₂—watch all 5 golden lobes and central pentagram blossom!',
        whyItWorks: 'All five lobes kiss tangentially along the 36° rays and kiss the outer oculus!',
        targets: [masterLobe],
        echoes: [...lobeEchoes, iCircle(O, R - 2 * r5, 2), ...starEchoes],
        highlightPoints: ['C1', 'TR', 'N', 'TL'],
      }),
    ],
  };
}

// 9. Carlisle Plate XIV — Four-Fold Fischblasen Swirling Wheel
function buildCarlisleFischblasenLesson() {
  const R = 0.86;
  const r = R * 0.5;
  const O = pt(0, 0, 'O', 'O');
  const N = pt(0, R, 'N', 'N');
  const E = pt(R, 0, 'E', 'E');
  const S = pt(0, -R, 'S', 'S');
  const W = pt(-R, 0, 'W', 'W');

  const p30 = polar(0, 0, R, Math.PI / 6);
  p30.label = 'Q₁';
  p30.id = 'Q1';
  const p150 = polar(0, 0, R, (5 * Math.PI) / 6);
  p150.label = 'Q₂';
  p150.id = 'Q2';

  const MN = pt(0, r, 'M_N', 'MN');
  const ME = pt(r, 0, 'M_E', 'ME');
  const MS = pt(0, -r, 'M_S', 'MS');
  const MW = pt(-r, 0, 'M_W', 'MW');

  // Leading semicircle of MN: from N(0,R) through (-r, r) to O(0,0)
  const leadN = pt(-r, r);
  const masterSwirl = iArc(MN, N, O, { throughPt: leadN, order: 1 });
  const swirlEchoes = generateSymmetryEchoes(masterSwirl, 4);

  // Tangent eyelet centered at ME(r,0) kissing MS right-semicircle along line ME->MS
  const rEye = ((Math.SQRT2 - 1) / 2) * R;
  const Teye = polar(0, -r, r, Math.PI / 4);
  Teye.label = 'T_e';
  Teye.id = 'Te';
  const masterEye = iCircle(ME, rEye, 2);
  const eyeEchoes = generateSymmetryEchoes(masterEye, 4);

  return {
    id: 'carlisle-fischblasen',
    rank: 3,
    number: 9,
    title: 'Four-Fold Fischblasen Swirling Wheel',
    subtitle: 'Carlisle Cathedral Plate XIV (R.W. Billings, 1842) · Semicircle Gyre',
    difficulty: 'Master',
    symmetryOrder: 4,
    estimatedMinutes: 5,
    plateSlug: 'carlisle-xiv',
    historicalNote:
      'Billings’ Plate XIV reveals the secret behind swirling Late Gothic “fish-bladder” wheels: four ordinary half-radius circles with half of each circle erased!',
    seedPoints: [O, N, E, S, W],
    initialPrimitives: [cLine(W, E), cLine(S, N), iCircle(O, R, 1)],
    steps: [
      makeStep({
        title: 'Bisect Radius ON with One Rim Arc',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Technique VI · Half-Radius Setup',
        instruction: 'Strike Thin Chalk circle (N, O) to mark Q₁ and Q₂ on the oculus, then connect Q₁→Q₂? First strike (N, O)!',
        whyItWorks: 'Chord Q₁Q₂ of a radius-R rim circle crosses ON at exact midpoint M_N(0, R/2).',
        targets: [cCircle(N, R)],
        landmarks: [p30, p150],
        highlightPoints: ['N', 'O'],
      }),
      makeStep({
        title: 'Mark M_N & Transfer R/2 to All Four Spokes',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Cardinal Midpoint Ring',
        instruction: 'Draw Thin Chalk chord Q₁→Q₂ to locate M_N on ON.',
        whyItWorks: 'Once M_N sits at R/2, one central circle transfers that midpoint to all four cardinal axes.',
        targets: [cLine(p150, p30)],
        landmarks: [MN],
        highlightPoints: ['Q1', 'Q2', 'MN'],
      }),
      makeStep({
        title: 'Strike the R/2 Center Ring & Four Overlapping Circles',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Four-Circle Gyre Skeleton',
        instruction: 'Strike center ring (O, M_N) to mark M_E, M_S, M_W, then strike primary circle (M_N, O)—the other three R/2 circles echo onto the floor!',
        whyItWorks: 'Every circle of radius R/2 centered at R/2 simultaneously kisses the outer rim AND passes directly through center O!',
        targets: [cCircle(O, r), cCircle(MN, r)],
        echoes: [cCircle(ME, r), cCircle(MS, r), cCircle(MW, r)],
        landmarks: [ME, MS, MW],
        highlightPoints: ['O', 'MN'],
      }),
      makeStep({
        title: 'Carve the Swirling Fischblasen S-Blades',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Chiral Semicircle Selection',
        instruction: 'Switch to Bold Ink Compass Arc: plant at M_N and sweep ONLY the left semicircle from N (counter-clockwise) down to O—all 4 swirling teardrops ignite!',
        whyItWorks: 'Because the left semicircle of M_N meets the upper semicircle of M_E at 90°, paired opposite blades form continuous S-curves across O!',
        targets: [masterSwirl],
        echoes: swirlEchoes,
        highlightPoints: ['MN', 'N', 'O'],
      }),
      makeStep({
        title: 'Project Line of Centers M_E → M_S for the Inner Eyelet',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Technique V · Tangent Eyelet',
        instruction: 'Switch to Thin Chalk Straightedge and connect M_E to M_S, piercing the lower-right swirl spine at exact tangent point T_e!',
        whyItWorks: 'Along diagonal M_E→M_S (length R/√2), subtracting radius R/2 leaves exact tangent clearance ((√2−1)/2)R!',
        targets: [cLine(ME, MS)],
        landmarks: [Teye],
        highlightPoints: ['ME', 'MS'],
        centerLinks: [{ from: MS, through: Teye, to: ME }],
      }),
      makeStep({
        title: 'Ink the Four Tangent Fischblasen Eyelets',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Complete Carlisle XIV Medallion',
        instruction: 'Switch to Bold Ink Full Circle: plant at M_E and open to T_e—all four tangent eyelets complete Billings’ Carlisle wheel!',
        whyItWorks: 'Each eyelet sits nested inside its teardrop head while kissing the neighboring flame’s back tangentially.',
        targets: [masterEye],
        echoes: eyeEchoes,
        highlightPoints: ['ME', 'Te'],
      }),
    ],
  };
}

// 10. Carlisle Plate III — Circle & Ogee Flowing Ribbon Panel
function buildCarlisleOgeeRibbonLesson() {
  // Square panel [-0.84, 0.84]^2 with central medallion and 4 dual-grid ogee S-ribbons
  const G = 0.84;
  const r = G * 0.5; // 0.42! Central circle radius r = 0.42, dual centers at (+-0.84, +-0.42)?
  // Check exact external tangency!
  // Let central circle be at O(0,0) of radius r = 0.44, and dual concave centers at (+-2r, 0)?
  // Even cleaner: on grid unit u = 0.44:
  // Central circle at O(0,0) with radius u = 0.44.
  // Four dual centers at K1(u, u*sqrt(3)), K2(-u, u*sqrt(3)), K3(-u, -u*sqrt(3)), K4(u, -u*sqrt(3)):
  // Distance |O K1| = 2u! So circle (K1, u) is EXTERNALLY TANGENT to (O, u) at M1(u/2, u*sqrt(3)/2),
  // AND circles (K1, u) and (K2, u) kiss vertically at top apex V_N(0, u*sqrt(3)) — forming a double-ended
  // continuous ogee vesica ("soufflet" / Carlisle Plate III ribbon) wrapping around a central quatrefoil medallion!
  const u = 0.44;
  const h = Math.sqrt(3) * u; // 0.7621
  const O = pt(0, 0, 'O', 'O');
  const E = pt(u, 0, 'E', 'E');
  const W = pt(-u, 0, 'W', 'W');
  const VN = pt(0, h, 'V_N', 'VN');
  const VS = pt(0, -h, 'V_S', 'VS');

  const M1 = pt(0.5 * u, 0.5 * h, 'T₁', 'T1');
  const M2 = pt(-0.5 * u, 0.5 * h, 'T₂', 'T2');
  const M3 = pt(-0.5 * u, -0.5 * h, 'T₃', 'T3');
  const M4 = pt(0.5 * u, -0.5 * h, 'T₄', 'T4');

  const K1 = pt(u, h, 'K₁', 'K1');
  const K2 = pt(-u, h, 'K₂', 'K2');
  const K3 = pt(-u, -h, 'K₃', 'K3');
  const K4 = pt(u, -h, 'K₄', 'K4');

  // Outer flanking circles centered at E_out(2u, 0) and W_out(-2u, 0) of radius u kiss K1, K4 and O!
  const E2 = pt(2 * u, 0, 'C_R', 'CR');
  const W2 = pt(-2 * u, 0, 'C_L', 'CL');
  const TR1 = pt(1.5 * u, 0.5 * h, 'T₅', 'TR1');
  const TR4 = pt(1.5 * u, -0.5 * h, 'T₆', 'TR4');

  // Quatrefoil inside central medallion (O, u)
  const { r: rq, d: dq } = steinerFoil(u, 4);
  const innerQuat = [0, 1, 2, 3].map((k) => {
    const ang = (k * Math.PI) / 2;
    const c = polar(0, 0, dq, ang);
    const rim = polar(0, 0, u, ang);
    const qA = polar(0, 0, dq / Math.SQRT2, ang - Math.PI / 4);
    const qB = polar(0, 0, dq / Math.SQRT2, ang + Math.PI / 4);
    return iArc(c, qA, qB, { throughPt: rim, order: 3 });
  });

  return {
    id: 'carlisle-ogee-ribbon',
    rank: 3,
    number: 10,
    title: 'Carlisle Circle-and-Ogee Flowing Ribbons',
    subtitle: 'Carlisle Cathedral Choir Screen Plate III (Billings, 1842)',
    difficulty: 'Master',
    symmetryOrder: 2,
    estimatedMinutes: 6,
    plateSlug: 'carlisle-iii',
    historicalNote:
      'Billings’ dotted arrows in Plate III show how flowing Decorated ribbons are simply equal-radius circles on dual triangular nodes kissing across collinear lines of centers!',
    seedPoints: [O, E, W],
    initialPrimitives: [cLine(W, E), cLine(pt(0, -0.9), pt(0, 0.9))],
    steps: [
      makeStep({
        title: 'Ink the Central Medallion Circle',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Primary Medallion',
        instruction: 'Switch to Bold Ink Full Circle and strike central medallion (O, E) of radius u.',
        whyItWorks: 'The central quatrefoil medallion acts as the hub around which all four ogee ribbons bend.',
        targets: [iCircle(O, u, 1)],
        highlightPoints: ['O', 'E'],
      }),
      makeStep({
        title: 'Locate Upper & Lower Finial Tips V_N and V_S',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Equilateral Lattice',
        instruction: 'Switch to Thin Chalk Compass: strike circles (E, W) and (W, E) of diameter 2u to mark V_N above and V_S below!',
        whyItWorks: 'Setting |OV_N| = √3·u ensures the upper concave centers sit at exact distance 2u from O.',
        targets: [cCircle(E, 2 * u), cCircle(W, 2 * u)],
        echoes: [cCircle(E, u), cCircle(W, u)],
        landmarks: [VN, VS, M1, M2, M3, M4],
        highlightPoints: ['E', 'W'],
      }),
      makeStep({
        title: 'Project the Four Diagonal Lines of Centers',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Technique V · Billings’ Dotted Arrows',
        instruction: 'Draw Thin Chalk rays O→T₁ (where circle (W, 2u) crossed medallion (O, u)!) and O→T₂.',
        whyItWorks: 'Look! Circle (W, 2u) already intersected (O, u) at exact 60° tangent points T₁ and T₄!',
        targets: [cLine(O, M1), cLine(O, M2)],
        landmarks: [M1, M2, M3, M4],
        highlightPoints: ['O', 'T1', 'T2'],
      }),
      makeStep({
        title: 'Find All Four Concave Ribbon Centers K₁…K₄',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Dual Node Centers',
        instruction: 'Strike Thin Chalk circles (V_N, T₁) and (V_S, T₄) of radius u: they cross the diagonal rays at K₁, K₂, K₃, K₄!',
        whyItWorks: 'Since |OK₁| = 2u = u + u, circle (K₁, u) kisses central medallion (O, u) externally at T₁ and kisses (K₂, u) at V_N!',
        targets: [cCircle(VN, u), cCircle(VS, u)],
        landmarks: [K1, K2, K3, K4],
        highlightPoints: ['VN', 'T1', 'VS', 'T4'],
        centerLinks: [
          { from: O, through: M1, to: K1 },
          { from: O, through: M2, to: K2 },
        ],
      }),
      makeStep({
        title: 'Strike the Concave Ribbon Circles & Flanking Hubs',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Reticulated Web',
        instruction: 'Strike Thin Chalk circle (K₁, V_N) and flanking circle (E, O)? Plant at K₁ through V_N—the sister circles K₂, K₃, K₄ and side hubs C_R, C_L appear!',
        whyItWorks: 'Every single circle in this flowing lattice has the exact same radius u!',
        targets: [cCircle(K1, u)],
        echoes: [cCircle(K2, u), cCircle(K3, u), cCircle(K4, u), cCircle(E2, u), cCircle(W2, u)],
        landmarks: [E2, W2, TR1, TR4],
        highlightPoints: ['K1', 'VN'],
      }),
      makeStep({
        title: 'Ink the Flowing Ogee Ribbons & Central Quatrefoil',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Flowing Decorated Tracery',
        instruction: 'Switch to Bold Ink Compass Arc: plant at K₁ and sweep the concave ribbon from V_N through T₁ to T₅—the full Carlisle ogee panel and central quatrefoil blossom!',
        whyItWorks: 'Equal circles on alternating grid nodes weave seamless S-ribbons around cusped medallions!',
        targets: [iArc(K1, VN, TR1, { throughPt: M1, order: 1 })],
        echoes: [
          iArc(K2, pt(-1.5 * u, 0.5 * h), VN, { throughPt: M2, order: 1 }),
          iArc(K3, VS, pt(-1.5 * u, -0.5 * h), { throughPt: M3, order: 1 }),
          iArc(K4, TR4, VS, { throughPt: M4, order: 1 }),
          iArc(E2, TR4, TR1, { throughPt: E, order: 2 }),
          iArc(W2, pt(-1.5 * u, 0.5 * h), pt(-1.5 * u, -0.5 * h), { throughPt: W, order: 2 }),
          ...innerQuat,
        ],
        highlightPoints: ['K1', 'VN', 'T1', 'TR1'],
      }),
    ],
  };
}

// 11. Billings Rose Roundel XVII — Constant-Radius (R/2) Triskele Star
function buildBillingsXVIILesson() {
  const R = 0.88;
  const r = R * 0.5;
  const O = pt(0, 0, 'O', 'O');
  const N = pt(0, R, 'N', 'N');
  const S = pt(0, -R, 'S', 'S');
  const P1 = polar(0, 0, R, Math.PI / 6);
  P1.label = 'P₁';
  P1.id = 'P1';
  const P2 = polar(0, 0, R, -Math.PI / 6);
  P2.label = 'P₂';
  P2.id = 'P2';
  const P5 = polar(0, 0, R, (-5 * Math.PI) / 6);
  P5.label = 'P₅';
  P5.id = 'P5';
  const P6 = polar(0, 0, R, (5 * Math.PI) / 6);
  P6.label = 'P₆';
  P6.id = 'P6';

  const C1 = pt(0, r, 'C₁', 'C1');
  const C2 = polar(0, 0, r, -Math.PI / 6);
  C2.label = 'C₂';
  C2.id = 'C2';
  const C3 = polar(0, 0, r, (-5 * Math.PI) / 6);
  C3.label = 'C₃';
  C3.id = 'C3';

  const D3 = polar(0, 0, r, Math.PI / 6);
  D3.label = 'D₁';
  D3.id = 'D1';
  const D2 = polar(0, 0, r, (5 * Math.PI) / 6);
  D2.label = 'D₂';
  D2.id = 'D2';
  const D1 = pt(0, -r, 'D₃', 'D3');

  // Triple concurrency point J1 = ((sqrt3/2)*r, 1.5*r) where (C1,r), (N,r), and (P1,r) ALL meet!
  const J1 = pt((Math.sqrt(3) / 2) * r, 1.5 * r, 'J₁', 'J1');
  const J1L = pt(-(Math.sqrt(3) / 2) * r, 1.5 * r, 'J₂', 'J2');

  const primArc1 = iCircle(C1, r, 2);
  const primEchoes = generateSymmetryEchoes(primArc1, 3);

  const starArcA = iArc(N, C1, J1, { order: 2 });
  const starArcB = iArc(P1, D3, J1, { order: 2 });
  const starArcAL = iArc(N, J1L, C1, { order: 2 });
  const starArcBL = iArc(P6, J1L, D2, { order: 2 });

  return {
    id: 'billings-xvii',
    rank: 4,
    number: 11,
    title: 'Billings Roundel XVII · Constant-Radius Star Rose',
    subtitle: 'The Infinity of Geometric Design (1849) · Single R/2 Compass Opening',
    difficulty: 'Magister',
    symmetryOrder: 3,
    estimatedMinutes: 6,
    plateSlug: 'billings-xvii-xviii',
    historicalNote:
      'Billings marveled: “The curves 4 to 8 are all of one radius, that of the primary circles.” Once your compass is set to R/2, NEVER change its opening—it weaves the entire Flamboyant star!',
    seedPoints: [O, N, S],
    initialPrimitives: [cLine(S, N), iCircle(O, R, 1)],
    steps: [
      makeStep({
        title: 'Step Six 60° Rim Points Around the Oculus',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Technique I · 6-Fold Spokes',
        instruction: 'Strike Thin Chalk circles (N, O) and (S, O) of radius R to mark P₁, P₂, P₅, P₆ around the rim.',
        whyItWorks: 'Six 60° rim points split into three primary axes (N, P₂, P₅) and three dual lens axes (P₁, S, P₆).',
        targets: [cCircle(N, R), cCircle(S, R)],
        echoes: [cLine(P5, P1), cLine(P6, P2)],
        landmarks: [P1, P2, P5, P6],
        highlightPoints: ['N', 'S', 'O'],
      }),
      makeStep({
        title: 'Bisect ON & Strike the R/2 Center Ring',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Technique VI · Half-Radius Ring',
        instruction: 'Draw Thin Chalk chord P₆→P₁ to locate C₁(0, R/2) on ON.',
        whyItWorks: 'Since sin(30°) = 1/2, horizontal chord P₆P₁ cuts ON at exact half-radius R/2!',
        targets: [cLine(P6, P1)],
        landmarks: [C1],
        highlightPoints: ['P6', 'P1', 'C1'],
      }),
      makeStep({
        title: 'Transfer R/2 Around All Six Spokes',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Lock Your Dividers to R/2!',
        instruction: 'Strike Thin Chalk circle (O, C₁) of radius R/2 (Tip: press [L] after or click Lock Radius to hold R/2!).',
        whyItWorks: 'This single ring marks the three primary centers C₁, C₂, C₃ AND their three pairwise lens tips D₁, D₂, D₃!',
        targets: [cCircle(O, r)],
        landmarks: [C2, C3, D3, D2, D1],
        highlightPoints: ['O', 'C1'],
      }),
      makeStep({
        title: 'Ink the Three Primary Overlapping R/2 Circles',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Billings Foundation I',
        instruction: 'Switch to Bold Ink Full Circle: plant at C₁ and open to O (radius R/2)—all three primary 120° circles lock into place!',
        whyItWorks: 'Notice how the three circles concur at O and intersect pairwise right at D₁, D₂, D₃!',
        targets: [primArc1],
        echoes: primEchoes,
        highlightPoints: ['C1', 'O', 'D1', 'D2'],
      }),
      makeStep({
        title: 'Strike Unchanged R/2 Rim Circles from N and P₁',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Triple Concurrency J₁',
        instruction: 'Switch to Thin Chalk Compass: keeping radius R/2, strike (N, C₁) and (P₁, D₁)—watch them meet primary circle C₁ at the EXACT same triple point J₁!',
        whyItWorks: 'Because N C₁ D₁ P₁ forms a 60°-120° rhombus of side R/2, a third equilateral vertex J₁ sits at exact distance R/2 from N, P₁, and C₁!',
        targets: [cCircle(N, r), cCircle(P1, r)],
        echoes: [cCircle(P6, r), cCircle(P2, r), cCircle(S, r), cCircle(P5, r)],
        landmarks: [J1, J1L],
        highlightPoints: ['N', 'C1', 'P1', 'D1', 'J1'],
      }),
      makeStep({
        title: 'Carve the Constant-Radius Star Ribbons',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Billings Design XVII Complete',
        instruction: 'Switch to Bold Ink Compass Arc: strike (N: C₁→J₁) and (P₁: D₁→J₁)—watch all 12 interlocking star ribs blossom around the rose!',
        whyItWorks: 'Every single arc in this intricate Flamboyant rose roundel was drawn without ever changing your R/2 compass opening!',
        targets: [starArcA, starArcB],
        echoes: [
          ...generateSymmetryEchoes(starArcA, 3),
          ...generateSymmetryEchoes(starArcB, 3),
          starArcAL,
          ...generateSymmetryEchoes(starArcAL, 3),
          starArcBL,
          ...generateSymmetryEchoes(starArcBL, 3),
        ],
        highlightPoints: ['N', 'C1', 'J1', 'P1', 'D1'],
      }),
    ],
  };
}

// 12. Billings Rose Roundel XVIII — Cordiform Heart & Apollonian R/5 Rose
function buildBillingsXVIIILesson() {
  const R = 0.88;
  const r = R * 0.5;
  const O = pt(0, 0, 'O', 'O');
  const N = pt(0, R, 'N', 'N');
  const S = pt(0, -R, 'S', 'S');
  const P1 = polar(0, 0, R, Math.PI / 6);
  P1.label = 'P₁';
  P1.id = 'P1';
  const P2 = polar(0, 0, R, -Math.PI / 6);
  P2.label = 'P₂';
  P2.id = 'P2';
  const P5 = polar(0, 0, R, (-5 * Math.PI) / 6);
  P5.label = 'P₅';
  P5.id = 'P5';
  const P6 = polar(0, 0, R, (5 * Math.PI) / 6);
  P6.label = 'P₆';
  P6.id = 'P6';

  const C1 = pt(0, r, 'C₁', 'C1');
  const C2 = polar(0, 0, r, -Math.PI / 6);
  C2.label = 'C₂';
  C2.id = 'C2';
  const C3 = polar(0, 0, r, (-5 * Math.PI) / 6);
  C3.label = 'C₃';
  C3.id = 'C3';
  const D1 = polar(0, 0, r, Math.PI / 6);
  D1.label = 'D₁';
  D1.id = 'D1';

  // Central lens eyelet: line C1->C2 crosses OD1 at M_lens (distance r/2 = R/4)
  const Mlens = polar(0, 0, 0.5 * r, Math.PI / 6);
  Mlens.label = 'M_L';
  Mlens.id = 'ML';
  const rLens = (1 - Math.sqrt(3) / 2) * r;
  // Tangent point on (C1, r) along ray C1->Mlens (which is ray C1->C2, angle -60 deg!)
  const Tlens = polar(C1.x, C1.y, r, -Math.PI / 3);
  Tlens.label = 'T_L';
  Tlens.id = 'TL';

  // Exact R/5 Apollonian spandrel circle via Line(P6, Mlens) crossing ON at y = 0.2*R!
  const Tfifth = pt(0, 0.2 * R, 'T₅', 'T5');
  const rSp = 0.2 * R;
  const Csp = polar(0, 0, 0.8 * R, Math.PI / 6);
  Csp.label = 'C_sp';
  Csp.id = 'Csp';

  // Upper crown circle inside C1: center at (0, 0.75*R) = midpoint(C1, N), radius R/4!
  const Mcrown = pt(0, 0.75 * R, 'M_c', 'Mc');

  const lensCircle = iCircle(Mlens, rLens, 3);
  const spCircle = iCircle(Csp, rSp, 2);
  const crownCircle = iCircle(Mcrown, 0.25 * R, 2);

  return {
    id: 'billings-xviii',
    rank: 4,
    number: 12,
    title: 'Billings Roundel XVIII · Apollonian Heart & Eyelet Rose',
    subtitle: 'The Infinity of Geometric Design (1849) · Exact R/5 Spandrel Packing',
    difficulty: 'Magister',
    symmetryOrder: 3,
    estimatedMinutes: 7,
    plateSlug: 'billings-xvii-xviii',
    historicalNote:
      'On the exact same 3-circle R/2 skeleton as Roundel XVII, Billings tucked tangent eyelet rings into every central petal, crown pocket, and outer spandrel—whose exact radius turns out to be R/5!',
    seedPoints: [O, N, S, P1, P2, P5, P6, C1, C2, C3, D1],
    initialPrimitives: [
      cLine(S, N),
      cLine(P5, P1),
      cLine(P6, P2),
      cCircle(O, r),
      iCircle(O, R, 1),
      iCircle(C1, r, 1),
      iCircle(C2, r, 1),
      iCircle(C3, r, 1),
    ],
    steps: [
      makeStep({
        title: 'Bisect the Central Petal via Line of Centers C₁ → C₂',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Technique V · Lens Incenter',
        instruction: 'With Thin Chalk Straightedge, connect primary centers C₁ and C₂: it crosses spoke OP₁ at M_L and pierces circle C₁ at tangent point T_L!',
        whyItWorks: 'Line C₁C₂ is the perpendicular symmetry axis of lens OD₁, giving both center M_L and exact tangent point T_L in one stroke!',
        targets: [cLine(C1, C2)],
        landmarks: [Mlens, Tlens],
        highlightPoints: ['C1', 'C2', 'ML', 'TL'],
        centerLinks: [{ from: C1, through: Tlens, to: Mlens }],
      }),
      makeStep({
        title: 'Ink the Three Inner Petal Eyelets',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Central Triskele Eyelets',
        instruction: 'Switch to Bold Ink Full Circle: plant at M_L and open to T_L—all three central lens eyelets lock tangentially inside the petals!',
        whyItWorks: 'Radius (1 − √3/2)·(R/2) kisses both overlapping R/2 circles cleanly.',
        targets: [lensCircle],
        echoes: generateSymmetryEchoes(lensCircle, 3),
        highlightPoints: ['ML', 'TL'],
      }),
      makeStep({
        title: 'Construct Exact R/5 via the 4:1 Lever Chord P₆ → M_L',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Apollonian R/5 Ratio',
        instruction: 'Switch to Thin Chalk Straightedge and connect rim point P₆ straight through M_L: it crosses ON at exact T₅ (0, R/5)!',
        whyItWorks: 'P₆ sits 4 units left of ON (−√3/2 R) while M_L sits 1 unit right (+√3/8 R), dividing height into exact fifths: y = R/5!',
        targets: [cLine(P6, Mlens)],
        landmarks: [Tfifth],
        highlightPoints: ['P6', 'ML', 'T5'],
      }),
      makeStep({
        title: 'Step R/5 Inward from P₁ to Locate Spandrel Center C_sp',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Descartes Circle Tangency',
        instruction: 'First strike circle (O, T₅) of radius R/5, then lock radius [L] (or measure R/5) and strike (P₁, R/5) to mark C_sp at 0.8R on OP₁!',
        whyItWorks: 'At d = 4/5 R and r = 1/5 R, C_sp satisfies (0.8)² + (0.5)² − 2(0.8)(0.5)cos60° = 0.49 = (0.5 + 0.2)²—exact triple tangency!',
        targets: [cCircle(O, rSp), cCircle(P1, rSp)],
        landmarks: [Csp],
        highlightPoints: ['O', 'T5', 'P1', 'Csp'],
      }),
      makeStep({
        title: 'Locate the Crown Medallion Center M_c (3R/4)',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Crown Bisection',
        instruction: 'Bisect upper segment C₁N by striking Thin Chalk circles (C₁, N) and (N, C₁), then connect their intersections? Just strike (C₁, N) and (N, C₁) (radius R/2—already on C₁! Just strike (N, C₁)!).',
        whyItWorks: 'Circle (C₁, R/2) is already on the slab! Striking (N, C₁) intersects it at J₁ and J₂, whose midpoint on ON is M_c(0, 3R/4)!',
        targets: [cCircle(N, r)],
        echoes: [cLine(pt(-(Math.sqrt(3) / 2) * r, 1.5 * r), pt((Math.sqrt(3) / 2) * r, 1.5 * r))],
        landmarks: [Mcrown],
        highlightPoints: ['N', 'C1', 'Mc'],
      }),
      makeStep({
        title: 'Ink the Apollonian Spandrel & Crown Medallions',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Billings Design XVIII Complete',
        instruction: 'Switch to Bold Ink Full Circle: ink spandrel circle (C_sp, P₁) and crown circle (M_c, N)—completing Billings’ entire 12-eyelet rose!',
        whyItWorks: 'Every pocket of the 3-circle foundation is now packed with exact tangent stone rings.',
        targets: [spCircle, crownCircle],
        echoes: [
          ...generateSymmetryEchoes(spCircle, 3),
          ...generateSymmetryEchoes(crownCircle, 3),
        ],
        highlightPoints: ['Csp', 'P1', 'Mc', 'N'],
      }),
    ],
  };
}

// 13. Billings Rose Roundel XIX — Packed (2*sqrt3 - 3)R Trefoil Triskele Rose
function buildBillingsXIXLesson() {
  const R = 0.8;
  const { r: r3, d: d3, innerEyeR } = steinerFoil(R, 3); // r3 ≈ 0.4641 R, d3 ≈ 0.5359 R

  const O = pt(0, 0, 'O', 'O');
  const N = pt(0, R, 'N', 'N');
  const S = pt(0, -R, 'S', 'S');
  const Q1 = polar(0, 0, R, Math.PI / 6);
  Q1.label = 'Q₁';
  Q1.id = 'Q1';
  const P2 = polar(0, 0, R, -Math.PI / 6);
  P2.label = 'P₂';
  P2.id = 'P2';
  const P5 = polar(0, 0, R, (-5 * Math.PI) / 6);
  P5.label = 'P₅';
  P5.id = 'P5';
  const Q2 = polar(0, 0, R, (5 * Math.PI) / 6);
  Q2.label = 'Q₂';
  Q2.id = 'Q2';

  // Thales Shortcut! Circle (Q1, R) crosses extended ray O->Q1 at K(sqrt3*R, R) because |OK| = 2R!
  const K = pt(Math.sqrt(3) * R, R, 'K', 'K');
  // Circle (K, Q1) has radius R and crosses tangent KN at Wtan((sqrt3 - 1)R, R)
  const Wtan = pt((Math.sqrt(3) - 1) * R, R, 'W_t', 'Wt');
  const Bbis = pt(
    0.5 * (Q1.x + Wtan.x) + (Math.sqrt(3) / 2) * (Wtan.y - Q1.y),
    0.5 * (Q1.y + Wtan.y) - (Math.sqrt(3) / 2) * (Wtan.x - Q1.x),
    'B',
    'Bbis'
  );

  const C1 = pt(0, d3, 'C₁', 'C1');
  const C2 = polar(0, 0, d3, -Math.PI / 6);
  C2.label = 'C₂';
  C2.id = 'C2';
  const C3 = polar(0, 0, d3, (-5 * Math.PI) / 6);
  C3.label = 'C₃';
  C3.id = 'C3';

  // Mutual tangency points between the 3 packed circles lie on rays 30°, 150°, -90° at distance d3*cos(60°) = d3/2
  const T12 = polar(0, 0, 0.5 * d3, Math.PI / 6);
  T12.label = 'T₁';
  T12.id = 'T12';
  const T31 = polar(0, 0, 0.5 * d3, (5 * Math.PI) / 6);
  T31.label = 'T₂';
  T31.id = 'T31';

  // Internal triskele rib inside C1: arc centered at Q2 (or Q1) sweeping from N through C1!
  // Check |Q1 N| = R (since Q1 is at 30 deg, N is at 90 deg -> 60 deg apart -> |Q1 N| = R!).
  // Where else does circle (Q1, R) cross (C1, r3)?
  // It passes through N(0, R) AND O(0,0)! So inside (C1, r3), arc of (Q1, R) sweeps smoothly from N down to the inner rim of C1!
  // Wait: (C1, r3) has bottom point y_bot = d3 - r3 = innerEyeR ≈ 0.0718 R, while (Q1, R) passes from N(0,R) down to O(0,0),
  // so (Q1, R) enters (C1, r3) at N and exits (C1, r3) at exact intersection I_exit!
  // Let's compute exact intersection of (Q1, R) and (C1, r3) besides N(0, R):
  // Reflect N(0, R) across line of centers C1 -> Q1!
  const dxCQ = Q1.x - C1.x;
  const dyCQ = Q1.y - C1.y;
  const lenCQ2 = dxCQ * dxCQ + dyCQ * dyCQ;
  const dotN = (N.x - C1.x) * dxCQ + (N.y - C1.y) * dyCQ;
  const projX = C1.x + (dotN / lenCQ2) * dxCQ;
  const projY = C1.y + (dotN / lenCQ2) * dyCQ;
  const Iexit = pt(2 * projX - N.x, 2 * projY - N.y, 'I₁', 'I1');

  const triskeleRib = iArc(Q1, N, Iexit, { order: 2 });
  const packed1 = iCircle(C1, r3, 1);

  return {
    id: 'billings-xix',
    rank: 4,
    number: 13,
    title: 'Billings Roundel XIX · Packed Trefoil Triskele Rose',
    subtitle: 'The Infinity of Geometric Design (1849) · (2√3 − 3)R Steiner Packing',
    difficulty: 'Magister',
    symmetryOrder: 3,
    estimatedMinutes: 7,
    plateSlug: 'billings-xix-xx',
    historicalNote:
      'Billings’ Foundation II packs three large tangent circles inside the oculus via the 60° Thales Tangent Shortcut, then carves swirling triskele ribs across every lobe!',
    seedPoints: [O, N, S, Q1, P2, P5, Q2],
    initialPrimitives: [
      cLine(S, N),
      cLine(P5, Q1),
      cLine(Q2, P2),
      iCircle(O, R, 1),
    ],
    steps: [
      makeStep({
        title: 'Thales’ One-Click Tangent Corner K',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Technique IV · 60° Thales Shortcut',
        instruction: 'Strike Thin Chalk circle (Q₁, O) of radius R: where it hits extended 30° spoke OQ₁ outside the rim is exact tangent corner K!',
        whyItWorks: 'Since |OQ₁| = |Q₁K| = R, |OK| = 2R in a 30°-60°-90° triangle—making NK automatically perpendicular (tangent!) to ON at N!',
        targets: [cCircle(Q1, R)],
        landmarks: [K],
        highlightPoints: ['Q1', 'O', 'K'],
      }),
      makeStep({
        title: 'Draw Top Tangent Line N → K',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Rim Tangent',
        instruction: 'Connect north pole N to corner K with Thin Chalk Straightedge.',
        whyItWorks: 'Triangle △OKN traps the top 60° half-sector; its angle bisector at K will pinpoint C₁.',
        targets: [cLine(N, K)],
        highlightPoints: ['N', 'K'],
      }),
      makeStep({
        title: 'Bisect ∠OKN to Pinpoint Exact Radius (2√3 − 3)R',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Universal Incenter Method',
        instruction: 'Strike circle (K, Q₁) to mark W_t on KN, then strike equal arcs (Q₁, W_t) and (W_t, Q₁) to locate bisector guide B.',
        whyItWorks: 'Since |KQ₁| = |KW_t| = R, equal circles from Q₁ and W_t bisect the 30° corner ∠OKN into 15°!',
        targets: [cCircle(K, R), cCircle(Q1, dist(Q1, Wtan)), cCircle(Wtan, dist(Q1, Wtan))],
        landmarks: [Wtan, Bbis],
        highlightPoints: ['K', 'Q1', 'Wt'],
      }),
      makeStep({
        title: 'Draw Bisector K → B to Locate Packed Center C₁',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Steiner Trefoil Center',
        instruction: 'Draw Thin Chalk Straightedge line K→B, intersecting ON at exact center C₁!',
        whyItWorks: '|NC₁| = √3·R · tan(15°) = (2√3 − 3)R ≈ 0.4641R—guaranteed tangent to the rim AND both sister circles!',
        targets: [cLine(K, Bbis)],
        landmarks: [C1],
        highlightPoints: ['K', 'Bbis', 'C1'],
      }),
      makeStep({
        title: 'Ink the Three Mutually-Tangent Primary Circles',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Billings Foundation II',
        instruction: 'Switch to Bold Ink Full Circle: plant at C₁ and open to N—all three (2√3 − 3)R circles pack tightly inside the oculus!',
        whyItWorks: 'Watch all three circles kiss each other along the 30°, 150°, and −90° rays while kissing the outer stone rim!',
        targets: [packed1],
        echoes: [
          ...generateSymmetryEchoes(packed1, 3),
          iCircle(O, innerEyeR, 3),
        ],
        landmarks: [C2, C3, T12, T31, Iexit],
        highlightPoints: ['C1', 'N'],
      }),
      makeStep({
        title: 'Carve the Swirling Triskele Ribs Across Every Lobe',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Billings Design XIX Complete',
        instruction: 'Switch to Bold Ink Compass Arc: plant at Q₁ and sweep along your earlier R-circle from N down to I₁ on circle C₁—all three triskele flames and spandrel arches blossom!',
        whyItWorks: 'Sweeping R-arcs from the 60° rim pins slices every packed circle into dynamic Flamboyant leaf compartments!',
        targets: [triskeleRib],
        echoes: [
          ...generateSymmetryEchoes(triskeleRib, 3),
          iArc(Q2, Iexit, T31, { order: 3 }),
          ...generateSymmetryEchoes(iArc(Q2, Iexit, T31, { order: 3 }), 3),
        ],
        highlightPoints: ['Q1', 'N', 'I1'],
      }),
    ],
  };
}

// 14. Billings Rose Roundel XX — Twin Fischblasen Yin-Yang Rose
function buildBillingsXXLesson() {
  const R = 0.84;
  const { r: r3, d: d3, innerEyeR } = steinerFoil(R, 3);
  const O = pt(0, 0, 'O', 'O');
  const N = pt(0, R, 'N', 'N');
  const S = pt(0, -R, 'S', 'S');
  const Q1 = polar(0, 0, R, Math.PI / 6);
  const P2 = polar(0, 0, R, -Math.PI / 6);
  const P5 = polar(0, 0, R, (-5 * Math.PI) / 6);
  const Q2 = polar(0, 0, R, (5 * Math.PI) / 6);

  const C1 = pt(0, d3, 'C₁', 'C1');
  const C2 = polar(0, 0, d3, -Math.PI / 6);
  C2.label = 'C₂';
  C2.id = 'C2';
  const C3 = polar(0, 0, d3, (-5 * Math.PI) / 6);
  C3.label = 'C₃';
  C3.id = 'C3';

  // Horizontal diameter of top packed circle C1: W1(-r3, d3) to E1(+r3, d3)
  // Wait: how do we get horizontal line y = d3 cleanly? Connect Q2_sameY or strike equal arcs from N and HubTop(0, d3 - r3)!
  const hubTop = pt(0, d3 - r3, 'H₁', 'H1'); // bottom of circle C1 on ON!
  const E1 = pt(r3, d3, 'E₁', 'E1');
  const W1 = pt(-r3, d3, 'W₁', 'W1');

  // Bisect W1->C1 and C1->E1 at A_L(-r3/2, d3) and A_R(+r3/2, d3), sub-radius rs = r3 / 2!
  const rs = r3 * 0.5;
  const AL = pt(-rs, d3, 'A_L', 'AL');
  const AR = pt(rs, d3, 'A_R', 'AR');

  const vNTop = pt(0.5 * r3, d3 + (Math.sqrt(3) / 2) * r3, 'V_a', 'Va');
  const vNBot = pt(0.5 * r3, d3 - (Math.sqrt(3) / 2) * r3, 'V_b', 'Vb');

  // S-curve yin-yang inside C1: upper half of AL (W1 -> up -> C1) + lower half of AR (C1 -> down -> E1)!
  const sCurveLeft = iArc(AL, C1, W1, { throughPt: pt(-rs, d3 + rs), order: 2 });
  const sCurveRight = iArc(AR, C1, E1, { throughPt: pt(rs, d3 - rs), order: 2 });

  // Also vertical yin-yang or secondary eyelet inside each half (r = rs/2 = r3/4)
  const eyeL = iCircle(AL, rs * 0.45, 3);
  const eyeR = iCircle(AR, rs * 0.45, 3);

  // Outer spandrel circle tangent to (O, R) and both packed circles!
  // Let's compute exact Apollonian spandrel radius r_sp3 along ray 30°:
  // (R - r_sp)^2 + d3^2 - 2*(R - r_sp)*d3*cos(60°) = (r3 + r_sp)^2, where d3 = R - r3:
  // Solve: (R - r_sp)^2 + d3^2 - d3*(R - r_sp) = r3^2 + 2*r3*r_sp + r_sp^2
  // => R^2 - 2R*r_sp + d3^2 - d3*R + d3*r_sp = r3^2 + 2*r3*r_sp
  // => R^2 + d3^2 - d3*R - r3^2 = r_sp * (2R - d3 + 2*r3) = r_sp * (R + 3*r3)
  const numSp = R * R + d3 * d3 - d3 * R - r3 * r3;
  const rSp3 = numSp / (R + 3 * r3);
  const spandrel1 = iCircle(polar(0, 0, R - rSp3, Math.PI / 6), rSp3, 2);

  return {
    id: 'billings-xx',
    rank: 4,
    number: 14,
    title: 'Billings Roundel XX · Twin Fischblasen Yin-Yang Rose',
    subtitle: 'The Infinity of Geometric Design (1849) · Subdivided Ogee Medallions',
    difficulty: 'Magister',
    symmetryOrder: 3,
    estimatedMinutes: 6,
    plateSlug: 'billings-xix-xx',
    historicalNote:
      'In Roundel XX, Billings takes the three packed circles from XIX and splits each circle internally along an S-curve of two half-diameter sub-circles (r_a + r_b = r₃), birthing six swirling flames!',
    seedPoints: [O, N, S, C1, C2, C3, hubTop],
    initialPrimitives: [
      cLine(S, N),
      cLine(P5, Q1),
      cLine(Q2, P2),
      iCircle(O, R, 1),
      iCircle(C1, r3, 1),
      iCircle(C2, r3, 1),
      iCircle(C3, r3, 1),
      iCircle(O, innerEyeR, 2),
    ],
    steps: [
      makeStep({
        title: 'Erect the Horizontal Diameter of Top Circle C₁',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Perpendicular Diameter',
        instruction: 'Strike Thin Chalk circles (N, H₁) and (H₁, N) across vertical diameter H₁N of top lobe C₁.',
        whyItWorks: 'Equidistant arcs from poles N and H₁ bisect H₁N perpendicularly right through center C₁!',
        targets: [cCircle(N, 2 * r3), cCircle(hubTop, 2 * r3)],
        landmarks: [
          pt(Math.sqrt(3) * r3, d3, 'V_E', 'VE'),
          pt(-Math.sqrt(3) * r3, d3, 'V_W', 'VW'),
        ],
        highlightPoints: ['N', 'H1'],
      }),
      makeStep({
        title: 'Scribe Diameter W₁ → E₁ Across Circle C₁',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Lobe Axis',
        instruction: 'Connect V_W and V_E with Thin Chalk Straightedge to mark W₁ and E₁ on circle C₁.',
        whyItWorks: 'Any two circles centered on diameter W₁E₁ whose radii sum to r₃ will form a smooth S-curve inside C₁!',
        targets: [cLine(pt(-Math.sqrt(3) * r3, d3), pt(Math.sqrt(3) * r3, d3))],
        landmarks: [W1, E1],
        highlightPoints: ['VW', 'VE', 'W1', 'E1'],
      }),
      makeStep({
        title: 'Bisect Both Half-Diameters at A_L and A_R',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Technique V · Internal + External Tangency',
        instruction: 'Strike Thin Chalk circle (E₁, C₁) (marking V_a and V_b on C₁), then strike (W₁, C₁) on the left!',
        whyItWorks: 'Chords across (E₁, r₃) and (W₁, r₃) bisect C₁E₁ and W₁C₁ at A_R and A_L.',
        targets: [cCircle(E1, r3), cCircle(W1, r3)],
        landmarks: [vNTop, vNBot],
        highlightPoints: ['E1', 'W1', 'C1'],
      }),
      makeStep({
        title: 'Drop Sub-Centers A_R & A_L and Strike Twin Sub-Circles',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Sub-Medallion Pair',
        instruction: 'Connect V_a→V_b to mark A_R on C₁E₁ (A_L and both r₃/2 sub-circles echo across the lobe!).',
        whyItWorks: 'Look at collinearity: W₁—A_L—C₁—A_R—E₁ all sit on one straightedge line—guaranteeing triple G¹ tangency!',
        targets: [cLine(vNTop, vNBot)],
        echoes: [cCircle(AL, rs), cCircle(AR, rs)],
        landmarks: [AR, AL],
        highlightPoints: ['Va', 'Vb', 'AL', 'AR'],
        centerLinks: [{ from: AL, through: C1, to: AR }],
      }),
      makeStep({
        title: 'Carve the Swirling Twin-Fischblasen Yin-Yang Flames',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Billings Design XX Complete',
        instruction: 'Switch to Bold Ink Compass Arc: ink the upper semicircle (A_L: W₁→C₁) and the lower semicircle (A_R: C₁→E₁)—all six yin-yang flames & spandrel medallions blossom!',
        whyItWorks: 'Convex upper arc A_L inflects smoothly across C₁ into concave lower arc A_R while kissing the outer C₁ ring at W₁ and E₁!',
        targets: [sCurveLeft, sCurveRight],
        echoes: [
          ...generateSymmetryEchoes(sCurveLeft, 3),
          ...generateSymmetryEchoes(sCurveRight, 3),
          eyeL,
          ...generateSymmetryEchoes(eyeL, 3),
          eyeR,
          ...generateSymmetryEchoes(eyeR, 3),
          spandrel1,
          ...generateSymmetryEchoes(spandrel1, 3),
        ],
        highlightPoints: ['AL', 'W1', 'C1', 'AR', 'E1'],
      }),
    ],
  };
}

export const FLAMBOYANT_LESSONS = [
  buildGoldenCinquefoilLesson(),
  buildCarlisleFischblasenLesson(),
  buildCarlisleOgeeRibbonLesson(),
  buildBillingsXVIILesson(),
  buildBillingsXVIIILesson(),
  buildBillingsXIXLesson(),
  buildBillingsXXLesson(),
];
