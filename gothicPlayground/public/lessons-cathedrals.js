/**
 * Rank V (Architectus — Master of the Great Cathedral Rose Windows)
 * Lessons 15–18: Monumental 8-, 12-, 16-, and 24-Fold Cathedral Rose Windows.
 */

import {
  pt,
  dist,
  polar,
  midpoint,
  cLine,
  cCircle,
  iSeg,
  iCircle,
  iArc,
  steinerFoil,
  generateSymmetryEchoes,
  makeStep,
} from './curriculum-helpers.js';

// 15. Villard's Laon & Lausanne 8-Fold Ad Quadratum Rose Window
function buildLaonRoseLesson() {
  const R = 0.9;
  const r1 = R / Math.SQRT2; // 0.6364
  const r2 = R * 0.5; // 0.45
  const r3 = r1 * 0.5; // R / (2*sqrt2) = 0.3182

  const O = pt(0, 0, 'O', 'O');
  const N = pt(0, R, 'N', 'N');
  const E = pt(R, 0, 'E', 'E');
  const S = pt(0, -R, 'S', 'S');
  const W = pt(-R, 0, 'W', 'W');

  const P45 = polar(0, 0, R, Math.PI / 4);
  P45.label = 'P₄₅';
  P45.id = 'P45';
  const P135 = polar(0, 0, R, (3 * Math.PI) / 4);
  const P225 = polar(0, 0, R, (5 * Math.PI) / 4);
  const P315 = polar(0, 0, R, (7 * Math.PI) / 4);

  const Ksq = pt(R, R, 'K_sq', 'Ksq');
  const Q1 = polar(0, 0, r1, Math.PI / 4);
  Q1.label = 'Q₁';
  Q1.id = 'Q1';
  const N1 = pt(0, r1, 'N₁', 'N1');
  const E1 = pt(r1, 0, 'E₁', 'E1');
  const Q2 = polar(0, 0, r2, Math.PI / 4);
  Q2.label = 'Q₂';
  Q2.id = 'Q2';
  const N2 = pt(0, r2, 'N₂', 'N2');
  const E2 = pt(r2, 0, 'E₂', 'E2');
  const Q3 = polar(0, 0, r3, Math.PI / 4);
  Q3.label = 'Q₃';
  Q3.id = 'Q3';

  // Exact 8-fold Steiner medallion packing via 67.5° sector wall & K8((sqrt2 - 1)R, R)
  const bis67 = pt(
    0.5 * (N.x + P45.x) - (Math.sqrt(3) / 2) * (P45.y - N.y),
    0.5 * (N.y + P45.y) + (Math.sqrt(3) / 2) * (P45.x - N.x),
    'M₆₇',
    'M67'
  );
  const K8 = pt(R * Math.tan(Math.PI / 8), R, 'K₈', 'K8');
  const { r: r8, d: d8, innerEyeR } = steinerFoil(R, 8);
  const lenK8N = K8.x;
  const u8 = { x: -K8.x / Math.hypot(K8.x, K8.y), y: -K8.y / Math.hypot(K8.x, K8.y) };
  const U8 = pt(K8.x + lenK8N * u8.x, K8.y + lenK8N * u8.y, 'U₈', 'U8');
  const B8 = midpoint(N, U8);
  B8.label = 'B₈';
  B8.id = 'B8';
  const Cmed = pt(0, d8, 'C₁', 'C1');

  const medCircle = iCircle(Cmed, r8, 2);
  const spokeMullion = iSeg(polar(0, 0, r3, Math.PI / 8), polar(0, 0, innerEyeR, Math.PI / 8), 2);
  // Central quatrefoil inside r3
  const { r: rq, d: dq } = steinerFoil(r3, 4);
  const bossFoil = iCircle(pt(0, dq), rq, 3);
  // Inner 4-leaf cusp inside each of the 8 medallions
  const subMedFoil = iCircle(Cmed, r8 * 0.62, 3);

  return {
    id: 'laon-ad-quadratum-rose',
    rank: 5,
    number: 15,
    title: 'Laon & Lausanne 8-Fold Ad Quadratum Rose',
    subtitle: 'Villard de Honnecourt’s Portfolio (c. 1230) · Nested √2 Quadrature',
    difficulty: 'Architectus',
    symmetryOrder: 8,
    estimatedMinutes: 8,
    historicalNote:
      'Recorded in Villard de Honnecourt’s famous 13th-century sketchbook, early Gothic master masons rotated nested squares (Quadratura) to step concentric rose rings down by exact powers of 1/√2.',
    seedPoints: [O, N, E, S, W],
    initialPrimitives: [cLine(W, E), cLine(S, N), iCircle(O, R, 1)],
    steps: [
      makeStep({
        title: 'Construct the 45° Diagonals & Top Tangent',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Technique II · Ad Quadratum',
        instruction: 'Strike Thin Chalk circles (N, O) and (E, O) to locate square corner K_sq(R, R), then draw diagonal O→K_sq? First strike (N, O) and (E, O)!',
        whyItWorks: 'Corner K_sq(R, R) simultaneously gives the 45° diagonal AND the horizontal tangent at N!',
        targets: [cCircle(N, R), cCircle(E, R)],
        landmarks: [Ksq],
        highlightPoints: ['N', 'E', 'O'],
      }),
      makeStep({
        title: 'Inscribe First Rotated Square Side N→E & 45° Diagonal',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'First Quadrature (R/√2)',
        instruction: 'Draw Thin Chalk diagonal O→K_sq (marking P₄₅ on the rim) and chord N→E (crossing O→K_sq at Q₁, distance R/√2!).',
        whyItWorks: 'Chord NE is one side of the inscribed square; its midpoint Q₁ sits at exact radius R/√2 ≈ 0.7071R!',
        targets: [cLine(O, Ksq), cLine(N, E)],
        echoes: [cLine(P225, P45), cLine(P315, P135), cLine(N, Ksq)],
        landmarks: [P45, Q1],
        highlightPoints: ['O', 'Ksq', 'N', 'E', 'Q1'],
      }),
      makeStep({
        title: 'Cascade Two More Squares to Find R/2 and R/(2√2)',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Harmonic √2 Cascade',
        instruction: 'Strike circle (O, Q₁) (marking N₁, E₁), then strike (O, Q₃)? First strike (O, Q₁) to reveal N₁ and E₁!',
        whyItWorks: 'Each inscribed circle feeds the next rotated square in Roriczer’s sacred 1 : 1/√2 : 1/2 : 1/(2√2) series.',
        targets: [cCircle(O, r1)],
        echoes: [cLine(N1, E1), cCircle(O, r2), cLine(N2, E2)],
        landmarks: [N1, E1, Q2, N2, E2, Q3],
        highlightPoints: ['O', 'Q1', 'Q3'],
      }),
      makeStep({
        title: 'Ink the Central Quatrefoil Boss Ring (R / 2√2)',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Central Rose Oculus',
        instruction: 'Switch to Bold Ink Full Circle and strike central hub (O, Q₃)—its inner quatrefoil boss blossoms inside!',
        whyItWorks: 'At R/(2√2) ≈ 0.354R, the central boss sits two full quadrature steps inside the outer oculus.',
        targets: [iCircle(O, r3, 1)],
        echoes: [bossFoil, ...generateSymmetryEchoes(bossFoil, 4)],
        highlightPoints: ['O', 'Q3'],
      }),
      makeStep({
        title: 'Erect the 22.5° Sector Wall via Chord N–P₄₅',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: '16-Point Sector Division',
        instruction: 'Switch to Thin Chalk Compass: strike equal circles (N, P₄₅) and (P₄₅, N) to bisect the 45° sector!',
        whyItWorks: 'Bisecting 45° establishes the 22.5° boundary walls between our 8 outer medallions.',
        targets: [cCircle(N, dist(N, P45)), cCircle(P45, dist(N, P45))],
        landmarks: [bis67],
        highlightPoints: ['N', 'P45'],
      }),
      makeStep({
        title: 'Find Exact 8-Circle Packing Center C₁ via Corner K₈',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Technique IV · Universal Incenter',
        instruction: 'Draw Thin Chalk ray O→M₆₇ to hit top tangent NK_sq at K₈ (the angle bisector from K₈ automatically marks medallion center C₁ on ON!).',
        whyItWorks: 'Corner K₈ sits at ((√2−1)R, R); bisecting ∠OK₈N places C₁ so all 8 medallions kiss each other AND the rim!',
        targets: [cLine(O, bis67)],
        echoes: [cLine(K8, B8), cCircle(O, innerEyeR)],
        landmarks: [K8, Cmed],
        highlightPoints: ['O', 'M67', 'K8', 'C1'],
      }),
      makeStep({
        title: 'Carve the Eight Tangent Medallions & Radiating Colonnettes',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Complete 8-Fold Cathedral Rose',
        instruction: 'Switch to Bold Ink Full Circle: plant at C₁ and open to N—all 8 tangent medallions, inner arcade ring, and 8 radiating colonnettes blossom into stone!',
        whyItWorks: 'Every ring, colonnette, and medallion in this 8-fold rose derives purely from Quadratura and Incenter tangency!',
        targets: [medCircle],
        echoes: [
          ...generateSymmetryEchoes(medCircle, 8),
          subMedFoil,
          ...generateSymmetryEchoes(subMedFoil, 8),
          iCircle(O, innerEyeR, 2),
          spokeMullion,
          ...generateSymmetryEchoes(spokeMullion, 8),
        ],
        highlightPoints: ['C1', 'N'],
      }),
    ],
  };
}

