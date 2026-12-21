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
    navMore: 'Mehr',
    navLabel: 'Springe zu',
    items: [
      {
        id: 'panel',
        kicker: 'Info-Panel',
        title: 'Alles Wichtige in einem Panel',
        text: 'Ein schmales Panel oben oder unten am Bildschirm, im Look des Spiels. Welche Elemente, in welcher Reihenfolge und welcher Stil: du entscheidest.',
        bullets: [
          'Gold mit Sitzungsbilanz und allen Charakteren im Tooltip',
          'Taschenplätze, Munition, Haltbarkeit und EP pro Stunde',
          'Zone, Uhrzeit, Post, Latenz und mehr',
          'Ein Menü für alle Minimap-Buttons',
        ],
        shots: ['panelOptions', 'panelElements'],
      },
      {
        id: 'xp',
        kicker: 'EP, Ruf und Begleiter',
        title: 'Eine EP-Leiste, die deine Quests kennt',
        text: 'Die EP-Leiste zeigt schon vorab, was dir deine fertigen Quests bringen. Dazu eine Ruf- und eine Begleiter-Leiste.',
        bullets: [
          'Fertige Quests direkt in der Leiste',
          'Sechs Looks, Teilstriche und ausführlicher Tooltip',
          'EP und Ruf auch als Ringe um die Minimap',
          'Begleiter-EP für Jäger',
        ],
        shots: ['xpMinimap', 'xpRings'],
      },
      {
        id: 'together',
        kicker: 'Zusammen questen',
        title: 'Die Quests der ganzen Gruppe in einem Fenster',
        isNew: true,
        text: 'Questet ihr zusammen mit Readycheck, siehst du den Fortschritt aller in einem Fenster.',
        bullets: [
          'Fehlende Quests oben, mit einem Klick geteilt',
          'Ein Ton, wenn alle fertig sind',
          'Stufe, EP und Taschenplätze der Gruppe',
          'Quest-Gegenstände direkt im Fenster benutzen',
          { text: '„Gemeinsam abbrechen“: Bricht der Leiter eine Quest ab, zieht die Gruppe mit', beta: true },
        ],
        shots: ['togetherTurnIn', 'together'],
      },
      {
        id: 'compare',
        kicker: 'Quest-Abgleich',
        title: 'Wem in der Gruppe welche Quest fehlt',
        isNew: true,
        text: 'Alle Quests der Gruppe nebeneinander: eine Zeile pro Quest, eine Spalte pro Mitspieler.',
        bullets: [
          'Quests, die jemandem fehlen, stehen oben',
          'Ein Klick teilt die Quest mit allen, denen sie fehlt',
          'Goldene Markierung der Gruppen-Quests auf der Weltkarte',
        ],
        shots: ['questCompare', 'questMapRing'],
      },
      {
        id: 'radar',
        kicker: 'Feindradar',
        title: 'Gegner sehen, bevor sie dich sehen',
        text: 'Gegnerische Spieler in der Nähe in einer kompakten Liste, mit Stufe und Klassenfarbe. Ein Klick visiert an.',
        bullets: [
          'Warnung bei Gegnern in Verstohlenheit',
          'Warnung, wenn dich jemand anvisiert',
          'Sichtungen mit Gruppe und Gilde geteilt',
        ],
        shots: ['radar'],
      },
      {
        id: 'warnings',
        kicker: 'Warnungen',
        title: 'Nie wieder ohne Buff in den Kampf',
        text: 'Fehlende Buffs, Essen, Fläschchen, Waffenbuffs und Munition, bevor der Kampf beginnt.',
        bullets: [
          'Eigener Ton je Warnung, still in Städten',
          'In der Bildschirmmitte, im Panel oder beides',
          'Hinweis, wenn dem Jäger die Munition ausgeht',
        ],
        shots: ['warningsBuffs', 'warningsConsumables'],
      },
      {
        id: 'procs',
        kicker: 'Proc-Anzeige',
        title: 'Verpasse keinen Proc mehr',
        isNew: true,
        text: 'Kommt ein wichtiger Proc, leuchtet die Grafik des Spiels um deine Figur, mit Restzeit.',
        bullets: [
          'Für alle Klassen, auch im Kampf',
          'Fähigkeiten nach Ausweichen oder Parieren',
          'Waffe des Mahlstroms mit ihren Stapeln',
          'Ton, Größe und Position einstellbar',
        ],
        shots: ['procAlerts'],
      },
      {
        id: 'rolls',
        kicker: 'Würfeln',
        title: 'Jeder Wurf im Blick, bis der Gewinner feststeht',
        isNew: true,
        text: 'Ein Fenster pro Wurf und darunter die Liste: wer Bedarf, Gier oder Passen gewählt hat und wer gewinnt.',
        bullets: [
          'Verbesserung in % für jeden Spieler',
          'Wurfverlauf des Laufs, nach Boss sortiert',
          'Modern im Look des Spiels oder klassisch',
          'Effekte für die 100 und die 1',
        ],
        shots: ['rolls', 'rollHistory'],
      },
      {
        id: 'loot',
        kicker: 'Loot-Optimierer',
        title: 'Wissen, was besser ist, bevor du es anlegst',
        text: 'Bewertet Ausrüstung für deine Klasse und deinen Talentbaum und zeigt den Vergleich im Tooltip. Die Standardgewichte stammen von Pawn Forever.',
        bullets: [
          'Besseres Teil gelootet? Ein Klick legt es an',
          'Dual-Spec: eine Wertung für jeden Spec',
          'Ignorierter Loot bleibt beim Gegner liegen',
          'Der Tooltip zeigt, wer plündern darf',
        ],
        shots: ['lootWeights', 'lootUpgrade'],
      },
    ],
    more: {
      title: 'Und noch viel mehr',
      items: [
        {
          title: 'Quests & Gameplay',
          text: 'Quests automatisch annehmen und abgeben, Graues verkaufen, reparieren. Questmarker zeigen deinen Fortschritt an Namensplaketten.',
          shot: 'questMarkers',
        },
        {
          title: 'Questlog',
          isNew: true,
          text: 'Quests mit einem Klick für die Gruppe verfolgen und teilen.',
          shot: 'questLogTrack',
        },
        {
          title: 'Aktionsleisten & -knöpfe',
          text: 'Neue Zauber landen von selbst auf der Leiste. Knöpfe färben sich bei Reichweite und Mana und zeigen die Abklingzeit als Zahl.',
          shot: 'actionButtons',
        },
        {
          title: 'Tooltips',
          text: 'Verkaufswert, Anzahl auf allen Charakteren, Sammel-Skill und was Entzaubern bringt.',
          shot: 'tooltip',
        },
        {
          title: 'Minimap',
          text: 'Rund oder eckig, mit Rahmen im Panel-Look. Alle Minimap-Buttons in einem Menü.',
          shot: 'minimap',
        },
        {
          title: 'Optionen & Assistent',
          text: 'Optionen im Stil des Spiels, mit Suche und Startseite für deine Klasse. Nach jedem Update siehst du, was neu ist.',
          shot: 'options',
        },
        {
          title: 'Verschieben im Bearbeitungsmodus',
          shot: 'editMode',
          isNew: true,
          text: 'Alle Rahmen von Readycheck verschiebst du im Bearbeitungsmodus des Spiels, auf Wunsch am Raster. Ein kleines Fenster zeigt, was sich gerade verschieben lässt.',
        },
        {
          title: 'Namensplaketten',
          isNew: true,
          shot: 'nameplates',
          text: 'Questmarker, Combo-Punkte in sieben Looks und deine Bedrohung in Prozent, auch im Kampf.',
        },
        {
          title: 'Druiden-Mana',
          shot: 'druidMana',
          isNew: true,
          text: 'In Katzen- und Bärengestalt bleibt dein Mana sichtbar, mit einer Linie bei den Kosten fürs Wandeln.',
        },
        {
          title: 'Quick-Emotes',
          isNew: true,
          shot: 'quickEmotes',
          text: 'Taste halten, Emote wählen, loslassen. Bis zu acht Emotes in einem Rad.',
        },
        {
          title: 'Lua-Fehler',
          shot: 'luaErrors',
          isNew: true,
          text: 'Fängt Lua-Fehler aller Addons ein, meldet sie mit Ton und zeigt den ganzen Text zum Kopieren.',
        },
        {
          title: 'Vermögen',
          shot: 'wealth',
          isNew: true,
          text: 'Das Gold deiner Charaktere auf diesem Realm als Diagramm, nach Tagen, Wochen oder Monaten.',
        },
        {
          title: 'Angeln',
          shot: 'fishing',
          isNew: true,
          text: 'Eine Taste wirft aus und holt ein. Dazu lauterer Ton und sofortiges Plündern.',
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
