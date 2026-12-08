import * as THREE from 'three';
import { AdventCalendarScene } from './calendar/adventCalendarScene';
import { AdventDayConfig, VALID_DAY_SET } from './calendar/calendarConfig';
import { FlamePuzzleWorld } from './worlds/flamePuzzle/flamePuzzleWorld';
import { FijiJungleWorld } from './worlds/fijiJungle/fijiJungleWorld';
import { FootBalanceWorld } from './worlds/footBalance/footBalanceWorld';
import { WordStackWorld } from './worlds/wordStack/wordStackWorld';
import { PortalWorld } from './worlds/types';
import { SoundEngine } from './audio/soundEngine';
import { HudController } from './ui/hud';

type AppMode = 'calendar' | 'pre-zoom' | 'zooming-in' | 'world' | 'zooming-out';

const STORAGE_KEY = 'advent_portals_opened_v1';
const CALENDAR_EXPOSURE = 1.08;

/** Read and strictly allow-list previously opened odd-numbered day IDs */
function loadOpenedDays(): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((v): v is number => typeof v === 'number' && Number.isInteger(v) && VALID_DAY_SET.has(v));
  } catch {
    return [];
  }
}

function saveOpenedDays(days: number[]): void {
  try {
    const safe = days.filter((d) => Number.isInteger(d) && VALID_DAY_SET.has(d));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

function bootstrap(): void {
  const canvas = document.getElementById('scene-canvas') as HTMLCanvasElement | null;
  const hudRoot = document.getElementById('hud-root') as HTMLElement | null;
  if (!canvas || !hudRoot) return;

  const sound = new SoundEngine();

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = CALENDAR_EXPOSURE;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const makePortalRT = (hdr: boolean): THREE.WebGLRenderTarget =>
    new THREE.WebGLRenderTarget(
      Math.max(1, Math.floor(window.innerWidth * dpr)),
      Math.max(1, Math.floor(window.innerHeight * dpr)),
      {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
        type: hdr ? THREE.HalfFloatType : THREE.UnsignedByteType,
      },
    );

  const supportsHalfFloatRT =
    renderer.extensions.has('EXT_color_buffer_float') ||
    renderer.extensions.has('EXT_color_buffer_half_float');

  // Offscreen render targets holding each live 3D world rendered from its portal's perspective
  const portalRTs = new Map<number, THREE.WebGLRenderTarget>([
    [1, makePortalRT(false)],
    [3, makePortalRT(false)],
    // HalfFloat preserves sunlit Preetham sky highlights cleanly inside the Day 5 & Day 7 portal windows
    [5, makePortalRT(supportsHalfFloatRT)],
    [7, makePortalRT(supportsHalfFloatRT)],
  ]);

  // Dedicated camera used exclusively to render live 3D worlds inside their recessed portal windows
  const portalPreviewCam = new THREE.PerspectiveCamera(
    42,
    window.innerWidth / Math.max(1, window.innerHeight),
    0.08,
    480,
  );

  let mode: AppMode = 'calendar';
  let transitionElapsed = 0;
  let activeWorldDay = 1;
  let lastPointerLockExitTime = 0;

  // Smooth zoom-peek state for future mystery portals (days 5..23)
  let mysteryFocusDay: number | null = null;
  let mysteryFocusWeight = 0;

  const setCanvasCursor = (cursor: 'default' | 'grab' | 'grabbing' | 'pointer' | 'move') => {
    canvas.classList.remove('cursor-grab', 'cursor-grabbing', 'cursor-pointer', 'cursor-move');
    if (cursor !== 'default') {
      canvas.classList.add(`cursor-${cursor}`);
    }
  };

  let hud!: HudController;

  const aspect = window.innerWidth / Math.max(1, window.innerHeight);

  // Day 1: The Ember Sanctuary (Survivor Flame Puzzle)
  const flameWorld = new FlamePuzzleWorld(aspect, sound, {
    onCursorChange: setCanvasCursor,
    onProgressChange: (placed, total) => hud?.updateProgress(placed, total),
    onCompleted: () => {
      window.setTimeout(() => {
        if (mode === 'world' && activeWorldDay === 1) {
          hud.showRevealCard();
        }
      }, 900);
    },
    onFirstInteraction: () => hud?.dismissPuzzleHint(),
    onToast: (msg) => hud?.showToast(msg),
  });

  // Day 7: Sunlit Fiji Jungle (First-person 3D foraging adventure)
  const fijiWorld = new FijiJungleWorld(aspect, renderer, sound, {
    onCursorChange: setCanvasCursor,
    onVegetablesChange: (items) => hud?.updateJungleVegetables(items),
    onTargetChange: (target) => hud?.setJungleTarget(target),
    onPointerLockStateChange: (locked) => hud?.setJunglePointerLocked(locked),
    onCompleted: () => {
      window.setTimeout(() => {
        if (mode === 'world' && activeWorldDay === 7) {
          hud.showJungleRevealCard();
        }
      }, 650);
    },
    onToast: (msg) => hud?.showToast(msg),
  });

  // Day 5: Survivor Foot-Balance Beam Relay (2-Player realistic 3D coastal balance challenge)
  const balanceWorld = new FootBalanceWorld(aspect, renderer, sound, {
    onCursorChange: setCanvasCursor,
    onStateChange: (snap) => hud?.updateBalanceState(snap),
    onMissionAccomplished: () => {
      if (mode === 'world' && activeWorldDay === 5) {
        hud.showBalanceMilestone();
      }
    },
    onRoundFailed: (elapsed, bestTime) => {
      if (mode === 'world' && activeWorldDay === 5) {
        hud.showBalanceFailCard(elapsed, bestTime);
      }
    },
    onPrizeUnlocked: (elapsed, bestTime) => {
      if (mode === 'world' && activeWorldDay === 5) {
        hud.showBalancePrizeCard(elapsed, bestTime);
      }
    },
    onToast: (msg) => hud?.showToast(msg),
  });

  // Day 3: 3D Word Tower Stacking Stage ("Silo", "Traitors", "TedLasso")
  const wordStackWorld = new WordStackWorld(aspect, renderer, sound, {
    onCursorChange: setCanvasCursor,
    onStateChange: (snap) => hud?.updateStackState(snap),
    onWordCompleted: (word, _idx, isFinal) => {
      if (mode === 'world' && activeWorldDay === 3) {
        hud.showStackWordComplete(word, isFinal);
      }
    },
    onTowerToppled: (_word, reason) => {
      if (mode === 'world' && activeWorldDay === 3) {
        hud.showToast(reason, 2200);
      }
    },
    onAllWordsCompleted: () => {
      if (mode === 'world' && activeWorldDay === 3) {
        hud.showStackVictoryCard();
      }
    },
    onToast: (msg) => hud?.showToast(msg),
  });

  // Modular world registry — future odd days (9, 11, ...) can drop cleanly right in here!
  const worldRegistry = new Map<number, PortalWorld>([
    [1, flameWorld],
    [3, wordStackWorld],
    [5, balanceWorld],
    [7, fijiWorld],
  ]);

  const beginEnterWorld = (day: number, delaySeconds: number) => {
    if (!worldRegistry.has(day)) return;
    activeWorldDay = day;
    mysteryFocusDay = null;
    calendarScene.setActive(false);
    setCanvasCursor('default');
    hud.setMode('transition');
    transitionElapsed = 0;
    if (delaySeconds > 0) {
      mode = 'pre-zoom';
      preZoomDuration = delaySeconds;
    } else {
      mode = 'zooming-in';
      captureZoomStart();
      sound.playPortalWhoosh(true);
    }
  };

  const beginExitWorld = () => {
    if (mode !== 'world') return;
    const world = worldRegistry.get(activeWorldDay);
    world?.setInteractive(false);
    world?.onExitWorld?.();
    setCanvasCursor('default');
    hud.setMode('transition');
    transitionElapsed = 0;
    mode = 'zooming-out';
    sound.playPortalWhoosh(false);
  };

  const calendarScene = new AdventCalendarScene(
    aspect,
    portalRTs,
    sound,
    {
      onCursorChange: setCanvasCursor,
      onFirstTearStarted: () => hud.dismissCalendarHint(),
      onDayOpened: (cfg: AdventDayConfig) => {
        saveOpenedDays(calendarScene.getOpenedDays());
        if (cfg.hasWorld && worldRegistry.has(cfg.day)) {
          // Brief pause so the user savors the curled paper swing & portal light burst, then fly through!
          beginEnterWorld(cfg.day, 0.42);
        } else {
          mysteryFocusDay = cfg.day;
          hud.showMysteryPreview(cfg);
        }
      },
      onPortalSelected: (cfg: AdventDayConfig) => {
        if (cfg.hasWorld && worldRegistry.has(cfg.day)) {
          beginEnterWorld(cfg.day, 0);
        } else {
          mysteryFocusDay = cfg.day;
          hud.showMysteryPreview(cfg);
        }
      },
      onQuickTapHint: () => {
        hud.showToast('Hold & drag left to tear open the flap', 2200);
      },
    },
  );

  hud = new HudController(hudRoot, {
    onBackToCalendar: beginExitWorld,
    onResealFlaps: () => {
      mysteryFocusDay = null;
      hud.hideMysteryPreview();
      calendarScene.resealAllFlaps();
      saveOpenedDays([]);
      hud.showToast('All 12 flaps re-sealed — drag any flap to tear it open again!');
    },
    onToggleMute: () => sound.toggleMute(),
    onColorwayChange: (id) => flameWorld.setColorway(id),
    onToggleGuide: () => flameWorld.toggleGuide(),
    onToggleRotateMode: () => flameWorld.toggleRotateChallenge(),
    onHint: () => flameWorld.triggerHint(),
    onResetPuzzle: () => flameWorld.resetPuzzle(),
    onResetView: () => flameWorld.resetCameraView(),
    onJungleHint: () => fijiWorld.triggerHint(),
    onJungleResetView: () => {
      fijiWorld.resetPlayerToSpawn();
      hud.showToast('Returned to the sunlit glade');
    },
    onJungleResetGame: () => fijiWorld.resetGame(),
    onBalanceStart: () => balanceWorld.startChallenge(),
    onBalanceReset: () => balanceWorld.resetRound(false),
    onBalanceResetView: () => {
      balanceWorld.resetCameraView();
      hud.showToast('Camera view reset');
    },
    onStackPickBlock: (blockId) => wordStackWorld.pickBlockById(blockId),
    onStackUndoDescramble: () => wordStackWorld.undoLastDescramble(),
    onStackClearDescramble: () => wordStackWorld.clearDescramble(),
    onStackDrop: () => wordStackWorld.dropActiveBlock(),
    onStackRestartWord: () => wordStackWorld.restartCurrentWord(),
    onStackRestartAll: () => wordStackWorld.restartAllWords(),
    onStackResetView: () => {
      wordStackWorld.resetCameraView();
      hud.showToast('Camera view reset');
    },
    onDismissPreview: () => {
      mysteryFocusDay = null;
    },
  });

  // Restore any previously opened flaps
  const savedDays = loadOpenedDays();
  if (savedDays.length > 0) {
    calendarScene.restoreOpenedDays(savedDays);
    hud.dismissCalendarHint();
  }
  const initProg = flameWorld.getProgress();
  hud.updateProgress(initProg.placed, initProg.total);
  hud.updateJungleVegetables(fijiWorld.getVegetableStatuses());
  hud.updateBalanceState(balanceWorld.getSnapshot());
  hud.updateStackState(wordStackWorld.getSnapshot());
  hud.setMode('calendar');

  calendarScene.resize(window.innerWidth, window.innerHeight, dpr);

  // Camera transition bookmark vectors
  let preZoomDuration = 0.42;
  const zoomStartPos = new THREE.Vector3();
  const zoomStartLook = new THREE.Vector3();
  const tmpVecA = new THREE.Vector3();
  const tmpVecB = new THREE.Vector3();
  const tmpBackDir = new THREE.Vector3();
  const tmpRightDir = new THREE.Vector3();
  const worldUp = new THREE.Vector3(0, 1, 0);

  function captureZoomStart(): void {
    zoomStartPos.copy(calendarScene.camera.position);
    zoomStartLook.set(0, 0.02, 0);
  }

  // Unified pointer, wheel, keyboard, pointer-lock, and resize listeners
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  canvas.addEventListener('pointermove', (e) => {
    if (mode === 'calendar') calendarScene.onPointerMove(e, canvas);
    else if (mode === 'world') worldRegistry.get(activeWorldDay)?.onPointerMove(e, canvas);
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (mode === 'calendar') calendarScene.onPointerDown(e, canvas);
    else if (mode === 'world') worldRegistry.get(activeWorldDay)?.onPointerDown(e, canvas);
  });

  canvas.addEventListener('pointerup', (e) => {
    if (mode === 'calendar') calendarScene.onPointerUp(e, canvas);
    else if (mode === 'world') worldRegistry.get(activeWorldDay)?.onPointerUp(e, canvas);
  });

  canvas.addEventListener('pointercancel', (e) => {
    if (mode === 'calendar') calendarScene.onPointerUp(e, canvas);
    else if (mode === 'world') worldRegistry.get(activeWorldDay)?.onPointerUp(e, canvas);
  });

  canvas.addEventListener(
    'wheel',
    (e) => {
      if (mode === 'world') {
        e.preventDefault();
        worldRegistry.get(activeWorldDay)?.onWheel(e);
      }
    },
    { passive: false },
  );

  document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === canvas;
    if (!locked) {
      lastPointerLockExitTime = performance.now();
    }
    worldRegistry.get(activeWorldDay)?.onPointerLockChange?.(locked);
  });

  window.addEventListener('blur', () => {
    for (const world of worldRegistry.values()) {
      world.onWindowBlur?.();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mode === 'world') {
        // Inside first-person worlds, Escape frees the mouse cursor first instead of exiting the world
        if (document.pointerLockElement === canvas || performance.now() - lastPointerLockExitTime < 350) {
          return;
        }
        beginExitWorld();
      } else if (mysteryFocusDay !== null) {
        mysteryFocusDay = null;
        hud.hideMysteryPreview();
      }
      return;
    }
    if (mode === 'world') {
      worldRegistry.get(activeWorldDay)?.onKeyDown(e);
    }
  });

  window.addEventListener('keyup', (e) => {
    if (mode === 'world') {
      worldRegistry.get(activeWorldDay)?.onKeyUp?.(e);
    }
  });

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const curDpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(curDpr);
    renderer.setSize(w, h);
    const rw = Math.max(1, Math.floor(w * curDpr));
    const rh = Math.max(1, Math.floor(h * curDpr));
    for (const rt of portalRTs.values()) {
      rt.setSize(rw, rh);
    }
    calendarScene.resize(w, h, curDpr);
    portalPreviewCam.aspect = w / Math.max(1, h);
    portalPreviewCam.updateProjectionMatrix();
    for (const world of worldRegistry.values()) {
      world.resize(w, h);
    }
  });

  /** Render any live 3D world into its offscreen portalRT aligned to the viewer's relative angle to that flap */
  function renderPortalTexture(
    day: number,
    world: PortalWorld,
    calCam: THREE.PerspectiveCamera,
    portalCenter: THREE.Vector3,
    pullbackDist: number,
  ): void {
    const rt = portalRTs.get(day);
    if (!rt) return;

    const anchor = world.getPortalAnchorPose();
    const dx = calCam.position.x - portalCenter.x;
    const dy = calCam.position.y - portalCenter.y;

    tmpBackDir.copy(anchor.position).sub(anchor.target).normalize();
    tmpRightDir.crossVectors(worldUp, tmpBackDir).normalize();

    portalPreviewCam.fov = calCam.fov;
    portalPreviewCam.aspect = calCam.aspect;
    portalPreviewCam.updateProjectionMatrix();

    // Subtle parallax shift so tilting/peeking past a torn flap reveals genuine 3D depth inside!
    const parScaleX = day === 7 ? 0.22 : day === 5 ? 0.26 : day === 3 ? 0.28 : 0.34;
    const parScaleY = day === 7 ? 0.16 : day === 5 ? 0.18 : day === 3 ? 0.2 : 0.28;
    portalPreviewCam.position
      .copy(anchor.position)
      .addScaledVector(tmpRightDir, dx * parScaleX)
      .addScaledVector(tmpBackDir, pullbackDist);
    portalPreviewCam.position.y += dy * parScaleY;
    portalPreviewCam.lookAt(anchor.target);

    const prevTarget = renderer.getRenderTarget();
    renderer.setRenderTarget(rt);
    renderer.clear();
    renderer.render(world.scene, portalPreviewCam);
    renderer.setRenderTarget(prevTarget);
  }

  /** Render all currently visible (peeled open) live portals on the calendar board */
  function updateVisibleCalendarPortals(dt: number, totalElapsed: number, skipDay?: number): void {
    for (const [day, world] of worldRegistry) {
      if (day === skipDay) continue;
      if (calendarScene.isDayPortalVisible(day)) {
        world.update(dt, totalElapsed);
        const center = calendarScene.getDayWorldCenter(day);
        renderPortalTexture(day, world, calendarScene.camera, center, 0.9);
      }
    }
  }

  let lastTime = performance.now();
  let totalElapsed = 0;

  function tick(now: number): void {
    requestAnimationFrame(tick);
    const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
    lastTime = now;
    totalElapsed += dt;

    const targetWorld: PortalWorld = worldRegistry.get(activeWorldDay) ?? flameWorld;
    const targetCenter = calendarScene.getDayWorldCenter(activeWorldDay);
    const targetAnchor = targetWorld.getPortalAnchorPose();
    const targetFov = targetWorld.getDefaultFov?.() ?? 42;
    const targetExposure = targetWorld.getToneMappingExposure?.() ?? CALENDAR_EXPOSURE;
    const flashTheme =
      activeWorldDay === 7
        ? 'jungle'
        : activeWorldDay === 5
          ? 'sunset'
          : activeWorldDay === 3
            ? 'cinema'
            : 'ember';

    if (mode === 'calendar') {
      renderer.toneMappingExposure = CALENDAR_EXPOSURE;
      // Optional gentle zoom peek toward an opened mystery portal (days 5..23)
      const targetFocus = mysteryFocusDay !== null ? 1 : 0;
      mysteryFocusWeight += (targetFocus - mysteryFocusWeight) * Math.min(1, dt * 4.5);

      calendarScene.setLivePortalZoomFade(0);
      calendarScene.update(dt, totalElapsed, mysteryFocusWeight < 0.02);

      if (mysteryFocusWeight >= 0.02 && mysteryFocusDay !== null) {
        const mc = calendarScene.getDayWorldCenter(mysteryFocusDay);
        tmpVecA.set(mc.x * 0.72, mc.y * 0.72, calendarScene.getBaseCameraZ() - 4.1);
        calendarScene.camera.position.lerp(tmpVecA, Math.min(1, dt * 5));
        tmpVecB.set(mc.x * 0.72, mc.y * 0.72, 0);
        calendarScene.camera.lookAt(tmpVecB);
      }

      updateVisibleCalendarPortals(dt, totalElapsed);
      renderer.render(calendarScene.scene, calendarScene.camera);
      return;
    }

    if (mode === 'pre-zoom') {
      renderer.toneMappingExposure = CALENDAR_EXPOSURE;
      transitionElapsed += dt;
      calendarScene.setLivePortalZoomFade(0);
      calendarScene.update(dt, totalElapsed, true);
      updateVisibleCalendarPortals(dt, totalElapsed);
      renderer.render(calendarScene.scene, calendarScene.camera);

      if (transitionElapsed >= preZoomDuration) {
        transitionElapsed = 0;
        captureZoomStart();
        mode = 'zooming-in';
        sound.playPortalWhoosh(true);
      }
      return;
    }

    if (mode === 'zooming-in') {
      const duration = 1.32;
      transitionElapsed += dt;
      const rawT = Math.min(1, transitionElapsed / duration);
      const portalCrossT = 0.68;

      targetWorld.update(dt, totalElapsed);
      calendarScene.update(dt, totalElapsed, false);
      tmpBackDir.copy(targetAnchor.position).sub(targetAnchor.target).normalize();

      if (rawT < portalCrossT) {
        renderer.toneMappingExposure = CALENDAR_EXPOSURE;
        // Accelerate smoothly right through the torn cardboard aperture!
        const u = easeInOutCubic(rawT / portalCrossT);
        calendarScene.camera.position.set(
          THREE.MathUtils.lerp(zoomStartPos.x, targetCenter.x, u),
          THREE.MathUtils.lerp(zoomStartPos.y, targetCenter.y, u),
          THREE.MathUtils.lerp(zoomStartPos.z, targetCenter.z + 0.14, u),
        );
        const lookX = THREE.MathUtils.lerp(zoomStartLook.x, targetCenter.x, easeOutQuart(rawT / portalCrossT));
        const lookY = THREE.MathUtils.lerp(zoomStartLook.y, targetCenter.y, easeOutQuart(rawT / portalCrossT));
        calendarScene.camera.lookAt(lookX, lookY, targetCenter.z - 2.0);
        calendarScene.camera.fov = THREE.MathUtils.lerp(42, 55, Math.sin(u * Math.PI * 0.5));
        calendarScene.camera.updateProjectionMatrix();

        // Dissolve portal edge glow just before the aperture expands offscreen
        const zoomFade = THREE.MathUtils.smoothstep(rawT / portalCrossT, 0.62, 0.95);
        calendarScene.setLivePortalZoomFade(zoomFade, activeWorldDay);

        const pullback = THREE.MathUtils.lerp(0.9, 1.45, u);
        renderPortalTexture(activeWorldDay, targetWorld, calendarScene.camera, targetCenter, pullback);
        updateVisibleCalendarPortals(dt, totalElapsed, activeWorldDay);
        renderer.render(calendarScene.scene, calendarScene.camera);

        // Luminous shimmer peak right at the instant we pierce the portal threshold
        const flash = Math.pow(THREE.MathUtils.smoothstep(rawT, 0.48, portalCrossT), 2) * 0.6;
        hud.setPortalFlash(flash, flashTheme);
      } else {
        // Seamless full-screen settle inside the destination 3D world!
        const v = easeOutQuart((rawT - portalCrossT) / (1 - portalCrossT));
        renderer.toneMappingExposure = THREE.MathUtils.lerp(CALENDAR_EXPOSURE, targetExposure, v);
        const pullback = THREE.MathUtils.lerp(1.45, 0, v);
        targetWorld.camera.position.copy(targetAnchor.position).addScaledVector(tmpBackDir, pullback);
        targetWorld.camera.lookAt(targetAnchor.target);
        targetWorld.camera.fov = THREE.MathUtils.lerp(55, targetFov, v);
        targetWorld.camera.updateProjectionMatrix();

        hud.setPortalFlash((1 - v) * 0.6, flashTheme);
        renderer.render(targetWorld.scene, targetWorld.camera);
      }

      if (rawT >= 1) {
        hud.setPortalFlash(0, flashTheme);
        renderer.toneMappingExposure = targetExposure;
        targetWorld.camera.fov = targetFov;
        targetWorld.camera.updateProjectionMatrix();
        if (activeWorldDay === 1) {
          flameWorld.resetCameraView();
        } else if (activeWorldDay === 3) {
          wordStackWorld.resetCameraView();
        } else if (activeWorldDay === 5) {
          balanceWorld.resetCameraView();
        } else if (activeWorldDay === 7) {
          fijiWorld.resetPlayerToSpawn();
        }
        targetWorld.onEnterWorld?.();
        targetWorld.setInteractive(true);
        mode = 'world';
        hud.setMode(
          activeWorldDay === 7
            ? 'jungle'
            : activeWorldDay === 5
              ? 'balance'
              : activeWorldDay === 3
                ? 'stack'
                : 'puzzle',
        );
      }
      return;
    }

    if (mode === 'zooming-out') {
      const duration = 1.05;
      transitionElapsed += dt;
      const rawT = Math.min(1, transitionElapsed / duration);
      const splitT = 0.24;

      targetWorld.update(dt, totalElapsed);
      calendarScene.update(dt, totalElapsed, false);
      tmpBackDir.copy(targetAnchor.position).sub(targetAnchor.target).normalize();

      if (rawT < splitT) {
        const u = easeInOutCubic(rawT / splitT);
        renderer.toneMappingExposure = THREE.MathUtils.lerp(targetExposure, CALENDAR_EXPOSURE, u);
        tmpVecA.copy(targetAnchor.position).addScaledVector(tmpBackDir, 1.4);
        targetWorld.camera.position.lerp(tmpVecA, Math.min(1, dt * 8 + u * 0.25));
        targetWorld.camera.lookAt(targetAnchor.target);
        targetWorld.camera.fov = THREE.MathUtils.lerp(targetFov, 52, u);
        targetWorld.camera.updateProjectionMatrix();
        hud.setPortalFlash(u * 0.38, flashTheme);
        renderer.render(targetWorld.scene, targetWorld.camera);
      } else {
        renderer.toneMappingExposure = CALENDAR_EXPOSURE;
        const v = easeInOutCubic((rawT - splitT) / (1 - splitT));
        calendarScene.camera.position.set(
          THREE.MathUtils.lerp(targetCenter.x, 0, v),
          THREE.MathUtils.lerp(targetCenter.y, 0.05, v),
          THREE.MathUtils.lerp(targetCenter.z + 0.16, calendarScene.getBaseCameraZ(), v),
        );
        calendarScene.camera.lookAt(
          THREE.MathUtils.lerp(targetCenter.x, 0, v),
          THREE.MathUtils.lerp(targetCenter.y, 0.02, v),
          THREE.MathUtils.lerp(targetCenter.z - 2.0, 0, v),
        );
        calendarScene.camera.fov = THREE.MathUtils.lerp(52, 42, v);
        calendarScene.camera.updateProjectionMatrix();

        calendarScene.setLivePortalZoomFade(1 - THREE.MathUtils.smoothstep(v, 0.04, 0.35), activeWorldDay);
        const pullback = THREE.MathUtils.lerp(1.4, 0.9, v);
        renderPortalTexture(activeWorldDay, targetWorld, calendarScene.camera, targetCenter, pullback);
        updateVisibleCalendarPortals(dt, totalElapsed, activeWorldDay);
        renderer.render(calendarScene.scene, calendarScene.camera);

        hud.setPortalFlash((1 - THREE.MathUtils.smoothstep(v, 0, 0.35)) * 0.38, flashTheme);
      }

      if (rawT >= 1) {
        hud.setPortalFlash(0, flashTheme);
        renderer.toneMappingExposure = CALENDAR_EXPOSURE;
        calendarScene.camera.fov = 42;
        calendarScene.camera.updateProjectionMatrix();
        calendarScene.setLivePortalZoomFade(0);
        calendarScene.setActive(true);
        mode = 'calendar';
        hud.setMode('calendar');
      }
      return;
    }

    // Active full-screen 3D world mode
    renderer.toneMappingExposure = targetExposure;
    targetWorld.update(dt, totalElapsed);
    renderer.render(targetWorld.scene, targetWorld.camera);
  }

  requestAnimationFrame(tick);
}

bootstrap();
