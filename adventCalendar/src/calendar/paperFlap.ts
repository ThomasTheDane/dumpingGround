import * as THREE from 'three';
import { AdventDayConfig, FLAP_HEIGHT, FLAP_WIDTH } from './calendarConfig';

const SEG_X = 32;
const SEG_Y = 26;

interface PerforationBridge {
  /** Normalized progress threshold (0..1) along the tear path where this tooth snaps */
  t: number;
  /** Local flap UV where the bridge sits (top, right, bottom, or final left edge) */
  u: number;
  v: number;
  torn: boolean;
}

export interface TearSnapEvent {
  worldPosition: THREE.Vector3;
  edgeNormal: THREE.Vector3;
  intensity: number;
  cardColor: string;
  portalColor: string;
}

/** Deterministic pseudo-random helper */
function seeded(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Interactive 3D cardstock flap with real-time cylindrical page-curl deformation,
 * discrete snapping perforation bridges, jagged raw-paper deckled core teeth,
 * permanent crease memory when partially torn, and aerodynamic tear-off flutter
 * once fully ripped open so neighboring portals are never obscured.
 */
export class PaperFlap {
  public readonly config: AdventDayConfig;
  public readonly root: THREE.Group;
  public readonly hitMesh: THREE.Mesh;
  public readonly frontMesh: THREE.Mesh;
  public readonly backMesh: THREE.Mesh;

  private readonly paperGroup: THREE.Group;
  private readonly frontGeo: THREE.BufferGeometry;
  private readonly backGeo: THREE.BufferGeometry;
  private readonly frontMat: THREE.MeshStandardMaterial;
  private readonly backMat: THREE.MeshStandardMaterial;
  private readonly baseU: Float32Array;
  private readonly baseV: Float32Array;
  private readonly edgeJaggedX: Float32Array;
  private readonly edgeJaggedY: Float32Array;
  private readonly shadowMesh: THREE.Mesh;
  private readonly shadowMat: THREE.MeshBasicMaterial;
  private readonly tornRimMesh: THREE.Mesh;
  private readonly tornRimMat: THREE.MeshStandardMaterial;

  private readonly bridges: PerforationBridge[] = [];

  /** Current visual peel amount: 0 = flat closed, ~0.12 = hover peek, 0..1.05 = cylindrical tear roll */
  private peel = 0;
  private peelVelocity = 0;
  private targetPeel = 0;
  /** Highest tear progress ever achieved (0..1) — models permanent perforation tearing & paper crease memory */
  private maxTorn = 0;
  /** Dynamic curl axis tilt (-0.42..+0.42 rad) determined by where the user pulls vertically */
  private curlAngle = -0.18;
  private targetCurlAngle = -0.18;
  /** Brief damped elastic twang impulse triggered whenever a perforation bridge snaps */
  private snapTwang = 0;
  private snapTwangVel = 0;

  /** Free-falling aerodynamic paper-flutter state after the flap rips cleanly off */
  private detached = false;
  private detachTime = 0;
  private readonly detachVel = new THREE.Vector3();
  private readonly detachRotVel = new THREE.Vector3();

  private isHovered = false;
  private isDragging = false;
  private opened = false;
  private justCompletedOpen = false;
  private lastDragDelta = 0;
  private dirtyGeometry = true;

  public readonly centerX: number;
  public readonly centerY: number;
  public readonly surfaceZ: number;

  constructor(
    config: AdventDayConfig,
    centerX: number,
    centerY: number,
    surfaceZ: number,
    frontTex: THREE.Texture,
    backTex: THREE.Texture,
    bumpTex: THREE.Texture,
    shadowTex: THREE.Texture,
  ) {
    this.config = config;
    this.centerX = centerX;
    this.centerY = centerY;
    this.surfaceZ = surfaceZ;
    this.root = new THREE.Group();
    this.root.position.set(centerX, centerY, surfaceZ);
    this.root.userData.day = config.day;

    this.paperGroup = new THREE.Group();

    const vertCount = (SEG_X + 1) * (SEG_Y + 1);
    this.baseU = new Float32Array(vertCount);
    this.baseV = new Float32Array(vertCount);
    this.edgeJaggedX = new Float32Array(vertCount);
    this.edgeJaggedY = new Float32Array(vertCount);

    const positions = new Float32Array(vertCount * 3);
    const backPositions = new Float32Array(vertCount * 3);
    const frontUvs = new Float32Array(vertCount * 2);
    const backUvs = new Float32Array(vertCount * 2);

    for (let iy = 0; iy <= SEG_Y; iy++) {
      const v = iy / SEG_Y;
      for (let ix = 0; ix <= SEG_X; ix++) {
        const u = ix / SEG_X;
        const idx = iy * (SEG_X + 1) + ix;
        this.baseU[idx] = u;
        this.baseV[idx] = v;

        // Authentic serrated deckled tooth profile along all 4 perforated edges
        const isRight = ix === SEG_X;
        const isLeft = ix === 0;
        const isTop = iy === SEG_Y;
        const isBottom = iy === 0;
        let jx = 0;
        let jy = 0;
        if (isRight) {
          const tooth = Math.sin(iy * 2.5 + config.seed) > 0 ? 1 : -1;
          jx = tooth * (0.009 + seeded(config.seed + iy * 7) * 0.012);
        } else if (isLeft) {
          const tooth = Math.sin(iy * 2.7 + config.seed * 0.7) > 0 ? 1 : -1;
          jx = tooth * (0.008 + seeded(config.seed + iy * 13 + 50) * 0.011);
        }
        if (isTop) {
          const tooth = Math.sin(ix * 2.5 + config.seed * 1.3) > 0 ? 1 : -1;
          jy = tooth * (0.008 + seeded(config.seed + ix * 11) * 0.011);
        } else if (isBottom) {
          const tooth = Math.sin(ix * 2.5 + config.seed * 2.1) > 0 ? 1 : -1;
          jy = tooth * (0.008 + seeded(config.seed + ix * 17) * 0.011);
        }
        this.edgeJaggedX[idx] = jx;
        this.edgeJaggedY[idx] = jy;

        const px = (u - 0.5) * FLAP_WIDTH;
        const py = (v - 0.5) * FLAP_HEIGHT;
        positions[idx * 3] = px;
        positions[idx * 3 + 1] = py;
        positions[idx * 3 + 2] = 0;

        backPositions[idx * 3] = px;
        backPositions[idx * 3 + 1] = py;
        backPositions[idx * 3 + 2] = -0.008;

        frontUvs[idx * 2] = u;
        frontUvs[idx * 2 + 1] = v;
        backUvs[idx * 2] = 1 - u;
        backUvs[idx * 2 + 1] = v;
      }
    }

    const frontIndices: number[] = [];
    const backIndices: number[] = [];
    for (let iy = 0; iy < SEG_Y; iy++) {
      for (let ix = 0; ix < SEG_X; ix++) {
        const a = iy * (SEG_X + 1) + ix;
        const b = a + 1;
        const c = a + (SEG_X + 1);
        const d = c + 1;
        frontIndices.push(a, b, d, a, d, c);
        // Reversed winding for true outward BackSide PBR normals
        backIndices.push(a, d, b, a, c, d);
      }
    }

    this.frontGeo = new THREE.BufferGeometry();
    this.frontGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.frontGeo.setAttribute('uv', new THREE.BufferAttribute(frontUvs, 2));
    this.frontGeo.setIndex(frontIndices);
    this.frontGeo.computeVertexNormals();

    this.backGeo = new THREE.BufferGeometry();
    this.backGeo.setAttribute('position', new THREE.BufferAttribute(backPositions, 3));
    this.backGeo.setAttribute('uv', new THREE.BufferAttribute(backUvs, 2));
    this.backGeo.setIndex(backIndices);
    this.backGeo.computeVertexNormals();

    this.frontMat = new THREE.MeshStandardMaterial({
      map: frontTex,
      bumpMap: bumpTex,
      bumpScale: 0.012,
      roughness: 0.78,
      metalness: config.hasWorld ? 0.14 : 0.08,
      side: THREE.FrontSide,
      transparent: false,
      opacity: 1,
    });

    this.backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      bumpMap: bumpTex,
      bumpScale: 0.018,
      roughness: 0.92,
      metalness: 0.0,
      side: THREE.FrontSide,
      transparent: false,
      opacity: 1,
    });

    this.frontMesh = new THREE.Mesh(this.frontGeo, this.frontMat);
    this.frontMesh.renderOrder = 3;
    this.frontMesh.userData.day = config.day;
    this.frontMesh.userData.role = 'flap';

    this.backMesh = new THREE.Mesh(this.backGeo, this.backMat);
    this.backMesh.renderOrder = 3;
    this.backMesh.userData.day = config.day;
    this.backMesh.userData.role = 'flap';

    this.paperGroup.add(this.frontMesh, this.backMesh);

    // Invisible stable hit-target covering the flap aperture for smooth, forgiving hover & dragging
    const hitGeo = new THREE.PlaneGeometry(FLAP_WIDTH * 1.06, FLAP_HEIGHT * 1.06);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    this.hitMesh = new THREE.Mesh(hitGeo, hitMat);
    this.hitMesh.position.z = 0.015;
    this.hitMesh.userData.day = config.day;
    this.hitMesh.userData.role = 'flap-hit';

    // Soft cast shadow sweeping underneath the curled flap onto the portal border
    const shadowGeo = new THREE.PlaneGeometry(FLAP_WIDTH * 0.72, FLAP_HEIGHT * 1.04);
    this.shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    this.shadowMesh = new THREE.Mesh(shadowGeo, this.shadowMat);
    this.shadowMesh.position.set(0, 0, -0.012);
    this.shadowMesh.renderOrder = 2;

    // Jagged raw cream-white fibrous paper rim left behind around all 4 torn edges of the opening
    this.tornRimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#efe4cf'),
      roughness: 0.96,
      metalness: 0,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.tornRimMesh = this.buildTornRimMesh(config.seed, this.tornRimMat);
    this.tornRimMesh.position.z = -0.008;
    this.tornRimMesh.renderOrder = 2;

    this.root.add(this.tornRimMesh, this.shadowMesh, this.paperGroup, this.hitMesh);
    this.initBridges();
    this.deformMesh(0);
  }

  private buildTornRimMesh(seed: number, mat: THREE.MeshStandardMaterial): THREE.Mesh {
    const hw = FLAP_WIDTH / 2;
    const hh = FLAP_HEIGHT / 2;
    const outer = new THREE.Shape();
    const pad = 0.025;
    outer.moveTo(-hw - pad, -hh - pad);
    outer.lineTo(hw + pad, -hh - pad);
    outer.lineTo(hw + pad, hh + pad);
    outer.lineTo(-hw - pad, hh + pad);
    outer.closePath();

    // Jagged inner torn paper deckle around all 4 perimeter edges
    const hole = new THREE.Path();
    const stepsX = 28;
    const stepsY = 22;
    hole.moveTo(-hw + 0.004, -hh + 0.004);
    // Bottom edge (left -> right)
    for (let i = 1; i <= stepsX; i++) {
      const t = i / stepsX;
      const tooth = (seeded(seed + i * 19.3) - 0.35) * 0.036;
      hole.lineTo(-hw + t * FLAP_WIDTH, -hh - tooth);
    }
    // Right edge (bottom -> top)
    for (let i = 1; i <= stepsY; i++) {
      const t = i / stepsY;
      const tooth = (seeded(seed + i * 29.7 + 100) - 0.35) * 0.04;
      hole.lineTo(hw + tooth, -hh + t * FLAP_HEIGHT);
    }
    // Top edge (right -> left)
    for (let i = 1; i <= stepsX; i++) {
      const t = i / stepsX;
      const tooth = (seeded(seed + i * 23.1 + 200) - 0.35) * 0.036;
      hole.lineTo(hw - t * FLAP_WIDTH, hh + tooth);
    }
    // Left edge (top -> bottom)
    for (let i = 1; i < stepsY; i++) {
      const t = i / stepsY;
      const tooth = (seeded(seed + i * 31.3 + 300) - 0.35) * 0.038;
      hole.lineTo(-hw - tooth, hh - t * FLAP_HEIGHT);
    }
    hole.closePath();
    outer.holes.push(hole);

    const geo = new THREE.ShapeGeometry(outer);
    return new THREE.Mesh(geo, mat);
  }

  private initBridges(): void {
    this.bridges.length = 0;
    const s = this.config.seed;
    // Right edge bridges break early (t = 0.06..0.22)
    for (let i = 0; i < 8; i++) {
      const v = (i + 0.5) / 8;
      const jitter = (seeded(s + i * 3.1) - 0.5) * 0.025;
      this.bridges.push({ t: 0.06 + i * 0.02 + jitter, u: 1, v, torn: false });
    }
    // Top & bottom perforated edges rip progressively across (t = 0.14..0.88)
    for (let i = 0; i < 9; i++) {
      const frac = (i + 0.5) / 9;
      const u = 1 - frac * 0.94;
      this.bridges.push({
        t: 0.14 + frac * 0.72 + (seeded(s + i * 7.7) - 0.5) * 0.03,
        u,
        v: 1,
        torn: false,
      });
      this.bridges.push({
        t: 0.16 + frac * 0.72 + (seeded(s + i * 11.3) - 0.5) * 0.03,
        u,
        v: 0,
        torn: false,
      });
    }
    // Final left perforation edge bridges rip cleanly off right at detach (t = 0.92..1.0)
    for (let i = 0; i < 7; i++) {
      const v = (i + 0.5) / 7;
      this.bridges.push({ t: 0.92 + (i / 7) * 0.08, u: 0, v, torn: false });
    }
  }

  public isOpened(): boolean {
    return this.opened;
  }

  public getPeelAmount(): number {
    return this.peel;
  }

  public getRevealRatio(): number {
    if (this.opened) return 1;
    return Math.min(1, Math.max(0, this.peel / 0.9));
  }

  /** Playful spring corner tug when a user simply clicks instead of dragging */
  public nudgeCorner(): void {
    if (this.opened) return;
    this.peelVelocity += 2.6;
    this.snapTwangVel += 1.4;
    this.dirtyGeometry = true;
  }

  public setHovered(hovered: boolean, localY = 0): void {
    this.isHovered = hovered;
    if (hovered && !this.isDragging && !this.opened) {
      const normV = THREE.MathUtils.clamp(localY / FLAP_HEIGHT + 0.5, 0, 1);
      this.targetCurlAngle = THREE.MathUtils.clamp((0.5 - normV) * 0.65, -0.34, 0.34);
    }
  }

  public startDrag(localY: number): void {
    if (this.opened) return;
    this.isDragging = true;
    const normV = THREE.MathUtils.clamp(localY / FLAP_HEIGHT + 0.5, 0, 1);
    this.targetCurlAngle = THREE.MathUtils.clamp((0.5 - normV) * 0.72, -0.38, 0.38);
    this.lastDragDelta = 0;
  }

  /**
   * Update active drag pull in normalized flap-width units (0 = right edge, 1 = left edge).
   * Returns any discrete perforation-bridge snap events triggered during this step.
   */
  public updateDrag(
    rawPullRatio: number,
    localY: number,
    snapOut: TearSnapEvent[],
  ): { speed: number; tearingFresh: boolean } {
    if (!this.isDragging || this.opened) {
      return { speed: 0, tearingFresh: false };
    }

    const normV = THREE.MathUtils.clamp(localY / FLAP_HEIGHT + 0.5, 0, 1);
    this.targetCurlAngle = THREE.MathUtils.clamp((0.5 - normV) * 0.72, -0.38, 0.38);

    const clampedPull = THREE.MathUtils.clamp(rawPullRatio, 0.03, 1.12);
    const tearingFresh = clampedPull > this.maxTorn + 0.004 && this.maxTorn < 0.99;

    // Slight physical resistance when ripping unbroken cardstock perforation teeth
    let resisted = clampedPull;
    if (tearingFresh) {
      const excess = clampedPull - this.maxTorn;
      const snag = Math.sin(clampedPull * 54) * 0.013;
      resisted = this.maxTorn + excess * 0.88 + snag;
    }

    const delta = resisted - this.targetPeel;
    this.lastDragDelta = delta;
    this.targetPeel = THREE.MathUtils.clamp(resisted, 0.03, 1.12);

    if (this.targetPeel > this.maxTorn) {
      this.maxTorn = Math.min(0.9, this.targetPeel);
      this.checkBridgeSnaps(this.maxTorn, Math.min(1.2, 0.45 + Math.abs(delta) * 14), snapOut);
    }

    // Dragging all the way past 88% rips the final left perforation right off in the user's hand!
    if (this.targetPeel >= 0.88) {
      this.completeOpen(snapOut);
    }

    return { speed: Math.min(1, Math.abs(delta) * 18), tearingFresh };
  }

  public endDrag(snapOut: TearSnapEvent[]): boolean {
    if (!this.isDragging) return false;
    this.isDragging = false;

    if (this.opened) return false;

    // Commit to tearing off if pulled past 50%, or given a brisk leftward flick past 26%
    if (this.peel >= 0.5 || (this.peel >= 0.26 && this.lastDragDelta > 0.04)) {
      this.completeOpen(snapOut);
      return true;
    }

    // Otherwise relax back to a realistic partially-torn dog-eared crease memory!
    return false;
  }

  public completeOpen(snapOut: TearSnapEvent[]): void {
    if (this.opened) return;
    this.opened = true;
    this.isDragging = false;
    this.justCompletedOpen = true;
    this.maxTorn = 1;
    this.targetPeel = 1.05;
    this.peelVelocity = Math.max(this.peelVelocity, 2.8);
    this.checkBridgeSnaps(1.05, 1.1, snapOut);
    this.hitMesh.userData.role = 'portal-hit';

    // Launch free-tumbling aerodynamic paper-flutter detach!
    this.detached = true;
    this.detachTime = 0;
    const flickBoost = Math.min(2.2, Math.max(0, this.lastDragDelta * 18));
    this.detachVel.set(-2.3 - flickBoost, 0.85 + Math.random() * 0.45, 1.85 + Math.random() * 0.45);
    this.detachRotVel.set(
      (Math.random() - 0.5) * 2.2,
      -2.4 - Math.random() * 1.1,
      1.1 + Math.random() * 0.9,
    );
    this.frontMesh.renderOrder = 7;
    this.backMesh.renderOrder = 7;
  }

  /** Consume one-shot flag indicating this flap just finished tearing open */
  public consumeJustOpened(): boolean {
    if (this.justCompletedOpen) {
      this.justCompletedOpen = false;
      return true;
    }
    return false;
  }

  /** Immediately set flap open state (e.g. restored session state) */
  public setOpenedImmediate(): void {
    this.opened = true;
    this.detached = true;
    this.detachTime = 5;
    this.isDragging = false;
    this.maxTorn = 1;
    this.peel = 1.05;
    this.targetPeel = 1.05;
    for (const b of this.bridges) b.torn = true;
    this.hitMesh.userData.role = 'portal-hit';
    this.paperGroup.visible = false;
    this.shadowMat.opacity = 0;
    this.tornRimMat.opacity = 0.92;
  }

  /** Re-seal flap so user can tear it open fresh again */
  public reseal(): void {
    this.opened = false;
    this.detached = false;
    this.detachTime = 0;
    this.isDragging = false;
    this.justCompletedOpen = false;
    this.maxTorn = 0;
    this.peel = 0;
    this.targetPeel = 0;
    this.peelVelocity = 0;
    this.snapTwang = 0;
    this.snapTwangVel = 0;
    this.targetCurlAngle = -0.18;
    this.curlAngle = -0.18;
    for (const b of this.bridges) b.torn = false;
    this.hitMesh.userData.role = 'flap-hit';

    this.paperGroup.visible = true;
    this.paperGroup.position.set(0, 0, 0);
    this.paperGroup.rotation.set(0, 0, 0);
    this.frontMat.transparent = false;
    this.frontMat.opacity = 1;
    this.backMat.transparent = false;
    this.backMat.opacity = 1;
    this.frontMesh.renderOrder = 3;
    this.backMesh.renderOrder = 3;
    this.dirtyGeometry = true;
  }

  private checkBridgeSnaps(threshold: number, intensity: number, snapOut: TearSnapEvent[]): void {
    for (const b of this.bridges) {
      if (!b.torn && b.t <= threshold) {
        b.torn = true;
        this.snapTwangVel += (0.9 + Math.random() * 0.5) * intensity;

        const worldPos = new THREE.Vector3(
          this.centerX + (b.u - 0.5) * FLAP_WIDTH,
          this.centerY + (b.v - 0.5) * FLAP_HEIGHT,
          this.surfaceZ + 0.03,
        );
        const edgeNormal = new THREE.Vector3(
          b.u === 1 ? 1 : b.u === 0 ? -1 : (Math.random() - 0.5) * 0.5,
          b.v === 1 ? 1 : b.v === 0 ? -1 : (Math.random() - 0.5) * 0.4,
          0.85,
        ).normalize();

        snapOut.push({
          worldPosition: worldPos,
          edgeNormal,
          intensity,
          cardColor: this.config.cardColor,
          portalColor: this.config.portalPrimary,
        });
      }
    }
  }

  public update(dt: number, elapsed: number): void {
    // Handle aerodynamic tumbling fall after ripping completely free
    if (this.detached) {
      this.tornRimMat.opacity = 0.94;
      this.shadowMat.opacity = Math.max(0, this.shadowMat.opacity - dt * 5);

      if (!this.paperGroup.visible) return;

      this.detachTime += dt;
      // Finish curling the scrap as it peels free
      if (this.peel < 1.05) {
        this.peel = Math.min(1.05, this.peel + dt * 3.8);
        this.deformMesh(elapsed);
      }

      // Aerodynamic paper air drag + lateral leaf-like sway + gravity
      this.detachVel.x *= Math.pow(0.42, dt);
      this.detachVel.z *= Math.pow(0.46, dt);
      this.detachVel.y -= 5.4 * dt;
      this.paperGroup.position.x += (this.detachVel.x + Math.sin(this.detachTime * 6.5) * 0.65) * dt;
      this.paperGroup.position.y += this.detachVel.y * dt;
      this.paperGroup.position.z += this.detachVel.z * dt;

      this.paperGroup.rotation.x += this.detachRotVel.x * dt;
      this.paperGroup.rotation.y += this.detachRotVel.y * dt;
      this.paperGroup.rotation.z += this.detachRotVel.z * dt;

      if (this.detachTime > 0.62) {
        const alpha = 1 - THREE.MathUtils.smoothstep(this.detachTime, 0.62, 1.28);
        this.frontMat.transparent = true;
        this.backMat.transparent = true;
        this.frontMat.opacity = alpha;
        this.backMat.opacity = alpha;
        if (this.detachTime >= 1.28) {
          this.paperGroup.visible = false;
        }
      }
      return;
    }

    // Determine resting target when attached & not actively dragging
    if (!this.isDragging) {
      const creaseRest = this.maxTorn > 0.04 ? Math.min(0.32, this.maxTorn * 0.34) : 0;
      const hoverLift = this.isHovered ? Math.max(0.135, creaseRest + 0.085) : creaseRest;
      // Gentle inviting corner curl exclusively on Day 1 while untouched
      const day1Invite =
        this.config.hasWorld && this.maxTorn < 0.02 && !this.isHovered
          ? 0.055 + 0.032 * (0.5 + 0.5 * Math.sin(elapsed * 2.1))
          : 0;
      this.targetPeel = Math.max(hoverLift, day1Invite);
    }

    // Spring-damper for crisp tactile cardstock elasticity
    const stiffness = this.isDragging ? 145 : 52;
    const damping = this.isDragging ? 18 : 10.5;
    const force = (this.targetPeel - this.peel) * stiffness;
    this.peelVelocity += (force - this.peelVelocity * damping) * dt;
    this.peel += this.peelVelocity * dt;
    if (this.peel < 0) {
      this.peel = 0;
      this.peelVelocity = 0;
    }

    // Damped twang recoil from snapping perforation fibers
    this.snapTwangVel += (-this.snapTwang * 260 - this.snapTwangVel * 14) * dt;
    this.snapTwang += this.snapTwangVel * dt;

    // Smoothly orient curl tilt axis toward drag corner
    const angleDiff = this.targetCurlAngle - this.curlAngle;
    this.curlAngle += angleDiff * Math.min(1, dt * 11);

    const moving =
      Math.abs(this.peelVelocity) > 0.0008 ||
      Math.abs(this.targetPeel - this.peel) > 0.0005 ||
      Math.abs(this.snapTwang) > 0.0005 ||
      Math.abs(angleDiff) > 0.001 ||
      this.dirtyGeometry;

    if (moving) {
      this.deformMesh(elapsed);
      this.dirtyGeometry = false;
    }

    // Exposed jagged white raw-paper core rim fades in progressively as perforations tear
    this.tornRimMat.opacity = THREE.MathUtils.smoothstep(this.maxTorn, 0.04, 0.35) * 0.94;

    const order = this.isDragging ? 6 : 3;
    this.frontMesh.renderOrder = order;
    this.backMesh.renderOrder = order;
  }

  private deformMesh(elapsed: number): void {
    const fPos = this.frontGeo.attributes.position as THREE.BufferAttribute;
    const bPos = this.backGeo.attributes.position as THREE.BufferAttribute;
    const fArr = fPos.array as Float32Array;
    const bArr = bPos.array as Float32Array;

    const w = FLAP_WIDTH;
    const h = FLAP_HEIGHT;
    const hw = w * 0.5;
    const hh = h * 0.5;

    const curlPeel = Math.min(this.peel, 1.05);
    const cosA = Math.cos(this.curlAngle);
    const sinA = Math.sin(this.curlAngle);

    // Tight, realistic cardstock bend radius — tightens slightly when pulling under tension
    const tensionTighten = this.isDragging ? 0.05 : 0;
    const radius = Math.max(0.15, 0.32 - curlPeel * 0.075 - tensionTighten);

    // Distance from leading right corner along angled tear normal
    const maxSpan = w * Math.abs(cosA) + h * Math.abs(sinA) * 0.58;
    const foldTravel = curlPeel * maxSpan * 1.06;

    const count = this.baseU.length;
    const toothAmount = THREE.MathUtils.smoothstep(this.maxTorn, 0.04, 0.35);

    for (let i = 0; i < count; i++) {
      const u = this.baseU[i];
      const v = this.baseV[i];
      const x0 = (u - 0.5) * w + this.edgeJaggedX[i] * toothAmount;
      const y0 = (v - 0.5) * h + this.edgeJaggedY[i] * toothAmount;

      let cx = x0;
      let cy = y0;
      let cz = 0;

      // Measure inward distance from the leading right corner along the curl direction
      const relX = hw - x0;
      const relY = this.curlAngle >= 0 ? y0 + hh : hh - y0;
      const d = relX * cosA + relY * Math.abs(sinA) * 0.58;

      const behind = foldTravel - d;
      if (behind > 0) {
        // Pin left edge softly only while still attached to perforation
        const hingeLock = this.detached ? 1 : THREE.MathUtils.smoothstep(u, 0.0, 0.065);
        const arcDist = behind * hingeLock;
        const maxArc = Math.PI * radius;

        let shiftAlongNormal = 0;
        let liftZ = 0;

        if (arcDist <= maxArc) {
          const theta = arcDist / radius;
          const newAlong = Math.sin(theta) * radius;
          shiftAlongNormal = arcDist - newAlong;
          liftZ = radius * (1 - Math.cos(theta));
        } else {
          const excess = arcDist - maxArc;
          const relaxTilt = 0.16;
          shiftAlongNormal = arcDist + excess * Math.cos(relaxTilt);
          liftZ = 2 * radius - excess * Math.sin(relaxTilt);
        }

        // Subtle elastic snap ripple + flutter while ripping
        const ripple =
          Math.sin(u * 10 - elapsed * 14) *
          (this.snapTwang * 0.034 + Math.min(0.016, Math.abs(this.peelVelocity) * 0.008)) *
          hingeLock *
          THREE.MathUtils.smoothstep(0, 0.3, arcDist);

        const nx = cosA;
        const ny = this.curlAngle >= 0 ? -Math.abs(sinA) * 0.42 : Math.abs(sinA) * 0.42;
        cx = x0 - nx * shiftAlongNormal;
        cy = y0 - ny * shiftAlongNormal;
        cz = liftZ + ripple;
      }

      const baseZ = 0.006;
      fArr[i * 3] = cx;
      fArr[i * 3 + 1] = cy;
      fArr[i * 3 + 2] = cz + baseZ;
    }

    fPos.needsUpdate = true;
    this.frontGeo.computeVertexNormals();
    this.frontGeo.computeBoundingSphere();

    // Offset back cardstock face along true negative front normal for seamless uniform paper thickness
    const fNorm = this.frontGeo.attributes.normal as THREE.BufferAttribute;
    const nArr = fNorm.array as Float32Array;
    const thickness = 0.009;
    for (let i = 0; i < count; i++) {
      const k = i * 3;
      bArr[k] = fArr[k] - nArr[k] * thickness;
      bArr[k + 1] = fArr[k + 1] - nArr[k + 1] * thickness;
      bArr[k + 2] = fArr[k + 2] - nArr[k + 2] * thickness;
    }
    bPos.needsUpdate = true;
    this.backGeo.computeVertexNormals();
    this.backGeo.computeBoundingSphere();

    // Update soft cast shadow under the moving peel crease
    const shadowVis = THREE.MathUtils.smoothstep(this.peel, 0.02, 0.16) * (this.detached ? 0 : 1);
    this.shadowMat.opacity = shadowVis * 0.72;
    const creaseX = hw - Math.min(w, curlPeel * w * 1.02);
    this.shadowMesh.position.x = creaseX + FLAP_WIDTH * 0.24;
    this.shadowMesh.rotation.z = this.curlAngle * 0.35;
  }

  public dispose(): void {
    this.frontGeo.dispose();
    this.backGeo.dispose();
    this.hitMesh.geometry.dispose();
    this.shadowMesh.geometry.dispose();
    this.tornRimMesh.geometry.dispose();
    this.frontMat.dispose();
    this.backMat.dispose();
    (this.hitMesh.material as THREE.Material).dispose();
    this.shadowMat.dispose();
    this.tornRimMat.dispose();
  }
}
