import { AdventDayConfig } from '../calendar/calendarConfig';
import { FlameColorwayId } from '../worlds/flamePuzzle/flameTextures';
import { VegetableStatusItem } from '../worlds/fijiJungle/fijiJungleWorld';

const SVG_NS = 'http://www.w3.org/2000/svg';

/** Safely construct crisp inline SVG icons via createElementNS (no innerHTML / string parsing) */
function makeIcon(paths: readonly string[], viewBox = '0 0 24 24'): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  for (const d of paths) {
    const p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', d);
    svg.appendChild(p);
  }
  return svg;
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export type HudMode = 'calendar' | 'transition' | 'puzzle' | 'jungle';

export interface HudCallbacks {
  onBackToCalendar: () => void;
  onResealFlaps: () => void;
  onToggleMute: () => boolean;
  onColorwayChange: (id: FlameColorwayId) => void;
  onToggleGuide: () => boolean;
  onToggleRotateMode: () => boolean;
  onHint: () => void;
  onResetPuzzle: () => void;
  onResetView: () => void;
  onJungleHint: () => void;
  onJungleResetView: () => void;
  onJungleResetGame: () => void;
  onDismissPreview: () => void;
}

/**
 * Translucent brass-and-glass HUD built exclusively with safe DOM APIs.
 * Keeps ~92% of the screen completely open for the immersive 3D calendar & portal worlds.
 */
export class HudController {
  private readonly portalFlash: HTMLDivElement;

  private readonly calendarLeftGroup: HTMLDivElement;
  private readonly calendarRightGroup: HTMLDivElement;
  private readonly puzzleLeftGroup: HTMLDivElement;
  private readonly puzzleRightGroup: HTMLDivElement;
  private readonly jungleLeftGroup: HTMLDivElement;
  private readonly jungleRightGroup: HTMLDivElement;

  private readonly progressCountEl: HTMLSpanElement;
  private readonly jungleCountEl: HTMLSpanElement;
  private readonly jungleDotsRow: HTMLDivElement;
  private readonly guideBtn: HTMLButtonElement;
  private readonly rotateBtn: HTMLButtonElement;
  private readonly muteButtons: HTMLButtonElement[] = [];
  private readonly swatchBtns = new Map<FlameColorwayId, HTMLButtonElement>();

  private readonly reticleWrap: HTMLDivElement;
  private readonly reticleDot: HTMLDivElement;
  private readonly reticlePrompt: HTMLDivElement;
  private readonly reticlePromptName: HTMLSpanElement;
  private readonly reticlePromptKey: HTMLSpanElement;

  private readonly hintBar: HTMLDivElement;
  private readonly toastEl: HTMLDivElement;
  private readonly revealCard: HTMLDivElement;
  private readonly jungleRevealCard: HTMLDivElement;
  private readonly previewCard: HTMLDivElement;
  private readonly previewTitle: HTMLHeadingElement;
  private readonly previewDesc: HTMLParagraphElement;

  private toastTimeout: number | null = null;
  private mode: HudMode = 'calendar';
  private calendarHintDismissed = false;
  private puzzleHintDismissed = false;
  private junglePointerLocked = false;
  private jungleHasTarget = false;

