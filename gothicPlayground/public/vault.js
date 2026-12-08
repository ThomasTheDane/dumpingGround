/**
 * Mason's Vault Modals:
 *  1. Interactive Codex of the 7 Sacred Circle-Positioning Techniques
 *  2. Historical 1842 & 1849 Copperplate Gallery + Treatise Reader
 */

import { el, clearEl } from './dom.js';
import { GOTHIC_TECHNIQUES } from './techniques.js';
import { REFERENCE_PLATES } from './curriculum.js';
import { renderTracingStage } from './renderer.js';

let cachedTreatiseText = null;

export function closeVaultModal() {
  const modal = document.getElementById('vault-modal');
  if (modal) modal.classList.add('hidden');
}

export function initVaultControls() {
  const modal = document.getElementById('vault-modal');
  const closeBtn = document.getElementById('btn-close-vault');
  if (closeBtn) closeBtn.addEventListener('click', closeVaultModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeVaultModal();
    });
  }
}

export function openCodexModal(selectedId = null) {
  const modal = document.getElementById('vault-modal');
  const titleEl = document.getElementById('vault-title');
  const bodyEl = document.getElementById('vault-body');
  if (!modal || !titleEl || !bodyEl) return;

  titleEl.textContent = 'SEVEN SACRED TECHNIQUES OF CIRCLE POSITIONING';
  modal.classList.remove('hidden');

  let activeTech =
    GOTHIC_TECHNIQUES.find((t) => t.id === selectedId) || GOTHIC_TECHNIQUES[0];
  let previewMode = 'epure';

  function renderCodexView() {
    clearEl(bodyEl);
    const listCol = el('div', { className: 'lesson-scroll' });
    for (const tech of GOTHIC_TECHNIQUES) {
      const isSelected = tech.id === activeTech.id;
      const card = el(
        'button',
        {
          type: 'button',
          className: isSelected ? 'lesson-card active' : 'lesson-card',
          onClick: () => {
            activeTech = tech;
            renderCodexView();
          },
        },
        el('span', { className: 'lesson-num', text: tech.numeral }),
        el(
          'div',
          null,
          el('div', { className: 'lesson-card-title', text: tech.latin }),
          el('div', { className: 'lesson-card-meta', text: tech.title })
        )
      );
      listCol.appendChild(card);
    }

    const diagCanvas = el('canvas');
    const canvasBox = el('div', { className: 'codex-canvas-box' }, diagCanvas);
    const modeRow = el(
      'div',
      { className: 'view-mode-group' },
      el('button', {
        type: 'button',
        className: previewMode === 'epure' ? 'stone-chip active' : 'stone-chip',
        text: 'Épure Diagram',
        onClick: () => {
          previewMode = 'epure';
          drawTechCanvas();
          renderCodexView();
        },
      }),
      el('button', {
        type: 'button',
        className: previewMode === 'split' ? 'stone-chip active' : 'stone-chip',
        text: 'Billings Carved Split',
        onClick: () => {
          previewMode = 'split';
          drawTechCanvas();
          renderCodexView();
        },
      })
    );

    const stepsList = el(
      'ol',
      { className: 'guide-historical' },
      activeTech.howToPosition.map((rule) => el('li', { text: rule }))
    );

    const textCol = el(
      'div',
      null,
      el('div', { className: 'etched-micro', text: `TECHNIQUE ${activeTech.numeral} · ${activeTech.latin}` }),
      el('h3', { className: 'guide-lesson-title', text: activeTech.title }),
      el('div', { className: 'formula-banner', text: activeTech.ratioFormula }),
      el('p', { className: 'step-instruction', text: activeTech.summary }),
      el('div', { className: 'etched-micro', text: 'STEP-BY-STEP CIRCLE PLACEMENT' }),
      stepsList,
      el(
        'div',
        { className: 'why-box' },
        el('strong', { text: 'Cathedrals & Plates Using This Law: ' }),
        el('span', { text: activeTech.usedIn })
      )
    );

    const detail = el(
      'div',
      { className: 'codex-detail' },
      el('div', null, canvasBox, el('div', { className: 'step-progress-strip' }, modeRow)),
      textCol
    );

    bodyEl.appendChild(el('div', { className: 'codex-grid' }, listCol, detail));

    function drawTechCanvas() {
      const diag = activeTech.buildDiagram();
      requestAnimationFrame(() => {
        renderTracingStage(diagCanvas, {
          viewMode: previewMode,
          splitPercent: 52,
          showChalk: true,
          showLabels: true,
          primitives: diag.primitives,
          floorPoints: diag.points.map((p) => ({ ...p, sourceKind: 'given', priority: true })),
          highlightPointIds: [],
          zoom: 0.96,
        });
      });
    }
    drawTechCanvas();
  }

  renderCodexView();
}

