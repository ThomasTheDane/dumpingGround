import * as THREE from 'three';
import { PortalWorld, PortalWorldCallbacks } from '../types';
import { SoundEngine } from '../../audio/soundEngine';
import { createBalanceTextures } from './balanceTextures';
import {
  BALL_RADIUS,
  BEAM_TOP_Y,
  BalanceArenaHandle,
  FOOT_SUPPORT_X,
  HALF_TRACK,
  PLAYER_STAND_X,
  RAIL_GROOVE_Y,
  RAIL_NEUTRAL_Y,
  buildBalanceArena,
  getBeachHeight,
} from './balanceArena';
import { SurvivorPlayerRig, createSurvivorPlayer } from './balanceCharacters';

export type BalancePhase = 'ready' | 'playing' | 'fallen';

export interface BalanceHudSnapshot {
  phase: BalancePhase;
  elapsed: number;
  bestTime: number;
  missionAccomplished: boolean;
  /** Normalized ball position along the balance rail in [-1, 1] */
  ballNorm: number;
  /** Normalized left/right foot heights in [-1, 1] */
  leftFootNorm: number;
  rightFootNorm: number;
  /** Live ocean wind gust strength in [-1, 1] */
  gustNorm: number;
  leftInputDir: -1 | 0 | 1;
  rightInputDir: -1 | 0 | 1;
}

export interface FootBalanceCallbacks extends PortalWorldCallbacks {
  onStateChange?: (snapshot: BalanceHudSnapshot) => void;
  onMissionAccomplished?: () => void;
  onRoundFailed?: (elapsed: number, bestTime: number) => void;
  onPrizeUnlocked?: (elapsed: number, bestTime: number) => void;
}

interface ArenaParticle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
  life: number;
  maxLife: number;
  gravity: number;
}

const TARGET_SECONDS = 30.0;
const FOOT_MAX_OFFSET = 0.22;
const PLAYER_ACCEL = 0.96;
const PLAYER_VEL_DAMP = 6.6;
const GRAVITY_EFF = 4.15;
const BALL_ROLL_DAMP = 0.30;
const DEFAULT_FOV = 42;

const DEFAULT_CAM_AZIMUTH = 0.0;
const DEFAULT_CAM_ELEV = 0.14;
const DEFAULT_CAM_DIST = 4.85;
const CAM_TARGET = new THREE.Vector3(0, 1.24, -0.05);

/**
 * Day 5 Portal World: Survivor Foot-Balance Beam Relay
 * Two-player cooperative 3D balance challenge set on a photorealistic golden-hour Fiji beach.
 * Player 1 (Left: W / S) and Player 2 (Right: Up / Down) delicately coordinate their raised feet
 * against organic muscle drift, ball-weight feedback, and sea-breeze gusts to keep the ball
 * balanced across the narrow wooden rail for 30+ seconds.
 */
export class FootBalanceWorld implements PortalWorld {
  public readonly day = 5;
  public readonly title = 'Foot-Balance Beam';
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;

  private readonly sound: SoundEngine;
  private readonly callbacks: FootBalanceCallbacks;
  private readonly arena: BalanceArenaHandle;
  private readonly leftPlayer: SurvivorPlayerRig;
  private readonly rightPlayer: SurvivorPlayerRig;

  // Game state
  private phase: BalancePhase = 'ready';
  private runTime = 0;
  private bestTime = 0;
  private missionAccomplished = false;
  private prizePendingTimer = -1;
  private celebrationWeight = 0;
  private interactive = false;

  // Foot & beam physics state
  private leftFootY = 0;
  private rightFootY = 0;
  private leftFootVel = 0;
  private rightFootVel = 0;

  // Independent organic muscle drift oscillators + wandered bias for each player
  private driftSeedL = 1.7;
  private driftSeedR = 4.3;
  private driftWanderL = 0;
  private driftWanderR = 0;
  private driftTargetL = 0;
  private driftTargetR = 0;
  private nextDriftSwitchL = 0.8;
  private nextDriftSwitchR = 1.1;

  // Periodic ocean breeze gusts
  private gustStrength = 0;
  private gustTimer = 6.5;
  private gustDuration = 0;
  private gustElapsed = 0;
  private gustDirection = 1;
  private gustPeak = 0;

  // Ball physics state (on-rail + 3D freefall after drop)
  private ballPos = 0;
  private ballVel = 0;
  private ballSpin = 0;
  private readonly ballWorldPos = new THREE.Vector3();
  private readonly ballWorldVel = new THREE.Vector3();
  private ballBounces = 0;
  private lastRollAudioTime = 0;

