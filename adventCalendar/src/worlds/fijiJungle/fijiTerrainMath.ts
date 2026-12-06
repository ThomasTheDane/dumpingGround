import * as THREE from 'three';

/** Deterministic Mulberry32 PRNG for reproducible lush jungle placement and textures */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const TERRAIN_SIZE = 156;
export const TERRAIN_SEGMENTS = 184;
export const PLAYABLE_RADIUS = 23.5;
export const WATER_LEVEL = 0.0;
export const PLAYER_SPAWN_X = 0.0;
export const PLAYER_SPAWN_Z = 12.2;

export type VegetableId = 'carrot' | 'pumpkin' | 'turnip' | 'tomato' | 'leek';

export interface VegetableLandmark {
  readonly id: VegetableId;
  readonly name: string;
  readonly hidingType: 'bush' | 'tree-nook';
  readonly spotLabel: string;
  readonly clue: string;
  readonly accentColor: string;
  readonly x: number;
  readonly z: number;
  /** Height offset above local terrain surface where the vegetable rests */
  readonly heightOffset: number;
  /** Facing angle (radians) toward the open side of the bush or tree nook */
  readonly openAngle: number;
}

/**
 * Five carefully positioned hiding spots forming an inviting loop around the sunlit Fiji valley:
 * 2 tucked inside lush tropical bushes and 3 nestled inside sculpted tree nooks.
 */
export const VEGETABLE_LANDMARKS: readonly VegetableLandmark[] = [
  {
    id: 'carrot',
    name: 'Garden Carrot',
    hidingType: 'bush',
    spotLabel: 'Hibiscus fern bush',
    clue: 'A warm breeze rustles the flowering hibiscus ferns to the west…',
    accentColor: '#f2741f',
    x: -10.8,
    z: 4.8,
    heightOffset: 0.14,
    openAngle: 0.55,
  },
  {
    id: 'pumpkin',
    name: 'Golden Kabocha',
    hidingType: 'tree-nook',
    spotLabel: 'Banyan buttress nook',
    clue: 'Golden sunlight slips between the giant banyan roots to the northwest…',
    accentColor: '#e89b25',
    x: -11.2,
    z: -9.0,
    heightOffset: 0.24,
    openAngle: 0.72,
  },
  {
    id: 'turnip',
    name: 'Purple-Top Turnip',
    hidingType: 'bush',
    spotLabel: 'Creekside taro bush',
    clue: 'Check beneath the glossy taro leaves across the stepping stones to the east…',
    accentColor: '#b34ea8',
    x: 11.4,
    z: 4.1,
    heightOffset: 0.14,
    openAngle: -2.45,
  },
  {
    id: 'tomato',
    name: 'Heirloom Tomato',
    hidingType: 'tree-nook',
    spotLabel: 'High forked tree nook',
    clue: 'Look up into the mossy fork of the leaning rain tree to the northeast…',
    accentColor: '#df3329',
    x: 9.6,
    z: -10.6,
    heightOffset: 1.54,
    openAngle: -2.35,
  },
  {
    id: 'leek',
    name: 'Crisp Leek',
    hidingType: 'tree-nook',
    spotLabel: 'Hollow split-trunk nook',
    clue: 'Peek inside the mossy twin-trunk tree hollow along the northern ridge…',
    accentColor: '#7ec96b',
    x: -1.1,
    z: -16.0,
    heightOffset: 0.92,
    openAngle: 0.12,
  },
];

function hash2(ix: number, iz: number): number {
  const n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function valueNoise2D(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

export function fbm2D(x: number, z: number, octaves = 4): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise2D(x * freq + i * 19.3, z * freq - i * 11.7);
    norm += amp;
    amp *= 0.5;
    freq *= 2.04;
  }
  return sum / norm;
}

/** Sharp volcanic ridged noise evoking Fiji's lush Taveuni / Yasawa mountain peaks */
export function ridgedFbm2D(x: number, z: number, octaves = 4): number {
  let sum = 0;
  let amp = 0.55;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    const n = valueNoise2D(x * freq + i * 31.7, z * freq + i * 17.1);
    const ridge = 1 - Math.abs(n * 2 - 1);
    sum += amp * ridge * ridge;
    norm += amp;
    amp *= 0.48;
    freq *= 2.12;
  }
  return sum / norm;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/** Center X coordinate of the meandering crystal-clear jungle stream as a function of Z */
export function getStreamCenterX(z: number): number {
  return 4.2 + Math.sin(z * 0.095 + 0.35) * 2.2 + Math.cos(z * 0.045) * 0.9;
}

/** Half-width of the jungle stream channel (widens subtly near the southern lagoon outlet) */
export function getStreamHalfWidth(z: number): number {
  const widen = smoothstep(10, 36, z) * 4.4;
  return 1.88 + Math.sin(z * 0.16) * 0.22 + widen;
}

