/**
 * Rank I (Apprentice of the Cord) & Rank II (Journeyman of Foils & Bar Tracery)
 * Lessons 1–7: Foundational Gothic Arches, Foils, Circle Packing & Reims Bar Tracery.
 */

import {
  pt,
  polar,
  midpoint,
  cLine,
  cCircle,
  iSeg,
  iCircle,
  iArc,
  generateSymmetryEchoes,
  makeStep,
} from './curriculum-helpers.js';

// 1. Vesica Piscis & Equilateral Pointed Arch
function buildVesicaLesson() {
  const y0 = -0.46;
  const half = 0.6;
  const S = half * 2;
  const h = (Math.sqrt(3) / 2) * S;
  const A = pt(-half, y0, 'A', 'A');
  const B = pt(half, y0, 'B', 'B');
  const V = pt(0, y0 + h, 'V', 'V');
  const Vp = pt(0, y0 - h, 'V′', 'Vp');
  const O = pt(0, y0, 'O', 'O');

  return {
    id: 'vesica-equilateral',
    rank: 1,
    number: 1,
    title: 'The Vesica Piscis & Pointed Equilateral Arch',
    subtitle: 'Euclid Prop. I.1 · High Gothic Nave Arcade (Chartres & Amiens)',
    difficulty: 'Apprentice',
    symmetryOrder: 1,
    estimatedMinutes: 3,
    historicalNote:
      'Every Gothic tracing floor begins here: from a single unmeasured span AB, two equal circles birth both the perpendicular axis and the iconic High Gothic pointed arch.',
    seedPoints: [A, B],
    initialPrimitives: [],
    steps: [
      makeStep({
        title: 'Scribe the Springing Line',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Baseline Datum',
        instruction: 'Select Thin Chalk [1] + Straightedge, then click pins A and B to scribe the horizontal springing line.',
        whyItWorks: 'All medieval proportions flow from a single clear opening AB between stone jambs.',
        targets: [cLine(A, B)],
        highlightPoints: ['A', 'B'],
      }),
      makeStep({
        title: 'Strike the Twin Vesica Circles',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Technique I · Ad Triangulum',
        instruction: 'With Thin Chalk + Compass, strike a circle centered at A through B, and a second circle centered at B through A.',
        whyItWorks: 'Because both circles share radius R = |AB|, their intersections V and V′ sit at distance R from both jambs.',
        targets: [cCircle(A, B), cCircle(B, A)],
        landmarks: [V, Vp],
        highlightPoints: ['A', 'B'],
      }),
      makeStep({
        title: 'Drop the Perpendicular Axis',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Perpendicular Bisector',
        instruction: 'Lay your Straightedge through upper apex V and lower intersection V′ to bisect AB at midpoint O.',
        whyItWorks: 'Line VV′ is the exact perpendicular bisector of AB—establishing vertical plumb and midpoint O without a ruler.',
        targets: [cLine(V, Vp)],
        landmarks: [O],
        highlightPoints: ['V', 'Vp'],
      }),
      makeStep({
        title: 'Ink the Threshold Sill',
        mode: 'ink',
        tool: 'straightedge',
        techniqueTag: 'Primary Stone Order',
        instruction: 'Switch to Bold Ink [2] + Straightedge and connect jamb A to jamb B.',
        whyItWorks: 'Carving the base threshold anchors the clear span of the arch opening.',
        targets: [iSeg(A, B, 2)],
        highlightPoints: ['A', 'B'],
      }),
      makeStep({
        title: 'Carve the Pointed Equilateral Arch',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Two-Centered Pointed Arch',
        instruction: 'With Bold Ink + Compass Arc, plant at B and sweep from A up to V; then plant at A and sweep from B up to V.',
        whyItWorks: 'Splitting one Romanesque center into two jamb centers decouples arch height (h = √3/2 · S) and channels vault thrust downward.',
        targets: [iArc(B, A, V, { order: 1 }), iArc(A, V, B, { order: 1 })],
        highlightPoints: ['A', 'B', 'V'],
      }),
    ],
  };
}

