/**
 * Left Curriculum Panel & Right Step-by-Step Master Mason Guide Panel Builders.
 * 100% XSS-safe DOM construction via ./dom.js.
 */

import { el, clearEl } from './dom.js';
import { GUILD_RANKS, ALL_LESSONS } from './curriculum.js';

export function renderCurriculumSidebar(container, state, handlers) {
  if (!container) return;
  clearEl(container);

  for (const rank of GUILD_RANKS) {
    const rankLessons = ALL_LESSONS.filter((l) => l.rank === rank.rank);
    const block = el(
      'div',
      { className: 'rank-block' },
      el(
        'div',
        { className: 'rank-banner' },
        el('div', { className: 'rank-banner-title', text: `Rank ${rank.roman} · ${rank.title}` }),
        el('div', { className: 'rank-banner-sub', text: rank.subtitle })
      )
    );

    for (const lesson of rankLessons) {
      const isCurrent = state.appMode === 'guided' && state.currentLesson.id === lesson.id;
      const isDone = state.completedLessonIds.has(lesson.id);
      const cls = [
        'lesson-card',
        isCurrent ? 'active' : '',
        isDone ? 'completed' : '',
      ]
        .filter(Boolean)
        .join(' ');

      const card = el(
        'button',
        {
          type: 'button',
          className: cls,
          onClick: () => handlers.onSelectLesson(lesson.id),
        },
        el('span', { className: 'lesson-num', text: isDone ? '✓' : String(lesson.number) }),
        el(
          'div',
          null,
          el('div', { className: 'lesson-card-title', text: lesson.title }),
          el('div', {
            className: 'lesson-card-meta',
            text: `${lesson.difficulty} · ${lesson.steps.length} steps`,
          })
        )
      );
      block.appendChild(card);
    }

    container.appendChild(block);
  }
}