  constructor(root: HTMLElement, callbacks: HudCallbacks) {
    // Warm radial flash overlay fired subtly right as camera pierces a portal plane
    this.portalFlash = el('div');
    this.portalFlash.id = 'portal-flash';
    document.body.appendChild(this.portalFlash);

    // Top row
    const topRow = el('div', 'hud-row');

    // Calendar mode top-left: subtle brand badge
    this.calendarLeftGroup = el('div', 'hud-group');
    const brand = el('div', 'hud-brand');
    brand.appendChild(el('span', 'hud-brand-dot'));
    brand.appendChild(el('span', 'hud-brand-title', 'Advent Portals'));
    this.calendarLeftGroup.appendChild(brand);

    // Calendar mode top-right: Re-seal flaps + Audio mute
    this.calendarRightGroup = el('div', 'hud-group');
    const resealBtn = el('button', 'hud-pill hud-btn');
    resealBtn.type = 'button';
    resealBtn.title = 'Re-seal all torn paper flaps';
    resealBtn.appendChild(
      makeIcon([
        'M3 12a9 9 0 1 0 3-6.7L3 8',
        'M3 3v5h5',
      ]),
    );
    resealBtn.appendChild(el('span', 'hud-btn-label-sm', 'Re-seal Flaps'));
    resealBtn.addEventListener('click', () => callbacks.onResealFlaps());

    const muteBtnCal = this.createMuteButton(callbacks);
    this.calendarRightGroup.append(resealBtn, muteBtnCal);

    // Day 1 Puzzle mode top-left: Back to Calendar + Progress counter
    this.puzzleLeftGroup = el('div', 'hud-group hidden hud-overlay-left');
    const backBtn = el('button', 'hud-pill hud-btn');
    backBtn.type = 'button';
    backBtn.appendChild(makeIcon(['M19 12H5', 'M12 19l-7-7 7-7']));
    backBtn.appendChild(el('span', undefined, 'Calendar'));
    backBtn.addEventListener('click', () => callbacks.onBackToCalendar());

    const progressPill = el('div', 'hud-pill');
    progressPill.appendChild(
      makeIcon([
        'M12 2c.5 4.2-3 6.2-3 10a5 5 0 0 0 10 0c0-2.7-1.4-4.7-3-6.5-.3 1.8-1.4 2.7-2.2 2.7 1-2.5.4-4.7-1.8-6.2z',
      ]),
    );
    this.progressCountEl = el('span', 'hud-progress-count', '0 / 22');
    progressPill.appendChild(this.progressCountEl);

    this.puzzleLeftGroup.append(backBtn, progressPill);

    // Day 1 Puzzle mode top-right: Colorways, Guide, Rotate Mode, Hint, Reset View, Reset, Sound
    this.puzzleRightGroup = el('div', 'hud-group hidden hud-overlay-right');

    const swatchGroup = el('div', 'swatch-group');
    swatchGroup.title = 'Switch flame colorway';
    const swatchSpecs: { id: FlameColorwayId; cls: string; label: string }[] = [
      { id: 'classic', cls: 'swatch-classic', label: 'Classic Red & Orange flame' },
      { id: 'lavender', cls: 'swatch-lavender', label: 'Lavender & Purple flame' },
      { id: 'amber', cls: 'swatch-amber', label: 'Amber & Yellow flame' },
    ];
    for (const s of swatchSpecs) {
      const sb = el('button', `swatch-btn ${s.cls}${s.id === 'classic' ? ' active' : ''}`);
      sb.type = 'button';
      sb.title = s.label;
      sb.setAttribute('aria-label', s.label);
      sb.addEventListener('click', () => {
        this.setActiveSwatch(s.id);
        callbacks.onColorwayChange(s.id);
      });
      this.swatchBtns.set(s.id, sb);
      swatchGroup.appendChild(sb);
    }

    this.guideBtn = el('button', 'hud-pill hud-btn active');
    this.guideBtn.type = 'button';
    this.guideBtn.title = 'Toggle silhouette outline guide';
    this.guideBtn.appendChild(
      makeIcon([
        'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z',
        'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
      ]),
    );
    this.guideBtn.appendChild(el('span', 'hud-btn-label-sm', 'Guide'));
    this.guideBtn.addEventListener('click', () => {
      const on = callbacks.onToggleGuide();
      this.guideBtn.classList.toggle('active', on);
    });

    this.rotateBtn = el('button', 'hud-pill hud-btn');
    this.rotateBtn.type = 'button';
    this.rotateBtn.title = 'Challenge mode: scramble piece rotation (Q/E or scroll while holding)';
    this.rotateBtn.appendChild(
      makeIcon([
        'M21 12a9 9 0 1 1-2.64-6.36',
        'M21 3v6h-6',
      ]),
    );
    this.rotateBtn.appendChild(el('span', 'hud-btn-label-sm', 'Twist'));
    this.rotateBtn.addEventListener('click', () => {
      const on = callbacks.onToggleRotateMode();
      this.rotateBtn.classList.toggle('active', on);
      if (on) {
        this.showToast('Twist Challenge on — hold a piece & press Q/E or scroll to rotate');
      }
    });

    const hintBtn = el('button', 'hud-pill hud-btn');
    hintBtn.type = 'button';
    hintBtn.title = 'Highlight next piece (H)';
    hintBtn.appendChild(
      makeIcon([
        'M12 2l2.1 6.4L20.5 10l-6.4 1.6L12 18l-2.1-6.4L3.5 10l6.4-1.6L12 2z',
      ]),
    );
    hintBtn.appendChild(el('span', 'hud-btn-label-sm', 'Hint'));
    hintBtn.addEventListener('click', () => callbacks.onHint());

    const viewBtn = el('button', 'hud-pill hud-btn hud-btn-icon');
    viewBtn.type = 'button';
    viewBtn.title = 'Reset camera view (R)';
    viewBtn.setAttribute('aria-label', 'Reset camera view');
    viewBtn.appendChild(
      makeIcon([
        'M15 3h6v6',
        'M9 21H3v-6',
        'M21 3l-7 7',
        'M3 21l7-7',
      ]),
    );
    viewBtn.addEventListener('click', () => callbacks.onResetView());

    const resetBtn = el('button', 'hud-pill hud-btn hud-btn-icon');
    resetBtn.type = 'button';
    resetBtn.title = 'Shuffle & restart puzzle';
    resetBtn.setAttribute('aria-label', 'Reset puzzle');
    resetBtn.appendChild(
      makeIcon([
        'M3 12a9 9 0 1 0 3-6.7L3 8',
        'M3 3v5h5',
      ]),
    );
    resetBtn.addEventListener('click', () => {
      this.hideRevealCard();
      callbacks.onResetPuzzle();
    });

    const muteBtnPuz = this.createMuteButton(callbacks);

    this.puzzleRightGroup.append(
      swatchGroup,
      this.guideBtn,
      this.rotateBtn,
      hintBtn,
      viewBtn,
      resetBtn,
      muteBtnPuz,
    );

    // Day 3 Fiji Jungle mode top-left: Back to Calendar + Foraging Basket tracker pill
    this.jungleLeftGroup = el('div', 'hud-group hidden hud-overlay-left');
    const jBackBtn = el('button', 'hud-pill hud-btn hud-pill-jungle');
    jBackBtn.type = 'button';
    jBackBtn.appendChild(makeIcon(['M19 12H5', 'M12 19l-7-7 7-7']));
    jBackBtn.appendChild(el('span', undefined, 'Calendar'));
    jBackBtn.addEventListener('click', () => callbacks.onBackToCalendar());

    const basketPill = el('div', 'hud-pill hud-pill-jungle');
    basketPill.title = 'Hidden vegetables found across the Fiji jungle';
    basketPill.appendChild(
      makeIcon([
        'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z',
        'M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12',
      ]),
    );
    this.jungleCountEl = el('span', 'hud-progress-count', '0 / 5');
    this.jungleDotsRow = el('div', 'veg-dots-row');
    basketPill.append(this.jungleCountEl, this.jungleDotsRow);

    this.jungleLeftGroup.append(jBackBtn, basketPill);

    // Day 3 Fiji Jungle mode top-right: Breeze Hint, Return to Glade, Restart, Sound
    this.jungleRightGroup = el('div', 'hud-group hidden hud-overlay-right');

    const jHintBtn = el('button', 'hud-pill hud-btn hud-pill-jungle');
    jHintBtn.type = 'button';
    jHintBtn.title = 'Send a golden breeze toward the nearest hidden vegetable (H)';
    jHintBtn.appendChild(
      makeIcon([
        'M9.59 4.59A2 2 0 1 1 11 8H2',
        'M12.59 19.41A2 2 0 1 0 14 16H2',
        'M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2',
      ]),
    );
    jHintBtn.appendChild(el('span', 'hud-btn-label-sm', 'Breeze Hint'));
    jHintBtn.addEventListener('click', () => callbacks.onJungleHint());

    const jHomeBtn = el('button', 'hud-pill hud-btn hud-btn-icon hud-pill-jungle');
    jHomeBtn.type = 'button';
    jHomeBtn.title = 'Return to sunlit glade (R)';
    jHomeBtn.setAttribute('aria-label', 'Return to sunlit glade');
    jHomeBtn.appendChild(
      makeIcon([
        'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z',
        'M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z',
      ]),
    );
    jHomeBtn.addEventListener('click', () => callbacks.onJungleResetView());

    const jResetBtn = el('button', 'hud-pill hud-btn hud-btn-icon hud-pill-jungle');
    jResetBtn.type = 'button';
    jResetBtn.title = 'Re-hide all 5 vegetables';
    jResetBtn.setAttribute('aria-label', 'Re-hide vegetables');
    jResetBtn.appendChild(
      makeIcon([
        'M3 12a9 9 0 1 0 3-6.7L3 8',
        'M3 3v5h5',
      ]),
    );
    jResetBtn.addEventListener('click', () => {
      this.hideJungleRevealCard();
      callbacks.onJungleResetGame();
    });

    const muteBtnJungle = this.createMuteButton(callbacks);
    muteBtnJungle.classList.add('hud-pill-jungle');

    this.jungleRightGroup.append(jHintBtn, jHomeBtn, jResetBtn, muteBtnJungle);

    const leftSlot = el('div', 'hud-slot');
    leftSlot.append(this.calendarLeftGroup, this.puzzleLeftGroup, this.jungleLeftGroup);

    const rightSlot = el('div', 'hud-slot');
    rightSlot.append(this.calendarRightGroup, this.puzzleRightGroup, this.jungleRightGroup);

    topRow.append(leftSlot, rightSlot);

    // Subtle first-person center reticle & interact prompt (only shown inside Day 3 Fiji Jungle)
    this.reticleWrap = el('div', 'jungle-reticle-wrap hidden');
    this.reticleDot = el('div', 'jungle-reticle-dot');
    this.reticlePrompt = el('div', 'jungle-reticle-prompt hidden');
    this.reticlePromptKey = el('span', 'jungle-prompt-key', 'Click / E');
    this.reticlePromptName = el('span', 'jungle-prompt-name', 'Pick up');
    this.reticlePrompt.append(this.reticlePromptKey, this.reticlePromptName);
    this.reticleWrap.append(this.reticleDot, this.reticlePrompt);

    // Floating toast notification
    this.toastEl = el('div', 'hud-toast hidden');

    // Bottom stack: subtle hint bar, mystery portal preview card, and reveal cards
    const bottomArea = el('div', 'hud-bottom');

    // Mystery day preview card (when tearing open future days 5..23)
    this.previewCard = el('div', 'portal-preview-card hidden');
    this.previewTitle = el('h2', 'portal-preview-title', 'Day 5 Portal');
    this.previewDesc = el('p', 'portal-preview-desc', 'This portal world is being crafted soon.');
    const closePreviewBtn = el('button', 'hud-pill hud-btn', 'Keep Exploring');
    closePreviewBtn.type = 'button';
    closePreviewBtn.addEventListener('click', () => {
      this.hideMysteryPreview();
      callbacks.onDismissPreview();
    });
    this.previewCard.append(this.previewTitle, this.previewDesc, closePreviewBtn);

    // Day 1 Grand finale reveal card on solving Survivor Flame Puzzle
    this.revealCard = el('div', 'reveal-card hidden');
    this.revealCard.appendChild(el('div', 'reveal-kicker', '✦  Day 1 Secret Message Revealed  ✦'));
    this.revealCard.appendChild(el('h1', 'reveal-message', "let's make a game together!"));
    const actions = el('div', 'reveal-actions');

    const inspectBtn = el('button', 'hud-pill hud-btn hud-btn-primary', 'Inspect in 3D');
    inspectBtn.type = 'button';
    inspectBtn.addEventListener('click', () => this.hideRevealCard());

    const replayBtn = el('button', 'hud-pill hud-btn', 'Play Again');
    replayBtn.type = 'button';
    replayBtn.addEventListener('click', () => {
      this.hideRevealCard();
      callbacks.onResetPuzzle();
    });

    const backHomeBtn = el('button', 'hud-pill hud-btn', '← Back to Calendar');
    backHomeBtn.type = 'button';
    backHomeBtn.addEventListener('click', () => {
      this.hideRevealCard();
      callbacks.onBackToCalendar();
    });

    actions.append(inspectBtn, replayBtn, backHomeBtn);
    this.revealCard.appendChild(actions);

    // Day 3 Fiji Jungle Grand Celebration Card when all 5 hidden vegetables are found
    this.jungleRevealCard = el('div', 'reveal-card reveal-card-jungle hidden');
    this.jungleRevealCard.appendChild(
      el('div', 'reveal-kicker reveal-kicker-jungle', '✦  All 5 Jungle Vegetables Found  ✦'),
    );
    this.jungleRevealCard.appendChild(
      el('h1', 'reveal-message reveal-message-jungle', "Let's make vegetal potage!"),
    );
    this.jungleRevealCard.appendChild(
      el('p', 'reveal-submessage-jungle', '(Like from the tokyo boat)'),
    );

    const vegRow = el('div', 'reveal-veg-tags');
    const vegLabels: ReadonlyArray<readonly [string, string]> = [
      ['carrot', 'Carrot'],
      ['pumpkin', 'Kabocha'],
      ['turnip', 'Turnip'],
      ['tomato', 'Tomato'],
      ['leek', 'Leek'],
    ];
    for (const [id, label] of vegLabels) {
      const chip = el('span', 'reveal-veg-chip');
      chip.appendChild(el('span', `veg-dot veg-dot-${id} found`));
      chip.appendChild(document.createTextNode(label));
      vegRow.appendChild(chip);
    }
    this.jungleRevealCard.appendChild(vegRow);

    const jActions = el('div', 'reveal-actions');
    const jKeepBtn = el('button', 'hud-pill hud-btn hud-btn-jungle-primary', 'Keep Exploring');
    jKeepBtn.type = 'button';
    jKeepBtn.addEventListener('click', () => this.hideJungleRevealCard());

    const jReplayBtn = el('button', 'hud-pill hud-btn hud-pill-jungle', 'Play Again');
    jReplayBtn.type = 'button';
    jReplayBtn.addEventListener('click', () => {
      this.hideJungleRevealCard();
      callbacks.onJungleResetGame();
    });

    const jCalBtn = el('button', 'hud-pill hud-btn hud-pill-jungle', '← Back to Calendar');
    jCalBtn.type = 'button';
    jCalBtn.addEventListener('click', () => {
      this.hideJungleRevealCard();
      callbacks.onBackToCalendar();
    });

    jActions.append(jKeepBtn, jReplayBtn, jCalBtn);
    this.jungleRevealCard.appendChild(jActions);

    this.hintBar = el('div', 'hud-hint');
    this.setCalendarHintText();

    bottomArea.append(this.previewCard, this.revealCard, this.jungleRevealCard, this.hintBar);

    root.replaceChildren(topRow, this.reticleWrap, this.toastEl, bottomArea);
  }

