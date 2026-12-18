/**
 * Visual and documentary record for Horiguchi Seicha in Kagoshima.
 *
 * Shared between the landing page's `#collection` provenance window and the
 * `/grower` hall so the lead photograph, authority marks, and scope boundaries
 * never drift apart.
 *
 * Keep two house rules intact whenever editing this file:
 * 1. Osaka is the name's lineage; Kagoshima is the field. Never imply the leaf
 *    grows in Osaka.
 * 2. Both Horiguchi Seicha and Matcha Tonoki hold FSSC 22000 for distinct
 *    scopes: theirs covers how the tencha leaf is grown and processed, ours
 *    covers how it is stone-milled, sealed and kept.
 */

export type GrowerPlate = {
  id: 'valley' | 'estate' | 'rows' | 'mill';
  label: string;
  src: string;
  srcset: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type GrowerFilm = {
  id: 'method';
  label: string;
  videoSrc: string;
  posterSrc: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type LatitudeBenchmark = {
  id: string;
  region: string;
  note: string;
  latitude: string;
  flush: string;
  ours: boolean;
};

export type TenchaStage = {
  id: string;
  numeral: string;
  name: string;
  japanese: string;
  scope: string;
  body: string;
};

export const growerPlates: Record<GrowerPlate['id'], GrowerPlate> = {
  valley: {
    id: 'valley',
    label: 'Plate I · Topography',
    src: '/images/grower/horiguchi-valley-1600.webp',
    srcset:
      '/images/grower/horiguchi-valley-960.webp 960w, /images/grower/horiguchi-valley-1600.webp 1600w',
    width: 1600,
    height: 900,
    alt: 'Aerial view across Horiguchi Seicha’s gently rolling Kagoshima tea rows toward a wooded valley and red arch bridge',
    caption:
      'Gently rolling rows in Kagoshima rather than steep mountain terraces — open enough for mechanical pest control, sheltered by cedar forest.'
  },
  estate: {
    id: 'estate',
    label: 'Plate II · Scale',
    src: '/images/grower/horiguchi-estate-1400.webp',
    srcset:
      '/images/grower/horiguchi-estate-800.webp 800w, /images/grower/horiguchi-estate-1400.webp 1400w',
    width: 1400,
    height: 788,
    alt: 'High aerial view showing contiguous Horiguchi tea plots framed by forest windbreaks in Kagoshima',
    caption:
      'Part of roughly three hundred hectares worked to one standard: 120 owned outright and 180 farmed alongside long-standing partner growers.'
  },
  rows: {
    id: 'rows',
    label: 'Plate IV · Frost & Sensors',
    src: '/images/grower/horiguchi-rows-1200.webp',
    srcset:
      '/images/grower/horiguchi-rows-720.webp 720w, /images/grower/horiguchi-rows-1200.webp 1200w',
    width: 1200,
    height: 1120,
    alt: 'Top-down aerial view of parallel green tea hedges dotted with frost-protection sprinkler heads',
    caption:
      'Overhead geometry of the hedges: frost-protection sprinklers punctuate the rows against late-April cold snaps, paired with continuous 5G field sensors.'
  },
  mill: {
    id: 'mill',
    label: 'Plate V · Field-Side Mill',
    src: '/images/grower/horiguchi-mill-1280.webp',
    srcset:
      '/images/grower/horiguchi-mill-768.webp 768w, /images/grower/horiguchi-mill-1280.webp 1280w',
    width: 1280,
    height: 720,
    alt: 'Aerial view of the Horiguchi Seicha processing complex standing immediately beside living green tea rows',
    caption:
      'The Horiguchi Seicha processing complex stands flush against the rows — cut leaf reaches steam in minutes, before oxidation can dull its colour or sweetness.'
  }
};

export const growerFilm: GrowerFilm = {
  id: 'method',
  label: 'Plate III · Smart IPM in the Field',
  videoSrc: '/videos/grower/horiguchi-method.mp4',
  posterSrc: '/images/grower/horiguchi-method-poster.webp',
  width: 1280,
  height: 720,
  alt: 'A ladybug on an unsprayed first-flush tea leaf, followed by Horiguchi’s red straddle machines working across the Kagoshima rows',
  caption:
    'Living proof in the canopy, followed by the red straddle machines (“Tea Rangers”) working the hedges with water, wind and rice bran in place of chemical sprays.'
};

export const growerWindow = {
  eyebrow: 'Single Estate · Kagoshima · 31°N',
  name: 'Horiguchi Seicha',
  summary:
    'One of Japan’s benchmark integrated tea estates: roughly three hundred hectares worked without pesticides under Smart IPM, awarded the Minister of Agriculture Prize, with its dedicated “T-Pole” tencha mill standing at the edge of the rows.',
  pillars: [
    { label: 'Latitude', value: '31.5°N — Japan’s earliest spring harvest' },
    { label: 'Estate & IPM', value: '≈300 ha · MAFF Prize · pesticide-free' },
    { label: 'Field-Side Mill', value: '“T-Pole” tencha factory · FSSC 22000' }
  ],
  plate: growerPlates.valley
};

export const latitudeBenchmarks: LatitudeBenchmark[] = [
  {
    id: 'kagoshima',
    region: 'Kagoshima',
    note: 'Horiguchi Seicha · Southern Kyūshū',
    latitude: '31.5° N',
    flush: 'Mid–late April',
    ours: true
  },
  {
    id: 'uji',
    region: 'Uji · Kyōto',
    note: 'Central Honshū',
    latitude: '34.9° N',
    flush: 'Early–mid May',
    ours: false
  },
  {
    id: 'shizuoka',
    region: 'Shizuoka',
    note: 'Pacific Honshū',
    latitude: '35.0° N',
    flush: 'May',
    ours: false
  }
];

export const tenchaStages: TenchaStage[] = [
  {
    id: 'shade',
    numeral: '一',
    name: 'Shade',
    japanese: '被覆',
    scope: 'In the field',
    body: 'Weeks before the April cut, black kabuse cloth shuts out direct sun so winter-stored theanine stays sweet rather than converting into bitter catechin.'
  },
  {
    id: 'steam',
    numeral: '二',
    name: 'Steam',
    japanese: '蒸製',
    scope: 'Horiguchi · T-Pole',
    body: 'Freshly cut leaf enters the field-side factory within minutes. Brief steaming halts oxidation at once and locks in deep chlorophyll jade.'
  },
  {
    id: 'tencha',
    numeral: '三',
    name: 'Tencha',
    japanese: '碾茶',
    scope: 'Horiguchi · FSSC 22000',
    body: 'Dried flat without rolling — unlike sencha — then stripped of stems and leaf veins until only pure, brittle tencha blade remains.'
  },
  {
    id: 'stone',
    numeral: '四',
    name: 'Stone',
    japanese: '石臼',
    scope: 'Matcha Tonoki · TKC-0001',
    body: 'From there the leaf becomes ours: granite-milled at thirty grams an hour so friction never warms the powder, then sealed under a single degree.'
  }
];

export const fieldMarks = [
  { label: 'Grower', value: 'Horiguchi Seicha' },
  { label: 'Place', value: 'Kagoshima · 31.5°N, southern Kyūshū' },
  { label: 'Under management', value: '≈300 ha — 120 owned, 180 affiliated' },
  { label: 'Cultivation', value: 'Smart IPM — water, wind and rice bran in place of pesticides' },
  { label: 'Recognition', value: 'MAFF Minister’s Prize (Smart IPM & export) · ASIAGAP' },
  { label: 'Tencha mill', value: '“T-Pole”, dedicated to the leaf that becomes matcha' },
  { label: 'Food safety', value: 'FSSC 22000 across the tencha and finishing factories' }
];
