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
    items: [
      {
        id: 'panel',
        kicker: 'Info panel',
        title: 'Everything that matters in one bar',
        text:
          'A thin bar along the top or bottom of the screen, in the game’s own look. Choose its style, rim colour and separators, pick the elements you want and drag them into your order. A right-click reaches everything.',
        bullets: [
          'Gold and gold this session; the tooltip shows all your characters and this session: earned, spent and the balance',
          'Bag and material slots, ammunition, soul shards, durability',
          'Zone and coordinates, experience per hour, clock and server time',
          'Hearthstone, tracking, mail, whispers, latency, frame rate, stopwatch',
          'An addon menu that collects every minimap button',
          'The colour scheme “Readycheck” in night blue and gold for the panel, its windows and the options; “Forever” keeps the bronze look',
        ],
        shots: ['panelOptions', 'panelElements'],
      },
      {
        id: 'xp',
        kicker: 'XP, reputation and pets',
        title: 'An XP bar that knows your quests',
        text:
          'The XP bar shows rested XP and, ahead of time, what your finished quests will give you. Six looks, tick marks and a detailed tooltip. A reputation bar and, for hunters, a pet XP bar come with it.',
        bullets: [
          'Quest preview: finished quests not yet turned in, right in the bar',
          'Reputation bar for the faction you watch',
          'XP and reputation as rings around the minimap, round or square',
          'Pet XP for hunters: on the panel, placed freely or below the pet’s portrait',
        ],
        shots: ['xpMinimap', 'xpRings'],
      },
      {
        id: 'together',
        kicker: 'Questing together',
        title: 'The whole group’s quests in one window',
        isNew: true,
        text:
          'Out with friends who use Readycheck too? Then you see everyone’s progress in one window and know at once who still needs which quest.',
        bullets: [
          'Everyone’s progress per quest, titles coloured by difficulty',
          'Missing quests on top, sorted by zone, shared with one click and accepted automatically',
          'A sound when everyone is done, and a note at the quest giver when someone has already turned in',
          'Group XP: everyone’s level, XP bar, free bag slots and ammunition',
          'As its own window or in place of the game’s quest objectives',
          'The group’s quests are tracked in the game, and the top one becomes the focused quest that shows its way; the group leader sorts them with an arrow, for everyone',
          'Quests you accept are shared with the group at once when the game allows it; quests shared to you are not passed on',
          'Quest items to use sit in front of your own quests in the group window, framed like the panel’s other items; a click uses them, with count and cooldown shown',
          { text: '“Abandoned together”: when the group leader abandons a quest in the quest log, the members using Readycheck abandon it too, if they have it. Each member chooses under Questing together › Sharing: “Ask” (default: a window recommends it, with “Abandon quest” and “Keep”), “Abandon” (at once, after a fight) or “Keep”. Should the game not let the addon abandon a quest by itself, the window appears too. The leader can switch the sending off (“Abandoning as leader abandons for the group”)', beta: true },
        ],
        shots: ['togetherTurnIn', 'together'],
      },
      {
        id: 'compare',
        kicker: 'Quest comparison',
        title: 'Who in the group lacks which quest',
        isNew: true,
        text:
          'A new window lines up the group’s quests: one row per quest, one column per member using Readycheck, sorted by zone. Each cell shows the progress, “Done”, “Turned in already”, a red cross when the quest is missing, or a question mark while there is no answer.',
        bullets: [
          'Quests someone lacks come first; switch between “Only differences” and “All quests”',
          'A click on a row shares the quest with everyone who lacks it',
          'On the world map the group’s quests get a golden marker in one of four looks: pulsing ring, waves, arrow or subtle; with a quest’s details open, only that one glows',
          'Open it from the group window’s title bar, the panel element’s menu or with /fqp compare',
        ],
        shots: ['questCompare', 'questMapRing'],
      },
      {
        id: 'radar',
        kicker: 'Enemy radar',
        title: 'See enemies before they see you',
        text:
          'Enemy players nearby show up in a compact list with level and class colour; a click targets them. Separate warnings, each with its own sound and keybinding, report enemies going into stealth and enemies targeting you.',
        bullets: [
          'Nearest enemies on top; reported ones fade but can still be targeted',
          'Quieter in battlegrounds, silent in cities and inns',
          'Sightings shared with your group, raid and guild, also with players who use another common enemy radar',
        ],
        shots: ['radar'],
      },
      {
        id: 'warnings',
        kicker: 'Warnings',
        title: 'Never pull without your buffs again',
        text:
          'Missing class buffs, buffs about to run out, food, flasks, weapon buffs, the sleeping bag and ammunition. Each kind has its own sound, stays quiet in cities if you like, and shows up where and how you want.',
        bullets: [
          'A panel element with an icon and a red count, and below it a list of what is missing; warnings show in the middle of the screen, in the panel or both',
          'A hunter in your group low on ammo? Everyone gets a note',
          'A reminder before the sleeping bag’s buff runs out',
        ],
        shots: ['warningsBuffs', 'warningsConsumables'],
      },
      {
        id: 'procs',
        kicker: 'Proc alerts',
        title: 'Never miss a proc again',
        isNew: true,
        text:
          'When a proc worth reacting to comes up, the game’s own proc art glows around your character, in combat too and with the time left. Abilities that light up after a dodge or parry show for their short window.',
        bullets: [
          'Clearcasting, Shadow Trance, Fingers of Frost and more, for every class',
          'Overpower, Revenge, Riposte, Counterattack and Mongoose Bite after a dodge or parry',
          'Shamans: Maelstrom Weapon builds up with every stack, shows the time left (or the stacks, if you like) and lets Lightning Bolt and Chain Lightning glow at 5 stacks',
          'A sound the moment a proc is up, in combat too; Maelstrom Weapon only sounds once fully charged',
          'Set up as tiles, one per proc with its picture: a click switches it on or off, the button below picks where it shows',
          'Size, opacity, pulse and countdown adjustable, and the numbers on the pictures in your choice of font, colour and outline',
        ],
        shots: ['procAlerts'],
      },
      {
        id: 'rolls',
        kicker: 'Loot rolls',
        title: 'Every roll in view, until the winner is clear',
        isNew: true,
        text:
          'A Need / Greed window of our own for every roll, in a stack, with a list under it: who picked Need (main or off spec), Greed or Pass, their rolls, who is still choosing and who wins.',
        bullets: [
          'After your pick the window stays, shrinks to one line or goes; the result stays for 1 to 60 seconds of your choice, then fades, and the stack closes the gap',
          'The list opens when pointed at, on a click or always, downward, upward, to the left or right; five rows show at a time, the mouse wheel scrolls',
          'If you like: upgrade % per player with the loot optimizer’s weights (for their talent tree, talents and gear read by inspecting), the auction house price, a bind-on-equip mark, wins this run, roll lines hidden in chat and a share button that posts the result in the group chat',
          'Effects: a 100 pops out in gold with a spinning star, a 1 shakes in red with a skull and sinks away',
          'Modern look in the style of the game’s own roll window (quality-coloured border, the thin yellow timer, the game’s dice rolling for your own roll, then your number in green if ahead, in red if not) or classic (gold border with a dragon for bind on pickup); size and position of your choice, hidden in combat if you like',
          'A roll history of the dungeon or raid, grouped by boss, with a search and an example; keys for the last rolls, full lists, the history and the settings',
          'Test rolls with 5 or 40 players or 4 items at once, and an animated preview beside the settings',
        ],
        shots: ['rolls', 'rollHistory'],
      },
      {
        id: 'loot',
        kicker: 'Loot optimizer',
        title: 'Know what is better before you put it on',
        text:
          'Rates gear for your class and talent tree with the stat weights of Pawn Forever, shows the comparison in the tooltip and points out upgrades. Only what your class can wear counts.',
        bullets: [
          'Looted something better? A window offers to equip it and says why',
          'Bags full? Readycheck tells you what is worth keeping',
          'Profiles, weights and hit cap adjustable, shareable by export',
          '“Dual spec”: rates every piece for two specs, automatically from your primary and secondary talents or with a profile picked by hand; the tooltip shows one line per spec with its percentage, the upgrade window shows both and highlights the spec the piece helps more',
          '“Ignored loot”: put items on a list by name, item ID or shift-click in your bags. With auto loot they stay on the corpse, or, if you choose, are picked up, and a small window shows the item with its icon and count, with “Delete”, “Keep” and “Open the list”. “Delete” removes only what was just looted. A button on your backpack opens the list',
          'In a group, a dead enemy’s tooltip shows who may loot it: your name in green if it is you, otherwise in red whoever may. The others don’t need the addon for that; only when the game names nobody does Readycheck ask the members using it',
        ],
        shots: ['lootWeights', 'lootUpgrade'],
      },
    ],
    more: {
      title: 'And a lot more',
      items: [
        {
          title: 'Quests & gameplay',
          text: 'Accept and turn in quests automatically, the most valuable reward marked, grey items sold, gear repaired, fast loot. Quest markers on nameplates show your progress.',
          shot: 'questMarkers',
        },
        {
          title: 'Quest log',
          isNew: true,
          text: 'A “Track for the group” button in the quest details: the group leader puts the quest into the group window and takes it out again with “Stop group tracking”, everyone else suggests it. Next to it, “Share for the group” shares the quest, and members using Readycheck accept it at once.',
          shot: 'questLogTrack',
        },
        {
          title: 'Action bars & buttons',
          text: 'New spells and higher ranks land on your bars by themselves. Buttons are tinted when out of range or out of mana and show their cooldown as a number.',
          shot: 'actionButtons',
        },
        {
          title: 'Tooltips',
          text: 'Sell value, count on all your characters, the gathering skill needed, what disenchanting gives, and for hunters which beast teaches which ability.',
          shot: 'tooltip',
        },
        {
          title: 'Minimap',
          text: 'Round or square, with a border in the panel’s look. Hide the game’s elements around it and collect all minimap buttons in one menu.',
          shot: 'minimap',
        },
        {
          title: 'Options & wizard',
          text: 'An options window in the game’s style, with search and tabs. A slim icon bar on the left holds the main sections (Start, General, Interface, Combat, Loot, Automation, Group, Notices); beside it you see only the pages of the chosen section, and each section remembers the page you last opened. The search sits in the window’s header and covers everything. New settings carry a turquoise diamond, and after each update the wizard shows what came with it. Since 2.0.0 the options open on a start page for your class and show screenshots of what a setting does. A short setup tour covers six topics with presets (Lean, Recommended, Everything on), and after an update a window shows the news first, with screenshots.',
          shot: 'options',
        },
        {
          title: 'Moving in the game’s Edit Mode',
          shot: 'editMode',
          isNew: true,
          text: 'Bars set free, warnings, loot text, cast bars, enemy alerts and the roll windows move in the game’s own Edit Mode (Esc → Edit Mode, or the button in Readycheck’s settings), beside the game’s frames and in their look. A click picks one, and a small window resets its position or opens its settings; with the game’s grid shown and Snap on, they land on the grid.',
        },
        {
          title: 'Nameplates',
          isNew: true,
          shot: 'nameplates',
          text: 'Three tabs, each with a preview in the look of the game’s nameplates: Quest markers, Combo points and Threat. Rogues, and druids in Cat Form, see their combo points at the target’s health bar, in seven looks from the game’s own art: “Combo bar”, “Classic”, “Sapphire”, “Jade”, “Arcane”, “Golden runes” or “Prism”; an enemy still holding your points after a target switch shows them fainter. Your threat on every enemy shows in percent in a box in the look of the level box, “Until you pull” or “Raw”, its rim in the game’s threat colour (reversed for tanks if you like); it fills as threat rises and pulses from a threshold. Under “Colour while it is on you” the health bar of an enemy that is on you can take a colour of your choice: violet as a warning if you are not the tank, green as a tank, so the others stand out. Both work in combat too, where the game hides these values from addons.',
        },
        {
          title: 'Druid mana',
          shot: 'druidMana',
          isNew: true,
          text: 'In Cat and Bear Form your mana stays in sight in a third bar of the player frame, in the game’s own art. The bar turns grey (colour of your choice) while the mana is too little for a shift, and a fine line marks the shift cost, read from the game. Works in combat too; the number can be switched off, and a preview window beside the options shows every change at once.',
        },
        {
          title: 'Quick emotes',
          isNew: true,
          shot: 'quickEmotes',
          text: 'Emotes at the touch of a key, in a wheel in the look of the game’s ping wheel. Hold the key, point at an emote, let go: done. A short tap leaves the wheel open for a click; the middle, Esc or a right click cancels. 2 to 8 emotes, each picked from 27, by default Hello, Thank, Laugh, Sit and Bye. Opens at the mouse cursor if you like, size adjustable; the key is set on the options page or in the game’s key bindings under AddOns. Mouse buttons work too: middle button, buttons 4 and 5 or the wheel, also with Ctrl, Alt or Shift. A preview window beside the options shows the wheel as set up.',
        },
        {
          title: 'Lua errors',
          shot: 'luaErrors',
          isNew: true,
          text: 'Every Lua error is caught, from Readycheck and from all other addons, even when the game shows none, and so are actions the game blocks, as long as no other addon for Lua errors is active. Up to 40 errors are kept across logins, repeats are counted. When one happens, a sound plays (by default “Error tone”, selectable, can be switched off) and a red, pulsing sign appears at the panel and a small field slides out, like the enemy radar’s list: the addon’s icon and name and the error’s first line; a click opens the recorded errors, otherwise it disappears after about four seconds. The list (under “General”, tab “Recorded errors”) shows each error with the icon of the addon it came from, when, how often and the first line, ten per page. A click shows the full text with versions and call stack, highlighted for easy reading, in a small “Error text” window beside the options, and a button copies the text for sharing, so you can pass it on to the addon’s author.',
        },
        {
          title: 'Wealth',
          shot: 'wealth',
          isNew: true,
          text: 'Under “General”, the gold of your characters on this realm (both factions) and a chart of how it grew or shrank: as “Bars”, one bar per step with each character’s gold stacked in their own colour (the class colour, a darker shade for a second character of the same class), or as “Lines”, the total as a golden line with a soft area below and each character as a thin line in their colour; by hours, days, weeks or months. The change stands above under “In this time”. Leave characters out one by one, each with its colour swatch, or pick “All” or “None”; pointing at a step shows each character’s gold, the total and the change. Recorded from version 2.2.0 on. A left-click on “Gold on this realm” or “Gold this session” in the panel opens the page.',
        },
        {
          title: 'Fishing',
          shot: 'fishing',
          isNew: true,
          text: 'A key of your choice casts your line; when the bobber splashes, a second press of the same key reels it in, no searching and clicking. While you fish, each of these can be switched off: louder sound (effects louder, volume 20–100 %, music and ambience off, sound also with the game in the background), names and nameplates of friendly NPCs hidden while enemies keep theirs, and your catch looted at once even with the game’s auto loot off. A while after your last cast, or when combat starts, all game settings are back as before.',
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