  private createMuteButton(callbacks: HudCallbacks): HTMLButtonElement {
    const btn = el('button', 'hud-pill hud-btn hud-btn-icon');
    btn.type = 'button';
    btn.title = 'Toggle sound effects';
    btn.setAttribute('aria-label', 'Toggle sound effects');
    this.renderSpeakerIcon(btn, false);
    this.muteButtons.push(btn);
    btn.addEventListener('click', () => {
      const muted = callbacks.onToggleMute();
      for (const mb of this.muteButtons) {
        this.renderSpeakerIcon(mb, muted);
      }
    });
    return btn;
  }

  private renderSpeakerIcon(btn: HTMLButtonElement, muted: boolean): void {
    btn.replaceChildren(
      muted
        ? makeIcon([
            'M11 5L6 9H2v6h4l5 4V5z',
            'M23 9l-6 6',
            'M17 9l6 6',
          ])
        : makeIcon([
            'M11 5L6 9H2v6h4l5 4V5z',
            'M15.54 8.46a5 5 0 0 1 0 7.07',
            'M19.07 4.93a10 10 0 0 1 0 14.14',
          ]),
    );
  }

  private setActiveSwatch(id: FlameColorwayId): void {
    for (const [k, btn] of this.swatchBtns) {
      btn.classList.toggle('active', k === id);
    }
  }

