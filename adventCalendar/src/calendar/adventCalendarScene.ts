import * as THREE from 'three';
import {
  AdventDayConfig,
  BOARD_DEPTH,
  BOARD_HEIGHT,
  BOARD_WIDTH,
  FLAP_HEIGHT,
  FLAP_WIDTH,
  ODD_DAYS,
  getFlapCenter,
} from './calendarConfig';
import {
  createBoardFrontTexture,
  createFlapBackTexture,
  createFlapFrontTexture,
  createFlapShadowTexture,
  createPaperBumpTexture,
  createSoftGlowSpriteTexture,
} from './calendarTextures';
import { PaperFlap, TearSnapEvent } from './paperFlap';
import { createLivePortalMaterial, createMysteryPortalMaterial } from './portalShaders';
import { SoundEngine } from '../audio/soundEngine';

interface PaperScrap {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
  life: number;
  maxLife: number;
  isSpark: boolean;
}

export interface CalendarCallbacks {
  onCursorChange: (cursor: 'default' | 'grab' | 'grabbing' | 'pointer') => void;
  onDayOpened: (cfg: AdventDayConfig) => void;
  onPortalSelected: (cfg: AdventDayConfig) => void;
  onFirstTearStarted: () => void;
  onQuickTapHint?: () => void;
}

/**
 * Full 3D Advent Calendar scene featuring a thick perforated storybook board with
 * 12 real recessed openings (odd days 1..23), tearable curling 3D cardstock flaps,
 * flying paper chad & ember particles, and live/parallax 3D portals behind every window.
 */
