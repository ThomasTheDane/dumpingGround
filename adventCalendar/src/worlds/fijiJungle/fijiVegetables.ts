import * as THREE from 'three';
import {
  VEGETABLE_LANDMARKS,
  VegetableId,
  VegetableLandmark,
  getTerrainHeight,
} from './fijiTerrainMath';
import { FijiTextureSet } from './fijiTextures';

export interface HiddenVegetable {
  readonly id: VegetableId;
  readonly landmark: VegetableLandmark;
  readonly root: THREE.Group;
  readonly visualGroup: THREE.Group;
  readonly hitMesh: THREE.Mesh;
  readonly shimmerPoints: THREE.Points;
  readonly shimmerMat: THREE.PointsMaterial;
  readonly shimmerSeeds: Float32Array;
  readonly warmLight: THREE.PointLight;
  readonly emissiveTargets: THREE.MeshStandardMaterial[];
  readonly basePos: THREE.Vector3;
  readonly baseRot: THREE.Euler;
  collected: boolean;
  collectProgress: number;
  hoverWeight: number;
}

/** Build a slender arched tapered leaf card used for vegetable greens (carrot plumes, turnip leaves, leek blades) */
function createArchedBladeGeo(
  width: number,
  length: number,
  bend: number,
  cup: number,
  segY = 6,
): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, length, 2, segY);
  // Shift origin to bottom stem base
  geo.translate(0, length * 0.5, 0);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = Math.max(0, Math.min(1, y / length)); // 0 base -> 1 tip (clamped against float rounding)
    // Natural botanical width taper
    const widthProfile = Math.sin(Math.pow(t, 0.62) * Math.PI * 0.94) + 0.14 * (1 - t);
    const nx = x * widthProfile;
    const vFold = Math.abs(x / (width * 0.5 || 1)) * cup * (1 - t * 0.4);
    const archZ = bend * t * t + vFold;
    const archY = y * (1 - 0.16 * bend * t * t);
    pos.setXYZ(i, nx, archY, archZ);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildCarrotMesh(textures: FijiTextureSet): {
  group: THREE.Group;
  emissiveTargets: THREE.MeshStandardMaterial[];
} {
  const group = new THREE.Group();

  // Slightly organically curved tapered root profile (bottom tip v=0 -> rounded shoulder v=1)
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.014, 0.04),
    new THREE.Vector2(0.032, 0.13),
    new THREE.Vector2(0.052, 0.24),
    new THREE.Vector2(0.068, 0.34),
    new THREE.Vector2(0.072, 0.4),
    new THREE.Vector2(0.056, 0.43),
    new THREE.Vector2(0.001, 0.44),
  ];
  const rootGeo = new THREE.LatheGeometry(pts, 20);
  const pos = rootGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = y / 0.44;
    // Gentle organic bend + faint horizontal growth ridges
    const bend = Math.sin(t * Math.PI) * 0.018;
    const ridge = 1 + Math.sin(t * 42) * 0.025;
    pos.setXYZ(i, x * ridge + bend, y, z * ridge);
  }
  rootGeo.computeVertexNormals();

  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: textures.carrotSkin,
    roughness: 0.36,
    metalness: 0.0,
    clearcoat: 0.28,
    clearcoatRoughness: 0.32,
    emissive: new THREE.Color('#ff8c2b'),
    emissiveIntensity: 0.05,
  });
  const body = new THREE.Mesh(rootGeo, bodyMat);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Small crisp companion baby carrot resting beside the main carrot for an unmistakable harvest cluster
  const baby = new THREE.Mesh(rootGeo, bodyMat);
  baby.scale.set(0.76, 0.78, 0.76);
  baby.position.set(0.09, 0.02, 0.05);
  baby.rotation.set(0.18, 0.5, -0.32);
  baby.castShadow = true;
  group.add(baby);

  // Lush feathery green carrot-top stems & leaflets radiating from crown
  const stemMat = new THREE.MeshStandardMaterial({
    color: '#2f8a2c',
    roughness: 0.52,
    side: THREE.DoubleSide,
    emissive: new THREE.Color('#47a832'),
    emissiveIntensity: 0.03,
  });
  const frondGeo = createArchedBladeGeo(0.085, 0.28, 0.14, 0.015);
  const crownTop = new THREE.Group();
  crownTop.position.set(0, 0.425, 0);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + (i % 2) * 0.22;
    const f = new THREE.Mesh(frondGeo, stemMat);
    f.rotation.y = ang;
    f.rotation.x = 0.28 + (i % 3) * 0.14;
    f.scale.setScalar(0.82 + (i % 2) * 0.24);
    crownTop.add(f);
  }
  group.add(crownTop);

  const babyCrown = crownTop.clone();
  babyCrown.scale.setScalar(0.66);
  babyCrown.position.set(0.18, 0.33, 0.1);
  babyCrown.rotation.set(0.18, 0.5, -0.32);
  group.add(babyCrown);

  // Tilt slightly like freshly nestled into the mossy fern soil
  group.rotation.set(0.55, 0.25, -0.45);
  return { group, emissiveTargets: [bodyMat] };
}

