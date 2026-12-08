export type FlapMotif =
  | 'flame'
  | 'palm'
  | 'balance'
  | 'blocks'
  | 'compass'
  | 'pine'
  | 'crescent'
  | 'snowflake'
  | 'lantern'
  | 'mountain'
  | 'star'
  | 'feather'
  | 'hourglass'
  | 'aurora'
  | 'crown';

export interface AdventDayConfig {
  day: number;
  col: number;
  row: number;
  title: string;
  subtitle: string;
  hasWorld: boolean;
  /** Front cardstock accent tint */
  cardColor: string;
  cardAccent: string;
  /** Portal glow & mystery nebula palette */
  portalPrimary: string;
  portalSecondary: string;
  portalDeep: string;
  motif: FlapMotif;
  /** Optional custom short front label stamped near the bottom of an active flap */
  flapLabel?: string;
  /** Optional short message stamped on the underside of the curled flap */
  flapBackLabel?: string;
  /** Subtle deterministic variation for organic perforation feel */
  seed: number;
}

export const BOARD_COLS = 4;
export const BOARD_ROWS = 3;

export const BOARD_WIDTH = 10.6;
export const BOARD_HEIGHT = 7.4;
export const BOARD_DEPTH = 0.16;

export const FLAP_WIDTH = 1.98;
export const FLAP_HEIGHT = 1.66;
export const GRID_GAP_X = 0.42;
export const GRID_GAP_Y = 0.34;
export const GRID_OFFSET_Y = -0.34;

