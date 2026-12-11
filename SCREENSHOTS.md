# Screenshots der Website

Alle Bilder der Seite sind echte Screenshots aus dem Spiel. Sie stammen aus Bens Screenshot-Ordner und werden von
`scripts/prepare-screenshots.py` zugeschnitten und als WebP gespeichert.

## Neu erzeugen

```powershell
python scripts/prepare-screenshots.py
```

Braucht Python mit Pillow (`pip install pillow`). Das Skript liest aus
`G:\Battle.net\World of Warcraft\_forever_\Screenshots` (Pfad oben im Skript) und schreibt nach
`src/assets/screenshots/` und `src/assets/ingame/`. Breite höchstens 1600 px, WebP-Qualität 82.

## Welches Bild wohin

| ID (Datei in `src/assets/screenshots/`) | Quelle (`Screenshots\CurseForge\`) | Wo auf der Seite |
|---|---|---|
| `panelOptions` | 04 Optionen Panel | Info-Leiste |
| `panelElements` | 05 Elemente Geld und Taschen | Info-Leiste |
| `xpMinimap` | 41 EP-Leiste um die Minimap | EP-Leiste |
| `xpRings` | 42 EP- und Ruf-Ring um die Minimap | EP-Leiste |
| `togetherTurnIn` | 28 Zusammen questen, Abgabe-Hinweis | Zusammen questen |
| `together` | 27 Zusammen questen | Zusammen questen |
| `radar` | 30, 31, 32 zusammengesetzt, auf unscharfem Sturmwind-Hintergrund | Feindradar |
| `warningsBuffs` | 19 | Warnungen |
| `warningsConsumables` | 20 | Warnungen |
| `lootWeights` | 17 | Loot-Optimierer |
| `lootOptimizer` | 16 | Loot-Optimierer |
| `questMarkers` | 38 | Kachel „Quests & Spielablauf“ |
| `actionButtons` | 12 | Kachel „Aktionsleisten“ |
| `tooltip` | 39 | Kachel „Tooltips“ |
| `minimap` | 14 | Kachel „Minimap“ |
| `options` | 02 | Kachel „Optionen & Assistent“ |
| `moveMode` | 40 | Kachel „Verschiebemodus“ |

Für das Startbild (`src/assets/ingame/`):

- `panel-strip.webp`: die echte Info-Leiste mit EP-Leiste (01 aus `CurseForge\`), in voller Breite von 1600 px.
- `scene.webp`: ein stark weichgezeichneter, abgedunkelter Ausschnitt von `WoWScrnShot_112726_195649.jpg`
  (Sturmwind). Er liegt unter der Leiste und läuft nach unten in den Seitenhintergrund aus.

## Ein Bild tauschen

Neue Datei als `src/assets/screenshots/<id>.webp` (oder `.png` / `.jpg`) speichern. Beim nächsten Build erscheint
sie automatisch. Hat das neue Bild ein anderes Seitenverhältnis, in `src/content/screenshots.ts` bei `shotRatio`
den Wert anpassen (Breite / Höhe). Zeigt es etwas anderes, den Alt-Text in allen Sprachdateien unter `shots.alt`
anpassen. Fehlt eine Datei, zeigt die Seite einen gelb gestrichelten Platzhalter mit dem erwarteten Dateinamen.

## Was noch schöner wäre (optional)

Die Optionsfenster zeigen den deutschen Client; die Seite weist in allen anderen Sprachen darauf hin. Wenn du
irgendwann Zeit hast, würden diese Aufnahmen die Seite weiter aufwerten:

- **Englischer Client** für die Optionsfenster (Englisch ist die Hauptsprache der Seite).
- **Warnungen im Spiel**, also die Hinweise in der Bildschirmmitte oder (ab 1.8.9) die aufgeklappte Liste an der
  Leiste, statt der Optionsseite.
- **Loot-Fenster** „Besseres Teil gefunden“ mit Begründung.
- **Tooltip im Spiel** mit Verkaufspreis, Anzahl über alle Charaktere und Entzauberungs-Info.
- **Questmarker an Namensplaketten** mitten im Questgebiet.