function buildPumpkinMesh(textures: FijiTextureSet): {
  group: THREE.Group;
  emissiveTargets: THREE.MeshStandardMaterial[];
} {
  const group = new THREE.Group();

  // Deeply 12-ribbed oblate golden kabocha / potage pumpkin
  const geo = new THREE.SphereGeometry(0.245, 40, 26);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ang = Math.atan2(z, x);
    const rHoriz = Math.hypot(x, z);
    const lat = rHoriz / 0.245;
    // Pronounced natural squash lobes fading cleanly near poles
    const lobe = 1 + 0.095 * Math.cos(ang * 12) * Math.pow(lat, 0.85);
    // Squash vertically + dimple top and bottom poles inward
    let ny = y * 0.72;
    const poleDimple = Math.exp(-lat * lat * 7.5) * 0.048;
    if (ny > 0) ny -= poleDimple;
    else ny += poleDimple * 0.7;
    pos.setXYZ(i, x * lobe, ny + 0.16, z * lobe);
  }
  geo.computeVertexNormals();

  const rindMat = new THREE.MeshPhysicalMaterial({
    map: textures.pumpkinSkin,
    roughness: 0.34,
    metalness: 0.0,
    clearcoat: 0.32,
    clearcoatRoughness: 0.36,
    emissive: new THREE.Color('#f0951f'),
    emissiveIntensity: 0.06,
  });
  const body = new THREE.Mesh(geo, rindMat);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Sculpted twisted woody cork stem
  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.27, 0),
    new THREE.Vector3(0.012, 0.34, 0.01),
    new THREE.Vector3(0.042, 0.39, 0.025),
    new THREE.Vector3(0.082, 0.41, 0.015),
  ]);
  const stemGeo = new THREE.TubeGeometry(stemCurve, 12, 0.024, 8, false);
  const sPos = stemGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < sPos.count; i++) {
    const y = sPos.getY(i);
    if (y < 0.31) {
      const flare = 1 + (0.31 - y) * 14;
      sPos.setX(i, sPos.getX(i) * flare);
      sPos.setZ(i, sPos.getZ(i) * flare);
    }
  }
  stemGeo.computeVertexNormals();
  const stemMat = new THREE.MeshStandardMaterial({
    color: '#4e542a',
    roughness: 0.88,
  });
  const stem = new THREE.Mesh(stemGeo, stemMat);
  stem.castShadow = true;
  group.add(stem);

  // Delicate curly green squash vine tendril
  const tendrilPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    const a = t * Math.PI * 3.8;
    const rad = 0.02 + t * 0.028;
    tendrilPts.push(
      new THREE.Vector3(
        -0.02 - t * 0.14 + Math.cos(a) * rad,
        0.31 + Math.sin(t * Math.PI) * 0.055,
        0.02 + Math.sin(a) * rad,
      ),
    );
  }
  const tendrilGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tendrilPts), 18, 0.0045, 5, false);
  const tendrilMat = new THREE.MeshStandardMaterial({ color: '#458a2d', roughness: 0.55 });
  group.add(new THREE.Mesh(tendrilGeo, tendrilMat));

  return { group, emissiveTargets: [rindMat] };
}

