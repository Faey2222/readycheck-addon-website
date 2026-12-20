// Deutsche Texte. Gleiche Form wie en.ts (TypeScript prüft das beim Build).
// Platzhalter in geschweiften Klammern, z. B. {version}, werden beim Anzeigen ersetzt.
import type { Dict } from './en'

export const de: Dict = {
  meta: {
    title: 'Readycheck – Quality of Life Tools für WoW: Forever',
    description:
      'Readycheck ist das All-in-one-Addon für WoW: Forever: Info-Panel mit EP-Leiste, Zusammen questen, Feindradar, Warnungen, Loot-Optimierer und mehr, im Look des Spiels. Kostenlos, in 6 Sprachen.',
  },

  nav: {
    skip: 'Zum Inhalt springen',
    label: 'Hauptnavigation',
    home: 'Readycheck, zum Seitenanfang',
    features: 'Funktionen',
    changelog: 'Neuerungen',
    download: 'Download',
    faq: 'FAQ',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    language: 'Sprache',
  },

  hero: {
    eyebrow: 'Addon für WoW: Forever',
    titleA: 'Alles im Blick.',
    titleB: 'Bereit für jeden Pull.',
    lead:
      'Ein schlankes Panel mit allem, was du sehen willst, eine EP-Leiste, die deine fertigen Quests kennt, und Dutzende Helfer fürs Questen, Looten und Gruppenspiel. Gebaut, als gehörte es zum Spiel.',
    ctaDownload: 'Auf CurseForge laden',
    ctaGithub: 'GitHub Releases',
    version: 'Version {version}',
    released: 'veröffentlicht am {date}',
    free: 'Kostenlos & Open Source',
    languages: '6 Sprachen',
    formerly: 'früher „{name}“',
    strip: 'Echter Screenshot aus dem Spiel',
    stripAlt:
      'Das Info-Panel von Readycheck im Spiel: PvP-Status, Ruhestein, Ehre, Haltbarkeit, Zone, Koordinaten, Gold, Taschenplätze, Seelensplitter, Uhrzeit, Post und Addon-Menü, darunter die EP-Leiste',
  },

  intro: {
    title: 'Ein Addon statt einer Handvoll',
    text:
      'Readycheck bündelt die Komfortfunktionen, die du sonst aus vielen Addons zusammensuchst. Es ist nur für WoW: Forever gemacht und so gestaltet, als wäre es schon immer Teil der Spieloberfläche gewesen. Beim ersten Login führt dich ein kurzer Einrichtungs-Assistent durch das Wichtigste.',
    facts: [
      'Jede Funktion lässt sich einzeln abschalten',
      'Auf Englisch, Deutsch, Französisch, Spanisch, Russisch und Chinesisch',
      'Kostenlos und Open Source unter MIT-Lizenz',
    ],
  },

  features: {
    title: 'Funktionen',
    lead: 'Vom Info-Panel bis zum Feindradar. Alle Screenshots stammen aus dem Spiel.',
    shotsNote: '',
    newBadge: 'Neu',
    betaBadge: 'Beta',
    soonBadge: 'Kommt mit {version}',
    items: [
      {
        id: 'panel',
        kicker: 'Info-Panel',
        title: 'Alles Wichtige in einem Panel',
        text:
          'Ein dünnes Panel am oberen oder unteren Bildschirmrand, im Look des Spiels. Stil, Randfarbe und Trenner wählst du selbst, ebenso die Elemente und ihre Reihenfolge. Per Rechtsklick erreichst du alles.',
        bullets: [
          'Gold und Gold dieser Sitzung; der Tooltip zeigt alle Charaktere und die Sitzung: eingenommen, ausgegeben und die Bilanz',
          'Taschen- und Materialplätze, Munition, Seelensplitter, Haltbarkeit',
          'Zone und Koordinaten, Erfahrung pro Stunde, Uhrzeit und Serverzeit',
          'Ruhestein, Aufspüren, Post, Flüsternachrichten, Latenz, Bildrate, Stoppuhr',
          'Ein Addon-Menü, das alle Minimap-Buttons einsammelt',
          'Das Farbschema „Readycheck“ in Nachtblau und Gold für Panel, Fenster und Optionen; „Forever“ bleibt der Bronze-Look',
        ],
        shots: ['panelOptions', 'panelElements'],
      },
      {
        id: 'xp',
        kicker: 'EP, Ruf und Begleiter',
        title: 'Eine EP-Leiste, die deine Quests kennt',
        text:
          'Die EP-Leiste zeigt erholte EP und schon vorab, was dir deine fertigen Quests bringen. Sechs Looks, Teilstriche und ein ausführlicher Tooltip. Dazu kommen eine Ruf-Leiste und für Jäger eine Begleiter-Leiste.',
        bullets: [
          'Quest-Vorschau: fertige, noch nicht abgegebene Quests direkt in der Leiste',
          'Ruf-Leiste für die Fraktion, die du beobachtest',
          'EP und Ruf als Ringe um die Minimap, rund oder eckig',
          'Begleiter-EP für Jäger: im Panel, frei platziert oder unter dem Porträt des Begleiters',
        ],
        shots: ['xpMinimap', 'xpRings'],
      },
      {
        id: 'together',
        kicker: 'Zusammen questen',
        title: 'Die Quests der ganzen Gruppe in einem Fenster',
        isNew: true,
        text:
          'Mit Freunden unterwegs, die Readycheck auch nutzen? Dann siehst du den Fortschritt aller in einem Fenster und weißt sofort, wem noch welche Quest fehlt.',
        bullets: [
          'Fortschritt aller pro Quest, Questtitel in der Farbe ihrer Schwierigkeit',
          'Fehlende Quests oben, nach Zone sortiert, mit einem Klick geteilt und automatisch angenommen',
          'Ein Ton, wenn alle fertig sind, und ein Hinweis beim Questgeber, wenn jemand schon abgegeben hat',
          'EP der Gruppe: Stufe, EP-Leiste, freie Taschenplätze und Munition aller',
          'Als eigenes Fenster oder an der Stelle der Questziele des Spiels',
          'Die Gruppen-Quests werden im Spiel verfolgt, die oberste wird die fokussierte Quest und zeigt ihren Weg; die Gruppenleitung sortiert sie per Pfeil, für alle',
          'Angenommene Quests werden sofort mit der Gruppe geteilt, wenn das Spiel es zulässt; Quests, die dir geteilt wurden, werden nicht weitergeteilt',
          'Quest-Gegenstände zum Benutzen stehen im Gruppenfenster vor deinen eigenen Quests, gerahmt wie die übrigen Gegenstände des Panels; ein Klick benutzt sie, Anzahl und Abklingzeit werden angezeigt',
          { text: '„Gemeinsam abbrechen“: Bricht der Gruppenleiter im Questlog eine Quest ab, brechen die Mitglieder mit Readycheck sie ebenfalls ab, sofern sie sie haben. Jedes Mitglied wählt unter Zusammen questen › Teilen: „Fragen“ (Standard: ein Fenster empfiehlt es, mit „Quest abbrechen“ und „Behalten“), „Abbrechen“ (sofort, nach einem Kampf) oder „Behalten“. Lässt das Spiel das Addon eine Quest nicht selbst abbrechen, erscheint ebenfalls das Fenster. Der Leiter kann das Senden abschalten („Abbrechen als Leiter bricht für die Gruppe ab“)', beta: true },
        ],
        shots: ['togetherTurnIn', 'together'],
      },
      {
        id: 'compare',
        kicker: 'Quest-Abgleich',
        title: 'Wem in der Gruppe welche Quest fehlt',
        isNew: true,
        text:
          'Ein neues Fenster stellt die Quests der Gruppe nebeneinander: eine Zeile pro Quest, eine Spalte pro Mitspieler mit Readycheck, sortiert nach Zonen. Jede Zelle zeigt den Fortschritt, „Fertig“, „Schon abgegeben“, ein rotes Kreuz, wenn die Quest fehlt, oder ein Fragezeichen, solange keine Antwort da ist.',
        bullets: [
          'Quests, die jemandem fehlen, stehen oben; umschaltbar zwischen „Nur Unterschiede“ und „Alle Quests“',
          'Ein Klick auf eine Zeile teilt die Quest mit allen, denen sie fehlt',
          'Auf der Weltkarte bekommen die Gruppen-Quests eine goldene Markierung in einem von vier Looks: pulsierender Ring, Wellen, Pfeil oder dezent; sind die Details einer Quest offen, leuchtet nur diese',
          'Öffnen über die Titelleiste des Gruppenfensters, das Menü des Panel-Elements oder /fqp compare',
        ],
        shots: ['questCompare', 'questMapRing'],
      },
      {
        id: 'radar',
        kicker: 'Feindradar',
        title: 'Gegner sehen, bevor sie dich sehen',
        text:
          'Gegnerische Spieler in der Nähe erscheinen in einer kompakten Liste mit Stufe und Klassenfarbe, ein Klick visiert sie an. Eigene Warnungen mit eigenem Ton und eigener Taste melden Gegner in Verstohlenheit und Gegner, die dich anvisieren.',
        bullets: [
          'Die nächsten Gegner stehen oben, gemeldete werden blass und bleiben anvisierbar',
          'Leiser in Schlachtfeldern, ruhig in Städten und Gasthäusern',
          'Sichtungen werden mit Gruppe, Schlachtzug und Gilde geteilt, auch mit Spielern, die ein anderes verbreitetes Feindradar nutzen',
        ],
        shots: ['radar'],
      },
      {
        id: 'warnings',
        kicker: 'Warnungen',
        title: 'Nie wieder ohne Buff in den Kampf',
        text:
          'Fehlende Klassenbuffs, auslaufende Buffs, Essen, Fläschchen, Waffenbuffs, Schlafsack und Munition. Jede Art hat ihren eigenen Ton, schweigt in Städten auf Wunsch und erscheint, wo und wie du willst.',
        bullets: [
          'Ein Panel-Element mit Symbol und roter Zahl, darunter klappt die Liste auf, was fehlt; Warnungen wahlweise in der Bildschirmmitte, im Panel oder an beiden Orten',
          'Jäger in der Gruppe knapp an Munition? Alle bekommen einen Hinweis',
          'Erinnerung, bevor der Buff des Schlafsacks ausläuft',
        ],
        shots: ['warningsBuffs', 'warningsConsumables'],
      },
      {
        id: 'procs',
        kicker: 'Proc-Anzeige',
        title: 'Verpasse keinen Proc mehr',
        isNew: true,
        text:
          'Kommt ein Proc, auf den du reagieren solltest, leuchtet die Proc-Grafik des Spiels um deine Figur, auch im Kampf und mit Restzeit. Fähigkeiten, die nach Ausweichen oder Parieren aufleuchten, zeigen ihr kurzes Zeitfenster.',
        bullets: [
          'Freizaubern, Schattentrance, Eisige Finger und mehr, für alle Klassen',
          'Überwältigen, Rache, Riposte, Gegenangriff und Mungobiss nach Ausweichen oder Parieren',
          'Schamanen: Waffe des Mahlstroms baut sich mit jedem Stapel auf, zeigt die Restzeit (oder wahlweise die Stapel) und lässt Blitzschlag und Kettenblitzschlag bei 5 Stapeln leuchten',
          'Ein Ton, sobald ein Proc da ist, auch im Kampf; Waffe des Mahlstroms erklingt erst bei voller Ladung',
          'Eingerichtet als Kacheln, eine pro Proc mit seinem Bild: Ein Klick schaltet ihn an oder aus, der Knopf darunter wählt, wo er erscheint',
          'Größe, Deckkraft, Pulsieren und Countdown einstellbar, die Zahlen auf den Bildern mit eigener Schrift, Farbe und Kontur',
        ],
        shots: ['procAlerts'],
      },
      {
        id: 'rolls',
        kicker: 'Würfeln',
        title: 'Jeder Wurf im Blick, bis der Gewinner feststeht',
        isNew: true,
        text:
          'Ein eigenes Bedarf-/Gier-Fenster für jeden Wurf, gestapelt, und darunter eine Liste: wer Bedarf (Haupt- oder Nebenspezialisierung), Gier oder Passen gewählt hat, die Würfe, wer noch wählt und wer gewinnt.',
        bullets: [
          'Nach deiner Wahl bleibt das Fenster, schrumpft auf eine Zeile oder verschwindet; das Ergebnis bleibt einstellbar 1 bis 60 Sekunden, dann blendet es aus und der Stapel rückt nach',
          'Die Liste öffnet beim Draufzeigen, per Klick oder immer, nach unten, oben, links oder rechts; fünf Zeilen sind sichtbar, das Mausrad scrollt',
          'Auf Wunsch: Verbesserung in % je Spieler mit den Gewichten des Loot-Optimierers (für ihren Talentbaum, Talente und Ausrüstung per Betrachten), Auktionshauspreis, Kennzeichnung „Beim Anlegen gebunden“, Gewinne in diesem Lauf, Würfelzeilen im Chat ausblenden und ein Teilen-Knopf, der das Ergebnis in den Gruppenchat schreibt',
          'Effekte: Eine 100 springt golden mit drehendem Stern heraus, eine 1 wackelt rot mit Totenkopf und versinkt',
          'Aussehen modern im Look des Würfelfensters des Spiels (Rand in der Qualitätsfarbe, dünner gelber Timer, bei deinem eigenen Wurf rollen die Würfel des Spiels, dann erscheint deine Zahl, grün, wenn sie vorn liegt, sonst rot) oder klassisch (Goldrand mit Drache bei Seelengebunden); Größe und Position frei, im Kampf ausblendbar',
          'Wurfverlauf des Dungeons oder Raids, nach Boss gruppiert, mit Suche und Beispiel; Tasten für letzte Würfe, volle Listen, Verlauf und Einstellungen',
          'Testwürfe mit 5 oder 40 Spielern oder 4 Gegenständen zugleich und eine animierte Vorschau neben den Einstellungen',
        ],
        shots: ['rolls', 'rollHistory'],
      },
      {
        id: 'loot',
        kicker: 'Loot-Optimierer',
        title: 'Wissen, was besser ist, bevor du es anlegst',
        text:
          'Bewertet Ausrüstung für deine Klasse und deinen Talentbaum mit den Wertgewichtungen von Pawn Forever, zeigt den Vergleich im Tooltip und weist auf Verbesserungen hin. Es zählt nur, was deine Klasse tragen kann.',
        bullets: [
          'Besseres Teil gelootet? Ein Fenster bietet das Anlegen an und sagt, warum',
          'Taschen voll? Readycheck sagt dir, was sich zu behalten lohnt',
          'Profile, Gewichtungen und Trefferobergrenze anpassbar, teilbar per Export',
          '„Dual-Spec“: bewertet jedes Teil für zwei Specs, automatisch aus deinen primären und sekundären Talenten oder mit einem Profil von Hand; der Tooltip zeigt pro Spec eine Zeile mit Prozentzahl, das Upgrade-Fenster zeigt beide und hebt den Spec hervor, für den das Teil mehr bringt',
          '„Ignorierter Loot“: Gegenstände per Name, Item-ID oder Umschalt-Klick in der Tasche auf eine Liste setzen. Beim automatischen Plündern bleiben sie beim Gegner liegen oder werden auf Wunsch aufgehoben, und ein kleines Fenster zeigt den Gegenstand mit Symbol und Anzahl, mit „Löschen“, „Behalten“ und „Liste öffnen“. „Löschen“ entfernt nur das gerade Geplünderte. Ein Knopf an deinem Rucksack öffnet die Liste',
          'In der Gruppe zeigt der Tooltip eines toten Gegners, wer plündern darf: dein Name in Grün, wenn du es bist, sonst in Rot, wer darf. Die anderen brauchen dafür kein Addon; nur wenn das Spiel niemanden nennt, fragt Readycheck die Mitglieder, die es nutzen',
        ],
        shots: ['lootWeights', 'lootUpgrade'],
      },
    ],
    more: {
      title: 'Und noch viel mehr',
      items: [
        {
          title: 'Quests & Gameplay',
          text: 'Quests automatisch annehmen und abgeben, wertvollste Belohnung markiert, Graues verkauft, Ausrüstung repariert, schnelles Looten. Questmarker an Namensplaketten zeigen deinen Fortschritt.',
          shot: 'questMarkers',
        },
        {
          title: 'Questlog',
          isNew: true,
          text: 'Der Knopf „Für die Gruppe verfolgen“ in den Questdetails: Die Gruppenleitung nimmt die Quest ins Gruppenfenster auf und mit „Nicht mehr verfolgen“ wieder heraus, alle anderen schlagen sie vor. Daneben teilt „Für die Gruppe teilen“ die Quest, und Mitglieder mit Readycheck nehmen sie sofort an.',
          shot: 'questLogTrack',
        },
        {
          title: 'Aktionsleisten & -knöpfe',
          text: 'Neue Zauber und höhere Ränge landen von selbst auf deinen Leisten. Knöpfe färben sich bei zu großer Entfernung oder fehlendem Mana und zeigen die Abklingzeit als Zahl.',
          shot: 'actionButtons',
        },
        {
          title: 'Tooltips',
          text: 'Verkaufswert, Anzahl auf allen Charakteren, die nötige Sammelfertigkeit, was Entzaubern bringt, und für Jäger, welches Wildtier welche Fähigkeit lehrt.',
          shot: 'tooltip',
        },
        {
          title: 'Minimap',
          text: 'Rund oder eckig, mit Rahmen im Look des Panels. Spielelemente drumherum ausblenden und alle Minimap-Buttons in einem Menü sammeln.',
          shot: 'minimap',
        },
        {
          title: 'Optionen & Assistent',
          text: 'Ein Optionsfenster im Stil des Spiels, mit Suche und Tabs. Links steht eine schmale Icon-Leiste mit den Oberpunkten (Start, Allgemein, Oberfläche, Kampf, Beute, Automatik, Gruppe, Hinweise); daneben stehen nur die Seiten des gewählten Oberpunkts, und jeder merkt sich die zuletzt geöffnete Seite. Die Suche oben im Kopf des Fensters durchsucht alles. Neue Einstellungen tragen einen türkisen Diamanten, und nach jedem Update zeigt der Assistent, was dazukam. Seit 2.0.0 öffnen die Optionen mit einer Startseite für deine Klasse und zeigen per Screenshot, was eine Einstellung bewirkt. Eine kurze Einrichtungstour führt durch sechs Themen, mit Vorlagen (Schlicht, Empfohlen, Alles an), und nach einem Update zeigt ein Fenster zuerst das Wichtigste, mit Screenshots.',
          shot: 'options',
        },
        {
          title: 'Verschieben im Bearbeitungsmodus',
          shot: 'editMode',
          isNew: true,
          text: 'Frei platzierte Leisten, Warnungen, Loot-Text, Zauberleisten, Gegner-Warnungen des Radars und die Würfelfenster verschiebst du im Bearbeitungsmodus des Spiels (Esc → Bearbeitungsmodus oder der Knopf in den Einstellungen von Readycheck), neben dessen Rahmen und in seiner Optik. Ein Klick wählt eines aus, ein kleines Fenster setzt die Position zurück oder öffnet die Einstellungen; sind Raster und Einrasten des Spiels an, landen sie auf dem Raster.',
        },
        {
          title: 'Namensplaketten',
          isNew: true,
          shot: 'nameplates',
          text: 'Drei Tabs, jeweils mit Vorschau im Look der Spiel-Plaketten: Questmarker, Combo-Punkte und Bedrohung. Schurken und Druiden in Katzengestalt sehen ihre Combo-Punkte an der Lebensleiste des Ziels, in sieben Optiken aus der Grafik des Spiels: „Combo-Leiste“, „Klassisch“, „Saphir“, „Jade“, „Arkan“, „Goldene Runen“ oder „Prisma“; ein Gegner, der nach einem Zielwechsel noch deine Punkte hält, zeigt sie blasser. Deine Bedrohung auf jedem Gegner steht in Prozent in einem Kästchen im Look des Stufenschilds, „Bis zum Ziehen“ oder „Roh“, mit der Bedrohungsfarbe des Spiels am Rand (als Tank wahlweise umgekehrt); es füllt sich mit der Bedrohung und pulsiert ab einer Schwelle. Unter „Farbe, wenn er auf dir ist“ nimmt die Lebensleiste eines Gegners, der auf dir ist, auf Wunsch eine Farbe an: Violett als Warnung, wenn du nicht der Tank bist, Grün als Tank, damit die anderen auffallen. Beides funktioniert auch im Kampf, wo das Spiel diese Werte vor Addons verbirgt.',
        },
        {
          title: 'Druiden-Mana',
          shot: 'druidMana',
          isNew: true,
          text: 'In Katzen- und Bärengestalt bleibt dein Mana in einer dritten Leiste des Spielerrahmens sichtbar, in der Originalgrafik des Spiels. Die Leiste wird grau (Farbe wählbar), solange das Mana nicht für einen Wechsel reicht, und eine feine Linie markiert die Gestaltwandel-Kosten, vom Spiel gelesen. Funktioniert auch im Kampf; die Zahl lässt sich abschalten, und ein Vorschau-Fenster neben den Optionen zeigt jede Änderung sofort.',
        },
        {
          title: 'Quick-Emotes',
          isNew: true,
          shot: 'quickEmotes',
          text: 'Emotes auf Knopfdruck, in einem Rad im Look des Ping-Rads des Spiels. Taste halten, auf ein Emote zeigen, loslassen: fertig. Kurz tippen lässt das Rad offen für einen Klick; die Mitte, Esc oder ein Rechtsklick brechen ab. 2 bis 8 Emotes, jedes aus 27 wählbar, als Standard Hallo, Danken, Lachen, Sitzen und Tschüss. Auf Wunsch am Mauszeiger, Größe einstellbar; die Taste setzt du auf der Optionsseite oder in den Tastenbelegungen des Spiels unter AddOns. Auch Maustasten gehen: mittlere Maustaste, Maustaste 4 und 5 oder das Mausrad, auch mit Strg, Alt oder Umschalt. Ein Vorschau-Fenster neben den Optionen zeigt das Rad, wie du es eingestellt hast.',
        },
        {
          title: 'Lua-Fehler',
          shot: 'luaErrors',
          isNew: true,
          text: 'Jeder Lua-Fehler wird eingefangen, von Readycheck und von allen anderen Addons, auch wenn das Spiel selbst keinen anzeigt, dazu vom Spiel blockierte Aktionen, sofern kein anderes Addon für Lua-Fehler aktiv ist. Bis zu 40 Fehler bleiben über Logins hinweg erhalten, gleiche werden gezählt. Tritt einer auf, spielt ein Ton (als Standard „Fehlerton“, wählbar, abschaltbar) und am Panel erscheint ein rotes, pulsierendes Zeichen, und ein kleines Feld klappt auf, wie die Liste des Feindradars: Symbol und Name des Addons und die erste Zeile des Fehlers; ein Klick öffnet die aufgezeichneten Fehler, sonst verschwindet es nach etwa vier Sekunden. Die Liste (unter „Allgemein“, Tab „Aufgezeichnete Fehler“) zeigt jeden Fehler mit dem Symbol des verursachenden Addons, wann, wie oft und die erste Zeile, zehn pro Seite. Ein Klick zeigt den ganzen Text samt Versionen und Aufrufliste, farbig hervorgehoben und gut lesbar, in einem kleinen Fenster „Fehlertext“ neben den Optionen, und ein Knopf kopiert den Text zum Teilen, etwa für den Addon-Autor.',
        },
        {
          title: 'Vermögen',
          shot: 'wealth',
          isNew: true,
          text: 'Unter „Allgemein“ das Gold deiner Charaktere auf diesem Realm (beide Fraktionen) und ein Diagramm, wie es gewachsen oder geschrumpft ist: als „Balken“ ein Balken je Abschnitt, darin das Gold jedes Charakters gestapelt in seiner eigenen Farbe (die Klassenfarbe, ein zweiter Charakter derselben Klasse in einem dunkleren Ton), oder als „Linien“ die Summe als goldene Linie mit weicher Fläche darunter und jeder Charakter als dünne Linie in seiner Farbe; nach Stunden, Tagen, Wochen oder Monaten. Die Veränderung steht oben bei „In diesem Zeitraum“. Charaktere lassen sich einzeln abwählen, jeder mit seinem Farbfeld, dazu „Alle“ und „Keine“; beim Draufzeigen auf einen Abschnitt erscheinen das Gold jedes Charakters, die Summe und die Veränderung. Aufgezeichnet ab Version 2.2.0. Ein Linksklick auf „Gold auf diesem Realm“ oder „Gold dieser Sitzung“ im Panel öffnet die Seite.',
        },
        {
          title: 'Angeln',
          shot: 'fishing',
          isNew: true,
          text: 'Eine frei wählbare Taste wirft die Angel aus; platscht der Schwimmer, holt ein zweiter Druck derselben Taste ihn ein, ohne Suchen und Anklicken. Während des Angelns, jeweils abschaltbar: lauterer Ton (Effekte lauter, Lautstärke 20–100 %, Musik und Umgebung aus, Ton auch mit dem Spiel im Hintergrund), Namen und Namensplaketten freundlicher NPCs ausgeblendet, während Gegner ihre behalten, und der Fang sofort geplündert, auch wenn das automatische Plündern des Spiels aus ist. Eine Weile nach dem letzten Auswerfen oder bei Kampfbeginn sind alle Spieleinstellungen wieder wie vorher.',
        },
      ],
    },
  },

  changelog: {
    title: 'Neuerungen',
    lead: 'Readycheck wächst ständig weiter. Das kam zuletzt dazu.',
    upcoming: 'In Arbeit',
    latest: 'Aktuell',
    showOlder: 'Ältere Versionen zeigen',
    showLess: 'Weniger zeigen',
    allNotes: 'Alle Versionshinweise auf GitHub',
  },

  download: {
    title: 'Download',
    lead: 'Readycheck ist kostenlos. Lade es über CurseForge, dann bleibt es von selbst aktuell, oder direkt von GitHub.',
    current: 'Aktuelle Version',
    curseforge: {
      title: 'CurseForge',
      text: 'Empfohlen. Mit der CurseForge-App installiert und aktualisiert sich Readycheck mit einem Klick.',
      cta: 'Zu CurseForge',
      badge: 'Empfohlen',
    },
    github: {
      title: 'GitHub Releases',
      text: 'Die ZIP-Datei jeder Version, mit ihren Versionshinweisen. Gut für die Installation von Hand.',
      cta: 'ZIP herunterladen',
      ctaAll: 'Alle Releases',
      size: '{size} MB',
    },
    install: {
      title: 'Von Hand installieren',
      steps: [
        'ZIP-Datei herunterladen und entpacken.',
        'Den Ordner „ForeverQoLPanel“ in den AddOns-Ordner deines WoW-Forever-Clients kopieren (…\\Interface\\AddOns).',
        'Spiel starten. Der Einrichtungs-Assistent öffnet sich beim ersten Login von selbst.',
      ],
    },
    commands: {
      title: 'Befehle im Spiel',
      items: [
        { cmd: '/fqp', text: 'Optionen öffnen' },
        { cmd: '/fqp setup', text: 'Einrichtungs-Assistent' },
        { cmd: '/fqp compare', text: 'Quest-Abgleich' },
        { cmd: '/fqp help', text: 'alle Befehle' },
      ],
    },
  },

  faq: {
    title: 'Häufige Fragen',
    items: [
      {
        q: 'Was kostet Readycheck?',
        a: 'Nichts. Readycheck ist kostenlos und Open Source (MIT-Lizenz). Der Quellcode liegt öffentlich auf GitHub.',
      },
      {
        q: 'Für welche Version von WoW ist das Addon?',
        a: 'Für WoW: Forever. Auf anderen Versionen des Spiels wird es weder getestet noch unterstützt.',
      },
      {
        q: 'Hieß das Addon früher anders?',
        a: 'Ja, bisher hieß es „Forever QoL Panel“. Seit 2.0.0 heißt es „Readycheck – Quality of Life Tools“, im Chat kurz Readycheck. Ordner, Einstellungen und der Befehl /fqp bleiben gleich, ein Update übernimmt also alles, was du eingestellt hast.',
      },
      {
        q: 'Muss ich alle Funktionen nutzen?',
        a: 'Nein. Jede Funktion lässt sich einzeln abschalten. Der Einrichtungs-Assistent beim ersten Login hilft dir, nur einzuschalten, was du willst.',
      },
      {
        q: 'Brauchen meine Mitspieler das Addon für „Zusammen questen“?',
        a: 'Ja. Fortschritt, EP der Gruppe und Munitionswarnungen teilen nur Mitglieder, die Readycheck mit eingeschaltetem „Zusammen questen“ nutzen. Alle anderen merken davon nichts.',
      },
      {
        q: 'Verträgt sich Readycheck mit anderen Addons?',
        a: 'In aller Regel ja. Das Feindradar teilt Sichtungen auf Wunsch auch im Format anderer verbreiteter Feindradare, und das Element für Flüsternachrichten arbeitet mit einem verbreiteten Messenger-Addon zusammen. Wenn etwas hakt, melde es auf GitHub.',
      },
      {
        q: 'In welchen Sprachen gibt es das Addon?',
        a: 'Englisch, Deutsch, Französisch, Spanisch, Russisch und Chinesisch. Es folgt deinem Spielclient, und du kannst die Sprache in den Optionen ändern.',
      },
      {
        q: 'Ich habe einen Fehler gefunden oder eine Idee. Wohin damit?',
        a: 'Am besten als Issue auf GitHub. Kommentare auf CurseForge lesen wir auch.',
      },
    ],
  },


  footer: {
    tagline: 'Quality of Life für WoW: Forever.',
    disclaimer:
      'World of Warcraft, Warcraft und Blizzard Entertainment sind Marken oder eingetragene Marken von Blizzard Entertainment, Inc. Readycheck ist ein Fan-Projekt und steht in keiner Verbindung zu Blizzard Entertainment.',
    credits: 'Danksagungen',
    creditsText:
      'Wildtierfähigkeiten: Petopia (Warcraft Hunters Union) · Wertgewichtungen: Pawn Forever von turlockmike (MIT) · Sounds: freesound.org (CC0) · Schrift: Ysabeau Office von Christian Thalmann (OFL)',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    top: 'Nach oben',
    links: 'Links',
  },

  shots: {
    placeholder: 'Platzhalter, Screenshot folgt',
    zoom: 'Bild vergrößern',
    close: 'Schließen',
    alt: {
      panelOptions: 'Optionsfenster, Seite „Panel“: Position, Stil, Randfarbe, Trenner, Höhe und Schriftgröße des Panels',
      panelElements: 'Optionsfenster, Seite „Elemente“: die Elemente für Charakter und Fortschritt, etwa Haltbarkeit, Warnungen und Zusammen questen, jedes mit Häkchen',
      xpMinimap: 'Optionen der EP- & Ruf-Leiste: wo die EP-Leiste sitzt, ihre Breite, Striche und der Statustext',
      xpRings: 'EP-Ring und Ruf-Ring um die runde Minimap',
      together: 'Fenster „Zusammen questen“: EP der Gruppe von zwei Spielern und ihr Fortschritt in jeder Quest',
      togetherTurnIn: 'Abgabe-Hinweis beim Questgeber: wer die Quest schon abgegeben hat und wer nicht, die Quest im Fenster markiert',
      radar: 'Feindradar: die Warnungen „visiert dich an!“ und „Gegner in Verstohlenheit“ über der Liste der Gegner in der Nähe mit ihrer Stufe',
      warningsBuffs: 'Optionen der Warnungen, Tab „Buffs“: fehlende Klassenbuffs und Buffs, die bald ablaufen',
      warningsConsumables: 'Optionen der Warnungen, Tab „Verbrauchsgüter“: Essen, Fläschchen, Waffenbuffs und Munition',
      lootWeights: 'Optionen des Loot-Optimierers: die Gewichtung jedes Werts für die gewählte Klasse',
      lootOptimizer: 'Optionen des Loot-Optimierers: Vergleich im Tooltip, Fenster bei besserem Loot, Hilfe bei voller Tasche',
      questMarkers: 'Optionen der Questmarker: ein Symbol mit deinem Fortschritt an den Namensplaketten von Kreaturen, die du noch brauchst',
      actionButtons: 'Optionen der Aktionsknöpfe: Farben für außer Reichweite, zu wenig Mana und nicht nutzbar, dazu Abklingzeit-Ziffern',
      tooltip: 'Optionen des Tooltips: Verkaufswert, Anzahl pro Charakter, Sammel-Skill und Entzaubern',
      minimap: 'Optionen der Minimap: Form, die Spielelemente an der Karte und die gesammelten Addon-Buttons',
      options: 'Optionsfenster von Readycheck, Startseite für deine Klasse: Proc-Anzeige mit Kacheln und Schnelleinstellungen, links die Icon-Leiste',
      moveMode: 'Verschieben-Modus: Raster und die Rahmen, die du ziehen kannst',
      questCompare: 'Fenster „Quest-Abgleich“: eine Zeile pro Quest, eine Spalte pro Mitspieler, mit Fortschritt und „Fertig“',
      questMapRing: 'Weltkarte mit pulsierenden goldenen Ringen um die Quests der Gruppe',
      questLogTrack: 'Questdetails im Questlog mit den Gruppen-Knöpfen „Verfolgen“ und „Teilen“ neben „Zurück“',
      procAlerts: 'Proc-Anzeige: Die Proc-Grafik des Spiels leuchtet neben und über der Figur, jeweils mit der Restzeit',
      nameplates: 'Namensplakette eines Wildebers mit drei von fünf Combo-Punkten, Stufenschild, Questmarker 3/8 und Bedrohungs-Kästchen bei 87 %',
      quickEmotes: 'Das Quick-Emotes-Rad im Spiel: Hallo, Danken, Lachen, Sitzen und Tschüss, „Lachen“ hervorgehoben',
      lootUpgrade: 'Das Fenster „Bessere Ausrüstung“ mit Dual-Spec: Verstärkung +38 %, Wiederherstellung +36 %, darunter der Wertevergleich',
      rolls: 'Ein Würfelfenster für „Umhang der Probe“ im modernen Aussehen, darunter die aufgeklappte Liste: wer Bedarf oder Gier gewählt hat und wer noch wählt, daneben die Taste „Wurfverlauf“',
      wealth: 'Optionsseite „Vermögen“ mit dem Diagramm als Balken: das Gold jedes Charakters gestapelt in seiner Farbe, darunter die Charaktere auf diesem Realm mit Farbfeld',
      luaErrors: 'Lua-Fehler, Tab „Aufgezeichnete Fehler“: ein Eintrag mit dem Symbol des Addons, daneben das Fenster „Fehlertext“ mit dem ganzen Text in Farbe',
      druidMana: 'Spielerrahmen in Bärengestalt mit einer dritten Leiste für das Mana, 907 von 907, und einer feinen Linie bei den Gestaltwandel-Kosten',
      editMode: 'Bearbeitungsmodus des Spiels mit Raster: die Warnungen von Readycheck ausgewählt, daneben das kleine Fenster mit „Position zurücksetzen“ und „Einstellungen“, darunter der Loot-Text',
      fishing: 'Optionsseite „Angeln“: die Taste zum Auswerfen und Einholen und die Schalter für die Zeit beim Angeln',
      rollHistory: 'Das Fenster „Wurfverlauf“: die Gegenstände eines Laufs nach Boss gruppiert, jeweils mit Gewinner und Uhrzeit, mit Suchfeld',
    },
  },
}