// 2. Four-Centered Tudor Arch
function buildTudorArchLesson() {
  const y0 = -0.06;
  const A = pt(-0.8, y0, 'A', 'A');
  const O = pt(0, y0, 'O', 'O');
  const B = pt(0.8, y0, 'B', 'B');
  const C1 = pt(-0.4, y0, 'C₁', 'C1');
  const C2 = pt(0.4, y0, 'C₂', 'C2');
  const C4 = pt(-0.4, y0 - 0.8, 'C₄', 'C4');
  const C3 = pt(0.4, y0 - 0.8, 'C₃', 'C3');

  const vLTop = pt(-0.4, y0 + (Math.sqrt(3) / 2) * 0.8, 'P_L', 'PL');
  const vLBot = pt(-0.4, y0 - (Math.sqrt(3) / 2) * 0.8, 'P_L′', 'PLp');
  const vRTop = pt(0.4, y0 + (Math.sqrt(3) / 2) * 0.8, 'P_R', 'PR');
  const vRBot = pt(0.4, y0 - (Math.sqrt(3) / 2) * 0.8, 'P_R′', 'PRp');

  // Collinear ray from C3(0.4, y0-0.8) through C1(-0.4, y0) has direction (-1/sqrt2, +1/sqrt2) -> 135 deg
  const T1 = polar(C1.x, C1.y, 0.4, (3 * Math.PI) / 4);
  T1.label = 'T₁';
  T1.id = 'T1';
  const T2 = polar(C2.x, C2.y, 0.4, Math.PI / 4);
  T2.label = 'T₂';
  T2.id = 'T2';

  const r2 = Math.SQRT2 * 0.8 + 0.4;
  const crownY = C3.y + Math.sqrt(r2 * r2 - 0.4 * 0.4);
  const V = pt(0, crownY, 'V', 'V');

  return {
    id: 'tudor-arch',
    rank: 1,
    number: 2,
    title: 'The Four-Centered Tudor Arch',
    subtitle: 'King’s College Chapel, Cambridge · Internal G¹ Tangency',
    difficulty: 'Apprentice',
    symmetryOrder: 1,
    estimatedMinutes: 5,
    historicalNote:
      'English Perpendicular masons spanned vast halls beneath flat roofs by seamlessly blending tight quarter-span haunch circles into broad deep-centered upper arches.',
    seedPoints: [A, O, B, pt(0, 0.72, 'N', 'N')],
    initialPrimitives: [cLine(A, B), cLine(O, pt(0, 0.72))],
    steps: [
      makeStep({
        title: 'Bisect Both Half-Spans',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Span Quadrisection',
        instruction: 'Strike three equal circles of radius |OA|: centered at O (through A), at A (through O), and at B (through O).',
        whyItWorks: 'Overlapping |OA|-circles create twin vesicas that bisect AO and OB simultaneously.',
        targets: [cCircle(O, A), cCircle(A, O), cCircle(B, O)],
        landmarks: [vLTop, vLBot, vRTop, vRBot],
        highlightPoints: ['O', 'A', 'B'],
      }),
      makeStep({
        title: 'Drop Quarter-Point Verticals',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Quarter-Point Centers',
        instruction: 'Draw the left vertical bisector through P_L and P_L′, and the right vertical bisector through P_R and P_R′.',
        whyItWorks: 'These verticals divide AB into four equal quarters, establishing lower haunch centers C₁ and C₂.',
        targets: [cLine(vLTop, vLBot), cLine(vRTop, vRBot)],
        landmarks: [C1, C2],
        highlightPoints: ['PL', 'PLp', 'PR', 'PRp'],
      }),
      makeStep({
        title: 'Strike the Tight Haunch Circles',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Haunch Curvature r₁ = S/4',
        instruction: 'Strike haunch circles centered at C₁ (through A) and at C₂ (through B).',
        whyItWorks: 'Both circles have radius S/4 and spring vertically upward from jambs A and B.',
        targets: [cCircle(C1, A), cCircle(C2, B)],
        highlightPoints: ['C1', 'A', 'C2', 'B'],
      }),
      makeStep({
        title: 'Step Down the Deep Square Centers',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Sub-Baseline Square',
        instruction: 'Plant at C₁ through C₂, and at C₂ through C₁, to mark deep centers C₄ and C₃ on the verticals below AB.',
        whyItWorks: 'Dropping a square of side |C₁C₂| = S/2 below the springing line sets the broad upper arch centers.',
        targets: [cCircle(C1, C2), cCircle(C2, C1)],
        landmarks: [C4, C3],
        highlightPoints: ['C1', 'C2'],
      }),
      makeStep({
        title: 'Project the Collinear Lines of Centers',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Technique V · Internal Tangency',
        instruction: 'Shoot a Straightedge from C₃ through C₁ (to find T₁ on the left haunch circle) and from C₄ through C₂ (to find T₂).',
        whyItWorks: 'By the Tangent-Center Theorem, two arcs share a smooth tangent at T if and only if C₃, C₁, and T₁ are strictly collinear!',
        targets: [cLine(C3, C1), cLine(C4, C2)],
        landmarks: [T1, T2],
        highlightPoints: ['C3', 'C1', 'C4', 'C2'],
        centerLinks: [
          { from: C3, through: C1, to: T1 },
          { from: C4, through: C2, to: T2 },
        ],
      }),
      makeStep({
        title: 'Ink the Tight Haunch Arcs & Strike Deep Crown Circles',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Upper Tudor Radius r₂',
        instruction: 'In Thin Chalk Compass, plant at deep center C₃ through T₁, and at C₄ through T₂: they cross on the central axis to reveal exact crown V!',
        whyItWorks: 'Because C₃, C₁, T₁ are collinear, radius |C₃T₁| equals |C₃C₁| + r₁, meeting symmetrically at crown V.',
        targets: [cCircle(C3, r2), cCircle(C4, r2)],
        landmarks: [V],
        highlightPoints: ['C3', 'T1', 'C4', 'T2', 'V'],
      }),
      makeStep({
        title: 'Carve the Four-Centered Tudor Arch',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'G¹ Compound Arch',
        instruction: 'Switch to Bold Ink Compass Arc: ink lower haunches (C₁: A→T₁), (C₂: B→T₂) and upper arches (C₃: T₁→V), (C₄: T₂→V)!',
        whyItWorks: 'Watch the tight lower curves hand off seamlessly at T₁ and T₂ into the broad Tudor crown with zero kink!',
        targets: [
          iArc(C1, T1, A, { order: 1 }),
          iArc(C2, B, T2, { order: 1 }),
          iArc(C3, V, T1, { order: 1 }),
          iArc(C4, T2, V, { order: 1 }),
        ],
        echoes: [iSeg(A, B, 2)],
        highlightPoints: ['C1', 'A', 'T1', 'C2', 'B', 'T2', 'C3', 'C4', 'V'],
      }),
    ],
  };
}