function buildTurnipMesh(textures: FijiTextureSet): {
  group: THREE.Group;
  emissiveTargets: THREE.MeshStandardMaterial[];
} {
  const group = new THREE.Group();

  // Iconic plump globe bulb tapering into slender pale taproot tail
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.001, -0.14),
    new THREE.Vector2(0.008, -0.06),
    new THREE.Vector2(0.024, 0.0),
    new THREE.Vector2(0.088, 0.045),
    new THREE.Vector2(0.145, 0.115),
    new THREE.Vector2(0.158, 0.185),
    new THREE.Vector2(0.136, 0.25),
    new THREE.Vector2(0.072, 0.288),
    new THREE.Vector2(0.001, 0.296),
  ];
  const bulbGeo = new THREE.LatheGeometry(pts, 28);
  const bPos = bulbGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < bPos.count; i++) {
    const x = bPos.getX(i);
    const y = bPos.getY(i);
    const z = bPos.getZ(i);
    const ang = Math.atan2(z, x);
    // Very subtle natural asymmetry
    const wob = 1 + Math.sin(ang * 3 + y * 9) * 0.028;
    const tailBend = y < 0 ? Math.pow(-y / 0.14, 1.5) * 0.032 : 0;
    bPos.setXYZ(i, x * wob + tailBend, y + 0.04, z * wob);
  }
  bulbGeo.computeVertexNormals();

  const bulbMat = new THREE.MeshPhysicalMaterial({
    map: textures.turnipSkin,
    roughness: 0.3,
    metalness: 0.0,
    clearcoat: 0.35,
    clearcoatRoughness: 0.26,
    emissive: new THREE.Color('#c868c0'),
    emissiveIntensity: 0.06,
  });
  const bulb = new THREE.Mesh(bulbGeo, bulbMat);
  bulb.castShadow = true;
  bulb.receiveShadow = true;
  group.add(bulb);

  // Rosette of crisp ruffled green turnip tops rising from the violet crown
  const leafMat = new THREE.MeshStandardMaterial({
    color: '#348a2c',
    roughness: 0.45,
    side: THREE.DoubleSide,
  });
  const leafGeo = createArchedBladeGeo(0.115, 0.27, 0.14, 0.02);
  for (let i = 0; i < 7; i++) {
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.position.set(0, 0.325, 0);
    leaf.rotation.y = (i / 7) * Math.PI * 2 + 0.18;
    leaf.rotation.x = 0.26 + (i % 2) * 0.18;
    leaf.scale.setScalar(0.84 + (i % 3) * 0.12);
    leaf.castShadow = true;
    group.add(leaf);
  }

  group.rotation.set(0.14, 0, -0.18);
  return { group, emissiveTargets: [bulbMat] };
}

function buildSingleTomato(
  radius: number,
  skinMat: THREE.MeshPhysicalMaterial,
  calyxMat: THREE.MeshStandardMaterial,
): THREE.Group {
  const tGroup = new THREE.Group();
  const geo = new THREE.SphereGeometry(radius, 28, 20);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ang = Math.atan2(z, x);
    const lat = Math.hypot(x, z) / radius;
    // Gentle heirloom 5-lobe fluting
    const flute = 1 + 0.055 * Math.cos(ang * 5) * lat;
    let ny = y * 0.84;
    if (ny > 0) ny -= Math.exp(-lat * lat * 9) * radius * 0.2;
    pos.setXYZ(i, x * flute, ny + radius * 0.82, z * flute);
  }
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, skinMat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  tGroup.add(mesh);

  // Star-shaped 6-sepal green calyx hugging the dimpled shoulder
  const sepalGeo = createArchedBladeGeo(radius * 0.24, radius * 0.65, 0.04, 0.008, 4);
  for (let s = 0; s < 6; s++) {
    const sep = new THREE.Mesh(sepalGeo, calyxMat);
    sep.position.set(0, radius * 1.44, 0);
    sep.rotation.y = (s / 6) * Math.PI * 2;
    sep.rotation.x = 1.24 + (s % 2) * 0.1;
    tGroup.add(sep);
  }

  return tGroup;
}