  private setCalendarHintText(): void {
    this.hintBar.replaceChildren();
    this.hintBar.appendChild(document.createTextNode('Grab & drag a flap to '));
    this.hintBar.appendChild(el('strong', undefined, 'tear it open'));
    this.hintBar.appendChild(document.createTextNode(' · Explore '));
    this.hintBar.appendChild(el('strong', undefined, 'Day 1'));
    this.hintBar.appendChild(document.createTextNode(' or '));
    this.hintBar.appendChild(el('strong', undefined, 'Day 3'));
  }

  private setPuzzleHintText(): void {
    this.hintBar.replaceChildren();
    this.hintBar.appendChild(el('strong', undefined, 'Drag pieces'));
    this.hintBar.appendChild(document.createTextNode(' onto the stand · '));
    this.hintBar.appendChild(el('strong', undefined, 'Drag sky'));
    this.hintBar.appendChild(document.createTextNode(' to orbit in 3D · '));
    this.hintBar.appendChild(el('strong', undefined, 'Scroll'));
    this.hintBar.appendChild(document.createTextNode(' to zoom'));
  }

  private setJungleHintText(): void {
    this.hintBar.replaceChildren();
    if (this.junglePointerLocked) {
      this.hintBar.appendChild(el('strong', undefined, 'WASD / Arrows'));
      this.hintBar.appendChild(document.createTextNode(' walk · '));
      this.hintBar.appendChild(el('strong', undefined, 'Shift'));
      this.hintBar.appendChild(document.createTextNode(' sprint · '));
      this.hintBar.appendChild(el('strong', undefined, 'C'));
      this.hintBar.appendChild(document.createTextNode(' crouch · '));
      this.hintBar.appendChild(el('strong', undefined, 'H'));
      this.hintBar.appendChild(document.createTextNode(' breeze hint · '));
      this.hintBar.appendChild(el('strong', undefined, 'Esc'));
      this.hintBar.appendChild(document.createTextNode(' cursor'));
    } else {
      this.hintBar.appendChild(el('strong', undefined, 'Click jungle'));
      this.hintBar.appendChild(document.createTextNode(' to look freely (or drag) · '));
      this.hintBar.appendChild(el('strong', undefined, 'WASD / Arrows'));
      this.hintBar.appendChild(document.createTextNode(' to walk · Find '));
      this.hintBar.appendChild(el('strong', undefined, '5 hidden vegetables'));
    }
  }

