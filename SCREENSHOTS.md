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
| `questCompare` | 164124 (Mitspieler-Name unkenntlich) | Quest-Abgleich |
| `questMapRing` | 163942 (Weltkarte, goldene Ringe) | Quest-Abgleich |
| `questLogTrack` | 163950 (Kurzformen „Verfolgen“ / „Teilen“) | Kachel „Questlog“ |
| `procAlerts` | 162819 (Waffe des Mahlstroms, Procs mit Restzeit) | Proc-Anzeige |

## Bilder für 2.0.0

Seit dem 12.12.2026 sind alle Bilder für 2.0.0 da: `procAlerts` (162819), `questCompare` (164124), `questMapRing`
(163942) und `questLogTrack` (163950). Die Seite zeigt keine Platzhalter mehr.

Schöner wäre noch:

- **`questCompare` mit Unterschieden:** Die Aufnahme zeigt „0 fehlen jemandem“, also keine roten Kreuze. Eine Gruppe,
  in der jemandem eine Quest fehlt, zeigt besser, wozu das Fenster da ist.
- **`questLogTrack` mit breiterem Questlog:** Die Aufnahme zeigt die Kurzformen „Verfolgen“ / „Teilen“. Ist das
  Questlog breit genug, stehen dort „Für die Gruppe verfolgen“ / „Für die Gruppe teilen“, wie im Text der Seite.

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

## Für 2.2.0 noch offen

Die Karten „Namensplaketten“ (`nameplates`), „Quick-Emotes“ (`quickEmotes`) und das Upgrade-Fenster mit Dual-Spec (`lootUpgrade`, zweites Bild beim Loot-Optimierer) haben Bilder. Noch ohne Bild:

- **Druiden-Mana:** Spielerrahmen in Katzen- oder Bärengestalt mit der dritten Leiste und der Linie bei den Gestaltwandel-Kosten (eng zugeschnitten, Karten-Bilder werden auf 16:10 beschnitten).

- **Optionsfenster (`options`):** Seit 2.2.0 mit Icon-Leiste links und Oberpunkten; das bisherige Bild zeigt noch die alte Liste. Neu aufnehmen, dann auch den Alt-Text `shots.alt.options` anpassen.

- **Lua-Fehler:** die Fehlerliste mit ein paar Einträgen, gern ein Eintrag aufgeklappt (Karten-Bilder 16:10). Keine fremden Spielernamen im Bild.

- **Würfeln (wichtig, Highlight von 2.2.0):** ein oder zwei Bilder: der Fenster-Stapel mit aufgeklappter Liste (Bedarf/Gier/Passen, Würfe, Gewinner), gern mit einer goldenen 100; dazu evtl. der Wurfverlauf. Die Hauptfunktion steht bis dahin ohne Bild (Textlayout `feature--solo`); mit Bildern in `shots` der Funktion `rolls` eintragen. Fremde Spielernamen unkenntlich machen oder Testwürfe nehmen.
- **Vermögen:** die Seite mit Diagramm (Karten-Bilder 16:10).

Dann in `src/content/screenshots.ts` eintragen und den Karten ein `shot` geben.