// 3. Flamboyant Ogee (Accolade) Arch
function buildOgeeArchLesson() {
  const y0 = -0.58;
  const r = 0.66;
  const S = 2 * r;
  const h = Math.sqrt(3) * r;
  const A = pt(-r, y0, 'A', 'A');
  const O = pt(0, y0, 'O', 'O');
  const B = pt(r, y0, 'B', 'B');
  const V = pt(0, y0 + h, 'V', 'V');
  const M1 = pt(-0.5 * r, y0 + 0.5 * h, 'M₁', 'M1');
  const M2 = pt(0.5 * r, y0 + 0.5 * h, 'M₂', 'M2');
  const O3 = pt(-r, y0 + h, 'O₃', 'O3');
  const O4 = pt(r, y0 + h, 'O₄', 'O4');

  return {
    id: 'ogee-arch',
    rank: 1,
    number: 3,
    title: 'The Flamboyant Ogee (Accolade) Arch',
    subtitle: 'Ely Lady Chapel & Rouen · External S-Curve Inflection',
    difficulty: 'Apprentice',
    symmetryOrder: 1,
    estimatedMinutes: 4,
    historicalNote:
      'Around 1300, masons flipped the upper arch centers outside the window head, turning structural compression into a rising flame finial.',
    seedPoints: [A, O, B],
    initialPrimitives: [cLine(A, B)],
    steps: [
      makeStep({
        title: 'Find the Equilateral Apex V',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Technique I · Ad Triangulum',
        instruction: 'Strike twin circles of full span |AB|: centered at A through B, and at B through A, meeting at apex V.',
        whyItWorks: 'The ogee arch fits inside the exact same √3/2 equilateral triangle as a High Gothic arch.',
        targets: [cCircle(A, S), cCircle(B, S)],
        landmarks: [V],
        highlightPoints: ['A', 'B'],
      }),
      makeStep({
        title: 'Draw the Equilateral Chords',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Chord Frame',
        instruction: 'Connect A to V and B to V with Thin Chalk Straightedge lines.',
        whyItWorks: 'The S-curves will inflect directly across the midpoints of chords AV and BV.',
        targets: [cLine(A, V), cLine(B, V)],
        highlightPoints: ['A', 'B', 'V'],
      }),
      makeStep({
        title: 'Bisect Both Chords with One Semicircle',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: '30°-60°-90° Shortcut',
        instruction: 'Plant your Compass at midpoint O and open to A: this single circle automatically bisects AV and BV at M₁ and M₂!',
        whyItWorks: 'Since ∠OAV = 60° and |OA| = |AV|/2, △OAM₁ is equilateral—placing M₁ and M₂ at exact chord midpoints!',
        targets: [cCircle(O, r)],
        landmarks: [M1, M2],
        highlightPoints: ['O', 'A'],
      }),
      makeStep({
        title: 'Project the Inflection Lines of Centers',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Technique V · External Tangency',
        instruction: 'Extend Straightedge rays from lower center O straight through inflection points M₁ and M₂.',
        whyItWorks: 'For convex haunches to reverse smoothly into concave upper flames, upper centers O₃ and O₄ must lie on rays OM₁ and OM₂.',
        targets: [cLine(O, M1), cLine(O, M2)],
        highlightPoints: ['O', 'M1', 'M2'],
      }),
      makeStep({
        title: 'Locate Both Upper Centers in One Stroke',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Mason’s Master Stroke',
        instruction: 'Plant Compass at apex V and open to M₁: this single circle intersects both rays at exact upper centers O₃ and O₄!',
        whyItWorks: 'Because |VM₁| = r, circle (V, r) simultaneously sets |O₃V| = |O₃M₁| = r and |O₄V| = |O₄M₂| = r!',
        targets: [cCircle(V, M1)],
        landmarks: [O3, O4],
        highlightPoints: ['V', 'M1'],
        centerLinks: [
          { from: O, through: M1, to: O3 },
          { from: O, through: M2, to: O4 },
        ],
      }),
      makeStep({
        title: 'Ink the Convex Lower Haunches',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Lower Convex Arcs',
        instruction: 'Switch to Bold Ink Compass Arc: plant at O and sweep left haunch A → M₁, then right haunch B → M₂.',
        whyItWorks: 'Both haunches rise vertically from A and B and reach a 30° slope at inflection points M₁ and M₂.',
        targets: [iArc(O, M1, A, { order: 1 }), iArc(O, B, M2, { order: 1 })],
        highlightPoints: ['O', 'A', 'M1', 'B', 'M2'],
      }),
      makeStep({
        title: 'Ink the Concave Flame Finial',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Reverse Cyma Reversa',
        instruction: 'Plant at external center O₃ and sweep M₁ → V; then plant at O₄ and sweep M₂ → V.',
        whyItWorks: 'Curvature reverses across M₁ and M₂ without any corner, kissing vertically in a flame-tip finial at V!',
        targets: [iArc(O3, M1, V, { order: 1 }), iArc(O4, V, M2, { order: 1 })],
        echoes: [iSeg(A, B, 2)],
        highlightPoints: ['O3', 'M1', 'V', 'O4', 'M2'],
      }),
    ],
  };
}