  // Input state
  private readonly keysHeld = new Set<string>();
  private hudEmitAccum = 0;

  // Orbit camera state (gentle subtle drag to inspect the 3D scene; defaults to ideal 2P side framing)
  private camAzimuth = DEFAULT_CAM_AZIMUTH;
  private camElev = DEFAULT_CAM_ELEV;
  private camDist = DEFAULT_CAM_DIST;
  private draggingCam = false;
  private lastPointerX = 0;
  private lastPointerY = 0;

  // 3D Sand splash & celebration confetti particles
  private readonly particles: ArenaParticle[] = [];
  private readonly sandPuffGeo = new THREE.SphereGeometry(0.03, 6, 6);
  private readonly confettiGeo = new THREE.PlaneGeometry(0.09, 0.13);

  // Reusable scratch vectors
  private readonly tmpLeftFootWorld = new THREE.Vector3();
  private readonly tmpRightFootWorld = new THREE.Vector3();
  private readonly tmpBallLocal = new THREE.Vector3();

  constructor(
    aspect: number,
    renderer: THREE.WebGLRenderer,
    sound: SoundEngine,
    callbacks: FootBalanceCallbacks,
  ) {
    this.sound = sound;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#dfbe9a');
    this.camera = new THREE.PerspectiveCamera(DEFAULT_FOV, aspect, 0.08, 480);

    const textures = createBalanceTextures();
    this.arena = buildBalanceArena(this.scene, renderer, textures);

    this.leftPlayer = createSurvivorPlayer(
      {
        side: -1,
        standX: -PLAYER_STAND_X,
        beamTopY: BEAM_TOP_Y,
        skinMap: textures.skinP1Albedo,
        shirtMap: textures.fabricP1Albedo,
        accentHex: '#d84f34',
        hairHex: '#4f3220',
        hairStyle: 'ponytail',
      },
      textures,
    );
    this.scene.add(this.leftPlayer.root);

    this.rightPlayer = createSurvivorPlayer(
      {
        side: 1,
        standX: PLAYER_STAND_X,
        beamTopY: BEAM_TOP_Y,
        skinMap: textures.skinP2Albedo,
        shirtMap: textures.fabricP2Albedo,
        accentHex: '#1c9693',
        hairHex: '#231b17',
        hairStyle: 'wavy',
      },
      textures,
    );
    this.scene.add(this.rightPlayer.root);

    this.resetRound(false);
    this.resetCameraView();
    this.syncVisuals(0, 0);
  }

  public getDefaultFov(): number {
    return DEFAULT_FOV;
  }

  public getToneMappingExposure(): number {
    return 0.92;
  }

  public getPortalAnchorPose(): { position: THREE.Vector3; target: THREE.Vector3 } {
    const pos = this.computeCameraPosition(DEFAULT_CAM_AZIMUTH, DEFAULT_CAM_ELEV, DEFAULT_CAM_DIST);
    return {
      position: pos,
      target: CAM_TARGET.clone(),
    };
  }

  public getSnapshot(): BalanceHudSnapshot {
    return {
      phase: this.phase,
      elapsed: this.runTime,
      bestTime: this.bestTime,
      missionAccomplished: this.missionAccomplished,
      ballNorm: THREE.MathUtils.clamp(this.ballPos / HALF_TRACK, -1, 1),
      leftFootNorm: THREE.MathUtils.clamp(this.leftFootY / FOOT_MAX_OFFSET, -1, 1),
      rightFootNorm: THREE.MathUtils.clamp(this.rightFootY / FOOT_MAX_OFFSET, -1, 1),
      gustNorm: THREE.MathUtils.clamp(this.gustStrength, -1, 1),
      leftInputDir: this.getLeftInputDir(),
      rightInputDir: this.getRightInputDir(),
    };
  }

  public onEnterWorld(): void {
    this.sound.unlock();
    this.sound.startBeachAmbience();
    this.resetCameraView();
    if (this.phase === 'fallen') {
      this.resetRound(false);
    }
    this.emitHudState();
  }

  public onExitWorld(): void {
    this.keysHeld.clear();
    this.draggingCam = false;
    this.sound.stopBeachAmbience();
  }

  public setInteractive(active: boolean): void {
    this.interactive = active;
    if (!active) {
      this.keysHeld.clear();
      this.draggingCam = false;
    }
  }

