# Screenshot-Liste für die Website

Diese Bilder fehlen noch. Bis sie da sind, zeigt die Seite an ihrer Stelle einen gestrichelten, gelb markierten
Platzhalter mit dem erwarteten Dateinamen. „Zusammen questen“ nutzt solange die Vorschaubilder aus dem Addon
(`preview-together-*.tga`) und markiert sie als „Vorschau aus dem Addon“.

## So machst du sie

- **Auflösung:** 1920 × 1080 oder größer, Spiel im Vollbild/Fenstermodus ohne Rand. UI-Skalierung so, wie du spielst.
- **Aufräumen:** Chatfenster, fremde Addons und Namen fremder Spieler ausblenden oder abschneiden. Eigene
  Charakternamen sind ok, wenn sie dich nicht stören.
- **Sprache:** am besten mit englischem Client (die Seite ist zweisprachig, Englisch versteht jeder). Wenn du lieber
  deutsche nimmst, ist das auch in Ordnung.
- **Zuschneiden:** auf das Wesentliche, ungefähr im angegebenen Seitenverhältnis (Breite/Höhe). Die Seite schneidet
  sonst mittig zu.
- **Format:** WebP (Qualität ~85) oder PNG, höchstens ~1920 px breit. WebP ist deutlich kleiner.
- **Ablegen:** als `src/assets/screenshots/<id>.webp` (oder `.png` / `.jpg`), z. B.
  `src/assets/screenshots/panel.webp`. Beim nächsten Build erscheint das Bild automatisch, Code muss nicht
  geändert werden. Bildbeschreibungen (Alt-Texte) stehen in `src/i18n/de.ts` / `en.ts` unter `shots.alt` –
  passe sie an, falls dein Bild etwas anderes zeigt.

## Die Liste

Wichtigste zuerst: `panel` (erstes großes Bild unter „Funktionen“), danach `xpBar`, `radarList`, `warnings`,
`lootCompare`.

| ID (= Dateiname) | Verhältnis | Was soll zu sehen sein |
|---|---|---|
| `panel` | 16/9 | Ganzer Bildschirm mit dem Panel oben, EP-Leiste mit Questvorschau sichtbar, gut gefüllte Elemente (Gold, Taschen, Haltbarkeit, Zone, Uhr). Schöne Landschaft im Hintergrund, keine Chatfenster. |
| `panelMenu` | 16/10 | Rechtsklick-Menü des Panels mit der Elementauswahl, nah herangezoomt. |
| `xpBar` | 21/9 | EP-Leiste mit erholten EP, Questvorschau (fertige Quests) und Tooltip mit Details. |
| `minimapRings` | 1 | Minimap mit EP- und Ruf-Ring, am besten quadratisch und rund je ein Bild – sonst eins. |
| `together` | 3/4 | Fenster „Zusammen questen“ in einer Gruppe mit 2–3 Leuten, mehrere Quests mit unterschiedlichem Fortschritt. |
| `togetherTracker` | 3/4 | Zusammen questen an der Stelle der Blizzard-Ziele (Tracker-Ansicht) mit Gruppen-EP darüber. |
| `togetherTurnIn` *(optional)* | 3/4 | Abgabe-Hinweis: eine Quest pulsiert rot, Notiz, wer abgegeben hat und wer nicht. |
| `groupXp` *(optional)* | 16/9 | Gruppen-EP: Stufen und EP-Leisten aller Mitglieder, mit Taschenplätzen und Munition. |
| `radarList` | 4/3 | Gegner-Radar-Liste mit mehreren Gegnern (Testmodus „Ausprobieren“ reicht). |
| `radarStealth` | 16/9 | Rote, pulsierende Warnung „Gegner in Verstohlenheit“ in der Bildschirmmitte (Testmodus). |
| `warnings` | 16/9 | Buff-/Verbrauchsgut-Warnungen in der Bildschirmmitte (Essen, Fläschchen, fehlender Buff). |
| `warningsPanel` | 16/9 | Neu in 1.8.9: Element „Warnungen“ im Panel mit aufgeklappter Liste darunter. |
| `lootCompare` | 4/3 | Gegenstands-Tooltip mit dem Vergleich des Loot-Optimierers (besser/schlechter, Wertunterschiede). |
| `lootUpgrade` | 4/3 | Fenster „Besseres Teil gefunden – anlegen?“ des Loot-Optimierers. |
| `questMarkers` | 16/9 | Questmarkierungen mit Fortschritt auf den Namensplaketten von Gegnern. |
| `actionBars` | 21/9 | Aktionsleisten mit Zustandsfarben (außer Reichweite rot, zu wenig Mana blau) und Abklingzahlen. |
| `tooltip` | 4/3 | Tooltip mit Verkaufswert, Anzahl auf allen Charakteren und Entzauberungs-Info. |
| `minimap` | 1 | Quadratische Minimap mit Rahmen im Panel-Look und Addon-Menü für Minimap-Buttons. |
| `options` | 16/10 | Optionsfenster, Seite „Allgemein“, mit Tabs und Suchfeld. |
| `wizard` *(optional)* | 16/10 | Einrichtungsassistent, eine Seite „Neuerungen“ mit türkisem Neu-Diamanten. |
| `moveMode` | 16/9 | Verschieben-Modus mit Raster und markierten verschiebbaren Rahmen. |

*optional* = wird auf der Seite noch nicht gezeigt, kann aber später eingebunden werden (z. B. in
`src/i18n/de.ts` bei einer Funktion unter `shots` eintragen).

Ein Screenshot für die Social-Media-Vorschau (`public/og-image.png`, 1200 × 630) ist bereits aus dem Logo erzeugt;
ein Bild mit Spielszene und Logo wäre dort noch wirkungsvoller.
