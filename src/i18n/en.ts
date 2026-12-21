// English texts: the site's main language. Every other language file must have the same shape
// (TypeScript checks it on build). Words in braces, e.g. {version}, are filled in when shown.
// Terms follow the addon's own translations in ForeverQoLPanel/Locale.lua.

export const en = {
  meta: {
    title: 'Readycheck – Quality of Life Tools for WoW: Forever',
    description:
      'Readycheck is the all-in-one addon for WoW: Forever: an info panel with XP bar, questing together, enemy radar, warnings, a loot optimizer and more, in the look of the game. Free, in 6 languages.',
  },

  nav: {
    skip: 'Skip to content',
    label: 'Main navigation',
    home: 'Readycheck, back to top',
    features: 'Features',
    changelog: "What's new",
    download: 'Download',
    faq: 'FAQ',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    language: 'Language',
  },

  hero: {
    eyebrow: 'Addon for WoW: Forever',
    titleA: 'Everything at a glance.',
    titleB: 'Ready for every pull.',
    lead:
      'One slim panel with everything you want to see, an XP bar that knows your finished quests, and dozens of helpers for questing, looting and group play. Built to look like part of the game.',
    ctaDownload: 'Get it on CurseForge',
    ctaGithub: 'GitHub Releases',
    version: 'Version {version}',
    released: 'released {date}',
    free: 'Free & open source',
    languages: '6 languages',
    formerly: 'formerly “{name}”',
    strip: 'Real screenshot from the game',
    stripAlt:
      'The Readycheck info panel in the game: PvP status, hearthstone, honor, durability, zone, coordinates, gold, bag slots, soul shards, clock, mail and the addon menu, with the XP bar below',
  },

  intro: {
    title: 'One addon instead of a handful',
    text:
      'Readycheck bundles the comfort features you would otherwise collect from many addons. It is made for WoW: Forever only, and it is designed to sit in the game’s interface as if it had always been there. A short setup wizard walks you through the essentials on your first login.',
    facts: [
      'Every feature switches off on its own',
      'In English, German, French, Spanish, Russian and Chinese',
      'Free and open source under the MIT license',
    ],
  },

  features: {
    title: 'Features',
    lead: 'From the info panel to the enemy radar. All screenshots are taken in the game.',
    shotsNote: 'The screenshots show the German game client; in yours, the addon speaks your language.',
    newBadge: 'New',
    betaBadge: 'Beta',
    soonBadge: 'Coming in {version}',
    navMore: 'More',
    navLabel: 'Jump to',
    items: [
      {
        id: 'panel',
        kicker: 'Info panel',
        title: 'Everything that matters in one bar',
        text: 'A slim bar along the top or bottom of the screen, in the game’s own look. Which elements, in what order, in which style: your call.',
        bullets: [
          'Gold with this session’s balance and all characters in the tooltip',
          'Bag slots, ammo, durability and XP per hour',
          'Zone, clock, mail, latency and more',
          'One menu for all minimap buttons',
        ],
        shots: ['panelOptions', 'panelElements'],
      },
      {
        id: 'xp',
        kicker: 'XP, reputation and pets',
        title: 'An XP bar that knows your quests',
        text: 'The XP bar shows ahead of time what your finished quests will give you. A reputation bar and a pet bar come with it.',
        bullets: [
          'Finished quests right in the bar',
          'Six looks, tick marks and a detailed tooltip',
          'XP and reputation as rings around the minimap, too',
          'Pet XP for hunters',
        ],
        shots: ['xpMinimap', 'xpRings'],
      },
      {
        id: 'together',
        kicker: 'Questing together',
        title: 'The whole group’s quests in one window',
        isNew: true,
        text: 'Questing with friends who use Readycheck? See everyone’s progress in one window.',
        bullets: [
          'Missing quests on top, shared with one click',
          'A sound when everyone is done',
          'The group’s levels, XP and bag slots',
          'Use quest items right from the window',
          { text: '“Abandoned together”: when the leader abandons a quest, the group follows', beta: true },
        ],
        shots: ['togetherTurnIn', 'together'],
      },
      {
        id: 'compare',
        kicker: 'Quest comparison',
        title: 'Who in the group lacks which quest',
        isNew: true,
        text: 'All the group’s quests side by side: one row per quest, one column per member.',
        bullets: [
          'Quests someone lacks come first',
          'One click shares a quest with everyone who lacks it',
          'A golden marker for the group’s quests on the world map',
        ],
        shots: ['questCompare', 'questMapRing'],
      },
      {
        id: 'radar',
        kicker: 'Enemy radar',
        title: 'See enemies before they see you',
        text: 'Enemy players nearby in a compact list, with level and class colour. A click targets them.',
        bullets: [
          'A warning for enemies going into stealth',
          'A warning when someone targets you',
          'Sightings shared with your group and guild',
        ],
        shots: ['radar'],
      },
      {
        id: 'warnings',
        kicker: 'Warnings',
        title: 'Never pull without your buffs again',
        text: 'Missing buffs, food, flasks, weapon buffs and ammo, before the pull.',
        bullets: [
          'Its own sound for each warning, quiet in cities',
          'In the middle of the screen, in the panel or both',
          'A note when your hunter runs low on ammo',
        ],
        shots: ['warningsBuffs', 'warningsConsumables'],
      },
      {
        id: 'procs',
        kicker: 'Proc alerts',
        title: 'Never miss a proc again',
        isNew: true,
        text: 'When a proc that matters comes up, the game’s own art glows around your character, with the time left.',
        bullets: [
          'For every class, in combat too',
          'Abilities after a dodge or parry',
          'Maelstrom Weapon with its stacks',
          'Sound, size and position adjustable',
        ],
        shots: ['procAlerts'],
      },
      {
        id: 'rolls',
        kicker: 'Loot rolls',
        title: 'Every roll in view, until the winner is clear',
        isNew: true,
        text: 'One window per roll and a list below it: who picked Need, Greed or Pass, and who wins.',
        bullets: [
          'Upgrade % for every player',
          'Roll history of the run, by boss',
          'Modern in the game’s look, or classic',
          'Effects for a 100 and a 1',
        ],
        shots: ['rolls', 'rollHistory'],
      },
      {
        id: 'loot',
        kicker: 'Loot optimizer',
        title: 'Know what is better before you put it on',
        text: 'Rates gear for your class and talent tree and shows the comparison in the tooltip. The default weights come from Pawn Forever.',
        bullets: [
          'Looted something better? One click equips it',
          'Dual spec: a rating for each spec',
          'Ignored loot stays on the corpse',
          'The tooltip shows who may loot',
        ],
        shots: ['lootWeights', 'lootUpgrade'],
      },
    ],
    more: {
      title: 'And a lot more',
      items: [
        {
          title: 'Quests & gameplay',
          text: 'Accept and turn in quests automatically, sell grey items, repair. Quest markers show your progress on nameplates.',
          shot: 'questMarkers',
        },
        {
          title: 'Quest log',
          isNew: true,
          text: 'Track and share quests for the group with one click.',
          shot: 'questLogTrack',
        },
        {
          title: 'Action bars & buttons',
          text: 'New spells land on your bars by themselves. Buttons tint for range and mana and show cooldowns as numbers.',
          shot: 'actionButtons',
        },
        {
          title: 'Tooltips',
          text: 'Sell value, count on all your characters, gathering skill and what disenchanting gives.',
          shot: 'tooltip',
        },
        {
          title: 'Minimap',
          text: 'Round or square, with a border in the panel’s look. All minimap buttons in one menu.',
          shot: 'minimap',
        },
        {
          title: 'Options & wizard',
          text: 'Options in the game’s style, with search and a start page for your class. After each update you see what’s new.',
          shot: 'options',
        },
        {
          title: 'Moving in the game’s Edit Mode',
          shot: 'editMode',
          isNew: true,
          text: 'Move all of Readycheck’s frames in the game’s own Edit Mode, on the grid if you like. A small window shows what can be moved right now.',
        },
        {
          title: 'Nameplates',
          isNew: true,
          shot: 'nameplates',
          text: 'Quest markers, combo points in seven looks and your threat in percent, in combat too.',
        },
        {
          title: 'Druid mana',
          shot: 'druidMana',
          isNew: true,
          text: 'In Cat and Bear Form your mana stays in sight, with a line at the cost of shifting.',
        },
        {
          title: 'Quick emotes',
          isNew: true,
          shot: 'quickEmotes',
          text: 'Hold the key, pick an emote, let go. Up to eight emotes in one wheel.',
        },
        {
          title: 'Lua errors',
          shot: 'luaErrors',
          isNew: true,
          text: 'Catches Lua errors from every addon, plays a sound and shows the full text to copy.',
        },
        {
          title: 'Wealth',
          shot: 'wealth',
          isNew: true,
          text: 'Your characters’ gold on this realm as a chart, by days, weeks or months.',
        },
        {
          title: 'Fishing',
          shot: 'fishing',
          isNew: true,
          text: 'One key casts and reels in. Plus louder sound and instant looting.',
        },
      ],
    },
  },

  changelog: {
    title: "What's new",
    lead: 'Readycheck keeps growing. This is what arrived lately.',
    upcoming: 'In progress',
    latest: 'Latest',
    showOlder: 'Show older versions',
    showLess: 'Show less',
    allNotes: 'All release notes on GitHub',
  },

  download: {
    title: 'Download',
    lead: 'Readycheck is free. Get it from CurseForge, and it keeps itself up to date, or straight from GitHub.',
    current: 'Current version',
    curseforge: {
      title: 'CurseForge',
      text: 'Recommended. With the CurseForge app, Readycheck installs and updates with one click.',
      cta: 'Go to CurseForge',
      badge: 'Recommended',
    },
    github: {
      title: 'GitHub Releases',
      text: 'The ZIP file of every version, with its release notes. Good for installing by hand.',
      cta: 'Download ZIP',
      ctaAll: 'All releases',
      size: '{size} MB',
    },
    install: {
      title: 'Install by hand',
      steps: [
        'Download the ZIP file and extract it.',
        'Copy the “ForeverQoLPanel” folder into the AddOns folder of your WoW: Forever client (…\\Interface\\AddOns).',
        'Start the game. The setup wizard opens by itself on your first login.',
      ],
    },
    commands: {
      title: 'In-game commands',
      items: [
        { cmd: '/fqp', text: 'open the options' },
        { cmd: '/fqp setup', text: 'setup wizard' },
        { cmd: '/fqp compare', text: 'quest comparison' },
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
        a: 'Yes, until now it was called “Forever QoL Panel”. Since 2.0.0 its name is “Readycheck – Quality of Life Tools”, Readycheck for short in the chat. Folder, settings and the /fqp command stay the same, so an update keeps everything you have set up.',
      },
      {
        q: 'Do I have to use every feature?',
        a: 'No. Every feature switches off on its own. The setup wizard on your first login helps you turn on only what you want.',
      },
      {
        q: 'Do my friends need the addon for “Questing together”?',
        a: 'Yes. Progress, group XP and ammunition warnings are shared only between members who use Readycheck with “Questing together” turned on. Nobody else is affected.',
      },
      {
        q: 'Does Readycheck work with other addons?',
        a: 'As a rule, yes. The enemy radar can also share sightings in the format other common enemy radars use, and the whispers element works with a common messenger addon. If something breaks, tell us on GitHub.',
      },
      {
        q: 'Which languages does the addon speak?',
        a: 'English, German, French, Spanish, Russian and Chinese. It follows your game client, and you can change it in the options.',
      },
      {
        q: 'I found a bug or have an idea. Where do I go?',
        a: 'Best as an issue on GitHub. We read the comments on CurseForge, too.',
      },
    ],
  },


  footer: {
    tagline: 'Quality of life for WoW: Forever.',
    disclaimer:
      'World of Warcraft, Warcraft and Blizzard Entertainment are trademarks or registered trademarks of Blizzard Entertainment, Inc. Readycheck is a fan-made project and is not affiliated with or endorsed by Blizzard Entertainment.',
    credits: 'Credits',
    creditsText:
      'Beast abilities: Petopia (Warcraft Hunters Union) · Stat weights: Pawn Forever by turlockmike (MIT) · Sounds: freesound.org (CC0) · Font: Ysabeau Office by Christian Thalmann (OFL)',
    imprint: 'Imprint',
    privacy: 'Privacy',
    top: 'Back to top',
    links: 'Links',
  },

  shots: {
    placeholder: 'Placeholder, screenshot coming',
    zoom: 'Enlarge image',
    close: 'Close',
    alt: {
      panelOptions: 'Options window, “Panel” page: position, style, rim colour, separators, height and font size of the panel',
      panelElements: 'Options window, “Elements” page: the elements for character and progress, such as durability, warnings and Questing together, each with a checkbox',
      xpMinimap: 'XP & reputation bar options: where the XP bar sits, its width, tick marks and the status text',
      xpRings: 'XP ring and reputation ring around the round minimap',
      together: '“Questing together” window: group XP of two players and their progress in each quest',
      togetherTurnIn: 'Turn-in note at the quest giver: who has already turned the quest in and who has not, with the quest marked in the window',
      radar: 'Enemy radar: the warnings “is targeting you!” and “Enemy in stealth” above the list of nearby enemies with their levels',
      warningsBuffs: 'Warning options, “Buffs” tab: missing class buffs and buffs about to run out',
      warningsConsumables: 'Warning options, “Consumables” tab: food, flasks, weapon buffs and ammunition',
      lootWeights: 'Loot optimizer options: the weight of each stat for the chosen class',
      lootOptimizer: 'Loot optimizer options: comparison in the tooltip, a window for better loot, help when bags are full',
      questMarkers: 'Quest marker options: an icon with your progress next to the nameplates of creatures you still need',
      actionButtons: 'Action button options: colours for out of range, not enough mana and not usable, and cooldown numbers',
      tooltip: 'Tooltip options: sell value, count per character, gathering skill and disenchanting',
      minimap: 'Minimap options: shape, the game’s elements around it and the collected addon buttons',
      options: 'Readycheck’s options window, start page for your class: proc display with tiles and quick settings, on the left the icon bar',
      moveMode: 'Move mode: a grid and the frames you can drag',
      questCompare: 'Quest comparison window: a row per quest, a column per group member, with progress and “Done”',
      questMapRing: 'World map with pulsing golden rings around the group’s quests',
      questLogTrack: 'Quest details in the quest log with the group buttons “Track” and “Share” next to “Back”',
      procAlerts: 'Proc alert: the game’s proc art glowing beside and above the character, each with the time left',
      nameplates: 'A boar’s nameplate with three of five combo points, the level box, the quest marker 3/8 and the threat box at 87%',
      quickEmotes: 'The quick emotes wheel in the game: Hello, Thank, Laugh, Sit and Bye, with Laugh highlighted',
      lootUpgrade: 'The “Better gear” window with dual spec: Enhancement +38%, Restoration +36%, below the stat comparison',
      rolls: 'A roll window for “Cloak of the Trial” in the modern look, the list opened below: who chose Need or Greed and who still chooses, next to it the “Roll history” button',
      wealth: 'Options page “Wealth” with the chart as bars: each character’s gold stacked in its own colour, below the characters on this realm with a colour swatch',
      luaErrors: 'Lua errors, tab “Recorded errors”: an entry with the addon’s icon, next to it the “Error text” window with the full text in colour',
      druidMana: 'Player frame in bear form with a third bar for mana, 907 of 907, and a thin line at the cost of shifting',
      editMode: 'The game’s Edit Mode with grid: Readycheck’s warnings selected, next to them the small window with “Reset position” and “Settings”, below the loot text',
      fishing: 'Options page “Fishing”: the key to cast and reel in, and the switches for while fishing',
      rollHistory: 'The “Roll history” window: the items of a run grouped by boss, each with its winner and time, with a search field',
    },
  },
}

export type Dict = typeof en
