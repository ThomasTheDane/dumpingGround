import * as THREE from 'three';
import { PortalWorld, PortalWorldCallbacks } from '../types';
import { SoundEngine } from '../../audio/soundEngine';
import {
  PLAYER_SPAWN_X,
  PLAYER_SPAWN_Z,
  PLAYABLE_RADIUS,
  VEGETABLE_LANDMARKS,
  VegetableId,
  WATER_LEVEL,
  getPathFactor,
  getStreamFactor,
  getTerrainHeight,
} from './fijiTerrainMath';
import { createFijiTextures } from './fijiTextures';
import { FijiLandscapeHandle, buildFijiLandscape } from './fijiLandscape';
import { HiddenVegetable, buildHiddenVegetables } from './fijiVegetables';

export interface VegetableStatusItem {
  readonly id: VegetableId;
  readonly name: string;
  readonly accentColor: string;
  readonly spotLabel: string;
  readonly found: boolean;
}

export interface FijiJungleCallbacks extends PortalWorldCallbacks {
  onVegetablesChange?: (items: VegetableStatusItem[]) => void;
  onTargetChange?: (target: { name: string; spotLabel: string } | null) => void;
  onPointerLockStateChange?: (locked: boolean) => void;
}

interface BurstParticle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
  life: number;
  maxLife: number;
  isConfetti: boolean;
}

const EYE_HEIGHT_STAND = 1.66;
const EYE_HEIGHT_CROUCH = 1.06;
const PLAYER_RADIUS = 0.42;
const WALK_SPEED = 4.6;
const SPRINT_SPEED = 7.4;
const CROUCH_SPEED = 2.6;
const PICKUP_RANGE = 5.4;
const DEFAULT_FOV = 58;

/**
 * Day 3 Portal World: Sunlit Fiji Jungle — a realistic first-person 3D tropical valley
 * with atmospheric Preetham sun lighting, volumetric god rays, wind-swaying grass & palms,
 * meandering turquoise creek, and 5 hidden vegetables tucked in bushes and tree nooks
 * for making vegetal potage!
 */
export class FijiJungleWorld implements PortalWorld {
  public readonly day = 3;
  public readonly title = 'Fiji Jungle';
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;

  private readonly sound: SoundEngine;
  private readonly callbacks: FijiJungleCallbacks;
  private readonly landscape: FijiLandscapeHandle;
  private readonly vegetables: HiddenVegetable[];
  private readonly hitTargets: THREE.Object3D[];

  private readonly raycaster = new THREE.Raycaster();
  private readonly centerNdc = new THREE.Vector2(0, 0);
  private readonly pointerNdc = new THREE.Vector2(0, 0);
  private readonly forwardVec = new THREE.Vector3();
  private readonly rightVec = new THREE.Vector3();
  private readonly moveWish = new THREE.Vector3();
  private readonly euler = new THREE.Euler(0, 0, 0, 'YXZ');

  // First-person player state
  private readonly playerPos = new THREE.Vector3();
  private readonly playerVel = new THREE.Vector3();
  private yaw = -0.2; // Facing north-northeast framing the volcanic spire, swaying palms & golden sun!
  private pitch = 0.085;
  private currentEyeHeight = EYE_HEIGHT_STAND;
  private verticalVel = 0;
  private grounded = true;
  private bobPhase = 0;
  private lastStepSign = 1;

  // Input state
  private readonly keysHeld = new Set<string>();
  private interactive = false;
  private pointerLocked = false;
  private dragLooking = false;
  private dragMovedDist = 0;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private hasMovedOnce = false;

  // Game progress & hover targeting
  private targetedVeg: HiddenVegetable | null = null;
  private lastReportedTargetId: string | null = null;
  private completed = false;
  private celebrationBurstTimer = 0;

  // Animated golden-breeze hint trail guiding the player toward the nearest uncollected vegetable
  private readonly hintCurveStart = new THREE.Vector3();
  private readonly hintCurveCtrl = new THREE.Vector3();
  private readonly hintCurveEnd = new THREE.Vector3();
  private readonly hintPoints: THREE.Points;
  private readonly hintMat: THREE.PointsMaterial;
  private readonly hintCount = 46;
  private hintTimeLeft = 0;
  private readonly hintDuration = 5.6;