  private updateReticleVisibility(): void {
    const showWrap = this.mode === 'jungle' && (this.junglePointerLocked || this.jungleHasTarget);
    this.reticleWrap.classList.toggle('hidden', !showWrap);
    this.reticleDot.classList.toggle('hidden', !this.junglePointerLocked);
    this.reticleDot.classList.toggle('active', this.jungleHasTarget);
  }

  public setMode(next: HudMode): void {
    this.mode = next;
    const isCal = next === 'calendar';
    const isPuz = next === 'puzzle';
    const isJun = next === 'jungle';

    this.calendarLeftGroup.classList.toggle('hidden', !isCal);
    this.calendarRightGroup.classList.toggle('hidden', !isCal);
    this.puzzleLeftGroup.classList.toggle('hidden', !isPuz);
    this.puzzleRightGroup.classList.toggle('hidden', !isPuz);
    this.jungleLeftGroup.classList.toggle('hidden', !isJun);
    this.jungleRightGroup.classList.toggle('hidden', !isJun);

    if (next === 'transition') {
      this.hintBar.classList.add('hidden');
      this.hideMysteryPreview();
      this.hideRevealCard();
      this.hideJungleRevealCard();
    } else if (isCal) {
      this.setCalendarHintText();
      this.hintBar.classList.toggle('hidden', this.calendarHintDismissed);
      this.hideRevealCard();
      this.hideJungleRevealCard();
    } else if (isPuz) {
      this.setPuzzleHintText();
      this.hintBar.classList.toggle('hidden', this.puzzleHintDismissed);
      this.hideMysteryPreview();
      this.hideJungleRevealCard();
    } else if (isJun) {
      this.setJungleHintText();
      this.hintBar.classList.remove('hidden');
      this.hideMysteryPreview();
      this.hideRevealCard();
    }

    this.updateReticleVisibility();
  }