  public resize(width: number, height: number): void {
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  public resetCameraView(): void {
    this.camAzimuth = DEFAULT_CAM_AZIMUTH;
    this.camElev = DEFAULT_CAM_ELEV;
    this.camDist = DEFAULT_CAM_DIST;
    this.camera.position.copy(
      this.computeCameraPosition(this.camAzimuth, this.camElev, this.camDist),
    );
    this.camera.lookAt(CAM_TARGET);
  }

  public startChallenge(): void {
    this.sound.unlock();
    if (this.phase === 'playing') return;
    if (this.phase === 'fallen') {
      this.resetRound(true);
      return;
    }
    this.beginActivePlay();
  }

  public resetRound(autoStart = false): void {
    this.phase = 'ready';
    this.runTime = 0;
    this.missionAccomplished = false;
    this.prizePendingTimer = -1;
    this.celebrationWeight = 0;

    this.leftFootY = 0;
    this.rightFootY = 0;
    this.leftFootVel = 0;
    this.rightFootVel = 0;

    // Fresh randomized drift seeds & small random opening bias so every attempt is organic!
    this.driftSeedL = Math.random() * 100;
    this.driftSeedR = Math.random() * 100 + 37;
    this.driftWanderL = (Math.random() - 0.5) * 0.022;
    this.driftWanderR = (Math.random() - 0.5) * 0.022;
    this.driftTargetL = (Math.random() > 0.5 ? 1 : -1) * (0.028 + Math.random() * 0.024);
    this.driftTargetR = (Math.random() > 0.5 ? 1 : -1) * (0.028 + Math.random() * 0.024);
    this.nextDriftSwitchL = 1.0 + Math.random() * 1.2;
    this.nextDriftSwitchR = 1.1 + Math.random() * 1.2;

    this.gustStrength = 0;
    this.gustTimer = 5.5 + Math.random() * 3.0;
    this.gustDuration = 0;
    this.gustElapsed = 0;
    this.gustPeak = 0;

    this.ballPos = 0;
    this.ballVel = 0;
    this.ballSpin = 0;
    this.ballBounces = 0;
    this.ballWorldPos.set(0, RAIL_NEUTRAL_Y + RAIL_GROOVE_Y + BALL_RADIUS, 0);
    this.ballWorldVel.set(0, 0, 0);

    this.clearParticles();

    if (autoStart) {
      this.beginActivePlay();
    } else {
      this.emitHudState();
    }
  }

  private beginActivePlay(): void {
    this.phase = 'playing';
    this.runTime = 0;
    this.missionAccomplished = false;
    this.prizePendingTimer = -1;
    // Tiny unpredictable initial roll whisper so players immediately feel the ball come alive
    this.ballVel = (Math.random() > 0.5 ? 1 : -1) * (0.045 + Math.random() * 0.035);
    this.sound.playBalanceStartCue();
    this.emitHudState();
  }

  private getLeftInputDir(): -1 | 0 | 1 {
    const up = this.keysHeld.has('KeyW');
    const down = this.keysHeld.has('KeyS');
    if (up && !down) return 1;
    if (down && !up) return -1;
    return 0;
  }

  private getRightInputDir(): -1 | 0 | 1 {
    const up = this.keysHeld.has('ArrowUp');
    const down = this.keysHeld.has('ArrowDown');
    if (up && !down) return 1;
    if (down && !up) return -1;
    return 0;
  }

  private computeCameraPosition(azimuth: number, elev: number, dist: number): THREE.Vector3 {
    const cosE = Math.cos(elev);
    return new THREE.Vector3(
      CAM_TARGET.x + Math.sin(azimuth) * cosE * dist,
      CAM_TARGET.y + Math.sin(elev) * dist,
      CAM_TARGET.z + Math.cos(azimuth) * cosE * dist,
    );
  }

  public onPointerDown(e: PointerEvent, dom: HTMLCanvasElement): void {
    if (!this.interactive) return;
    this.sound.unlock();
    if (e.button === 0) {
      this.draggingCam = true;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      dom.setPointerCapture(e.pointerId);
      this.callbacks.onCursorChange('grabbing');
    }
  }

  public onPointerMove(e: PointerEvent, _dom: HTMLCanvasElement): void {
    if (!this.interactive || !this.draggingCam) return;
    const dx = e.clientX - this.lastPointerX;
    const dy = e.clientY - this.lastPointerY;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;

    // Gentle constrained orbit so the 2P side-by-side playfield always stays readable
    this.camAzimuth = THREE.MathUtils.clamp(this.camAzimuth - dx * 0.0045, -0.78, 0.78);
    this.camElev = THREE.MathUtils.clamp(this.camElev + dy * 0.0038, -0.02, 0.52);
  }

  public onPointerUp(e: PointerEvent, dom: HTMLCanvasElement): void {
    if (this.draggingCam) {
      this.draggingCam = false;
      if (dom.hasPointerCapture(e.pointerId)) {
        dom.releasePointerCapture(e.pointerId);
      }
      this.callbacks.onCursorChange('default');
    }
  }

  public onWheel(e: WheelEvent): void {
    if (!this.interactive) return;
    this.camDist = THREE.MathUtils.clamp(this.camDist + e.deltaY * 0.0025, 3.2, 6.8);
  }

  public onKeyDown(e: KeyboardEvent): void {
    if (!this.interactive) return;
    this.sound.unlock();

    const code = e.code;
    const keyLower = e.key.toLowerCase();

    // Prevent browser scrolling on ArrowUp / ArrowDown / Space
    if (code === 'ArrowUp' || code === 'ArrowDown' || code === 'Space') {
      e.preventDefault();
    }

    if (code === 'KeyR' && !e.repeat) {
      this.resetCameraView();
      this.callbacks.onToast?.('Camera view reset');
      return;
    }

    const isControlKey =
      code === 'KeyW' ||
      code === 'KeyS' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      keyLower === 'w' ||
      keyLower === 's';

    if (code === 'KeyW' || keyLower === 'w') this.keysHeld.add('KeyW');
    if (code === 'KeyS' || keyLower === 's') this.keysHeld.add('KeyS');
    if (code === 'ArrowUp') this.keysHeld.add('ArrowUp');
    if (code === 'ArrowDown') this.keysHeld.add('ArrowDown');

    if (this.phase === 'ready' && (isControlKey || code === 'Space') && !e.repeat) {
      this.beginActivePlay();
    } else if (this.phase === 'fallen' && code === 'Space' && !e.repeat && this.prizePendingTimer < 0) {
      this.resetRound(true);
    }
  }

  public onKeyUp(e: KeyboardEvent): void {
    const code = e.code;
    const keyLower = e.key.toLowerCase();
    if (code === 'KeyW' || keyLower === 'w') this.keysHeld.delete('KeyW');
    if (code === 'KeyS' || keyLower === 's') this.keysHeld.delete('KeyS');
    if (code === 'ArrowUp') this.keysHeld.delete('ArrowUp');
    if (code === 'ArrowDown') this.keysHeld.delete('ArrowDown');
  }

  public onWindowBlur(): void {
    this.keysHeld.clear();
    this.draggingCam = false;
  }

  public update(dt: number, elapsed: number): void {
    const clampedDt = Math.min(dt, 0.04);

    // Smooth camera position update
    const desiredCam = this.computeCameraPosition(this.camAzimuth, this.camElev, this.camDist);
    this.camera.position.lerp(desiredCam, Math.min(1, clampedDt * 10));
    this.camera.lookAt(CAM_TARGET);

    if (this.phase === 'playing') {
      this.stepPlayingPhysics(clampedDt, elapsed);
    } else if (this.phase === 'fallen') {
      this.stepFallenPhysics(clampedDt);
    } else {
      // Gentle idle living sway while poised in ready state (also visible live through Day 5 portal!)
      this.leftFootY = Math.sin(elapsed * 1.1) * 0.01;
      this.rightFootY = Math.sin(elapsed * 1.1 + 0.5) * 0.01;
      this.ballPos = Math.sin(elapsed * 0.85) * 0.05;
      this.ballSpin = -this.ballPos / BALL_RADIUS;
      this.gustStrength = Math.sin(elapsed * 0.5) * 0.08;
    }

    // Update celebration arm lift smoothing
    const targetCeleb = this.missionAccomplished && this.phase === 'fallen' ? 1 : this.missionAccomplished ? 0.16 : 0;
    this.celebrationWeight += (targetCeleb - this.celebrationWeight) * Math.min(1, clampedDt * 4.2);

    this.syncVisuals(clampedDt, elapsed);
    this.updateParticles(clampedDt);
    this.arena.update(elapsed, clampedDt, this.gustStrength, this.camera.position);

    // Emit HUD state smoothly (~30Hz during gameplay so timer & balance gauge feel butter-smooth)
    this.hudEmitAccum += clampedDt;
    if (this.hudEmitAccum >= 0.032) {
      this.hudEmitAccum = 0;
      this.emitHudState();
    }
  }

  private stepPlayingPhysics(dt: number, elapsed: number): void {
    this.runTime += dt;
    if (this.runTime > this.bestTime) {
      this.bestTime = this.runTime;
    }

    // Check 30-second Mission Accomplished milestone (continue seamlessly into endless mode!)
    if (!this.missionAccomplished && this.runTime >= TARGET_SECONDS) {
      this.missionAccomplished = true;
      this.sound.playBalanceMilestone();
      this.spawnCelebrationConfetti(42, false);
      this.callbacks.onMissionAccomplished?.();
      this.callbacks.onCompleted?.();
      this.emitHudState();
    }

    // Smooth opening ramp-in (0.65s) + progressive Survivor endurance intensity scaling!
    // Tuned so reaching 30.0s genuinely takes teamwork & focus (usually 2-5 tries to master!).
    const warmup = THREE.MathUtils.smoothstep(this.runTime, 0.0, 0.75);
    const difficultyScale = 1.0 + Math.min(0.75, (this.runTime / 30.0) * 0.38 + Math.max(0, this.runTime - 30) * 0.016);

    // 1. Update independent organic random-walk muscle drift for both players
    this.nextDriftSwitchL -= dt;
    if (this.nextDriftSwitchL <= 0) {
      this.nextDriftSwitchL = 1.0 + Math.random() * 1.6;
      // Bias slightly away from current wander so players experience shifting pulls both up & down
      const flip = this.driftTargetL >= 0 ? -1 : 1;
      const dir = Math.random() < 0.72 ? flip : -flip;
      this.driftTargetL = dir * (0.030 + Math.random() * 0.034) * difficultyScale;
    }
    this.nextDriftSwitchR -= dt;
    if (this.nextDriftSwitchR <= 0) {
      this.nextDriftSwitchR = 1.0 + Math.random() * 1.6;
      const flip = this.driftTargetR >= 0 ? -1 : 1;
      const dir = Math.random() < 0.72 ? flip : -flip;
      this.driftTargetR = dir * (0.030 + Math.random() * 0.034) * difficultyScale;
    }

    this.driftWanderL += (this.driftTargetL - this.driftWanderL) * Math.min(1, dt * 1.7);
    this.driftWanderR += (this.driftTargetR - this.driftWanderR) * Math.min(1, dt * 1.7);

    // Multi-harmonic organic leg tremor & drift velocity (in m/s)
    const harmonicL =
      (Math.sin(elapsed * 1.32 + this.driftSeedL) * 0.019 +
        Math.sin(elapsed * 2.65 + this.driftSeedL * 1.7) * 0.011 +
        Math.cos(elapsed * 4.2 + this.driftSeedL * 0.6) * 0.006) *
      difficultyScale;

    const harmonicR =
      (Math.sin(elapsed * 1.44 + this.driftSeedR) * 0.019 +
        Math.sin(elapsed * 2.88 + this.driftSeedR * 1.3) * 0.011 +
        Math.cos(elapsed * 3.95 + this.driftSeedR * 0.9) * 0.006) *
      difficultyScale;

    // Realistic physical ball-weight sag: when the ball rolls toward a player's side,
    // its weight subtly pulls that player's raised foot downward unless they lift to catch it!
    const ballNorm = THREE.MathUtils.clamp(this.ballPos / HALF_TRACK, -1, 1);
    const leftLoadRatio = (1 - ballNorm) * 0.5; // 1.0 when ball at left end, 0.0 at right end
    const rightLoadRatio = (1 + ballNorm) * 0.5;
    const weightSagL = -(leftLoadRatio - 0.5) * 0.056 * difficultyScale;
    const weightSagR = -(rightLoadRatio - 0.5) * 0.056 * difficultyScale;

    // Gentle fatigue gravity sag when holding foot very high
    const fatigueSagL = -Math.max(0, this.leftFootY) * 0.11 * difficultyScale;
    const fatigueSagR = -Math.max(0, this.rightFootY) * 0.11 * difficultyScale;

    const totalDriftVelL = (this.driftWanderL + harmonicL + weightSagL + fatigueSagL) * warmup;
    const totalDriftVelR = (this.driftWanderR + harmonicR + weightSagR + fatigueSagR) * warmup;

    // 2. Player manual light controls (W/S for Left, Up/Down for Right)
    const inputL = this.getLeftInputDir();
    const inputR = this.getRightInputDir();

    this.leftFootVel += (inputL * PLAYER_ACCEL - this.leftFootVel * PLAYER_VEL_DAMP) * dt;
    this.rightFootVel += (inputR * PLAYER_ACCEL - this.rightFootVel * PLAYER_VEL_DAMP) * dt;

    this.leftFootY = THREE.MathUtils.clamp(
      this.leftFootY + (this.leftFootVel + totalDriftVelL) * dt,
      -FOOT_MAX_OFFSET,
      FOOT_MAX_OFFSET,
    );
    this.rightFootY = THREE.MathUtils.clamp(
      this.rightFootY + (this.rightFootVel + totalDriftVelR) * dt,
      -FOOT_MAX_OFFSET,
      FOOT_MAX_OFFSET,
    );

    // Prevent velocity windup against upper/lower anatomical ankle bounds
    if (Math.abs(this.leftFootY) >= FOOT_MAX_OFFSET - 0.0005 && Math.sign(this.leftFootVel) === Math.sign(this.leftFootY)) {
      this.leftFootVel = 0;
    }
    if (Math.abs(this.rightFootY) >= FOOT_MAX_OFFSET - 0.0005 && Math.sign(this.rightFootVel) === Math.sign(this.rightFootY)) {
      this.rightFootVel = 0;
    }

    // 3. Periodic coastal sea-breeze gusts (starting after ~5.5s, visible on palms & flags!)
    if (this.gustDuration > 0) {
      this.gustElapsed += dt;
      const u = this.gustElapsed / this.gustDuration;
      if (u >= 1) {
        this.gustDuration = 0;
        this.gustStrength = 0;
        this.gustTimer = Math.max(2.6, 5.2 - this.runTime * 0.05) + Math.random() * 2.8;
      } else {
        this.gustStrength = Math.sin(u * Math.PI) * this.gustDirection * this.gustPeak;
      }
    } else {
      this.gustStrength *= Math.max(0, 1 - dt * 4);
      this.gustTimer -= dt;
      if (this.gustTimer <= 0 && this.runTime > 4.5) {
        this.gustDuration = 2.0 + Math.random() * 1.2;
        this.gustElapsed = 0;
        // Gently nudge away from dead-center to create teamwork moments
        this.gustDirection = Math.random() > 0.5 ? 1 : -1;
        this.gustPeak = Math.min(0.88, (0.34 + Math.random() * 0.24) * difficultyScale);
        this.sound.playOceanGust(this.gustPeak);
      }
    }

    // 4. Rolling solid-sphere physics along the tilted wooden groove rail
    const railTilt = Math.atan2(this.rightFootY - this.leftFootY, FOOT_SUPPORT_X * 2);
    const gravityAccel = -GRAVITY_EFF * Math.sin(railTilt);
    const windAccel = this.gustStrength * 0.26;
    // Slight wooden groove micro-unevenness so dead-level stillness gently breathes
    const woodMicroBump = Math.sin(this.ballPos * 9.5 + this.driftSeedL) * 0.030 * warmup;
    const totalBallAccel = gravityAccel + windAccel + woodMicroBump - this.ballVel * BALL_ROLL_DAMP;

    this.ballVel += totalBallAccel * dt;
    this.ballPos += this.ballVel * dt;
    this.ballSpin -= (this.ballVel * dt) / BALL_RADIUS;

    // Subtle wooden rolling sound feedback when ball picks up noticeable speed
    const speed = Math.abs(this.ballVel);
    if (speed > 0.24 && elapsed - this.lastRollAudioTime > 0.24) {
      this.lastRollAudioTime = elapsed;
      this.sound.playWoodBallRoll(Math.min(1, speed / 1.35));
    }

    // 5. Check edge drop-off!
    if (Math.abs(this.ballPos) > HALF_TRACK) {
      this.triggerBallDrop(railTilt);
    }
  }

  private triggerBallDrop(railTilt: number): void {
    this.phase = 'fallen';
    this.ballBounces = 0;

    // Compute exact world launch position and velocity off the wooden rail edge
    const cosT = Math.cos(railTilt);
    const sinT = Math.sin(railTilt);
    const railCenterY = RAIL_NEUTRAL_Y + (this.leftFootY + this.rightFootY) * 0.5;
    const localY = RAIL_GROOVE_Y + BALL_RADIUS;

    this.ballWorldPos.set(
      this.ballPos * cosT - localY * sinT,
      railCenterY + this.ballPos * sinT + localY * cosT,
      0,
    );

    const sideSign = Math.sign(this.ballPos) || 1;
    const launchSpeed = Math.max(0.65, Math.abs(this.ballVel) * 1.15);
    this.ballWorldVel.set(
      sideSign * launchSpeed * cosT,
      sideSign * launchSpeed * sinT - 0.35,
      (Math.random() - 0.5) * 0.25,
    );

    this.sound.playBallDropOff();
    this.emitHudState();

    if (this.missionAccomplished) {
      // They crossed 30s and just finished their endurance run — reveal the steamy romance novel prize!
      this.prizePendingTimer = 0.55;
      this.spawnCelebrationConfetti(72, true);
    } else {
      // Fell before 30s — show quick retry card after ball starts tumbling
      window.setTimeout(() => {
        if (this.phase === 'fallen' && !this.missionAccomplished) {
          this.callbacks.onRoundFailed?.(this.runTime, this.bestTime);
        }
      }, 480);
    }
  }

  private stepFallenPhysics(dt: number): void {
    // Ball tumbles through the air and bounces onto the coral sand
    this.ballWorldVel.y -= 9.81 * dt;
    this.ballWorldPos.addScaledVector(this.ballWorldVel, dt);
    this.ballSpin -= (this.ballWorldVel.x * dt) / BALL_RADIUS;

    const floorY = getBeachHeight(this.ballWorldPos.x, this.ballWorldPos.z) + BALL_RADIUS;
    if (this.ballWorldPos.y <= floorY) {
      this.ballWorldPos.y = floorY;
      const impactSpeed = Math.abs(this.ballWorldVel.y);
      if (impactSpeed > 0.45 && this.ballBounces < 3) {
        this.ballBounces++;
        this.ballWorldVel.y = impactSpeed * 0.34;
        this.ballWorldVel.x *= 0.62;
        this.ballWorldVel.z *= 0.62;
        this.sound.playBallSandThud(Math.min(1, impactSpeed / 4.2));
        this.spawnSandPuff(this.ballWorldPos.x, floorY - BALL_RADIUS + 0.02, this.ballWorldPos.z, impactSpeed);
      } else {
        this.ballWorldVel.y = 0;
        this.ballWorldVel.x *= Math.max(0, 1 - dt * 5.2);
        this.ballWorldVel.z *= Math.max(0, 1 - dt * 5.2);
      }
    }

    // Gentle relaxation of the wooden rail after the ball drops
    this.leftFootY *= Math.max(0, 1 - dt * 2.2);
    this.rightFootY *= Math.max(0, 1 - dt * 2.2);
    this.gustStrength *= Math.max(0, 1 - dt * 2.5);

    if (this.prizePendingTimer >= 0) {
      this.prizePendingTimer -= dt;
      if (this.prizePendingTimer < 0) {
        this.sound.playBalancePrize();
        this.callbacks.onPrizeUnlocked?.(this.runTime, this.bestTime);
      }
    }
  }

  private syncVisuals(_dt: number, elapsed: number): void {
    const railTilt = Math.atan2(this.rightFootY - this.leftFootY, FOOT_SUPPORT_X * 2);
    const railCenterY = RAIL_NEUTRAL_Y + (this.leftFootY + this.rightFootY) * 0.5;

    this.arena.railGroup.position.set(0, railCenterY, 0);
    this.arena.railGroup.rotation.z = railTilt;

    // Exact world coordinates of the rail's underside foot-cradle pads
    const cosT = Math.cos(railTilt);
    const sinT = Math.sin(railTilt);
    this.tmpLeftFootWorld.set(
      -FOOT_SUPPORT_X * cosT,
      railCenterY - FOOT_SUPPORT_X * sinT,
      0,
    );
    this.tmpRightFootWorld.set(
      FOOT_SUPPORT_X * cosT,
      railCenterY + FOOT_SUPPORT_X * sinT,
      0,
    );

    if (this.phase !== 'fallen') {
      // Position ball cleanly nestled inside the carved wooden groove
      this.tmpBallLocal.set(this.ballPos, RAIL_GROOVE_Y + BALL_RADIUS, 0);
      this.ballWorldPos.set(
        this.tmpBallLocal.x * cosT - this.tmpBallLocal.y * sinT,
        railCenterY + this.tmpBallLocal.x * sinT + this.tmpBallLocal.y * cosT,
        0,
      );
    }

    this.arena.ballMesh.position.copy(this.ballWorldPos);
    this.arena.ballMesh.rotation.set(0.18, 0.35, this.ballSpin);

    // Pulse warm danger glow on left/right rail end trim when ball nears drop-off
    const edgePulse = 0.55 + 0.45 * Math.sin(elapsed * 14);
    const leftDanger =
      this.phase === 'playing'
        ? THREE.MathUtils.smoothstep(-this.ballPos, HALF_TRACK * 0.62, HALF_TRACK * 0.96)
        : 0;
    const rightDanger =
      this.phase === 'playing'
        ? THREE.MathUtils.smoothstep(this.ballPos, HALF_TRACK * 0.62, HALF_TRACK * 0.96)
        : 0;
    this.arena.railLeftWarningMat.emissiveIntensity = leftDanger * 1.8 * edgePulse;
    this.arena.railRightWarningMat.emissiveIntensity = rightDanger * 1.8 * edgePulse;

    // Subtle muscle tremor intensity rises with effort and elapsed endurance time
    const fatigueFactor = this.phase === 'playing' ? Math.min(1.4, 0.35 + this.runTime / 32) : 0.08;
    const tremorL = Math.sin(elapsed * 13.4 + this.driftSeedL) * 0.5 * fatigueFactor;
    const tremorR = Math.sin(elapsed * 14.1 + this.driftSeedR) * 0.5 * fatigueFactor;

    const droppedNotWon = this.phase === 'fallen' && !this.missionAccomplished;

    this.leftPlayer.updatePose(
      this.tmpLeftFootWorld,
      this.ballWorldPos,
      railTilt,
      this.getLeftInputDir() * 0.8 + this.leftFootVel * 1.5,
      tremorL,
      elapsed,
      this.celebrationWeight,
      droppedNotWon,
    );

    this.rightPlayer.updatePose(
      this.tmpRightFootWorld,
      this.ballWorldPos,
      railTilt,
      this.getRightInputDir() * 0.8 + this.rightFootVel * 1.5,
      tremorR,
      elapsed,
      this.celebrationWeight,
      droppedNotWon,
    );
  }

  private spawnSandPuff(x: number, y: number, z: number, impactSpeed: number): void {
    const count = Math.min(20, Math.max(8, Math.round(impactSpeed * 4.5)));
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? '#e6cfa7' : '#d5b98c',
        roughness: 0.95,
        transparent: true,
        opacity: 0.85,
      });
      const mesh = new THREE.Mesh(this.sandPuffGeo, mat);
      const scale = 0.55 + Math.random() * 0.95;
      mesh.scale.setScalar(scale);
      mesh.position.set(x + (Math.random() - 0.5) * 0.14, y + 0.02, z + (Math.random() - 0.5) * 0.14);
      this.scene.add(mesh);

