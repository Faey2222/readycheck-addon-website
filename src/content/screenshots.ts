// Screenshots of the addon. Each id is one image slot on the page.
//
// The images live in src/assets/screenshots/<id>.webp and are made from Ben's in-game screenshots by
// scripts/prepare-screenshots.py (see SCREENSHOTS.md). Swap one: save a new src/assets/screenshots/<id>.webp
// (or .png / .jpg); the page picks it up on the next build. Without a file, the slot shows a marked placeholder.
// Alt texts live in src/i18n/<lang>.ts under `shots.alt`.
//
// `ratio` is width / height of the image, so the page can reserve its space before it loads.

export const shotIds = [
  'panelOptions',
  'panelElements',
  'xpMinimap',
  'xpRings',
  'together',
  'togetherTurnIn',
  'radar',
  'warningsBuffs',
  'warningsConsumables',
  'lootWeights',
  'lootOptimizer',
  'questMarkers',
  'actionButtons',
  'tooltip',
  'minimap',
  'options',
  'moveMode',
  // New with 2.0.0
  'questCompare',
  'questMapRing',
  'questLogTrack',
  'procAlerts',
  // New with 2.2.0
  'nameplates',
  'quickEmotes',
  'lootUpgrade',
  'rolls',
  'rollHistory',
  'wealth',
  'luaErrors',
  'druidMana',
  'editMode',
  'fishing',
] as const

export type ShotId = (typeof shotIds)[number]

const optionsWindow = 1600 / 1232

export const shotRatio: Record<ShotId, number> = {
  panelOptions: 1600 / 1140,
  panelElements: 1600 / 1140,
  xpMinimap: 1600 / 1140,
  xpRings: 1,
  together: 600 / 780,
  togetherTurnIn: 1055 / 780,
  radar: 800 / 481,
  warningsBuffs: 1600 / 817,
  warningsConsumables: 1600 / 818,
  lootWeights: optionsWindow,
  lootOptimizer: optionsWindow,
  questMarkers: 1600 / 1000,
  actionButtons: 1600 / 1000,
  tooltip: 1600 / 1140,
  minimap: 1600 / 1140,
  options: 1600 / 1140,
  moveMode: 1600 / 1059,
  questCompare: 1125 / 1155,
  questMapRing: 1600 / 1106,
  questLogTrack: 990 / 993,
  procAlerts: 1440 / 810,
  nameplates: 560 / 350,
  quickEmotes: 640 / 400,
  lootUpgrade: 825 / 650,
  rolls: 1170 / 540,
  wealth: 1600 / 1147,
  luaErrors: 1600 / 919,
  rollHistory: 765 / 825,
  druidMana: 720 / 450,
  editMode: 1600 / 918,
  fishing: 1600 / 1138,
}

// Images in src/assets/screenshots/, found at build time.
const files = import.meta.glob<string>('../assets/screenshots/*.{webp,png,jpg,jpeg,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function shotSrc(id: ShotId): string | null {
  for (const [path, url] of Object.entries(files)) {
    const name = path.split('/').pop()!.replace(/\.[^.]+$/, '')
    if (name === id) return url
  }
  return null
}
