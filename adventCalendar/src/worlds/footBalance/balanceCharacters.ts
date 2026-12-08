import * as THREE from 'three';
import { BalanceTextureSet } from './balanceTextures';

export interface PlayerVisualConfig {
  /** -1 for left player (facing +X), +1 for right player (facing -X) */
  side: -1 | 1;
  standX: number;
  beamTopY: number;
  skinMap: THREE.CanvasTexture;
  shirtMap: THREE.CanvasTexture;
  accentHex: string;
  hairHex: string;
  hairStyle: 'ponytail' | 'wavy';
}

export interface SurvivorPlayerRig {
  readonly root: THREE.Group;
  updatePose(
    footTargetWorld: THREE.Vector3,
    ballWorldPos: THREE.Vector3,
    railTilt: number,
    effort: number,
    tremor: number,
    elapsed: number,
    celebration: number,
    dropped: boolean,
  ): void;
}

const L_THIGH = 0.45;
const L_SHIN = 0.44;
const FOOT_SOLE_TO_ANKLE = 0.072;

/** Create a smooth sculpted anatomical tapered limb/torso using LatheGeometry */
function createSculptedLathe(
  profile: ReadonlyArray<readonly [number, number]>,
  radialSegs = 20,
): THREE.BufferGeometry {
  const pts = profile.map(([r, y]) => new THREE.Vector2(Math.max(0.0005, r), y));
  const geo = new THREE.LatheGeometry(pts, radialSegs);
  geo.computeVertexNormals();
  return geo;
}

/** Build a smoothly sculpted barefoot with heel, arch, instep, and 5 toes pointing along +X */
function buildSculptedFoot(
  skinMat: THREE.MeshStandardMaterial,
  facingSign: number,
): THREE.Group {
  const foot = new THREE.Group();

  // Midfoot / arch body (oriented along +X for local forward)
  const archGeo = new THREE.CapsuleGeometry(0.036, 0.115, 8, 14);
  archGeo.rotateZ(Math.PI * 0.5);
  archGeo.scale(1.0, 0.72, 1.08);
  const arch = new THREE.Mesh(archGeo, skinMat);
  arch.position.set(0.045 * facingSign, -0.028, 0);
  arch.castShadow = true;
  arch.receiveShadow = true;
  foot.add(arch);

  // Rounded heel pad
  const heelGeo = new THREE.SphereGeometry(0.038, 14, 12);
  heelGeo.scale(1.05, 0.85, 0.94);
  const heel = new THREE.Mesh(heelGeo, skinMat);
  heel.position.set(-0.028 * facingSign, -0.025, 0);
  heel.castShadow = true;
  foot.add(heel);

  // Forefoot ball pad
  const ballGeo = new THREE.SphereGeometry(0.04, 14, 12);
  ballGeo.scale(1.15, 0.62, 1.16);
  const ball = new THREE.Mesh(ballGeo, skinMat);
  ball.position.set(0.108 * facingSign, -0.032, 0);
  ball.castShadow = true;
  foot.add(ball);

  // Subtle ankle malleolus contour
  const ankleGeo = new THREE.SphereGeometry(0.036, 12, 10);
  ankleGeo.scale(0.92, 1.08, 0.96);
  const ankle = new THREE.Mesh(ankleGeo, skinMat);
  ankle.position.set(-0.008 * facingSign, 0.004, 0);
  foot.add(ankle);

  // 5 sculpted toes (big toe slightly inward)
  const toeSpecs: ReadonlyArray<readonly [number, number, number]> = [
    [0.146, -0.028, 0.0135],
    [0.152, -0.011, 0.0108],
    [0.148, 0.004, 0.0098],
    [0.141, 0.018, 0.009],
    [0.132, 0.03, 0.008],
  ];
  for (const [tx, tz, tr] of toeSpecs) {
    const tGeo = new THREE.CapsuleGeometry(tr, tr * 1.15, 6, 10);
    tGeo.rotateZ(Math.PI * 0.5);
    const toe = new THREE.Mesh(tGeo, skinMat);
    toe.position.set(tx * facingSign, -0.036, tz * facingSign);
    toe.castShadow = true;
    foot.add(toe);
  }

  return foot;
}

