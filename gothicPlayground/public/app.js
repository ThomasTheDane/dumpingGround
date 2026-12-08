/**
 * ARS GEOMETRIAE — Main Interactive Tracing Floor Controller.
 * Connects the 18-Lesson Gothic Curriculum, Brass Compass & Straightedge tools,
 * Magnetic Pin Snapping, Symmetry Echoes, and Vault Modals.
 */

import {
  pt,
  dist,
  polar,
  angleOf,
  computeFloorPoints,
  buildArcFromThreeInputs,
  generateSymmetryEchoes,
  matchesTargetPrimitive,
  checkNearMissFeedback,
} from './geometry.js';
import { ALL_LESSONS, getLessonById } from './curriculum.js';
import { createViewport, renderTracingStage } from './renderer.js';
import { renderCurriculumSidebar, renderGuideSidebar } from './panels.js';
import { initVaultControls, openCodexModal, openPlatesModal, closeVaultModal } from './vault.js';

const STORAGE_KEY = 'ars_geometriae_completed_v1';

function loadCompletedSet() {
  const validIds = new Set(ALL_LESSONS.map((l) => l.id));
  const out = new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return out;
    const arr = JSON.parse(raw);
    if (Array.isArray(arr)) {
      for (const item of arr) {
        if (typeof item === 'string' && validIds.has(item)) out.add(item);
      }
    }
  } catch {
    // Ignore storage errors
  }
  return out;
}

function saveCompletedSet(set) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    // Ignore storage errors
  }
}

const canvas = document.getElementById('tracing-canvas');
const statusBanner = document.getElementById('canvas-status-banner');
const toastPlaque = document.getElementById('toast-plaque');
const lessonListEl = document.getElementById('lesson-list');
const guideContentEl = document.getElementById('guide-content');

const state = {
  appMode: 'guided', // 'guided' | 'freeplay'
  currentLesson: ALL_LESSONS[0],
  stepIndex: 0,
  matchedTargetIndices: new Set(),
  completedLessonIds: loadCompletedSet(),

  // Rendering & viewport
  viewMode: 'epure', // 'epure' | 'split' | 'vitrail'
  splitPercent: 52,
  showChalk: true,
  showLabels: true,
  zoom: 1,
  panX: 0,
  panY: 0,

  // Active instrument & modifiers
  strokeWeight: 'chalk', // 'chalk' | 'ink'
  instrument: 'compass', // 'compass' | 'arc' | 'full-circle' | 'straightedge'
  holdRadius: false,
  lockedRadius: null,
  preferMajorArc: false,
  freeplaySymmetry: 12,
  freeplayMirror: false,

  // Tracing floor geometry
  seedPoints: [],
  landmarks: [],
  primitives: [],
  undoStack: [],
  floorPoints: [],
  showGhostHint: false,

  // Pointer interaction state
  hoverSnap: null,
  cursorWorld: { x: 0, y: 0 },
  draft: null,
  resetArmedUntil: 0,
};

let toastTimer = null;
let lastViewport = createViewport(800, 600);

function showToast(msg, durationMs = 2800) {
  if (!toastPlaque) return;
  toastPlaque.textContent = msg;
  toastPlaque.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastPlaque.classList.add('hidden');
  }, durationMs);
}

function recommendedToolsForTarget(target) {
  if (!target) return null;
  if (target.kind === 'construction-line') return { weight: 'chalk', instrument: 'straightedge' };
  if (target.kind === 'construction-circle') return { weight: 'chalk', instrument: 'compass' };
  if (target.kind === 'ink-segment') return { weight: 'ink', instrument: 'straightedge' };
  if (target.kind === 'ink-circle') return { weight: 'ink', instrument: 'full-circle' };
  if (target.kind === 'ink-arc') return { weight: 'ink', instrument: 'arc' };
  return null;
}

function syncToolToNextTarget() {
  if (state.appMode !== 'guided') return;
  const step = state.currentLesson.steps[state.stepIndex];
  if (!step) return;
  const nextTarget = step.targets.find((_, idx) => !state.matchedTargetIndices.has(idx));
  const rec = recommendedToolsForTarget(nextTarget);
  if (rec) {
    state.strokeWeight = rec.weight;
    state.instrument = rec.instrument;
    state.draft = null;
  }
}