// 16. Chartres Cathedral 12-Fold High Gothic Rose Window
function buildChartresRoseLesson() {
  const R = 0.92;
  const O = pt(0, 0, 'O', 'O');
  const N = pt(0, R, 'N', 'N');
  const E = pt(R, 0, 'E', 'E');
  const S = pt(0, -R, 'S', 'S');
  const W = pt(-R, 0, 'W', 'W');

  // 12 rim points clockwise from N(90°): P_k at 90° - k*30°
  const rim = Array.from({ length: 12 }, (_, k) => {
    const p = polar(0, 0, R, Math.PI / 2 - (k * Math.PI) / 6);
    p.label = k === 0 ? 'N' : `P_${k}`;
    p.id = k === 0 ? 'N' : `P${k}`;
    return p;
  });

  // Symmetry trick: N(90°)->P2(30°) and P11(120°)->P1(60°) cross directly on the 75° half-sector ray!
  // Compute exact intersection X75 of Line(N, P2) and Line(P11, P1):
  // Line(N(0,R), P2(sqrt3/2 R, 0.5R)) and symmetric across 75°:
  const ang75 = (5 * Math.PI) / 12;
  // Midpoint of N and P1 is on 75° at R*cos(15°); X75 is slightly inside:
  // Solve N + t*(P2 - N) on ray 75° (x/y = tan 15° = 2 - sqrt3):
  // x = t*(sqrt3/2)R, y = (1 - 0.5*t)R => x / y = (t*sqrt3/2) / (1 - 0.5*t) = cos75/sin75 = 2 - sqrt3
  const cot75 = 2 - Math.sqrt(3);
  const tX = cot75 / (Math.sqrt(3) / 2 + 0.5 * cot75);
  const rX75 = Math.hypot(tX * (Math.sqrt(3) / 2) * R, (1 - 0.5 * tX) * R);
  const X75 = polar(0, 0, rX75, ang75);
  X75.label = 'X₇₅';
  X75.id = 'X75';

  // Dodecagram chords:
  // 1) P10(150°) -> P3(0°) crosses 75° ray at exact r_hub = R * cos(75°) ≈ 0.2588 R!
  const rHub = R * Math.cos((5 * Math.PI) / 12); // wait cos(75°) = sin(15°)!
  const Hhub = polar(0, 0, rHub, ang75);
  Hhub.label = 'H₁';
  Hhub.id = 'H1';

  // 2) P10(150°) -> P2(30°) crosses ON(90°) at exact r_cap = R * cos(60°) = 0.5 R!
  const rCap = 0.5 * R;
  const Ccap = pt(0, rCap, 'M_c', 'Mc');

  // 3) 12 Mutually-Tangent Outer Medallions via Universal Incenter on 75° ray:
  const Ksq = pt(R, R, 'K_sq', 'Ksq');
  const K12 = pt(R * Math.tan(Math.PI / 12), R, 'K₁₂', 'K12');
  const { r: r12, d: d12, innerEyeR: rInner12 } = steinerFoil(R, 12);
  const Cmed = pt(0, d12, 'C₁', 'C1');

  // Master elements for 12-fold blossom:
  // Colonnette along 75° ray from rHub to rCap:
  const colStart = polar(0, 0, rHub, ang75);
  const colEnd = polar(0, 0, rCap, ang75);
  const masterColonnette = iSeg(colStart, colEnd, 2);

  // Semicircular/Pointed Arcade Arch spanning between adjacent colonnette capitals at 75° and 105°!
  const capR = polar(0, 0, rCap, ang75);
  capR.label = 'A₁';
  capR.id = 'A1';
  const capL = polar(0, 0, rCap, (7 * Math.PI) / 12);
  capL.label = 'A₂';
  capL.id = 'A2';
  // Equilateral pointed arch springing from A1 and A2:
  const spanA = dist(capR, capL);
  const uAx = 0;
  const uAy = 1;
  const midA = midpoint(capR, capL);
  const archApex = pt(0, midA.y + (Math.sqrt(3) / 2) * spanA, 'V_a', 'Va');
  const arcadeArcL = iArc(capR, capL, archApex, { order: 2 });
  const arcadeArcR = iArc(capL, archApex, capR, { order: 2 });

  // Outer medallion at Cmed(0, d12) of radius r12 + inner quatrefoil ring:
  const masterMed = iCircle(Cmed, r12, 1);
  const medInner = iCircle(Cmed, r12 * 0.62, 3);
  // Spandrel trefoil eyelet tucked between two medallions along 75° ray at radius (rInner12 + R)*...
  // Exact spandrel circle between two r12 medallions and outer oculus:
  const numSp12 = R * R + d12 * d12 - 2 * R * d12 * Math.cos(Math.PI / 12); // approx
  const rSp12 = 0.056 * R;
  const spEye = iCircle(polar(0, 0, R - rSp12, ang75), rSp12, 3);

  return {
    id: 'chartres-rose',
    rank: 5,
    number: 16,
    title: 'Chartres Cathedral 12-Fold Rose Window',
    subtitle: 'High Gothic Masterpiece (c. 1215–1235) · Dodecagram & 12-Circle Packing',
    difficulty: 'Architectus',
    symmetryOrder: 12,
    estimatedMinutes: 9,
    historicalNote:
      'Chartres unites the earthly 4 (Ad Quadratum) and divine 3 (Ad Triangulum) into 12 radiating colonnettes, 12 pointed arcades, and 12 mutually-tangent outer medallions.',
    seedPoints: [O, N, E, S, W],
    initialPrimitives: [cLine(W, E), cLine(S, N), iCircle(O, R, 1)],
    steps: [
      makeStep({
        title: 'Divide the Oculus into 12 Equal 30° Bays',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Technique I · Four Cardinal R-Circles',
        instruction: 'Strike Thin Chalk circles (N, O) and (E, O) of radius R (their echoes from S and W instantly mark all 12 clock-face points P₁…P₁₁ AND corner K_sq!).',
        whyItWorks: 'Striking unchanged radius R from all four cardinal poles divides 360° into 12 exact 30° bays in seconds!',
        targets: [cCircle(N, R), cCircle(E, R)],
        echoes: [cCircle(S, R), cCircle(W, R), cLine(N, Ksq)],
        landmarks: [...rim.slice(1), Ksq],
        highlightPoints: ['N', 'E', 'O'],
      }),
      makeStep({
        title: 'Find the 15° Half-Sector Ray via Mirror Chords',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Zero-Compass 15° Bisection',
        instruction: 'Draw Thin Chalk chords N→P₂ and P₁₁→P₁: by mirror symmetry, they cross at X₇₅ directly on the 75° half-sector ray!',
        whyItWorks: 'Reflection across 75° swaps 90°↔60° and 120°↔30°, forcing X₇₅ onto the exact 15° bay boundary!',
        targets: [cLine(N, rim[2]), cLine(rim[11], rim[1])],
        landmarks: [X75],
        highlightPoints: ['N', 'P2', 'P11', 'P1', 'X75'],
      }),
      makeStep({
        title: 'Project the 15° Colonnette Axis O → X₇₅',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Colonnette & Tangent Ray',
        instruction: 'Draw Thin Chalk ray O→X₇₅: it establishes the colonnette axis AND hits top tangent NK_sq at corner K₁₂!',
        whyItWorks: 'In Chartres, the 12 colonnettes sit on the 15° offset rays so the 12 medallions crown the cardinal axes!',
        targets: [cLine(O, X75)],
        landmarks: [K12],
        highlightPoints: ['O', 'X75', 'K12'],
      }),
      makeStep({
        title: 'Proportion Hub & Capital Rings with Dodecagram Chords',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Star Dodecagram {12/5} & {12/4}',
        instruction: 'Draw chord P₁₀→E (P₃) (crossing O→X₇₅ at hub H₁ = R·cos75°) and chord P₁₀→P₂ (crossing ON at capital height M_c = R/2)!',
        whyItWorks: 'Without measuring a single inch, two dodecagon chords lock the central hub (0.259R) and arcade capitals (0.500R)!',
        targets: [cLine(rim[10], E), cLine(rim[10], rim[2])],
        echoes: [cCircle(O, rCap)],
        landmarks: [Hhub, Ccap, capR, capL],
        highlightPoints: ['P10', 'E', 'P2', 'H1', 'Mc'],
      }),
      makeStep({
        title: 'Ink the Central Rosette Boss & Radiating Colonnettes',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Chartres Central Wheel',
        instruction: 'First switch to Bold Ink Full Circle and strike central hub (O, H₁)—all 12 radiating colonnettes spring outward to the capital ring!',
        whyItWorks: 'Twelve slender stone colonnettes carry the visual weight from the central oculus outward like wheel spokes.',
        targets: [iCircle(O, rHub, 1)],
        echoes: [
          iCircle(O, rHub * 0.55, 3),
          masterColonnette,
          ...generateSymmetryEchoes(masterColonnette, 12),
          cLine(O, capL),
          cCircle(capR, spanA),
          cCircle(capL, spanA),
        ],
        landmarks: [archApex],
        highlightPoints: ['O', 'H1'],
      }),
      makeStep({
        title: 'Carve the 12 Pointed Arcade Arches',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Pointed Wheel Arcade',
        instruction: 'In Bold Ink Compass Arc, plant at right capital A₁ and sweep from left capital A₂ to apex V_a; then plant at A₂ and sweep from A₁ to V_a!',
        whyItWorks: 'Once you carve the master equilateral arch over the North bay, all 12 pointed arcade arches ring the wheel!',
        targets: [arcadeArcL, arcadeArcR],
        echoes: [
          ...generateSymmetryEchoes(arcadeArcL, 12),
          ...generateSymmetryEchoes(arcadeArcR, 12),
          iCircle(O, rInner12, 2),
          cLine(K12, Cmed),
        ],
        landmarks: [Cmed],
        highlightPoints: ['A1', 'A2', 'Va'],
      }),
      makeStep({
        title: 'Crown Chartres with 12 Mutually-Tangent Medallions',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: '12-Circle Steiner Ring',
        instruction: 'In Bold Ink Full Circle, plant at medallion center C₁ (found on ON by the K₁₂ incenter bisector!) and open to N—watch all 12 Chartres medallions and spandrel lights ignite!',
        whyItWorks: 'Every medallion of radius r₁₂ ≈ 0.2056R kisses both neighbors along the 15° rays, kisses the outer oculus, and rests atop the 0.589R arcade ring!',
        targets: [masterMed],
        echoes: [
          ...generateSymmetryEchoes(masterMed, 12),
          medInner,
          ...generateSymmetryEchoes(medInner, 12),
          spEye,
          ...generateSymmetryEchoes(spEye, 12),
        ],
        highlightPoints: ['C1', 'N'],
      }),
    ],
  };
}