// 4. Spherical Triangle & Cusped Trefoil
function buildSphericalTrefoilLesson() {
  const s = 1.28;
  const u = s / (2 * Math.sqrt(3)); // inradius of equilateral triangle
  // Place centroid G at (0, -0.08) so figure is centered nicely
  const gy = -0.08;
  const G = pt(0, gy, 'G', 'G');
  const C = pt(0, gy + 2 * u, 'C', 'C');
  const A = polar(0, gy, 2 * u, (-5 * Math.PI) / 6);
  A.label = 'A';
  A.id = 'A';
  const B = polar(0, gy, 2 * u, -Math.PI / 6);
  B.label = 'B';
  B.id = 'B';

  const MAB = midpoint(A, B);
  MAB.label = 'M₃';
  MAB.id = 'MAB';
  const MBC = midpoint(B, C);
  MBC.label = 'M₁';
  MBC.id = 'MBC';
  const MCA = midpoint(C, A);
  MCA.label = 'M₂';
  MCA.id = 'MCA';

  const KC = midpoint(G, C);
  KC.label = 'K₁';
  KC.id = 'KC';
  const KA = midpoint(G, A);
  KA.label = 'K₂';
  KA.id = 'KA';
  const KB = midpoint(G, B);
  KB.label = 'K₃';
  KB.id = 'KB';

  const vBot = pt(0, A.y - (Math.sqrt(3) / 2) * s, 'V′', 'Vp');
  const vBC = pt(B.x + C.x - A.x, B.y + C.y - A.y, 'V_R', 'VBC');
  const vCA = pt(C.x + A.x - B.x, C.y + A.y - B.y, 'V_L', 'VCA');

  return {
    id: 'reuleaux-trefoil',
    rank: 2,
    number: 4,
    title: 'The Spherical Triangle & Cusped Trefoil',
    subtitle: 'Notre-Dame de Paris Clerestory & Westminster Triforium',
    difficulty: 'Journeyman',
    symmetryOrder: 3,
    estimatedMinutes: 5,
    historicalNote:
      'High Gothic clerestories loved the constant-width Reuleaux spherical triangle filled with three dramatic 240° inward-pointing stone cusps.',
    seedPoints: [A, B],
    initialPrimitives: [cLine(A, B)],
    steps: [
      makeStep({
        title: 'Construct All Three Equilateral Circles',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Technique I · Ad Triangulum',
        instruction: 'Strike circles (A, |AB|) and (B, |AB|) to find top vertex C, then strike the third circle (C, |CA|).',
        whyItWorks: 'Three mutually center-on-rim circles create both the Reuleaux triangle and all three symmetry axes.',
        targets: [cCircle(A, s), cCircle(B, s), cCircle(C, s)],
        landmarks: [C, vBot, vBC, vCA],
        highlightPoints: ['A', 'B', 'C'],
      }),
      makeStep({
        title: 'Ink the Curved Spherical Triangle Frame',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Constant-Width Triangle',
        instruction: 'Switch to Bold Ink Compass Arc and strike the three 60° outer sides: (A: B→C), (B: C→A), and (C: A→B).',
        whyItWorks: 'Each vertex serves as the compass center for the curved arch opposite to it.',
        targets: [
          iArc(A, B, C, { order: 1 }),
          iArc(B, C, A, { order: 1 }),
          iArc(C, A, B, { order: 1 }),
        ],
        highlightPoints: ['A', 'B', 'C'],
      }),
      makeStep({
        title: 'Find Centroid G & Side Midpoint M₃',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Triangle Centroid',
        instruction: 'In Thin Chalk Straightedge, draw the vertical axis from C to V′, and connect A to outer vesica intersection V_R to locate centroid G!',
        whyItWorks: 'The symmetry axes of △ABC concur at centroid G and bisect the curved sides at M₁, M₂, M₃.',
        targets: [
          cLine(C, vBot),
          cLine(A, vBC),
        ],
        echoes: [cLine(B, vCA), cLine(B, C), cLine(C, A)],
        landmarks: [G, MAB, MBC, MCA],
        highlightPoints: ['C', 'Vp', 'A', 'VBC'],
      }),
      makeStep({
        title: 'Locate the Three Lobe Centers with One Incircle',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: '2:1 Centroid Ratio',
        instruction: 'Plant Thin Chalk Compass at centroid G and open to baseline midpoint M₃.',
        whyItWorks: 'In an equilateral triangle, inradius |GM₃| is EXACTLY half of |GC|—so this single circle bisects GC, GA, and GB at K₁, K₂, K₃!',
        targets: [cCircle(G, u)],
        landmarks: [KC, KA, KB],
        highlightPoints: ['G', 'MAB'],
      }),
      makeStep({
        title: 'Strike the Top Lobe Construction Circle',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: '240° Cusped Foil Geometry',
        instruction: 'Plant Thin Chalk Compass at upper center K₁ and open to C (or G): notice it passes cleanly through side midpoints M₁ and M₂!',
        whyItWorks: 'Circles of radius u at K₁, K₂, K₃ kiss vertices C, A, B and intersect one another at three crisp inward cusps M₁, M₂, M₃.',
        targets: [cCircle(KC, u)],
        echoes: [cCircle(KA, u), cCircle(KB, u)],
        highlightPoints: ['KC', 'C', 'MBC', 'MCA'],
      }),
      makeStep({
        title: 'Carve the Cusped Trefoil (Major 240° Arc)',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Inward Gothic Cusps (Redents)',
        instruction: 'Switch to Bold Ink Compass Arc: plant at K₁, click cusp M₁, sweep UP around top vertex C (hold Shift/Tab if needed for major arc), and click cusp M₂!',
        whyItWorks: 'Sweeping the 240° outer arc from M₁ around C to M₂ forms the pointed Gothic cusp; the lodge echoes complete all three lobes!',
        targets: [iArc(KC, MBC, MCA, { throughPt: C, order: 2 })],
        echoes: [
          iArc(KA, MCA, MAB, { throughPt: A, order: 2 }),
          iArc(KB, MAB, MBC, { throughPt: B, order: 2 }),
        ],
        highlightPoints: ['KC', 'MBC', 'C', 'MCA'],
      }),
    ],
  };
}

