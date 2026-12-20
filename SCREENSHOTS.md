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

## Screenshots für 2.2.0

Stand 19.12.2026, Branch `release-2.2.0`. Ben nimmt die Bilder im Spiel auf (deutscher Client, gern wie bisher
5120 × 2160, Dateien einfach im Screenshot-Ordner lassen und die Namen sagen). Zuschneiden, Namen unkenntlich
machen und Einbauen übernimmt die Website-Session. Für alle Bilder gilt: keine lesbaren Namen fremder Spieler
(Kelandrik Avornbart darf bleiben), am besten Testwürfe, Ziel-Dummys oder ruhige Ecken.

Formate: Bilder bei den **großen Funktionen** dürfen jedes Seitenverhältnis haben (zwei Bilder: das zweite
überlappt das erste unten). Bilder auf den **Karten** unter „Und noch viel mehr“ werden auf **16:10** beschnitten,
das Wichtige also mittig und mit etwas Rand.

### Schon mit Bild (nichts zu tun)

- `nameplates` (Karte „Namensplaketten“): Combo-Punkte, Bedrohungs-Kästchen 87 % und Questmarker 3/8 an einer Plakette.
- `quickEmotes` (Karte „Quick-Emotes“): das Rad mit „Lachen“ hervorgehoben.
- `lootUpgrade` (Loot-Optimierer, 2. Bild): Fenster „Bessere Ausrüstung“ mit Dual-Spec (Verstärkung +38 %, Wiederherstellung +36 %).
- Aus Bens Aufnahmen vom 20.12.2026 (WoWScrnShot_122026_…):
  - `rolls` (011057, Würfeln-Optionen mit Vorschau, vorläufig bis #1 da ist)
  - `wealth` (011612, Twink-Namen unkenntlich; veraltet: mit dem neuen Diagramm (Balken/Linien, Addon 7692b16) neu aufnehmen)
  - `luaErrors` (011703; der Name eines fremden Addons im Pfad ist unkenntlich)
  - `druidMana` (011433, Optionsseite mit Vorschau, vorläufig bis #5 da ist)
  - `editMode` (011450; der Layout-Name und die Zeilen eines fremden Addons sind entfernt)
  - `fishing` (011527)
  - `warningsBuffs` (011548), `actionButtons` (011830), `questMarkers` (011501)

### A. Neue Funktionen ohne Bild (zuerst)

Würfeln (#1, #2) erst mit dem Addon-Stand vom 19.12.2026 abends aufnehmen (gelbes Fragezeichen bei Spielern, die noch wählen; das Würfelfenster des Spiels erscheint nicht mehr zusätzlich; aufgeklappte Listen schieben die anderen Fenster beiseite).

| # | ID / Datei | Wo auf der Seite | Was zu sehen sein soll |
|---|---|---|---|
| 1 | `rolls` (1. Bild) | Hauptfunktion „Würfeln“ (Highlight, steht bis dahin ohne Bild) | Testwurf „4 Gegenstände zugleich“ oder „5 Spieler“, **modernes** Aussehen: der Fenster-Stapel, bei einem Fenster die Liste aufgeklappt (Bedarf/Gier/Passen, Würfe, Gewinner), gern mit Verbesserung in % und einer goldenen 100. Nur der Bereich um die Fenster. |
| 2 | `rollHistory` (2. Bild) | Hauptfunktion „Würfeln“ | Der Wurfverlauf (gern mit „Beispiel“), nach Boss gruppiert. Alternativ das **klassische** Aussehen mit Goldrand und Drache. |
| 3 | `wealth` | Karte „Vermögen“ | Optionen → Allgemein → Vermögen: Diagramm mit goldener Linie und grünen/roten Balken, Ansicht „Tage“, gern mit Tooltip über einem Abschnitt. Ganzes Optionsfenster mit Vorschau-Fenster ist ok, die Karte schneidet auf 16:10. |
| 4 | `luaErrors` | Karte „Lua-Fehler“ | Optionen → Allgemein → Lua-Fehler, Tab „Aufgezeichnete Fehler“ mit ein paar Einträgen (Addon-Symbole) und daneben das Fenster „Fehlertext“ mit farbigem Text. Alternativ: das Panel mit rotem Zeichen und aufgeklapptem Feld. |
| 5 | `druidMana` | Karte „Druiden-Mana“ | Spielerrahmen in Katzen- oder Bärengestalt mit der dritten Leiste (Mana) und der Linie bei den Gestaltwandel-Kosten; eng zugeschnitten reicht, Rand wird ergänzt. |
| 6 | `editMode` | Karte „Verschieben im Bearbeitungsmodus“ (ersetzt `moveMode`) | Bearbeitungsmodus des Spiels (Esc → Bearbeitungsmodus) mit Raster an, unsere Rahmen (Warnungen, Loot-Text, Würfelfenster …) neben denen des Spiels, einer davon ausgewählt mit dem kleinen Fenster „Zurücksetzen / Einstellungen“. |
| 6a | `fishing` | Karte „Angeln“ | Optionen → Automatik → Angeln: Taste und die Schalter „Während des Angelns“. Karte schneidet auf 16:10. |

### B. Veraltete Bilder (alte Optionen-Aufteilung, altes Optionsfenster)

Alle Optionsfenster-Bilder zeigen noch das alte Fenster (Liste links, schmaler, „1.8.8 (dev)“ und „Dev-Tools“
unten). Mit der Release-Version (ohne Dev-Tools) neu aufnehmen, jeweils die gleiche Seite wie bisher, mit dem
Vorschau-Fenster daneben, wo es eins gibt:

| # | ID / Datei | Wo auf der Seite | Seite im Spiel |
|---|---|---|---|
| 7 | `options` | Karte „Optionen & Assistent“ | **Start** („Für deine Klasse“): Wappen und Klassenname, Proc-Kacheln, Klassen-Schalter, Knopf „Neuerungen“; Icon-Leiste links und Suche im Kopf sichtbar |
| 8 | `panelOptions` | Info-Panel (1. Bild) | Oberfläche → Panel |
| 9 | `panelElements` | Info-Panel (2. Bild) | Oberfläche → Elemente, Tab „Charakter und Fortschritt“ |
| 10 | `xpMinimap` | EP-Leiste (1. Bild) | Oberfläche → EP- & Ruf-Leiste |
| 11 | `warningsBuffs` | Warnungen (1. Bild) | Hinweise → Warnungen, Tab „Buffs“, mit Warnungs-Vorschau |
| 12 | `warningsConsumables` | Warnungen (2. Bild) | Hinweise → Warnungen, Tab „Verbrauchsgüter“ |
| 13 | `lootWeights` | Loot-Optimierer (1. Bild) | Beute → Loot-Optimierer, Gewichte (zeigt jetzt auch Rüstungs-/Zauberdurchschlag) |
| 14 | `actionButtons` | Karte „Aktionsleisten & -knöpfe“ | Kampf → Aktionsknöpfe, mit Vorschau |
| 15 | `tooltip` | Karte „Tooltips“ | Oberfläche → Tooltip |
| 16 | `minimap` | Karte „Minimap“ | Oberfläche → Minimap |
| 17 | `questMarkers` | Karte „Quests & Gameplay“ | Kampf → Namensplaketten, Tab „Questmarker“, mit Vorschau |

Nicht mehr nötig: `moveMode` (eigener Verschiebe-Modus entfällt, die Karte steht ohne Bild bis #6 da ist) und
`lootOptimizer` (wird nicht mehr gezeigt).

Zweite Runde 20.12.2026 (012404–012942): `rolls` (Würfelfenster mit Liste), `rollHistory`, `druidMana` (im Spiel, Name unkenntlich), `wealth` (Balken), `options` (Startseite), `panelOptions`, `panelElements`, `xpMinimap`, `warningsConsumables`, `minimap`, `tooltip`.

Dritte Runde 20.12.2026: `lootWeights` (013304), `wealth` (013631, Balken nach Monaten, Twink-Namen unkenntlich), `editMode` (013432, Warnungen ausgewählt mit kleinem Fenster).

Noch offen: nichts.

### C. Optional

- `together` / `togetherTurnIn`: nur neu, falls das Fenster „Zusammen questen“ in 2.2.0 anders aussieht (z. B. im
  Tracker-Look an der Stelle der Ziele des Spiels).
- `procAlerts`, `radar`, `questCompare`, `questMapRing`, `questLogTrack`, `xpRings`, Startbild: unverändert, bleiben.
