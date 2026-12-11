// Deutsche Texte der Seite. en.ts muss dieselbe Form haben (TypeScript prüft das beim Build).
// Platzhalter in geschweiften Klammern, z. B. {version}, werden beim Anzeigen ersetzt.

export const de = {
  meta: {
    title: 'Readycheck – Quality of Life für WoW: Forever',
    description:
      'Readycheck ist das All-in-one-Addon für WoW: Forever: Info-Leiste mit EP-Leiste, Zusammen questen, Gegner-Radar, Warnungen, Loot-Optimierer und mehr – im Look des Spiels. Kostenlos, in 6 Sprachen.',
  },

  nav: {
    skip: 'Zum Inhalt springen',
    label: 'Hauptnavigation',
    home: 'Readycheck – zum Seitenanfang',
    features: 'Funktionen',
    changelog: 'Neuerungen',
    download: 'Download',
    faq: 'FAQ',
    discord: 'Discord',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    language: 'Sprache',
  },

  hero: {
    eyebrow: 'Addon für WoW: Forever',
    titleA: 'Alles im Blick.',
    titleB: 'Bereit für jeden Pull.',
    lead:
      'Eine schlanke Leiste mit allem, was du sehen willst, eine EP-Leiste, die deine fertigen Quests kennt, und Dutzende Helfer fürs Questen, Looten und Gruppenspiel – so gebaut, als gehörte es zum Spiel.',
    ctaDownload: 'Auf CurseForge laden',
    ctaGithub: 'GitHub Releases',
    ctaDiscord: 'Discord beitreten',
    version: 'Version {version}',
    released: 'veröffentlicht am {date}',
    free: 'Kostenlos & Open Source',
    languages: '6 Sprachen',
    formerly: 'früher „{name}“',
  },

  // Beschriftungen der nachgebauten Info-Leiste im Hero (nur Deko, kein Screenshot)
  mock: {
    label: 'Beispiel der Info-Leiste von Readycheck',
    gold: 'Gold',
    bags: 'Taschen',
    durability: 'Haltbarkeit',
    zone: 'Goldhain',
    radar: '2 Gegner',
    warnings: 'Alles bereit',
    xp: 'EP',
    rested: 'erholt',
    quests: '3 fertige Quests',
    level: 'Stufe 24',
  },

  highlights: [
    { value: '20+', label: 'Elemente für die Info-Leiste' },
    { value: '6', label: 'Sprachen: DE, EN, FR, ES, RU, ZH' },
    { value: '1', label: 'Addon statt einer Handvoll' },
    { value: '100 %', label: 'einzeln abschaltbar' },
  ],

  intro: {
    title: 'Ein Addon. Alles, was du unterwegs brauchst.',
    text:
      'Readycheck bündelt die Komfortfunktionen, die du sonst aus vielen Addons zusammensuchst, in einem Paket – gebaut für WoW: Forever und gestaltet, als wäre es Teil des Spiels. Jede Funktion lässt sich einzeln abschalten, und ein kurzer Einrichtungsassistent führt dich beim ersten Start durch das Wichtigste.',
  },

  features: {
    title: 'Funktionen',
    lead: 'Von der Info-Leiste bis zum Gegner-Radar: Das steckt in Readycheck.',
    newBadge: 'Neu',
    items: [
      {
        id: 'panel',
        kicker: 'Info-Leiste',
        title: 'Alles Wichtige in einer Leiste',
        text:
          'Eine dünne Leiste am oberen oder unteren Bildschirmrand im Look des Spiels – mit Stil, Randfarbe und Trennern nach Wahl. Du wählst die Elemente, ziehst sie in deine Reihenfolge und erreichst alles per Rechtsklick.',
        bullets: [
          'Gold und Gold dieser Sitzung – mit allen Charakteren im Tooltip',
          'Taschen- und Materialplätze, Munition, Seelensplitter, Haltbarkeit',
          'Zone und Koordinaten, EP pro Stunde, Uhr und Serverzeit',
          'Ruhestein, Aufspüren, Briefkasten, WIM, Latenz und FPS, Stoppuhr',
          'Addon-Menü, das alle Minimap-Buttons einsammelt',
        ],
        shots: ['panel', 'panelMenu'],
      },
      {
        id: 'xp',
        kicker: 'EP, Ruf und Begleiter',
        title: 'Eine EP-Leiste, die deine Quests kennt',
        text:
          'Die EP-Leiste zeigt erholte EP und schon vorab, wie viel dir deine fertigen Quests bringen – in sechs Looks, mit Teilstrichen und ausführlichem Tooltip. Dazu Ruf-Leiste und für Jäger eine Begleiter-EP-Leiste.',
        bullets: [
          'Questvorschau: fertige, noch nicht abgegebene Quests direkt in der Leiste',
          'Ruf-Leiste für die beobachtete Fraktion',
          'EP und Ruf auf Wunsch als Ringe um die Minimap – rund oder eckig',
          'Begleiter-EP für Jäger: am Panel, frei oder unter dem Begleiter-Porträt',
        ],
        shots: ['xpBar', 'minimapRings'],
      },
      {
        id: 'together',
        kicker: 'Zusammen questen',
        title: 'Die Quests der ganzen Gruppe in einem Fenster',
        isNew: true,
        text:
          'Mit Freunden unterwegs, die Readycheck auch nutzen? Dann siehst du den Fortschritt aller in einem Fenster – und weißt sofort, wem noch welche Quest fehlt.',
        bullets: [
          'Fortschritt aller pro Quest, Questtitel in der Farbe ihrer Schwierigkeit',
          'Fehlende Quests oben, nach Zone sortiert – mit einem Klick geteilt und automatisch angenommen',
          'Ein Ton, wenn alle fertig sind, und ein Hinweis, wenn jemand schon abgegeben hat',
          'Gruppen-EP: Stufe, EP-Leiste, freie Taschenplätze und Munition aller',
          'Als eigenes Fenster oder an der Stelle der Questziele des Spiels',
        ],
        shots: ['together', 'togetherTracker'],
      },
      {
        id: 'radar',
        kicker: 'Gegner-Radar',
        title: 'Gegner sehen, bevor sie dich sehen',
        isNew: true,
        text:
          'Gegnerische Spieler in der Nähe erscheinen in einer kompakten Liste – mit Stufe, Klassenfarbe und einem Klick zum Anvisieren. Eigene Warnungen mit eigenen Tönen und Tastenbelegungen melden Gegner in Verstohlenheit und Gegner, die dich anvisieren.',
        bullets: [
          'Nächste Gegner stehen oben, gemeldete Gegner blass und trotzdem anvisierbar',
          'Leiser in Schlachtfeldern, ruhig in Städten und Gasthäusern',
          'Sichtungen werden mit Gruppe und Gilde geteilt (kompatibel mit Spy)',
        ],
        shots: ['radarList', 'radarStealth'],
      },
      {
        id: 'warnings',
        kicker: 'Warnungen',
        title: 'Nie wieder ohne Buff in den Kampf',
        text:
          'Fehlende Klassenbuffs, auslaufende Buffs, Essen, Fläschchen, Waffenbuffs, Schlafsack und Munition – jede Art mit eigenem Ton, in Städten auf Wunsch still, in deinem Look und an deinem Platz.',
        bullets: [
          'Neu in 1.8.9: Warnungen als Element im Panel, mit aufklappender Liste',
          'Jäger in der Gruppe knapp an Munition? Alle bekommen einen Hinweis',
          'Erinnerung, bevor der Buff des Schlafsacks ausläuft',
        ],
        shots: ['warnings', 'warningsPanel'],
      },
      {
        id: 'loot',
        kicker: 'Loot-Optimierer',
        title: 'Weiß, was besser ist – bevor du es anlegst',
        text:
          'Bewertet Gegenstände für deine Klasse und Spezialisierung mit den Wertgewichtungen von Pawn Forever, zeigt den Vergleich im Tooltip und schlägt Verbesserungen vor – nur, was deine Klasse tragen kann.',
        bullets: [
          'Besseres Teil gelootet? Ein Fenster bietet das Anlegen an und zeigt, warum',
          'Taschen voll? Readycheck sagt dir, was sich zu behalten lohnt',
          'Profile, Gewichtungen und Trefferobergrenze anpassbar, teilbar per Export',
        ],
        shots: ['lootCompare', 'lootUpgrade'],
      },
    ],
    more: {
      title: 'Und noch viel mehr',
      items: [
        {
          title: 'Questen & Gameplay',
          text: 'Quests automatisch annehmen und abgeben, wertvollste Belohnung markiert, Graues verkaufen, reparieren, schnelles Looten.',
          shot: 'questMarkers',
        },
        {
          title: 'Aktionsleisten',
          text: 'Neue Zauber und höhere Ränge landen automatisch auf den Leisten. Zustandsfarben und Abklingzahlen auf den Buttons.',
          shot: 'actionBars',
        },
        {
          title: 'Tooltips',
          text: 'Verkaufswert, Anzahl auf allen Charakteren, nötige Sammelfertigkeit, was Entzaubern bringt – und für Jäger, welches Tier welche Fähigkeit lehrt.',
          shot: 'tooltip',
        },
        {
          title: 'Minimap',
          text: 'Rund oder eckig, mit Rahmen im Panel-Look. Spielelemente ausblenden und alle Minimap-Buttons in einem Menü sammeln.',
          shot: 'minimap',
        },
        {
          title: 'Optionen & Assistent',
          text: 'Ein Optionsfenster im Stil des Spiels mit Suche und Tabs. Neues ist mit einem türkisen Diamanten markiert, der Assistent zeigt nach jedem Update, was dazukam.',
          shot: 'options',
        },
        {
          title: 'Verschieben-Modus',
          text: 'Alles, was du auf dem Bildschirm platzierst, verschiebst du in einem Modus – mit einstellbarem Raster zum Einrasten.',
          shot: 'moveMode',
        },
      ],
    },
  },

  changelog: {
    title: 'Neuerungen',
    lead: 'Readycheck wird ständig weiterentwickelt. Das kam zuletzt dazu.',
    upcoming: 'In Arbeit',
    latest: 'Aktuell',
    showOlder: 'Ältere Versionen zeigen',
    showLess: 'Weniger zeigen',
    allNotes: 'Alle Versionshinweise auf GitHub',
  },

  download: {
    title: 'Download',
    lead: 'Readycheck ist kostenlos. Lade es über CurseForge – dann bleibt es automatisch aktuell – oder direkt von GitHub.',
    current: 'Aktuelle Version',
    curseforge: {
      title: 'CurseForge',
      text: 'Empfohlen: Mit der CurseForge-App installiert und aktualisiert sich Readycheck mit einem Klick.',
      cta: 'Zu CurseForge',
      badge: 'Empfohlen',
    },
    github: {
      title: 'GitHub Releases',
      text: 'Die ZIP-Datei jeder Version, mit Versionshinweisen. Ideal für manuelle Installation.',
      cta: 'ZIP herunterladen',
      ctaAll: 'Alle Releases',
      size: '{size} MB',
    },
    install: {
      title: 'Manuell installieren',
      steps: [
        'ZIP-Datei herunterladen und entpacken.',
        'Den Ordner „ForeverQoLPanel“ in den AddOns-Ordner deines WoW-Forever-Clients kopieren (…\\Interface\\AddOns).',
        'Spiel starten – der Einrichtungsassistent öffnet sich beim ersten Login von selbst.',
      ],
    },
    commands: {
      title: 'Befehle im Spiel',
      items: [
        { cmd: '/fqp', text: 'Optionen öffnen' },
        { cmd: '/fqp setup', text: 'Einrichtungsassistent' },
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
        a: 'Für WoW: Forever. Auf anderen Versionen des Spiels wird es nicht getestet und nicht unterstützt.',
      },
      {
        q: 'Hieß das Addon früher anders?',
        a: 'Ja, bisher hieß es „Forever QoL Panel“. Ordner und Einstellungen bleiben gleich – ein Update übernimmt alles, was du eingestellt hast.',
      },
      {
        q: 'Muss ich alle Funktionen nutzen?',
        a: 'Nein. Jede Funktion lässt sich einzeln abschalten. Der Einrichtungsassistent beim ersten Start hilft dir, nur das einzuschalten, was du willst.',
      },
      {
        q: 'Brauchen meine Mitspieler das Addon für „Zusammen questen“?',
        a: 'Ja. Fortschritt, Gruppen-EP und Munitionswarnungen sehen nur Mitglieder, die Readycheck nutzen und „Zusammen questen“ eingeschaltet haben. Alle anderen stören dabei nicht.',
      },
      {
        q: 'Verträgt sich Readycheck mit anderen Addons?',
        a: 'In aller Regel ja. Das Gegner-Radar teilt Sichtungen kompatibel mit Spy, das WIM-Element arbeitet mit WIM 3 zusammen. Wenn etwas hakt, melde es gern auf GitHub oder im Discord.',
      },
      {
        q: 'In welchen Sprachen gibt es das Addon?',
        a: 'Englisch, Deutsch, Französisch, Spanisch, Russisch und Chinesisch. Die Sprache folgt deinem Spielclient und lässt sich in den Optionen ändern.',
      },
      {
        q: 'Ich habe einen Fehler gefunden oder eine Idee. Wohin damit?',
        a: 'Am liebsten als Issue auf GitHub oder direkt im Discord. Kommentare auf CurseForge lesen wir auch.',
      },
    ],
  },

  discord: {
    title: 'Komm in den Discord',
    text: 'Fragen stellen, Ideen einbringen, neue Versionen als Erste testen und mit anderen Spielern questen.',
    cta: 'Discord beitreten',
    soon: 'Discord-Server folgt in Kürze',
  },

  footer: {
    tagline: 'Quality of Life für WoW: Forever.',
    disclaimer:
      'World of Warcraft, Warcraft und Blizzard Entertainment sind Marken oder eingetragene Marken von Blizzard Entertainment, Inc. Readycheck ist ein Fan-Projekt und steht in keiner Verbindung zu Blizzard Entertainment.',
    credits: 'Danksagungen',
    creditsText: 'Wildtierfähigkeiten: Petopia (Warcraft Hunters Union) · Wertgewichtungen: Pawn Forever von turlockmike (MIT) · Sounds: freesound.org (CC0)',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    top: 'Nach oben',
    links: 'Links',
  },

  shots: {
    placeholder: 'Platzhalter – Screenshot folgt',
    interim: 'Vorschau aus dem Addon',
    zoom: 'Bild vergrößern',
    close: 'Schließen',
    alt: {
      panel: 'Die Info-Leiste von Readycheck am oberen Bildschirmrand mit EP-Leiste und Elementen wie Gold, Taschen und Zone',
      panelMenu: 'Rechtsklick-Menü der Info-Leiste mit der Auswahl der Elemente',
      xpBar: 'EP-Leiste mit erholten EP, Vorschau fertiger Quests und Tooltip',
      minimapRings: 'EP- und Ruf-Ring um die Minimap',
      together: 'Fenster „Zusammen questen“ mit Gruppen-EP und dem Questfortschritt zweier Spieler',
      togetherTracker: '„Zusammen questen“ an der Stelle der Questziele des Spiels, mit Gruppen-EP und Quests',
      togetherTurnIn: 'Abgabe-Hinweis: Eine Quest pulsiert rot, eine Notiz nennt, wer schon abgegeben hat',
      groupXp: 'Gruppen-EP mit Stufe, EP-Leiste, Taschenplätzen und Munition aller Mitglieder',
      radarList: 'Liste des Gegner-Radars mit mehreren gegnerischen Spielern',
      radarStealth: 'Rote Warnung „Gegner in Verstohlenheit“ in der Bildschirmmitte',
      warnings: 'Warnungen für fehlende Buffs, Essen und Fläschchen in der Bildschirmmitte',
      warningsPanel: 'Element „Warnungen“ im Panel mit aufgeklappter Liste',
      lootCompare: 'Gegenstands-Tooltip mit dem Vergleich des Loot-Optimierers',
      lootUpgrade: 'Fenster des Loot-Optimierers, das ein besseres Teil zum Anlegen anbietet',
      questMarkers: 'Questmarkierungen mit Fortschritt auf Namensplaketten',
      actionBars: 'Aktionsleisten mit Zustandsfarben und Abklingzahlen',
      tooltip: 'Tooltip mit Verkaufswert, Anzahl auf allen Charakteren und Entzauberungs-Info',
      minimap: 'Quadratische Minimap mit Rahmen und Addon-Menü',
      options: 'Optionsfenster von Readycheck mit Tabs und Suche',
      wizard: 'Einrichtungsassistent mit einer Seite „Neuerungen“',
      moveMode: 'Verschieben-Modus mit Raster',
    },
  },
}

export type Dict = typeof de
