/**
 * Compendium of the 7 Sacred Circle-Positioning Techniques in Gothic Geometry.
 * Powers the interactive "Mason's Codex" visualizer so students understand HOW and WHY
 * circles sit at exact geometric positions relative to one another without numbers.
 */

import { cLine, cCircle, iSeg, iCircle, iArc, pt, polar, steinerFoil } from './curriculum-helpers.js';

export const GOTHIC_TECHNIQUES = [
  {
    id: 'ad-triangulum',
    numeral: 'I',
    latin: 'Ad Triangulum & Vesica Piscis',
    title: 'Shared-Radius Twin Circles (√3 Engine)',
    ratioFormula: 'd = R   ⇒   Altitude h = (√3 / 2) R,   6 × 60° = 360°',
    summary:
      'Two equal circles whose centers sit directly on each other’s rims intersect to form an equilateral triangle, an exact perpendicular bisector, and a 6- or 12-fold rose skeleton.',
    howToPosition: [
      'Plant circle 1 at A with radius R = |AB|; plant circle 2 at B with the UNCHANGED compass opening R.',
      'Their upper and lower intersections V and V′ sit at distance R from both A and B, forming equilateral △ABV and bisecting AB at O without a ruler.',
      'Walking that same unchanged radius R around an oculus (O, R) steps off 6 exact 60° vertices; bisecting once yields the 12-part High Gothic rose.',
    ],
    usedIn: 'Equilateral Arches, Chartres 12-Fold Rose, Spherical Trefoils, Notre-Dame Rose',
    buildDiagram() {
      const A = pt(-0.48, -0.25, 'A');
      const B = pt(0.48, -0.25, 'B');
      const R = 0.96;
      const h = (Math.sqrt(3) / 2) * R;
      const V = pt(0, -0.25 + h, 'V');
      const Vp = pt(0, -0.25 - h * 0.55, 'V′');
      const O = pt(0, -0.25, 'O');
      return {
        points: [A, B, V, O],
        primitives: [
          cLine(A, B),
          cLine(V, Vp),
          cCircle(A, R),
          cCircle(B, R),
          iSeg(A, B, 2),
          iSeg(A, V, 3),
          iSeg(B, V, 3),
          iArc(B, A, V, { order: 1 }),
          iArc(A, V, B, { order: 1 }),
        ],
        centerLinks: [{ from: A, through: O, to: B, label: 'd = R (Mutual Center-on-Rim)' }],
      };
    },
  },
  {
    id: 'ad-quadratum',
    numeral: 'II',
    latin: 'Ad Quadratum (Quadratura)',
    title: 'Nested Rotating Squares (√2 Harmonic Rings)',
    ratioFormula: 'R₀ : R₁ : R₂ : R₃  =  1 : 1/√2 : 1/2 : 1/(2√2)',
    summary:
      'Inscribing rotated 45° squares inside circles steps concentric Rose Window rings and mullion thicknesses down by exact powers of 1/√2 without measuring.',
    howToPosition: [
      'Draw outer oculus (O, R) with cardinal axes N, E, S, W and connect N–E–S–W to form rotated square S₁ of half-side R/√2.',
      'Strike inner circle (O, R/√2) tangent to the four sides of S₁! Every new rotated square halves the area and scales radius by 1/√2 ≈ 0.7071.',
      'Subtracting the oculus radius R from the circumscribed square diagonal √2·R leaves corner segment (√2 − 1)R — the exact radius of 4 mutually-tangent packed quatrefoil circles!',
    ],
    usedIn: 'Laon & Lausanne Roses, Lincoln North Rose, Packed Quatrefoils, Strasbourg 16-Fold Rose',
    buildDiagram() {
      const O = pt(0, 0, 'O');
      const R = 0.92;
      const r1 = R / Math.SQRT2;
      const r2 = R * 0.5;
      const N = pt(0, R, 'N');
      const E = pt(R, 0, 'E');
      const S = pt(0, -R, 'S');
      const W = pt(-R, 0, 'W');
      const d1 = polar(0, 0, r1, Math.PI / 4);
      const d2 = polar(0, 0, r1, (3 * Math.PI) / 4);
      const d3 = polar(0, 0, r1, (5 * Math.PI) / 4);
      const d4 = polar(0, 0, r1, (7 * Math.PI) / 4);
      return {
        points: [O, N, E, pt(d1.x, d1.y, 'R/√2'), pt(0, r2, 'R/2')],
        primitives: [
          cLine(W, E),
          cLine(S, N),
          cLine(d3, d1),
          cLine(d4, d2),
          iCircle(O, R, 1),
          iSeg(N, E, 2),
          iSeg(E, S, 2),
          iSeg(S, W, 2),
          iSeg(W, N, 2),
          iCircle(O, r1, 2),
          iSeg(d1, d2, 3),
          iSeg(d2, d3, 3),
          iSeg(d3, d4, 3),
          iSeg(d4, d1, 3),
          iCircle(O, r2, 3),
        ],
        centerLinks: [],
      };
    },
  },
  {
    id: 'annulus-trisection',
    numeral: 'III',
    latin: 'Annulus Concentricus & Tripartitio',
    title: 'Concentric Annuli & Seven-Circle R/3 Packing',
    ratioFormula: 'r_oculus = (R_out − R_in) / 2,   d_center = (R_out + R_in) / 2',
    summary:
      'Any circle tucked into the gap between two concentric curves has radius half the gap. For R_in = R/3, six outer circles of radius R/3 pack tangentially around an identical 7th central circle!',
    howToPosition: [
      'Inscribe a regular hexagon in (O, R). Two non-adjacent hexagon chords cross the vertical diameter at exact ±R/3 without guesswork!',
      'Strike central hub circle (O, R/3) and center ring (O, 2R/3).',
      'Plant 6 circles of radius R/3 at the 6 intersections on the 2R/3 ring: since sin(30°) = 1/2, every circle touches both neighbors, the outer rim, AND the central hub!',
    ],
    usedIn: 'Sainte-Chapelle Sexfoils, Reims Bar-Tracery Two-Light Oculus, Westminster Rose',
    buildDiagram() {
      const O = pt(0, 0, 'O');
      const R = 0.92;
      const r = R / 3;
      const prims = [
        cCircle(O, 2 * r),
        iCircle(O, R, 1),
        iCircle(O, r, 2),
      ];
      const pts = [O, pt(0, r, 'R/3'), pt(0, 2 * r, '2R/3')];
      for (let k = 0; k < 6; k++) {
        const ang = Math.PI / 2 + (k * Math.PI) / 3;
        const c = polar(0, 0, 2 * r, ang);
        prims.push(iCircle(c, r, 2));
        if (k === 0) pts.push(pt(c.x, c.y, 'C₁'));
      }
      return { points: pts, primitives: prims, centerLinks: [] };
    },
  },
  {
    id: 'universal-incenter',
    numeral: 'IV',
    latin: 'Centrum Tangentis Universale',
    title: 'Universal Tangent-Corner Incenter Packing (Any n-Foil)',
    ratioFormula: 'r_n = R · sin(π/n) / (1 + sin(π/n))   via   ∠OKN Bisector',
    summary:
      'How medieval masons packed 3, 5, 8, or 12 tangent circles inside an oculus with ZERO trigonometry: erect a rim tangent to meet the sector wall at K, and bisect corner ∠OKN!',
    howToPosition: [
      'Divide oculus (O, R) into 2n half-sectors of angle π/n: lobe axis ON and sector wall ray OQ.',
      'Draw the tangent line perpendicular to ON at rim point N until it hits extended sector wall OQ at corner K.',
      'Bisect angle ∠OKN with your compass! Where that bisector crosses ON is exact center C₁, because C₁ is the Euclid IV.4 Incenter equidistant from ray OQ and tangent NK!',
    ],
    usedIn: 'Billings Roundels XIX & XX (n=3), Octofoils (n=8), Chartres 12-Fold Medallion Ring (n=12)',
    buildDiagram() {
      const R = 0.86;
      const O = pt(0, -0.1, 'O');
      const N = pt(0, -0.1 + R, 'N');
      // Show n=3 (half-sector = 60 deg from North => angle 30 deg above +x)
      const wallAng = Math.PI / 6;
      const K = pt(R * Math.tan(Math.PI / 3), -0.1 + R, 'K');
      const { r, d } = steinerFoil(R, 3);
      const C1 = pt(0, -0.1 + d, 'C₁');
      const C2 = polar(0, -0.1, d, -Math.PI / 6);
      const C3 = polar(0, -0.1, d, (-5 * Math.PI) / 6);
      const T = polar(0, -0.1, d * Math.cos(Math.PI / 3), wallAng);
      return {
        points: [O, N, K, C1, pt(T.x, T.y, 'T')],
        primitives: [
          cLine(O, N),
          cLine(O, K),
          cLine(N, K),
          cLine(K, C1),
          iCircle(O, R, 1),
          iCircle(C1, r, 2),
          iCircle(C2, r, 2),
          iCircle(C3, r, 2),
        ],
        centerLinks: [{ from: K, through: C1, to: C1, label: '∠OKN Angle Bisector → C₁' }],
      };
    },
  },
  {
    id: 'tangent-center-theorem',
    numeral: 'V',
    latin: 'Linea Centrorum (G¹ Tangency)',
    title: 'The Tangent-Center Collinearity Theorem (Tudor & Ogee)',
    ratioFormula: 'Internal: |C₁C₂| = r₂ − r₁     |     External (Ogee): |C₁C₂| = r₁ + r₂',
    summary:
      'Two circular arcs flow into one another without a sharp corner IF AND ONLY IF both compass centers C₁, C₂ and their transition point T lie on a single straightedge line.',
    howToPosition: [
      'SAME-DIRECTION COMPOUND ARCH (Tudor): Place small haunch center C₁ between deep center C₂ and rim; shoot a straightedge from C₂ through C₁ to hit the haunch circle at exact tangent joint T!',
      'INFLECTING S-CURVE (Ogee / Mouchette): Place transition point M on the straight segment BETWEEN lower center C₁ and upper external center C₂ so curvature flips smoothly from convex to concave!',
    ],
    usedIn: 'Four-Centered Tudor Arches, Ogee Accolades, Carlisle Flowing Ribbons, Flamboyant Mouchettes',
    buildDiagram() {
      const A = pt(-0.72, -0.58, 'A');
      const B = pt(0.72, -0.58, 'B');
      const O = pt(0, -0.58, 'O');
      const r = 0.72;
      const h = Math.sqrt(3) * r;
      const V = pt(0, -0.58 + h, 'V');
      const M1 = pt(-0.36, -0.58 + h * 0.5, 'M₁');
      const M2 = pt(0.36, -0.58 + h * 0.5, 'M₂');
      const O3 = pt(-0.72, -0.58 + h, 'C₂');
      const O4 = pt(0.72, -0.58 + h, 'C₂′');
      return {
        points: [A, B, O, M1, O3, V],
        primitives: [
          cLine(A, B),
          cLine(O, O3),
          cLine(O, O4),
          cCircle(O, r),
          cCircle(O3, r),
          iSeg(A, B, 2),
          iArc(O, M1, A, { order: 1 }),
          iArc(O, B, M2, { order: 1 }),
          iArc(O3, M1, V, { order: 1 }),
          iArc(O4, V, M2, { order: 1 }),
        ],
        centerLinks: [{ from: O, through: M1, to: O3, label: 'Collinear O → M₁ → C₂' }],
      };
    },
  },
  {
    id: 'half-radius-fischblasen',
    numeral: 'VI',
    latin: ' Semicirculi Gyri & Radius Dimidius',
    title: 'Half-Radius (R/2) Swirling Fischblasen & Constant-Radius Webs',
    ratioFormula: 'd = R/2,  r = R/2   ⇒   Passes through O & kisses Outer Rim',
    summary:
      'Circles of radius R/2 centered halfway out along radial spokes simultaneously kiss the outer oculus AND meet at center O — unlocking swirling fish-bladders and Billings’ constant-radius stars.',
    howToPosition: [
      'Bisect n radial spokes of oculus (O, R) to locate midpoint centers at distance R/2.',
      'SWIRLING FISCHBLASEN (Carlisle Pl. XIV): Keep ONLY the leading semicircle of each R/2 circle — they form n chiral teardrops spinning around O!',
      'CONSTANT-RADIUS WEB (Billings XVII): Use 3 overlapping R/2 circles at 120° and strike secondary arcs of the EXACT SAME R/2 radius from their lens intersections!',
    ],
    usedIn: 'Carlisle Plate XIV, Lincoln Bishop’s Eye, Billings Roundels XV–XVIII, Late German Roses',
    buildDiagram() {
      const O = pt(0, 0, 'O');
      const R = 0.9;
      const r = R * 0.5;
      const prims = [iCircle(O, R, 1)];
      const pts = [O];
      const dirs = [Math.PI / 2, 0, -Math.PI / 2, Math.PI];
      const names = ['C_N', 'C_E', 'C_S', 'C_W'];
      dirs.forEach((ang, idx) => {
        const c = polar(0, 0, r, ang);
        const rim = polar(0, 0, R, ang);
        const lead = polar(c.x, c.y, r, ang + Math.PI / 2);
        prims.push(cCircle(c, r));
        prims.push(iArc(c, rim, O, { throughPt: lead, order: 2 }));
        pts.push(pt(c.x, c.y, names[idx]));
      });
      return { points: pts, primitives: prims, centerLinks: [] };
    },
  },
  {
    id: 'ad-pentagonum',
    numeral: 'VII',
    latin: 'Ad Pentagonum (Sectio Aurea √5)',
    title: 'Ptolemy’s √5 Compass Engine for 5- & 10-Fold Roses',
    ratioFormula: '|MN| = (√5 / 2) R   ⇒   |OP| = (φ − 1) R,   |NP| = Pentagon Chord',
    summary:
      'Swinging a single arc from radius-midpoint M(R/2, 0) through north apex N(0, R) down to the horizontal diameter constructs both the Golden Decagon and Regular Pentagon in two clicks.',
    howToPosition: [
      'In oculus (O, R) with horizontal diameter WE and north pole N(0, R), bisect OE at M(R/2, 0).',
      'Plant compass at M, open to N (exact distance √5/2 · R), and swing down to hit OW at point P.',
      'Segment |OP| is the exact side of a regular 10-gon (Golden Ratio), and chord |NP| steps cleanly 5 times around (O, R) to position 5-fold Cinquefoils and 10-spoke Wheel Windows!',
    ],
    usedIn: 'Amiens Rose Cinquefoils, Saint-Denis Wheel, Orvieto Cathedral Rose, English Decorated Cusps',
    buildDiagram() {
      const R = 0.9;
      const O = pt(0, 0, 'O');
      const N = pt(0, R, 'N');
      const E = pt(R, 0, 'E');
      const W = pt(-R, 0, 'W');
      const M = pt(R * 0.5, 0, 'M');
      const radMN = Math.hypot(R * 0.5, R);
      const P = pt(R * 0.5 - radMN, 0, 'P');
      const prims = [
        cLine(W, E),
        cLine(pt(0, -R), N),
        cCircle(M, radMN),
        iCircle(O, R, 1),
        iSeg(M, N, 3),
        iSeg(N, P, 2),
      ];
      for (let k = 0; k < 5; k++) {
        const a1 = Math.PI / 2 + (k * Math.PI * 2) / 5;
        const a2 = Math.PI / 2 + ((k + 1) * Math.PI * 2) / 5;
        prims.push(iSeg(polar(0, 0, R, a1), polar(0, 0, R, a2), 2));
      }
      return { points: [O, N, E, M, P], primitives: prims, centerLinks: [] };
    },
  },
];