// 5. Seven-Circle Packed Sexfoil (R/3 Chord Trisection)
function buildSevenCircleSexfoilLesson() {
  const R = 0.82;
  const r = R / 3;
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

  const M = pt((Math.sqrt(3) / 4) * R, 0.25 * R, 'M', 'M');
  const T1 = pt(0, r, 'T₁', 'T1');
  const C1 = pt(0, 2 * r, 'C₁', 'C1');

  const ringEchoes = [];
  for (let k = 1; k < 6; k++) {
    const ang = Math.PI / 2 + (k * Math.PI) / 3;
    ringEchoes.push(iCircle(polar(0, 0, 2 * r, ang), r, 2));
  }

  return {
    id: 'seven-circle-sexfoil',
    rank: 2,
    number: 5,
    title: 'The Seven-Circle Packed Sexfoil',
    subtitle: 'Sainte-Chapelle & Reims · Exact R/3 Chord Trisection',
    difficulty: 'Journeyman',
    symmetryOrder: 6,
    estimatedMinutes: 5,
    historicalNote:
      'Because sin(30°) = 1/2, six circles of radius R/3 pack inside an oculus with zero gap around an identical seventh R/3 central circle.',
    seedPoints: [O, N],
    initialPrimitives: [],
    steps: [
      makeStep({
        title: 'Ink the Outer Oculus & Vertical Axis',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Enclosing Medallion',
        instruction: 'With Bold Ink + Compass (Full Circle or 360°), draw outer oculus (O, N).',
        whyItWorks: 'The outer stone molding frames all seven inner circles.',
        targets: [iCircle(O, R, 1)],
        highlightPoints: ['O', 'N'],
      }),
      makeStep({
        title: 'Scribe Vertical Axis & Step 6 Hexagon Vertices',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Technique I · 6-Fold Division',
        instruction: 'Draw Thin Chalk vertical line O→N (revealing south pole S),',
        whyItWorks: 'Extending ON across the center locates opposite pole S so two compass arcs can divide the entire circle into six.',
        targets: [cLine(O, N)],
        landmarks: [S],
        highlightPoints: ['O', 'N'],
      }),
      makeStep({
        title: 'Strike Twin Hexagon Arcs from N and S',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Unchanged Radius R',
        instruction: 'Strike Thin Chalk circles centered at N (through O) and at S (through O) to mark all 6 hexagon points P₁…P₆.',
        whyItWorks: 'Two circles of unchanged radius R from opposite poles mark every 60° vertex around (O, R) in two clicks!',
        targets: [cCircle(N, R), cCircle(S, R)],
        landmarks: [P1, P2, P5, P6],
        highlightPoints: ['N', 'S', 'O'],
      }),
      makeStep({
        title: 'Draw the Diagonal Spokes & Midpoint Chord',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Spoke Skeleton',
        instruction: 'Draw the two 60° diameters P₅→P₁ and P₆→P₂, then draw chord N→P₂ (crossing OP₁ at midpoint M).',
        whyItWorks: 'Chord NP₂ bisects radius OP₁ at M (+√3/4 R, +1/4 R), setting up a 2:1 lever arm against P₆!',
        targets: [cLine(P5, P1), cLine(P6, P2), cLine(N, P2)],
        landmarks: [M],
        highlightPoints: ['P5', 'P1', 'P6', 'P2', 'N'],
      }),
      makeStep({
        title: 'Trisect Radius ON via the 2:1 Chord',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Technique III · Exact R/3 Trisection',
        instruction: 'Lay your Straightedge from P₆ straight through M: it crosses ON at exact one-third radius T₁ (0, R/3)!',
        whyItWorks: 'Since P₆ sits twice as far left of axis ON as M sits right, similar triangles lock T₁ at exact y = R/3!',
        targets: [cLine(P6, M)],
        landmarks: [T1],
        highlightPoints: ['P6', 'M'],
      }),
      makeStep({
        title: 'Step Up to Lobe Center C₁ (2R/3) & Center Ring',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: '2R/3 Center Ring',
        instruction: 'Strike circle (T₁, O) to mark C₁ at 2R/3 on ON, then strike center-ring circle (O, C₁) across all 6 spokes.',
        whyItWorks: 'Stepping R/3 upward from T₁ places C₁ at 2R/3—halfway between the R/3 central eye and the outer rim R!',
        targets: [cCircle(T1, r), cCircle(O, 2 * r)],
        landmarks: [C1],
        highlightPoints: ['T1', 'O', 'C1'],
      }),
      makeStep({
        title: 'Ink the Seven Mutually-Tangent Circles',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Steiner 7-Circle Packing',
        instruction: 'Switch to Bold Ink Full Circle: ink central eye (O, T₁) and top lobe (C₁, N)—watch all 6 packed lobes blossom around the hub!',
        whyItWorks: 'Every circle has exact radius R/3, kissing its two neighbors, the central hub, and the outer oculus simultaneously!',
        targets: [iCircle(O, r, 2), iCircle(C1, r, 2)],
        echoes: ringEchoes,
        highlightPoints: ['O', 'T1', 'C1', 'N'],
      }),
    ],
  };
}