/** Returns 1 at the stream centerline, fading to 0 at the grassy outer bank */
export function getStreamFactor(x: number, z: number): number {
  // Stream flows from north-east canyon (-34) southward toward the turquoise lagoon
  if (z < -38) return 0;
  const cx = getStreamCenterX(z);
  const hw = getStreamHalfWidth(z);
  const dist = Math.abs(x - cx);
  const northFade = smoothstep(-38, -22, z);
  return (1 - smoothstep(hw * 0.42, hw * 1.55, dist)) * northFade;
}

/** Minimum distance from point (px, pz) to line segment (ax, az)-(bx, bz) */
function distToSegment(
  px: number,
  pz: number,
  ax: number,
  az: number,
  bx: number,
  bz: number,
): number {
  const vx = bx - ax;
  const vz = bz - az;
  const wx = px - ax;
  const wz = pz - az;
  const lenSq = vx * vx + vz * vz;
  const t = lenSq > 0.0001 ? Math.max(0, Math.min(1, (wx * vx + wz * vz) / lenSq)) : 0;
  const dx = px - (ax + t * vx);
  const dz = pz - (az + t * vz);
  return Math.hypot(dx, dz);
}

/** Organic sunlit earthen trail waypoints winding gently around the glade */
const TRAIL_LOOP: ReadonlyArray<readonly [number, number]> = [
  [0.0, 12.6],
  [-4.6, 9.5],
  [-8.0, 5.4],
  [-9.5, 0.2],
  [-8.2, -5.8],
  [-4.5, -10.4],
  [-0.5, -12.6],
  [5.8, -10.0],
  [8.6, -5.2],
  [9.6, 0.2],
  [9.4, 4.8],
  [4.0, 5.4],
  [2.4, 9.2],
  [0.0, 12.6],
];

/** Returns 1 along the sandy earthen walking path, 0 on wild mossy jungle ground */
export function getPathFactor(x: number, z: number): number {
  let minD = 999;
  for (let i = 0; i < TRAIL_LOOP.length - 1; i++) {
    const [ax, az] = TRAIL_LOOP[i];
    const [bx, bz] = TRAIL_LOOP[i + 1];
    const d = distToSegment(x, z, ax, az, bx, bz);
    if (d < minD) minD = d;
  }
  // Short gentle center cross-path from arrival glade to the heart of the sunlit meadow
  minD = Math.min(minD, distToSegment(x, z, 0, 12.2, -1.2, 2.0));

  // Subtle organic wobble along edges
  const wobble = (fbm2D(x * 0.26, z * 0.26, 2) - 0.5) * 0.72;
  const d = minD + wobble;
  const raw = 1 - smoothstep(0.68, 1.95, d);

  // Fade out slightly inside the stream bed where basalt stepping stones cross
  const stream = getStreamFactor(x, z);
  return raw * (1 - stream * 0.78);
}

