// "What's new" on the page: highlights per version, newest first, in German and English.
// The full release notes stay on GitHub; keep these short (3–5 points per version).
// `upcoming: true` marks a version in progress; it shows only while site.showUpcoming is on.

export type ChangelogEntry = {
  version: string
  date: string // YYYY-MM-DD
  upcoming?: boolean
  title: { de: string; en: string }
  items: { de: string[]; en: string[] }
}

export const changelog: ChangelogEntry[] = [
  {
    version: '1.8.9',
    date: '2026-12-12',
    upcoming: true,
    title: { de: 'Warnungen im Panel', en: 'Warnings in the panel' },
    items: {
      de: [
        'Neues Element „Warnungen“: zeigt, wie viele Warnungen anstehen – oder „Alles bereit“',
        'Darunter klappt eine Liste mit jeder Warnung und ihrem Symbol auf: Essen, Fläschchen, Buffs, Munition und mehr',
        'Wählbar: Warnungen in der Bildschirmmitte, im Panel oder an beiden Stellen',
      ],
      en: [
        'New “Warnings” element: shows how many warnings there are – or “All set”',
        'A list opens below it with each warning and its icon: food, flask, buffs, ammunition and more',
        'Your choice: warnings in the middle of the screen, in the panel or in both places',
      ],
    },
  },
  {
    version: '1.8.8',
    date: '2026-12-05',
    title: { de: 'Kartenfix', en: 'Map fix' },
    items: {
      de: [
        'Die Weltkarte bleibt nach dem Öffnen aus dem Panel oder aus „Zusammen questen“ voll bedienbar',
        'Ein Klick auf einen Questtitel öffnet das Questlog mit dieser Quest',
      ],
      en: [
        'The world map stays fully usable after opening it from the panel or from “Questing together”',
        'A click on a quest title opens the quest log with that quest selected',
      ],
    },
  },
  {
    version: '1.8.7',
    date: '2026-12-05',
    title: { de: 'Questvorschläge, Schlafsack- und Munitionswarnung', en: 'Quest suggestions, sleeping bag and ammo warnings' },
    items: {
      de: [
        '„Zusammen questen“ wahlweise an der Stelle der Questziele des Spiels – in dessen Look',
        'Alle in der Gruppe können Quests vorschlagen, die Gruppenleitung nimmt sie an oder lehnt ab',
        'Warnung, wenn der Buff des Schlafsacks fehlt oder bald ausläuft',
        'Jäger in der Gruppe knapp an Munition? Alle hören einen Ton und sehen einen Hinweis',
      ],
      en: [
        '“Questing together” can now sit in place of the game’s quest objectives – in their look',
        'Everyone in the group can suggest quests; the leader accepts or declines them',
        'A warning when the sleeping bag’s buff is missing or about to run out',
        'A hunter in your group low on ammo? Everyone hears a sound and sees a note',
      ],
    },
  },
  {
    version: '1.8.6',
    date: '2026-12-03',
    title: { de: 'Fertige Quests klappen weg', en: 'Finished quests fold away' },
    items: {
      de: [
        'Eine Quest, die alle erledigt haben, leuchtet golden und klappt kurz darauf aus dem Fenster',
        'Ein Klick auf den Questtitel öffnet die Details der Quest',
      ],
      en: [
        'A quest everyone has done glows golden and folds out of the window a few seconds later',
        'A click on the quest title opens the quest’s details',
      ],
    },
  },
  {
    version: '1.8.5',
    date: '2026-11-29',
    title: { de: 'Zusammen questen: verlässlicher Fortschritt', en: 'Questing together: reliable progress' },
    items: {
      de: [
        'Der Fortschritt aller wird jede Minute abgeglichen – verlorene Nachrichten holt das Addon nach',
        'Mitglieder, die offline sind oder nicht antworten, werden ausgegraut',
        'Weniger Ruckler in der Gruppe: Fenster und Listen zeichnen nur neu, wenn sich etwas ändert',
      ],
      en: [
        'Everyone’s progress is checked every minute – lost messages are fetched again',
        'Members who are offline or don’t answer are greyed out',
        'Fewer stutters in a group: windows and lists only redraw when something changed',
      ],
    },
  },
  {
    version: '1.8.0',
    date: '2026-11-27',
    title: { de: 'Zusammen questen, Gegner-Radar und Begleiter-EP', en: 'Questing together, enemy radar and pet XP' },
    items: {
      de: [
        'Zusammen questen: Quests und Fortschritt der ganzen Gruppe in einem Fenster, mit Gruppen-EP',
        'Gegner-Radar mit Warnungen für Verstohlenheit und für Gegner, die dich anvisieren',
        'Begleiter-EP-Leiste für Jäger und Entzauberungs-Info im Tooltip',
        'Neues ist in den Optionen mit dem türkisen Diamanten markiert',
      ],
      en: [
        'Questing together: the whole group’s quests and progress in one window, with group XP',
        'Enemy radar with warnings for stealth and for enemies targeting you',
        'Pet XP bar for hunters and disenchanting info in the tooltip',
        'New things are marked with the turquoise diamond in the options',
      ],
    },
  },
  {
    version: '1.7.0',
    date: '2026-11-21',
    title: { de: 'Ringe um die Minimap', en: 'Rings around the minimap' },
    items: {
      de: [
        'EP und Ruf als Ringe um die Minimap',
        'Quadratische Minimap mit Rahmen im Panel-Look',
        'Neue Elemente: Aufspüren und WIM-Nachrichten',
        'Optionsfenster mit Tabs',
      ],
      en: [
        'XP and reputation as rings around the minimap',
        'Square minimap with a border in the panel’s look',
        'New elements: tracking and WIM whispers',
        'Options window with tabs',
      ],
    },
  },
  {
    version: '1.6.0',
    date: '2026-11-21',
    title: { de: 'Zauberleisten und Warntöne', en: 'Cast bars and warning sounds' },
    items: {
      de: ['Zauberleisten von Ziel und Fokus verschieben oder ausblenden', 'Eigener Warnton für jede Art von Warnung'],
      en: ['Move or hide the cast bars of target and focus', 'Its own sound for each kind of warning'],
    },
  },
  {
    version: '1.5.0',
    date: '2026-11-16',
    title: { de: 'Farbige Aktionsbuttons', en: 'Coloured action buttons' },
    items: {
      de: ['Zustandsfarben und Abklingzahlen auf den Aktionsbuttons', 'Höhe, Schriftgröße und Hinweis-Effekt des Panels einstellbar'],
      en: ['State colours and cooldown numbers on the action buttons', 'Panel height, font size and notice effect adjustable'],
    },
  },
  {
    version: '1.4.0',
    date: '2026-11-15',
    title: { de: 'Loot-Optimierer', en: 'Loot optimizer' },
    items: {
      de: ['Loot-Optimierer mit den Wertgewichtungen von Pawn Forever', 'Funkeln auf Questgegenständen bleibt an'],
      en: ['Loot optimizer with the stat weights of Pawn Forever', 'Quest item sparkles stay on'],
    },
  },
]
