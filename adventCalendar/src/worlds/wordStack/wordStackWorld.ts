import * as THREE from 'three';
import { PortalWorld, PortalWorldCallbacks } from '../types';
import { SoundEngine } from '../../audio/soundEngine';
import {
  StackTextureSet,
  WORD_THEMES,
  WordThemeId,
  createLetterBlockFaceTextures,
  createStackTextures,
  paintLetterBlockFaceCanvases,
} from './stackTextures';
import {
  BLOCK_DEPTH,
  BLOCK_HEIGHT,
  PEDESTAL_TOP_W,
  PEDESTAL_TOP_Y,
  PEDESTAL_XS,
  StackStageHandle,
  buildStackStage,
} from './stackStage';

export type StackPhase =
  | 'descrambling'
  | 'scramble-wrong'
  | 'scramble-right'
  | 'lifting'
  | 'swinging'
  | 'dropping'
  | 'settling'
  | 'toppling'
  | 'word-celebrate'
  | 'victory';

export interface WordSpec {
  readonly word: string;
  readonly letters: readonly string[];
  readonly themeId: WordThemeId;
  readonly pedestalIndex: number;
  readonly trayOrder: readonly number[];
}

export interface TrayBlockItem {
  readonly id: number;
  readonly letter: string;
  /** 1-based position in the player's current descramble sequence, or null if not picked yet */
  readonly orderNum: number | null;
  readonly placed: boolean;
  readonly widthLabel: 'narrow' | 'medium' | 'wide';
}

export interface DropQueueItem {
  readonly id: number;
  readonly letter: string;
  readonly status: 'placed' | 'active' | 'queued';
}

export interface StackHudSnapshot {
  phase: StackPhase;
  wordIndex: number;
  totalWords: number;
  wordLength: number;
  /** Revealed only after the player unscrambles the word! */
  revealedWord: string | null;
  completedWords: string[];
  selectedSlots: { blockId: number; letter: string }[];
  trayItems: TrayBlockItem[];
  dropQueueItems: DropQueueItem[];
  activeLetter: string | null;
  stabilityRatio: number; // 0 = rock solid, 1 = on the verge of toppling
  leanDir: -1 | 0 | 1;
}

export interface WordStackCallbacks extends PortalWorldCallbacks {
  onStateChange?: (snap: StackHudSnapshot) => void;
  onWordCompleted?: (word: string, wordIndex: number, isFinal: boolean) => void;
  onTowerToppled?: (word: string, reason: string) => void;
  onAllWordsCompleted?: () => void;
}

interface LetterBlockEntity {
  readonly id: number;
  readonly letter: string;
  readonly charIndex: number;
  readonly themeId: WordThemeId;
  readonly seed: number;
  readonly width: number;
  readonly mass: number;
  readonly mesh: THREE.Mesh;
  readonly faceMat: THREE.MeshStandardMaterial;
  readonly albedoTex: THREE.CanvasTexture;
  readonly bumpTex: THREE.CanvasTexture;
  readonly albedoCanvas: HTMLCanvasElement;
  readonly bumpCanvas: HTMLCanvasElement;
  readonly trayPos: THREE.Vector3;
  used: boolean;
  // Active stacking / physics kinematics
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  angVelX: number;
  angVelY: number;
  angVelZ: number;
  bounces: number;
  settleSquash: number;
}

interface StageParticle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
  life: number;
  maxLife: number;
  gravity: number;
}

const WORDS: readonly WordSpec[] = [
  {
    word: 'Silo',
    letters: ['S', 'i', 'l', 'o'],
    themeId: 'silo',
    pedestalIndex: 0,
    trayOrder: [2, 0, 3, 1], // l, S, o, i
  },
  {
    word: 'Traitors',
    letters: ['T', 'r', 'a', 'i', 't', 'o', 'r', 's'],
    themeId: 'traitors',
    pedestalIndex: 1,
    trayOrder: [5, 1, 7, 0, 3, 6, 2, 4], // o, r, s, T, i, r, a, t
  },
  {
    word: 'TedLasso',
    letters: ['T', 'e', 'd', 'L', 'a', 's', 's', 'o'],
    themeId: 'tedlasso',
    pedestalIndex: 2,
    trayOrder: [4, 7, 1, 3, 6, 0, 5, 2], // a, o, e, L, s, T, s, d
  },
];

const G_DROP = -17.5;
const G_FALL = -15.5;
const BEVEL_MARGIN = 0.048;
const DEFAULT_FOV = 44;

function getBlockWidthForLetter(letter: string): number {
  switch (letter) {
    case 'i':
    case 'l':
      return 0.86;
    case 't':
    case 'r':
      return 0.96;
    case 's':
    case 'e':
    case 'a':
    case 'o':
      return 1.02;
    case 'd':
    case 'L':
      return 1.06;
    case 'S':
    case 'T':
    default:
      return 1.1;
  }
}

function getWidthLabel(width: number): 'narrow' | 'medium' | 'wide' {
  if (width <= 0.88) return 'narrow';
  if (width <= 1.02) return 'medium';
  return 'wide';
}

/**
 * Create a tactile beveled wooden block mesh with high-resolution carved Survivant letter faces
 * on front (+Z) and back (-Z) and warm oak wood grain on sides, top, and bottom.
 */
function createBlockMesh(
  letter: string,
  width: number,
  themeId: WordThemeId,
  textures: StackTextureSet,
  seed: number,
): {
  mesh: THREE.Mesh;
  faceMat: THREE.MeshStandardMaterial;
  albedoTex: THREE.CanvasTexture;
  bumpTex: THREE.CanvasTexture;
  albedoCanvas: HTMLCanvasElement;
  bumpCanvas: HTMLCanvasElement;
} {
  const theme = WORD_THEMES[themeId];
  const { albedo, bump, albedoCanvas, bumpCanvas } = createLetterBlockFaceTextures(
    letter,
    theme,
    seed,
  );

  const sideMat = new THREE.MeshStandardMaterial({
    map: textures.blockSideAlbedo,
    bumpMap: textures.blockSideBump,
    bumpScale: 0.015,
    color: new THREE.Color(
      theme.woodTint[0] / 255,
      theme.woodTint[1] / 255,
      theme.woodTint[2] / 255,
    ),
    roughness: 0.62,
    metalness: 0.04,
  });

  const faceMat = new THREE.MeshStandardMaterial({
    map: albedo,
    bumpMap: bump,
    bumpScale: 0.018,
    roughness: 0.48,
    metalness: 0.1,
    emissive: new THREE.Color(theme.glowHex),
    emissiveIntensity: 0.0,
  });

  // BoxGeometry material order: +X, -X, +Y, -Y, +Z (front), -Z (back)
  const geo = new THREE.BoxGeometry(width, BLOCK_HEIGHT, BLOCK_DEPTH);
  const mesh = new THREE.Mesh(geo, [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  // Subtle brass corner trim rails on top & bottom front edges for realistic craft detail
  const trimMat = new THREE.MeshStandardMaterial({
    color: theme.trimGold,
    roughness: 0.34,
    metalness: 0.82,
  });
  const topLip = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.008, 0.018, BLOCK_DEPTH + 0.008),
    trimMat,
  );
  topLip.position.y = BLOCK_HEIGHT * 0.5 - 0.014;
  const botLip = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.008, 0.018, BLOCK_DEPTH + 0.008),
    trimMat,
  );
  botLip.position.y = -BLOCK_HEIGHT * 0.5 + 0.014;
  mesh.add(topLip, botLip);

  return { mesh, faceMat, albedoTex: albedo, bumpTex: bump, albedoCanvas, bumpCanvas };
}

