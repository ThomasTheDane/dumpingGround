import { AdventDayConfig } from '../calendar/calendarConfig';
import { FlameColorwayId } from '../worlds/flamePuzzle/flameTextures';
import { VegetableStatusItem } from '../worlds/fijiJungle/fijiJungleWorld';
import { BalanceHudSnapshot } from '../worlds/footBalance/footBalanceWorld';
import { StackHudSnapshot } from '../worlds/wordStack/wordStackWorld';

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

export type HudMode = 'calendar' | 'transition' | 'puzzle' | 'jungle' | 'balance' | 'stack';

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
  onBalanceStart: () => void;
  onBalanceReset: () => void;
  onBalanceResetView: () => void;
  onStackPickBlock: (blockId: number) => void;
  onStackUndoDescramble: () => void;
  onStackClearDescramble: () => void;
  onStackDrop: () => void;
  onStackRestartWord: () => void;
  onStackRestartAll: () => void;
  onStackResetView: () => void;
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
  private readonly balanceLeftGroup: HTMLDivElement;
  private readonly balanceRightGroup: HTMLDivElement;
  private readonly stackLeftGroup: HTMLDivElement;
  private readonly stackRightGroup: HTMLDivElement;

  private readonly progressCountEl: HTMLSpanElement;
  private readonly jungleCountEl: HTMLSpanElement;
  private readonly jungleDotsRow: HTMLDivElement;
  private readonly balanceTimerPill: HTMLDivElement;
  private readonly balanceTimerEl: HTMLSpanElement;
  private readonly balanceBestEl: HTMLSpanElement;
  private readonly balanceMilestoneBanner: HTMLDivElement;
  private readonly balanceControlStrip: HTMLDivElement;
  private readonly balanceBallMarker: HTMLDivElement;
  private readonly balanceWindBadge: HTMLSpanElement;
  private readonly keyBadgeW: HTMLSpanElement;
  private readonly keyBadgeS: HTMLSpanElement;
  private readonly keyBadgeUp: HTMLSpanElement;
  private readonly keyBadgeDown: HTMLSpanElement;
  private readonly balanceReadyCard: HTMLDivElement;
  private readonly balanceFailCard: HTMLDivElement;
  private readonly balanceFailStats: HTMLParagraphElement;
  private readonly balancePrizeCard: HTMLDivElement;
  private readonly balancePrizeSub: HTMLParagraphElement;
  private readonly stackWordLabelEl: HTMLSpanElement;
  private readonly stackStabilityPill: HTMLDivElement;
  private readonly stackStabilityEl: HTMLSpanElement;
  private readonly stackWordBanner: HTMLDivElement;
  private readonly stackWordBannerText: HTMLSpanElement;
  private readonly stackPickerDock: HTMLDivElement;
  private readonly stackPickerPrompt: HTMLDivElement;
  private readonly stackSlotsWrap: HTMLDivElement;
  private readonly stackSlotsRow: HTMLDivElement;
  private readonly stackUndoBtn: HTMLButtonElement;
  private readonly stackClearBtn: HTMLButtonElement;
  private readonly stackPickerRow: HTMLDivElement;
  private readonly stackQueueRow: HTMLDivElement;
  private readonly stackDropBtn: HTMLButtonElement;
  private readonly stackVictoryCard: HTMLDivElement;
  private readonly stackPickCb: (blockId: number) => void;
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
  private milestoneTimeout: number | null = null;
  private stackBannerTimeout: number | null = null;
  private mode: HudMode = 'calendar';
  private calendarHintDismissed = false;
  private puzzleHintDismissed = false;
  private junglePointerLocked = false;
  private jungleHasTarget = false;

  constructor(root: HTMLElement, callbacks: HudCallbacks) {
    this.stackPickCb = callbacks.onStackPickBlock;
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

    // Day 5 Foot-Balance Beam Relay mode top-left: Back to Calendar + Timer + Best Time
    this.balanceLeftGroup = el('div', 'hud-group hidden hud-overlay-left');
    const bBackBtn = el('button', 'hud-pill hud-btn hud-pill-balance');
    bBackBtn.type = 'button';
    bBackBtn.appendChild(makeIcon(['M19 12H5', 'M12 19l-7-7 7-7']));
    bBackBtn.appendChild(el('span', undefined, 'Calendar'));
    bBackBtn.addEventListener('click', () => callbacks.onBackToCalendar());

    this.balanceTimerPill = el('div', 'hud-pill hud-pill-balance balance-timer-pill');
    this.balanceTimerPill.appendChild(
      makeIcon([
        'M12 6v6l4 2',
        'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z',
      ]),
    );
    this.balanceTimerEl = el('span', 'hud-progress-count', '0.0s / 30.0s');
    this.balanceTimerPill.appendChild(this.balanceTimerEl);

    const bestPill = el('div', 'hud-pill hud-pill-balance');
    bestPill.title = 'Best balance streak this session';
    bestPill.appendChild(
      makeIcon([
        'M6 9H4.5a2.5 2.5 0 0 1 0-5H6',
        'M18 9h1.5a2.5 2.5 0 0 0 0-5H18',
        'M4 22h16',
        'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22',
        'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22',
        'M18 2H6v7a6 6 0 0 0 12 0V2z',
      ]),
    );
    this.balanceBestEl = el('span', 'hud-progress-count', 'Best 0.0s');
    bestPill.appendChild(this.balanceBestEl);

    this.balanceLeftGroup.append(bBackBtn, this.balanceTimerPill, bestPill);

    // Day 5 Foot-Balance mode top-right: Reset Camera, Restart Round, Mute
    this.balanceRightGroup = el('div', 'hud-group hidden hud-overlay-right');

    const bViewBtn = el('button', 'hud-pill hud-btn hud-btn-icon hud-pill-balance');
    bViewBtn.type = 'button';
    bViewBtn.title = 'Reset camera view (R)';
    bViewBtn.setAttribute('aria-label', 'Reset camera view');
    bViewBtn.appendChild(
      makeIcon([
        'M15 3h6v6',
        'M9 21H3v-6',
        'M21 3l-7 7',
        'M3 21l7-7',
      ]),
    );
    bViewBtn.addEventListener('click', () => {
      bViewBtn.blur();
      callbacks.onBalanceResetView();
    });

    const bResetBtn = el('button', 'hud-pill hud-btn hud-pill-balance');
    bResetBtn.type = 'button';
    bResetBtn.title = 'Restart balance round';
    bResetBtn.appendChild(
      makeIcon([
        'M3 12a9 9 0 1 0 3-6.7L3 8',
        'M3 3v5h5',
      ]),
    );
    bResetBtn.appendChild(el('span', 'hud-btn-label-sm', 'Restart'));
    bResetBtn.addEventListener('click', () => {
      bResetBtn.blur();
      this.hideBalanceOverlays();
      callbacks.onBalanceReset();
    });

    const muteBtnBalance = this.createMuteButton(callbacks);
    muteBtnBalance.classList.add('hud-pill-balance');

    this.balanceRightGroup.append(bViewBtn, bResetBtn, muteBtnBalance);

    // Day 7 Word Tower Stacking mode top-left: Back to Calendar + Word Progress + Live Stability
    this.stackLeftGroup = el('div', 'hud-group hidden hud-overlay-left');
    const sBackBtn = el('button', 'hud-pill hud-btn hud-pill-stack');
    sBackBtn.type = 'button';
    sBackBtn.appendChild(makeIcon(['M19 12H5', 'M12 19l-7-7 7-7']));
    sBackBtn.appendChild(el('span', undefined, 'Calendar'));
    sBackBtn.addEventListener('click', () => callbacks.onBackToCalendar());

    const wordPill = el('div', 'hud-pill hud-pill-stack');
    wordPill.appendChild(
      makeIcon([
        'M4 18h16',
        'M6 14h12',
        'M8 10h8',
        'M10 6h4',
      ]),
    );
    this.stackWordLabelEl = el('span', 'hud-progress-count', 'Word 1 / 3 · Silo');
    wordPill.appendChild(this.stackWordLabelEl);

    this.stackStabilityPill = el('div', 'hud-pill hud-pill-stack stack-stability-pill');
    this.stackStabilityPill.appendChild(
      makeIcon([
        'M12 3v18',
        'M5 12h14',
        'M5 12l2 4H3l2-4z',
        'M19 12l2 4h-4l2-4z',
      ]),
    );
    this.stackStabilityEl = el('span', undefined, 'Steady');
    this.stackStabilityPill.appendChild(this.stackStabilityEl);

    this.stackLeftGroup.append(sBackBtn, wordPill, this.stackStabilityPill);

    // Day 7 Word Tower Stacking mode top-right: Reset Camera, Restart Word, Mute
    this.stackRightGroup = el('div', 'hud-group hidden hud-overlay-right');

    const sViewBtn = el('button', 'hud-pill hud-btn hud-btn-icon hud-pill-stack');
    sViewBtn.type = 'button';
    sViewBtn.title = 'Reset camera view (R)';
    sViewBtn.setAttribute('aria-label', 'Reset camera view');
    sViewBtn.appendChild(
      makeIcon([
        'M15 3h6v6',
        'M9 21H3v-6',
        'M21 3l-7 7',
        'M3 21l7-7',
      ]),
    );
    sViewBtn.addEventListener('click', () => {
      sViewBtn.blur();
      callbacks.onStackResetView();
    });

    const sRestartBtn = el('button', 'hud-pill hud-btn hud-pill-stack');
    sRestartBtn.type = 'button';
    sRestartBtn.title = 'Restart current word tower';
    sRestartBtn.appendChild(
      makeIcon([
        'M3 12a9 9 0 1 0 3-6.7L3 8',
        'M3 3v5h5',
      ]),
    );
    sRestartBtn.appendChild(el('span', 'hud-btn-label-sm', 'Restart Word'));
    sRestartBtn.addEventListener('click', () => {
      sRestartBtn.blur();
      this.hideStackOverlays();
      callbacks.onStackRestartWord();
    });

    const muteBtnStack = this.createMuteButton(callbacks);
    muteBtnStack.classList.add('hud-pill-stack');

    this.stackRightGroup.append(sViewBtn, sRestartBtn, muteBtnStack);

    const leftSlot = el('div', 'hud-slot');
    leftSlot.append(
      this.calendarLeftGroup,
      this.puzzleLeftGroup,
      this.jungleLeftGroup,
      this.balanceLeftGroup,
      this.stackLeftGroup,
    );

    const rightSlot = el('div', 'hud-slot');
    rightSlot.append(
      this.calendarRightGroup,
      this.puzzleRightGroup,
      this.jungleRightGroup,
      this.balanceRightGroup,
      this.stackRightGroup,
    );

    topRow.append(leftSlot, rightSlot);

    // Non-blocking top-center Word Complete celebration banner for Day 7
    this.stackWordBanner = el('div', 'balance-milestone-banner stack-word-banner hidden');
    this.stackWordBanner.appendChild(el('span', 'balance-milestone-star', '✦'));
    this.stackWordBannerText = el('span', 'balance-milestone-text', 'Word Complete!');
    this.stackWordBanner.appendChild(this.stackWordBannerText);
    this.stackWordBanner.appendChild(el('span', 'balance-milestone-star', '✦'));

    // Non-blocking top-center milestone banner for Day 5 ("Mission Accomplished, now see how long you can go")
    this.balanceMilestoneBanner = el('div', 'balance-milestone-banner hidden');
    this.balanceMilestoneBanner.appendChild(el('span', 'balance-milestone-star', '✦'));
    this.balanceMilestoneBanner.appendChild(
      el('span', 'balance-milestone-text', 'Mission Accomplished, now see how long you can go'),
    );
    this.balanceMilestoneBanner.appendChild(el('span', 'balance-milestone-star', '✦'));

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

    // Day 5 Ready / Start Card (shown on entering before first key press)
    this.balanceReadyCard = el('div', 'balance-card balance-ready-card hidden');
    this.balanceReadyCard.appendChild(el('div', 'reveal-kicker balance-kicker', '✦  Day 5 · Two-Player Survivor Challenge  ✦'));
    this.balanceReadyCard.appendChild(el('h2', 'balance-card-title', 'Foot-Balance Beam Relay'));
    this.balanceReadyCard.appendChild(
      el(
        'p',
        'balance-card-desc',
        'Balance the ball together using only your feet. Both feet drift naturally — gently counter-adjust for 30 seconds to earn your prize.',
      ),
    );
    const startBtn = el('button', 'hud-pill hud-btn hud-btn-balance-primary', 'Start Challenge (Space)');
    startBtn.type = 'button';
    startBtn.addEventListener('click', () => {
      startBtn.blur();
      this.balanceReadyCard.classList.add('hidden');
      callbacks.onBalanceStart();
    });
    this.balanceReadyCard.appendChild(startBtn);

    // Day 5 Early Drop Retry Card (when ball falls before 30s)
    this.balanceFailCard = el('div', 'balance-card balance-fail-card hidden');
    this.balanceFailCard.appendChild(el('div', 'reveal-kicker balance-kicker-fail', 'The Ball Slipped Off!'));
    this.balanceFailStats = el('p', 'balance-card-desc', 'Balanced for 0.0s / 30.0s');
    const failActions = el('div', 'reveal-actions');
    const retryBtn = el('button', 'hud-pill hud-btn hud-btn-balance-primary', 'Try Again (Space)');
    retryBtn.type = 'button';
    retryBtn.addEventListener('click', () => {
      retryBtn.blur();
      this.hideBalanceOverlays();
      callbacks.onBalanceStart();
    });
    const failBackBtn = el('button', 'hud-pill hud-btn hud-pill-balance', '← Calendar');
    failBackBtn.type = 'button';
    failBackBtn.addEventListener('click', () => {
      this.hideBalanceOverlays();
      callbacks.onBackToCalendar();
    });
    failActions.append(retryBtn, failBackBtn);
    this.balanceFailCard.append(this.balanceFailStats, failActions);

    // Day 5 Big Central Congratulations & Prize Card (shown on the next drop AFTER passing 30 seconds!)
    this.balancePrizeCard = el('div', 'reveal-card reveal-card-balance-prize hidden');
    this.balancePrizeCard.appendChild(
      el('div', 'reveal-kicker reveal-kicker-prize', '✦  Congratulations  ✦'),
    );
    this.balancePrizeCard.appendChild(
      el('h1', 'reveal-message reveal-message-prize', "You've completed the Challenge"),
    );
    this.balancePrizeCard.appendChild(
      el(
        'p',
        'reveal-prize-body',
        "Let's read a steamy romance novel together in bed ;)",
      ),
    );
    this.balancePrizeSub = el('p', 'reveal-submessage-prize', 'Balanced together for 30.0 seconds!');
    this.balancePrizeCard.appendChild(this.balancePrizeSub);

    const prizeActions = el('div', 'reveal-actions');
    const prizeReplayBtn = el('button', 'hud-pill hud-btn hud-btn-prize-primary', 'Play Again');
    prizeReplayBtn.type = 'button';
    prizeReplayBtn.addEventListener('click', () => {
      prizeReplayBtn.blur();
      this.hideBalanceOverlays();
      callbacks.onBalanceReset();
    });
    const prizeCalBtn = el('button', 'hud-pill hud-btn hud-pill-balance', '← Back to Calendar');
    prizeCalBtn.type = 'button';
    prizeCalBtn.addEventListener('click', () => {
      this.hideBalanceOverlays();
      callbacks.onBackToCalendar();
    });
    prizeActions.append(prizeReplayBtn, prizeCalBtn);
    this.balancePrizeCard.appendChild(prizeActions);

    // Compact live bottom control & balance indicator strip for Day 5
    this.balanceControlStrip = el('div', 'balance-control-strip hidden');

    const p1Group = el('div', 'balance-player-pill balance-p1');
    p1Group.appendChild(el('span', 'balance-player-dot balance-dot-p1'));
    p1Group.appendChild(el('span', 'balance-player-name', 'P1 Left'));
    this.keyBadgeW = el('span', 'balance-keycap', 'W ↑');
    this.keyBadgeS = el('span', 'balance-keycap', 'S ↓');
    p1Group.append(this.keyBadgeW, this.keyBadgeS);

    const gaugeWrap = el('div', 'balance-gauge-wrap');
    const gaugeTrack = el('div', 'balance-gauge-track');
    gaugeTrack.appendChild(el('div', 'balance-gauge-danger balance-danger-l'));
    gaugeTrack.appendChild(el('div', 'balance-gauge-center'));
    gaugeTrack.appendChild(el('div', 'balance-gauge-danger balance-danger-r'));
    this.balanceBallMarker = el('div', 'balance-ball-marker');
    gaugeTrack.appendChild(this.balanceBallMarker);
    this.balanceWindBadge = el('span', 'balance-wind-badge hidden', 'Sea Breeze');
    gaugeWrap.append(gaugeTrack, this.balanceWindBadge);

    const p2Group = el('div', 'balance-player-pill balance-p2');
    this.keyBadgeUp = el('span', 'balance-keycap', '↑');
    this.keyBadgeDown = el('span', 'balance-keycap', '↓');
    p2Group.append(this.keyBadgeUp, this.keyBadgeDown);
    p2Group.appendChild(el('span', 'balance-player-name', 'P2 Right'));
    p2Group.appendChild(el('span', 'balance-player-dot balance-dot-p2'));

    this.balanceControlStrip.append(p1Group, gaugeWrap, p2Group);

    // Day 7 Bottom Descramble & Reverse-Stack Drop Dock
    this.stackPickerDock = el('div', 'stack-picker-dock hidden');
    this.stackPickerPrompt = el('div', 'stack-picker-prompt', 'Click all blocks in order to unscramble the word');

    this.stackSlotsWrap = el('div', 'stack-slots-wrap');
    this.stackSlotsRow = el('div', 'stack-slots-row');
    this.stackUndoBtn = el('button', 'stack-slot-clear hidden', 'Undo');
    this.stackUndoBtn.type = 'button';
    this.stackUndoBtn.addEventListener('click', () => {
      this.stackUndoBtn.blur();
      callbacks.onStackUndoDescramble();
    });
    this.stackClearBtn = el('button', 'stack-slot-clear hidden', 'Clear');
    this.stackClearBtn.type = 'button';
    this.stackClearBtn.addEventListener('click', () => {
      this.stackClearBtn.blur();
      callbacks.onStackClearDescramble();
    });
    this.stackSlotsWrap.append(this.stackSlotsRow, this.stackUndoBtn, this.stackClearBtn);

    this.stackPickerRow = el('div', 'stack-picker-row');
    this.stackQueueRow = el('div', 'stack-queue-row hidden');

    this.stackDropBtn = el('button', 'hud-pill hud-btn hud-btn-stack-drop hidden', 'Drop Block (Space / Click)');
    this.stackDropBtn.type = 'button';
    this.stackDropBtn.addEventListener('click', () => {
      this.stackDropBtn.blur();
      callbacks.onStackDrop();
    });
    this.stackPickerDock.append(
      this.stackPickerPrompt,
      this.stackSlotsWrap,
      this.stackPickerRow,
      this.stackQueueRow,
      this.stackDropBtn,
    );

    // Day 7 Big Central Victory Celebration Screen (after Silo, Traitors, and TedLasso are all built!)
    this.stackVictoryCard = el('div', 'reveal-card reveal-card-stack-win hidden');
    this.stackVictoryCard.appendChild(
      el('div', 'reveal-kicker reveal-kicker-stack', '✦  Silo · Traitors · TedLasso  ✦'),
    );
    this.stackVictoryCard.appendChild(
      el('h1', 'reveal-message reveal-message-stack-win', 'You win!'),
    );
    this.stackVictoryCard.appendChild(
      el(
        'p',
        'reveal-stack-body',
        'I have torrented all our shows and uploaded them to Drive so we can also watch them in bed',
      ),
    );
    const stackWinActions = el('div', 'reveal-actions');
    const admireBtn = el('button', 'hud-pill hud-btn hud-btn-stack-primary', 'Admire Towers in 3D');
    admireBtn.type = 'button';
    admireBtn.addEventListener('click', () => {
      admireBtn.blur();
      this.stackVictoryCard.classList.add('hidden');
    });
    const stackReplayBtn = el('button', 'hud-pill hud-btn hud-pill-stack', 'Play Again');
    stackReplayBtn.type = 'button';
    stackReplayBtn.addEventListener('click', () => {
      stackReplayBtn.blur();
      this.hideStackOverlays();
      callbacks.onStackRestartAll();
    });
    const stackCalBtn = el('button', 'hud-pill hud-btn hud-pill-stack', '← Back to Calendar');
    stackCalBtn.type = 'button';
    stackCalBtn.addEventListener('click', () => {
      this.hideStackOverlays();
      callbacks.onBackToCalendar();
    });
    stackWinActions.append(admireBtn, stackReplayBtn, stackCalBtn);
    this.stackVictoryCard.appendChild(stackWinActions);

    this.hintBar = el('div', 'hud-hint');
    this.setCalendarHintText();

    bottomArea.append(
      this.previewCard,
      this.revealCard,
      this.jungleRevealCard,
      this.balanceReadyCard,
      this.balanceFailCard,
      this.balanceControlStrip,
      this.stackPickerDock,
      this.hintBar,
    );

    root.replaceChildren(
      topRow,
      this.balanceMilestoneBanner,
      this.stackWordBanner,
      this.balancePrizeCard,
      this.stackVictoryCard,
      this.reticleWrap,
      this.toastEl,
      bottomArea,
    );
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
    this.hintBar.appendChild(document.createTextNode(', '));
    this.hintBar.appendChild(el('strong', undefined, 'Day 3'));
    this.hintBar.appendChild(document.createTextNode(', '));
    this.hintBar.appendChild(el('strong', undefined, 'Day 5'));
    this.hintBar.appendChild(document.createTextNode(', or '));
    this.hintBar.appendChild(el('strong', undefined, 'Day 7'));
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
    const isBal = next === 'balance';
    const isStk = next === 'stack';

    this.calendarLeftGroup.classList.toggle('hidden', !isCal);
    this.calendarRightGroup.classList.toggle('hidden', !isCal);
    this.puzzleLeftGroup.classList.toggle('hidden', !isPuz);
    this.puzzleRightGroup.classList.toggle('hidden', !isPuz);
    this.jungleLeftGroup.classList.toggle('hidden', !isJun);
    this.jungleRightGroup.classList.toggle('hidden', !isJun);
    this.balanceLeftGroup.classList.toggle('hidden', !isBal);
    this.balanceRightGroup.classList.toggle('hidden', !isBal);
    this.balanceControlStrip.classList.toggle('hidden', !isBal);
    this.stackLeftGroup.classList.toggle('hidden', !isStk);
    this.stackRightGroup.classList.toggle('hidden', !isStk);
    this.stackPickerDock.classList.toggle('hidden', !isStk);

    if (!isBal) {
      this.hideBalanceOverlays();
    }
    if (!isStk) {
      this.hideStackOverlays();
    }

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
    } else if (isBal || isStk) {
      this.hintBar.classList.add('hidden');
      this.hideMysteryPreview();
      this.hideRevealCard();
      this.hideJungleRevealCard();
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

  public updateBalanceState(snap: BalanceHudSnapshot): void {
    if (snap.missionAccomplished) {
      this.balanceTimerEl.textContent = `★ ${snap.elapsed.toFixed(1)}s · Endurance`;
      this.balanceTimerPill.classList.add('accomplished');
    } else {
      this.balanceTimerEl.textContent = `${snap.elapsed.toFixed(1)}s / 30.0s`;
      this.balanceTimerPill.classList.remove('accomplished');
    }
    this.balanceBestEl.textContent = `Best ${snap.bestTime.toFixed(1)}s`;

    // Live balance ball position indicator along the narrow wooden bar gauge
    const pct = 50 + snap.ballNorm * 45;
    this.balanceBallMarker.style.left = `${pct.toFixed(1)}%`;
    this.balanceBallMarker.classList.toggle('danger', Math.abs(snap.ballNorm) > 0.65 && snap.phase === 'playing');

    // Highlight active control keys in real time
    this.keyBadgeW.classList.toggle('pressed', snap.leftInputDir === 1);
    this.keyBadgeS.classList.toggle('pressed', snap.leftInputDir === -1);
    this.keyBadgeUp.classList.toggle('pressed', snap.rightInputDir === 1);
    this.keyBadgeDown.classList.toggle('pressed', snap.rightInputDir === -1);

    // Show subtle breeze direction badge during ocean gusts
    if (snap.phase === 'playing' && Math.abs(snap.gustNorm) > 0.16) {
      this.balanceWindBadge.textContent = snap.gustNorm > 0 ? 'Breeze →' : '← Breeze';
      this.balanceWindBadge.classList.remove('hidden');
    } else {
      this.balanceWindBadge.classList.add('hidden');
    }

    if (this.mode === 'balance') {
      const showReady = snap.phase === 'ready';
      this.balanceReadyCard.classList.toggle('hidden', !showReady);
      if (snap.phase === 'playing') {
        this.balanceFailCard.classList.add('hidden');
        this.balancePrizeCard.classList.add('hidden');
      }
    }
  }

  public showBalanceMilestone(): void {
    this.balanceMilestoneBanner.classList.remove('hidden');
    if (this.milestoneTimeout !== null) {
      window.clearTimeout(this.milestoneTimeout);
    }
    this.milestoneTimeout = window.setTimeout(() => {
      this.balanceMilestoneBanner.classList.add('hidden');
      this.milestoneTimeout = null;
    }, 6800);
  }

  public showBalanceFailCard(elapsed: number, bestTime: number): void {
    this.balanceReadyCard.classList.add('hidden');
    this.balancePrizeCard.classList.add('hidden');
    this.balanceFailStats.textContent = `Balanced for ${elapsed.toFixed(1)}s / 30.0s · Best: ${bestTime.toFixed(1)}s`;
    this.balanceFailCard.classList.remove('hidden');
  }

  public showBalancePrizeCard(elapsed: number, bestTime: number): void {
    this.balanceReadyCard.classList.add('hidden');
    this.balanceFailCard.classList.add('hidden');
    this.balanceMilestoneBanner.classList.add('hidden');
    this.balancePrizeSub.textContent = `Balanced together for ${elapsed.toFixed(1)}s (Best: ${bestTime.toFixed(1)}s)`;
    this.balancePrizeCard.classList.remove('hidden');
  }

  public hideBalanceOverlays(): void {
    this.balanceReadyCard.classList.add('hidden');
    this.balanceFailCard.classList.add('hidden');
    this.balancePrizeCard.classList.add('hidden');
    this.balanceMilestoneBanner.classList.add('hidden');
    if (this.milestoneTimeout !== null) {
      window.clearTimeout(this.milestoneTimeout);
      this.milestoneTimeout = null;
    }
  }

  public updateStackState(snap: StackHudSnapshot): void {
    if (snap.phase === 'victory') {
      this.stackWordLabelEl.textContent = '3 / 3 Towers Built!';
      this.stackStabilityPill.classList.remove('warn', 'danger');
      this.stackStabilityEl.textContent = 'Standing Proud';
      this.stackPickerDock.classList.add('hidden');
      return;
    }

    if (this.mode === 'stack') {
      this.stackPickerDock.classList.remove('hidden');
    }

    // Do NOT spoil the word until the player unscrambles it!
    this.stackWordLabelEl.textContent = snap.revealedWord
      ? `Word ${snap.wordIndex + 1} / ${snap.totalWords} · ${snap.revealedWord}`
      : `Word ${snap.wordIndex + 1} / ${snap.totalWords} · Unscramble (${snap.wordLength} letters)`;

    // Live physical structural stability feedback
    this.stackStabilityPill.classList.remove('warn', 'danger');
    if (snap.phase === 'toppling') {
      this.stackStabilityPill.classList.add('danger');
      this.stackStabilityEl.textContent = 'Toppled!';
    } else if (snap.stabilityRatio >= 0.72) {
      this.stackStabilityPill.classList.add('danger');
      this.stackStabilityEl.textContent = snap.leanDir < 0 ? 'Unstable ←' : 'Unstable →';
    } else if (snap.stabilityRatio >= 0.38) {
      this.stackStabilityPill.classList.add('warn');
      this.stackStabilityEl.textContent = snap.leanDir < 0 ? 'Leaning ←' : 'Leaning →';
    } else {
      this.stackStabilityEl.textContent = 'Steady';
    }

    const isDescrambleStage =
      snap.phase === 'descrambling' ||
      snap.phase === 'scramble-wrong' ||
      snap.phase === 'scramble-right';

    if (isDescrambleStage) {
      this.stackSlotsWrap.classList.remove('hidden');
      this.stackPickerRow.classList.remove('hidden');
      this.stackQueueRow.classList.add('hidden');
      this.stackDropBtn.classList.add('hidden');

      if (snap.phase === 'scramble-right') {
        this.stackPickerPrompt.textContent = `✦ "${snap.revealedWord ?? ''}" unscrambled! Stacking bottom → top… ✦`;
      } else if (snap.phase === 'scramble-wrong') {
        this.stackPickerPrompt.textContent = 'Not quite right — try clicking the letters in order again!';
      } else {
        this.stackPickerPrompt.textContent =
          `Click all ${snap.wordLength} blocks in spelling order to unscramble (click a filled slot or Backspace to undo)`;
      }

      // Render descramble answer slots (_ _ _ _)
      this.stackSlotsRow.className = `stack-slots-row${
        snap.phase === 'scramble-wrong' ? ' wrong' : snap.phase === 'scramble-right' ? ' right' : ''
      }`;
      this.stackSlotsRow.replaceChildren();
      for (let i = 0; i < snap.wordLength; i++) {
        const chosen = snap.selectedSlots[i];
        if (chosen) {
          const slotBtn = el('button', 'stack-slot filled', chosen.letter);
          slotBtn.type = 'button';
          slotBtn.disabled = snap.phase !== 'descrambling';
          slotBtn.title = `Remove "${chosen.letter}"`;
          slotBtn.addEventListener('click', () => {
            slotBtn.blur();
            this.stackPickCb(chosen.blockId);
          });
          this.stackSlotsRow.appendChild(slotBtn);
        } else {
          this.stackSlotsRow.appendChild(el('span', 'stack-slot', ''));
        }
      }
      const hideSlotActions = snap.phase !== 'descrambling' || snap.selectedSlots.length === 0;
      this.stackUndoBtn.classList.toggle('hidden', hideSlotActions);
      this.stackClearBtn.classList.toggle('hidden', hideSlotActions);

      // Render scrambled letter block tray buttons
      this.stackPickerRow.replaceChildren();
      for (const item of snap.trayItems) {
        const isSel = item.orderNum !== null;
        const btn = el(
          'button',
          `stack-block-btn stack-w-${item.widthLabel}${isSel ? ' selected' : ''}`,
        );
        btn.type = 'button';
        btn.disabled = snap.phase !== 'descrambling';
        btn.title = isSel
          ? `Selected #${item.orderNum} — click to remove`
          : `Select "${item.letter}" (${item.widthLabel})`;
        btn.appendChild(el('span', 'stack-block-letter', item.letter));
        if (item.orderNum !== null) {
          btn.appendChild(el('span', 'stack-block-order', String(item.orderNum)));
        }
        btn.addEventListener('click', () => {
          btn.blur();
          this.stackPickCb(item.id);
        });
        this.stackPickerRow.appendChild(btn);
      }
      return;
    }

    // Stage 2: Automatic reverse-order stacking phase
    this.stackSlotsWrap.classList.add('hidden');
    this.stackPickerRow.classList.add('hidden');
    this.stackQueueRow.classList.remove('hidden');

    this.stackQueueRow.replaceChildren();
    this.stackQueueRow.appendChild(el('span', 'stack-queue-label', 'Bottom → Top'));
    for (const q of snap.dropQueueItems) {
      this.stackQueueRow.appendChild(el('span', `stack-queue-chip ${q.status}`, q.letter));
    }

    if (snap.phase === 'lifting' || snap.phase === 'swinging') {
      this.stackDropBtn.classList.remove('hidden');
      this.stackDropBtn.disabled = snap.phase !== 'swinging';
      this.stackPickerPrompt.textContent =
        snap.phase === 'swinging'
          ? `Dropping "${snap.activeLetter ?? ''}" — click or press Space to drop!`
          : `Lifting "${snap.activeLetter ?? ''}" onto the crane…`;
    } else if (snap.phase === 'dropping' || snap.phase === 'settling') {
      this.stackDropBtn.classList.add('hidden');
      this.stackPickerPrompt.textContent = 'Checking tower balance…';
    } else if (snap.phase === 'toppling') {
      this.stackDropBtn.classList.add('hidden');
      this.stackPickerPrompt.textContent = `Tower fell! Re-stacking "${snap.revealedWord ?? ''}"…`;
    } else if (snap.phase === 'word-celebrate') {
      this.stackDropBtn.classList.add('hidden');
      this.stackPickerPrompt.textContent = `✦ "${snap.revealedWord ?? ''}" Complete! ✦`;
    }
  }

  public showStackWordComplete(word: string, isFinal: boolean): void {
    this.stackWordBannerText.textContent = isFinal
      ? `"${word}" Complete! All 3 towers built!`
      : `"${word}" Complete! Moving right to the next tower…`;
    this.stackWordBanner.classList.remove('hidden');
    if (this.stackBannerTimeout !== null) {
      window.clearTimeout(this.stackBannerTimeout);
    }
    this.stackBannerTimeout = window.setTimeout(() => {
      this.stackWordBanner.classList.add('hidden');
      this.stackBannerTimeout = null;
    }, 2400);
  }

  public showStackVictoryCard(): void {
    this.stackWordBanner.classList.add('hidden');
    this.stackPickerDock.classList.add('hidden');
    this.stackVictoryCard.classList.remove('hidden');
  }

  public hideStackOverlays(): void {
    this.stackVictoryCard.classList.add('hidden');
    this.stackWordBanner.classList.add('hidden');
    if (this.stackBannerTimeout !== null) {
      window.clearTimeout(this.stackBannerTimeout);
      this.stackBannerTimeout = null;
    }
  }

  public setPortalFlash(opacity: number, theme: 'ember' | 'jungle' | 'sunset' | 'cinema' = 'ember'): void {
    this.portalFlash.classList.toggle('flash-jungle', theme === 'jungle');
    this.portalFlash.classList.toggle('flash-sunset', theme === 'sunset');
    this.portalFlash.classList.toggle('flash-cinema', theme === 'cinema');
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
