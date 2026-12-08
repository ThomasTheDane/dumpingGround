/**
 * Master Curriculum Registry: Ranks, 18 Progressive Constructions, and Historical Reference Plates.
 */

import { FOUNDATIONS_LESSONS } from './lessons-foundations.js';
import { FLAMBOYANT_LESSONS } from './lessons-flamboyant.js';
import { CATHEDRAL_LESSONS } from './lessons-cathedrals.js';

export const GUILD_RANKS = [
  {
    rank: 1,
    roman: 'I',
    title: 'Apprentice of the Cord',
    latin: 'Discipulus Funiculi',
    subtitle: 'Foundational Pointed, Tudor & Ogee Arches',
  },
  {
    rank: 2,
    roman: 'II',
    title: 'Journeyman of Foils',
    latin: 'Operarius Foliorum',
    subtitle: 'Cusped Trefoils, Steiner Circle Packing & Reims Bar Tracery',
  },
  {
    rank: 3,
    roman: 'III',
    title: 'Master of Flowing Tracery',
    latin: 'MagisterFlammantium',
    subtitle: 'Golden Cinquefoils, Fischblasen Wheels & Carlisle Ribbons',
  },
  {
    rank: 4,
    roman: 'IV',
    title: 'Magister of Billings’ Roundels',
    latin: 'Infinitas Formarum (1849)',
    subtitle: 'Constant-Radius Stars, Apollonian R/5 Packing & Yin-Yang Roses',
  },
  {
    rank: 5,
    roman: 'V',
    title: 'Architectus of the Great Roses',
    latin: 'Magister Operis Cathedralis',
    subtitle: 'Laon, Chartres, Notre-Dame de Paris & Strasbourg Rose Windows',
  },
];

export const ALL_LESSONS = [
  ...FOUNDATIONS_LESSONS,
  ...FLAMBOYANT_LESSONS,
  ...CATHEDRAL_LESSONS,
];

export const REFERENCE_PLATES = [
  { slug: 'carlisle-ii', title: 'Carlisle Plate II · Quadrant Lattice, Trefoils & Quatrefoils', year: '1842' },
  { slug: 'carlisle-iii', title: 'Carlisle Plate III · Circle-and-Ogee Flowing Ribbons', year: '1842' },
  { slug: 'carlisle-iv', title: 'Carlisle Plate IV · Four-Fold Mouchette Cross Medallion', year: '1842' },
  { slug: 'carlisle-v', title: 'Carlisle Plate V · Nested Accolade Flame Bulbs', year: '1842' },
  { slug: 'carlisle-vi', title: 'Carlisle Plate VI · Reticulated Ogee Net & Mouchettes', year: '1842' },
  { slug: 'carlisle-vii', title: 'Carlisle Plate VII · Pythagorean Pinwheel & Eyelets', year: '1842' },
  { slug: 'carlisle-viii', title: 'Carlisle Plate VIII · Concave Star Squares & Cordiform Hearts', year: '1842' },
  { slug: 'carlisle-xi', title: 'Carlisle Plate XI · Asymmetric Flamboyant S-Curves', year: '1842' },
  { slug: 'carlisle-xiv', title: 'Carlisle Plate XIV · Four-Fold Fischblasen Swirling Wheel', year: '1842' },
  { slug: 'carlisle-xv', title: 'Carlisle Plate XV · Interlocking Semicircle Lattice', year: '1842' },
  { slug: 'billings-xv-xvi', title: 'Billings Designs XV & XVI · Overlapping R/2 Spiral Roundels', year: '1849' },
  { slug: 'billings-xvii-xviii', title: 'Billings Designs XVII & XVIII · Constant-Radius & R/5 Roses', year: '1849' },
  { slug: 'billings-xix-xx', title: 'Billings Designs XIX & XX · Packed (2√3−3)R Triskele Roses', year: '1849' },
];

export function getLessonById(id) {
  return ALL_LESSONS.find((l) => l.id === id) || ALL_LESSONS[0];
}