// 6. Ad Quadratum Packed Quatrefoil ((sqrt2 - 1)R)
function buildAdQuadratumQuatrefoilLesson() {
  const R = 0.78;
  const r4 = (Math.SQRT2 - 1) * R;
  const d4 = R - r4;

  const O = pt(0, 0, 'O', 'O');
  const N = pt(0, R, 'N', 'N');
  const S = pt(0, -R, 'S', 'S');
  const E = pt(R, 0, 'E', 'E');
  const W = pt(-R, 0, 'W', 'W');
  const vE = pt(Math.sqrt(3) * R, 0, 'V_E', 'VE');
  const vW = pt(-Math.sqrt(3) * R, 0, 'V_W', 'VW');
  const K = pt(R, R, 'K', 'K');
  const P = polar(0, 0, R, Math.PI / 4);
  P.label = 'P';
  P.id = 'P';
  const D = polar(0, 0, d4, Math.PI / 4);
  D.label = 'D';
  D.id = 'D';

  const CN = pt(0, d4, 'C_N', 'CN');
  const CE = pt(d4, 0, 'C_E', 'CE');
  const CS = pt(0, -d4, 'C_S', 'CS');
  const CW = pt(-d4, 0, 'C_W', 'CW');

  // Tangency cusps between adjacent packed quatrefoil circles lie along +-45 deg at distance d4/sqrt2
  const cNE = polar(0, 0, d4 / Math.SQRT2, Math.PI / 4);
  cNE.label = 'Q₁';
  cNE.id = 'Q1';
  const cNW = polar(0, 0, d4 / Math.SQRT2, (3 * Math.PI) / 4);
  cNW.label = 'Q₂';
  cNW.id = 'Q2';
  const cSW = polar(0, 0, d4 / Math.SQRT2, (5 * Math.PI) / 4);
  const cSE = polar(0, 0, d4 / Math.SQRT2, (7 * Math.PI) / 4);

  return {
    id: 'ad-quadratum-quatrefoil',
    rank: 2,
    number: 6,
    title: 'The Ad Quadratum Packed Quatrefoil',
    subtitle: 'Amiens Dado & Carlisle Plate II · (√2 − 1)R Diagonal Subtraction',
    difficulty: 'Journeyman',
    symmetryOrder: 4,
    estimatedMinutes: 5,
    historicalNote:
      'Subtracting the circle radius R from its circumscribed square diagonal √2·R isolates (√2 − 1)R—the exact radius of four mutually-tangent quatrefoil lobes.',
    seedPoints: [O, N, S],
    initialPrimitives: [cLine(S, N), iCircle(O, R, 1)],
    steps: [
      makeStep({
        title: 'Erect the Horizontal Cardinal Axis',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Perpendicular Diameter',
        instruction: 'Strike Thin Chalk circles (N, S) and (S, N) of diameter 2R to find V_W and V_E, then draw horizontal axis V_W→V_E? First strike the two circles!',
        whyItWorks: 'Equidistant arcs from poles N and S establish the exact east–west horizon.',
        targets: [cCircle(N, 2 * R), cCircle(S, 2 * R)],
        landmarks: [vE, vW],
        highlightPoints: ['N', 'S'],
      }),
      makeStep({
        title: 'Scribe the East–West Diameter',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Quadrant Cross',
        instruction: 'Connect V_W and V_E with Thin Chalk Straightedge to mark W and E on the oculus.',
        whyItWorks: 'Orthogonal diameters divide the oculus into four exact 90° quadrants.',
        targets: [cLine(vW, vE)],
        landmarks: [E, W],
        highlightPoints: ['VW', 'VE'],
      }),
      makeStep({
        title: 'Construct Circumscribed Square Corner K',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Technique II · Ad Quadratum',
        instruction: 'Strike Thin Chalk circles (N, O) and (E, O) of radius R: they intersect outside the oculus at square corner K(R, R)!',
        whyItWorks: 'Since |ON| = |OE| = |NK| = |EK| = R, ONKE is an exact R×R square with diagonal |OK| = √2·R.',
        targets: [cCircle(N, R), cCircle(E, R)],
        landmarks: [K],
        highlightPoints: ['N', 'E', 'O'],
      }),
      makeStep({
        title: 'Draw Diagonal OK to Isolate |PK| = (√2 − 1)R',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: '√2 Diagonal Subtraction',
        instruction: 'Draw Thin Chalk line O→K, crossing the outer oculus at P.',
        whyItWorks: 'Because |OK| = √2·R and |OP| = R, the overhanging tip |PK| equals (√2 − 1)R—the exact quatrefoil radius!',
        targets: [cLine(O, K)],
        landmarks: [P],
        highlightPoints: ['O', 'K'],
      }),
      makeStep({
        title: 'Reflect |PK| Inward to Find All 4 Lobe Centers',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Compass Transfer',
        instruction: 'Strike circle (P, K) to mark D inward on OP (at distance R − r₄), then strike center-ring (O, D) across all 4 axes!',
        whyItWorks: 'Stepping r₄ = |PK| inward from rim P lands at D (|OD| = R − r₄), positioning C_N, C_E, C_S, C_W simultaneously!',
        targets: [cCircle(P, r4), cCircle(O, d4)],
        landmarks: [D, CN, CE, CS, CW],
        highlightPoints: ['P', 'K', 'O', 'D'],
      }),
      makeStep({
        title: 'Strike the Four Tangent Lobe Circles',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Mutual Tangency Verification',
        instruction: 'Strike Thin Chalk circle (C_N, N) and (C_E, E): watch them kiss each other at Q₁ along diagonal OK and kiss the oculus at N and E!',
        whyItWorks: 'In right △O C_N Q₁, sin(45°) = r₄ / (R − r₄) holds identically when r₄ = (√2 − 1)R.',
        targets: [cCircle(CN, r4), cCircle(CE, r4)],
        echoes: [cCircle(CS, r4), cCircle(CW, r4)],
        landmarks: [cNE, cNW],
        highlightPoints: ['CN', 'N', 'CE', 'E'],
      }),
      makeStep({
        title: 'Carve the Continuous Cusped Quatrefoil',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: '270° Cusped Foil Ring',
        instruction: 'Switch to Bold Ink Compass Arc: plant at C_N and sweep the 270° outer lobe from Q₁ around N to Q₂—all 4 lobes blossom into stone!',
        whyItWorks: 'Trimming away the inner quarter of each tangent circle transforms four separate rings into one continuous 4-leafed Gothic foil.',
        targets: [iArc(CN, cNE, cNW, { throughPt: N, order: 2 })],
        echoes: [
          iArc(CW, cNW, cSW, { throughPt: W, order: 2 }),
          iArc(CS, cSW, cSE, { throughPt: S, order: 2 }),
          iArc(CE, cSE, cNE, { throughPt: E, order: 2 }),
        ],
        highlightPoints: ['CN', 'Q1', 'N', 'Q2'],
      }),
    ],
  };
}

