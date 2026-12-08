/**
 * Automated Mathematical Verification Suite for All 18 Gothic Constructions.
 * Proves that in every step of every lesson:
 * 1. Every target primitive can be constructed using ONLY points already present on the floor
 *    (seedPoints + endpoints/centers + pairwise intersections of previously drawn primitives)!
 * 2. Simulated user clicks on those exact discovered floor points pass `matchesTargetPrimitive`!
 */

import { ALL_LESSONS } from './public/curriculum.js';
import { GOTHIC_TECHNIQUES } from './public/techniques.js';
import {
  dist,
  arcEndpoints,
  arcMidpoint,
  computeFloorPoints,
  buildArcFromThreeInputs,
  matchesTargetPrimitive,
} from './public/geometry.js';

let totalSteps = 0;
let totalTargets = 0;
const failures = [];

function findPointOnFloor(floorPoints, targetPt, tol = 0.012) {
  let best = null;
  let bestD = Infinity;
  for (const fp of floorPoints) {
    const d = dist(fp, targetPt);
    if (d <= tol && d < bestD) {
      bestD = d;
      best = fp;
    }
  }
  return best;
}

function findRadiusPointOnFloor(floorPoints, center, radius, tol = 0.012) {
  let best = null;
  let bestErr = Infinity;
  for (const fp of floorPoints) {
    const err = Math.abs(dist(center, fp) - radius);
    if (err <= tol && err < bestErr && dist(center, fp) > 1e-4) {
      bestErr = err;
      best = fp;
    }
  }
  return best;
}

for (const lesson of ALL_LESSONS) {
  const primitives = [...(lesson.initialPrimitives || [])];
  const landmarks = [...(lesson.seedPoints || [])];

  for (let sIdx = 0; sIdx < lesson.steps.length; sIdx++) {
    const step = lesson.steps[sIdx];
    totalSteps++;
    let lockedDividerRadius = null;

    // Simulate sequential execution of targets within the step (since target[0] can create intersections for target[1]!)
    for (let tIdx = 0; tIdx < step.targets.length; tIdx++) {
      totalTargets++;
      const target = step.targets[tIdx];
      const floorPts = computeFloorPoints(lesson.seedPoints, primitives, landmarks);

      let simulated = null;
      if (target.kind === 'construction-line' || target.kind === 'ink-segment') {
        const p1 = findPointOnFloor(floorPts, target.p1);
        const p2 = findPointOnFloor(floorPts, target.p2);
        if (!p1 || !p2) {
          failures.push(
            `[${lesson.id}] Step ${sIdx + 1} ("${step.title}") target #${tIdx + 1} (${target.kind}): ` +
              `missing endpoint on floor -> p1Found=${Boolean(p1)} (${target.p1.x.toFixed(3)},${target.p1.y.toFixed(3)}), ` +
              `p2Found=${Boolean(p2)} (${target.p2.x.toFixed(3)},${target.p2.y.toFixed(3)})`
          );
        } else {
          simulated = { kind: target.kind, p1, p2 };
        }
      } else if (target.kind === 'construction-circle' || target.kind === 'ink-circle') {
        const c = findPointOnFloor(floorPts, { x: target.cx, y: target.cy });
        const rPt = findRadiusPointOnFloor(floorPts, { x: target.cx, y: target.cy }, target.r);
        const canUseDivider =
          lockedDividerRadius !== null && Math.abs(lockedDividerRadius - target.r) <= 0.012;

        if (!c || (!rPt && !canUseDivider)) {
          failures.push(
            `[${lesson.id}] Step ${sIdx + 1} ("${step.title}") target #${tIdx + 1} (${target.kind}): ` +
              `centerFound=${Boolean(c)} (${target.cx.toFixed(3)},${target.cy.toFixed(3)}), ` +
              `radiusPtFound=${Boolean(rPt)} (r=${target.r.toFixed(4)}, divider=${lockedDividerRadius})`
          );
        } else {
          const rActual = rPt ? dist(c, rPt) : lockedDividerRadius;
          simulated = { kind: target.kind, cx: c.x, cy: c.y, r: rActual };
          lockedDividerRadius = rActual;
        }
      } else if (target.kind === 'ink-arc') {
        const ends = arcEndpoints(target);
        const mid = arcMidpoint(target);
        const c = findPointOnFloor(floorPts, { x: target.cx, y: target.cy });
        const sPt = findPointOnFloor(floorPts, ends.start);
        const ePt = findPointOnFloor(floorPts, ends.end);
        if (!c || !sPt || !ePt) {
          failures.push(
            `[${lesson.id}] Step ${sIdx + 1} ("${step.title}") target #${tIdx + 1} (ink-arc): ` +
              `center=${Boolean(c)} start=${Boolean(sPt)} (${ends.start.x.toFixed(3)},${ends.start.y.toFixed(3)}) ` +
              `end=${Boolean(ePt)} (${ends.end.x.toFixed(3)},${ends.end.y.toFixed(3)})`
          );
        } else {
          const viaAngle = Math.atan2(mid.y - c.y, mid.x - c.x);
          simulated = buildArcFromThreeInputs(c, sPt, ePt, { viaAngle });
        }
      }

      if (simulated && !matchesTargetPrimitive(simulated, target)) {
        failures.push(
          `[${lesson.id}] Step ${sIdx + 1} ("${step.title}") target #${tIdx + 1}: simulated stroke failed matchesTargetPrimitive!`
        );
      }

      // Commit target to floor before next target in same step
      primitives.push(target);
    }

    // Commit step landmarks and echoes
    if (step.landmarks) landmarks.push(...step.landmarks);
    if (step.echoes) primitives.push(...step.echoes);
  }
}

// Verify all 7 Techniques build cleanly
for (const tech of GOTHIC_TECHNIQUES) {
  const diag = tech.buildDiagram();
  if (!diag || !Array.isArray(diag.primitives) || diag.primitives.length === 0) {
    failures.push(`Technique ${tech.id} failed to build diagram`);
  }
}

if (failures.length > 0) {
  console.error(`FAILED (${failures.length} issues across ${ALL_LESSONS.length} lessons):`);
  for (const f of failures) {
    console.error('  ✗ ' + f);
  }
  process.exit(1);
} else {
  console.log(
    `✓ VERIFIED ALL ${ALL_LESSONS.length} LESSONS, ${totalSteps} STEPS, ${totalTargets} TARGET STROKES, AND ${GOTHIC_TECHNIQUES.length} TECHNIQUES!`
  );
}