/**
 * Day 3 Portal World: 3D Survivor Word Scramble & Block Stacking Stage ("Silo", "Traitors", "TedLasso")
 * Stage 1: Click all scrambled Survivant-letter blocks in the exact spelling order all at once.
 * Stage 2: Once unscrambled, blocks lift automatically in REVERSE order (last letter picked drops first
 * at the base, first letter picked drops last at the top) so the finished 3D tower reads top-to-bottom!
 */
export class WordStackWorld implements PortalWorld {
  public readonly day = 3;
  public readonly title = 'Word Tower Stage';
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;

  private readonly sound: SoundEngine;
  private readonly callbacks: WordStackCallbacks;
  private readonly textures: StackTextureSet;
  private readonly stage: StackStageHandle;

  // World progression state
  private activeWordIndex = 0;
  private phase: StackPhase = 'descrambling';
  private completedWords: string[] = [];
  private readonly completedTowerGroups: THREE.Group[] = [];
  private readonly allFaceEntries: LetterBlockEntity[] = [];

  // Descramble & reverse-drop queue state
  /** Ordered block IDs selected during descrambling (e.g. [S, i, l, o]) */
  private selectedOrder: number[] = [];
  /** Confirmed unscrambled block IDs for the active word (preserved on physics topple!) */
  private confirmedOrder: number[] | null = null;
  /** Remaining block IDs to drop in REVERSE order (e.g. [o, l, i, S] -> reads S-i-l-o top-to-bottom!) */
  private dropQueue: number[] = [];
  /** Full reverse-order block IDs for displaying progress in the HUD */
  private fullReverseOrder: number[] = [];
  private scrambleFeedbackTimer = 0;

  // Active word blocks & stack
  private trayBlocks: LetterBlockEntity[] = [];
  private stackedBlocks: LetterBlockEntity[] = [];
  private fallingBlocks: LetterBlockEntity[] = [];
  private activeBlock: LetterBlockEntity | null = null;
  private hoveredBlock: LetterBlockEntity | null = null;

  // Crane & animation timers
  private liftProgress = 0;
  private readonly liftStartPos = new THREE.Vector3();
  private swingPhase = 0;
  private swingCenterX = PEDESTAL_XS[0];
  private swingTargetY = 2.6;
  private claspOpen = 0;
  private settleTimer = 0;
  private toppleTimer = 0;
  private celebrateTimer = 0;
  private victoryRevealTimer = -1;

  // Structural stability & sway visuals
  private stabilityRatio = 0;
  private leanDir: -1 | 0 | 1 = 0;
  private worstJointIndex = 0;
  private swayPhase = 0;
  private swayAmplitude = 0;
  private preToppleLean = 0;
  private preTopplePending = false;
  private preToppleJoint = 0;
  private preToppleDir: -1 | 1 = 1;
  private preToppleReason = '';

  // Camera framing & gentle user orbit
  private readonly camPosGoal = new THREE.Vector3();
  private readonly camTargetCur = new THREE.Vector3(PEDESTAL_XS[0], 1.7, 0);
  private readonly camTargetGoal = new THREE.Vector3(PEDESTAL_XS[0], 1.7, 0);
  private userOrbitYaw = 0;
  private userOrbitPitch = 0;
  private userZoomOffset = 0;
  private draggingCam = false;
  private pointerDownX = 0;
  private pointerDownY = 0;
  private pointerMovedDist = 0;
  private interactive = false;

  // Raycasting for direct 3D block clicking on the foreground oak rack
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();

  // Confetti & wood-dust impact particles
  private readonly particles: StageParticle[] = [];
  private readonly dustGeo = new THREE.SphereGeometry(0.032, 6, 6);
  private readonly confettiGeo = new THREE.PlaneGeometry(0.1, 0.15);

  constructor(
    aspect: number,
    renderer: THREE.WebGLRenderer,
    sound: SoundEngine,
    callbacks: WordStackCallbacks,
  ) {
    this.sound = sound;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(DEFAULT_FOV, aspect, 0.08, 120);

    this.textures = createStackTextures();
    this.stage = buildStackStage(this.scene, renderer, this.textures);

    this.setupWord(0, false);
    this.computeCameraGoals();
    this.camera.position.copy(this.camPosGoal);
    this.camTargetCur.copy(this.camTargetGoal);
    this.camera.lookAt(this.camTargetCur);

    // Ensure every carved 3D letter block repaints with the authentic Survivant font as soon as it finishes loading!
    if (typeof document !== 'undefined' && 'fonts' in document) {
      void document.fonts.load('260px "Survivant"').then(() => {
        this.refreshAllBlockFaceTextures();
      });
    }
  }

  private refreshAllBlockFaceTextures(): void {
    for (const b of this.allFaceEntries) {
      paintLetterBlockFaceCanvases(
        b.albedoCanvas,
        b.bumpCanvas,
        b.letter,
        WORD_THEMES[b.themeId],
        b.seed,
      );
      b.albedoTex.needsUpdate = true;
      b.bumpTex.needsUpdate = true;
    }
  }

  public getDefaultFov(): number {
    return DEFAULT_FOV;
  }

  public getToneMappingExposure(): number {
    return 1.06;
  }

  public getPortalAnchorPose(): { position: THREE.Vector3; target: THREE.Vector3 } {
    this.computeCameraGoals();
    return {
      position: this.camPosGoal.clone(),
      target: this.camTargetGoal.clone(),
    };
  }

  public getSnapshot(): StackHudSnapshot {
    const spec = WORDS[Math.min(this.activeWordIndex, WORDS.length - 1)];
    const isRevealed = this.confirmedOrder !== null || this.phase === 'victory';

    const selectedSlots = this.selectedOrder
      .map((id) => {
        const b = this.trayBlocks.find((item) => item.id === id);
        return b ? { blockId: b.id, letter: b.letter } : null;
      })
      .filter((x): x is { blockId: number; letter: string } => x !== null);

    const dropQueueItems: DropQueueItem[] = this.fullReverseOrder.map((id) => {
      const b = this.trayBlocks.find((item) => item.id === id);
      const letter = b ? b.letter : '';
      const isPlaced = this.stackedBlocks.some((s) => s.id === id);
      const isActive = this.activeBlock?.id === id;
      return {
        id,
        letter,
        status: isPlaced ? 'placed' : isActive ? 'active' : 'queued',
      };
    });

    return {
      phase: this.phase,
      wordIndex: this.activeWordIndex,
      totalWords: WORDS.length,
      wordLength: spec.letters.length,
      revealedWord: isRevealed ? spec.word : null,
      completedWords: [...this.completedWords],
      selectedSlots,
      trayItems: this.trayBlocks.map((b) => {
        const orderIdx = this.selectedOrder.indexOf(b.id);
        return {
          id: b.id,
          letter: b.letter,
          orderNum: orderIdx >= 0 ? orderIdx + 1 : null,
          placed: b.used,
          widthLabel: getWidthLabel(b.width),
        };
      }),
      dropQueueItems,
      activeLetter: this.activeBlock ? this.activeBlock.letter : null,
      stabilityRatio: this.stabilityRatio,
      leanDir: this.leanDir,
    };
  }