// 7. Reims Cathedral Two-Light Bar-Tracery Window
function buildReimsWindowLesson() {
  const y0 = -0.66;
  const s = 0.74; // half-span (each lancet width)
  const full = 2 * s;
  const A = pt(-s, y0, 'A', 'A');
  const O = pt(0, y0, 'O', 'O');
  const B = pt(s, y0, 'B', 'B');

  const VL = pt(-0.5 * s, y0 + (Math.sqrt(3) / 2) * s, 'V_L', 'VL');
  const VR = pt(0.5 * s, y0 + (Math.sqrt(3) / 2) * s, 'V_R', 'VR');
  const VRp = pt(0.5 * s, y0 - (Math.sqrt(3) / 2) * s, 'V_R′', 'VRp');
  const MR = pt(0.5 * s, y0, 'M_R', 'MR');
  const VTop = pt(0, y0 + (Math.sqrt(3) / 2) * full, 'V', 'V');

  const rOc = 0.5 * s;
  const dA = 1.5 * s;
  const yOc = y0 + Math.sqrt(dA * dA - s * s); // y0 + (sqrt(5)/2)*s
  const Coc = pt(0, yOc, 'C_oc', 'Coc');
  // Tangent point between A(with radius s) and Coc(with radius 0.5s) along ray A->Coc
  const angAC = Math.atan2(Coc.y - A.y, Coc.x - A.x);
  const Tin = polar(A.x, A.y, s, angAC);
  Tin.label = 'T';
  Tin.id = 'Tin';

  return {
    id: 'reims-bar-tracery',
    rank: 2,
    number: 7,
    title: 'Reims Cathedral Two-Light Bar Tracery',
    subtitle: 'Jean d’Orbais, c. 1211 · Concentric Annulus Apollonian Tangency',
    difficulty: 'Journeyman',
    symmetryOrder: 1,
    estimatedMinutes: 6,
    historicalNote:
      'At Reims, Jean d’Orbais invented Gothic bar tracery: because the great outer arch and opposite inner lancet share the exact same jamb center A, one compass swing places an oculus tangent to all four arches!',
    seedPoints: [A, O, B],
    initialPrimitives: [cLine(A, B)],
    steps: [
      makeStep({
        title: 'Strike the Great Overarching Equilateral Arch',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Enclosing Window Head',
        instruction: 'Strike Thin Chalk circles (A, B) and (B, A) of full span 2s, meeting at great apex V.',
        whyItWorks: 'The outer window jambs A and B center the overarching window arch.',
        targets: [cCircle(A, full), cCircle(B, full)],
        landmarks: [VTop],
        highlightPoints: ['A', 'B'],
      }),
      makeStep({
        title: 'Scribe the Central Mullion Axis',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Symmetry Axis',
        instruction: 'Connect central mullion base O to great apex V with Thin Chalk Straightedge.',
        whyItWorks: 'The crowning oculus center C_oc must sit on the central axis OV.',
        targets: [cLine(O, VTop)],
        highlightPoints: ['O', 'V'],
      }),
      makeStep({
        title: 'Construct Twin Sub-Lancet Circles',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Shared Jamb Center Miracle',
        instruction: 'Strike three half-span circles of radius s = |OA|: centered at A (through O), at O (through A & B), and at B (through O).',
        whyItWorks: 'Notice! Circle (A, s) forms the inner lancet rib AND is concentric with great outer arch (A, 2s)—creating a constant-width annulus of gap s!',
        targets: [cCircle(A, s), cCircle(O, s), cCircle(B, s)],
        landmarks: [VL, VR, VRp],
        highlightPoints: ['A', 'O', 'B'],
      }),
      makeStep({
        title: 'Bisect the Right Lancet Base at M_R',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: '3/4-Span Gauge Point',
        instruction: 'Connect V_R and lower intersection V_R′ to mark midpoint M_R on OB.',
        whyItWorks: 'Distance |AM_R| equals s + s/2 = 1.5s—the exact midline radius of the concentric annulus around A!',
        targets: [cLine(VR, VRp)],
        landmarks: [MR],
        highlightPoints: ['VR', 'VRp'],
      }),
      makeStep({
        title: 'Jean d’Orbais’s Two-Click Oculus Center',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Technique III · Concentric Annulus',
        instruction: 'Plant Thin Chalk Compass at jamb A and open to M_R (radius 1.5s): where it crosses axis OV is exact oculus center C_oc!',
        whyItWorks: 'Because |AC_oc| = 1.5s sits halfway between radius s and 2s, an oculus of radius 0.5s at C_oc kisses ALL FOUR arches simultaneously!',
        targets: [cCircle(A, dA)],
        landmarks: [Coc],
        highlightPoints: ['A', 'MR', 'Coc'],
      }),
      makeStep({
        title: 'Project the Line of Centers A → C_oc',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Technique V · Point of Tangency',
        instruction: 'Draw Thin Chalk line A→C_oc to mark exact tangency point T on the left lancet arch.',
        whyItWorks: 'Line A→T→C_oc proves exact tangency to both the inner lancet at T and the outer arch beyond C_oc.',
        targets: [cLine(A, Coc)],
        landmarks: [Tin],
        highlightPoints: ['A', 'Coc'],
        centerLinks: [{ from: A, through: Tin, to: Coc }],
      }),
      makeStep({
        title: 'Ink the Crowning Oculus & Twin Lancets',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Apollonian Bar Tracery',
        instruction: 'First switch to Bold Ink Full Circle and strike oculus (C_oc, T).',
        whyItWorks: 'Watch the oculus kiss both lower lancet arches and both sides of the great arch at once!',
        targets: [iCircle(Coc, rOc, 1)],
        highlightPoints: ['Coc', 'Tin'],
      }),
      makeStep({
        title: 'Carve the Great Arch & Twin Lancet Heads',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Complete Remplage',
        instruction: 'Switch to Bold Ink Compass Arc: ink the great outer arch (B: A→V) and (A: B→V)—the twin inner lancets and mullions complete the window!',
        whyItWorks: 'With the crowning oculus and pointed lancets united in stone mullions, High Gothic bar tracery is born.',
        targets: [iArc(B, A, VTop, { order: 1 }), iArc(A, VTop, B, { order: 1 })],
        echoes: [
          iArc(O, A, VL, { order: 2 }),
          iArc(A, VL, O, { order: 2 }),
          iArc(B, O, VR, { order: 2 }),
          iArc(O, VR, B, { order: 2 }),
          iSeg(A, B, 2),
        ],
        highlightPoints: ['A', 'B', 'V'],
      }),
    ],
  };
}

export const FOUNDATIONS_LESSONS = [
  buildVesicaLesson(),
  buildTudorArchLesson(),
  buildOgeeArchLesson(),
  buildSphericalTrefoilLesson(),
  buildSevenCircleSexfoilLesson(),
  buildAdQuadratumQuatrefoilLesson(),
  buildReimsWindowLesson(),
];