/** Continuous heightfield (in meters) for the Fiji jungle basin, stream, ridges, and volcanic peaks */
export function getTerrainHeight(x: number, z: number): number {
  const r = Math.hypot(x, z);

  // Soft gently rolling tropical meadow inside the explorable clearing
  const macroHills = (fbm2D(x * 0.048 + 3.1, z * 0.048 - 1.4, 4) - 0.46) * 2.4;
  const microUndul = (fbm2D(x * 0.14 - 5.2, z * 0.14 + 2.8, 3) - 0.5) * 0.42;
  let h = 1.05 + macroHills + microUndul;

  // Gentle warm rise toward the northern side of the glade for dramatic depth from spawn
  h += smoothstep(10, -18, z) * 0.85;

  // Flatten Arrival Glade subtly around spawn so camera lands gracefully
  const spawnDist = Math.hypot(x - PLAYER_SPAWN_X, z - PLAYER_SPAWN_Z);
  const spawnFlat = 1 - smoothstep(2.0, 7.5, spawnDist);
  h = THREE.MathUtils.lerp(h, 1.02, spawnFlat * 0.62);

  // Gently cradle each vegetable landmark spot so bushes and tree nooks sit level & grounded
  for (const lm of VEGETABLE_LANDMARKS) {
    const ld = Math.hypot(x - lm.x, z - lm.z);
    if (ld < 4.5) {
      const targetH = lm.id === 'turnip' ? 0.82 : lm.id === 'leek' ? 1.72 : 1.28;
      const w = (1 - smoothstep(1.2, 4.5, ld)) * 0.55;
      h = THREE.MathUtils.lerp(h, targetH, w);
    }
  }

  // Open coastal lagoon gap to the south-southeast & sunlit sky valley gap to the northeast
  const angle = Math.atan2(x, z); // 0 is due south (+Z), +-PI is due north (-Z)
  const lagoonGap = Math.exp(-Math.pow((angle - 0.34) / 0.56, 2));
  const sunNotch = Math.exp(-Math.pow((angle - 2.52) / 0.52, 2));

  // Gentle low lush coastal foothills encircling the playable basin (never a steep claustrophobic wall!)
  const rimT = smoothstep(23.5, 58.0, r);
  const ridgeNoise = ridgedFbm2D(x * 0.032 + 1.2, z * 0.032 - 2.3, 4);
  const rimHeight =
    rimT * (2.6 + ridgeNoise * 4.8) * (1 - lagoonGap * 0.94) * (1 - sunNotch * 0.72);
  h += rimHeight;

  // Dramatic iconic Fiji volcanic emerald peaks (Taveuni / Koroyanitu style) set back on the skyline
  // Hero central-left jagged spire framed clearly across the open palm sky from spawn
  const peak1 = Math.exp(-((x + 19) * (x + 19) / 290 + (z + 64) * (z + 64) / 240));
  // Secondary soaring ridge peak flanking the far right of the golden sun notch
  const peak2 = Math.exp(-((x - 42) * (x - 42) / 360 + (z + 52) * (z + 52) / 280));
  // Western lush emerald bluff
  const peak3 = Math.exp(-((x + 56) * (x + 56) / 380 + (z + 18) * (z + 18) / 420));
  // Distant misty volcanic saddle far behind the northern palms
  const peak4 = Math.exp(-((x + 2) * (x + 2) / 420 + (z + 70) * (z + 70) / 180));

  const volcanicDetail = 0.62 + 0.62 * ridgedFbm2D(x * 0.058, z * 0.058, 4);
  h += (peak1 * 23.5 + peak2 * 18.0 + peak3 * 14.5 + peak4 * 11.5) * volcanicDetail;

  // Slope terrain gently down below sea level through the southern coastal lagoon gap
  const seaSlope = smoothstep(24.0, 44.0, r) * lagoonGap;
  h = THREE.MathUtils.lerp(h, -1.65, seaSlope);

  // Carve the gentle shallow turquoise creek bed winding through the eastern side of the glade
  const streamF = getStreamFactor(x, z);
  if (streamF > 0.001) {
    const cx = getStreamCenterX(z);
    const hw = getStreamHalfWidth(z);
    const bankDist = Math.abs(x - cx) / hw;
    const bedShape = 1 - smoothstep(0.0, 1.25, bankDist);
    const bedDepth = -0.52 + (fbm2D(x * 0.6, z * 0.6, 2) - 0.5) * 0.12;
    const northFade = smoothstep(-38, -22, z);
    const blend = smoothstep(0, 1, bedShape) * northFade;
    h = THREE.MathUtils.lerp(h, bedDepth, blend * 0.94);
  }

  return h;
}

/** Finite-difference surface normal for grounding rocks, ferns, grass tufts, and fallen logs */
export function getTerrainNormal(x: number, z: number, out = new THREE.Vector3()): THREE.Vector3 {
  const e = 0.25;
  const hL = getTerrainHeight(x - e, z);
  const hR = getTerrainHeight(x + e, z);
  const hD = getTerrainHeight(x, z - e);
  const hU = getTerrainHeight(x, z + e);
  return out.set(hL - hR, 2 * e, hD - hU).normalize();
}

/** Returns true if a point is inside the narrow clearance zone around any vegetable hiding spot */
export function distToNearestLandmark(x: number, z: number): number {
  let best = 999;
  for (const lm of VEGETABLE_LANDMARKS) {
    const d = Math.hypot(x - lm.x, z - lm.z);
    if (d < best) best = d;
  }
  return best;
}

/** Returns minimum distance to the stream centerline (used to place creek rocks/taro and clear trees) */
export function getStreamEdgeDistance(x: number, z: number): number {
  if (z < -36) return 999;
  const cx = getStreamCenterX(z);
  const hw = getStreamHalfWidth(z);
  return Math.abs(x - cx) - hw;
}

/** Stepping-stone ford coordinates where the dirt path crosses the bubbling turquoise creek */
export const STEPPING_STONE_POINTS: ReadonlyArray<readonly [number, number]> = (() => {
  const zMid = 4.6;
  const cx = getStreamCenterX(zMid);
  const pts: [number, number][] = [];
  const count = 7;
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const sx = THREE.MathUtils.lerp(cx - 2.35, cx + 2.35, t);
    const sz = zMid + Math.sin(t * Math.PI) * 0.65 + (i % 2 === 0 ? -0.14 : 0.14);
    pts.push([sx, sz]);
  }
  return pts;
})();