  public onEnterWorld(): void {
    this.sound.unlock();
    this.resetCameraView();
    if (typeof document !== 'undefined' && 'fonts' in document) {
      void document.fonts.load('260px "Survivant"').then(() => {
        this.refreshAllBlockFaceTextures();
      });
    }
    this.emitHudState();
  }

  public onExitWorld(): void {
    this.draggingCam = false;
    this.hoveredBlock = null;
  }

  public setInteractive(active: boolean): void {
    this.interactive = active;
    if (!active) {
      this.draggingCam = false;
      this.hoveredBlock = null;
    }
  }

  public resize(width: number, height: number): void {
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  public resetCameraView(): void {
    this.userOrbitYaw = 0;
    this.userOrbitPitch = 0;
    this.userZoomOffset = 0;
    this.computeCameraGoals();
  }

  /** Manual Restart Word button: resets current word back to descrambling (keeps completed towers on the left!) */
  public restartCurrentWord(): void {
    if (this.phase === 'victory') {
      this.restartAllWords();
      return;
    }
    this.setupWord(this.activeWordIndex, false);
    this.emitHudState();
  }

  /** Physics topple restart: keeps the already-unscrambled order and resumes stacking from the bottom letter */
  private restartStackingAfterTopple(): void {
    const savedOrder = this.confirmedOrder ? [...this.confirmedOrder] : null;
    this.setupWord(this.activeWordIndex, savedOrder !== null, savedOrder ?? undefined);
    this.emitHudState();
  }

  /** Full fresh run from Word 1 ("Silo") */
  public restartAllWords(): void {
    for (const grp of this.completedTowerGroups) {
      this.disposeGroup(grp);
      this.scene.remove(grp);
    }
    this.completedTowerGroups.length = 0;
    this.allFaceEntries.length = 0;
    this.completedWords = [];
    this.activeWordIndex = 0;
    this.victoryRevealTimer = -1;
    this.clearParticles();
    this.setupWord(0, false);
    this.resetCameraView();
    this.emitHudState();
  }

  /** Toggle / select a letter block during the Descramble phase (clicking an already-selected block undoes it) */
  public pickBlockById(blockId: number): void {
    if (!this.interactive || this.phase !== 'descrambling') return;
    this.sound.unlock();

    const blk = this.trayBlocks.find((b) => b.id === blockId);
    if (!blk) return;

    const existingIdx = this.selectedOrder.indexOf(blockId);
    if (existingIdx >= 0) {
      // Clicking an already-picked block removes it from the sequence so players can easily adjust!
      this.selectedOrder.splice(existingIdx, 1);
      this.sound.playBlockPick();
      this.emitHudState();
      return;
    }

    this.selectedOrder.push(blockId);
    this.sound.playBlockPick();

    const spec = WORDS[this.activeWordIndex];
    if (this.selectedOrder.length >= spec.letters.length) {
      this.evaluateDescramble();
    } else {
      this.emitHudState();
    }
  }

  /** Undo the last picked letter during Descramble phase */
  public undoLastDescramble(): void {
    if (!this.interactive || this.phase !== 'descrambling') return;
    if (this.selectedOrder.length === 0) return;
    this.sound.unlock();
    this.selectedOrder.pop();
    this.sound.playBlockPick();
    this.emitHudState();
  }

  /** Clear all currently selected letters during Descramble phase */
  public clearDescramble(): void {
    if (!this.interactive || this.phase !== 'descrambling') return;
    if (this.selectedOrder.length === 0) return;
    this.sound.unlock();
    this.selectedOrder = [];
    this.sound.playBlockRejected();
    this.emitHudState();
  }

  private evaluateDescramble(): void {
    const spec = WORDS[this.activeWordIndex];
    const spelled = this.selectedOrder
      .map((id) => this.trayBlocks.find((b) => b.id === id)?.letter ?? '')
      .join('');

    if (spelled.toLowerCase() === spec.word.toLowerCase()) {
      // Correct descramble! Lock in the REVERSE placement queue so the last letter picked drops FIRST
      // at the base and the first letter picked lands LAST at the top (reading cleanly top-to-bottom!).
      this.confirmedOrder = [...this.selectedOrder];
      this.fullReverseOrder = [...this.selectedOrder].reverse();
      this.dropQueue = [...this.fullReverseOrder];
      this.phase = 'scramble-right';
      this.scrambleFeedbackTimer = 0.95;
      this.sound.playWordComplete(false);
      this.callbacks.onToast?.(`"${spec.word}" unscrambled! Stacking in reverse so it reads top-to-bottom!`);
      this.emitHudState();
    } else {
      // Wrong order — shake blocks and let player try unscrambling again!
      this.phase = 'scramble-wrong';
      this.scrambleFeedbackTimer = 0.72;
      for (const b of this.trayBlocks) {
        b.settleSquash = 1.0;
      }
      this.sound.playBlockRejected();
      this.callbacks.onToast?.(`"${spelled}" isn't it — try clicking the blocks in order again!`);
      this.emitHudState();
    }
  }

  /** Automatically lift the next block from the reverse-order drop queue onto the crane */
  private launchNextQueuedBlock(): void {
    const nextId = this.dropQueue.shift();
    if (nextId === undefined) return;
    const blk = this.trayBlocks.find((b) => b.id === nextId);
    if (!blk) return;

    const spec = WORDS[this.activeWordIndex];
    blk.used = true;
    this.activeBlock = blk;
    this.hoveredBlock = null;
    this.callbacks.onCursorChange('pointer');

    this.liftStartPos.copy(blk.mesh.position);
    this.liftProgress = 0;
    this.swingCenterX = PEDESTAL_XS[spec.pedestalIndex];
    this.swingTargetY = this.getStackTopY() + 1.48;
    // Start each swing cleanly off-center with alternating fresh phase
    this.swingPhase =
      (Math.random() > 0.5 ? 0.55 : -0.55) + Math.PI * 0.5 * (Math.random() > 0.5 ? 1 : -1);
    this.claspOpen = 0;
    this.phase = 'lifting';

    this.sound.playBlockPick();
    this.emitHudState();
  }

  /** Drop the currently swinging block from the overhead crane */
  public dropActiveBlock(): void {
    if (!this.interactive || this.phase !== 'swinging' || !this.activeBlock) return;
    this.sound.unlock();
    this.phase = 'dropping';
    this.activeBlock.vx = 0;
    this.activeBlock.vy = -0.35;
    this.activeBlock.vz = 0;
    this.claspOpen = 0.35;
    this.sound.playCraneRelease();
    this.emitHudState();
  }

  private setupWord(wordIndex: number, keepUnscrambled: boolean, preservedOrder?: number[]): void {
    this.clearActiveWordMeshes();
    this.activeWordIndex = wordIndex;
    this.activeBlock = null;
    this.hoveredBlock = null;
    this.stabilityRatio = 0;
    this.leanDir = 0;
    this.worstJointIndex = 0;
    this.swayAmplitude = 0;
    this.preTopplePending = false;
    this.preToppleLean = 0;
    this.claspOpen = 0;

    if (keepUnscrambled && preservedOrder) {
      this.selectedOrder = [...preservedOrder];
      this.confirmedOrder = [...preservedOrder];
      this.fullReverseOrder = [...preservedOrder].reverse();
      this.dropQueue = [...this.fullReverseOrder];
    } else {
      this.selectedOrder = [];
      this.confirmedOrder = null;
      this.fullReverseOrder = [];
      this.dropQueue = [];
    }

    const spec = WORDS[wordIndex];
    const pedestalX = PEDESTAL_XS[spec.pedestalIndex];

    // Position the foreground oak staging rack neatly in front of the active pedestal
    this.stage.stagingRack.position.set(pedestalX, 0, 2.05);
    this.stage.stagingRack.visible = true;

    const count = spec.letters.length;
    const rackSpacing = count <= 4 ? 1.24 : 0.68;
    const blockPreviewScale = count <= 4 ? 0.72 : 0.52;

    for (let slot = 0; slot < count; slot++) {
      const charIdx = spec.trayOrder[slot];
      const letter = spec.letters[charIdx];
      const width = getBlockWidthForLetter(letter);
      const seed = wordIndex * 100 + slot * 17 + 7;
      const { mesh, faceMat, albedoTex, bumpTex, albedoCanvas, bumpCanvas } = createBlockMesh(
        letter,
        width,
        spec.themeId,
        this.textures,
        seed,
      );

      const rx = pedestalX + (slot - (count - 1) * 0.5) * rackSpacing;
      const ry = 0.2 + BLOCK_HEIGHT * blockPreviewScale * 0.5;
      const rz = 2.05;
      mesh.position.set(rx, ry, rz);
      mesh.scale.setScalar(blockPreviewScale);
      mesh.rotation.set(-0.24, 0, 0);
      mesh.userData.blockId = slot;
      this.scene.add(mesh);

      const entity: LetterBlockEntity = {
        id: slot,
        letter,
        charIndex: charIdx,
        themeId: spec.themeId,
        seed,
        width,
        mass: width * 1.15,
        mesh,
        faceMat,
        albedoTex,
        bumpTex,
        albedoCanvas,
        bumpCanvas,
        trayPos: new THREE.Vector3(rx, ry, rz),
        used: false,
        x: rx,
        y: ry,
        z: rz,
        vx: 0,
        vy: 0,
        vz: 0,
        rotX: 0,
        rotY: 0,
        rotZ: 0,
        angVelX: 0,
        angVelY: 0,
        angVelZ: 0,
        bounces: 0,
        settleSquash: 0,
      };
      this.trayBlocks.push(entity);
      this.allFaceEntries.push(entity);
    }

    this.stage.updateCrane(false, pedestalX, 3.0, 0, 0);

    if (keepUnscrambled && this.dropQueue.length > 0) {
      this.launchNextQueuedBlock();
    } else {
      this.phase = 'descrambling';
    }
  }

  private clearActiveWordMeshes(): void {
    for (const b of this.trayBlocks) {
      this.scene.remove(b.mesh);
      this.disposeMesh(b.mesh);
      const idx = this.allFaceEntries.indexOf(b);
      if (idx >= 0) this.allFaceEntries.splice(idx, 1);
    }
    this.trayBlocks = [];
    this.stackedBlocks = [];
    this.fallingBlocks = [];
    this.activeBlock = null;
  }

  private getStackTopY(): number {
    if (this.stackedBlocks.length === 0) return PEDESTAL_TOP_Y;
    const top = this.stackedBlocks[this.stackedBlocks.length - 1];
    return top.y + BLOCK_HEIGHT * 0.5;
  }

  private computeCameraGoals(): void {
    if (this.phase === 'victory') {
      // Sweeping wide celebration panorama framing ALL THREE completed towers together!
      this.camTargetGoal.set(0, 2.45, 0);
      const baseDist = 13.4 + this.userZoomOffset;
      const yaw = this.userOrbitYaw;
      const pitch = THREE.MathUtils.clamp(0.14 + this.userOrbitPitch, -0.05, 0.52);
      this.camPosGoal.set(
        this.camTargetGoal.x + Math.sin(yaw) * Math.cos(pitch) * baseDist,
        this.camTargetGoal.y + Math.sin(pitch) * baseDist,
        this.camTargetGoal.z + Math.cos(yaw) * Math.cos(pitch) * baseDist,
      );
      return;
    }

    const spec = WORDS[Math.min(this.activeWordIndex, WORDS.length - 1)];
    const pedX = PEDESTAL_XS[spec.pedestalIndex];
    const towerHeight = this.stackedBlocks.length * BLOCK_HEIGHT;

    const leftShowcaseShift = this.activeWordIndex > 0 ? -0.45 : 0;
    const targetY = 1.35 + towerHeight * 0.56;
    const dist = 6.2 + towerHeight * 0.72 + this.userZoomOffset;

    this.camTargetGoal.set(pedX + leftShowcaseShift, targetY, 0.25);

    const yaw = this.userOrbitYaw;
    const pitch = THREE.MathUtils.clamp(0.17 + this.userOrbitPitch, -0.04, 0.48);
    this.camPosGoal.set(
      this.camTargetGoal.x + Math.sin(yaw) * Math.cos(pitch) * dist,
      this.camTargetGoal.y + Math.sin(pitch) * dist,
      this.camTargetGoal.z + Math.cos(yaw) * Math.cos(pitch) * dist,
    );
  }

  private updatePointerNdc(e: PointerEvent, dom: HTMLCanvasElement): void {
    const rect = dom.getBoundingClientRect();
    this.pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private raycastTrayBlock(): LetterBlockEntity | null {
    if (this.phase !== 'descrambling') return null;
    const rackMeshes = this.trayBlocks.filter((b) => !b.used).map((b) => b.mesh);
    if (rackMeshes.length === 0) return null;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(rackMeshes, false);
    if (hits.length === 0) return null;
    const hitId = hits[0].object.userData.blockId as number | undefined;
    if (hitId === undefined) return null;
    return this.trayBlocks.find((b) => b.id === hitId && !b.used) ?? null;
  }

  public onPointerDown(e: PointerEvent, dom: HTMLCanvasElement): void {
    if (!this.interactive || e.button !== 0) return;
    this.sound.unlock();
    this.pointerDownX = e.clientX;
    this.pointerDownY = e.clientY;
    this.pointerMovedDist = 0;
    this.draggingCam = true;
    dom.setPointerCapture(e.pointerId);
  }

  public onPointerMove(e: PointerEvent, dom: HTMLCanvasElement): void {
    if (!this.interactive) return;
    this.updatePointerNdc(e, dom);

    if (this.draggingCam) {
      const dx = e.clientX - this.pointerDownX;
      const dy = e.clientY - this.pointerDownY;
      this.pointerMovedDist += Math.hypot(dx, dy);
      this.pointerDownX = e.clientX;
      this.pointerDownY = e.clientY;

      if (this.pointerMovedDist > 6) {
        this.userOrbitYaw = THREE.MathUtils.clamp(this.userOrbitYaw - dx * 0.0042, -0.58, 0.58);
        this.userOrbitPitch = THREE.MathUtils.clamp(this.userOrbitPitch + dy * 0.0036, -0.14, 0.34);
        this.callbacks.onCursorChange('grabbing');
      }
      return;
    }

    if (this.phase === 'descrambling') {
      const hit = this.raycastTrayBlock();
      this.hoveredBlock = hit;
      this.callbacks.onCursorChange(hit ? 'pointer' : 'default');
    } else if (this.phase === 'swinging') {
      this.callbacks.onCursorChange('pointer');
    } else {
      this.callbacks.onCursorChange('default');
    }
  }

  public onPointerUp(e: PointerEvent, dom: HTMLCanvasElement): void {
    if (!this.draggingCam) return;
    this.draggingCam = false;
    if (dom.hasPointerCapture(e.pointerId)) {
      dom.releasePointerCapture(e.pointerId);
    }

    // Crisp click (< 7px movement): either select a 3D rack block during descramble OR drop swinging block!
    if (this.pointerMovedDist < 7 && this.interactive) {
      this.updatePointerNdc(e, dom);
      if (this.phase === 'swinging') {
        this.dropActiveBlock();
      } else if (this.phase === 'descrambling') {
        const hit = this.raycastTrayBlock();
        if (hit) {
          this.pickBlockById(hit.id);
        }
      }
    }
    this.callbacks.onCursorChange(this.phase === 'swinging' ? 'pointer' : 'default');
  }

  public onWheel(e: WheelEvent): void {
    if (!this.interactive) return;
    this.userZoomOffset = THREE.MathUtils.clamp(this.userZoomOffset + e.deltaY * 0.003, -2.2, 4.2);
  }

  public onKeyDown(e: KeyboardEvent): void {
    if (!this.interactive) return;
    this.sound.unlock();

    if (e.code === 'Space') {
      e.preventDefault();
      if (e.repeat) return;
      if (this.phase === 'swinging') {
        this.dropActiveBlock();
      } else if (this.phase === 'toppling' && this.toppleTimer > 0.65) {
        this.restartStackingAfterTopple();
      }
      return;
    }

    if (e.code === 'Backspace' && this.phase === 'descrambling' && !e.repeat) {
      e.preventDefault();
      this.undoLastDescramble();
      return;
    }

    if (e.code === 'KeyR' && !e.repeat && this.phase !== 'descrambling') {
      this.resetCameraView();
      this.callbacks.onToast?.('Camera view reset');
      return;
    }

    // Allow typing letters directly on the keyboard to assemble the word during descrambling!
    if (this.phase === 'descrambling' && !e.repeat && e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
      const typedLower = e.key.toLowerCase();
      // Prefer exact case match first among unselected blocks, else case-insensitive
      const unselected = this.trayBlocks.filter((b) => !this.selectedOrder.includes(b.id));
      const match =
        unselected.find((b) => b.letter === e.key) ??
        unselected.find((b) => b.letter.toLowerCase() === typedLower);
      if (match) {
        this.pickBlockById(match.id);
      }
    }
  }

  public onWindowBlur(): void {
    this.draggingCam = false;
  }

  public update(dt: number, elapsed: number): void {
    const step = Math.min(dt, 0.04);

    // Smooth camera glide
    this.computeCameraGoals();
    const camLerp = Math.min(1, step * 4.5);
    this.camera.position.lerp(this.camPosGoal, camLerp);
    this.camTargetCur.lerp(this.camTargetGoal, camLerp);
    this.camera.lookAt(this.camTargetCur);

    // Animate foreground staging tray blocks (lift & glow selected blocks during descrambling!)
    const count = this.trayBlocks.length;
    const baseScale = count <= 4 ? 0.72 : 0.52;
    for (const blk of this.trayBlocks) {
      if (blk.used) continue;
      const isSelected =
        (this.phase === 'descrambling' || this.phase === 'scramble-right' || this.phase === 'scramble-wrong') &&
        this.selectedOrder.includes(blk.id);
      const isHovered = this.hoveredBlock === blk && this.phase === 'descrambling';

      const targetY =
        blk.trayPos.y +
        (this.phase === 'scramble-right' ? 0.2 : isSelected ? 0.14 : isHovered ? 0.09 : 0);
      blk.mesh.position.y += (targetY - blk.mesh.position.y) * Math.min(1, step * 14);

      const targetScale = baseScale * (isSelected || isHovered ? 1.1 : 1.0);
      blk.mesh.scale.setScalar(
        blk.mesh.scale.x + (targetScale - blk.mesh.scale.x) * Math.min(1, step * 14),
      );

      const targetEmissive =
        this.phase === 'scramble-right'
          ? 0.65
          : this.phase === 'scramble-wrong'
            ? 0.08
            : isSelected
              ? 0.42
              : isHovered
                ? 0.25
                : 0.0;
      blk.faceMat.emissiveIntensity +=
        (targetEmissive - blk.faceMat.emissiveIntensity) * Math.min(1, step * 12);

      if (blk.settleSquash > 0) {
        blk.settleSquash = Math.max(0, blk.settleSquash - step * 3.8);
        blk.mesh.position.x =
          blk.trayPos.x + Math.sin(blk.settleSquash * Math.PI * 5) * 0.07 * blk.settleSquash;
      } else {
        blk.mesh.position.x = blk.trayPos.x;
      }
    }

    // State machine tick
    if (this.phase === 'scramble-wrong') {
      this.scrambleFeedbackTimer -= step;
      if (this.scrambleFeedbackTimer <= 0) {
        this.selectedOrder = [];
        this.phase = 'descrambling';
        this.emitHudState();
      }
    } else if (this.phase === 'scramble-right') {
      this.scrambleFeedbackTimer -= step;
      if (this.scrambleFeedbackTimer <= 0) {
        this.launchNextQueuedBlock();
      }
    } else if (this.phase === 'lifting' && this.activeBlock) {
      this.stepLifting(step);
    } else if (this.phase === 'swinging' && this.activeBlock) {
      this.stepSwinging(step);
    } else if (this.phase === 'dropping' && this.activeBlock) {
      this.stepDropping(step);
    } else if (this.phase === 'settling') {
      this.stepSettling(step);
    } else if (this.phase === 'toppling') {
      this.stepToppling(step);
    } else if (this.phase === 'word-celebrate') {
      this.stepWordCelebrate(step, elapsed);
    } else if (this.phase === 'victory') {
      this.stepVictory(step, elapsed);
    }

    // Apply live elastic structural sway to currently stacked blocks
    this.applyTowerSwayVisuals(step);
    this.stepFallingRigidBodies(step);
    this.updateParticles(step);
    this.stage.update(elapsed, this.activeWordIndex, this.completedWords.length);
  }

  private getSwingAmplitude(): number {
    return 1.46;
  }

  private getSwingFrequency(): number {
    const wordBase = this.activeWordIndex === 0 ? 1.55 : this.activeWordIndex === 1 ? 1.78 : 1.94;
    return wordBase + this.stackedBlocks.length * 0.075;
  }

  private stepLifting(dt: number): void {
    const blk = this.activeBlock!;
    this.liftProgress = Math.min(1, this.liftProgress + dt / 0.34);
    const u = 1 - Math.pow(1 - this.liftProgress, 3);

    const startSwingX = this.swingCenterX + Math.sin(this.swingPhase) * this.getSwingAmplitude();
    blk.x = THREE.MathUtils.lerp(this.liftStartPos.x, startSwingX, u);
    blk.y = THREE.MathUtils.lerp(this.liftStartPos.y, this.swingTargetY, u);
    blk.z = THREE.MathUtils.lerp(this.liftStartPos.z, 0, u);

    blk.mesh.position.set(blk.x, blk.y, blk.z);
    blk.mesh.scale.setScalar(
      THREE.MathUtils.lerp(blk.mesh.scale.x, 1.0, Math.min(1, dt * 14 + u * 0.4)),
    );
    blk.mesh.rotation.set(THREE.MathUtils.lerp(-0.24, 0, u), 0, 0);
    blk.faceMat.emissiveIntensity = 0.14;

    this.stage.updateCrane(true, blk.x, blk.y + BLOCK_HEIGHT * 0.5, 0, this.claspOpen);

    if (this.liftProgress >= 1) {
      blk.mesh.scale.setScalar(1.0);
      blk.mesh.rotation.set(0, 0, 0);
      this.phase = 'swinging';
      this.emitHudState();
    }
  }

  private stepSwinging(dt: number): void {
    const blk = this.activeBlock!;
    const freq = this.getSwingFrequency();
    const amp = this.getSwingAmplitude();

    this.swingPhase += dt * freq;
    blk.x = this.swingCenterX + Math.sin(this.swingPhase) * amp;
    blk.y = this.swingTargetY + Math.cos(this.swingPhase * 2) * 0.035;
    blk.z = 0;

    const velX = Math.cos(this.swingPhase) * amp * freq;
    blk.rotZ = -velX * 0.042;

    blk.mesh.position.set(blk.x, blk.y, blk.z);
    blk.mesh.rotation.set(0, 0, blk.rotZ);
    this.stage.updateCrane(true, blk.x, blk.y + BLOCK_HEIGHT * 0.5, blk.rotZ, this.claspOpen);
  }

  private stepDropping(dt: number): void {
    const blk = this.activeBlock!;
    blk.vy += G_DROP * dt;
    blk.y += blk.vy * dt;
    blk.rotZ *= Math.max(0, 1 - dt * 12);
    blk.mesh.position.set(blk.x, blk.y, blk.z);
    blk.mesh.rotation.set(0, 0, blk.rotZ);

    this.claspOpen = Math.min(1, this.claspOpen + dt * 10);
    this.stage.updateCrane(true, blk.x, this.swingTargetY + BLOCK_HEIGHT * 0.5 + 0.14, 0, this.claspOpen);

    const spec = WORDS[this.activeWordIndex];
    const pedestalX = PEDESTAL_XS[spec.pedestalIndex];
    const targetTopY = this.getStackTopY();

    if (blk.y - BLOCK_HEIGHT * 0.5 <= targetTopY) {
      const supportX =
        this.stackedBlocks.length === 0
          ? pedestalX
          : this.stackedBlocks[this.stackedBlocks.length - 1].x;
      const supportW =
        this.stackedBlocks.length === 0
          ? PEDESTAL_TOP_W
          : this.stackedBlocks[this.stackedBlocks.length - 1].width;

      const dx = blk.x - supportX;
      const absDx = Math.abs(dx);
      const touchSpan = (blk.width + supportW) * 0.5 - 0.025;

      // Case 1: Complete miss — falls straight past the pedestal / block below!
      if (absDx >= touchSpan) {
        blk.angVelZ = -(Math.sign(dx) || 1) * 1.35;
        blk.angVelX = (Math.random() - 0.5) * 0.9;
        this.launchMissedBlock(blk, `"${blk.letter}" missed the stack!`);
        return;
      }

      // Case 2: Hit the edge too far off center (center of mass overhangs supporting edge!)
      const edgeLimit = supportW * 0.5 - BEVEL_MARGIN;
      if (absDx > edgeLimit) {
        const side = Math.sign(dx) || 1;
        const overhang = (absDx - edgeLimit) / Math.max(0.15, blk.width * 0.5);
        blk.y = targetTopY + BLOCK_HEIGHT * 0.5;
        blk.vx = side * (1.25 + overhang * 1.9);
        blk.vy = 0.85 + overhang * 0.5;
        blk.vz = (Math.random() - 0.5) * 0.45;
        blk.angVelZ = -side * (3.6 + overhang * 4.8);
        blk.angVelX = (Math.random() - 0.5) * 1.5;
        blk.angVelY = (Math.random() - 0.5) * 1.2;

        this.sound.playBlockTipOff();
        this.spawnWoodDust(blk.x - side * blk.width * 0.35, targetTopY + 0.02, 0, 10);
        this.launchMissedBlock(blk, `"${blk.letter}" was too far off-center and tipped off!`);
        return;
      }

      // Case 3: Landed on top of support — evaluate cumulative COM stability across every joint!
      blk.y = targetTopY + BLOCK_HEIGHT * 0.5;
      blk.vy = 0;
      blk.rotZ = 0;
      blk.settleSquash = 1.0;
      blk.faceMat.emissiveIntensity = 0.0;
      blk.mesh.position.set(blk.x, blk.y, blk.z);
      blk.mesh.rotation.set(0, 0, 0);

      this.stackedBlocks.push(blk);
      this.activeBlock = null;
      this.stage.updateCrane(false, blk.x, this.swingTargetY, 0, 0);

      this.sound.playBlockLand(this.stackedBlocks.length, spec.letters.length);
      this.spawnWoodDust(blk.x, targetTopY + 0.01, 0, 12);

      const stab = this.evaluateTowerStability(pedestalX);
      this.stabilityRatio = stab.maxRatio;
      this.leanDir = stab.worstSign;
      this.worstJointIndex = stab.worstJoint;

      this.swayAmplitude = Math.min(0.14, 0.016 + stab.maxRatio * 0.075);
      this.swayPhase = 0;

      if (stab.topples) {
        this.preTopplePending = true;
        this.preToppleLean = 0;
        this.preToppleJoint = stab.worstJoint;
        this.preToppleDir = stab.worstSign === 0 ? 1 : stab.worstSign;
        this.preToppleReason = 'The tower became too unstable and toppled!';
        this.phase = 'settling';
        this.settleTimer = 0.34;
        this.sound.playWoodCreak();
      } else {
        this.preTopplePending = false;
        this.phase = 'settling';
        this.settleTimer = 0.38;
      }

      this.emitHudState();
    }
  }

  private evaluateTowerStability(pedestalX: number): {
    maxRatio: number;
    worstJoint: number;
    worstSign: -1 | 0 | 1;
    topples: boolean;
  } {
    let maxRatio = 0;
    let worstJoint = 0;
    let worstSign: -1 | 0 | 1 = 0;

    const n = this.stackedBlocks.length;
    for (let k = 0; k < n; k++) {
      let massSum = 0;
      let momentX = 0;
      for (let j = k; j < n; j++) {
        const b = this.stackedBlocks[j];
        massSum += b.mass;
        momentX += b.mass * b.x;
      }
      const comX = momentX / massSum;

      const supX = k === 0 ? pedestalX : this.stackedBlocks[k - 1].x;
      const supW = k === 0 ? PEDESTAL_TOP_W : this.stackedBlocks[k - 1].width;

      const blocksAbove = n - k;
      const heightFactor = 1.0 + Math.max(0, blocksAbove - 2) * 0.055;
      const effHalfW = Math.max(0.24, supW * 0.5 - BEVEL_MARGIN);
      const ratio = (Math.abs(comX - supX) / effHalfW) * heightFactor;

      if (ratio > maxRatio) {
        maxRatio = ratio;
        worstJoint = k;
        worstSign = comX >= supX ? 1 : -1;
      }
    }

    return {
      maxRatio: Math.min(1.25, maxRatio),
      worstJoint,
      worstSign,
      topples: maxRatio >= 0.96,
    };
  }

  private launchMissedBlock(blk: LetterBlockEntity, reason: string): void {
    this.activeBlock = null;
    this.fallingBlocks.push(blk);
    this.stage.updateCrane(false, blk.x, this.swingTargetY, 0, 0);
    this.phase = 'toppling';
    this.toppleTimer = 0;
    this.callbacks.onTowerToppled?.(WORDS[this.activeWordIndex].word, reason);
    this.emitHudState();
  }

  private triggerFullTowerCollapse(): void {
    const spec = WORDS[this.activeWordIndex];
    const pedX = PEDESTAL_XS[spec.pedestalIndex];
    const pivotIdx = this.preToppleJoint;
    const dir = this.preToppleDir;

    const supX = pivotIdx === 0 ? pedX : this.stackedBlocks[pivotIdx - 1].x;
    const supW = pivotIdx === 0 ? PEDESTAL_TOP_W : this.stackedBlocks[pivotIdx - 1].width;
    const pivotX = supX + dir * (supW * 0.5);
    const pivotY =
      pivotIdx === 0
        ? PEDESTAL_TOP_Y
        : this.stackedBlocks[pivotIdx - 1].y + BLOCK_HEIGHT * 0.5;

    const toppled = this.stackedBlocks.splice(pivotIdx);
    for (let i = 0; i < toppled.length; i++) {
      const b = toppled[i];
      const leverY = Math.max(0.25, b.y - pivotY);
      const leverX = b.x - pivotX;
      const omega = -dir * (1.85 + Math.min(2.2, i * 0.32));
      b.vx = -omega * leverY + dir * (0.45 + i * 0.16);
      b.vy = omega * leverX + 0.35 + i * 0.08;
      b.vz = (Math.random() - 0.5) * (0.65 + i * 0.14);
      b.angVelZ = omega * (1.15 + Math.random() * 0.45);
      b.angVelX = (Math.random() - 0.5) * 2.4;
      b.angVelY = (Math.random() - 0.5) * 1.9;
      this.fallingBlocks.push(b);
    }

    this.sound.playTowerTopple(toppled.length);
    this.phase = 'toppling';
    this.toppleTimer = 0;
    this.preTopplePending = false;
    this.callbacks.onTowerToppled?.(spec.word, this.preToppleReason);
    this.emitHudState();
  }

  private stepSettling(dt: number): void {
    this.settleTimer -= dt;
    if (this.preTopplePending) {
      this.preToppleLean += dt * 0.85;
      if (this.settleTimer <= 0) {
        this.triggerFullTowerCollapse();
      }
      return;
    }

    if (this.settleTimer <= 0) {
      const spec = WORDS[this.activeWordIndex];
      if (this.dropQueue.length === 0) {
        // Word tower completed!! Reads cleanly top-to-bottom!
        this.phase = 'word-celebrate';
        this.celebrateTimer = 0;
        const isFinal = this.activeWordIndex >= WORDS.length - 1;
        this.sound.playWordComplete(isFinal);
        this.spawnWordCelebrationConfetti(
          PEDESTAL_XS[spec.pedestalIndex],
          this.getStackTopY(),
          isFinal ? 85 : 44,
        );
        this.callbacks.onWordCompleted?.(spec.word, this.activeWordIndex, isFinal);
        this.emitHudState();
      } else {
        // Automatically lift the next block in the reverse-order drop queue!
        this.launchNextQueuedBlock();
      }
    }
  }

  private stepToppling(dt: number): void {
    this.toppleTimer += dt;
    if (this.toppleTimer >= 1.85) {
      this.restartStackingAfterTopple();
    }
  }

  private stepWordCelebrate(dt: number, elapsed: number): void {
    this.celebrateTimer += dt;

    // Sequential top-to-bottom golden illumination reading the finished word cleanly downward!
    const n = this.stackedBlocks.length;
    for (let i = 0; i < n; i++) {
      const b = this.stackedBlocks[i];
      const topDownIdx = n - 1 - i;
      const t = this.celebrateTimer * 4.5 - topDownIdx * 0.45;
      const glow = t > 0 ? 0.35 + Math.max(0, Math.sin(Math.min(Math.PI, t)) * 0.85) : 0.08;
      b.faceMat.emissiveIntensity = glow + Math.sin(elapsed * 5 + i) * 0.08;
    }

    if (this.celebrateTimer >= 2.25) {
      this.freezeCompletedWordTower();
      const spec = WORDS[this.activeWordIndex];
      this.completedWords.push(spec.word);

      if (this.activeWordIndex >= WORDS.length - 1) {
        this.phase = 'victory';
        this.stage.stagingRack.visible = false;
        this.victoryRevealTimer = 1.05;
        this.sound.playAllWordsWin();
        this.spawnWordCelebrationConfetti(0, 4.4, 95);
        this.emitHudState();
      } else {
        // Keep completed tower standing on the left and move right to unscramble the next word!
        this.setupWord(this.activeWordIndex + 1, false);
        this.emitHudState();
      }
    }
  }

  private stepVictory(dt: number, elapsed: number): void {
    for (let g = 0; g < this.completedTowerGroups.length; g++) {
      const grp = this.completedTowerGroups[g];
      grp.children.forEach((child, idx) => {
        const mesh = child as THREE.Mesh;
        const mats = mesh.material as THREE.MeshStandardMaterial[];
        if (Array.isArray(mats) && mats[4]) {
          mats[4].emissiveIntensity = 0.24 + 0.14 * Math.sin(elapsed * 2.8 + g * 1.4 + idx * 0.45);
        }
      });
    }

    if (this.victoryRevealTimer >= 0) {
      this.victoryRevealTimer -= dt;
      if (this.victoryRevealTimer < 0) {
        this.callbacks.onCompleted?.();
        this.callbacks.onAllWordsCompleted?.();
      }
    }
  }

  private freezeCompletedWordTower(): void {
    const grp = new THREE.Group();
    for (const b of this.stackedBlocks) {
      b.mesh.position.set(b.x, b.y, 0);
      b.mesh.rotation.set(0, 0, 0);
      b.mesh.scale.setScalar(1);
      b.faceMat.emissiveIntensity = 0.26;
      this.scene.remove(b.mesh);
      grp.add(b.mesh);
    }
    this.scene.add(grp);
    this.completedTowerGroups.push(grp);

    this.trayBlocks = [];
    this.stackedBlocks = [];
    this.fallingBlocks = [];
    this.activeBlock = null;
  }

  private applyTowerSwayVisuals(dt: number): void {
    if (this.stackedBlocks.length === 0) return;

    const spec = WORDS[Math.min(this.activeWordIndex, WORDS.length - 1)];
    const pedX = PEDESTAL_XS[spec.pedestalIndex];

    this.swayPhase += dt * (4.6 + this.stabilityRatio * 2.8);
    this.swayAmplitude *= Math.max(0, 1 - dt * 1.75);
    const staticLean =
      this.stabilityRatio > 0.38
        ? -this.leanDir * Math.pow((this.stabilityRatio - 0.38) / 0.62, 1.5) * 0.065
        : 0;
    const preToppleAngle = this.preTopplePending ? -this.preToppleDir * this.preToppleLean * 0.42 : 0;
    const totalLeanAngle =
      staticLean + Math.sin(this.swayPhase) * this.swayAmplitude + preToppleAngle;

    const pivotIdx = this.preTopplePending ? this.preToppleJoint : this.worstJointIndex;
    const pivotX = pivotIdx === 0 ? pedX : this.stackedBlocks[pivotIdx - 1].x;
    const pivotY =
      pivotIdx === 0
        ? PEDESTAL_TOP_Y
        : this.stackedBlocks[pivotIdx - 1].y + BLOCK_HEIGHT * 0.5;

    for (let i = 0; i < this.stackedBlocks.length; i++) {
      const b = this.stackedBlocks[i];

      if (b.settleSquash > 0) {
        b.settleSquash = Math.max(0, b.settleSquash - dt * 6.5);
        const s = Math.sin(b.settleSquash * Math.PI) * 0.06;
        b.mesh.scale.set(1 + s * 0.5, 1 - s, 1 + s * 0.5);
      } else {
        b.mesh.scale.setScalar(1);
      }

      if (i >= pivotIdx && Math.abs(totalLeanAngle) > 0.0004) {
        const relX = b.x - pivotX;
        const relY = b.y - pivotY;
        const cosA = Math.cos(totalLeanAngle);
        const sinA = Math.sin(totalLeanAngle);
        b.mesh.position.set(
          pivotX + relX * cosA - relY * sinA,
          pivotY + relX * sinA + relY * cosA,
          b.z,
        );
        b.mesh.rotation.set(0, 0, totalLeanAngle);
      } else {
        b.mesh.position.set(b.x, b.y, b.z);
        b.mesh.rotation.set(0, 0, 0);
      }
    }
  }

  private stepFallingRigidBodies(dt: number): void {
    for (const b of this.fallingBlocks) {
      b.vy += G_FALL * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.z += b.vz * dt;
      b.rotX += b.angVelX * dt;
      b.rotY += b.angVelY * dt;
      b.rotZ += b.angVelZ * dt;

      const halfDiagY =
        Math.abs(Math.cos(b.rotZ)) * (BLOCK_HEIGHT * 0.5) +
        Math.abs(Math.sin(b.rotZ)) * (b.width * 0.5);
      const floorY = halfDiagY;

      if (b.y <= floorY) {
        b.y = floorY;
        const impact = Math.abs(b.vy);
        if (impact > 0.7 && b.bounces < 3) {
          b.bounces++;
          b.vy = impact * 0.32;
          b.vx *= 0.68;
          b.vz *= 0.68;
          b.angVelZ *= 0.62;
          b.angVelX *= 0.55;
          b.angVelY *= 0.55;
          this.sound.playFloorWoodClatter(Math.min(1, impact / 6.5));
          this.spawnWoodDust(b.x, 0.03, b.z, Math.min(10, Math.round(impact * 1.4)));
        } else {
          b.vy = 0;
          b.vx *= Math.max(0, 1 - dt * 5.5);
          b.vz *= Math.max(0, 1 - dt * 5.5);
          b.angVelX *= Math.max(0, 1 - dt * 7);
          b.angVelY *= Math.max(0, 1 - dt * 7);
          b.angVelZ *= Math.max(0, 1 - dt * 7);
        }
      }

      b.mesh.position.set(b.x, b.y, b.z);
      b.mesh.rotation.set(b.rotX, b.rotY, b.rotZ);
    }
  }

  private spawnWoodDust(x: number, y: number, z: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? '#e8cfa0' : '#c9a972',
        transparent: true,
        opacity: 0.72,
      });
      const mesh = new THREE.Mesh(this.dustGeo, mat);
      mesh.scale.setScalar(0.45 + Math.random() * 0.75);
      mesh.position.set(x + (Math.random() - 0.5) * 0.42, y, z + (Math.random() - 0.5) * 0.35);
      this.scene.add(mesh);

      const ang = Math.random() * Math.PI * 2;
      const spd = 0.35 + Math.random() * 0.95;
      this.particles.push({
        mesh,
        vel: new THREE.Vector3(
          Math.cos(ang) * spd,
          0.45 + Math.random() * 0.9,
          Math.sin(ang) * spd,
        ),
        rotVel: new THREE.Vector3(Math.random() * 4, Math.random() * 4, Math.random() * 4),
        life: 0,
        maxLife: 0.45 + Math.random() * 0.35,
        gravity: 3.4,
      });
    }
  }

  private spawnWordCelebrationConfetti(centerX: number, centerY: number, count: number): void {
    const palette = ['#ffd166', '#ff9f1c', '#3ec799', '#5ca0ff', '#ff758f', '#fff3c4'];
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: palette[i % palette.length],
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.95,
      });
      const mesh = new THREE.Mesh(this.confettiGeo, mat);
      mesh.position.set(
        centerX + (Math.random() - 0.5) * 3.8,
        centerY + 0.4 + Math.random() * 1.8,
        (Math.random() - 0.5) * 1.8,
      );
      this.scene.add(mesh);

      this.particles.push({
        mesh,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 3.2,
          1.8 + Math.random() * 2.8,
          (Math.random() - 0.5) * 2.0,
        ),
        rotVel: new THREE.Vector3(
          (Math.random() - 0.5) * 9,
          (Math.random() - 0.5) * 9,
          (Math.random() - 0.5) * 9,
        ),
        life: 0,
        maxLife: 2.2 + Math.random() * 1.6,
        gravity: 1.8,
      });
    }
  }

  private updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.scene.remove(p.mesh);
        (p.mesh.material as THREE.Material).dispose();
        this.particles.splice(i, 1);
        continue;
      }
      p.vel.y -= p.gravity * dt;
      p.vel.x *= Math.max(0, 1 - dt * 0.85);
      p.vel.z *= Math.max(0, 1 - dt * 0.85);
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      p.mesh.rotation.z += p.rotVel.z * dt;
      const mat = p.mesh.material as THREE.MeshBasicMaterial;
      const u = p.life / p.maxLife;
      mat.opacity = u > 0.65 ? Math.max(0, 1 - (u - 0.65) / 0.35) : 0.92;
    }
  }

  private clearParticles(): void {
    for (const p of this.particles) {
      this.scene.remove(p.mesh);
      (p.mesh.material as THREE.Material).dispose();
    }
    this.particles.length = 0;
  }

  private disposeMesh(mesh: THREE.Mesh): void {
    mesh.geometry.dispose();
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    const disposed = new Set<THREE.Material>();
    for (const m of mats) {
      if (!disposed.has(m)) {
        disposed.add(m);
        m.dispose();
      }
    }
    for (const child of mesh.children) {
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        (child.material as THREE.Material).dispose();
      }
    }
  }

  private disposeGroup(grp: THREE.Group): void {
    for (const child of grp.children) {
      if (child instanceof THREE.Mesh) {
        this.disposeMesh(child);
      }
    }
  }

  private emitHudState(): void {
    this.callbacks.onStateChange?.(this.getSnapshot());
  }
}