export const ODD_DAYS: readonly AdventDayConfig[] = [
  {
    day: 1,
    col: 0,
    row: 0,
    title: 'The Ember Sanctuary',
    subtitle: 'Survivor Flame Puzzle',
    hasWorld: true,
    cardColor: '#7a251c',
    cardAccent: '#f2b857',
    portalPrimary: '#ff7a1c',
    portalSecondary: '#ffd166',
    portalDeep: '#240b08',
    motif: 'flame',
    flapLabel: 'EMBER PUZZLE',
    flapBackLabel: 'STEP THROUGH THE FLAME',
    seed: 101,
  },
  {
    day: 3,
    col: 1,
    row: 0,
    title: 'Word Tower Stage',
    subtitle: '3D Block Stacking Challenge',
    hasWorld: true,
    cardColor: '#372654',
    cardAccent: '#f2ce85',
    portalPrimary: '#f2b857',
    portalSecondary: '#ffeab5',
    portalDeep: '#120b24',
    motif: 'blocks',
    flapLabel: 'WORD STACK',
    flapBackLabel: 'BUILD THE TOWERS',
    seed: 303,
  },
  {
    day: 5,
    col: 2,
    row: 0,
    title: 'Foot-Balance Beam',
    subtitle: 'Survivor 2-Player Beam Relay',
    hasWorld: true,
    cardColor: '#1f4e52',
    cardAccent: '#f4ca7d',
    portalPrimary: '#f29b4b',
    portalSecondary: '#ffe5a8',
    portalDeep: '#10282c',
    motif: 'balance',
    flapLabel: 'BEAM RELAY',
    flapBackLabel: 'STEP ONTO THE BEAM',
    seed: 505,
  },
  {
    day: 7,
    col: 3,
    row: 0,
    title: 'Fiji Jungle',
    subtitle: 'Sunlit Foraging Adventure',
    hasWorld: true,
    cardColor: '#194d3e',
    cardAccent: '#f2d07e',
    portalPrimary: '#ffd166',
    portalSecondary: '#b9f5d8',
    portalDeep: '#0a261f',
    motif: 'palm',
    flapLabel: 'FIJI JUNGLE',
    flapBackLabel: 'STEP INTO THE SUNLIGHT',
    seed: 707,
  },
  {
    day: 9,
    col: 0,
    row: 1,
    title: 'Day 9 Portal',
    subtitle: 'Crystalline frost is still forming inside…',
    hasWorld: false,
    cardColor: '#264059',
    cardAccent: '#d7e3ee',
    portalPrimary: '#7ec8e3',
    portalSecondary: '#e8f9ff',
    portalDeep: '#0a1724',
    motif: 'snowflake',
    seed: 909,
  },
  {
    day: 11,
    col: 1,
    row: 1,
    title: 'Day 11 Portal',
    subtitle: 'Warm paper lanterns flicker in the distance…',
    hasWorld: false,
    cardColor: '#6b4222',
    cardAccent: '#f2ce85',
    portalPrimary: '#f5a623',
    portalSecondary: '#ffe8a3',
    portalDeep: '#211306',
    motif: 'lantern',
    seed: 1111,
  },
  {
    day: 13,
    col: 2,
    row: 1,
    title: 'Day 13 Portal',
    subtitle: 'Echoes of snowy peaks drift from within…',
    hasWorld: false,
    cardColor: '#2a3d45',
    cardAccent: '#dcc79c',
    portalPrimary: '#5eaaa8',
    portalSecondary: '#d8f3dc',
    portalDeep: '#0a161a',
    motif: 'mountain',
    seed: 1313,
  },
  {
    day: 15,
    col: 3,
    row: 1,
    title: 'Day 15 Portal',
    subtitle: 'Golden constellations wait to be charted…',
    hasWorld: false,
    cardColor: '#4f283a',
    cardAccent: '#ecc892',
    portalPrimary: '#e06d94',
    portalSecondary: '#ffd6e5',
    portalDeep: '#1f0b15',
    motif: 'star',
    seed: 1515,
  },
  {
    day: 17,
    col: 0,
    row: 2,
    title: 'Day 17 Portal',
    subtitle: 'Soft winds rustle through an unwritten realm…',
    hasWorld: false,
    cardColor: '#2f4b3e',
    cardAccent: '#e6ca8d',
    portalPrimary: '#70c1b3',
    portalSecondary: '#dcfaf4',
    portalDeep: '#0b1c17',
    motif: 'feather',
    seed: 1717,
  },
  {
    day: 19,
    col: 1,
    row: 2,
    title: 'Day 19 Portal',
    subtitle: 'Shifting sands of time gleam softly here…',
    hasWorld: false,
    cardColor: '#5c3b28',
    cardAccent: '#e8c487',
    portalPrimary: '#e88d67',
    portalSecondary: '#ffdfc9',
    portalDeep: '#1f100a',
    motif: 'hourglass',
    seed: 1919,
  },
  {
    day: 21,
    col: 2,
    row: 2,
    title: 'Day 21 Portal',
    subtitle: 'Ribbons of northern light shimmer beyond…',
    hasWorld: false,
    cardColor: '#1d474a',
    cardAccent: '#d6e3be',
    portalPrimary: '#2ec4b6',
    portalSecondary: '#cbf3f0',
    portalDeep: '#061a1c',
    motif: 'aurora',
    seed: 2121,
  },
  {
    day: 23,
    col: 3,
    row: 2,
    title: 'Day 23 Portal',
    subtitle: 'The grand solstice surprise awaits…',
    hasWorld: false,
    cardColor: '#661f2b',
    cardAccent: '#f5d284',
    portalPrimary: '#f7b801',
    portalSecondary: '#fff1b5',
    portalDeep: '#24090f',
    motif: 'crown',
    seed: 2323,
  },
];

export const VALID_DAY_SET = new Set<number>(ODD_DAYS.map((d) => d.day));

export function getFlapCenter(col: number, row: number): { x: number; y: number } {
  const totalW = BOARD_COLS * FLAP_WIDTH + (BOARD_COLS - 1) * GRID_GAP_X;
  const totalH = BOARD_ROWS * FLAP_HEIGHT + (BOARD_ROWS - 1) * GRID_GAP_Y;
  const x = -totalW / 2 + FLAP_WIDTH / 2 + col * (FLAP_WIDTH + GRID_GAP_X);
  const y = totalH / 2 - FLAP_HEIGHT / 2 - row * (FLAP_HEIGHT + GRID_GAP_Y) + GRID_OFFSET_Y;
  return { x, y };
}