function recomputePoints() {
  state.floorPoints = computeFloorPoints(state.seedPoints, state.primitives, state.landmarks);
}

function loadLesson(lessonId) {
  const lesson = getLessonById(lessonId);
  state.appMode = 'guided';
  state.currentLesson = lesson;
  state.stepIndex = 0;
  state.matchedTargetIndices = new Set();
  state.viewMode = 'epure';
  state.zoom = 1;
  state.panX = 0;
  state.panY = 0;
  state.showGhostHint = false;
  state.draft = null;
  state.undoStack = [];
  state.seedPoints = lesson.seedPoints.map((p) => ({ ...p }));
  state.landmarks = [...lesson.seedPoints];
  if (lesson.steps[0]?.landmarks) {
    state.landmarks.push(...lesson.steps[0].landmarks);
  }
  state.primitives = (lesson.initialPrimitives || []).map((p) => ({ ...p }));
  recomputePoints();
  syncToolToNextTarget();
  syncAllUI();
}

function enterFreeplayMode() {
  state.appMode = 'freeplay';
  state.viewMode = 'epure';
  state.zoom = 1;
  state.panX = 0;
  state.panY = 0;
  state.draft = null;
  state.undoStack = [];
  const R = 0.88;
  const O = pt(0, 0, 'O', 'O');
  const N = pt(0, R, 'N', 'N');
  const E = pt(R, 0, 'E', 'E');
  const S = pt(0, -R, 'S', 'S');
  const W = pt(-R, 0, 'W', 'W');
  state.seedPoints = [O, N, E, S, W];
  state.landmarks = [O, N, E, S, W];
  state.primitives = [
    { kind: 'construction-line', p1: W, p2: E },
    { kind: 'construction-line', p1: S, p2: N },
    { kind: 'construction-circle', cx: 0, cy: 0, r: R },
  ];
  state.strokeWeight = 'chalk';
  state.instrument = 'compass';
  recomputePoints();
  syncAllUI();
  showToast('Freeplay Sandbox active — 12× Rose Symmetry ready!');
}

function getActiveStep() {
  if (state.appMode !== 'guided') return null;
  return state.currentLesson.steps[state.stepIndex] || null;
}

function updateToolbarDOM() {
  const pill = document.getElementById('progress-pill');
  if (pill) pill.textContent = `${state.completedLessonIds.size} / ${ALL_LESSONS.length}`;

  document.getElementById('btn-mode-guided')?.classList.toggle('active', state.appMode === 'guided');
  document.getElementById('btn-mode-freeplay')?.classList.toggle('active', state.appMode === 'freeplay');
  document.getElementById('freeplay-controls')?.classList.toggle('hidden', state.appMode !== 'freeplay');

  document.getElementById('view-epure')?.classList.toggle('active', state.viewMode === 'epure');
  document.getElementById('view-split')?.classList.toggle('active', state.viewMode === 'split');
  document.getElementById('view-vitrail')?.classList.toggle('active', state.viewMode === 'vitrail');
  document.getElementById('split-slider-wrap')?.classList.toggle('hidden', state.viewMode !== 'split');

  document.getElementById('btn-toggle-chalk')?.classList.toggle('active', state.showChalk);
  document.getElementById('btn-toggle-labels')?.classList.toggle('active', state.showLabels);

  document.getElementById('weight-chalk')?.classList.toggle('active', state.strokeWeight === 'chalk');
  document.getElementById('weight-ink')?.classList.toggle('active', state.strokeWeight === 'ink');

  const toolMap = {
    compass: 'tool-compass',
    arc: 'tool-arc',
    'full-circle': 'tool-full-circle',
    straightedge: 'tool-straightedge',
  };
  const step = getActiveStep();
  const nextTarget = step?.targets.find((_, i) => !state.matchedTargetIndices.has(i));
  const rec = recommendedToolsForTarget(nextTarget);

  for (const [key, id] of Object.entries(toolMap)) {
    const btn = document.getElementById(id);
    if (!btn) continue;
    btn.classList.toggle('active', state.instrument === key);
    btn.classList.toggle('pulse-recommend', Boolean(rec && rec.instrument === key && state.instrument !== key));
  }

  const lockBtn = document.getElementById('btn-lock-radius');
  const lockLabel = document.getElementById('lock-label');
  if (lockBtn) lockBtn.classList.toggle('active', state.holdRadius);
  if (lockLabel) {
    lockLabel.textContent =
      state.holdRadius && state.lockedRadius
        ? `🔒 Radius Held [L]`
        : `🔓 Hold Radius [L]`;
  }

  const flipBtn = document.getElementById('btn-flip-arc');
  const arcWayLabel = document.getElementById('arc-way-label');
  if (flipBtn) flipBtn.classList.toggle('active', state.preferMajorArc);
  if (arcWayLabel) {
    arcWayLabel.textContent = state.preferMajorArc ? 'Major Arc (>180°) [Tab]' : 'Minor Arc [Tab]';
  }

  document.getElementById('btn-mirror-sym')?.classList.toggle('active', state.freeplayMirror);
  updateStatusBanner();
}