export function openPlatesModal(initialSlug = null) {
  const modal = document.getElementById('vault-modal');
  const titleEl = document.getElementById('vault-title');
  const bodyEl = document.getElementById('vault-body');
  if (!modal || !titleEl || !bodyEl) return;

  titleEl.textContent = 'R.W. BILLINGS (1842 & 1849) PLATES & MASON’S TREATISE';
  modal.classList.remove('hidden');

  let activeTab = 'plates';
  let focusedPlate =
    REFERENCE_PLATES.find((p) => p.slug === initialSlug) || null;

  async function renderView() {
    clearEl(bodyEl);

    const tabBar = el(
      'div',
      { className: 'stone-bar' },
      el(
        'div',
        { className: 'view-mode-group' },
        el('button', {
          type: 'button',
          className: activeTab === 'plates' ? 'stone-chip active' : 'stone-chip',
          text: '13 Historical Copperplate Engravings',
          onClick: () => {
            activeTab = 'plates';
            focusedPlate = null;
            renderView();
          },
        }),
        el('button', {
          type: 'button',
          className: activeTab === 'treatise' ? 'stone-chip active' : 'stone-chip',
          text: 'Master Mason’s Geometric Treatise',
          onClick: () => {
            activeTab = 'treatise';
            renderView();
          },
        })
      ),
      el('span', {
        className: 'etched-micro',
        text: 'Click any engraving to inspect its half-skeleton / half-carved tracery in full scale',
      })
    );
    bodyEl.appendChild(tabBar);

    if (activeTab === 'treatise') {
      const box = el('pre', {
        className: 'active-step-tablet treatise-pre',
        text: cachedTreatiseText || 'Unrolling parchment treatise…',
      });
      bodyEl.appendChild(box);
      if (!cachedTreatiseText) {
        try {
          const resp = await fetch('/treatise.md');
          cachedTreatiseText = resp.ok ? await resp.text() : 'Treatise unavailable.';
          box.textContent = cachedTreatiseText;
        } catch {
          box.textContent = 'Could not load /treatise.md.';
        }
      }
      return;
    }

    if (focusedPlate) {
      const focusCard = el(
        'div',
        { className: 'active-step-tablet focused-plate-box' },
        el(
          'div',
          { className: 'step-badge-row' },
          el('strong', { className: 'step-title', text: `${focusedPlate.title} (${focusedPlate.year})` }),
          el('button', {
            type: 'button',
            className: 'stone-chip',
            text: '← All 13 Plates',
            onClick: () => {
              focusedPlate = null;
              renderView();
            },
          })
        ),
        el('img', {
          src: `/plates/${focusedPlate.slug}.png`,
          alt: focusedPlate.title,
          className: 'focused-plate-img',
        })
      );
      bodyEl.appendChild(focusCard);
    }

    const grid = el('div', { className: 'plates-grid mt-md' });
    for (const plate of REFERENCE_PLATES) {
      const card = el(
        'div',
        { className: 'plate-card' },
        el('img', {
          src: `/plates/${plate.slug}.png`,
          alt: plate.title,
          loading: 'lazy',
        }),
        el('div', { className: 'lesson-card-title', text: plate.title }),
        el(
          'div',
          { className: 'step-badge-row' },
          el('span', { className: 'etched-micro', text: `London · ${plate.year}` }),
          el('button', {
            type: 'button',
            className: 'stone-chip',
            text: 'Inspect Plate',
            onClick: () => {
              focusedPlate = plate;
              renderView();
              bodyEl.scrollTop = 0;
            },
          })
        )
      );
      grid.appendChild(card);
    }
    bodyEl.appendChild(grid);
  }

  renderView();
}