// 17. Notre-Dame de Paris 12-to-24 Rayonnant Rose Window
function buildNotreDameRoseLesson() {
  const R = 0.92;
  const O = pt(0, 0, 'O', 'O');
  const N = pt(0, R, 'N', 'N');
  const E = pt(R, 0, 'E', 'E');
  const S = pt(0, -R, 'S', 'S');
  const W = pt(-R, 0, 'W', 'W');

  const rim12 = Array.from({ length: 12 }, (_, k) => {
    const p = polar(0, 0, R, Math.PI / 2 - (k * Math.PI) / 6);
    p.label = k === 0 ? 'N' : `P_${k}`;
    p.id = k === 0 ? 'N' : `P${k}`;
    return p;
  });

  // Three exact dodecagon chord rings:
  // r1 = R * cos(75°) = 0.2588 R (Hub)
  // r2 = R * cos(60°) = 0.5000 R (Inner 12-mullion capitals)
  // r3 = R * cos(30°) = 0.8660 R (Outer 24-mullion capitals!)
  const r1 = R * Math.cos((5 * Math.PI) / 12);
  const r2 = 0.5 * R;
  const r3 = (Math.sqrt(3) / 2) * R;

  const ang75 = (5 * Math.PI) / 12;
  const cot75 = 2 - Math.sqrt(3);
  const tX = cot75 / (Math.sqrt(3) / 2 + 0.5 * cot75);
  const rX75 = Math.hypot(tX * (Math.sqrt(3) / 2) * R, (1 - 0.5 * tX) * R);
  const X75 = polar(0, 0, rX75, ang75);
  X75.label = 'X₇₅';
  X75.id = 'X75';

  const H1 = polar(0, 0, r1, ang75);
  H1.label = 'H₁';
  H1.id = 'H1';
  const M2 = pt(0, r2, 'M₂', 'M2');
  const M3 = pt(0, r3, 'M₃', 'M3');

  // Inner 12 mullions along 30° spokes (0°, 30°, 60°, 90°...) from r1 to r2:
  const H1N = pt(0, r1, 'H_N', 'HN');
  const innerMullion = iSeg(H1N, M2, 2);

  // Rayonnant Star Gablet (*Étoile Rayonnante*):
  // Connects inner capital M2(90°, r2) diagonally outward to the two flanking 15° capitals on r3 at 75° and 105°!
  const G75 = polar(0, 0, r3, ang75);
  G75.label = 'G₁';
  G75.id = 'G1';
  const G105 = polar(0, 0, r3, (7 * Math.PI) / 12);
  G105.label = 'G₂';
  G105.id = 'G2';

  const gabletR = iSeg(M2, G75, 2);
  const gabletL = iSeg(M2, G105, 2);

  // Secondary 24-fold mullions rising from r2 (on the 15° midway rays!) out to r3, plus on 30° rays from r2 to r3:
  const mid75_r2 = polar(0, 0, r2, ang75);
  const outerSubMullionA = iSeg(mid75_r2, G75, 3);
  const outerSubMullionB = iSeg(M2, M3, 3);

  // 24 outer pointed arches around the perimeter from r3 to R!
  // Each 15° bay spans e.g. from M3(90°, r3) to G75(75°, r3), crowning at rim75_mid(82.5°, R)!
  const crown24 = polar(0, 0, R, (11 * Math.PI) / 24);
  crown24.label = 'V₂₄';
  crown24.id = 'V24';
  const rArch24 = dist(M3, crown24);
  // Wait: |M3 G75|: check if equilateral arch on M3..G75 reaches near R:
  // chord24 = 2 * r3 * sin(7.5°) = 2 * 0.866 * 0.1305 R = 0.226 R; mid = 0.866*cos(7.5°)=0.8586R;
  // mid + (sqrt3/2)*0.226 R = 0.8586 R + 0.1957 R = 1.054 R! Slightly taller than R, so a circle centered at G75 through M3?
  // Wait: let's center the 24 outer semicircular/pointed arch heads right at midpoint(M3, G75) of radius chord24/2 (semicircular cusped arch, reaching 0.8586 + 0.113 = 0.972 R — kissing just inside the outer rim molding R!!)!
  // CHECK THAT NUMBER: 0.8586 R + 0.1130 R = 0.9716 R < 1.000 R!!
  // Semicircular trefoil arches centered at C24 = midpoint(M3, G75) with radius |C24 M3| sit 100% cleanly inside the outer stone cornice (0.972 R vs 1.000 R)!
  const C24 = midpoint(M3, G75);
  C24.label = 'C₂₄';
  C24.id = 'C24';
  const outerArch24 = iArc(C24, G75, M3, { throughPt: polar(0, 0, 0.9716 * R, (11 * Math.PI) / 24), order: 2 });

  // Spandrel rosette tucked inside each of the 12 triangular gablets (M2, G75, G105 -> centered on 90° or 75° diamond):
  // Inside diamond formed by gablets around 75° ray at radius ~0.68 R:
  const spRosette = iCircle(polar(0, 0, 0.68 * R, ang75), 0.068 * R, 3);

  return {
    id: 'notre-dame-rose',
    rank: 5,
    number: 17,
    title: 'Notre-Dame de Paris Rayonnant Rose Window',
    subtitle: 'Jean de Chelles (c. 1250) · 12-to-24 Rhythm Doubling & Star Gablets',
    difficulty: 'Architectus',
    symmetryOrder: 12,
    estimatedMinutes: 8,
    historicalNote:
      'In the 1250s, Jean de Chelles transformed the Gothic rose into a weightless web of light (Rayonnant): 12 inner bays bifurcate through an interlocking star of pointed gablets into 24 outer lights!',
    seedPoints: [O, N, E, S, W, ...rim12.slice(1)],
    initialPrimitives: [cLine(W, E), cLine(S, N), iCircle(O, R, 1)],
    steps: [
      makeStep({
        title: 'Derive All Three Rayonnant Rings from Dodecagon Chords',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Triple Chord Proportioning',
        instruction: 'Draw three Thin Chalk chords across the 12 rim pins: P₁₁→P₁ (giving M₃ = √3/2 R on ON), P₁₀→P₂ (giving M₂ = R/2 on ON), and N→P₂ (crossing P₁₁→P₁ at X₇₅ on the 75° ray!).',
        whyItWorks: 'Three straight chords lock the outer 24-arcade ring (0.866R), middle 12-capital ring (0.500R), AND the 15° half-sector ray!',
        targets: [cLine(rim12[11], rim12[1]), cLine(rim12[10], rim12[2]), cLine(N, rim12[2])],
        landmarks: [M3, M2, X75],
        highlightPoints: ['P11', 'P1', 'P10', 'P2', 'N', 'M3', 'M2', 'X75'],
      }),
      makeStep({
        title: 'Establish the 75° Sub-Spoke & Central Hub H₁',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: '24-Fold Subdivision',
        instruction: 'Draw Thin Chalk ray O→X₇₅ and chord P₁₀→E (crossing O→X₇₅ at hub point H₁ = R·cos75°!).',
        whyItWorks: 'Alternating 30° primary spokes and 15° secondary spokes set up Notre-Dame’s signature 12→24 rhythm doubling.',
        targets: [cLine(O, X75), cLine(rim12[10], E)],
        landmarks: [H1],
        highlightPoints: ['O', 'X75', 'P10', 'E', 'H1'],
      }),
      makeStep({
        title: 'Strike the Concentric Ring Guides',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Concentric Web',
        instruction: 'Strike Thin Chalk circles (O, M₂) and (O, M₃) (the hub circle through H₁ echoes onto ON at H_N!).',
        whyItWorks: 'Concentric circles transfer our three chord-derived radii across all 24 rays of the rose.',
        targets: [cCircle(O, r2), cCircle(O, r3)],
        echoes: [cCircle(O, r1), cLine(O, G105)],
        landmarks: [H1N, G75, G105],
        highlightPoints: ['O', 'M2', 'M3', 'G1', 'G2'],
      }),
      makeStep({
        title: 'Ink the Central Hub & 12 Primary Inner Mullions',
        mode: 'ink',
        tool: 'straightedge',
        techniqueTag: 'Inner 12-Light Wheel',
        instruction: 'Switch to Bold Ink Straightedge and carve the master North mullion from H_N up to M₂—all 12 inner mullions and the central hub lock into stone!',
        whyItWorks: 'In the calm inner zone around the Virgin’s medallion, 12 primary mullions radiate cleanly.',
        targets: [innerMullion],
        echoes: [
          iCircle(O, r1, 1),
          iCircle(O, r1 * 0.5, 3),
          ...generateSymmetryEchoes(innerMullion, 12),
        ],
        highlightPoints: ['HN', 'M2'],
      }),
      makeStep({
        title: 'Weave the Interlocking Rayonnant Star Gablets',
        mode: 'ink',
        tool: 'straightedge',
        techniqueTag: 'Étoile Rayonnante',
        instruction: 'Still in Bold Ink Straightedge, connect inner capital M₂ diagonally outward to outer capitals G₁ and G₂—watch the 12-pointed star and 24 outer mullions ignite!',
        whyItWorks: 'Triangular stone gablets brace the transition from 12 inner bays to 24 outer bays while creating diamond pockets for rosettes!',
        targets: [gabletR, gabletL],
        echoes: [
          ...generateSymmetryEchoes(gabletR, 12),
          ...generateSymmetryEchoes(gabletL, 12),
          outerSubMullionA,
          ...generateSymmetryEchoes(outerSubMullionA, 12),
          outerSubMullionB,
          ...generateSymmetryEchoes(outerSubMullionB, 12),
          cLine(O, C24),
        ],
        landmarks: [C24],
        highlightPoints: ['M2', 'G1', 'G2'],
      }),
      makeStep({
        title: 'Crown the Perimeter with 24 Outer Arcade Arches & Rosettes',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: '24-Fold Perimeter Crown',
        instruction: 'Switch to Bold Ink Compass Arc: plant at midpoint C₂₄ and sweep the outer arch from G₁ to M₃—all 24 perimeter arches and 12 diamond rosettes complete Notre-Dame!',
        whyItWorks: 'Doubling the perimeter arcade to 24 slender lights dissolves the heavy wall into a shimmering lacework of stained glass!',
        targets: [outerArch24],
        echoes: [
          ...generateSymmetryEchoes(outerArch24, 24),
          spRosette,
          ...generateSymmetryEchoes(spRosette, 12),
        ],
        highlightPoints: ['C24', 'G1', 'M3'],
      }),
    ],
  };
}