function updateStatusBanner() {
  if (!statusBanner) return;
  const snapTag = state.hoverSnap?.label
    ? ` · Snapped to Pin ${state.hoverSnap.label}`
    : state.hoverSnap
    ? ' · Snapped to Intersection'
    : '';

  let prompt = '';
  if (!state.draft) {
    if (state.instrument === 'straightedge') {
      prompt = 'Straightedge: Click 1st pin to anchor ruler';
    } else if (state.instrument === 'arc') {
      prompt = 'Bold Ink Arc: Click 1/3 (Circle Center)';
    } else if (state.holdRadius && state.lockedRadius) {
      prompt = 'Locked Dividers: Click center pin to strike held radius immediately';
    } else {
      prompt = 'Compass: Click center pin to plant steel needle';
    }
  } else if (state.instrument === 'straightedge') {
    prompt = 'Straightedge: Click 2nd pin to draw stroke (Esc to cancel)';
  } else if (state.instrument === 'arc' && state.draft.phase === 1) {
    prompt = 'Bold Ink Arc: Click 2/3 (Arc Start Point on rim)';
  } else if (state.instrument === 'arc' && state.draft.phase === 2) {
    prompt = 'Bold Ink Arc: Sweep along curve & click 3/3 (Arc End Point · Tab flips Major/Minor)';
  } else {
    prompt = 'Compass: Open to radius pin & click to strike circle (Esc to cancel)';
  }
  statusBanner.textContent = `${prompt}${snapTag}`;
}

function requestRender() {
  const step = getActiveStep();
  const nextTarget =
    state.showGhostHint && step
      ? step.targets.find((_, idx) => !state.matchedTargetIndices.has(idx)) || null
      : null;

  lastViewport = renderTracingStage(canvas, {
    viewMode: state.viewMode,
    splitPercent: state.splitPercent,
    showChalk: state.showChalk,
    showLabels: state.showLabels,
    zoom: state.zoom,
    panX: state.panX,
    panY: state.panY,
    primitives: state.primitives,
    floorPoints: state.floorPoints,
    highlightPointIds: step?.highlightPoints || [],
    hoverSnap: state.hoverSnap,
    ghostDemo: nextTarget,
    draft: buildDraftPreview(),
  });
}

function syncAllUI() {
  updateToolbarDOM();
  renderCurriculumSidebar(lessonListEl, state, {
    onSelectLesson: (id) => loadLesson(id),
  });
  renderGuideSidebar(guideContentEl, state, {
    onSelectLesson: (id) => loadLesson(id),
    onOpenPlate: (slug) => openPlatesModal(slug),
    onOpenCodex: () => openCodexModal(),
    onSwitchGuided: () => loadLesson(state.currentLesson.id),
    onSetViewMode: (vm) => {
      state.viewMode = vm;
      syncAllUI();
    },
    onToggleHint: () => {
      state.showGhostHint = !state.showGhostHint;
      syncAllUI();
    },
    onAutoCompleteStep: () => autoCompleteCurrentStep(),
  });
  requestRender();
}

