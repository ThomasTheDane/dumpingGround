import * as THREE from 'three';
import { PortalWorld, PortalWorldCallbacks } from '../types';
import { SoundEngine } from '../../audio/soundEngine';
import { createSoftGlowSpriteTexture } from '../../calendar/calendarTextures';
import {
  FLAME_COLORWAYS,
  FlameColorwayId,
  FlameTextureBundle,
  createFlameTextures,
  createWoodTableTexture,
} from './flameTextures';
import {
  BuiltPuzzlePiece,
  PedestalRig,
  buildFlameGuideMesh,
  buildFlamePuzzlePieces,
  buildPedestalStand,
} from './puzzleBuilder';

interface SeamSpark {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
}

/** Deterministic Fisher-Yates shuffle so bottom message pieces are thoughtfully mixed on both wings */
function seededShuffle<T>(arr: T[], seed: number): T[] {
  const out = [...arr];
  let s = seed >>> 0;
  for (let i = out.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const PUZZLE_ORIGIN_Y = 0.8; // Raises pedestal bottom cleanly onto wooden dais at y = 0
const SNAP_RADIUS = 0.52;

/**
 * Day 1 Portal World: The Ember Sanctuary — an atmospheric twilight 3D clearing
 * where the player constructs the vertical interlocking Survivor Flame Puzzle
 * to illuminate the hidden bottom message: "let's make a game together!".
 */
export class FlamePuzzleWorld implements PortalWorld {
  public readonly day = 1;
  public readonly title = 'The Ember Sanctuary';
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;

  private readonly sound: SoundEngine;
  private readonly callbacks: PortalWorldCallbacks;

  private readonly puzzleRoot: THREE.Group;
  private readonly guideGroup: THREE.Group;
  private readonly pedestal: PedestalRig;
  private readonly pieces: BuiltPuzzlePiece[] = [];
  private readonly pieceMap = new Map<string, BuiltPuzzlePiece>();
  private readonly pieceHitMeshes: THREE.Object3D[] = [];

  private colorway: FlameColorwayId = 'classic';
  private textures: FlameTextureBundle;
  private readonly frontMat: THREE.MeshStandardMaterial;
  private readonly sideMat: THREE.MeshStandardMaterial;
  private readonly backMat: THREE.MeshStandardMaterial;
  private readonly hoveredFrontMats = new Map<string, THREE.MeshStandardMaterial>();

  private readonly leftBrazierLight: THREE.PointLight;
  private readonly rightBrazierLight: THREE.PointLight;
  private readonly heroGlowLight: THREE.PointLight;
  private readonly brazierFlames: THREE.Mesh[] = [];
  private readonly ambientEmbers: THREE.Points;
  private readonly ambientEmberSeeds: Float32Array;
  private readonly seamSparks: SeamSpark[] = [];
  private readonly sparkGeo = new THREE.SphereGeometry(0.028, 6, 6);

  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();
  private readonly dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.26);
  private readonly dragTargetPos = new THREE.Vector3();
  private readonly dragOffset = new THREE.Vector3();
  private readonly prevDragPos = new THREE.Vector3();
  private readonly dragVelocity = new THREE.Vector3();

  private interactive = false;
  private hoveredPiece: BuiltPuzzlePiece | null = null;
  private draggingPiece: BuiltPuzzlePiece | null = null;
  private draggingCamera = false;
  private orbitLastX = 0;
  private orbitLastY = 0;
  private hasInteracted = false;

  // Spherical orbit coordinates around center of flame sculpture
  private orbitYaw = 0;
  private targetYaw = 0;
  private orbitPitch = 0.14;
  private targetPitch = 0.14;
  private orbitDist = 11.4;
  private targetDist = 11.4;
  private readonly orbitTarget = new THREE.Vector3(0, 2.25, 0);

  private placedCount = 0;
  private completed = false;
  private completionTime = -1;
  private showGuide = true;
  private rotateChallenge = false;

  private hintedPieceId: string | null = null;
  private hintTimer = 0;
  private standRecoil = 0;
  private standRecoilVel = 0;
  private nearSnapPiece: BuiltPuzzlePiece | null = null;
  private previewShowcaseMode = true;

  constructor(aspect: number, sound: SoundEngine, callbacks: PortalWorldCallbacks) {
    this.sound = sound;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#14121d');
    this.scene.fog = new THREE.FogExp2('#241718', 0.026);

    this.camera = new THREE.PerspectiveCamera(42, aspect, 0.08, 120);
    this.applyCameraFromOrbit();

    const glowSpriteTex = createSoftGlowSpriteTexture();

    // Build atmospheric twilight sky dome & soft bokeh stars
    this.buildTwilightSky(glowSpriteTex);

    // Lighting rig: vibrant key light revealing glossy red/orange flame colors + dancing brazier firelight
    const hemi = new THREE.HemisphereLight('#b5c6e8', '#422417', 0.92);
    this.scene.add(hemi);

    const moonKey = new THREE.DirectionalLight('#dce8ff', 0.72);
    moonKey.position.set(-4.5, 9.0, -5.5);
    this.scene.add(moonKey);

    const frontKey = new THREE.DirectionalLight('#ffefd8', 1.68);
    frontKey.position.set(2.4, 7.2, 9.4);
    frontKey.castShadow = true;
    frontKey.shadow.mapSize.set(1024, 1024);
    frontKey.shadow.camera.near = 1;
    frontKey.shadow.camera.far = 26;
    frontKey.shadow.camera.left = -8.2;
    frontKey.shadow.camera.right = 8.2;
    frontKey.shadow.camera.top = 7.6;
    frontKey.shadow.camera.bottom = -2.5;
    frontKey.shadow.bias = -0.0006;
    this.scene.add(frontKey);

    const sideFill = new THREE.DirectionalLight('#ffd8b5', 0.45);
    sideFill.position.set(-6.0, 3.0, 7.0);
    this.scene.add(sideFill);

    this.leftBrazierLight = new THREE.PointLight('#ff8229', 11.5, 20, 1.4);
    this.leftBrazierLight.position.set(-6.85, 2.5, -3.5);
    this.scene.add(this.leftBrazierLight);

    this.rightBrazierLight = new THREE.PointLight('#ff8f33', 11.5, 20, 1.4);
    this.rightBrazierLight.position.set(6.85, 2.5, -3.5);
    this.scene.add(this.rightBrazierLight);

    // Subtle warm spotlight kissing the bottom secret message & flame heart
    this.heroGlowLight = new THREE.PointLight('#ffb75c', 2.8, 10, 1.5);
    this.heroGlowLight.position.set(0, 1.8, 3.4);
    this.scene.add(this.heroGlowLight);

    // Build circular wooden puzzle dais, stone sanctuary ring, silhouettes, and glowing braziers
    this.buildSanctuaryEnvironment();

    // Load Day 1 Survivor Flame artwork textures
    this.textures = createFlameTextures(this.colorway);
    const palette = FLAME_COLORWAYS[this.colorway];

    this.frontMat = new THREE.MeshStandardMaterial({
      map: this.textures.frontMap,
      bumpMap: this.textures.bumpMap,
      bumpScale: 0.022,
      emissive: new THREE.Color('#ffffff'),
      emissiveMap: this.textures.emissiveMap,
      emissiveIntensity: 0.24,
      roughness: 0.44,
      metalness: 0.05,
    });

    this.sideMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.sideTint),
      roughness: 0.52,
      metalness: 0.05,
    });

    this.backMat = new THREE.MeshStandardMaterial({
      map: this.textures.backMap,
      bumpMap: this.textures.bumpMap,
      bumpScale: 0.015,
      roughness: 0.48,
      metalness: 0.04,
    });

    // Assemble the puzzle root centered right over the pedestal
    this.puzzleRoot = new THREE.Group();
    this.puzzleRoot.position.set(0, PUZZLE_ORIGIN_Y, 0);
    this.scene.add(this.puzzleRoot);

    this.pedestal = buildPedestalStand(palette.standColor, palette.tenonColor);
    this.puzzleRoot.add(this.pedestal.group);

    this.guideGroup = buildFlameGuideMesh();
    this.puzzleRoot.add(this.guideGroup);

    // Build all 22 interlocking 3D beveled pieces
    const built = buildFlamePuzzlePieces(
      this.frontMat,
      this.sideMat,
      this.backMat,
      this.pedestal.tenonCollarMat,
    );
    for (const p of built) {
      this.pieces.push(p);
      this.pieceMap.set(p.id, p);
      this.puzzleRoot.add(p.group);
      this.puzzleRoot.add(p.hintLine);
      this.pieceHitMeshes.push(p.mesh);
      if (p.tenonMesh) this.pieceHitMeshes.push(p.tenonMesh);
    }

    // Scatter unplaced pieces cleanly onto the left & right tiered wooden display arcs
    this.layoutUnplacedPieces(false);

    // Rising ambient sanctuary embers (soft round luminous bokeh sprites!)
    const emberCount = 150;
    const ePos = new Float32Array(emberCount * 3);
    this.ambientEmberSeeds = new Float32Array(emberCount * 3);
    for (let i = 0; i < emberCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = 1.6 + Math.random() * 7.8;
      ePos[i * 3] = Math.cos(ang) * rad;
      ePos[i * 3 + 1] = Math.random() * 7.5;
      ePos[i * 3 + 2] = Math.sin(ang) * rad - 1.2;
      this.ambientEmberSeeds[i * 3] = 0.28 + Math.random() * 0.55;
      this.ambientEmberSeeds[i * 3 + 1] = Math.random() * Math.PI * 2;
      this.ambientEmberSeeds[i * 3 + 2] = 0.15 + Math.random() * 0.35;
    }
    const eGeo = new THREE.BufferGeometry();
    eGeo.setAttribute('position', new THREE.BufferAttribute(ePos, 3));
    const eMat = new THREE.PointsMaterial({
      color: '#ffba52',
      map: glowSpriteTex,
      size: 0.16,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.ambientEmbers = new THREE.Points(eGeo, eMat);
    this.scene.add(this.ambientEmbers);

    this.callbacks.onProgressChange?.(0, this.pieces.length);
  }

  private buildTwilightSky(starSprite: THREE.Texture): void {
    const skyGeo = new THREE.SphereGeometry(56, 32, 24);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTop: { value: new THREE.Color('#090d1a') },
        uMid: { value: new THREE.Color('#1f192d') },
        uHorizon: { value: new THREE.Color('#6b2d16') },
      },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y, -0.25, 1.0);
          vec3 col = mix(vec3(0.11, 0.07, 0.08), uHorizon, smoothstep(-0.2, 0.02, h));
          col = mix(col, uMid, smoothstep(0.01, 0.30, h));
          col = mix(col, uTop, smoothstep(0.26, 0.78, h));
          float backGlow = pow(max(0.0, dot(normalize(vec3(vDir.x, max(vDir.y, -0.05), vDir.z)), normalize(vec3(0.0, 0.1, -1.0)))), 4.5);
          col += vec3(0.58, 0.22, 0.08) * backGlow * smoothstep(0.52, -0.04, h);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.scene.add(new THREE.Mesh(skyGeo, skyMat));

    // Soft circular twilight stars
    const starCount = 240;
    const sPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(0.18 + Math.random() * 0.82);
      const r = 46;
      sPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      sPos[i * 3 + 1] = r * Math.cos(phi);
      sPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    const sMat = new THREE.PointsMaterial({
      color: '#ffefcf',
      map: starSprite,
      size: 0.44,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      fog: false,
      blending: THREE.AdditiveBlending,
    });
    this.scene.add(new THREE.Points(sGeo, sMat));
  }

  private buildSanctuaryEnvironment(): void {
    const woodTex = createWoodTableTexture();

    // Expansive misty sanctuary floor blending smoothly into warm dusk fog
    const floorGeo = new THREE.CircleGeometry(46, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#211515',
      roughness: 0.96,
      metalness: 0.04,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.75;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Broad warm carved wooden puzzle table / dais
    const tableGeo = new THREE.CylinderGeometry(7.2, 7.5, 0.42, 64);
    const tableMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.76,
      metalness: 0.05,
    });
    const table = new THREE.Mesh(tableGeo, tableMat);
    table.position.set(0, -0.21, 0.15);
    table.receiveShadow = true;
    this.scene.add(table);

    // Carved brass/bronze inlay ring framing the pedestal center
    const ringGeo = new THREE.RingGeometry(1.52, 1.62, 64);
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#c99748',
      roughness: 0.38,
      metalness: 0.68,
    });
    const centerRing = new THREE.Mesh(ringGeo, ringMat);
    centerRing.rotation.x = -Math.PI / 2;
    centerRing.position.set(0, 0.004, 0);
    this.scene.add(centerRing);

    // Stone pedestal base supporting the wooden table
    const colGeo = new THREE.CylinderGeometry(5.6, 6.2, 1.45, 24);
    const colMat = new THREE.MeshStandardMaterial({
      color: '#2c2427',
      roughness: 0.92,
      metalness: 0.05,
    });
    const col = new THREE.Mesh(colGeo, colMat);
    col.position.set(0, -1.12, 0.15);
    this.scene.add(col);

    // Subtle flanking carved wooden tray mats on the table surface underneath each rack
    const shelfMat = new THREE.MeshStandardMaterial({
      color: '#3a261a',
      roughness: 0.84,
      metalness: 0.04,
    });
    for (const side of [-1, 1]) {
      const ledge = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.12, 3.2), shelfMat);
      ledge.position.set(side * 4.15, 0.04, 0.55);
      ledge.rotation.y = side * -0.24;
      ledge.receiveShadow = true;
      this.scene.add(ledge);
    }

    // Two Survivor-inspired carved basalt fire braziers framing the outer sanctuary flanks (clear of puzzle pieces!)
    for (const side of [-1, 1]) {
      const bGroup = new THREE.Group();
      bGroup.position.set(side * 6.85, 0, -3.5);

      const postMat = new THREE.MeshStandardMaterial({
        color: '#2d2527',
        roughness: 0.9,
        metalness: 0.1,
      });
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.44, 2.0, 8), postMat);
      post.position.y = 1.0;
      bGroup.add(post);

      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.34, 0.44, 10), postMat);
      bowl.position.y = 2.1;
      bGroup.add(bowl);

      // Glowing ember coals bed
      const coal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.58, 0.58, 0.08, 12),
        new THREE.MeshBasicMaterial({ color: '#ff6a14' }),
      );
      coal.position.y = 2.28;
      bGroup.add(coal);

      // Stylized layered dancing brazier flames
      const outerFlame = new THREE.Mesh(
        new THREE.ConeGeometry(0.38, 1.18, 9),
        new THREE.MeshBasicMaterial({
          color: '#ff5e0e',
          transparent: true,
          opacity: 0.88,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      outerFlame.position.y = 2.82;
      outerFlame.userData.phase = side * 1.9;
      outerFlame.userData.baseY = 2.82;
      bGroup.add(outerFlame);
      this.brazierFlames.push(outerFlame);

      const innerFlame = new THREE.Mesh(
        new THREE.ConeGeometry(0.2, 0.76, 8),
        new THREE.MeshBasicMaterial({
          color: '#ffdf78',
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      innerFlame.position.y = 2.66;
      innerFlame.userData.phase = side * 3.7 + 1.2;
      innerFlame.userData.baseY = 2.66;
      bGroup.add(innerFlame);
      this.brazierFlames.push(innerFlame);

      this.scene.add(bGroup);
    }

    // Distant soft mountain ridge silhouettes flanking the glowing central twilight valley
    const ridgeMat = new THREE.MeshStandardMaterial({
      color: '#211519',
      roughness: 0.98,
      metalness: 0.0,
    });
    const ridgeCount = 14;
    for (let i = 0; i < ridgeCount; i++) {
      const ang = ((i + 0.5) / ridgeCount) * Math.PI * 2;
      const dist = 26 + (i % 3) * 3.5;
      // Dip mountains directly behind the hero flame pedestal (-Z) so the amber sky glows cleanly behind it
      const backAlign = Math.max(0, -Math.sin(ang));
      const valleyFactor = 1 - Math.pow(backAlign, 6) * 0.65;
      const h = (2.8 + ((i * 5) % 4) * 0.95) * valleyFactor;
      const w = 8.5 + (i % 3) * 2.2;
      const m = new THREE.Mesh(new THREE.ConeGeometry(w, h, 7), ridgeMat);
      m.position.set(Math.cos(ang) * dist, h * 0.42 - 2.0, Math.sin(ang) * dist);
      m.rotation.y = i * 0.7;
      this.scene.add(m);
    }

    const pillarMat = new THREE.MeshStandardMaterial({
      color: '#221a1f',
      roughness: 0.95,
      metalness: 0.04,
    });
    const pillarSpecs = [
      [-11.8, 5.0, -9.8, 0.95],
      [-8.4, 5.8, -14.0, 1.1],
      [-4.2, 3.6, -16.2, 0.8],
      [4.2, 3.8, -15.8, 0.85],
      [8.6, 6.0, -13.5, 1.08],
      [11.8, 4.8, -9.5, 0.9],
    ];
    for (const [px, ph, pz, pr] of pillarSpecs) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(pr * 0.62, pr, ph, 7), pillarMat);
      p.position.set(px, ph * 0.5 - 1.8, pz);
      p.rotation.z = (px > 0 ? -1 : 1) * 0.04;
      this.scene.add(p);
    }
  }

  /**
   * Lay out all 22 unplaced pieces on two generously spaced fanned gallery racks
   * flanking the left and right of the pedestal so every piece is crisp, separated,
   * and zero pieces ever overlap!
   */
  private layoutUnplacedPieces(animateReset: boolean): void {
    const shuffled = seededShuffle(this.pieces, 20261201 + (animateReset ? Math.floor(Math.random() * 999) : 0));

    const leftSlots: THREE.Vector3[] = [];
    const rightSlots: THREE.Vector3[] = [];

    // 11 spacious staggered slots per side (row 0 has 2 wide roomy slots ideal for the large outer wing pieces!)
    const rowsY = [3.46, 2.32, 1.18, 0.08];
    const colCounts = [2, 3, 3, 3];

    for (const side of [-1, 1]) {
      const target = side === -1 ? leftSlots : rightSlots;
      for (let r = 0; r < rowsY.length; r++) {
        const count = colCounts[r];
        const y = rowsY[r];
        for (let c = 0; c < count; c++) {
          const spread = count === 2 ? (c === 0 ? 0.22 : 0.8) : c / (count - 1);
          const absX = 2.66 + spread * 2.28;
          const x = side * absX;
          const z = 0.02 + spread * 0.82 + (r === 3 ? 0.16 : 0);
          target.push(new THREE.Vector3(x, y, z));
        }
      }
    }

    // Reserve the roomiest outer top-row slot (index 1) on each side for the two largest sweeping wing pieces
    const bigLeft = shuffled.find((p) => p.id === 'r6-msg-4');
    const bigRight = shuffled.find((p) => p.id === 'r6-msg-0');
    const remaining = shuffled.filter((p) => p.id !== 'r6-msg-4' && p.id !== 'r6-msg-0');

    const msgRem = remaining.filter((p) => p.hasMessage);
    const bodyRem = remaining.filter((p) => !p.hasMessage);
    const orderedLeft: BuiltPuzzlePiece[] = [];
    const orderedRight: BuiltPuzzlePiece[] = [];

    // Interleave remaining bottom secret-message pieces across both left & right racks
    msgRem.forEach((p, idx) => {
      if (idx % 2 === 0) orderedRight.push(p);
      else orderedLeft.push(p);
    });
    for (const p of bodyRem) {
      if (orderedLeft.length < 10) orderedLeft.push(p);
      else orderedRight.push(p);
    }

    const finalLeft = seededShuffle(orderedLeft, 419);
    const finalRight = seededShuffle(orderedRight, 733);
    if (bigLeft) finalLeft.splice(1, 0, bigLeft);
    if (bigRight) finalRight.splice(1, 0, bigRight);

    const assignSide = (list: BuiltPuzzlePiece[], slots: THREE.Vector3[], side: -1 | 1) => {
      list.forEach((p, i) => {
        const slot = slots[i % slots.length];
        p.placed = false;
        p.snapAnim = 0;
        p.hoverAmount = 0;
        p.restPosition.copy(slot);

        const yaw = side * -0.22;
        const pitch = -0.05;
        p.rotationStep = this.rotateChallenge ? (i % 3) + 1 : 0;
        const roll = this.rotateChallenge
          ? p.rotationStep * (Math.PI / 2)
          : ((i % 5) - 2) * 0.038;
        p.restQuaternion.setFromEuler(new THREE.Euler(pitch, yaw, roll, 'YXZ'));

        if (!animateReset) {
          p.group.position.copy(p.restPosition);
          p.group.quaternion.copy(p.restQuaternion);
        }
        (p.hintLine.material as THREE.LineBasicMaterial).opacity = 0;
        p.mesh.material = [this.frontMat, this.sideMat, this.backMat];
      });
    };

    assignSide(finalLeft, leftSlots, -1);
    assignSide(finalRight, rightSlots, 1);
  }

  public getPortalAnchorPose(): { position: THREE.Vector3; target: THREE.Vector3 } {
    return {
      position: new THREE.Vector3(0, 2.25 + Math.sin(0.14) * 11.4, Math.cos(0.14) * 11.4),
      target: this.orbitTarget.clone(),
    };
  }

  public setInteractive(active: boolean): void {
    this.interactive = active;
    if (active) {
      this.previewShowcaseMode = false;
    } else {
      this.draggingPiece = null;
      this.draggingCamera = false;
      this.clearHover();
    }
  }

  public getProgress(): { placed: number; total: number } {
    return { placed: this.placedCount, total: this.pieces.length };
  }

  public setColorway(id: FlameColorwayId): void {
    if (this.colorway === id) return;
    this.colorway = id;
    const nextTex = createFlameTextures(id);
    const oldTex = this.textures;
    this.textures = nextTex;
    const palette = FLAME_COLORWAYS[id];

    this.frontMat.map = nextTex.frontMap;
    this.frontMat.bumpMap = nextTex.bumpMap;
    this.frontMat.emissiveMap = nextTex.emissiveMap;
    this.frontMat.needsUpdate = true;

    this.backMat.map = nextTex.backMap;
    this.backMat.bumpMap = nextTex.bumpMap;
    this.backMat.needsUpdate = true;

    this.sideMat.color.set(palette.sideTint);
    this.pedestal.standMat.color.set(palette.standColor);
    this.pedestal.tenonCollarMat.color.set(palette.tenonColor);

    // Sync any cached per-piece hover highlight materials
    for (const mat of this.hoveredFrontMats.values()) {
      mat.map = nextTex.frontMap;
      mat.bumpMap = nextTex.bumpMap;
      mat.emissiveMap = nextTex.emissiveMap;
      mat.needsUpdate = true;
    }

    oldTex.dispose();
  }

  public toggleGuide(): boolean {
    this.showGuide = !this.showGuide;
    this.guideGroup.visible = this.showGuide && !this.completed;
    return this.showGuide;
  }

  public toggleRotateChallenge(): boolean {
    this.rotateChallenge = !this.rotateChallenge;
    for (let i = 0; i < this.pieces.length; i++) {
      const p = this.pieces[i];
      if (p.placed) continue;
      p.rotationStep = this.rotateChallenge ? (i % 3) + 1 : 0;
      const side = p.restPosition.x < 0 ? -1 : 1;
      const roll = this.rotateChallenge
        ? p.rotationStep * (Math.PI / 2)
        : ((i % 5) - 2) * 0.045;
      p.restQuaternion.setFromEuler(new THREE.Euler(-0.06, side * -0.26, roll, 'YXZ'));
    }
    return this.rotateChallenge;
  }

  public resetCameraView(): void {
    this.targetYaw = 0;
    this.targetPitch = 0.14;
    this.targetDist = 11.4;
  }

  public resetPuzzle(): void {
    this.completed = false;
    this.completionTime = -1;
    this.placedCount = 0;
    this.hintedPieceId = null;
    this.hintTimer = 0;
    this.draggingPiece = null;
    this.nearSnapPiece = null;
    this.clearHover();
    this.frontMat.emissiveIntensity = 0.22;
    this.guideGroup.visible = this.showGuide;
    this.layoutUnplacedPieces(true);
    this.resetCameraView();
    this.sound.playPaperRustle(0.5);
    this.callbacks.onProgressChange?.(0, this.pieces.length);
  }

  /** Highlight one smart next unplaced piece (building upward from the red pedestal!) */
  public triggerHint(): void {
    if (this.completed) return;
    const unplaced = this.pieces.filter((p) => !p.placed);
    if (unplaced.length === 0) return;

    // Prefer bottom base pieces first (keystone first so it snaps into the red stand!), building upward
    unplaced.sort((a, b) => {
      if (a.id === 'r6-msg-2') return -1;
      if (b.id === 'r6-msg-2') return 1;
      if (b.row !== a.row) return b.row - a.row;
      return Math.abs(a.targetPosition.x) - Math.abs(b.targetPosition.x);
    });
    const pick = unplaced[0];
    this.hintedPieceId = pick.id;
    this.hintTimer = 4.0;
    this.sound.playPieceRotate();
  }

  public resize(width: number, height: number): void {
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  private getHighlightMat(pieceId: string): THREE.MeshStandardMaterial {
    let mat = this.hoveredFrontMats.get(pieceId);
    if (!mat) {
      mat = this.frontMat.clone();
      mat.emissive = new THREE.Color('#ff9d42');
      mat.emissiveMap = null;
      mat.emissiveIntensity = 0.22;
      this.hoveredFrontMats.set(pieceId, mat);
    }
    return mat;
  }

  private clearHover(): void {
    if (this.hoveredPiece) {
      if (!this.hoveredPiece.placed && this.hoveredPiece !== this.draggingPiece) {
        this.hoveredPiece.mesh.material = [this.frontMat, this.sideMat, this.backMat];
      }
      this.hoveredPiece = null;
    }
  }

  private setPointerFromEvent(e: PointerEvent, dom: HTMLCanvasElement): void {
    const rect = dom.getBoundingClientRect();
    this.pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private updateDragPlane(): void {
    // Keep puzzle pieces sliding comfortably in the vertical flame plane z = 0.26 (in world space)
    this.dragPlane.setFromNormalAndCoplanarPoint(
      new THREE.Vector3(0, 0, 1),
      new THREE.Vector3(0, PUZZLE_ORIGIN_Y, 0.26),
    );
  }

  public onPointerMove(e: PointerEvent, dom: HTMLCanvasElement): void {
    if (!this.interactive) return;
    this.setPointerFromEvent(e, dom);

    if (this.draggingCamera) {
      const dx = e.clientX - this.orbitLastX;
      const dy = e.clientY - this.orbitLastY;
      this.orbitLastX = e.clientX;
      this.orbitLastY = e.clientY;
      this.targetYaw -= dx * 0.0068;
      this.targetPitch = THREE.MathUtils.clamp(this.targetPitch + dy * 0.0055, -0.08, 0.85);
      return;
    }

    if (this.draggingPiece) {
      this.updateDragPlane();
      this.raycaster.setFromCamera(this.pointerNdc, this.camera);
      const hit = new THREE.Vector3();
      if (this.raycaster.ray.intersectPlane(this.dragPlane, hit)) {
        // Convert world hit point into puzzleRoot local space
        const lx = THREE.MathUtils.clamp(hit.x - this.dragOffset.x, -5.8, 5.8);
        const ly = THREE.MathUtils.clamp(hit.y - PUZZLE_ORIGIN_Y - this.dragOffset.y, -0.25, 5.2);
        this.dragTargetPos.set(lx, ly, 0.28);

        const distToSlot = Math.hypot(
          lx - this.draggingPiece.targetPosition.x,
          ly - this.draggingPiece.targetPosition.y,
        );
        const alignedRot = this.draggingPiece.rotationStep % 4 === 0;
        if (distToSlot < SNAP_RADIUS && alignedRot) {
          this.nearSnapPiece = this.draggingPiece;
        } else if (distToSlot < SNAP_RADIUS && !alignedRot) {
          this.nearSnapPiece = null;
        } else {
          this.nearSnapPiece = null;
        }
      }
      return;
    }

    // Hover raycast against unplaced 3D puzzle pieces
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.pieceHitMeshes, false);
    let nextPiece: BuiltPuzzlePiece | null = null;
    for (const h of hits) {
      const id = h.object.userData.pieceId as string | undefined;
      if (!id) continue;
      const p = this.pieceMap.get(id);
      if (p && !p.placed) {
        nextPiece = p;
        break;
      }
    }

    if (nextPiece !== this.hoveredPiece) {
      this.clearHover();
      this.hoveredPiece = nextPiece;
      if (nextPiece) {
        nextPiece.mesh.material = [this.getHighlightMat(nextPiece.id), this.sideMat, this.backMat];
        this.callbacks.onCursorChange('grab');
      } else {
        this.callbacks.onCursorChange('default');
      }
    }
  }

  public onPointerDown(e: PointerEvent, dom: HTMLCanvasElement): void {
    if (!this.interactive) return;
    this.sound.unlock();
    this.setPointerFromEvent(e, dom);

    // Right-click or middle-click always orbits the 3D camera
    if (e.button === 2 || e.button === 1) {
      if (this.draggingPiece && this.rotateChallenge) {
        this.rotateHeldPiece(1);
        return;
      }
      this.startCameraOrbit(e, dom);
      return;
    }
    if (e.button !== 0) return;

    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.pieceHitMeshes, false);
    let hitPiece: BuiltPuzzlePiece | null = null;
    for (const h of hits) {
      const id = h.object.userData.pieceId as string | undefined;
      if (!id) continue;
      const p = this.pieceMap.get(id);
      if (p && !p.placed) {
        hitPiece = p;
        break;
      }
    }

    if (hitPiece) {
      // Gently swing camera forward if player grabbed a piece while viewing nearly edge-on
      const wrappedYaw = Math.atan2(Math.sin(this.targetYaw), Math.cos(this.targetYaw));
      if (Math.abs(wrappedYaw) > 1.15) {
        this.targetYaw -= wrappedYaw * 0.65;
      }

      this.draggingPiece = hitPiece;
      this.hoveredPiece = hitPiece;
      hitPiece.mesh.material = [this.getHighlightMat(hitPiece.id), this.sideMat, this.backMat];
      this.updateDragPlane();
      const planeHit = new THREE.Vector3();
      if (this.raycaster.ray.intersectPlane(this.dragPlane, planeHit)) {
        const curWorldX = hitPiece.group.position.x;
        const curWorldY = hitPiece.group.position.y + PUZZLE_ORIGIN_Y;
        this.dragOffset.set(
          THREE.MathUtils.clamp(planeHit.x - curWorldX, -0.45, 0.45),
          THREE.MathUtils.clamp(planeHit.y - curWorldY, -0.45, 0.45),
          0,
        );
        this.dragTargetPos.set(
          planeHit.x - this.dragOffset.x,
          planeHit.y - PUZZLE_ORIGIN_Y - this.dragOffset.y,
          0.28,
        );
      } else {
        this.dragOffset.set(0, 0, 0);
        this.dragTargetPos.copy(hitPiece.group.position);
        this.dragTargetPos.z = 0.28;
      }
      this.prevDragPos.copy(hitPiece.group.position);
      this.dragVelocity.set(0, 0, 0);
      this.sound.playPiecePickup();
      this.callbacks.onCursorChange('grabbing');
      if (!this.hasInteracted) {
        this.hasInteracted = true;
        this.callbacks.onFirstInteraction?.();
      }
      dom.setPointerCapture(e.pointerId);
      return;
    }

    // Dragging on empty space / sanctuary orbits the 3D scene smoothly
    this.startCameraOrbit(e, dom);
  }

  private startCameraOrbit(e: PointerEvent, dom: HTMLCanvasElement): void {
    this.draggingCamera = true;
    this.orbitLastX = e.clientX;
    this.orbitLastY = e.clientY;
    this.callbacks.onCursorChange('grabbing');
    dom.setPointerCapture(e.pointerId);
  }

  public onPointerUp(e: PointerEvent, dom: HTMLCanvasElement): void {
    if (dom.hasPointerCapture(e.pointerId)) {
      dom.releasePointerCapture(e.pointerId);
    }

    if (this.draggingCamera) {
      this.draggingCamera = false;
      this.callbacks.onCursorChange(this.hoveredPiece ? 'grab' : 'default');
      return;
    }

    if (!this.draggingPiece) return;
    const p = this.draggingPiece;
    this.draggingPiece = null;
    this.nearSnapPiece = null;

    const dist = Math.hypot(
      p.group.position.x - p.targetPosition.x,
      p.group.position.y - p.targetPosition.y,
    );
    const aligned = p.rotationStep % 4 === 0;

    if (dist <= SNAP_RADIUS * 1.08 && aligned) {
      this.snapPieceIn(p);
    } else {
      if (dist <= SNAP_RADIUS * 1.08 && !aligned) {
        this.callbacks.onToast?.('Press Q or E while holding a piece to rotate it upright');
      }
      p.mesh.material = [this.frontMat, this.sideMat, this.backMat];
      this.sound.playPieceReturn();
    }

    this.callbacks.onCursorChange('default');
    this.hoveredPiece = null;
  }

  public onWheel(e: WheelEvent): void {
    if (!this.interactive) return;
    if (this.draggingPiece && this.rotateChallenge) {
      this.rotateHeldPiece(e.deltaY > 0 ? 1 : -1);
      return;
    }
    this.targetDist = THREE.MathUtils.clamp(this.targetDist + e.deltaY * 0.0055, 4.2, 14.5);
  }

  public onKeyDown(e: KeyboardEvent): void {
    if (!this.interactive) return;
    const key = e.key.toLowerCase();
    if (key === 'r') {
      this.resetCameraView();
    } else if (key === 'q' && this.draggingPiece) {
      this.rotateHeldPiece(1);
    } else if (key === 'e' && this.draggingPiece) {
      this.rotateHeldPiece(-1);
    } else if (key === 'h') {
      this.triggerHint();
    }
  }

  private rotateHeldPiece(delta: number): void {
    if (!this.draggingPiece) return;
    this.draggingPiece.rotationStep = (this.draggingPiece.rotationStep + delta + 4) % 4;
    this.sound.playPieceRotate();
  }

  private snapPieceIn(p: BuiltPuzzlePiece): void {
    p.placed = true;
    p.snapAnim = 1.0;
    p.rotationStep = 0;
    p.mesh.material = [this.frontMat, this.sideMat, this.backMat];
    (p.hintLine.material as THREE.LineBasicMaterial).opacity = 0;

    if (this.hintedPieceId === p.id) {
      this.hintedPieceId = null;
      this.hintTimer = 0;
    }

    this.placedCount += 1;
    // Brief tactile stand recoil as piece clicks home
    this.standRecoilVel = -0.58;

    // Emit celebratory burst of glowing golden ember sparks around the newly locked seam!
    this.spawnSeamSparks(
      p.targetPosition.x,
      p.targetPosition.y + PUZZLE_ORIGIN_Y,
      p.radius,
      p.hasMessage ? 20 : 12,
    );

    const ratio = this.placedCount / this.pieces.length;
    this.sound.playPieceSnap(ratio);
    this.callbacks.onProgressChange?.(this.placedCount, this.pieces.length);

    if (this.placedCount >= this.pieces.length && !this.completed) {
      this.onPuzzleSolved();
    }
  }

  private onPuzzleSolved(): void {
    this.completed = true;
    this.completionTime = 0;
    this.guideGroup.visible = false;
    this.sound.playPuzzleComplete();

    // Glide camera to a lush hero close-up showcasing the glowing flame & bottom message!
    this.targetYaw = 0;
    this.targetPitch = 0.08;
    this.targetDist = 6.9;

    // Grand ember burst cascading along the flame and bottom secret message
    for (let i = 0; i < 6; i++) {
      const fx = -1.7 + (i / 5) * 3.4;
      const fy = PUZZLE_ORIGIN_Y + 0.55 + (i % 2) * 0.4;
      this.spawnSeamSparks(fx, fy, 0.55, 14);
    }
    this.spawnSeamSparks(0, PUZZLE_ORIGIN_Y + 2.4, 1.3, 28);

    this.callbacks.onCompleted?.();
  }

  private spawnSeamSparks(wx: number, wy: number, radius: number, count: number): void {
    for (let i = 0; i < count; i++) {
      if (this.seamSparks.length > 180) break;
      const ang = Math.random() * Math.PI * 2;
      const r = radius * (0.45 + Math.random() * 0.65);
      const hot = Math.random() > 0.4;
      const mat = new THREE.MeshBasicMaterial({
        color: hot ? '#ffe38c' : '#ff7b1c',
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(this.sparkGeo, mat);
      mesh.position.set(
        wx + Math.cos(ang) * r,
        wy + Math.sin(ang) * r,
        (Math.random() - 0.5) * 0.35 + 0.12,
      );
      this.scene.add(mesh);
      this.seamSparks.push({
        mesh,
        vel: new THREE.Vector3(
          Math.cos(ang) * (0.5 + Math.random() * 1.4),
          Math.sin(ang) * (0.4 + Math.random() * 1.2) + 0.75,
          0.35 + Math.random() * 1.0,
        ),
        life: 0,
        maxLife: 0.65 + Math.random() * 0.65,
      });
    }
  }

  private applyCameraFromOrbit(): void {
    const cosP = Math.cos(this.orbitPitch);
    const x = this.orbitTarget.x + Math.sin(this.orbitYaw) * cosP * this.orbitDist;
    const y = this.orbitTarget.y + Math.sin(this.orbitPitch) * this.orbitDist;
    const z = this.orbitTarget.z + Math.cos(this.orbitYaw) * cosP * this.orbitDist;
    this.camera.position.set(x, y, z);
    this.camera.lookAt(this.orbitTarget);
  }

  public update(dt: number, elapsed: number): void {
    // Smooth orbit damping (or gentle breathing sway while seen through Day 1's portal window!)
    if (!this.previewShowcaseMode) {
      const k = Math.min(1, dt * 8.5);
      this.orbitYaw += (this.targetYaw - this.orbitYaw) * k;
      this.orbitPitch += (this.targetPitch - this.orbitPitch) * k;
      this.orbitDist += (this.targetDist - this.orbitDist) * k;
      this.applyCameraFromOrbit();
    }

    // Damped spring recoil on the puzzle stand when a piece snaps in
    this.standRecoilVel += (-this.standRecoil * 180 - this.standRecoilVel * 14) * dt;
    this.standRecoil += this.standRecoilVel * dt;
    this.puzzleRoot.position.z = this.standRecoil * 0.08;

    // Flickering warm brazier torchlights & stylized flames
    const f1 = 0.88 + 0.12 * Math.sin(elapsed * 8.3) * Math.cos(elapsed * 5.1);
    const f2 = 0.88 + 0.12 * Math.sin(elapsed * 7.1 + 2.1) * Math.cos(elapsed * 6.4);
    const celebrationBoost = this.completed ? 1.42 : 1.0;
    this.leftBrazierLight.intensity = 9.8 * f1 * celebrationBoost;
    this.rightBrazierLight.intensity = 9.8 * f2 * celebrationBoost;
    this.heroGlowLight.intensity =
      (this.completed ? 4.4 + Math.sin(elapsed * 3.1) * 0.7 : 2.15 + (this.placedCount / 22) * 1.1) *
      (0.94 + 0.06 * Math.sin(elapsed * 5.5));

    for (const fl of this.brazierFlames) {
      const phase = fl.userData.phase as number;
      const baseY = fl.userData.baseY as number;
      const sy = (0.9 + 0.22 * Math.sin(elapsed * 9.5 + phase)) * (this.completed ? 1.25 : 1);
      const sx = 0.94 + 0.1 * Math.cos(elapsed * 7.8 + phase);
      fl.scale.set(sx, sy, sx);
      fl.position.y = baseY + (sy - 1) * 0.26;
      fl.rotation.z = Math.sin(elapsed * 6.4 + phase) * 0.08;
    }

    // Hint timer countdown
    if (this.hintTimer > 0) {
      this.hintTimer = Math.max(0, this.hintTimer - dt);
      if (this.hintTimer === 0) {
        if (this.hintedPieceId) {
          const hp = this.pieceMap.get(this.hintedPieceId);
          if (hp) (hp.hintLine.material as THREE.LineBasicMaterial).opacity = 0;
        }
        this.hintedPieceId = null;
      }
    }

    // Animate all 22 interlocking 3D puzzle pieces
    const uprightQuat = new THREE.Quaternion();
    const tmpQuat = new THREE.Quaternion();
    const tmpEuler = new THREE.Euler();

    for (const p of this.pieces) {
      if (p.placed) {
        // Elastic Z slide-in recoil when freshly snapped
        if (p.snapAnim > 0) {
          p.snapAnim = Math.max(0, p.snapAnim - dt * 4.5);
        }
        const zPop = Math.sin(p.snapAnim * Math.PI) * 0.16;
        p.group.position.lerp(
          new THREE.Vector3(p.targetPosition.x, p.targetPosition.y, zPop),
          Math.min(1, dt * 18),
        );
        p.group.quaternion.slerp(uprightQuat, Math.min(1, dt * 18));
        continue;
      }

      if (p === this.draggingPiece) {
        // Magnetic slight pull toward target socket when very close and aligned
        let tx = this.dragTargetPos.x;
        let ty = this.dragTargetPos.y;
        let tz = this.dragTargetPos.z;
        if (this.nearSnapPiece === p) {
          tx = THREE.MathUtils.lerp(tx, p.targetPosition.x, 0.32);
          ty = THREE.MathUtils.lerp(ty, p.targetPosition.y, 0.32);
          tz = 0.14;
        }

        const prevX = p.group.position.x;
        const prevY = p.group.position.y;
        const follow = Math.min(1, dt * 22);
        p.group.position.x += (tx - p.group.position.x) * follow;
        p.group.position.y += (ty - p.group.position.y) * follow;
        p.group.position.z += (tz - p.group.position.z) * follow;

        const vx = (p.group.position.x - prevX) / Math.max(0.001, dt);
        const vy = (p.group.position.y - prevY) / Math.max(0.001, dt);
        this.dragVelocity.x += (vx - this.dragVelocity.x) * Math.min(1, dt * 12);
        this.dragVelocity.y += (vy - this.dragVelocity.y) * Math.min(1, dt * 12);

        // Tactile physical tilt matching drag velocity
        const tiltY = THREE.MathUtils.clamp(this.dragVelocity.x * 0.022, -0.26, 0.26);
        const tiltX = THREE.MathUtils.clamp(-this.dragVelocity.y * 0.022, -0.22, 0.22);
        const rollZ = p.rotationStep * (Math.PI / 2);
        tmpEuler.set(tiltX, tiltY, rollZ, 'YXZ');
        tmpQuat.setFromEuler(tmpEuler);
        p.group.quaternion.slerp(tmpQuat, Math.min(1, dt * 15));

        const hintMat = p.hintLine.material as THREE.LineBasicMaterial;
        hintMat.opacity = this.nearSnapPiece === p ? 0.78 + 0.2 * Math.sin(elapsed * 12) : 0;
        continue;
      }

      // Unplaced resting piece on the curved display rack
      const isHovered = p === this.hoveredPiece;
      const isHinted = p.id === this.hintedPieceId;
      const targetHover = isHovered ? 1 : isHinted ? 0.5 + 0.5 * Math.sin(elapsed * 6.5) : 0;
      p.hoverAmount += (targetHover - p.hoverAmount) * Math.min(1, dt * 12);

      const rx = p.restPosition.x;
      const ry = p.restPosition.y + p.hoverAmount * 0.14;
      const rz = p.restPosition.z + p.hoverAmount * 0.24;
      p.group.position.x += (rx - p.group.position.x) * Math.min(1, dt * 9);
      p.group.position.y += (ry - p.group.position.y) * Math.min(1, dt * 9);
      p.group.position.z += (rz - p.group.position.z) * Math.min(1, dt * 9);
      p.group.quaternion.slerp(p.restQuaternion, Math.min(1, dt * 9));

      const hintMat = p.hintLine.material as THREE.LineBasicMaterial;
      if (isHinted) {
        hintMat.opacity = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(elapsed * 6.5));
        p.mesh.material = [this.getHighlightMat(p.id), this.sideMat, this.backMat];
        this.getHighlightMat(p.id).emissiveIntensity =
          0.16 + 0.28 * (0.5 + 0.5 * Math.sin(elapsed * 6.5));
      } else {
        hintMat.opacity = 0;
        if (isHovered) {
          this.getHighlightMat(p.id).emissiveIntensity = 0.24;
        } else if (p.mesh.material !== this.frontMat && Array.isArray(p.mesh.material) && p.mesh.material[0] !== this.frontMat) {
          p.mesh.material = [this.frontMat, this.sideMat, this.backMat];
        }
      }
    }

    // Celebrate completion: illuminate the curved bottom secret message in warm pulsing molten gold!
    if (this.completed) {
      this.completionTime += dt;
      const ramp = THREE.MathUtils.smoothstep(this.completionTime, 0, 1.3);
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 2.8);
      this.frontMat.emissiveIntensity = 0.22 + ramp * (1.05 + pulse * 0.42);
    } else {
      // Gently warm the inlaid bottom message glow as more bottom message pieces get locked in!
      const msgPlaced = this.pieces.filter((p) => p.hasMessage && p.placed).length;
      const targetEm = 0.18 + msgPlaced * 0.085;
      this.frontMat.emissiveIntensity += (targetEm - this.frontMat.emissiveIntensity) * Math.min(1, dt * 4);
    }

    // Update rising ambient ember particles
    const ep = this.ambientEmbers.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < ep.count; i++) {
      const spd = this.ambientEmberSeeds[i * 3] * (this.completed ? 1.5 : 1);
      const phase = this.ambientEmberSeeds[i * 3 + 1];
      const sway = this.ambientEmberSeeds[i * 3 + 2];
      let y = ep.getY(i) + spd * dt;
      const x = ep.getX(i) + Math.sin(elapsed * 1.4 + phase) * sway * dt;
      if (y > 7.4) {
        y = 0.1 + Math.random() * 0.6;
      }
      ep.setXY(i, x, y);
    }
    ep.needsUpdate = true;

    // Update seam snap spark bursts
    for (let i = this.seamSparks.length - 1; i >= 0; i--) {
      const s = this.seamSparks[i];
      s.life += dt;
      if (s.life >= s.maxLife) {
        this.scene.remove(s.mesh);
        (s.mesh.material as THREE.Material).dispose();
        this.seamSparks.splice(i, 1);
        continue;
      }
      const prog = s.life / s.maxLife;
      s.vel.multiplyScalar(Math.pow(0.24, dt));
      s.vel.y += 0.6 * dt;
      s.mesh.position.addScaledVector(s.vel, dt);
      s.mesh.scale.setScalar(Math.max(0.02, 1 - prog * 0.9));
      (s.mesh.material as THREE.MeshBasicMaterial).opacity = 1 - prog * prog;
    }
  }
}