  public dismissCalendarHint(): void {
    this.calendarHintDismissed = true;
    if (this.mode === 'calendar') {
      this.hintBar.classList.add('hidden');
    }
  }

  public dismissPuzzleHint(): void {
    this.puzzleHintDismissed = true;
    if (this.mode === 'puzzle') {
      this.hintBar.classList.add('hidden');
    }
  }

  public updateProgress(placed: number, total: number): void {
    this.progressCountEl.textContent = `${placed} / ${total}`;
  }

  public updateJungleVegetables(items: VegetableStatusItem[]): void {
    const foundCount = items.filter((v) => v.found).length;
    this.jungleCountEl.textContent = `${foundCount} / ${items.length}`;
    this.jungleDotsRow.replaceChildren();
    for (const item of items) {
      const dot = el('span', `veg-dot veg-dot-${item.id}${item.found ? ' found' : ''}`);
      dot.title = item.found ? `${item.name} (found!)` : 'Hidden vegetable';
      dot.setAttribute('aria-label', item.found ? `${item.name} found` : 'Hidden vegetable');
      this.jungleDotsRow.appendChild(dot);
    }
  }

  public setJungleTarget(target: { name: string; spotLabel: string } | null): void {
    this.jungleHasTarget = target !== null;
    if (target) {
      this.reticlePromptName.textContent = `Pick up ${target.name}`;
      this.reticlePrompt.classList.remove('hidden');
    } else {
      this.reticlePrompt.classList.add('hidden');
    }
    this.updateReticleVisibility();
  }