function findMagneticSnap(sx, sy) {
  const world = lastViewport.toWorld(sx, sy);
  const step = getActiveStep();
  const hiSet = new Set(step?.highlightPoints || []);

  // In phase 2 of swept arc, constrain endpoint onto the active circle!
  if (state.instrument === 'arc' && state.draft?.phase === 2) {
    const c = state.draft.center;
    const r = state.draft.radius;
    let bestRimPin = null;
    let bestScore = 22;
    for (const p of state.floorPoints) {
      if (Math.abs(dist(c, p) - r) <= 0.028) {
        const sp = lastViewport.toScreen(p);
        const dPx = Math.hypot(sp.x - sx, sp.y - sy);
        if (dPx < bestScore) {
          bestScore = dPx;
          bestRimPin = p;
        }
      }
    }
    if (bestRimPin) return bestRimPin;
    const ang = angleOf(c, world);
    return polar(c.x, c.y, r, ang);
  }

  let best = null;
  let bestScore = 19;
  for (const p of state.floorPoints) {
    const sp = lastViewport.toScreen(p);
    const dPx = Math.hypot(sp.x - sx, sp.y - sy);
    if (dPx > 19) continue;
    const bonus = (p.id && hiSet.has(p.id)) || (p.label && hiSet.has(p.label)) ? -3.5 : p.label ? -1.5 : 0;
    if (dPx + bonus < bestScore) {
      bestScore = dPx + bonus;
      best = p;
    }
  }
  return best;
}

function buildDraftPreview() {
  if (!state.draft) return null;
  const cursor = state.hoverSnap || state.cursorWorld;
  const isInk = state.strokeWeight === 'ink' || state.instrument === 'arc' || state.instrument === 'full-circle';

  if (state.instrument === 'straightedge') {
    const kind = state.strokeWeight === 'ink' ? 'ink-segment' : 'construction-line';
    return {
      isInk: kind === 'ink-segment',
      startPt: state.draft.startPt,
      cursorWorld: cursor,
      previewPrim: { kind, p1: state.draft.startPt, p2: cursor, order: 2 },
    };
  }

  if (state.instrument === 'arc') {
    const c = state.draft.center;
    if (state.draft.phase === 1) {
      const r = Math.max(0.01, dist(c, cursor));
      return {
        isInk: false,
        center: c,
        cursorWorld: cursor,
        previewPrim: { kind: 'construction-circle', cx: c.x, cy: c.y, r },
      };
    }
    const arcPrim = buildArcFromThreeInputs(c, state.draft.startPt, cursor, {
      viaAngle: state.draft.viaAngle,
      preferMajor: state.preferMajorArc,
    });
    return {
      isInk: true,
      center: c,
      cursorWorld: cursor,
      previewPrim: { ...arcPrim, order: 1 },
    };
  }

  const c = state.draft.center;
  const r = Math.max(0.01, dist(c, cursor));
  const kind = isInk ? 'ink-circle' : 'construction-circle';
  return {
    isInk,
    center: c,
    cursorWorld: cursor,
    previewPrim: { kind, cx: c.x, cy: c.y, r, order: 2 },
  };
}

function commitUserPrimitive(prim) {
  const added = [prim];
  if (state.appMode === 'freeplay' && (state.freeplaySymmetry > 1 || state.freeplayMirror)) {
    added.push(
      ...generateSymmetryEchoes(prim, state.freeplaySymmetry, {
        mirror: state.freeplayMirror,
      })
    );
  }

  state.undoStack.push({
    prevLen: state.primitives.length,
    stepIndex: state.stepIndex,
    matched: new Set(state.matchedTargetIndices),
  });

  if (prim.r) state.lockedRadius = prim.r;

  const step = getActiveStep();
  if (!step) {
    state.primitives.push(...added);
    recomputePoints();
    requestRender();
    return;
  }

  // Check if stroke matches any remaining step target!
  let matchedIdx = -1;
  for (let i = 0; i < step.targets.length; i++) {
    if (state.matchedTargetIndices.has(i)) continue;
    if (matchesTargetPrimitive(prim, step.targets[i])) {
      matchedIdx = i;
      break;
    }
  }

  if (matchedIdx !== -1) {
    // Snap committed primitive to exact mathematical target so downstream intersections stay exact!
    const exactTarget = { ...step.targets[matchedIdx] };
    state.primitives.push(exactTarget);
    state.matchedTargetIndices.add(matchedIdx);
    state.showGhostHint = false;

    if (state.matchedTargetIndices.size >= step.targets.length) {
      advanceCompletedStep(step);
    } else {
      recomputePoints();
      syncToolToNextTarget();
      showToast(`Stroke ${state.matchedTargetIndices.size} of ${step.targets.length} etched!`);
      syncAllUI();
    }
    return;
  }

  const nearMiss = checkNearMissFeedback(
    prim,
    step.targets.filter((_, i) => !state.matchedTargetIndices.has(i))
  );
  if (nearMiss) {
    showToast(nearMiss, 3800);
    return;
  }

  // Allow auxiliary thin chalk lines anytime as scratch work
  if (prim.kind === 'construction-line' || prim.kind === 'construction-circle') {
    state.primitives.push(prim);
    recomputePoints();
    showToast('Auxiliary chalk guide added (Undo [Z] to remove)');
    requestRender();
  } else {
    showToast('That ink stroke missed the step’s target anchors — try 💡 Ghost Hint!', 3200);
  }
}