/** Build a sculpted hand with palm, thumb, and gently spread fingers for realistic balance posture */
function buildSculptedHand(skinMat: THREE.MeshStandardMaterial): THREE.Group {
  const hand = new THREE.Group();

  const palmGeo = new THREE.SphereGeometry(0.042, 12, 10);
  palmGeo.scale(0.92, 1.12, 0.45);
  const palm = new THREE.Mesh(palmGeo, skinMat);
  palm.position.set(0, -0.042, 0);
  palm.castShadow = true;
  hand.add(palm);

  const thumbGeo = new THREE.CapsuleGeometry(0.009, 0.032, 5, 8);
  const thumb = new THREE.Mesh(thumbGeo, skinMat);
  thumb.position.set(0.034, -0.04, 0.012);
  thumb.rotation.z = 0.62;
  thumb.rotation.x = 0.25;
  hand.add(thumb);

  const fingerOffsets = [-0.025, -0.009, 0.008, 0.024];
  const fingerLens = [0.048, 0.056, 0.052, 0.041];
  for (let i = 0; i < 4; i++) {
    const fGeo = new THREE.CapsuleGeometry(0.0072, fingerLens[i], 5, 8);
    const finger = new THREE.Mesh(fGeo, skinMat);
    finger.position.set(fingerOffsets[i], -0.088 - fingerLens[i] * 0.22, 0.004);
    finger.rotation.z = fingerOffsets[i] * 2.4;
    finger.rotation.x = 0.14;
    hand.add(finger);
  }

  return hand;
}

/**
 * Analytical 2-bone IK solver in the XY plane (with knee bending forward toward `facingSign`).
 * Returns thigh pitch angle and knee bend angle (both around Z axis relative to downward -Y limb).
 */
function solveLegIK2D(
  dx: number,
  dy: number,
  l1: number,
  l2: number,
  facingSign: number,
): { hipAngleZ: number; kneeAngleZ: number } {
  const distSq = dx * dx + dy * dy;
  const maxReach = (l1 + l2) * 0.985;
  const minReach = Math.abs(l1 - l2) + 0.08;
  const dist = THREE.MathUtils.clamp(Math.sqrt(distSq), minReach, maxReach);

  // Law of cosines for interior angles
  const cosHipOffset = THREE.MathUtils.clamp(
    (l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist),
    -1,
    1,
  );
  const hipOffset = Math.acos(cosHipOffset);

  const cosKneeInner = THREE.MathUtils.clamp(
    (l1 * l1 + l2 * l2 - dist * dist) / (2 * l1 * l2),
    -1,
    1,
  );
  const kneeBend = Math.PI - Math.acos(cosKneeInner);

  // Direction from hip to ankle relative to straight down (0, -1):
  // For a downward limb rotated by theta around Z: tip = (L * sin(theta), -L * cos(theta))
  const targetAngle = Math.atan2(dx, -dy);

  // Knee bends forward toward facingSign:
  // If facingSign = +1 (facing right), thigh swings MORE positive (+hipOffset), shin bends back (-kneeBend).
  // If facingSign = -1 (facing left), thigh swings MORE negative (-hipOffset), shin bends back (+kneeBend).
  const hipAngleZ = targetAngle + facingSign * hipOffset;
  const kneeAngleZ = -facingSign * kneeBend;

  return { hipAngleZ, kneeAngleZ };
}

/**
 * Constructs a realistic, anatomically proportioned 3D Survivor contestant
 * standing barefoot on a narrow balance beam with analytical 2-bone leg IK,
 * counter-balancing arms, natural breathing, head ball-tracking, and Survivor buff/attire.
 */
