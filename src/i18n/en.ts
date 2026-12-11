// English texts. Same shape as de.ts – TypeScript checks it on build.
import type { Dict } from './de'

export const en: Dict = {
  meta: {
    title: 'Readycheck – Quality of Life for WoW: Forever',
    description:
      'Readycheck is the all-in-one addon for WoW: Forever: an info panel with XP bar, questing together, enemy radar, warnings, a loot optimizer and more – in the look of the game. Free, in 6 languages.',
  },

  nav: {
    skip: 'Skip to content',
    label: 'Main navigation',
    home: 'Readycheck – back to top',
    features: 'Features',
    changelog: "What's new",
    download: 'Download',
    faq: 'FAQ',
    discord: 'Discord',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    language: 'Language',
  },

  hero: {
    eyebrow: 'Addon for WoW: Forever',
    titleA: 'Everything at a glance.',
    titleB: 'Ready for every pull.',
    lead:
      'One slim panel with everything you want to see, an XP bar that knows your finished quests, and dozens of helpers for questing, looting and group play – built to look like part of the game.',
    ctaDownload: 'Get it on CurseForge',
    ctaGithub: 'GitHub Releases',
    ctaDiscord: 'Join the Discord',
    version: 'Version {version}',
    released: 'released {date}',
    free: 'Free & open source',
    languages: '6 languages',
    formerly: 'formerly “{name}”',
  },

  mock: {
    label: 'Example of the Readycheck info panel',
    gold: 'Gold',
    bags: 'Bags',
    durability: 'Durability',
    zone: 'Goldshire',
    radar: '2 enemies',
    warnings: 'All set',
    xp: 'XP',
    rested: 'rested',
    quests: '3 finished quests',
    level: 'Level 24',
  },

  highlights: [
    { value: '20+', label: 'elements for the info panel' },
    { value: '6', label: 'languages: EN, DE, FR, ES, RU, ZH' },
    { value: '1', label: 'addon instead of a handful' },
    { value: '100 %', label: 'switchable one by one' },
  ],

  intro: {
    title: 'One addon. Everything you need on the road.',
    text:
      "Readycheck bundles the quality-of-life features you would otherwise collect from a handful of addons into one package – built for WoW: Forever and designed to look like part of the game. Every feature can be switched off on its own, and a short setup wizard walks you through the essentials on first start.",
  },

  features: {
    title: 'Features',
    lead: 'From the info panel to the enemy radar: here is what Readycheck brings.',
    newBadge: 'New',
    items: [
      {
        id: 'panel',
        kicker: 'Info panel',
        title: 'Everything that matters in one bar',
        text:
          'A thin bar along the top or bottom of the screen in the game’s own look – with your choice of style, rim colour and separators. Pick the elements you want, drag them into your order and reach everything with a right-click.',
        bullets: [
          'Gold and gold this session – with all your characters in the tooltip',
          'Bag and material slots, ammunition, soul shards, durability',
          'Zone and coordinates, XP per hour, clock and server time',
          'Hearthstone, tracking, mailbox, WIM, latency and FPS, stopwatch',
          'An addon menu that collects all minimap buttons',
        ],
        shots: ['panel', 'panelMenu'],
      },
      {
        id: 'xp',
        kicker: 'XP, reputation and pets',
        title: 'An XP bar that knows your quests',
        text:
          'The XP bar shows rested XP and, ahead of time, what your finished quests will give – in six looks, with tick marks and a detailed tooltip. Plus a reputation bar and, for hunters, a pet XP bar.',
        bullets: [
          'Quest preview: finished quests not yet turned in, right in the bar',
          'Reputation bar for your watched faction',
          'XP and reputation as rings around the minimap if you like – round or square',
          'Pet XP for hunters: on the panel, free, or below the pet portrait',
        ],
        shots: ['xpBar', 'minimapRings'],
      },
      {
        id: 'together',
        kicker: 'Questing together',
        title: 'The whole group’s quests in one window',
        isNew: true,
        text:
          'Out with friends who use Readycheck too? Then you see everyone’s progress in one window – and know at once who still lacks which quest.',
        bullets: [
          'Everyone’s progress per quest, titles coloured by difficulty',
          'Missing quests at the top, sorted by zone – shared with one click and accepted automatically',
          'A sound when everyone is done, and a note when someone has already turned in',
          'Group XP: everyone’s level, XP bar, free bag slots and ammunition',
          'As its own window or in place of the game’s quest objectives',
        ],
        shots: ['together', 'togetherTracker'],
      },
      {
        id: 'radar',
        kicker: 'Enemy radar',
        title: 'See enemies before they see you',
        isNew: true,
        text:
          'Enemy players nearby show up in a compact list – with level, class colour and a click to target them. Separate warnings with their own sounds and keybindings report stealthed enemies and enemies targeting you.',
        bullets: [
          'Nearest enemies on top, reported ones faded and still targetable',
          'Quieter in battlegrounds, silent in cities and inns',
          'Sightings shared with your group and guild (compatible with Spy)',
        ],
        shots: ['radarList', 'radarStealth'],
      },
      {
        id: 'warnings',
        kicker: 'Warnings',
        title: 'Never pull without your buffs again',
        text:
          'Missing class buffs, buffs running out, food, flasks, weapon buffs, sleeping bag and ammunition – each kind with its own sound, quiet in cities if you like, in your choice of look and place.',
        bullets: [
          'New in 1.8.9: warnings as a panel element with a list that opens below',
          'A hunter in your group low on ammo? Everyone gets a note',
          'A reminder before the sleeping bag’s buff runs out',
        ],
        shots: ['warnings', 'warningsPanel'],
      },
      {
        id: 'loot',
        kicker: 'Loot optimizer',
        title: 'Know what’s better – before you put it on',
        text:
          'Rates items for your class and specialization with the stat weights of Pawn Forever, shows the comparison in the tooltip and points out upgrades – only what your class can wear.',
        bullets: [
          'Looted something better? A window offers to equip it and shows why',
          'Bags full? Readycheck tells you what is worth keeping',
          'Profiles, weights and hit cap adjustable, shareable by export',
        ],
        shots: ['lootCompare', 'lootUpgrade'],
      },
    ],
    more: {
      title: 'And a lot more',
      items: [
        {
          title: 'Questing & gameplay',
          text: 'Accept and turn in quests automatically, most valuable reward marked, sell grey items, repair, fast loot.',
          shot: 'questMarkers',
        },
        {
          title: 'Action bars',
          text: 'New spells and higher ranks are placed on your bars automatically. State colours and cooldown numbers on the buttons.',
          shot: 'actionBars',
        },
        {
          title: 'Tooltips',
          text: 'Sell value, counts on all your characters, the gathering skill needed, what disenchanting gives – and for hunters, which beast teaches which ability.',
          shot: 'tooltip',
        },
        {
          title: 'Minimap',
          text: 'Round or square, with a border in the panel’s look. Hide the game’s elements and collect all minimap buttons in one menu.',
          shot: 'minimap',
        },
        {
          title: 'Options & wizard',
          text: 'An options window in the game’s style with search and tabs. New things are marked with a turquoise diamond, and the wizard shows what came with each update.',
          shot: 'options',
        },
        {
          title: 'Move mode',
          text: 'Everything you place on screen is moved in one mode – with an adjustable grid to snap to.',
          shot: 'moveMode',
        },
      ],
    },
  },

  changelog: {
    title: "What's new",
    lead: 'Readycheck keeps growing. Here is what arrived lately.',
    upcoming: 'In progress',
    latest: 'Latest',
    showOlder: 'Show older versions',
    showLess: 'Show less',
    allNotes: 'All release notes on GitHub',
  },

  download: {
    title: 'Download',
    lead: 'Readycheck is free. Get it from CurseForge – then it stays up to date by itself – or straight from GitHub.',
    current: 'Current version',
    curseforge: {
      title: 'CurseForge',
      text: 'Recommended: with the CurseForge app, Readycheck installs and updates with one click.',
      cta: 'Go to CurseForge',
      badge: 'Recommended',
    },
    github: {
      title: 'GitHub Releases',
      text: 'The ZIP file of every version, with release notes. Ideal for a manual install.',
      cta: 'Download ZIP',
      ctaAll: 'All releases',
      size: '{size} MB',
    },
    install: {
      title: 'Install by hand',
      steps: [
        'Download the ZIP file and extract it.',
        'Copy the “ForeverQoLPanel” folder into the AddOns folder of your WoW: Forever client (…\\Interface\\AddOns).',
        'Start the game – the setup wizard opens by itself on your first login.',
      ],
    },
    commands: {
      title: 'In-game commands',
      items: [
        { cmd: '/fqp', text: 'open the options' },
        { cmd: '/fqp setup', text: 'setup wizard' },
        { cmd: '/fqp help', text: 'all commands' },
      ],
    },
  },

  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        q: 'What does Readycheck cost?',
        a: 'Nothing. Readycheck is free and open source (MIT license). The source code is public on GitHub.',
      },
      {
        q: 'Which version of WoW is the addon for?',
        a: 'For WoW: Forever. Other versions of the game are neither tested nor supported.',
      },
      {
        q: 'Did the addon have another name?',
        a: 'Yes, it was called “Forever QoL Panel” so far. Folder and settings stay the same – an update keeps everything you have set up.',
      },
      {
        q: 'Do I have to use every feature?',
        a: 'No. Every feature can be switched off on its own. The setup wizard on first start helps you turn on only what you want.',
      },
      {
        q: 'Do my friends need the addon for “Questing together”?',
        a: 'Yes. Progress, group XP and ammunition warnings are shared only between members who use Readycheck with “Questing together” turned on. Everyone else is not affected.',
      },
      {
        q: 'Does Readycheck work with other addons?',
        a: 'As a rule, yes. The enemy radar shares sightings compatibly with Spy, and the WIM element works with WIM 3. If something breaks, let us know on GitHub or on Discord.',
      },
      {
        q: 'Which languages does the addon speak?',
        a: 'English, German, French, Spanish, Russian and Chinese. The language follows your game client and can be changed in the options.',
      },
      {
        q: 'I found a bug or have an idea. Where do I go?',
        a: 'Ideally as an issue on GitHub or straight on Discord. We read the comments on CurseForge, too.',
      },
    ],
  },

  discord: {
    title: 'Join us on Discord',
    text: 'Ask questions, share ideas, test new versions first and find others to quest with.',
    cta: 'Join the Discord',
    soon: 'Discord server coming soon',
  },

  footer: {
    tagline: 'Quality of life for WoW: Forever.',
    disclaimer:
      'World of Warcraft, Warcraft and Blizzard Entertainment are trademarks or registered trademarks of Blizzard Entertainment, Inc. Readycheck is a fan-made project and is not affiliated with or endorsed by Blizzard Entertainment.',
    credits: 'Credits',
    creditsText: 'Beast abilities: Petopia (Warcraft Hunters Union) · Stat weights: Pawn Forever by turlockmike (MIT) · Sounds: freesound.org (CC0)',
    imprint: 'Imprint',
    privacy: 'Privacy',
    top: 'Back to top',
    links: 'Links',
  },

  shots: {
    placeholder: 'Placeholder – screenshot coming',
    interim: 'Preview from the addon',
    zoom: 'Enlarge image',
    close: 'Close',
    alt: {
      panel: 'The Readycheck info panel along the top of the screen, with XP bar and elements like gold, bags and zone',
      panelMenu: 'Right-click menu of the info panel with the choice of elements',
      xpBar: 'XP bar with rested XP, a preview of finished quests and its tooltip',
      minimapRings: 'XP and reputation rings around the minimap',
      together: '“Questing together” window with group XP and two players’ quest progress',
      togetherTracker: '“Questing together” in place of the game’s quest objectives, with group XP and quests',
      togetherTurnIn: 'Turn-in note: a quest pulses red, a note says who has already turned it in',
      groupXp: 'Group XP with every member’s level, XP bar, bag slots and ammunition',
      radarList: 'Enemy radar list with several enemy players',
      radarStealth: 'Red “Enemy in stealth” warning in the middle of the screen',
      warnings: 'Warnings for missing buffs, food and flasks in the middle of the screen',
      warningsPanel: '“Warnings” panel element with its list open',
      lootCompare: 'Item tooltip with the loot optimizer’s comparison',
      lootUpgrade: 'Loot optimizer window offering a better item to equip',
      questMarkers: 'Quest markers with progress on nameplates',
      actionBars: 'Action bars with state colours and cooldown numbers',
      tooltip: 'Tooltip with sell value, counts on all characters and disenchanting info',
      minimap: 'Square minimap with border and addon menu',
      options: 'Readycheck options window with tabs and search',
      wizard: 'Setup wizard showing a “What’s new” page',
      moveMode: 'Move mode with grid',
    },
  },
}