function advanceCompletedStep(completedStep) {
  if (completedStep.landmarks?.length) {
    state.landmarks.push(...completedStep.landmarks);
  }

  const echoes = completedStep.echoes || [];
  state.stepIndex += 1;
  state.matchedTargetIndices = new Set();

  const nextStep = state.currentLesson.steps[state.stepIndex];
  if (nextStep?.landmarks?.length) {
    state.landmarks.push(...nextStep.landmarks);
  }

  if (echoes.length > 0) {
    // Cascade rotational symmetry echoes smoothly around the rose!
    echoes.forEach((echoPrim, idx) => {
      setTimeout(() => {
        state.primitives.push({ ...echoPrim });
        recomputePoints();
        if (idx === echoes.length - 1) {
          finishStepTransition(echoes.length);
        } else {
          requestRender();
        }
      }, Math.min(450, (idx + 1) * Math.max(22, Math.floor(380 / echoes.length))));
    });
  } else {
    recomputePoints();
    finishStepTransition(0);
  }
}

function finishStepTransition(echoCount) {
  if (state.stepIndex >= state.currentLesson.steps.length) {
    state.completedLessonIds.add(state.currentLesson.id);
    saveCompletedSet(state.completedLessonIds);
    showToast('✠ Opus Perfectum! Try View II (Carved Split) or View III (Stained Glass)!', 4600);
  } else if (echoCount > 0) {
    showToast(`Symmetry propagated (${echoCount} radial echoes carved)!`);
  }
  syncToolToNextTarget();
  syncAllUI();
}

function autoCompleteCurrentStep() {
  const step = getActiveStep();
  if (!step) return;
  state.undoStack.push({
    prevLen: state.primitives.length,
    stepIndex: state.stepIndex,
    matched: new Set(state.matchedTargetIndices),
  });
  for (let i = 0; i < step.targets.length; i++) {
    if (!state.matchedTargetIndices.has(i)) {
      state.primitives.push({ ...step.targets[i] });
      state.matchedTargetIndices.add(i);
    }
  }
  advanceCompletedStep(step);
}

// ============================================================================
// Canvas Pointer, Wheel & Keyboard Wiring
// ============================================================================

let isPanning = false;
let panStart = { x: 0, y: 0, ox: 0, oy: 0 };

canvas.addEventListener('pointermove', (e) => {
  const rect = canvas.getBoundingClientRect();
  const sx = e.clientX - rect.left;
  const sy = e.clientY - rect.top;

  if (isPanning) {
    state.panX = panStart.ox + (e.clientX - panStart.x);
    state.panY = panStart.oy + (e.clientY - panStart.y);
    requestRender();
    return;
  }

  state.cursorWorld = lastViewport.toWorld(sx, sy);
  state.hoverSnap = findMagneticSnap(sx, sy);

  // Record intermediate sweep hint angle when drawing a 3-click arc
  if (state.instrument === 'arc' && state.draft?.phase === 2) {
    const activePt = state.hoverSnap || state.cursorWorld;
    const ang = angleOf(state.draft.center, activePt);
    const startAng = angleOf(state.draft.center, state.draft.startPt);
    if (Math.abs(ang - startAng) > 0.22 && state.draft.viaAngle === null) {
      state.draft.viaAngle = ang;
    }
  }

  updateStatusBanner();
  requestRender();
});

