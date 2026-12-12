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
  // Coming with 1.9.0; no screenshot yet (see SCREENSHOTS.md). Ratios are guesses until the images exist.
  'questCompare',
  'questMapRing',
  'questLogTrack',
  'procAlerts',
] as const

export type ShotId = (typeof shotIds)[number]

const optionsWindow = 1280 / 976

export const shotRatio: Record<ShotId, number> = {
  panelOptions: optionsWindow,
  panelElements: optionsWindow,
  xpMinimap: 1600 / 951,
  xpRings: 1,
  together: 600 / 780,
  togetherTurnIn: 1055 / 780,
  radar: 800 / 481,
  warningsBuffs: optionsWindow,
  warningsConsumables: optionsWindow,
  lootWeights: optionsWindow,
  lootOptimizer: optionsWindow,
  questMarkers: 1280 / 981,
  actionButtons: optionsWindow,
  tooltip: 1280 / 981,
  minimap: optionsWindow,
  options: optionsWindow,
  moveMode: 1280 / 772,
  questCompare: 4 / 3,
  questMapRing: 16 / 10,
  questLogTrack: 4 / 3,
  procAlerts: 16 / 9,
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
