import * as THREE from 'three';
import {
  StackTextureSet,
  createPedestalPlaqueTexture,
} from './stackTextures';

export const PEDESTAL_XS: readonly number[] = [-4.2, 0.0, 4.2];
export const PEDESTAL_TOP_Y = 0.56;
export const PEDESTAL_TOP_W = 1.48;
export const BLOCK_DEPTH = 0.72;
export const BLOCK_HEIGHT = 0.58;
export const GANTRY_Y = 7.45;

export interface StackStageHandle {
  readonly craneTrolley: THREE.Group;
  readonly craneCable: THREE.Mesh;
  readonly craneClasp: THREE.Group;
  readonly stagingRack: THREE.Group;
  readonly pedestalSpots: THREE.SpotLight[];
  readonly pedestalGlowRings: THREE.MeshStandardMaterial[];
  readonly envRenderTarget: THREE.WebGLRenderTarget;
  updateCrane(
    visible: boolean,
    blockX: number,
    blockTopY: number,
    blockTiltZ: number,
    claspOpen: number,
  ): void;
  update(elapsed: number, activePedestalIndex: number, completedCount: number): void;
}

/** Build a warm PMREM environment reflection map matching our cozy screening-stage lighting */
function buildStudioEnvMap(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#1a121b');

  // Warm overhead softbox panels & golden fairy-light strips so brass & polished wood gleam naturally
  const warmMat = new THREE.MeshBasicMaterial({ color: '#ffdfaa' });
  const coolMat = new THREE.MeshBasicMaterial({ color: '#6b86b8' });
  const roseMat = new THREE.MeshBasicMaterial({ color: '#6e283b' });

  const topBox = new THREE.Mesh(new THREE.PlaneGeometry(18, 6), warmMat);
  topBox.position.set(0, 9, 2);
  topBox.rotation.x = Math.PI * 0.5;
  envScene.add(topBox);

  const leftFill = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), coolMat);
  leftFill.position.set(-10, 3, 4);
  leftFill.lookAt(0, 2, 0);
  envScene.add(leftFill);

  const backCurtainBounce = new THREE.Mesh(new THREE.PlaneGeometry(20, 10), roseMat);
  backCurtainBounce.position.set(0, 3, -9);
  envScene.add(backCurtainBounce);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  warmMat.dispose();
  coolMat.dispose();
  roseMat.dispose();
  topBox.geometry.dispose();
  leftFill.geometry.dispose();
  backCurtainBounce.geometry.dispose();
  return rt;
}

