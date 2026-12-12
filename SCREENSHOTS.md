# Screenshots der Website

Alle Bilder der Seite sind echte Screenshots aus dem Spiel. Sie stammen aus Bens Screenshot-Ordner und werden von
`scripts/prepare-screenshots.py` zugeschnitten und als WebP gespeichert.

Seit dem 12.12.2026 stammen die Optionsfenster, `moveMode` und `procAlerts` aus den Aufnahmen
`WoWScrnShot_121226_*.jpg` (5120 × 2160, deutscher Client, neues Readycheck-Logo). Das Skript findet das
Optionsfenster in jeder Aufnahme selbst und schneidet es mit etwas Rand aus. Die Quellen der übrigen Bilder
(`Screenshots\CurseForge\` und die Sturmwind-Aufnahme fürs Startbild) liegen nicht mehr im Ordner. Das Skript
überspringt diese Bilder dann und lässt die vorhandenen Dateien stehen.

## Neu erzeugen

```powershell
python scripts/prepare-screenshots.py
```

Braucht Python mit Pillow und numpy (`pip install pillow numpy`). Das Skript liest aus
`G:\Battle.net\World of Warcraft\_forever_\Screenshots` (Pfad oben im Skript) und schreibt nach
`src/assets/screenshots/` und `src/assets/ingame/`. Breite höchstens 1600 px, WebP-Qualität 82.

## Welches Bild wohin

| ID (Datei in `src/assets/screenshots/`) | Quelle (`CurseForge\…` = alte Auswahl, sonst `WoWScrnShot_121226_…`) | Wo auf der Seite |
|---|---|---|
| `panelOptions` | 162850 (Panel) | Info-Panel |
| `panelElements` | 162857 (Elemente, Reiter „Charakter und Fortschritt“) | Info-Panel |
| `xpMinimap` | 163225 (EP- & Ruf-Leiste, „Wo“: Am Panel) | EP-Leiste |
| `xpRings` | CurseForge\42 EP- und Ruf-Ring um die Minimap | EP-Leiste |
| `togetherTurnIn` | CurseForge\28 Zusammen questen, Abgabe-Hinweis | Zusammen questen |
| `together` | CurseForge\27 Zusammen questen | Zusammen questen |
| `radar` | CurseForge\30, 31, 32 zusammengesetzt, auf unscharfem Sturmwind-Hintergrund | Feindradar |
| `warningsBuffs` | 163034 | Warnungen |
| `warningsConsumables` | 163036 | Warnungen |
| `lootWeights` | 162957 | Loot-Optimierer |
| `lootOptimizer` | 162953 | Loot-Optimierer |
| `questMarkers` | 162939 | Kachel „Quests & Spielablauf“ |
| `actionButtons` | 162927 (Aktionsknöpfe) | Kachel „Aktionsleisten“ |
| `tooltip` | 162943 | Kachel „Tooltips“ |
| `minimap` | 162935 | Kachel „Minimap“ |
| `options` | 162839 (Allgemein) | Kachel „Optionen & Assistent“ |
| `moveMode` | 163112, ein Name im Hintergrund unkenntlich | Kachel „Verschiebemodus“ |
| `questCompare` | **fehlt noch** (ab 2.0.0) | Quest-Abgleich |
| `questMapRing` | **fehlt noch** (ab 2.0.0) | Quest-Abgleich |
| `questLogTrack` | **fehlt noch** (ab 2.0.0) | Kachel „Questlog“ |
| `procAlerts` | 162819 (Waffe des Mahlstroms, Procs mit Restzeit) | Proc-Anzeige |

## Noch gebraucht: Bilder für 2.0.0

Für drei der neuen Funktionen gibt es noch keine Aufnahmen. Bis sie da sind, zeigt die Seite an diesen Stellen den gelb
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

`procAlerts` ist seit dem 12.12.2026 da (Aufnahme 162819).

Die Seitenverhältnisse der drei fehlenden Bilder in `src/content/screenshots.ts` sind bis dahin geschätzt (4:3, 16:10,
4:3) und werden mit den echten Bildern angepasst.

Für das Startbild (`src/assets/ingame/screen-top.webp`): der obere Bildschirmrand aus
`WoWScrnShot_112726_195649.jpg` (Sturmwind), mittig auf das Info-Panel zugeschnitten. Das Panel bleibt scharf, die
Welt darunter wird weichgezeichnet und abgedunkelt (dadurch sind auch fremde Spielernamen nicht lesbar) und läuft
auf der Seite nach unten aus.

## Ein Bild tauschen

Neue Datei als `src/assets/screenshots/<id>.webp` (oder `.png` / `.jpg`) speichern. Beim nächsten Build erscheint
sie automatisch. Hat das neue Bild ein anderes Seitenverhältnis, in `src/content/screenshots.ts` bei `shotRatio`
den Wert anpassen (Breite / Höhe). Zeigt es etwas anderes, den Alt-Text in allen Sprachdateien unter `shots.alt`
anpassen. Fehlt eine Datei, zeigt die Seite einen gelb gestrichelten Platzhalter mit dem erwarteten Dateinamen.

## Erledigt: altes Logo in den Optionsfenstern

Die zwölf Aufnahmen des Optionsfensters zeigten noch das alte „Forever QoL Panel“-Logo. Am 12.12.2026 hat Ben sie
mit dem neuen Readycheck-Fenster neu aufgenommen, dazu `moveMode` (vorher „Forever QoL Panel: Verschieben-Modus“).

Offen dabei: Die Aufnahmen stammen aus einer Entwicklerversion. Unten im Fenster stehen der Knopf „Dev-Tools“ und die
Versionszeile „Readycheck - Quality of Life Tools 1.8.8 (dev)“. Wenn das stört, nach dem Release von 2.0.0 noch einmal
aufnehmen; die Nummern in `WINDOW` im Skript tauschen genügt, solange das Fenster an derselben Stelle steht.

`xpMinimap` zeigt die Seite „EP- & Ruf-Leiste“ mit „Wo: Am Panel“. Den Ring um die Minimap zeigt das Bild `xpRings`
daneben. Eine Aufnahme mit „Wo: Um die Minimap“ und dem Ring-Vorschaubild wäre noch schöner.

Weitere Aufnahmen vom 12.12.2026, derzeit ungenutzt: 162833 Für deine Klasse, 162845 Charaktere, 162931
Zauberleisten, 162946 Aktionsleisten, 163000 Reiter „Ignorierter Loot“, 163004 Quests und Gameplay,
163010/163021/163026/163030 Zusammen questen, 163046–163058 Feindradar, 163101 Loot-Text, 163105 Proc-Anzeige
(Optionen), 163125 Allgemein im Farbschema „Readycheck“, 163136 Einrichtungstour „Willkommen“, 163229/163232 Ruf- und
Begleiter-Leiste, 162804 Spielszene.

## Was noch schöner wäre (optional)

Die Optionsfenster zeigen den deutschen Client; die Seite weist in allen anderen Sprachen darauf hin. Wenn du
irgendwann Zeit hast, würden diese Aufnahmen die Seite weiter aufwerten:

- **Englischer Client** für die Optionsfenster (Englisch ist die Hauptsprache der Seite).
- **Warnungen im Spiel**, also die Hinweise in der Bildschirmmitte oder (ab 2.0.0) die aufgeklappte Liste am
  Panel, statt der Optionsseite.
- **Loot-Fenster** „Besseres Teil gefunden“ mit Begründung.
- **Tooltip im Spiel** mit Verkaufspreis, Anzahl über alle Charaktere und Entzauberungs-Info.
- **Questmarker an Namensplaketten** mitten im Questgebiet.