export function renderGuideSidebar(container, state, handlers) {
  if (!container) return;
  clearEl(container);

  if (state.appMode === 'freeplay') {
    container.appendChild(
      el(
        'div',
        { className: 'guide-header-box' },
        el('div', { className: 'etched-micro', text: 'MASTER MASON SANDBOX' }),
        el('h2', { className: 'guide-lesson-title', text: 'Freeplay Rose Tracing Floor' }),
        el('p', {
          className: 'guide-historical',
          text: 'Design your own Gothic tracery and rose windows! Choose a rotational symmetry order (1× to 24×) in the bottom dock and optional spoke mirroring.',
        })
      )
    );

    container.appendChild(
      el(
        'div',
        { className: 'active-step-tablet' },
        el('h3', { className: 'step-title', text: 'Master Mason Tips' }),
        el(
          'ul',
          { className: 'guide-historical' },
          el('li', { text: 'Use Thin Chalk [1] to lay concentric rings and Vesica bisectors without cluttering the carved stone.' }),
          el('li', { text: 'Switch to Bold Ink [2] with Ink Arc [A], Ink Circle [O], or Straightedge [S] to carve final stone mullions.' }),
          el('li', { text: 'Press [L] (Hold Radius) to lock your last compass opening and step equal circles around the oculus!' }),
          el('li', { text: 'Toggle View II (Billings Split) or View III (Stained Glass Rose) at the top bar anytime.' })
        ),
        el(
          'div',
          { className: 'guide-actions' },
          el('button', {
            type: 'button',
            className: 'stone-btn full-span brass-accent',
            text: 'Open 7 Circle Techniques Codex',
            onClick: () => handlers.onOpenCodex(),
          }),
          el('button', {
            type: 'button',
            className: 'stone-btn full-span',
            text: 'Return to Step-by-Step Curriculum',
            onClick: () => handlers.onSwitchGuided(),
          })
        )
      )
    );
    return;
  }

  const lesson = state.currentLesson;
  const totalSteps = lesson.steps.length;
  const isFinished = state.stepIndex >= totalSteps;

  // Lesson Header
  const headerBox = el(
    'div',
    { className: 'guide-header-box' },
    el('div', {
      className: 'etched-micro',
      text: `LESSON ${lesson.number} OF ${ALL_LESSONS.length} · ${lesson.difficulty.toUpperCase()}`,
    }),
    el('h2', { className: 'guide-lesson-title', text: lesson.title }),
    el('div', { className: 'etched-caption', text: lesson.subtitle }),
    el('p', { className: 'guide-historical', text: lesson.historicalNote })
  );

  if (lesson.plateSlug) {
    headerBox.appendChild(
      el(
        'div',
        { className: 'mt-sm' },
        el('button', {
          type: 'button',
          className: 'stone-chip',
          text: '📜 Inspect Original Billings Engraving',
          onClick: () => handlers.onOpenPlate(lesson.plateSlug),
        })
      )
    );
  }
  container.appendChild(headerBox);

  // Step Progress Strip
  const strip = el('div', { className: 'step-progress-strip' });
  for (let i = 0; i < totalSteps; i++) {
    const pipCls =
      i < state.stepIndex
        ? 'step-pip done'
        : i === state.stepIndex
        ? 'step-pip current'
        : 'step-pip';
    strip.appendChild(el('div', { className: pipCls, title: `Step ${i + 1}: ${lesson.steps[i].title}` }));
  }
  container.appendChild(strip);

  // Active Step or Completion Tablet
  if (isFinished) {
    const nextIdx = ALL_LESSONS.findIndex((l) => l.id === lesson.id) + 1;
    const nextLesson = nextIdx < ALL_LESSONS.length ? ALL_LESSONS[nextIdx] : null;

    container.appendChild(
      el(
        'div',
        { className: 'completion-tablet' },
        el('div', { className: 'etched-micro', text: 'OPUS PERFECTUM · STONE CARVED' }),
        el('h3', { className: 'guide-lesson-title', text: 'Masterpiece Complete!' }),
        el('p', {
          className: 'step-instruction',
          text: 'Inspect how your thin chalk construction lines birth the 3D carved limestone moldings and stained glass!',
        }),
        el(
          'div',
          { className: 'guide-actions' },
          el('button', {
            type: 'button',
            className: 'stone-btn',
            text: 'II · Carved Split',
            onClick: () => handlers.onSetViewMode('split'),
          }),
          el('button', {
            type: 'button',
            className: 'stone-btn brass-accent',
            text: 'III · Stained Glass',
            onClick: () => handlers.onSetViewMode('vitrail'),
          }),
          nextLesson
            ? el('button', {
                type: 'button',
                className: 'stone-btn full-span active',
                text: `Next Construction: ${nextLesson.number}. ${nextLesson.title} →`,
                onClick: () => handlers.onSelectLesson(nextLesson.id),
              })
            : null
        )
      )
    );
  } else {
    const step = lesson.steps[state.stepIndex];
    const doneCount = state.matchedTargetIndices.size;
    const reqCount = step.targets.length;

    const modeLabel =
      step.mode === 'construction' ? 'Thin Chalk [1]' : 'Bold Iron-Gall Ink [2]';

    const tablet = el(
      'div',
      { className: 'active-step-tablet' },
      el(
        'div',
        { className: 'step-badge-row' },
        el('span', {
          className: `mode-pill ${step.mode}`,
          text: modeLabel,
        }),
        el('span', {
          className: 'etched-micro',
          text: `Step ${state.stepIndex + 1}/${totalSteps} · ${doneCount}/${reqCount} strokes`,
        })
      ),
      step.techniqueTag
        ? el('div', { className: 'etched-micro', text: step.techniqueTag })
        : null,
      el('h3', { className: 'step-title', text: step.title }),
      el('p', { className: 'step-instruction', text: step.instruction }),
      step.whyItWorks
        ? el(
            'div',
            { className: 'why-box' },
            el('strong', { text: 'Geometric Law: ' }),
            el('span', { text: step.whyItWorks })
          )
        : null,
      el(
        'div',
        { className: 'guide-actions' },
        el('button', {
          type: 'button',
          className: 'stone-chip',
          text: state.showGhostHint ? '✦ Ghost Shown' : '💡 Show Ghost Hint',
          onClick: () => handlers.onToggleHint(),
        }),
        el('button', {
          type: 'button',
          className: 'stone-chip',
          text: '⚡ Auto-Draw Step',
          onClick: () => handlers.onAutoCompleteStep(),
        })
      )
    );
    container.appendChild(tablet);
  }

  // Step checklist history
  const hist = el('div', { className: 'step-history-list' });
  lesson.steps.forEach((st, idx) => {
    const status = idx < state.stepIndex ? '✓' : idx === state.stepIndex ? '▸' : '·';
    hist.appendChild(
      el(
        'div',
        { className: idx === state.stepIndex ? 'history-row current' : 'history-row' },
        el('span', { text: `${status} ${idx + 1}. ${st.title}` }),
        el('span', { text: st.mode === 'ink' ? 'Ink' : 'Chalk' })
      )
    );
  });
  container.appendChild(hist);
}