export function createSurvivorPlayer(
  cfg: PlayerVisualConfig,
  textures: BalanceTextureSet,
): SurvivorPlayerRig {
  const facing = -cfg.side; // Left player (side -1) faces +1 (+X); Right player (side +1) faces -1 (-X)
  const root = new THREE.Group();
  root.position.set(cfg.standX, cfg.beamTopY, 0);

  // Physically based materials with realistic roughness & skin warmth
  const skinMat = new THREE.MeshStandardMaterial({
    map: cfg.skinMap,
    bumpMap: textures.skinBump,
    bumpScale: 0.0025,
    roughness: 0.56,
    metalness: 0.0,
  });

  const shirtMat = new THREE.MeshStandardMaterial({
    map: cfg.shirtMap,
    bumpMap: textures.fabricBump,
    bumpScale: 0.004,
    roughness: 0.84,
    metalness: 0.0,
  });

  const shortsMat = new THREE.MeshStandardMaterial({
    map: textures.fabricShortsAlbedo,
    bumpMap: textures.fabricBump,
    bumpScale: 0.005,
    roughness: 0.88,
    metalness: 0.0,
  });

  const buffMat = new THREE.MeshStandardMaterial({
    color: cfg.accentHex,
    bumpMap: textures.fabricBump,
    bumpScale: 0.005,
    roughness: 0.78,
    metalness: 0.02,
  });

  const hairMat = new THREE.MeshStandardMaterial({
    color: cfg.hairHex,
    roughness: 0.62,
    metalness: 0.06,
  });

  const eyeWhiteMat = new THREE.MeshStandardMaterial({
    color: '#f2ece2',
    roughness: 0.16,
    metalness: 0.0,
  });

  const irisMat = new THREE.MeshStandardMaterial({
    color: cfg.side === -1 ? '#3b5848' : '#3a2b20',
    roughness: 0.12,
    metalness: 0.05,
  });

  const lipMat = new THREE.MeshStandardMaterial({
    color: cfg.side === -1 ? '#b76c5c' : '#9c5a4c',
    roughness: 0.44,
    metalness: 0.0,
  });

  // =========================================================================
  // PELVIS / ROOT HIERARCHY (positioned at hip height ~0.91m above beam)
  // =========================================================================
  const baseHipY = 0.905;
  const pelvisGroup = new THREE.Group();
  pelvisGroup.position.set(0, baseHipY, 0);
  root.add(pelvisGroup);

  // Tailored athletic Survivor boardshorts pelvis block
  const pelvisGeo = createSculptedLathe([
    [0.01, -0.11],
    [0.145, -0.09],
    [0.158, -0.02],
    [0.148, 0.07],
    [0.132, 0.12],
    [0.01, 0.125],
  ]);
  pelvisGeo.scale(0.84, 1.0, 1.12);
  const pelvisMesh = new THREE.Mesh(pelvisGeo, shortsMat);
  pelvisMesh.castShadow = true;
  pelvisMesh.receiveShadow = true;
  pelvisGroup.add(pelvisMesh);

  // Subtle tribal buff sash / cord tied at waist
  const beltGeo = new THREE.TorusGeometry(0.142, 0.014, 10, 24);
  beltGeo.rotateX(Math.PI * 0.5);
  beltGeo.scale(0.84, 1.0, 1.12);
  const belt = new THREE.Mesh(beltGeo, buffMat);
  belt.position.y = 0.095;
  pelvisGroup.add(belt);

  // =========================================================================
  // UPPER BODY: TORSO, NECK, SCULPTED HEAD & HAIR
  // =========================================================================
  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.1, 0);
  pelvisGroup.add(torsoPivot);

  // Tapered athletic torso wearing Survivor tank top
  const torsoGeo = createSculptedLathe([
    [0.126, 0.0],
    [0.132, 0.08],
    [0.148, 0.2],
    [0.172, 0.34],
    [0.162, 0.42],
    [0.118, 0.46],
    [0.056, 0.48],
  ]);
  torsoGeo.scale(0.76, 1.0, 1.18);
  const torsoMesh = new THREE.Mesh(torsoGeo, shirtMat);
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  torsoPivot.add(torsoMesh);

  // Exposed upper chest / collar skin around tank neckline
  const collarGeo = createSculptedLathe([
    [0.082, 0.42],
    [0.088, 0.455],
    [0.056, 0.485],
  ]);
  collarGeo.scale(0.85, 1.0, 1.15);
  const collarMesh = new THREE.Mesh(collarGeo, skinMat);
  torsoPivot.add(collarMesh);

  // Neck + Head group (tracks the rolling ball!)
  const neckPivot = new THREE.Group();
  neckPivot.position.set(0.01 * facing, 0.475, 0);
  torsoPivot.add(neckPivot);

  const neckGeo = createSculptedLathe([
    [0.054, 0.0],
    [0.049, 0.05],
    [0.052, 0.095],
  ]);
  const neckMesh = new THREE.Mesh(neckGeo, skinMat);
  neckMesh.castShadow = true;
  neckPivot.add(neckMesh);

  const headGroup = new THREE.Group();
  headGroup.position.set(0.012 * facing, 0.165, 0);
  neckPivot.add(headGroup);

  // Cranium + tapered jawline
  const skullGeo = createSculptedLathe([
    [0.005, -0.098],
    [0.048, -0.084],
    [0.072, -0.045],
    [0.088, 0.01],
    [0.092, 0.06],
    [0.076, 0.105],
    [0.042, 0.128],
    [0.004, 0.134],
  ], 24);
  skullGeo.scale(1.06, 1.0, 0.92);
  const skull = new THREE.Mesh(skullGeo, skinMat);
  skull.castShadow = true;
  skull.receiveShadow = true;
  headGroup.add(skull);

  // Sculpted nose bridge
  const noseGeo = new THREE.ConeGeometry(0.015, 0.042, 10);
  noseGeo.rotateZ(-facing * Math.PI * 0.44);
  const nose = new THREE.Mesh(noseGeo, skinMat);
  nose.position.set(0.094 * facing, -0.004, 0);
  headGroup.add(nose);

  // Ears
  for (const ez of [-1, 1]) {
    const earGeo = new THREE.SphereGeometry(0.02, 10, 8);
    earGeo.scale(0.55, 1.15, 0.45);
    const ear = new THREE.Mesh(earGeo, skinMat);
    ear.position.set(-0.006 * facing, -0.002, ez * 0.084);
    headGroup.add(ear);
  }

  // Eyes + irises + brows
  for (const ez of [-0.032, 0.032]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 8), eyeWhiteMat);
    eye.position.set(0.08 * facing, 0.018, ez);
    headGroup.add(eye);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.0072, 10, 8), irisMat);
    iris.position.set(0.09 * facing, 0.018, ez);
    headGroup.add(iris);

    const browGeo = new THREE.CapsuleGeometry(0.0042, 0.022, 4, 8);
    browGeo.rotateX(Math.PI * 0.5);
    const brow = new THREE.Mesh(browGeo, hairMat);
    brow.position.set(0.084 * facing, 0.036, ez);
    brow.rotation.y = ez > 0 ? -0.18 * facing : 0.18 * facing;
    headGroup.add(brow);
  }

  // Focused lips
  const mouthGeo = new THREE.CapsuleGeometry(0.0052, 0.024, 4, 8);
  mouthGeo.rotateX(Math.PI * 0.5);
  const mouth = new THREE.Mesh(mouthGeo, lipMat);
  mouth.position.set(0.082 * facing, -0.042, 0);
  headGroup.add(mouth);

  // Signature Survivor Tribal Headband / Buff wrapped across forehead
  const headbandGeo = new THREE.TorusGeometry(0.091, 0.015, 10, 28);
  headbandGeo.rotateX(Math.PI * 0.5);
  headbandGeo.scale(1.07, 1.25, 0.94);
  const headband = new THREE.Mesh(headbandGeo, buffMat);
  headband.position.set(-0.004 * facing, 0.056, 0);
  headband.rotation.z = -0.16 * facing;
  headband.castShadow = true;
  headGroup.add(headband);

  // Sculpted hair crown & style
  const hairCapGeo = new THREE.SphereGeometry(0.096, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.62);
  hairCapGeo.scale(1.07, 1.02, 0.95);
  const hairCap = new THREE.Mesh(hairCapGeo, hairMat);
  hairCap.position.set(-0.008 * facing, 0.032, 0);
  hairCap.rotation.z = -0.22 * facing;
  hairCap.castShadow = true;
  headGroup.add(hairCap);

  if (cfg.hairStyle === 'ponytail') {
    const backHair = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 12), hairMat);
    backHair.scale.set(0.9, 1.1, 1.0);
    backHair.position.set(-0.072 * facing, 0.025, 0);
    headGroup.add(backHair);

    // Flowing wind-kissed ponytail
    const tailGeo = createSculptedLathe([
      [0.014, -0.22],
      [0.036, -0.12],
      [0.044, -0.04],
      [0.024, 0.02],
    ], 14);
    const ponytail = new THREE.Mesh(tailGeo, hairMat);
    ponytail.position.set(-0.118 * facing, 0.02, 0);
    ponytail.rotation.z = 0.42 * facing;
    ponytail.castShadow = true;
    headGroup.add(ponytail);
  } else {
    // Textured sun-swept wavy locks
    const tufts: ReadonlyArray<readonly [number, number, number, number]> = [
      [0.03, 0.112, 0, 0.045],
      [-0.03, 0.105, 0.032, 0.044],
      [-0.03, 0.105, -0.032, 0.044],
      [-0.078, 0.042, 0, 0.052],
      [-0.065, -0.005, 0.036, 0.038],
      [-0.065, -0.005, -0.036, 0.038],
    ];
    for (const [hx, hy, hz, hr] of tufts) {
      const tuft = new THREE.Mesh(new THREE.SphereGeometry(hr, 12, 10), hairMat);
      tuft.position.set(hx * facing, hy, hz);
      tuft.scale.set(1.18, 0.85, 0.95);
      tuft.castShadow = true;
      headGroup.add(tuft);
    }
  }

  // =========================================================================
  // ARTICULATED ARMS (outstretched for realistic beam-balance counter-tilt!)
  // =========================================================================
  const buildArm = (zSide: -1 | 1) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(0.0, 0.405, zSide * 0.205);
    torsoPivot.add(shoulder);

    // Deltoid shoulder cap
    const delt = new THREE.Mesh(new THREE.SphereGeometry(0.056, 14, 12), skinMat);
    delt.scale.set(0.95, 1.05, 0.95);
    delt.castShadow = true;
    shoulder.add(delt);

    // Upper arm
    const upperGeo = createSculptedLathe([
      [0.038, -0.28],
      [0.044, -0.15],
      [0.05, -0.03],
    ], 14);
    const upper = new THREE.Mesh(upperGeo, skinMat);
    upper.castShadow = true;
    shoulder.add(upper);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.285, 0);
    shoulder.add(elbow);

    const elbowCap = new THREE.Mesh(new THREE.SphereGeometry(0.037, 12, 10), skinMat);
    elbow.add(elbowCap);

    // Forearm
    const foreGeo = createSculptedLathe([
      [0.027, -0.255],
      [0.035, -0.12],
      [0.04, -0.02],
    ], 14);
    const fore = new THREE.Mesh(foreGeo, skinMat);
    fore.castShadow = true;
    elbow.add(fore);

    // Survivor buff wrist wrap on the front-facing wrist
    if (zSide === 1) {
      const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.031, 0.058, 14), buffMat);
      wrap.position.y = -0.21;
      elbow.add(wrap);
    }

    const wrist = new THREE.Group();
    wrist.position.set(0, -0.26, 0);
    elbow.add(wrist);

    const hand = buildSculptedHand(skinMat);
    wrist.add(hand);

    return { shoulder, elbow, wrist };
  };

  const frontArm = buildArm(1);
  const backArm = buildArm(-1);

  // =========================================================================
  // ARTICULATED LEGS (Standing leg planted on beam + IK-driven Balancing leg)
  // =========================================================================
  const buildLeg = (zOffset: number, withShortsSleeve: boolean) => {
    const hip = new THREE.Group();
    hip.position.set(0, -0.02, zOffset);
    pelvisGroup.add(hip);

    if (withShortsSleeve) {
      const sleeveGeo = createSculptedLathe([
        [0.078, -0.23],
        [0.088, -0.1],
        [0.092, 0.02],
      ], 16);
      const sleeve = new THREE.Mesh(sleeveGeo, shortsMat);
      sleeve.castShadow = true;
      sleeve.receiveShadow = true;
      hip.add(sleeve);
    }

    // Sculpted thigh
    const thighGeo = createSculptedLathe([
      [0.056, -L_THIGH],
      [0.066, -0.28],
      [0.078, -0.14],
      [0.082, 0.0],
    ], 16);
    const thigh = new THREE.Mesh(thighGeo, skinMat);
    thigh.castShadow = true;
    thigh.receiveShadow = true;
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.set(0, -L_THIGH, 0);
    hip.add(knee);

    const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.054, 14, 12), skinMat);
    kneeCap.castShadow = true;
    knee.add(kneeCap);

    // Sculpted calf / shin with realistic gastrocnemius taper
    const shinGeo = createSculptedLathe([
      [0.036, -L_SHIN],
      [0.044, -0.32],
      [0.058, -0.16],
      [0.055, -0.06],
      [0.052, 0.0],
    ], 16);
    const shin = new THREE.Mesh(shinGeo, skinMat);
    shin.castShadow = true;
    shin.receiveShadow = true;
    knee.add(shin);

    const ankle = new THREE.Group();
    ankle.position.set(0, -L_SHIN, 0);
    knee.add(ankle);

    const foot = buildSculptedFoot(skinMat, facing);
    ankle.add(foot);

    return { hip, knee, ankle, foot };
  };

  // Standing leg sits slightly toward camera/rear Z; balancing leg sits centered along Z = 0 to cradle the beam!
  const standLegZ = -0.095 * cfg.side;
  const balanceLegZ = 0.02 * cfg.side;
  const standLeg = buildLeg(standLegZ, true);
  const balanceLeg = buildLeg(balanceLegZ, true);

  const tmpLocalFoot = new THREE.Vector3();
  const tmpLocalBall = new THREE.Vector3();

  return {
    root,
    updatePose(
      footTargetWorld: THREE.Vector3,
      ballWorldPos: THREE.Vector3,
      railTilt: number,
      effort: number,
      tremor: number,
      elapsed: number,
      celebration: number,
      dropped: boolean,
    ): void {
      // Convert raised foot contact target into character root local space
      tmpLocalFoot.copy(footTargetWorld).sub(root.position);
      tmpLocalBall.copy(ballWorldPos).sub(root.position);

      // Subtle living breath + muscle stabilization sway
      const breath = Math.sin(elapsed * 2.1 + cfg.side * 1.4);
      const sway = Math.sin(elapsed * 1.35 + cfg.side * 2.1) * 0.012 + tremor * 0.018;

      // Pelvis dips/shifts slightly forward as the raised foot moves up/down so posture stays natural
      const heightRatio = THREE.MathUtils.clamp((tmpLocalFoot.y - 0.6) / 0.25, -1, 1);
      const hipShiftX = facing * (0.04 - heightRatio * 0.032) + sway * 0.35;
      const hipShiftY = baseHipY - 0.026 - Math.abs(heightRatio) * 0.015 + breath * 0.006;
      pelvisGroup.position.set(hipShiftX, hipShiftY, 0);
      pelvisGroup.rotation.z = -facing * (0.045 + heightRatio * 0.055) + tremor * 0.025;

      // 1. STANDING LEG IK: keep standing barefoot planted squarely on the wooden standing beam (0, FOOT_SOLE_TO_ANKLE)
      const standDx = 0 - (pelvisGroup.position.x + standLeg.hip.position.x);
      const standDy = FOOT_SOLE_TO_ANKLE - (pelvisGroup.position.y + standLeg.hip.position.y);
      const standIK = solveLegIK2D(standDx, standDy, L_THIGH, L_SHIN, facing);
      standLeg.hip.rotation.z = standIK.hipAngleZ - pelvisGroup.rotation.z;
      standLeg.knee.rotation.z = standIK.kneeAngleZ;
      // Keep sole flat on the wooden beam surface!
      standLeg.ankle.rotation.z = -(pelvisGroup.rotation.z + standLeg.hip.rotation.z + standLeg.knee.rotation.z);

      // 2. BALANCING LEG IK: lock instep/top of raised bare foot directly underneath the rail support point!
      // Foot top/instep sits ~0.018m above ankle center and ~0.075m forward along facing direction
      const ankleTargetX = tmpLocalFoot.x - facing * 0.075;
      const ankleTargetY = tmpLocalFoot.y - 0.022 + (dropped ? -0.11 : 0);
      const balDx = ankleTargetX - (pelvisGroup.position.x + balanceLeg.hip.position.x);
      const balDy = ankleTargetY - (pelvisGroup.position.y + balanceLeg.hip.position.y);
      const balIK = solveLegIK2D(balDx, balDy, L_THIGH, L_SHIN, facing);

      balanceLeg.hip.rotation.z = balIK.hipAngleZ - pelvisGroup.rotation.z;
      balanceLeg.knee.rotation.z = balIK.kneeAngleZ;
      // Orient the bare foot instep parallel to the wooden balance rail so it visibly cradles the beam!
      const shinWorldAngleZ = pelvisGroup.rotation.z + balanceLeg.hip.rotation.z + balanceLeg.knee.rotation.z;
      const desiredFootAngle = dropped ? -facing * 0.25 : railTilt * 0.85;
      balanceLeg.ankle.rotation.z = desiredFootAngle - shinWorldAngleZ;

      // 3. TORSO COUNTER-BALANCE & BREATHING
      const counterLean = -facing * (0.075 + heightRatio * 0.11 + effort * 0.04);
      torsoPivot.rotation.z = counterLean + breath * 0.014 + tremor * 0.032;
      torsoPivot.rotation.x = Math.sin(elapsed * 1.9 + cfg.side) * 0.016;
      torsoPivot.scale.y = 1 + breath * 0.008;

      // 4. OUTSTRETCHED COUNTER-BALANCING ARMS
      const celebLift = celebration * 0.95;
      const armSpread = 0.72 + Math.abs(effort) * 0.24 + Math.abs(tremor) * 0.2;
      const armBalanceTilt = effort * 0.28 + tremor * 0.35 + Math.sin(elapsed * 2.4 + cfg.side) * 0.05;

      // Front arm (+Z side)
      frontArm.shoulder.rotation.x = -(armSpread + celebLift * 0.55) + armBalanceTilt * 0.35;
      frontArm.shoulder.rotation.z = facing * (0.18 + heightRatio * 0.16) + celebLift * facing * 0.35;
      frontArm.elbow.rotation.x = 0.36 - celebLift * 0.15;
      frontArm.elbow.rotation.z = facing * 0.22;
      frontArm.wrist.rotation.z = -facing * 0.15;

      // Back arm (-Z side)
      backArm.shoulder.rotation.x = (armSpread + celebLift * 0.55) + armBalanceTilt * 0.35;
      backArm.shoulder.rotation.z = facing * (-0.12 - heightRatio * 0.14) + celebLift * facing * 0.2;
      backArm.elbow.rotation.x = -0.34 + celebLift * 0.15;
      backArm.elbow.rotation.z = facing * 0.2;
      backArm.wrist.rotation.z = -facing * 0.14;

      // 5. HEAD TRACKING: both contestants lean & look directly down at the rolling ball!
      const headWorldY = pelvisGroup.position.y + 0.68;
      const lookDx = Math.abs(tmpLocalBall.x - pelvisGroup.position.x);
      const lookDy = tmpLocalBall.y - headWorldY;
      const lookPitch = THREE.MathUtils.clamp(Math.atan2(lookDy, Math.max(0.35, lookDx)), -0.68, 0.25);
      neckPivot.rotation.z = facing * (-lookPitch * 0.62 - 0.08) - torsoPivot.rotation.z * 0.5;
      neckPivot.rotation.y = Math.sin(elapsed * 0.9 + cfg.side) * 0.04;
    },
  };
}
