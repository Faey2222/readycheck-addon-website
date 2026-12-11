// Screenshots of the addon. Each id is one image slot on the page.
//
// Swap a placeholder for a real screenshot: save the image as src/assets/screenshots/<id>.webp (or .png / .jpg),
// e.g. src/assets/screenshots/panel.webp. The page picks it up by itself on the next build; no code change needed.
// Alt texts and captions live in src/i18n/de.ts and en.ts under `shots`.
//
// `capture` says what to show in the game (German, for Ben). `ratio` is the frame's width / height.

export const shotIds = [
  'panel',
  'panelMenu',
  'xpBar',
  'minimapRings',
  'together',
  'togetherTracker',
  'togetherTurnIn',
  'groupXp',
  'radarList',
  'radarStealth',
  'warnings',
  'warningsPanel',
  'lootCompare',
  'lootUpgrade',
  'questMarkers',
  'actionBars',
  'tooltip',
  'minimap',
  'options',
  'wizard',
  'moveMode',
] as const

export type ShotId = (typeof shotIds)[number]

export const shotSpecs: Record<ShotId, { ratio: number; capture: string }> = {
  panel: { ratio: 16 / 9, capture: 'Ganzer Bildschirm mit dem Panel oben, EP-Leiste mit Questvorschau sichtbar, gut gefüllte Elemente (Gold, Taschen, Haltbarkeit, Zone, Uhr). Schöne Landschaft im Hintergrund, keine Chatfenster.' },
  panelMenu: { ratio: 16 / 10, capture: 'Rechtsklick-Menü des Panels mit der Elementauswahl, nah herangezoomt.' },
  xpBar: { ratio: 21 / 9, capture: 'EP-Leiste mit erholten EP, Questvorschau (fertige Quests) und Tooltip mit Details.' },
  minimapRings: { ratio: 1, capture: 'Minimap mit EP- und Ruf-Ring, am besten quadratisch und rund je ein Bild – sonst eins.' },
  together: { ratio: 3 / 4, capture: 'Fenster „Zusammen questen“ in einer Gruppe mit 2–3 Leuten, mehrere Quests mit unterschiedlichem Fortschritt.' },
  togetherTracker: { ratio: 3 / 4, capture: 'Zusammen questen an der Stelle der Blizzard-Ziele (Tracker-Ansicht) mit Gruppen-EP darüber.' },
  togetherTurnIn: { ratio: 3 / 4, capture: 'Abgabe-Hinweis: eine Quest pulsiert rot, Notiz, wer abgegeben hat und wer nicht.' },
  groupXp: { ratio: 16 / 9, capture: 'Gruppen-EP: Stufen und EP-Leisten aller Mitglieder, mit Taschenplätzen und Munition.' },
  radarList: { ratio: 4 / 3, capture: 'Gegner-Radar-Liste mit mehreren Gegnern (Testmodus „Ausprobieren“ reicht).' },
  radarStealth: { ratio: 16 / 9, capture: 'Rote, pulsierende Warnung „Gegner in Verstohlenheit“ in der Bildschirmmitte (Testmodus).' },
  warnings: { ratio: 16 / 9, capture: 'Buff-/Verbrauchsgut-Warnungen in der Bildschirmmitte (Essen, Fläschchen, fehlender Buff).' },
  warningsPanel: { ratio: 16 / 9, capture: 'Neu in 1.8.9: Element „Warnungen“ im Panel mit aufgeklappter Liste darunter.' },
  lootCompare: { ratio: 4 / 3, capture: 'Gegenstands-Tooltip mit dem Vergleich des Loot-Optimierers (besser/schlechter, Wertunterschiede).' },
  lootUpgrade: { ratio: 4 / 3, capture: 'Fenster „Besseres Teil gefunden – anlegen?“ des Loot-Optimierers.' },
  questMarkers: { ratio: 16 / 9, capture: 'Questmarkierungen mit Fortschritt auf den Namensplaketten von Gegnern.' },
  actionBars: { ratio: 21 / 9, capture: 'Aktionsleisten mit Zustandsfarben (außer Reichweite rot, zu wenig Mana blau) und Abklingzahlen.' },
  tooltip: { ratio: 4 / 3, capture: 'Tooltip mit Verkaufswert, Anzahl auf allen Charakteren und Entzauberungs-Info.' },
  minimap: { ratio: 1, capture: 'Quadratische Minimap mit Rahmen im Panel-Look und Addon-Menü für Minimap-Buttons.' },
  options: { ratio: 16 / 10, capture: 'Optionsfenster, Seite „Allgemein“, mit Tabs und Suchfeld.' },
  wizard: { ratio: 16 / 10, capture: 'Einrichtungsassistent, eine Seite „Neuerungen“ mit türkisem Neu-Diamanten.' },
  moveMode: { ratio: 16 / 9, capture: 'Verschieben-Modus mit Raster und markierten verschiebbaren Rahmen.' },
}

// Images in src/assets/screenshots/, found at build time.
const files = import.meta.glob<string>('../assets/screenshots/*.{webp,png,jpg,jpeg,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

// Interim images from the addon itself (its own preview textures), used until a real screenshot exists.
const interim = import.meta.glob<string>('../assets/previews/*.png', { eager: true, query: '?url', import: 'default' })
const interimFor: Partial<Record<ShotId, string>> = {
  together: '../assets/previews/together-window.png',
  togetherTracker: '../assets/previews/together-tracker.png',
}

export function shotSrc(id: ShotId): { src: string; interim: boolean } | null {
  for (const [path, url] of Object.entries(files)) {
    const name = path.split('/').pop()!.replace(/\.[^.]+$/, '')
    if (name === id) return { src: url, interim: false }
  }
  const p = interimFor[id]
  if (p && interim[p]) return { src: interim[p], interim: true }
  return null
}