  // Floating harvest bursts & celebration petal confetti
  private readonly particles: BurstParticle[] = [];
  private readonly petalGeo = new THREE.PlaneGeometry(0.11, 0.16);
  private readonly sparkleGeo = new THREE.SphereGeometry(0.032, 6, 6);

  constructor(
    aspect: number,
    renderer: THREE.WebGLRenderer,
    sound: SoundEngine,
    callbacks: FijiJungleCallbacks,
  ) {
    this.sound = sound;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#9ed4dc');

    this.camera = new THREE.PerspectiveCamera(DEFAULT_FOV, aspect, 0.08, 480);

    const textures = createFijiTextures();
    this.landscape = buildFijiLandscape(this.scene, renderer, textures);

    this.vegetables = buildHiddenVegetables(textures);
    this.hitTargets = [];
    for (const v of this.vegetables) {
      this.scene.add(v.root);
      this.hitTargets.push(v.hitMesh);
    }

    // Guiding golden breeze mote ribbon for optional Hint (H)
    const hPos = new Float32Array(this.hintCount * 3);
    const hGeo = new THREE.BufferGeometry();
    hGeo.setAttribute('position', new THREE.BufferAttribute(hPos, 3));
    this.hintMat = new THREE.PointsMaterial({
      color: '#ffea99',
      map: textures.softMoteMap,
      size: 0.28,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.hintPoints = new THREE.Points(hGeo, this.hintMat);
    this.hintPoints.visible = false;
    this.scene.add(this.hintPoints);

    this.resetPlayerToSpawn();
    this.emitStatus();
  }

  public getDefaultFov(): number {
    return DEFAULT_FOV;
  }

  public getToneMappingExposure(): number {
    return 0.72;
  }

  public getPortalAnchorPose(): { position: THREE.Vector3; target: THREE.Vector3 } {
    const sy = getTerrainHeight(PLAYER_SPAWN_X, PLAYER_SPAWN_Z) + EYE_HEIGHT_STAND;
    const position = new THREE.Vector3(PLAYER_SPAWN_X, sy, PLAYER_SPAWN_Z);
    // Align target with initial yaw = -0.2, pitch = 0.085 framing the golden sun, palms & Fiji peak
    const target = new THREE.Vector3(
      PLAYER_SPAWN_X - Math.sin(-0.2) * 14,
      sy + Math.sin(0.085) * 14,
      PLAYER_SPAWN_Z - Math.cos(-0.2) * 14,
    );
    return { position, target };
  }

  public getProgress(): { found: number; total: number } {
    let found = 0;
    for (const v of this.vegetables) {
      if (v.collected) found++;
    }
    return { found, total: this.vegetables.length };
  }

  public getVegetableStatuses(): VegetableStatusItem[] {
    return this.vegetables.map((v) => ({
      id: v.id,
      name: v.landmark.name,
      accentColor: v.landmark.accentColor,
      spotLabel: v.landmark.spotLabel,
      found: v.collected,
    }));
  }

  public resetPlayerToSpawn(): void {
    const sy = getTerrainHeight(PLAYER_SPAWN_X, PLAYER_SPAWN_Z);
    this.playerPos.set(PLAYER_SPAWN_X, sy, PLAYER_SPAWN_Z);
    this.playerVel.set(0, 0, 0);
    this.verticalVel = 0;
    this.grounded = true;
    this.yaw = -0.2;
    this.pitch = 0.085;
    this.currentEyeHeight = EYE_HEIGHT_STAND;
    this.syncCameraTransform(0);
  }

  public resetGame(): void {
    this.completed = false;
    this.celebrationBurstTimer = 0;
    this.hintTimeLeft = 0;
    this.hintPoints.visible = false;
    this.targetedVeg = null;
    this.reportTarget(null);

    for (const v of this.vegetables) {
      v.collected = false;
      v.collectProgress = 0;
      v.hoverWeight = 0;
      v.root.visible = true;
      v.root.position.copy(v.basePos);
      v.visualGroup.position.set(0, 0, 0);
      v.visualGroup.rotation.copy(v.baseRot);
      v.visualGroup.scale.setScalar(1);
      v.warmLight.intensity = 0.55;
      v.hitMesh.visible = true; // invisible material collider stays raycastable while root is visible
      for (const m of v.emissiveTargets) {
        m.emissiveIntensity = 0.06;
      }
    }

    // Clear active burst/confetti particles
    for (const p of this.particles) {
      this.scene.remove(p.mesh);
      (p.mesh.material as THREE.Material).dispose();
    }
    this.particles.length = 0;

    this.resetPlayerToSpawn();
    this.emitStatus();
    this.callbacks.onToast?.('All 5 vegetables re-hidden across the Fiji jungle!');
  }

  public onEnterWorld(): void {
    this.sound.unlock();
    this.sound.startJungleAmbience();
    this.emitStatus();
  }

  public onExitWorld(): void {
    this.keysHeld.clear();
    this.dragLooking = false;
    this.reportTarget(null);
    this.sound.stopJungleAmbience();
    if (document.pointerLockElement) {
      try {
        document.exitPointerLock();
      } catch {
        // Ignore browser exit errors
      }
    }
  }

  public setInteractive(active: boolean): void {
    this.interactive = active;
    if (!active) {
      this.keysHeld.clear();
      this.dragLooking = false;
      this.reportTarget(null);
    }
  }

  public onPointerLockChange(locked: boolean): void {
    this.pointerLocked = locked;
    this.dragLooking = false;
    if (locked) {
      this.callbacks.onCursorChange('default');
    }
    this.callbacks.onPointerLockStateChange?.(locked);
  }

  public onWindowBlur(): void {
    this.keysHeld.clear();
    this.dragLooking = false;
  }

  public resize(width: number, height: number): void {
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  public triggerHint(): void {
    const remaining = this.vegetables.filter((v) => !v.collected);
    if (remaining.length === 0) {
      this.callbacks.onToast?.("You've found all 5 vegetables — time for vegetal potage!");
      return;
    }

    // Pick nearest uncollected vegetable
    let nearest = remaining[0];
    let bestDist = this.playerPos.distanceTo(nearest.basePos);
    for (let i = 1; i < remaining.length; i++) {
      const d = this.playerPos.distanceTo(remaining[i].basePos);
      if (d < bestDist) {
        bestDist = d;
        nearest = remaining[i];
      }
    }

    // Build graceful arching golden breeze curve from right in front of the player toward the hidden veggie
    this.camera.getWorldDirection(this.forwardVec);
    this.hintCurveStart.copy(this.camera.position).addScaledVector(this.forwardVec, 1.8);
    this.hintCurveStart.y -= 0.25;
    this.hintCurveEnd.copy(nearest.basePos);
    this.hintCurveEnd.y += 0.35;
    this.hintCurveCtrl.copy(this.hintCurveStart).lerp(this.hintCurveEnd, 0.5);
    this.hintCurveCtrl.y = Math.max(this.hintCurveStart.y, this.hintCurveEnd.y) + Math.min(3.8, bestDist * 0.22);

    this.hintTimeLeft = this.hintDuration;
    this.hintPoints.visible = true;
    this.sound.unlock();
    this.sound.playBreezeHint();
    this.callbacks.onToast?.(nearest.landmark.clue);
  }

  public onPointerMove(e: PointerEvent, dom: HTMLCanvasElement): void {
    if (!this.interactive) return;

    if (this.pointerLocked) {
      const sensitivity = 0.0021;
      // Guard against occasional browser spikes when entering pointer lock
      const mx = Math.max(-120, Math.min(120, e.movementX));
      const my = Math.max(-120, Math.min(120, e.movementY));
      this.yaw -= mx * sensitivity;
      this.pitch = Math.max(-1.28, Math.min(1.25, this.pitch - my * sensitivity));
      this.markFirstInteraction();
      return;
    }

    const rect = dom.getBoundingClientRect();
    this.pointerNdc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    this.pointerNdc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;

    if (this.dragLooking) {
      const dx = e.clientX - this.lastPointerX;
      const dy = e.clientY - this.lastPointerY;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      this.dragMovedDist += Math.hypot(dx, dy);
      const dragSens = 0.0042;
      this.yaw -= dx * dragSens;
      this.pitch = Math.max(-1.28, Math.min(1.25, this.pitch - dy * dragSens));
      this.markFirstInteraction();
      return;
    }

    // Update hover cursor when unlocked and gliding over a reachable vegetable
    const hovered = this.pickVegetableAtNdc(this.pointerNdc);
    this.callbacks.onCursorChange(hovered ? 'pointer' : 'grab');
  }

  public onPointerDown(e: PointerEvent, dom: HTMLCanvasElement): void {
    if (!this.interactive || e.button !== 0) return;
    this.sound.unlock();

    if (this.pointerLocked) {
      // Immediate harvest if aiming at a hidden vegetable
      if (this.targetedVeg) {
        this.collectVegetable(this.targetedVeg);
      } else {
        // Also check slight generous proximity cone right in front of the player
        const closeVeg = this.findGenerousFrontVegetable(3.4);
        if (closeVeg) this.collectVegetable(closeVeg);
      }
      return;
    }

    const rect = dom.getBoundingClientRect();
    this.pointerNdc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    this.pointerNdc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;

    this.dragLooking = true;
    this.dragMovedDist = 0;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    this.callbacks.onCursorChange('grabbing');
  }

  public onPointerUp(e: PointerEvent, dom: HTMLCanvasElement): void {
    if (!this.interactive) return;
    if (this.pointerLocked) return;

    const wasQuickClick = this.dragLooking && this.dragMovedDist < 7;
    this.dragLooking = false;
    this.callbacks.onCursorChange('grab');

    if (wasQuickClick && e.button === 0) {
      // If quick-clicking directly on a visible vegetable within reach, harvest it!
      const clicked = this.pickVegetableAtNdc(this.pointerNdc);
      if (clicked) {
        this.collectVegetable(clicked);
        return;
      }
      // Otherwise engage seamless first-person pointer lock mouse-look!
      if (!this.completed && typeof dom.requestPointerLock === 'function') {
        try {
          const maybePromise = dom.requestPointerLock() as unknown as Promise<void> | undefined;
          if (maybePromise && typeof maybePromise.catch === 'function') {
            void maybePromise.catch(() => {
              // Ignore rejection when browser denies pointer lock; drag-look remains active
            });
          }
        } catch {
          // Fallback drag-look continues working seamlessly
        }
      }
    }
  }

  public onWheel(_e: WheelEvent): void {
    // First-person view keeps a natural fixed FOV
  }

  public onKeyDown(e: KeyboardEvent): void {
    if (!this.interactive) return;
    const code = e.code;
    if (
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight' ||
      code === 'Space'
    ) {
      e.preventDefault();
    }

    this.keysHeld.add(code);
    this.sound.unlock();

    if (
      code === 'KeyW' ||
      code === 'KeyA' ||
      code === 'KeyS' ||
      code === 'KeyD' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight'
    ) {
      this.markFirstInteraction();
    }

    if (code === 'Space' && this.grounded) {
      this.verticalVel = 5.4;
      this.grounded = false;
    } else if (code === 'KeyE' || code === 'KeyF') {
      const pick = this.targetedVeg ?? this.findGenerousFrontVegetable(3.4);
      if (pick) {
        this.collectVegetable(pick);
      }
    } else if (code === 'KeyH') {
      this.triggerHint();
    } else if (code === 'KeyR') {
      this.resetPlayerToSpawn();
      this.callbacks.onToast?.('Returned to the sunlit glade');
    }
  }

  public onKeyUp(e: KeyboardEvent): void {
    this.keysHeld.delete(e.code);
  }

  private markFirstInteraction(): void {
    if (!this.hasMovedOnce) {
      this.hasMovedOnce = true;
      this.callbacks.onFirstInteraction?.();
    }
  }

  private pickVegetableAtNdc(ndc: THREE.Vector2): HiddenVegetable | null {
    const activeMeshes: THREE.Object3D[] = [];
    for (let i = 0; i < this.vegetables.length; i++) {
      if (!this.vegetables[i].collected) {
        activeMeshes.push(this.hitTargets[i]);
      }
    }
    if (activeMeshes.length === 0) return null;

    this.raycaster.setFromCamera(ndc, this.camera);
    this.raycaster.far = PICKUP_RANGE;
    const hits = this.raycaster.intersectObjects(activeMeshes, false);
    if (hits.length === 0) return null;
    const id = hits[0].object.userData.vegetableId as VegetableId | undefined;
    if (!id) return null;
    return this.vegetables.find((v) => v.id === id && !v.collected) ?? null;
  }

  /** Generous close-range look cone so pressing E or clicking next to a tucked-in bush feels effortless */
  private findGenerousFrontVegetable(maxDist: number): HiddenVegetable | null {
    this.camera.getWorldDirection(this.forwardVec);
    let best: HiddenVegetable | null = null;
    let bestScore = 0.62; // ~51 deg cone
    const toVeg = new THREE.Vector3();
    for (const v of this.vegetables) {
      if (v.collected) continue;
      toVeg.copy(v.basePos).sub(this.camera.position);
      const dist = toVeg.length();
      if (dist > maxDist || dist < 0.01) continue;
      toVeg.divideScalar(dist);
      const align = toVeg.dot(this.forwardVec);
      if (align > bestScore) {
        bestScore = align;
        best = v;
      }
    }
    return best;
  }

  private collectVegetable(veg: HiddenVegetable): void {
    if (veg.collected) return;
    veg.collected = true;
    veg.collectProgress = 0.001;
    this.hintTimeLeft = 0;
    this.hintPoints.visible = false;

    const { found, total } = this.getProgress();
    this.sound.playVegetableFound(found);
    this.spawnHarvestBurst(veg.basePos, veg.landmark.accentColor);
    this.emitStatus();
    this.reportTarget(null);

    if (found < total) {
      const rem = total - found;
      this.callbacks.onToast?.(
        `Found ${veg.landmark.name}! (${found}/${total} · ${rem} more hidden)`,
      );
    } else if (!this.completed) {
      this.completed = true;
      this.celebrationBurstTimer = 0.05;
      this.sound.playJungleComplete();
      this.spawnCelebrationShower(46);
      if (document.pointerLockElement) {
        try {
          document.exitPointerLock();
        } catch {
          // Ignore
        }
      }
      this.callbacks.onCompleted?.();
    }
  }

  private spawnHarvestBurst(origin: THREE.Vector3, accentHex: string): void {
    const palette = ['#ffe794', accentHex, '#72cf5b', '#fff8de'];
    for (let i = 0; i < 22; i++) {
      if (this.particles.length > 160) break;
      const isSpark = i % 2 === 0;
      const mat = new THREE.MeshBasicMaterial({
        color: palette[i % palette.length],
        transparent: true,
        opacity: 0.96,
        side: THREE.DoubleSide,
        depthWrite: !isSpark,
        blending: isSpark ? THREE.AdditiveBlending : THREE.NormalBlending,
      });
      const mesh = new THREE.Mesh(isSpark ? this.sparkleGeo : this.petalGeo, mat);
      mesh.position.copy(origin);
      mesh.position.y += 0.2;
      const ang = (i / 22) * Math.PI * 2 + Math.random() * 0.4;
      const spd = 0.7 + Math.random() * 1.9;
      mesh.scale.setScalar(isSpark ? 0.9 + Math.random() * 1.1 : 0.65 + Math.random() * 0.55);
      this.scene.add(mesh);
      this.particles.push({
        mesh,
        vel: new THREE.Vector3(Math.cos(ang) * spd, 1.5 + Math.random() * 2.3, Math.sin(ang) * spd),
        rotVel: new THREE.Vector3(
          (Math.random() - 0.5) * 9,
          (Math.random() - 0.5) * 9,
          (Math.random() - 0.5) * 9,
        ),
        life: 0,
        maxLife: 0.85 + Math.random() * 0.65,
        isConfetti: false,
      });
    }
  }

  private spawnCelebrationShower(count: number): void {
    const colors = ['#ffe169', '#ff7b54', '#7bd389', '#ff9ebb', '#fff5cc', '#62d9ce'];
    for (let i = 0; i < count; i++) {
      if (this.particles.length > 190) break;
      const mat = new THREE.MeshBasicMaterial({
        color: colors[i % colors.length],
        transparent: true,
        opacity: 0.95,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(this.petalGeo, mat);
      const a = Math.random() * Math.PI * 2;
      const r = 1.4 + Math.random() * 8.5;
      mesh.position.set(
        this.playerPos.x + Math.cos(a) * r,
        this.camera.position.y + 2.8 + Math.random() * 5.2,
        this.playerPos.z + Math.sin(a) * r,
      );
      mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      mesh.scale.setScalar(0.8 + Math.random() * 0.9);
      this.scene.add(mesh);
      this.particles.push({
        mesh,
        vel: new THREE.Vector3((Math.random() - 0.5) * 0.8, -(0.55 + Math.random() * 0.75), (Math.random() - 0.5) * 0.8),
        rotVel: new THREE.Vector3(
          (Math.random() - 0.5) * 5,
          (Math.random() - 0.5) * 5,
          (Math.random() - 0.5) * 4,
        ),
        life: 0,
        maxLife: 3.6 + Math.random() * 2.4,
        isConfetti: true,
      });
    }
  }

  private emitStatus(): void {
    const { found, total } = this.getProgress();
    this.callbacks.onProgressChange?.(found, total);
    this.callbacks.onVegetablesChange?.(this.getVegetableStatuses());
  }

  private reportTarget(veg: HiddenVegetable | null): void {
    this.targetedVeg = veg;
    const nextId = veg ? veg.id : null;
    if (nextId !== this.lastReportedTargetId) {
      this.lastReportedTargetId = nextId;
      this.callbacks.onTargetChange?.(
        veg ? { name: veg.landmark.name, spotLabel: veg.landmark.spotLabel } : null,
      );
    }
  }

  private syncCameraTransform(bobAmount: number): void {
    const bobY = Math.sin(this.bobPhase) * 0.052 * bobAmount;
    const bobX = Math.cos(this.bobPhase * 0.5) * 0.028 * bobAmount;
    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);

    this.camera.position.set(
      this.playerPos.x + rightX * bobX,
      this.playerPos.y + this.currentEyeHeight + bobY,
      this.playerPos.z + rightZ * bobX,
    );
    this.euler.set(this.pitch, this.yaw, 0, 'YXZ');
    this.camera.quaternion.setFromEuler(this.euler);
  }

  private stepMovement(dt: number): void {
    // Horizontal forward & right unit vectors derived purely from yaw
    this.forwardVec.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    this.rightVec.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

    let fInput = 0;
    let rInput = 0;
    if (this.keysHeld.has('KeyW') || this.keysHeld.has('ArrowUp')) fInput += 1;
    if (this.keysHeld.has('KeyS') || this.keysHeld.has('ArrowDown')) fInput -= 1;
    if (this.keysHeld.has('KeyD') || this.keysHeld.has('ArrowRight')) rInput += 1;
    if (this.keysHeld.has('KeyA') || this.keysHeld.has('ArrowLeft')) rInput -= 1;

    this.moveWish.set(0, 0, 0);
    if (fInput !== 0 || rInput !== 0) {
      this.moveWish
        .addScaledVector(this.forwardVec, fInput)
        .addScaledVector(this.rightVec, rInput)
        .normalize();
    }

    const crouching = this.keysHeld.has('KeyC') || this.keysHeld.has('ControlLeft');
    const sprinting = (this.keysHeld.has('ShiftLeft') || this.keysHeld.has('ShiftRight')) && !crouching;
    const maxSpeed = crouching ? CROUCH_SPEED : sprinting ? SPRINT_SPEED : WALK_SPEED;

    const targetVx = this.moveWish.x * maxSpeed;
    const targetVz = this.moveWish.z * maxSpeed;
    const accel = fInput !== 0 || rInput !== 0 ? 11.0 : 12.5;
    const blend = Math.min(1, dt * accel);
    this.playerVel.x = THREE.MathUtils.lerp(this.playerVel.x, targetVx, blend);
    this.playerVel.z = THREE.MathUtils.lerp(this.playerVel.z, targetVz, blend);

    this.playerPos.x += this.playerVel.x * dt;
    this.playerPos.z += this.playerVel.z * dt;

    // Smooth circle-vs-circle collision sliding around tree trunks & boulders
    for (const c of this.landscape.colliders) {
      const dx = this.playerPos.x - c.x;
      const dz = this.playerPos.z - c.z;
      const minD = c.radius + PLAYER_RADIUS;
      const distSq = dx * dx + dz * dz;
      if (distSq < minD * minD && distSq > 0.00001) {
        const dist = Math.sqrt(distSq);
        const push = (minD - dist) / dist;
        this.playerPos.x += dx * push;
        this.playerPos.z += dz * push;
      }
    }

    // Gentle valley rim boundary keeping the player inside the rich walkable Fiji basin
    const rad = Math.hypot(this.playerPos.x, this.playerPos.z);
    if (rad > PLAYABLE_RADIUS) {
      const s = PLAYABLE_RADIUS / rad;
      this.playerPos.x *= s;
      this.playerPos.z *= s;
    }

    // Track rolling terrain height (wading across shallow turquoise stream stays ankle-deep above WATER_LEVEL - 0.14)
    const rawGroundY = getTerrainHeight(this.playerPos.x, this.playerPos.z);
    const groundY = Math.max(WATER_LEVEL - 0.14, rawGroundY);

    if (this.grounded) {
      this.playerPos.y = THREE.MathUtils.lerp(this.playerPos.y, groundY, Math.min(1, dt * 16));
    } else {
      this.verticalVel -= 16.0 * dt;
      this.playerPos.y += this.verticalVel * dt;
      if (this.playerPos.y <= groundY) {
        this.playerPos.y = groundY;
        this.verticalVel = 0;
        this.grounded = true;
      }
    }

    // Smooth crouch/stand eye height transition
    const targetEye = crouching ? EYE_HEIGHT_CROUCH : EYE_HEIGHT_STAND;
    this.currentEyeHeight = THREE.MathUtils.lerp(this.currentEyeHeight, targetEye, Math.min(1, dt * 10));

    // Natural head-bob cadence & procedural grass/path/water footsteps
    const horizSpeed = Math.hypot(this.playerVel.x, this.playerVel.z);
    const bobRatio = this.grounded ? Math.min(1, horizSpeed / WALK_SPEED) : 0;
    if (bobRatio > 0.14) {
      const freq = sprinting ? 12.2 : crouching ? 6.8 : 9.4;
      this.bobPhase += dt * freq * Math.min(1.35, horizSpeed / WALK_SPEED + 0.2);
      const stepWave = Math.sin(this.bobPhase);
      if (this.lastStepSign >= 0 && stepWave < 0) {
        const isWet = rawGroundY < WATER_LEVEL + 0.04 && getStreamFactor(this.playerPos.x, this.playerPos.z) > 0.35;
        const onPath = getPathFactor(this.playerPos.x, this.playerPos.z) > 0.45;
        this.sound.playJungleFootstep(isWet ? 'water' : onPath ? 'path' : 'grass');
      }
      this.lastStepSign = stepWave;
    } else {
      // Smoothly settle bob back to resting level
      this.bobPhase = THREE.MathUtils.lerp(this.bobPhase, Math.round(this.bobPhase / Math.PI) * Math.PI, Math.min(1, dt * 8));
    }

    this.syncCameraTransform(bobRatio);
  }

  public update(dt: number, elapsed: number): void {
    this.landscape.update(elapsed, this.camera.position);

    if (this.interactive) {
      this.stepMovement(dt);

      // Update crosshair or cursor hover targeting for uncollected vegetables
      const aimed = this.pointerLocked
        ? this.pickVegetableAtNdc(this.centerNdc) ?? this.findGenerousFrontVegetable(2.75)
        : this.pickVegetableAtNdc(this.pointerNdc) ?? this.findGenerousFrontVegetable(2.5);
      this.reportTarget(aimed);
    }

    // Animate hidden vegetables (proximity sunlit dew-motes, hover rim highlight & joyful harvest lift)
    for (const v of this.vegetables) {
      if (v.collected) {
        if (v.collectProgress < 1) {
          v.collectProgress = Math.min(1, v.collectProgress + dt * 1.9);
          const p = v.collectProgress;
          const ease = 1 - Math.pow(1 - p, 3);
          v.visualGroup.position.y = ease * 0.95;
          v.visualGroup.rotation.y = v.baseRot.y + ease * Math.PI * 2.5;
          const sc = Math.max(0.001, 1 - p * p);
          v.visualGroup.scale.setScalar(sc);
          v.warmLight.intensity = 1.6 * (1 - p);
          v.shimmerMat.opacity = 0;
          if (p >= 1) {
            v.root.visible = false;
          }
        }
        continue;
      }

      const dist = this.camera.position.distanceTo(v.basePos);
      const isTargeted = this.targetedVeg === v;
      v.hoverWeight += ((isTargeted ? 1 : 0) - v.hoverWeight) * Math.min(1, dt * 9);

      // Subtle inviting golden rim-pulse when looking directly at a vegetable
      const gentlePulse = 0.5 + 0.5 * Math.sin(elapsed * 3.8 + v.basePos.x);
      v.warmLight.intensity = 0.52 + v.hoverWeight * 0.95 + (dist < 6 ? gentlePulse * 0.18 : 0);
      v.visualGroup.scale.setScalar(1 + v.hoverWeight * 0.08);
      for (const m of v.emissiveTargets) {
        m.emissiveIntensity = 0.055 + v.hoverWeight * 0.24 + (dist < 5 ? gentlePulse * 0.04 : 0);
      }

      // Delicate sunlit dew-motes visible only when the player approaches within ~9.5m
      const prox = Math.max(0, Math.min(1, (9.8 - dist) / 5.5));
      v.shimmerMat.opacity = prox * (0.48 + 0.25 * gentlePulse);
      if (prox > 0.02) {
        const sp = v.shimmerPoints.geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < sp.count; i++) {
          const ang = v.shimmerSeeds[i * 3] + elapsed * 0.9;
          const rad = v.shimmerSeeds[i * 3 + 1];
          const spd = v.shimmerSeeds[i * 3 + 2];
          const cyc = ((elapsed * spd * 0.55 + i * 0.21) % 1);
          sp.setXYZ(
            i,
            Math.cos(ang) * rad,
            0.12 + cyc * 0.72,
            Math.sin(ang) * rad,
          );
        }
        sp.needsUpdate = true;
      }
    }

    // Animate golden-breeze hint trail streaming toward the nearest hidden vegetable
    if (this.hintTimeLeft > 0) {
      this.hintTimeLeft = Math.max(0, this.hintTimeLeft - dt);
      const lifeRatio = this.hintTimeLeft / this.hintDuration;
      const fadeIn = Math.min(1, (this.hintDuration - this.hintTimeLeft) / 0.45);
      const fadeOut = Math.min(1, lifeRatio / 0.25);
      this.hintMat.opacity = fadeIn * fadeOut * 0.92;

      const hp = this.hintPoints.geometry.attributes.position as THREE.BufferAttribute;
      const progressBase = elapsed * 0.52;
      for (let i = 0; i < this.hintCount; i++) {
        const t = (i / this.hintCount + progressBase) % 1;
        const omt = 1 - t;
        // Quadratic Bezier curve + delicate spiral wind swirl
        const bx = omt * omt * this.hintCurveStart.x + 2 * omt * t * this.hintCurveCtrl.x + t * t * this.hintCurveEnd.x;
        const by = omt * omt * this.hintCurveStart.y + 2 * omt * t * this.hintCurveCtrl.y + t * t * this.hintCurveEnd.y;
        const bz = omt * omt * this.hintCurveStart.z + 2 * omt * t * this.hintCurveCtrl.z + t * t * this.hintCurveEnd.z;
        const swirlR = Math.sin(t * Math.PI) * 0.34;
        const swirlA = t * 14 + elapsed * 4.5 + i;
        hp.setXYZ(i, bx + Math.cos(swirlA) * swirlR, by + Math.sin(swirlA * 0.8) * swirlR * 0.65, bz + Math.sin(swirlA) * swirlR);
      }
      hp.needsUpdate = true;

      if (this.hintTimeLeft <= 0) {
        this.hintPoints.visible = false;
      }
    }

    // Gentle recurring sunlit confetti petals while celebrating
    if (this.completed && this.interactive) {
      this.celebrationBurstTimer -= dt;
      if (this.celebrationBurstTimer <= 0) {
        this.celebrationBurstTimer = 1.65;
        this.spawnCelebrationShower(14);
      }
    }

    // Update harvest bursts & celebration petals
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.scene.remove(p.mesh);
        (p.mesh.material as THREE.Material).dispose();
        this.particles.splice(i, 1);
        continue;
      }
      const u = p.life / p.maxLife;
      if (p.isConfetti) {
        p.mesh.position.x += (p.vel.x + Math.sin(elapsed * 2.2 + i) * 0.55) * dt;
        p.mesh.position.y += p.vel.y * dt;
        p.mesh.position.z += (p.vel.z + Math.cos(elapsed * 1.9 + i * 0.7) * 0.55) * dt;
        p.mesh.rotation.x += p.rotVel.x * dt;
        p.mesh.rotation.y += p.rotVel.y * dt;
        p.mesh.rotation.z += p.rotVel.z * dt;
        (p.mesh.material as THREE.MeshBasicMaterial).opacity =
          Math.min(1, u * 5) * (1 - Math.max(0, (u - 0.72) / 0.28));
      } else {
        p.vel.multiplyScalar(Math.pow(0.28, dt));
        p.vel.y -= 2.6 * dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        p.mesh.rotation.x += p.rotVel.x * dt;
        p.mesh.rotation.y += p.rotVel.y * dt;
        (p.mesh.material as THREE.MeshBasicMaterial).opacity = 1 - u * u;
      }
    }
  }
}

export { VEGETABLE_LANDMARKS };