canvas.addEventListener('pointerdown', (e) => {
  if (e.button === 1 || (e.button === 0 && e.altKey)) {
    isPanning = true;
    panStart = { x: e.clientX, y: e.clientY, ox: state.panX, oy: state.panY };
    return;
  }
  if (e.button !== 0) return;

  const rect = canvas.getBoundingClientRect();
  const sx = e.clientX - rect.left;
  const sy = e.clientY - rect.top;
  const targetPt = findMagneticSnap(sx, sy) || lastViewport.toWorld(sx, sy);

  if (state.instrument === 'straightedge') {
    if (!state.draft) {
      state.draft = { startPt: targetPt };
    } else {
      if (dist(state.draft.startPt, targetPt) > 0.015) {
        const kind = state.strokeWeight === 'ink' ? 'ink-segment' : 'construction-line';
        commitUserPrimitive({ kind, p1: state.draft.startPt, p2: targetPt, order: 2 });
      }
      state.draft = null;
    }
  } else if (state.instrument === 'arc') {
    if (!state.draft) {
      state.draft = { phase: 1, center: targetPt, startPt: null, radius: 0, viaAngle: null };
    } else if (state.draft.phase === 1) {
      const r = dist(state.draft.center, targetPt);
      if (r > 0.015) {
        state.draft.phase = 2;
        state.draft.startPt = targetPt;
        state.draft.radius = r;
        state.draft.viaAngle = null;
      }
    } else if (state.draft.phase === 2) {
      if (dist(state.draft.startPt, targetPt) > 0.012) {
        const arcPrim = buildArcFromThreeInputs(state.draft.center, state.draft.startPt, targetPt, {
          viaAngle: state.draft.viaAngle,
          preferMajor: state.preferMajorArc,
        });
        commitUserPrimitive({ ...arcPrim, order: 1 });
      }
      state.draft = null;
    }
  } else {
    // Compass or Full Ink Circle
    const isInk = state.strokeWeight === 'ink' || state.instrument === 'full-circle';
    const kind = isInk ? 'ink-circle' : 'construction-circle';
    if (!state.draft && state.holdRadius && state.lockedRadius) {
      commitUserPrimitive({ kind, cx: targetPt.x, cy: targetPt.y, r: state.lockedRadius, order: 2 });
    } else if (!state.draft) {
      state.draft = { center: targetPt };
    } else {
      const r = dist(state.draft.center, targetPt);
      if (r > 0.015) {
        commitUserPrimitive({ kind, cx: state.draft.center.x, cy: state.draft.center.y, r, order: 2 });
      }
      state.draft = null;
    }
  }

  updateStatusBanner();
  requestRender();
});

window.addEventListener('pointerup', () => {
  isPanning = false;
});

canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.09 : 0.92;
    state.zoom = Math.max(0.55, Math.min(3.5, state.zoom * factor));
    requestRender();
  },
  { passive: false }
);

// ============================================================================
// Button & Shortcut Bindings
// ============================================================================

function setWeight(w) {
  state.strokeWeight = w;
  if (w === 'chalk' && (state.instrument === 'arc' || state.instrument === 'full-circle')) {
    state.instrument = 'compass';
  }
  state.draft = null;
  updateToolbarDOM();
  requestRender();
}

function setInstrument(inst) {
  state.instrument = inst;
  if (inst === 'arc' || inst === 'full-circle') {
    state.strokeWeight = 'ink';
  }
  state.draft = null;
  updateToolbarDOM();
  requestRender();
}

function handleUndo() {
  if (state.draft) {
    state.draft = null;
    updateStatusBanner();
    requestRender();
    return;
  }
  const snap = state.undoStack.pop();
  if (!snap) {
    showToast('Nothing to undo on this slab.');
    return;
  }
  state.primitives.length = snap.prevLen;
  state.stepIndex = snap.stepIndex;
  state.matchedTargetIndices = snap.matched;
  recomputePoints();
  syncAllUI();
}

function handleResetSlab() {
  const now = Date.now();
  if (now > state.resetArmedUntil) {
    state.resetArmedUntil = now + 3200;
    showToast('Click ⟲ Reset again within 3s to clear this stone slab');
    return;
  }
  state.resetArmedUntil = 0;
  if (state.appMode === 'freeplay') {
    enterFreeplayMode();
  } else {
    loadLesson(state.currentLesson.id);
    showToast('Slab dressed & reset to Step 1');
  }
}