/** Build the cozy, photorealistic 3D Screening Stage with 3 oak-and-brass pedestals & gantry crane */
export function buildStackStage(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  textures: StackTextureSet,
): StackStageHandle {
  scene.background = new THREE.Color('#130e17');
  scene.fog = new THREE.FogExp2('#140f19', 0.022);

  const envRenderTarget = buildStudioEnvMap(renderer);
  scene.environment = envRenderTarget.texture;
  scene.environmentIntensity = 0.68;

  // =========================================================================
  // 1. STUDIO LIGHTING (Warm overhead key + 3 pedestal spotlights + cool rim)
  // =========================================================================
  const hemi = new THREE.HemisphereLight('#ffe9c6', '#241822', 0.62);
  scene.add(hemi);

  // Main warm key light casting crisp soft shadows onto the walnut floor & blocks below
  const keyLight = new THREE.DirectionalLight('#ffebd0', 1.65);
  keyLight.position.set(3.5, 11.5, 7.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 32;
  keyLight.shadow.camera.left = -10;
  keyLight.shadow.camera.right = 10;
  keyLight.shadow.camera.top = 9;
  keyLight.shadow.camera.bottom = -4;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.018;
  scene.add(keyLight);

  // Subtle twilight indigo rim light separating carved wooden block edges cleanly from curtains
  const rimLight = new THREE.DirectionalLight('#8bb2e8', 0.68);
  rimLight.position.set(-7.0, 6.0, -5.5);
  scene.add(rimLight);

  // Warm floor bounce fill
  const frontWarm = new THREE.DirectionalLight('#f2c288', 0.48);
  frontWarm.position.set(-2.0, 2.5, 9.0);
  scene.add(frontWarm);

  // =========================================================================
  // 2. SHARED PBR MATERIALS
  // =========================================================================
  const floorMat = new THREE.MeshStandardMaterial({
    map: textures.floorAlbedo,
    bumpMap: textures.floorBump,
    bumpScale: 0.015,
    roughnessMap: textures.floorRoughness,
    roughness: 0.54,
    metalness: 0.06,
  });

  const oakMat = new THREE.MeshStandardMaterial({
    map: textures.oakAlbedo,
    bumpMap: textures.oakBump,
    bumpScale: 0.018,
    roughness: 0.62,
    metalness: 0.04,
  });

  const darkOakMat = new THREE.MeshStandardMaterial({
    map: textures.oakAlbedo,
    bumpMap: textures.oakBump,
    bumpScale: 0.02,
    color: '#6e523a',
    roughness: 0.68,
    metalness: 0.05,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: '#dfb25b',
    roughnessMap: textures.brassRoughness,
    roughness: 0.3,
    metalness: 0.88,
  });

  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: '#2d282c',
    roughness: 0.42,
    metalness: 0.78,
  });

  // =========================================================================
  // 3. POLISHED WALNUT STAGE FLOOR & PLUSH CINEMA VELVET BACKDROP
  // =========================================================================
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 20), floorMat);
  floor.rotation.x = -Math.PI * 0.5;
  floor.position.set(0, 0, 1.5);
  floor.receiveShadow = true;
  scene.add(floor);

  // Subtle curved raised oak stage apron step in front
  const stageLip = new THREE.Mesh(new THREE.BoxGeometry(22, 0.14, 0.26), darkOakMat);
  stageLip.position.set(0, 0.07, 3.85);
  stageLip.receiveShadow = true;
  scene.add(stageLip);

  // Sculpted waving cinema velvet back curtains
  const curtainGeo = new THREE.PlaneGeometry(30, 12.5, 72, 12);
  const cPos = curtainGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < cPos.count; i++) {
    const x = cPos.getX(i);
    const y = cPos.getY(i);
    const pleat = Math.sin(x * 2.15) * 0.24 + Math.sin(x * 4.3 + 0.8) * 0.07;
    const drape = (y + 6.25) / 12.5;
    cPos.setZ(i, pleat * (0.45 + 0.55 * Math.sin(drape * Math.PI)));
  }
  curtainGeo.computeVertexNormals();
  const curtainMat = new THREE.MeshStandardMaterial({
    map: textures.curtainAlbedo,
    bumpMap: textures.curtainBump,
    bumpScale: 0.035,
    roughness: 0.92,
    metalness: 0.02,
  });
  const curtain = new THREE.Mesh(curtainGeo, curtainMat);
  curtain.position.set(0, 6.0, -4.75);
  curtain.receiveShadow = true;
  scene.add(curtain);

  // Warm walnut wainscoting baseboard along the back wall
  const wainscot = new THREE.Mesh(new THREE.BoxGeometry(28, 1.1, 0.45), darkOakMat);
  wainscot.position.set(0, 0.55, -4.35);
  wainscot.receiveShadow = true;
  scene.add(wainscot);

  const wainscotTrim = new THREE.Mesh(new THREE.BoxGeometry(28, 0.06, 0.52), brassMat);
  wainscotTrim.position.set(0, 1.12, -4.32);
  scene.add(wainscotTrim);

  // =========================================================================
  // 4. WARM EDISON FAIRY-LIGHT STRING GARLANDS ACROSS THE BACKDROP
  // =========================================================================
  const bulbGeo = new THREE.SphereGeometry(0.055, 10, 8);
  const bulbMat = new THREE.MeshBasicMaterial({ color: '#ffebb8' });
  const wireMat = new THREE.MeshBasicMaterial({ color: '#1b1518' });

  const garlandSpans: ReadonlyArray<readonly [number, number, number, number]> = [
    [-10.5, -3.5, 6.8, -3.7],
    [-3.5, 3.5, 7.1, -3.7],
    [3.5, 10.5, 6.8, -3.7],
  ];
  for (const [x0, x1, yTop, gz] of garlandSpans) {
    const pts: THREE.Vector3[] = [];
    const segs = 14;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const x = THREE.MathUtils.lerp(x0, x1, t);
      const sag = Math.sin(t * Math.PI) * 0.92;
      pts.push(new THREE.Vector3(x, yTop - sag, gz));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const wire = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.012, 6, false), wireMat);
    scene.add(wire);

    for (let b = 1; b < segs; b += 2) {
      const bp = pts[b];
      const bulb = new THREE.Mesh(bulbGeo, bulbMat);
      bulb.position.set(bp.x, bp.y - 0.07, bp.z);
      scene.add(bulb);

      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: textures.softGlowMap,
          color: '#ffd27d',
          transparent: true,
          opacity: 0.42,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      halo.position.copy(bulb.position);
      halo.scale.setScalar(0.58);
      scene.add(halo);
    }
  }

  // =========================================================================
  // 5. THREE TIERED OAK-AND-BRASS DISPLAY PEDESTALS (Left → Center → Right)
  // =========================================================================
  const numerals = ['I', 'II', 'III'];
  const pedestalSpots: THREE.SpotLight[] = [];
  const pedestalGlowRings: THREE.MeshStandardMaterial[] = [];

  for (let i = 0; i < PEDESTAL_XS.length; i++) {
    const px = PEDESTAL_XS[i];
    const grp = new THREE.Group();
    grp.position.set(px, 0, 0);

    // Wide tiered base plinth
    const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.16, 1.38), darkOakMat);
    basePlinth.position.y = 0.08;
    basePlinth.castShadow = true;
    basePlinth.receiveShadow = true;
    grp.add(basePlinth);

    // Main pedestal column
    const midCol = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.28, 1.14), oakMat);
    midCol.position.y = 0.30;
    midCol.castShadow = true;
    midCol.receiveShadow = true;
    grp.add(midCol);

    // Top landing deck (top surface strictly at PEDESTAL_TOP_Y = 0.56!)
    const topDeck = new THREE.Mesh(new THREE.BoxGeometry(PEDESTAL_TOP_W, 0.12, 1.02), oakMat);
    topDeck.position.y = PEDESTAL_TOP_Y - 0.06;
    topDeck.castShadow = true;
    topDeck.receiveShadow = true;
    grp.add(topDeck);

    // Brushed brass perimeter bezel + subtle center alignment inlay on pedestal deck
    const glowMat = new THREE.MeshStandardMaterial({
      color: '#e5bc64',
      emissive: '#f5b841',
      emissiveIntensity: i === 0 ? 0.55 : 0.08,
      roughness: 0.32,
      metalness: 0.78,
    });
    pedestalGlowRings.push(glowMat);

    const trimRing = new THREE.Mesh(new THREE.BoxGeometry(PEDESTAL_TOP_W + 0.04, 0.024, 1.06), glowMat);
    trimRing.position.y = PEDESTAL_TOP_Y - 0.115;
    grp.add(trimRing);

    // Subtle brass center tick mark on top surface so players see exact dead-center
    const centerTick = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.004, 0.96), brassMat);
    centerTick.position.y = PEDESTAL_TOP_Y + 0.002;
    grp.add(centerTick);

    // Front brass numeral plaque (I, II, III)
    const plaqueMat = new THREE.MeshStandardMaterial({
      map: createPedestalPlaqueTexture(numerals[i]),
      roughness: 0.34,
      metalness: 0.72,
    });
    const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.17, 0.025), plaqueMat);
    plaque.position.set(0, 0.3, 0.58);
    grp.add(plaque);

    scene.add(grp);

    // Dedicated warm theater spotlight illuminating each pedestal
    const spot = new THREE.SpotLight('#ffdfa6', i === 0 ? 16 : 5, 16, Math.PI * 0.24, 0.55, 1.35);
    spot.position.set(px, 8.6, 2.2);
    spot.target.position.set(px, 1.8, 0);
    scene.add(spot);
    scene.add(spot.target);
    pedestalSpots.push(spot);
  }

  // =========================================================================
  // 6. OVERHEAD TIMBER & BRASS GANTRY RAIL + SLIDING PULLEY CRANE
  // =========================================================================
  const railBeam = new THREE.Mesh(new THREE.BoxGeometry(17.5, 0.22, 0.24), darkOakMat);
  railBeam.position.set(0, GANTRY_Y + 0.16, 0);
  scene.add(railBeam);

  const railBrassTrack = new THREE.Mesh(new THREE.BoxGeometry(17.5, 0.05, 0.28), brassMat);
  railBrassTrack.position.set(0, GANTRY_Y + 0.03, 0);
  scene.add(railBrassTrack);

  // Two vertical gantry side pillars far left & far right
  for (const sx of [-8.4, 8.4]) {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, GANTRY_Y + 0.5, 12), darkOakMat);
    pillar.position.set(sx, (GANTRY_Y + 0.5) * 0.5, 0);
    pillar.castShadow = true;
    scene.add(pillar);
  }

  // Sliding crane trolley riding the brass rail
  const craneTrolley = new THREE.Group();
  craneTrolley.position.set(PEDESTAL_XS[0], GANTRY_Y, 0);
  scene.add(craneTrolley);

  const trolleyBody = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.16, 0.34), darkMetalMat);
  craneTrolley.add(trolleyBody);

  const pulleyWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 16), brassMat);
  pulleyWheel.rotation.x = Math.PI * 0.5;
  pulleyWheel.position.y = -0.1;
  craneTrolley.add(pulleyWheel);

  // Braided drop cable stretching from trolley down to the swinging block
  const cableGeo = new THREE.CylinderGeometry(0.014, 0.014, 1, 8);
  cableGeo.translate(0, -0.5, 0);
  const cableMat = new THREE.MeshStandardMaterial({
    color: '#c9ad78',
    roughness: 0.85,
    metalness: 0.08,
  });
  const craneCable = new THREE.Mesh(cableGeo, cableMat);
  craneCable.position.y = -0.1;
  craneTrolley.add(craneCable);

  // Articulated brass twin-jaw clasp right above the swinging block
  const craneClasp = new THREE.Group();
  scene.add(craneClasp);

  const claspHub = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.1, 14), brassMat);
  claspHub.position.y = 0.09;
  craneClasp.add(claspHub);

  const jawGeo = new THREE.BoxGeometry(0.045, 0.18, 0.14);
  jawGeo.translate(0, -0.09, 0);
  const leftJaw = new THREE.Mesh(jawGeo, brassMat);
  leftJaw.position.set(-0.08, 0.06, 0);
  const rightJaw = new THREE.Mesh(jawGeo, brassMat);
  rightJaw.position.set(0.08, 0.06, 0);
  craneClasp.add(leftJaw, rightJaw);

  // =========================================================================
  // 7. FOREGROUND 3D STAGING RACK (holds unplaced 3D blocks for clicking!)
  // =========================================================================
  const stagingRack = new THREE.Group();
  stagingRack.position.set(PEDESTAL_XS[0], 0, 2.05);
  scene.add(stagingRack);

  const rackPlank = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.08, 0.92), darkOakMat);
  rackPlank.position.set(0, 0.14, 0);
  rackPlank.rotation.x = 0.12;
  rackPlank.receiveShadow = true;
  rackPlank.castShadow = true;
  stagingRack.add(rackPlank);

  const rackTrim = new THREE.Mesh(new THREE.BoxGeometry(5.64, 0.025, 0.04), brassMat);
  rackTrim.position.set(0, 0.12, 0.46);
  stagingRack.add(rackTrim);

  // Subtle floating warm theater dust motes
  const moteCount = 60;
  const motePos = new Float32Array(moteCount * 3);
  const moteBase = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    const mx = ((i * 1.73) % 14) - 7;
    const my = 0.6 + ((i * 0.91) % 6.2);
    const mz = ((i * 1.19) % 5.5) - 2.4;
    motePos[i * 3] = mx;
    motePos[i * 3 + 1] = my;
    motePos[i * 3 + 2] = mz;
    moteBase[i * 3] = mx;
    moteBase[i * 3 + 1] = my;
    moteBase[i * 3 + 2] = mz;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const motePoints = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({
      color: '#ffe2a6',
      map: textures.softGlowMap,
      size: 0.095,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  scene.add(motePoints);

  return {
    craneTrolley,
    craneCable,
    craneClasp,
    stagingRack,
    pedestalSpots,
    pedestalGlowRings,
    envRenderTarget,
    updateCrane(
      visible: boolean,
      blockX: number,
      blockTopY: number,
      blockTiltZ: number,
      claspOpen: number,
    ): void {
      craneTrolley.visible = visible;
      craneClasp.visible = visible;
      if (!visible) return;

      craneTrolley.position.x = blockX;
      const cableTopY = GANTRY_Y - 0.1;
      const claspY = blockTopY + 0.02;
      const cableLen = Math.max(0.15, cableTopY - claspY - 0.08);
      craneCable.scale.set(1, cableLen, 1);

      craneClasp.position.set(blockX, claspY, 0);
      craneClasp.rotation.z = blockTiltZ;
      leftJaw.rotation.z = -0.18 - claspOpen * 0.48;
      rightJaw.rotation.z = 0.18 + claspOpen * 0.48;
    },
    update(elapsed: number, activePedestalIndex: number, completedCount: number): void {
      // Smoothly highlight active pedestal & keep completed towers bathed in trophy light
      for (let i = 0; i < pedestalSpots.length; i++) {
        const isCompleted = i < completedCount;
        const isActive = i === activePedestalIndex && completedCount < 3;
        const allDone = completedCount >= 3;
        const targetIntensity = allDone ? 18 : isActive ? 17 : isCompleted ? 13 : 4.5;
        pedestalSpots[i].intensity += (targetIntensity - pedestalSpots[i].intensity) * 0.08;

        const pulse = 0.45 + 0.2 * Math.sin(elapsed * 2.6 + i);
        const targetEmissive = allDone ? 0.65 : isActive ? pulse : isCompleted ? 0.45 : 0.05;
        pedestalGlowRings[i].emissiveIntensity +=
          (targetEmissive - pedestalGlowRings[i].emissiveIntensity) * 0.1;
      }

      // Gently drift warm golden theater dust motes
      const mp = moteGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < moteCount; i++) {
        mp.setXYZ(
          i,
          moteBase[i * 3] + Math.sin(elapsed * 0.35 + i * 1.1) * 0.35,
          moteBase[i * 3 + 1] + Math.cos(elapsed * 0.28 + i * 0.7) * 0.28,
          moteBase[i * 3 + 2] + Math.sin(elapsed * 0.22 + i * 1.5) * 0.2,
        );
      }
      mp.needsUpdate = true;
    },
  };
}