function buildTomatoMesh(textures: FijiTextureSet): {
  group: THREE.Group;
  emissiveTargets: THREE.MeshStandardMaterial[];
} {
  const group = new THREE.Group();

  const skinMat = new THREE.MeshPhysicalMaterial({
    map: textures.tomatoSkin,
    roughness: 0.18,
    metalness: 0.0,
    clearcoat: 0.72,
    clearcoatRoughness: 0.12,
    emissive: new THREE.Color('#e62e1e'),
    emissiveIntensity: 0.08,
  });
  const calyxMat = new THREE.MeshStandardMaterial({
    color: '#2c6b21',
    roughness: 0.56,
    side: THREE.DoubleSide,
  });

  // Hero glossy heirloom tomato + two smaller companion tomatoes on the vine so it pops cleanly in the high tree fork
  const main = buildSingleTomato(0.145, skinMat, calyxMat);
  main.position.set(-0.04, 0, 0.02);
  group.add(main);

  const side1 = buildSingleTomato(0.105, skinMat, calyxMat);
  side1.position.set(0.13, -0.01, -0.04);
  side1.rotation.z = -0.24;
  group.add(side1);

  const side2 = buildSingleTomato(0.082, skinMat, calyxMat);
  side2.position.set(0.05, 0.01, 0.14);
  side2.rotation.x = 0.22;
  group.add(side2);

  // Connecting green vine twig arch
  const vineCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.04, 0.21, 0.02),
    new THREE.Vector3(0.02, 0.29, 0.04),
    new THREE.Vector3(0.11, 0.23, -0.02),
    new THREE.Vector3(0.17, 0.16, -0.04),
  ]);
  const vineGeo = new THREE.TubeGeometry(vineCurve, 12, 0.011, 6, false);
  group.add(new THREE.Mesh(vineGeo, calyxMat));

  return { group, emissiveTargets: [skinMat] };
}

function buildLeekMesh(textures: FijiTextureSet): {
  group: THREE.Group;
  emissiveTargets: THREE.MeshStandardMaterial[];
} {
  const group = new THREE.Group();

  // Slightly bulbous crisp white root base rising into tall layered stalk
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.046, 0.02),
    new THREE.Vector2(0.058, 0.06),
    new THREE.Vector2(0.049, 0.14),
    new THREE.Vector2(0.046, 0.28),
    new THREE.Vector2(0.052, 0.39),
    new THREE.Vector2(0.036, 0.41),
  ];
  const stalkGeo = new THREE.LatheGeometry(pts, 20);
  const stalkMat = new THREE.MeshPhysicalMaterial({
    map: textures.leekSkin,
    roughness: 0.32,
    metalness: 0.0,
    clearcoat: 0.3,
    clearcoatRoughness: 0.3,
    emissive: new THREE.Color('#d8f2c2'),
    emissiveIntensity: 0.07,
  });

  const makeSingleLeek = (scale: number): THREE.Group => {
    const lGroup = new THREE.Group();
    const stalk = new THREE.Mesh(stalkGeo, stalkMat);
    stalk.castShadow = true;
    stalk.receiveShadow = true;
    lGroup.add(stalk);

    // Delicate pale ivory rootlets beneath base
    const rootMat = new THREE.MeshStandardMaterial({ color: '#e5dec4', roughness: 0.85 });
    const rootGeo = new THREE.CylinderGeometry(0.003, 0.001, 0.055, 4);
    for (let r = 0; r < 10; r++) {
      const a = (r / 10) * Math.PI * 2;
      const rad = 0.012 + (r % 3) * 0.01;
      const rt = new THREE.Mesh(rootGeo, rootMat);
      rt.position.set(Math.cos(a) * rad, -0.022, Math.sin(a) * rad);
      rt.rotation.z = Math.cos(a) * 0.35;
      rt.rotation.x = Math.sin(a) * 0.35;
      lGroup.add(rt);
    }

    // Layered splayed V-folded dark jade strap leaves fanning elegantly outward
    const outerLeafMat = new THREE.MeshStandardMaterial({
      color: '#2c7834',
      roughness: 0.42,
      side: THREE.DoubleSide,
    });
    const innerLeafMat = new THREE.MeshStandardMaterial({
      color: '#57a84b',
      roughness: 0.42,
      side: THREE.DoubleSide,
    });
    const bladeGeo = createArchedBladeGeo(0.088, 0.34, 0.15, 0.026);
    for (let i = 0; i < 6; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const tier = Math.floor(i / 2);
      const blade = new THREE.Mesh(bladeGeo, tier === 2 ? innerLeafMat : outerLeafMat);
      blade.position.set(0, 0.34 + tier * 0.025, 0);
      blade.rotation.y = side * (Math.PI * 0.5) + (tier - 1) * 0.24;
      blade.rotation.x = 0.22 + (2 - tier) * 0.16;
      blade.scale.set(1 - tier * 0.1, 1.05 - tier * 0.1, 1);
      blade.castShadow = true;
      lGroup.add(blade);
    }

    lGroup.scale.setScalar(scale);
    return lGroup;
  };

  // Pair of crisp crossed leeks nestled side by side inside the dark hollow tree trunk
  const l1 = makeSingleLeek(1.0);
  l1.rotation.set(0.28, 0.2, 0.44);
  l1.position.set(0.06, -0.04, 0.02);
  group.add(l1);

  const l2 = makeSingleLeek(0.84);
  l2.rotation.set(0.18, -0.35, 0.62);
  l2.position.set(-0.02, -0.02, -0.04);
  group.add(l2);

  return { group, emissiveTargets: [stalkMat] };
}