document.getElementById('btn-mode-guided')?.addEventListener('click', () => loadLesson(state.currentLesson.id));
document.getElementById('btn-mode-freeplay')?.addEventListener('click', enterFreeplayMode);
document.getElementById('btn-open-codex')?.addEventListener('click', () => openCodexModal());
document.getElementById('btn-open-plates')?.addEventListener('click', () => openPlatesModal());

document.getElementById('view-epure')?.addEventListener('click', () => { state.viewMode = 'epure'; syncAllUI(); });
document.getElementById('view-split')?.addEventListener('click', () => { state.viewMode = 'split'; syncAllUI(); });
document.getElementById('view-vitrail')?.addEventListener('click', () => { state.viewMode = 'vitrail'; syncAllUI(); });
document.getElementById('split-slider')?.addEventListener('input', (e) => {
  state.splitPercent = Number(e.target.value);
  requestRender();
});

document.getElementById('btn-toggle-chalk')?.addEventListener('click', () => {
  state.showChalk = !state.showChalk;
  updateToolbarDOM();
  requestRender();
});
document.getElementById('btn-toggle-labels')?.addEventListener('click', () => {
  state.showLabels = !state.showLabels;
  updateToolbarDOM();
  requestRender();
});
document.getElementById('btn-export-png')?.addEventListener('click', () => {
  requestRender();
  const a = document.createElement('a');
  a.download = `${state.appMode === 'freeplay' ? 'gothic-freeplay' : state.currentLesson.id}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
  showToast('Exported PNG of your carved tracing slab!');
});

document.getElementById('weight-chalk')?.addEventListener('click', () => setWeight('chalk'));
document.getElementById('weight-ink')?.addEventListener('click', () => setWeight('ink'));
document.getElementById('tool-compass')?.addEventListener('click', () => setInstrument('compass'));
document.getElementById('tool-arc')?.addEventListener('click', () => setInstrument('arc'));
document.getElementById('tool-full-circle')?.addEventListener('click', () => setInstrument('full-circle'));
document.getElementById('tool-straightedge')?.addEventListener('click', () => setInstrument('straightedge'));

document.getElementById('btn-lock-radius')?.addEventListener('click', () => {
  if (!state.lockedRadius) {
    showToast('Strike at least one circle first so your dividers have a radius to hold!');
    return;
  }
  state.holdRadius = !state.holdRadius;
  updateToolbarDOM();
});

document.getElementById('btn-flip-arc')?.addEventListener('click', () => {
  state.preferMajorArc = !state.preferMajorArc;
  updateToolbarDOM();
  requestRender();
});

document.getElementById('btn-undo')?.addEventListener('click', handleUndo);
document.getElementById('btn-reset-slab')?.addEventListener('click', handleResetSlab);

document.getElementById('symmetry-select')?.addEventListener('change', (e) => {
  state.freeplaySymmetry = Math.max(1, Math.min(24, Number(e.target.value) || 12));
});
document.getElementById('btn-mirror-sym')?.addEventListener('click', () => {
  state.freeplayMirror = !state.freeplayMirror;
  updateToolbarDOM();
});

window.addEventListener('keydown', (e) => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
  if (e.key === 'Escape') {
    closeVaultModal();
    state.draft = null;
    updateStatusBanner();
    requestRender();
  } else if (e.key === '1') {
    setWeight('chalk');
  } else if (e.key === '2') {
    setWeight('ink');
  } else if (e.key === 'c' || e.key === 'C') {
    setInstrument('compass');
  } else if (e.key === 'a' || e.key === 'A') {
    setInstrument('arc');
  } else if (e.key === 'o' || e.key === 'O') {
    setInstrument('full-circle');
  } else if (e.key === 's' || e.key === 'S') {
    setInstrument('straightedge');
  } else if (e.key === 'l' || e.key === 'L') {
    document.getElementById('btn-lock-radius')?.click();
  } else if (e.key === 'Tab' && state.instrument === 'arc') {
    e.preventDefault();
    document.getElementById('btn-flip-arc')?.click();
  } else if (e.key === 'z' || e.key === 'Z') {
    handleUndo();
  }
});

window.addEventListener('resize', () => requestRender());

initVaultControls();
loadLesson(ALL_LESSONS[0].id);