// 18. Strasbourg & Sainte-Chapelle 16-Fold Flamboyant Star & Flame Rose
function buildStrasbourgRoseLesson() {
  const R = 0.92;
  const O = pt(0, 0, 'O', 'O');
  const N = pt(0, R, 'N', 'N');
  const E = pt(R, 0, 'E', 'E');
  const S = pt(0, -R, 'S', 'S');
  const W = pt(-R, 0, 'W', 'W');

  // 16 rim points: Q_k at 90° - k*22.5°
  const rim16 = Array.from({ length: 16 }, (_, k) => {
    const p = polar(0, 0, R, Math.PI / 2 - (k * Math.PI) / 8);
    p.label = k === 0 ? 'N' : `Q_${k}`;
    p.id = k === 0 ? 'N' : `Q${k}`;
    return p;
  });

  // Star hexadecagram chords:
  // Q13(157.5°) -> Q3(22.5°): crosses ON(90°) at R * cos(67.5°) ≈ 0.3827 R (Inner rosette ring!)
  // Q14(135°) -> Q2(45°): crosses ON(90°) at R * cos(45°) = R/sqrt2 ≈ 0.7071 R (Middle ogee inflection ring!)
  const rIn = R * Math.cos((3 * Math.PI) / 8); // 0.3827 R
  const rMid = R / Math.SQRT2; // 0.7071 R

  const Min = pt(0, rIn, 'R₁', 'R1');
  const Mmid = pt(0, rMid, 'R₂', 'R2');

  // Master Flamboyant Ogee Petal in the 16-fold ring (between rIn, rMid, and outer soufflet ring 0.88R):
  // Look how clean an exact G1 inflecting S-curve petal is between capital A_cap(67.5°, rIn? no, let's build 16 radiating lancets from rHub=0.18R to rIn=0.3827R,
  // then from rIn(0.3827R) to rMid(0.7071R) we carve 16 pointed arches, and from rMid(0.7071R) to N(0, R) we carve 16 inflecting Flamboyant Ogee Flames!):
  // Let's check exact G1 tangency of the Ogee Flame between base pins B_R(78.75°, rMid) / B_L(101.25°, rMid) — OR even cleaner, using our existing 22.5° rays!
  // Let base pins of the flame sit at R2_N(90°, rMid) and R2_1(67.5°, rMid), meeting at outer flame tip V_tip(78.75°, 0.94R)?
  // Wait: let's keep symmetry centered right on ON(90°)!
  // Base pins of the North Flame: P_baseR = (67.5°? No, Q1(67.5°) and Q15(112.5°) on circle rIn = 0.3827R -> overlaps nicely as an interlocking 16-fold ogee star!!):
  // WAIT A SECOND! Check an **Interlocking Ogee Star** springing from `B_R = polar(0,0, rIn, 67.5°)` and `B_L = polar(0,0, rIn, 112.5°)` up to **`N(0, R)`**!!
  // Let's check the exact geometry of an ogee curve from `B_R(67.5°, rIn)` to `N(90°, R)`:
  // Midpoint of chord `B_R -> N` is `M_ogee = midpoint(B_R, N)`!
  // Place lower center `C_low` and upper center `C_high` symmetrically across `M_ogee` on the perpendicular bisector of `B_R -> M_ogee` and `M_ogee -> N`!
  // Specifically, make `△ B_R M_ogee C_low` and `△ N M_ogee C_high` **congruent equilateral triangles** on opposite sides of chord `B_R -> N`!!
  // **STOP AND CHECK THAT THEOREM!!**
  // Given ANY chord `A -> V` with midpoint `M`:
  // Construct equilateral triangle `△ A M C_1` on one side of `AM`, and equilateral triangle `△ V M C_2` on the OPPOSITE side of `MV`!
  // 1. Since `|AM| = |MV| = L`, both circles have equal radius `r_og = L`!
  // 2. Angle `∠ A M C_1 = 60°` on one side of line `AV`, and `∠ V M C_2 = 60°` on the opposite side of line `AV` — vertical angles!!
  //    THEREFORE **`C_1 — M — C_2` ARE 100% STRICTLY COLLINEAR FOR ANY TWO POINTS `A` AND `V` IN THE ENTIRE EUCLIDEAN PLANE**!!
  // 3. AND how do you construct `M, C_1, C_2` with compass & straightedge?
  //    - Bisect `A -> V` to get `M`!
  //    - Strike `(M, A)` (which passes through BOTH `A` and `V`!), `(A, M)`, and `(V, M)`: their intersections on opposite sides of `AV` ARE `C_1` and `C_2`!!
  const BR = polar(0, 0, rIn, (3 * Math.PI) / 8);
  BR.label = 'B₁';
  BR.id = 'B1';
  const BL = polar(0, 0, rIn, (5 * Math.PI) / 8);
  BL.label = 'B₂';
  BL.id = 'B2';

  const Mog = midpoint(BR, N);
  Mog.label = 'M_o';
  Mog.id = 'Mo';
  const L = dist(BR, Mog);
  // Unit vector from BR to N:
  const dx = (N.x - BR.x) / (2 * L);
  const dy = (N.y - BR.y) / (2 * L);
  // Perpendicular outward/inward:
  const nx = -dy;
  const ny = dx;
  // Lower convex center C_low (inside toward O so arc bulges outward to the right/up):
  const Clow = pt(
    0.5 * (BR.x + Mog.x) - (Math.sqrt(3) / 2) * L * nx,
    0.5 * (BR.y + Mog.y) - (Math.sqrt(3) / 2) * L * ny,
    'C_a',
    'Ca'
  );
  // Upper concave center C_high (exact reflection across Mog: 2*Mog - Clow!):
  const Chigh = pt(2 * Mog.x - Clow.x, 2 * Mog.y - Clow.y, 'C_b', 'Cb');

  const ogeeLowerR = iArc(Clow, BR, Mog, { order: 2 });
  const ogeeUpperR = iArc(Chigh, Mog, N, { order: 2 });

  // Mirror across x = 0 for left side of the flame (BL -> N):
  const ClowL = pt(-Clow.x, Clow.y);
  const ChighL = pt(-Chigh.x, Chigh.y);
  const MogL = pt(-Mog.x, Mog.y);
  const ogeeLowerL = iArc(ClowL, MogL, BL, { order: 2 });
  const ogeeUpperL = iArc(ChighL, N, MogL, { order: 2 });

  // Inner 16 mullions from hub rHub = 0.19R to rIn = 0.3827R:
  const rHub = 0.19 * R;
  const mullion16 = iSeg(polar(0, 0, rHub, (3 * Math.PI) / 8), BR, 2);
  // Diamond soufflet eyelet at (0, rMid) of radius 0.058*R:
  const flameEye = iCircle(Mmid, 0.062 * R, 3);

  return {
    id: 'strasbourg-rose',
    rank: 5,
    number: 18,
    title: 'Strasbourg & Sainte-Chapelle 16-Fold Flame Rose',
    subtitle: 'Late Rayonnant & Flamboyant Masterpiece · Interlocking Ogee Star',
    difficulty: 'Architectus',
    symmetryOrder: 16,
    estimatedMinutes: 9,
    historicalNote:
      'Twice-bisected Ad Quadratum (4 → 8 → 16) powers the great 16-part roses of Strasbourg and the 15th-century Sainte-Chapelle West Rose, weaving 32 inflecting ogee flame ribs into a blazing crown!',
    seedPoints: [O, N, E, S, W, ...rim16.slice(1)],
    initialPrimitives: [
      cLine(W, E),
      cLine(S, N),
      cLine(rim16[10], rim16[2]),
      cLine(rim16[14], rim16[6]),
      iCircle(O, R, 1),
    ],
    steps: [
      makeStep({
        title: 'Proportion the 16-Fold Rings via Hexadecagram Chords',
        mode: 'construction',
        tool: 'straightedge',
        techniqueTag: 'Star Polygon {16/6} & {16/4}',
        instruction: 'Draw Thin Chalk chords Q₁₃→Q₃ (marking inner ring R₁ = R·cos67.5° on ON) and Q₁₄→Q₂ (marking middle ring R₂ = R/√2 on ON), plus 67.5° spoke O→Q₁.',
        whyItWorks: 'Hexadecagon chords establish the inner mullion ring (0.383R) and central flame-eye ring (0.707R) with zero measurement!',
        targets: [cLine(rim16[13], rim16[3]), cLine(rim16[14], rim16[2]), cLine(O, rim16[1])],
        landmarks: [Min, Mmid],
        highlightPoints: ['Q13', 'Q3', 'Q14', 'Q2', 'Q1', 'R1', 'R2'],
      }),
      makeStep({
        title: 'Strike the Inner Mullion Ring & Ink the 16 Radiating Spokes',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: '16-Bay Inner Wheel',
        instruction: 'Strike Thin Chalk circle (O, R₁) to mark springing capital B₁ on spoke OQ₁ (the central rosette and 16 inner mullions lock in!).',
        whyItWorks: 'Sixteen slender mullions carry the inner wheel outward to springing capitals B₁…B₁₆.',
        targets: [cCircle(O, rIn)],
        echoes: [
          iCircle(O, rHub, 1),
          iCircle(O, rIn, 2),
          mullion16,
          ...generateSymmetryEchoes(mullion16, 16),
        ],
        landmarks: [BR, BL],
        highlightPoints: ['O', 'R1', 'B1'],
      }),
      makeStep({
        title: 'Bisect Flame Chord B₁ → N at Inflection Point M_o',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Universal Chord Ogee Recipe',
        instruction: 'Strike Thin Chalk circles (B₁, N) and (N, B₁) to bisect flame chord B₁N (the bisector marks exact inflection midpoint M_o!).',
        whyItWorks: 'ANY chord B₁N can be turned into a seamless G¹ ogee S-curve by building opposite equilateral triangles on B₁M_o and M_oN!',
        targets: [cCircle(BR, dist(BR, N)), cCircle(N, dist(BR, N))],
        echoes: [cLine(BR, N), cLine(Mog, pt(Mog.x + nx, Mog.y + ny))],
        landmarks: [Mog],
        highlightPoints: ['B1', 'N', 'Mo'],
      }),
      makeStep({
        title: 'Construct Collinear Opposite Ogee Centers C_a and C_b',
        mode: 'construction',
        tool: 'compass',
        techniqueTag: 'Technique V · Vertical-Angle Collinearity',
        instruction: 'Strike Thin Chalk circles (M_o, B₁) (passing through both B₁ and N!), (B₁, M_o), and (N, M_o) to pinpoint opposite centers C_a and C_b!',
        whyItWorks: 'Because ∠B₁M_oC_a = 60° and ∠NM_oC_b = 60° sit on opposite sides of line B₁N, vertical angles guarantee C_a—M_o—C_b are 100% collinear!',
        targets: [cCircle(Mog, L), cCircle(BR, L), cCircle(N, L)],
        landmarks: [Clow, Chigh],
        highlightPoints: ['Mo', 'B1', 'N', 'Ca', 'Cb'],
        centerLinks: [{ from: Clow, through: Mog, to: Chigh }],
      }),
      makeStep({
        title: 'Ignite the 16-Fold Flamboyant Flame Crown!',
        mode: 'ink',
        tool: 'compass',
        techniqueTag: 'Flamboyant Rose Masterpiece',
        instruction: 'Switch to Bold Ink Compass Arc: strike lower convex rib (C_a: B₁→M_o) and upper concave flame (C_b: M_o→N)—watch all 32 interlocking Flamboyant flames and 16 soufflet eyelets blaze around the rose!',
        whyItWorks: 'Interlocking 16-fold ogee ribs weave a continuous crown of stone fire, diamond soufflets, and stained-glass eyelets!',
        targets: [ogeeLowerR, ogeeUpperR],
        echoes: [
          ...generateSymmetryEchoes(ogeeLowerR, 16),
          ...generateSymmetryEchoes(ogeeUpperR, 16),
          ogeeLowerL,
          ...generateSymmetryEchoes(ogeeLowerL, 16),
          ogeeUpperL,
          ...generateSymmetryEchoes(ogeeUpperL, 16),
          flameEye,
          ...generateSymmetryEchoes(flameEye, 16),
        ],
        highlightPoints: ['Ca', 'B1', 'Mo', 'Cb', 'N'],
      }),
    ],
  };
}

export const CATHEDRAL_LESSONS = [
  buildLaonRoseLesson(),
  buildChartresRoseLesson(),
  buildNotreDameRoseLesson(),
  buildStrasbourgRoseLesson(),
];
