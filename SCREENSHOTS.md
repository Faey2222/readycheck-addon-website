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
| `panelOptions` | 04 Optionen Panel | Info-Panel |
| `panelElements` | 05 Elemente Geld und Taschen | Info-Panel |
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
| `questCompare` | **fehlt noch** (ab 2.0.0) | Quest-Abgleich |
| `questMapRing` | **fehlt noch** (ab 2.0.0) | Quest-Abgleich |
| `questLogTrack` | **fehlt noch** (ab 2.0.0) | Kachel „Questlog“ |
| `procAlerts` | **fehlt noch** (ab 2.0.0) | Proc-Anzeige |

## Noch gebraucht: Bilder für 2.0.0

Für die neuen Funktionen gibt es noch keine Aufnahmen. Bis sie da sind, zeigt die Seite an diesen Stellen den gelb
gestrichelten Platzhalter. Am besten in einer Gruppe mit mindestens einem Mitspieler, der das Addon auch hat:

1. **`questCompare`: das Fenster „Quest-Abgleich“** (`/fqp compare`). Schön wäre eine Gruppe mit ein paar
   Unterschieden: Fortschritt wie „3/8“, ein „Fertig“, ein rotes Kreuz für eine fehlende Quest. Nur das Fenster
   genügt, die Namen der Mitspieler stehen dort als Spaltenköpfe und werden beim Aufbereiten unkenntlich gemacht.
   Bitte im neuen, breiteren Layout aufnehmen: Umschalter „Nur Unterschiede“ / „Alle Quests“ rechts in der
   Titelleiste, Legende unten mit „Schon abgegeben“ (grauer Haken). Ein erster Screenshot zeigt noch das alte Layout
   und wird nicht verwendet.
2. **`questMapRing`: die Weltkarte mit dem pulsierenden goldenen Ring** um eine Quest aus dem Gruppenfenster.
   Ein Ausschnitt der Karte mit dem Ring und ein wenig Umgebung reicht.
3. **`questLogTrack`: das Questlog mit den Questdetails und den Knöpfen „Für die Gruppe verfolgen“ und „Für die
   Gruppe teilen“.** Beide sitzen nebeneinander in der Kopfzeile der Questdetails; die Kopfzeile mit etwas Text darunter
   genügt. Schön wäre ein Questlog, das breit genug für die langen Beschriftungen ist (sonst stehen dort die Kurzformen
   „Verfolgen“ / „Teilen“).

4. **`procAlerts`: die Proc-Anzeige im Spiel**, erst nach dem Test im Spiel. Schön wäre ein Proc wie Freizaubern
   oder Schattentrance, der zu beiden Seiten der Figur leuchtet, mit etwas Umgebung (gern über „Ausprobieren“ in den
   Optionen). Fremde Spielernamen im Bild werden beim Aufbereiten unkenntlich gemacht.

Die Seitenverhältnisse in `src/content/screenshots.ts` sind bis dahin geschätzt (4:3, 16:10, 4:3, 16:9) und werden mit
den echten Bildern angepasst.

Für das Startbild (`src/assets/ingame/screen-top.webp`): der obere Bildschirmrand aus
`WoWScrnShot_112726_195649.jpg` (Sturmwind), mittig auf das Info-Panel zugeschnitten. Das Panel bleibt scharf, die
Welt darunter wird weichgezeichnet und abgedunkelt (dadurch sind auch fremde Spielernamen nicht lesbar) und läuft
auf der Seite nach unten aus.

## Ein Bild tauschen

Neue Datei als `src/assets/screenshots/<id>.webp` (oder `.png` / `.jpg`) speichern. Beim nächsten Build erscheint
sie automatisch. Hat das neue Bild ein anderes Seitenverhältnis, in `src/content/screenshots.ts` bei `shotRatio`
den Wert anpassen (Breite / Höhe). Zeigt es etwas anderes, den Alt-Text in allen Sprachdateien unter `shots.alt`
anpassen. Fehlt eine Datei, zeigt die Seite einen gelb gestrichelten Platzhalter mit dem erwarteten Dateinamen.

## Vorgemerkt: altes Logo und alter Name in den Optionsfenstern

Seit 2.0.0 zeigt das Addon das neue Readycheck-Emblem (Kompass-Ring mit Haken) als Icon, Minimap-Knopf,
Fensterporträt und Logo in den Einstellungen. Die zwölf Aufnahmen des Optionsfensters stammen noch aus 1.8 und
zeigen oben links das alte „Forever QoL Panel“-Logo, in der Titelleiste „Forever QoL Panel“ und unten die alte
Versionszeile:

`panelOptions`, `panelElements`, `xpMinimap`, `warningsBuffs`, `warningsConsumables`, `lootWeights`,
`lootOptimizer`, `questMarkers`, `actionButtons`, `tooltip`, `minimap`, `options`

Sobald 2.0.0 im Spiel läuft, diese Fenster neu aufnehmen (gern gleich im englischen Client, siehe unten). Nicht
betroffen sind das Startbild, `xpRings`, `together`, `togetherTurnIn`, `radar` und `moveMode`.

Für `xpMinimap`: Das Vorschaubild „EP als Ring um die Minimap“ erscheint ab 2.0.0 nur, wenn bei „Wo“ der Ring
gewählt ist, und dann direkt unter dieser Auswahl. Für die neue Aufnahme also den Ring wählen.

## Was noch schöner wäre (optional)

Die Optionsfenster zeigen den deutschen Client; die Seite weist in allen anderen Sprachen darauf hin. Wenn du
irgendwann Zeit hast, würden diese Aufnahmen die Seite weiter aufwerten:

- **Englischer Client** für die Optionsfenster (Englisch ist die Hauptsprache der Seite).
- **Warnungen im Spiel**, also die Hinweise in der Bildschirmmitte oder (ab 2.0.0) die aufgeklappte Liste am
  Panel, statt der Optionsseite.
- **Loot-Fenster** „Besseres Teil gefunden“ mit Begründung.
- **Tooltip im Spiel** mit Verkaufspreis, Anzahl über alle Charaktere und Entzauberungs-Info.
- **Questmarker an Namensplaketten** mitten im Questgebiet.