export class AdventCalendarScene {
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly flaps = new Map<number, PaperFlap>();

  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();
  private readonly dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -BOARD_DEPTH / 2);
  private readonly hitTargets: THREE.Object3D[] = [];
  private readonly livePortalMats = new Map<number, THREE.ShaderMaterial>();
  private readonly mysteryMats = new Map<number, THREE.ShaderMaterial>();
  private readonly portalLights = new Map<number, THREE.PointLight>();
  private readonly boardGroup: THREE.Group;

  private readonly scrapGeo = new THREE.PlaneGeometry(0.055, 0.028);
  private readonly sparkGeo = new THREE.SphereGeometry(0.016, 6, 6);
  private readonly scraps: PaperScrap[] = [];
  private readonly snowPoints: THREE.Points;

  private readonly sound: SoundEngine;
  private readonly callbacks: CalendarCallbacks;

  private hoveredDay: number | null = null;
  private draggingFlap: PaperFlap | null = null;
  private dragStartX = 0;
  private dragStartPeel = 0;
  private hasTriggeredFirstTear = false;
  private active = true;

  /** Subtle mouse parallax target when viewing the calendar */
  private parallaxX = 0;
  private parallaxY = 0;
  private baseCameraZ = 9.75;

  private readonly sharedBumpTex: THREE.CanvasTexture;
  private readonly sharedShadowTex: THREE.CanvasTexture;

  constructor(
    aspect: number,
    portalRenderTargets: Map<number, THREE.WebGLRenderTarget>,
    sound: SoundEngine,
    callbacks: CalendarCallbacks,
  ) {
    this.sound = sound;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#0c1718');
    this.scene.fog = new THREE.FogExp2('#0c1718', 0.032);

    this.camera = new THREE.PerspectiveCamera(42, aspect, 0.04, 80);
    this.updateResponsiveCameraZ(aspect);
    this.camera.position.set(0, 0.05, this.baseCameraZ);

    this.sharedBumpTex = createPaperBumpTexture();
    this.sharedShadowTex = createFlapShadowTexture();

    // Warm gallery / cozy candlelight lighting so curling paper & gold foil catch gorgeous sheen
    const ambient = new THREE.AmbientLight('#c9d8d4', 0.58);
    this.scene.add(ambient);

    const hemi = new THREE.HemisphereLight('#fff2db', '#132122', 0.72);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#ffecd0', 1.65);
    keyLight.position.set(4.5, 6.2, 8.8);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#7db4c7', 0.75);
    rimLight.position.set(-6.5, 2.5, 5.2);
    this.scene.add(rimLight);

    const bottomFill = new THREE.DirectionalLight('#d9a066', 0.36);
    bottomFill.position.set(0, -5.0, 4.0);
    this.scene.add(bottomFill);

    // Subtle dark wood mantel ledge beneath the standing calendar
    const shelfGeo = new THREE.BoxGeometry(15.5, 0.42, 3.2);
    const shelfMat = new THREE.MeshStandardMaterial({
      color: '#251a14',
      roughness: 0.84,
      metalness: 0.05,
    });
    const shelf = new THREE.Mesh(shelfGeo, shelfMat);
    shelf.position.set(0, -BOARD_HEIGHT / 2 - 0.25, -0.35);
    this.scene.add(shelf);

    // Warm backdrop vignette panel softly lit behind the calendar
    const backWallGeo = new THREE.PlaneGeometry(34, 22);
    const backWallMat = new THREE.MeshStandardMaterial({
      color: '#101f20',
      roughness: 0.96,
      metalness: 0.0,
    });
    const backWall = new THREE.Mesh(backWallGeo, backWallMat);
    backWall.position.set(0, 0, -2.6);
    this.scene.add(backWall);

    this.boardGroup = new THREE.Group();
    this.scene.add(this.boardGroup);

    // Create the extruded calendar board with 12 real rectangular recessed holes!
    this.buildExtrudedBoard();

    // Build all 12 odd-numbered flaps & their recessed portals
    const frontZ = BOARD_DEPTH / 2;
    const portalZ = -BOARD_DEPTH / 2 + 0.015;

    for (const cfg of ODD_DAYS) {
      const { x, y } = getFlapCenter(cfg.col, cfg.row);

      // Portal plane sitting inside the thick cardboard recess
      const portalGeo = new THREE.PlaneGeometry(FLAP_WIDTH + 0.02, FLAP_HEIGHT + 0.02);
      const liveRT = cfg.hasWorld ? portalRenderTargets.get(cfg.day) : undefined;
      let portalMat: THREE.ShaderMaterial;
      if (liveRT) {
        const rimTint = cfg.day === 1 ? '#ff8e33' : cfg.portalPrimary;
        portalMat = createLivePortalMaterial(liveRT, rimTint);
        this.livePortalMats.set(cfg.day, portalMat);
      } else {
        portalMat = createMysteryPortalMaterial(
          cfg.portalPrimary,
          cfg.portalSecondary,
          cfg.portalDeep,
          cfg.seed,
        );
        this.mysteryMats.set(cfg.day, portalMat);
      }
      const portalMesh = new THREE.Mesh(portalGeo, portalMat);
      portalMesh.position.set(x, y, portalZ);
      portalMesh.renderOrder = 1;
      this.boardGroup.add(portalMesh);

      // Warm point light that spills out of the window as the paper flap peels back!
      if (cfg.hasWorld || cfg.day === 11 || cfg.day === 23) {
        const pLight = new THREE.PointLight(cfg.portalPrimary, 0, 3.6, 1.8);
        pLight.position.set(x, y, frontZ + 0.35);
        this.boardGroup.add(pLight);
        this.portalLights.set(cfg.day, pLight);
      }

      // Interactive curling & tearing 3D paper flap
      const fTex = createFlapFrontTexture(cfg);
      const bTex = createFlapBackTexture(cfg);
      const flap = new PaperFlap(
        cfg,
        x,
        y,
        frontZ,
        fTex,
        bTex,
        this.sharedBumpTex,
        this.sharedShadowTex,
      );
      this.boardGroup.add(flap.root);
      this.flaps.set(cfg.day, flap);
      this.hitTargets.push(flap.hitMesh);
    }

    // Soft floating winter dust / snow motes around the calendar
    this.snowPoints = this.buildAmbientSnow();
    this.scene.add(this.snowPoints);
  }

  private buildExtrudedBoard(): void {
    const hw = BOARD_WIDTH / 2;
    const hh = BOARD_HEIGHT / 2;
    const r = 0.22;

    const shape = new THREE.Shape();
    shape.moveTo(-hw + r, -hh);
    shape.lineTo(hw - r, -hh);
    shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
    shape.lineTo(hw, hh - r);
    shape.quadraticCurveTo(hw, hh, hw - r, hh);
    shape.lineTo(-hw + r, hh);
    shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
    shape.lineTo(-hw, -hh + r);
    shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

    // Cut 12 true openings straight through the thick board
    for (const cfg of ODD_DAYS) {
      const { x, y } = getFlapCenter(cfg.col, cfg.row);
      const fw = FLAP_WIDTH / 2;
      const fh = FLAP_HEIGHT / 2;
      const hole = new THREE.Path();
      hole.moveTo(x - fw, y - fh);
      hole.lineTo(x + fw, y - fh);
      hole.lineTo(x + fw, y + fh);
      hole.lineTo(x - fw, y + fh);
      hole.closePath();
      shape.holes.push(hole);
    }

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: BOARD_DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.018,
      bevelSegments: 2,
      curveSegments: 12,
    });
    // Center geometry depth on z = 0
    extrudeGeo.translate(0, 0, -BOARD_DEPTH / 2);

    // Remap front face planar UVs into [0..1] x [0..1] to match our board texture precisely
    const pos = extrudeGeo.attributes.position as THREE.BufferAttribute;
    const uv = extrudeGeo.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      uv.setXY(i, (vx + hw) / BOARD_WIDTH, (vy + hh) / BOARD_HEIGHT);
    }
    uv.needsUpdate = true;

    const frontTex = createBoardFrontTexture();
    const frontMat = new THREE.MeshStandardMaterial({
      map: frontTex,
      bumpMap: this.sharedBumpTex,
      bumpScale: 0.01,
      roughness: 0.8,
      metalness: 0.09,
    });

    // Warm raw kraft/gold-tinted cardboard inner bevel walls inside each hole & outer rim
    const sideMat = new THREE.MeshStandardMaterial({
      color: '#c9b490',
      bumpMap: this.sharedBumpTex,
      bumpScale: 0.025,
      roughness: 0.94,
      metalness: 0.0,
    });

    const boardMesh = new THREE.Mesh(extrudeGeo, [frontMat, sideMat]);
    this.boardGroup.add(boardMesh);

    // Thin rounded brass-gold outer trim lip matching the exact curved corners of the board
    const trimShape = new THREE.Shape();
    const tw = hw + 0.055;
    const th = hh + 0.055;
    const tr = r + 0.055;
    trimShape.moveTo(-tw + tr, -th);
    trimShape.lineTo(tw - tr, -th);
    trimShape.quadraticCurveTo(tw, -th, tw, -th + tr);
    trimShape.lineTo(tw, th - tr);
    trimShape.quadraticCurveTo(tw, th, tw - tr, th);
    trimShape.lineTo(-tw + tr, th);
    trimShape.quadraticCurveTo(-tw, th, -tw, th - tr);
    trimShape.lineTo(-tw, -th + tr);
    trimShape.quadraticCurveTo(-tw, -th, -tw + tr, -th);
    const backBoardGeo = new THREE.ExtrudeGeometry(trimShape, {
      depth: 0.06,
      bevelEnabled: false,
      curveSegments: 12,
    });
    const backBoardMat = new THREE.MeshStandardMaterial({
      color: '#a38142',
      roughness: 0.42,
      metalness: 0.65,
    });
    const backTrim = new THREE.Mesh(backBoardGeo, backBoardMat);
    backTrim.position.z = -BOARD_DEPTH / 2 - 0.07;
    this.boardGroup.add(backTrim);
  }

  private buildAmbientSnow(): THREE.Points {
    const count = 140;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = -1.5 + Math.random() * 8.5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: '#ffefd0',
      map: createSoftGlowSpriteTexture(),
      size: 0.11,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return new THREE.Points(geo, mat);
  }

  public setActive(active: boolean): void {
    this.active = active;
    if (!active) {
      this.draggingFlap = null;
      this.hoveredDay = null;
    }
  }

  public getBaseCameraZ(): number {
    return this.baseCameraZ;
  }

  public updateResponsiveCameraZ(aspect: number): void {
    const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const halfH = (BOARD_HEIGHT * 0.61) / Math.tan(fovRad / 2);
    const halfW = (BOARD_WIDTH * 0.57) / (Math.tan(fovRad / 2) * Math.max(0.55, aspect));
    this.baseCameraZ = Math.max(8.8, Math.max(halfH, halfW));
  }

  public resize(width: number, height: number, dpr: number): void {
    const aspect = width / Math.max(1, height);
    this.camera.aspect = aspect;
    this.updateResponsiveCameraZ(aspect);
    this.camera.updateProjectionMatrix();
    for (const mat of this.livePortalMats.values()) {
      mat.uniforms.uResolution.value.set(width * dpr, height * dpr);
    }
  }

  public setLivePortalZoomFade(fade: number, targetDay?: number): void {
    for (const [day, mat] of this.livePortalMats) {
      mat.uniforms.uZoomFade.value = targetDay === undefined || day === targetDay ? fade : 0;
    }
  }

  public isDayPortalVisible(day: number): boolean {
    const flap = this.flaps.get(day);
    return flap ? flap.getPeelAmount() > 0.004 : false;
  }

  public getDayWorldCenter(day: number): THREE.Vector3 {
    const cfg = ODD_DAYS.find((d) => d.day === day) ?? ODD_DAYS[0];
    const { x, y } = getFlapCenter(cfg.col, cfg.row);
    return new THREE.Vector3(x, y, -BOARD_DEPTH / 2 + 0.02);
  }

  public getOpenedDays(): number[] {
    const list: number[] = [];
    for (const [day, flap] of this.flaps) {
      if (flap.isOpened()) list.push(day);
    }
    return list;
  }

  public restoreOpenedDays(days: number[]): void {
    for (const day of days) {
      const flap = this.flaps.get(day);
      if (flap) flap.setOpenedImmediate();
    }
  }

  public resealAllFlaps(): void {
    for (const flap of this.flaps.values()) {
      flap.reseal();
    }
    this.sound.playPaperRustle(0.55);
  }

  private setPointerFromEvent(e: PointerEvent, dom: HTMLCanvasElement): void {
    const rect = dom.getBoundingClientRect();
    this.pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  public onPointerMove(e: PointerEvent, dom: HTMLCanvasElement): void {
    this.setPointerFromEvent(e, dom);
    this.parallaxX = this.pointerNdc.x * 0.34;
    this.parallaxY = this.pointerNdc.y * 0.22;

    if (!this.active) return;

    if (this.draggingFlap) {
      this.raycaster.setFromCamera(this.pointerNdc, this.camera);
      const hitPt = new THREE.Vector3();
      if (this.raycaster.ray.intersectPlane(this.dragPlane, hitPt)) {
        const dragDistLeft = this.dragStartX - hitPt.x;
        const pullRatio = this.dragStartPeel + dragDistLeft / (FLAP_WIDTH * 0.92);
        const localY = hitPt.y - this.draggingFlap.centerY;
        const snaps: TearSnapEvent[] = [];
        const { speed, tearingFresh } = this.draggingFlap.updateDrag(pullRatio, localY, snaps);

        if (snaps.length > 0) {
          this.handleTearSnaps(snaps);
        } else if (speed > 0.14) {
          this.sound.playPaperRustle(tearingFresh ? speed * 0.95 : speed * 0.45);
        }

        if (this.draggingFlap.consumeJustOpened()) {
          const openedCfg = this.draggingFlap.config;
          this.draggingFlap = null;
          this.sound.playFlapCompleteRip();
          this.callbacks.onCursorChange('pointer');
          this.callbacks.onDayOpened(openedCfg);
        }
      }
      return;
    }

    // Hover raycast across all 12 flaps
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.hitTargets, false);

    let nextDay: number | null = null;
    let nextLocalY = 0;
    if (hits.length > 0) {
      const day = hits[0].object.userData.day as number;
      nextDay = day;
      const flap = this.flaps.get(day);
      if (flap) nextLocalY = hits[0].point.y - flap.centerY;
    }

    if (nextDay !== this.hoveredDay) {
      if (this.hoveredDay !== null) {
        this.flaps.get(this.hoveredDay)?.setHovered(false);
      }
      this.hoveredDay = nextDay;
      if (nextDay !== null) {
        const flap = this.flaps.get(nextDay)!;
        flap.setHovered(true, nextLocalY);
        if (flap.isOpened()) {
          this.callbacks.onCursorChange('pointer');
        } else {
          this.callbacks.onCursorChange('grab');
          this.sound.playCornerHover();
        }
      } else {
        this.callbacks.onCursorChange('default');
      }
    } else if (nextDay !== null) {
      const flap = this.flaps.get(nextDay)!;
      flap.setHovered(true, nextLocalY);
    }
  }

  public onPointerDown(e: PointerEvent, dom: HTMLCanvasElement): void {
    if (!this.active || e.button !== 0) return;
    this.sound.unlock();
    this.setPointerFromEvent(e, dom);

    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.hitTargets, false);
    if (hits.length === 0) return;

    const day = hits[0].object.userData.day as number;
    const flap = this.flaps.get(day);
    if (!flap) return;

    if (flap.isOpened()) {
      this.callbacks.onPortalSelected(flap.config);
      return;
    }

    const hitPt = new THREE.Vector3();
    if (this.raycaster.ray.intersectPlane(this.dragPlane, hitPt)) {
      this.draggingFlap = flap;
      this.dragStartX = hitPt.x;
      this.dragStartPeel = Math.max(0.06, flap.getPeelAmount());
      const localY = hitPt.y - flap.centerY;
      flap.startDrag(localY);
      this.callbacks.onCursorChange('grabbing');
      this.sound.playPerforationSnap(0.45);
      if (!this.hasTriggeredFirstTear) {
        this.hasTriggeredFirstTear = true;
        this.callbacks.onFirstTearStarted();
      }
      dom.setPointerCapture(e.pointerId);
    }
  }

  public onPointerUp(e: PointerEvent, dom: HTMLCanvasElement): void {
    if (dom.hasPointerCapture(e.pointerId)) {
      dom.releasePointerCapture(e.pointerId);
    }
    if (!this.draggingFlap) return;

    const flap = this.draggingFlap;
    this.draggingFlap = null;
    const snaps: TearSnapEvent[] = [];
    const didOpen = flap.endDrag(snaps);

    if (snaps.length > 0) {
      this.handleTearSnaps(snaps);
    }

    if (didOpen) {
      flap.consumeJustOpened();
      this.sound.playFlapCompleteRip();
      this.callbacks.onCursorChange('pointer');
      this.callbacks.onDayOpened(flap.config);
    } else {
      if (Math.abs(flap.getPeelAmount() - this.dragStartPeel) < 0.06 && flap.getPeelAmount() < 0.18) {
        flap.nudgeCorner();
        this.callbacks.onQuickTapHint?.();
      }
      this.sound.playPaperRustle(0.32);
      this.callbacks.onCursorChange(this.hoveredDay === flap.config.day ? 'grab' : 'default');
    }
  }

  private handleTearSnaps(snaps: TearSnapEvent[]): void {
    let maxIntensity = 0;
    for (const ev of snaps) {
      maxIntensity = Math.max(maxIntensity, ev.intensity);

      // Spawn 3–4 tiny fluttering raw-paper chad / fiber scraps right off the snapped perforation
      const scrapCount = 3;
      for (let i = 0; i < scrapCount; i++) {
        if (this.scraps.length > 140) break;
        const isCreamCore = Math.random() > 0.35;
        const mat = new THREE.MeshBasicMaterial({
          color: isCreamCore ? '#f3e9d6' : ev.cardColor,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.96,
        });
        const mesh = new THREE.Mesh(this.scrapGeo, mat);
        mesh.position.copy(ev.worldPosition);
        mesh.position.x += (Math.random() - 0.5) * 0.08;
        mesh.position.y += (Math.random() - 0.5) * 0.08;
        const sx = 0.5 + Math.random() * 1.1;
        const sy = 0.4 + Math.random() * 0.9;
        mesh.scale.set(sx, sy, 1);
        mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
        mesh.renderOrder = 8;
        this.scene.add(mesh);

        this.scraps.push({
          mesh,
          vel: new THREE.Vector3(
            ev.edgeNormal.x * (0.4 + Math.random() * 0.85) + (Math.random() - 0.5) * 0.8,
            ev.edgeNormal.y * (0.35 + Math.random() * 0.65) + 0.35 + Math.random() * 0.4,
            0.55 + Math.random() * 0.95,
          ),
          rotVel: new THREE.Vector3(
            (Math.random() - 0.5) * 14,
            (Math.random() - 0.5) * 14,
            (Math.random() - 0.5) * 12,
          ),
          life: 0,
          maxLife: 1.0 + Math.random() * 0.8,
          isSpark: false,
        });
      }

      // Tiny magical portal spark escaping through the freshly opened tear!
      if (Math.random() > 0.25 && this.scraps.length <= 145) {
        const smat = new THREE.MeshBasicMaterial({
          color: ev.portalColor,
          transparent: true,
          opacity: 1,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const spark = new THREE.Mesh(this.sparkGeo, smat);
        spark.position.copy(ev.worldPosition);
        spark.renderOrder = 9;
        this.scene.add(spark);
        this.scraps.push({
          mesh: spark,
          vel: new THREE.Vector3(
            (Math.random() - 0.5) * 0.9,
            0.45 + Math.random() * 0.95,
            0.4 + Math.random() * 0.7,
          ),
          rotVel: new THREE.Vector3(),
          life: 0,
          maxLife: 0.65 + Math.random() * 0.55,
          isSpark: true,
        });
      }
    }
    this.sound.playPerforationSnap(maxIntensity);
  }

  public update(dt: number, elapsed: number, controlCamera: boolean): void {
    // Update all 12 tearing paper flaps
    for (const [day, flap] of this.flaps) {
      flap.update(dt, elapsed);
      const pLight = this.portalLights.get(day);
      if (pLight) {
        const rev = flap.getRevealRatio();
        const isLive = this.livePortalMats.has(day);
        const flicker = 0.88 + 0.12 * Math.sin(elapsed * 7.4 + day) * Math.cos(elapsed * 4.3);
        pLight.intensity = rev * (isLive ? 2.4 : 1.1) * flicker;
      }
    }

    // Update live portal shader time & reveal glow for all registered 3D worlds
    for (const [day, mat] of this.livePortalMats) {
      const flap = this.flaps.get(day);
      mat.uniforms.uTime.value = elapsed;
      mat.uniforms.uReveal.value = flap ? flap.getRevealRatio() : 0;
    }

    // Update mystery vortex shaders
    for (const [day, mat] of this.mysteryMats) {
      mat.uniforms.uTime.value = elapsed;
      const targetHover = this.hoveredDay === day ? 1 : 0;
      mat.uniforms.uHover.value += (targetHover - mat.uniforms.uHover.value) * Math.min(1, dt * 6);
    }

    // Gentle living parallax camera when idle on calendar screen
    if (controlCamera) {
      const targetX = this.parallaxX;
      const targetY = 0.05 + this.parallaxY;
      this.camera.position.x += (targetX - this.camera.position.x) * Math.min(1, dt * 4.2);
      this.camera.position.y += (targetY - this.camera.position.y) * Math.min(1, dt * 4.2);
      this.camera.position.z += (this.baseCameraZ - this.camera.position.z) * Math.min(1, dt * 4.5);
      this.camera.lookAt(0, 0.02, 0);
    }

    // Update flying paper chad scraps & escaping portal sparks
    for (let i = this.scraps.length - 1; i >= 0; i--) {
      const s = this.scraps[i];
      s.life += dt;
      if (s.life >= s.maxLife) {
        this.scene.remove(s.mesh);
        (s.mesh.material as THREE.Material).dispose();
        this.scraps.splice(i, 1);
        continue;
      }
      const p = s.life / s.maxLife;
      if (s.isSpark) {
        s.vel.multiplyScalar(Math.pow(0.28, dt));
        s.vel.y += 0.35 * dt;
        s.mesh.position.addScaledVector(s.vel, dt);
        const sc = 1 - p;
        s.mesh.scale.setScalar(Math.max(0.01, sc));
        (s.mesh.material as THREE.MeshBasicMaterial).opacity = 1 - p * p;
      } else {
        // Paper air drag + fluttering sway + gravity
        s.vel.x *= Math.pow(0.18, dt);
        s.vel.z *= Math.pow(0.22, dt);
        s.vel.y -= 2.4 * dt;
        s.vel.x += Math.sin(elapsed * 9 + i * 2.3) * 0.45 * dt;
        s.mesh.position.addScaledVector(s.vel, dt);
        s.mesh.rotation.x += s.rotVel.x * dt;
        s.mesh.rotation.y += s.rotVel.y * dt;
        s.mesh.rotation.z += s.rotVel.z * dt;
        (s.mesh.material as THREE.MeshBasicMaterial).opacity = 1 - THREE.MathUtils.smoothstep(p, 0.65, 1);
      }
    }

    // Gently drifting ambient winter snow motes
    const sp = this.snowPoints.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < sp.count; i++) {
      let y = sp.getY(i) - dt * (0.14 + (i % 5) * 0.03);
      let x = sp.getX(i) + Math.sin(elapsed * 0.6 + i) * dt * 0.08;
      if (y < -5.6) {
        y = 5.6;
        x = (Math.random() - 0.5) * 18;
      }
      sp.setXY(i, x, y);
    }
    sp.needsUpdate = true;
  }
}