      const ang = Math.random() * Math.PI * 2;
      const spd = (0.45 + Math.random() * 1.1) * Math.min(1.3, impactSpeed * 0.35);
      this.particles.push({
        mesh,
        vel: new THREE.Vector3(Math.cos(ang) * spd, 0.75 + Math.random() * 1.35, Math.sin(ang) * spd),
        rotVel: new THREE.Vector3(Math.random() * 4, Math.random() * 4, Math.random() * 4),
        life: 0,
        maxLife: 0.55 + Math.random() * 0.45,
        gravity: 4.8,
      });
    }
  }

  private spawnCelebrationConfetti(count: number, romanticPalette: boolean): void {
    const palette = romanticPalette
      ? ['#f7b538', '#e65c7b', '#ff8fa3', '#ffe599', '#d94f34', '#fff0d6']
      : ['#ffd166', '#ff9f1c', '#2ec4b6', '#ff6b6b', '#fff3b0'];

    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: palette[i % palette.length],
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.95,
      });
      const mesh = new THREE.Mesh(this.confettiGeo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * 2.8,
        1.55 + Math.random() * 1.2,
        (Math.random() - 0.5) * 1.1,
      );
      this.scene.add(mesh);

      this.particles.push({
        mesh,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 2.4,
          1.4 + Math.random() * 2.4,
          (Math.random() - 0.5) * 1.6,
        ),
        rotVel: new THREE.Vector3(
          (Math.random() - 0.5) * 9,
          (Math.random() - 0.5) * 9,
          (Math.random() - 0.5) * 9,
        ),
        life: 0,
        maxLife: 2.2 + Math.random() * 1.5,
        gravity: 1.55,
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
      p.vel.x *= Math.max(0, 1 - dt * 0.9);
      p.vel.z *= Math.max(0, 1 - dt * 0.9);
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      p.mesh.rotation.z += p.rotVel.z * dt;
      const mat = p.mesh.material as THREE.Material & { opacity: number };
      const u = p.life / p.maxLife;
      mat.opacity = u > 0.65 ? Math.max(0, 1 - (u - 0.65) / 0.35) : 0.95;
    }
  }

  private clearParticles(): void {
    for (const p of this.particles) {
      this.scene.remove(p.mesh);
      (p.mesh.material as THREE.Material).dispose();
    }
    this.particles.length = 0;
  }

  private emitHudState(): void {
    this.callbacks.onStateChange?.(this.getSnapshot());
  }
}