  public setJunglePointerLocked(locked: boolean): void {
    this.junglePointerLocked = locked;
    if (this.mode === 'jungle') {
      this.setJungleHintText();
    }
    this.updateReticleVisibility();
  }

  public showRevealCard(): void {
    this.hintBar.classList.add('hidden');
    this.revealCard.classList.remove('hidden');
  }

  public hideRevealCard(): void {
    this.revealCard.classList.add('hidden');
  }

  public showJungleRevealCard(): void {
    this.hintBar.classList.add('hidden');
    this.jungleRevealCard.classList.remove('hidden');
  }

  public hideJungleRevealCard(): void {
    this.jungleRevealCard.classList.add('hidden');
  }

  public showMysteryPreview(cfg: AdventDayConfig): void {
    this.previewTitle.textContent = `Day ${cfg.day} — Coming Soon`;
    this.previewDesc.textContent = cfg.subtitle;
    this.previewCard.classList.remove('hidden');
    this.hintBar.classList.add('hidden');
  }

  public hideMysteryPreview(): void {
    this.previewCard.classList.add('hidden');
  }

  public setPortalFlash(opacity: number, theme: 'ember' | 'jungle' = 'ember'): void {
    this.portalFlash.classList.toggle('flash-jungle', theme === 'jungle');
    this.portalFlash.style.opacity = String(Math.max(0, Math.min(1, opacity)));
  }

  public showToast(message: string, durationMs = 3000): void {
    this.toastEl.textContent = message;
    this.toastEl.classList.remove('hidden');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.toastEl.classList.add('hidden');
      this.toastTimeout = null;
    }, durationMs);
  }
}