/** Build all 5 realistically sculpted hidden vegetables placed inside their landmark bushes & tree nooks */
export function buildHiddenVegetables(textures: FijiTextureSet): HiddenVegetable[] {
  const results: HiddenVegetable[] = [];
  const hitGeo = new THREE.SphereGeometry(0.64, 12, 10);
  const hitMat = new THREE.MeshBasicMaterial({
    visible: false,
  });

  for (const lm of VEGETABLE_LANDMARKS) {
    const groundY = getTerrainHeight(lm.x, lm.z);
    const root = new THREE.Group();
    const basePos = new THREE.Vector3(lm.x, groundY + lm.heightOffset, lm.z);
    root.position.copy(basePos);

    let built: { group: THREE.Group; emissiveTargets: THREE.MeshStandardMaterial[] };
    switch (lm.id) {
      case 'carrot':
        built = buildCarrotMesh(textures);
        break;
      case 'pumpkin':
        built = buildPumpkinMesh(textures);
        break;
      case 'turnip':
        built = buildTurnipMesh(textures);
        break;
      case 'tomato':
        built = buildTomatoMesh(textures);
        break;
      case 'leek':
        built = buildLeekMesh(textures);
        break;
    }

    const visualGroup = new THREE.Group();
    visualGroup.rotation.y = lm.openAngle;
    visualGroup.add(built.group);
    root.add(visualGroup);

    // Generous invisible raycast collider so fern fronds never block clicking/aiming at the vegetable
    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.position.set(0, 0.16, 0);
    hitMesh.userData.vegetableId = lm.id;
    root.add(hitMesh);

    // Subtle soft warm local fill light tucked in the nook so shaded vegetables keep crisp form & color
    const warmLight = new THREE.PointLight('#ffe8b3', 0.55, 2.8, 1.9);
    warmLight.position.set(
      Math.sin(lm.openAngle) * 0.45,
      0.42,
      Math.cos(lm.openAngle) * 0.45,
    );
    root.add(warmLight);

    // 5 tiny delicate sunlit dew-motes rising subtly only when the player explores close by (< 9.5m)
    const moteCount = 5;
    const motePos = new Float32Array(moteCount * 3);
    const shimmerSeeds = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      shimmerSeeds[i * 3] = (i / moteCount) * Math.PI * 2;
      shimmerSeeds[i * 3 + 1] = 0.22 + (i % 3) * 0.11;
      shimmerSeeds[i * 3 + 2] = 0.55 + (i % 4) * 0.22;
    }
    const shimmerGeo = new THREE.BufferGeometry();
    shimmerGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const shimmerMat = new THREE.PointsMaterial({
      color: '#fff0b8',
      map: textures.softMoteMap,
      size: 0.16,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const shimmerPoints = new THREE.Points(shimmerGeo, shimmerMat);
    root.add(shimmerPoints);

    results.push({
      id: lm.id,
      landmark: lm,
      root,
      visualGroup,
      hitMesh,
      shimmerPoints,
      shimmerMat,
      shimmerSeeds,
      warmLight,
      emissiveTargets: built.emissiveTargets,
      basePos,
      baseRot: visualGroup.rotation.clone(),
      collected: false,
      collectProgress: 0,
      hoverWeight: 0,
    });
  }

  return results;
}
