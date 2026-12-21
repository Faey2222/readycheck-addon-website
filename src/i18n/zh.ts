// 简体中文文本。与 en.ts 结构相同（构建时由 TypeScript 检查）。
import type { Dict } from './en'

export const zh: Dict = {
  meta: {
    title: 'Readycheck – Quality of Life Tools · WoW: Forever 便利插件',
    description:
      'Readycheck 是 WoW: Forever 的一体化插件：带经验条的信息面板、组队任务、敌人雷达、提醒、拾取优化等，与游戏风格一致。免费，支持 6 种语言。',
  },

  nav: {
    skip: '跳到正文',
    label: '主导航',
    home: 'Readycheck，回到顶部',
    features: '功能',
    changelog: '新功能',
    download: '下载',
    faq: '常见问题',
    menuOpen: '打开菜单',
    menuClose: '关闭菜单',
    language: '语言',
  },

  hero: {
    eyebrow: 'WoW: Forever 插件',
    titleA: '一切尽在眼前。',
    titleB: '每次开怪都已就绪。',
    lead: '一条简洁的面板显示你想看的一切，经验条知道你已完成的任务，还有数十个帮你做任务、拾取和组队的小助手。看起来就像游戏本身的一部分。',
    ctaDownload: '在 CurseForge 下载',
    ctaGithub: 'GitHub Releases',
    version: '版本 {version}',
    released: '发布于 {date}',
    free: '免费且开源',
    languages: '6 种语言',
    formerly: '原名“{name}”',
    strip: '游戏内真实截图',
    stripAlt:
      'Readycheck 信息面板在游戏中的样子：PvP 状态、炉石、荣誉、耐久度、区域、坐标、金币、背包空位、灵魂碎片、时钟、邮件和插件菜单，下方是经验条',
  },

  intro: {
    title: '一个插件，代替一堆插件',
    text: 'Readycheck 把你原本要从许多插件里凑齐的便利功能集于一身。它专为 WoW: Forever 打造，融入游戏界面，就像一直都在那里。首次登录时，简短的设置向导会带你完成最重要的设置。',
    facts: ['每项功能都可以单独关闭', '支持英语、德语、法语、西班牙语、俄语和中文', '免费开源，采用 MIT 许可证'],
  },

  features: {
    title: '功能',
    lead: '从信息面板到敌人雷达。所有截图均来自游戏内。',
    shotsNote: '截图使用的是德语客户端；在你的客户端中，插件会显示你的语言。',
    newBadge: '新',
    betaBadge: '测试版',
    soonBadge: '{version} 版本推出',
    navMore: '更多',
    navLabel: '跳转到',
    items: [
      {
        id: 'panel',
        kicker: '信息面板',
        title: '重要信息尽在一条面板',
        text: '屏幕顶部或底部的一条细面板，游戏原生风格。显示哪些元素、顺序和样式都由你决定。',
        bullets: [
          '金币及本次收支，鼠标提示中显示所有角色',
          '背包空位、弹药、耐久度和每小时经验',
          '区域、时间、邮件、延迟等',
          '一个菜单收纳所有小地图按钮',
        ],
        shots: ['panelOptions', 'panelElements'],
      },
      {
        id: 'xp',
        kicker: '经验、声望和宠物',
        title: '知道你任务进度的经验条',
        text: '经验条会提前显示已完成任务能带来多少经验。另有声望条和宠物经验条。',
        bullets: [
          '已完成的任务直接显示在经验条中',
          '六种外观、刻度和详细的鼠标提示',
          '经验和声望也可显示为小地图周围的圆环',
          '猎人的宠物经验',
        ],
        shots: ['xpMinimap', 'xpRings'],
      },
      {
        id: 'together',
        kicker: '组队任务',
        title: '全队的任务都在一个窗口里',
        isNew: true,
        text: '和使用 Readycheck 的朋友一起做任务？一个窗口看到所有人的进度。',
        bullets: [
          '缺少的任务排在最前，一键共享',
          '所有人都完成时播放提示音',
          '队伍的等级、经验和背包空位',
          '直接在窗口中使用任务物品',
          { text: '“一起放弃”：队长放弃任务时，队伍一起放弃', beta: true },
        ],
        shots: ['togetherTurnIn', 'together'],
      },
      {
        id: 'compare',
        kicker: '任务对比',
        title: '队伍中谁缺少哪个任务',
        isNew: true,
        text: '队伍的所有任务并排显示：每个任务一行，每位队员一列。',
        bullets: [
          '有人缺少的任务排在最前',
          '一键把任务共享给缺少它的人',
          '世界地图上用金色标记队伍的任务',
        ],
        shots: ['questCompare', 'questMapRing'],
      },
      {
        id: 'radar',
        kicker: '敌人雷达',
        title: '在敌人发现你之前发现他们',
        text: '附近的敌对玩家显示在紧凑的列表中，带等级和职业颜色。点击即可选中。',
        bullets: [
          '敌人进入潜行时提醒',
          '有人选中你时提醒',
          '发现与队伍和公会共享',
        ],
        shots: ['radar'],
      },
      {
        id: 'warnings',
        kicker: '提醒',
        title: '再也不会忘带增益就开怪',
        text: '开战前提醒缺少的增益、食物、合剂、武器增益和弹药。',
        bullets: [
          '每种提醒有自己的声音，城市中保持安静',
          '显示在屏幕中央、面板上或两者',
          '猎人弹药不足时提醒',
        ],
        shots: ['warningsBuffs', 'warningsConsumables'],
      },
      {
        id: 'procs',
        kicker: '触发提示',
        title: '再也不会错过触发效果',
        isNew: true,
        text: '重要的触发出现时，游戏原生的触发图案会在角色周围发光，并显示剩余时间。',
        bullets: [
          '适用于所有职业，战斗中也有效',
          '躲闪或招架后可用的技能',
          '漩涡武器及其层数',
          '声音、大小和位置可调',
        ],
        shots: ['procAlerts'],
      },
      {
        id: 'rolls',
        kicker: '掷骰拾取',
        title: '每次掷骰尽在眼前，直到决出胜者',
        isNew: true,
        text: '每次掷骰一个窗口，下方列出谁选了需求、贪婪或放弃，以及谁获胜。',
        bullets: [
          '每位玩家的提升百分比',
          '本次副本的掷骰记录，按首领分组',
          '游戏风格的现代外观或经典外观',
          '掷出 100 和 1 时的特效',
        ],
        shots: ['rolls', 'rollHistory'],
      },
      {
        id: 'loot',
        kicker: '拾取优化',
        title: '穿上之前就知道哪件更好',
        text: '按你的职业和天赋分支评估装备，并在鼠标提示中显示对比。默认权重来自 Pawn Forever。',
        bullets: [
          '拾取到更好的装备？一键穿上',
          '双天赋：每个天赋分别评分',
          '忽略的战利品留在尸体上',
          '鼠标提示显示谁可以拾取',
        ],
        shots: ['lootWeights', 'lootUpgrade'],
      },
    ],
    more: {
      title: '还有更多',
      items: [
        {
          title: '任务与玩法',
          text: '自动接受和交付任务、出售灰色物品、修理装备。姓名板上的任务标记显示你的进度。',
          shot: 'questMarkers',
        },
        {
          title: '任务日志',
          isNew: true,
          text: '一键为队伍追踪和共享任务。',
          shot: 'questLogTrack',
        },
        {
          title: '动作条与动作按钮',
          text: '新法术会自动放到动作条上。按钮会根据距离和法力变色，并以数字显示冷却。',
          shot: 'actionButtons',
        },
        {
          title: '鼠标提示',
          text: '出售价格、所有角色的数量、所需采集技能以及分解能得到什么。',
          shot: 'tooltip',
        },
        {
          title: '小地图',
          text: '圆形或方形，带面板风格的边框。所有小地图按钮收进一个菜单。',
          shot: 'minimap',
        },
        {
          title: '设置与向导',
          text: '游戏风格的设置，带搜索和你职业的起始页。每次更新后都能看到新内容。',
          shot: 'options',
        },
        {
          title: '在编辑模式中移动',
          shot: 'editMode',
          isNew: true,
          text: '在游戏的编辑模式中移动 Readycheck 的所有框体，可对齐网格。一个小窗口显示当前哪些可以移动。',
        },
        {
          title: '姓名板',
          isNew: true,
          shot: 'nameplates',
          text: '任务标记、七种外观的连击点和以百分比显示的威胁值，战斗中也有效。',
        },
        {
          title: '德鲁伊法力',
          shot: 'druidMana',
          isNew: true,
          text: '猎豹和熊形态下法力保持可见，并在变形消耗处画一条线。',
        },
        {
          title: '快捷表情',
          isNew: true,
          shot: 'quickEmotes',
          text: '按住按键，选择表情，松开。一个轮盘最多八个表情。',
        },
        {
          title: 'Lua 错误',
          shot: 'luaErrors',
          isNew: true,
          text: '捕获所有插件的 Lua 错误，播放提示音，并显示完整文本以便复制。',
        },
        {
          title: '财富',
          shot: 'wealth',
          isNew: true,
          text: '以图表显示你在本服务器角色的金币，可按天、周或月查看。',
        },
        {
          title: '钓鱼',
          shot: 'fishing',
          isNew: true,
          text: '一个按键抛竿和收竿。另有更响的声音和立即拾取。',
        },
      ],
    },
  },

  changelog: {
    title: '新功能',
    lead: 'Readycheck 一直在成长。以下是最近新增的内容。',
    upcoming: '开发中',
    latest: '最新',
    showOlder: '显示更早的版本',
    showLess: '收起',
    allNotes: '在 GitHub 上查看全部更新说明',
  },

  download: {
    title: '下载',
    lead: 'Readycheck 免费。通过 CurseForge 获取可自动保持最新，也可以直接从 GitHub 下载。',
    current: '当前版本',
    curseforge: {
      title: 'CurseForge',
      text: '推荐。使用 CurseForge 应用，一键安装和更新 Readycheck。',
      cta: '前往 CurseForge',
      badge: '推荐',
    },
    github: {
      title: 'GitHub Releases',
      text: '每个版本的 ZIP 文件及更新说明。适合手动安装。',
      cta: '下载 ZIP',
      ctaAll: '所有版本',
      size: '{size} MB',
    },
    install: {
      title: '手动安装',
      steps: [
        '下载 ZIP 文件并解压。',
        '将“ForeverQoLPanel”文件夹复制到 WoW: Forever 客户端的 AddOns 文件夹（…\\Interface\\AddOns）。',
        '启动游戏。首次登录时设置向导会自动打开。',
      ],
    },
    commands: {
      title: '游戏内命令',
      items: [
        { cmd: '/fqp', text: '打开设置' },
        { cmd: '/fqp setup', text: '设置向导' },
        { cmd: '/fqp compare', text: '任务对比' },
        { cmd: '/fqp help', text: '所有命令' },
      ],
    },
  },

  faq: {
    title: '常见问题',
    items: [
      {
        q: 'Readycheck 要花钱吗？',
        a: '不要钱。Readycheck 免费且开源（MIT 许可证），源代码公开在 GitHub 上。',
      },
      {
        q: '这个插件适用于哪个版本的 WoW？',
        a: '适用于 WoW: Forever。游戏的其他版本既不测试也不支持。',
      },
      {
        q: '这个插件以前叫别的名字吗？',
        a: '是的，之前叫“Forever QoL Panel”。从 2.0.0 起改名为“Readycheck – Quality of Life Tools”，聊天中简称 Readycheck。文件夹、设置和 /fqp 命令保持不变，更新后你的所有设置都会保留。',
      },
      {
        q: '我必须使用所有功能吗？',
        a: '不必。每项功能都可以单独关闭。首次登录时的设置向导会帮你只开启想要的功能。',
      },
      {
        q: '我的朋友需要安装插件才能“组队任务”吗？',
        a: '需要。进度、队伍经验和弹药提醒只在使用 Readycheck 并开启“组队任务”的成员之间共享，对其他人没有影响。',
      },
      {
        q: 'Readycheck 能和其他插件一起用吗？',
        a: '通常可以。敌人雷达也可以按其他常见敌人雷达的格式共享发现，密语元素可与常见的聊天插件配合使用。如果出现问题，请在 GitHub 上告诉我们。',
      },
      {
        q: '插件支持哪些语言？',
        a: '英语、德语、法语、西班牙语、俄语和中文。默认跟随游戏客户端，也可以在设置中更改。',
      },
      {
        q: '我发现了错误或有个想法，该去哪里反馈？',
        a: '最好在 GitHub 上提交 issue。我们也会看 CurseForge 上的评论。',
      },
    ],
  },


  footer: {
    tagline: 'WoW: Forever 的便利插件。',
    disclaimer:
      'World of Warcraft、Warcraft 和 Blizzard Entertainment 是 Blizzard Entertainment, Inc. 的商标或注册商标。Readycheck 是玩家自制项目，与 Blizzard Entertainment 无关，也未获其认可。',
    credits: '致谢',
    creditsText:
      '野兽技能：Petopia（Warcraft Hunters Union）· 属性权重：turlockmike 的 Pawn Forever（MIT）· 音效：freesound.org（CC0）· 字体：Christian Thalmann 的 Ysabeau Office（OFL）',
    imprint: '版权信息',
    privacy: '隐私',
    top: '回到顶部',
    links: '链接',
  },

  shots: {
    placeholder: '占位图，截图即将提供',
    zoom: '放大图片',
    close: '关闭',
    alt: {
      panelOptions: '设置窗口“面板”页：面板的位置、样式、边框颜色、分隔线、高度和字号',
      panelElements: '设置窗口“元素”页：角色与进度相关元素，例如耐久度、提醒和组队任务，每项都有复选框',
      xpMinimap: '经验与声望条设置：经验条的位置、宽度、刻度和状态文字',
      xpRings: '圆形小地图周围的经验环和声望环',
      together: '“组队任务”窗口：两名玩家的队伍经验以及他们在每个任务中的进度',
      togetherTurnIn: '任务给予者处的提示：谁已交付任务、谁还没有，窗口中的任务被标记',
      radar: '敌人雷达：“正以你为目标！”和“潜行中的敌人”警告，下方是附近敌人及其等级的列表',
      warningsBuffs: '提醒设置“增益”标签：缺少的职业增益和即将结束的增益',
      warningsConsumables: '提醒设置“消耗品”标签：食物、合剂、武器增益和弹药',
      lootWeights: '拾取优化设置：所选职业每项属性的权重',
      lootOptimizer: '拾取优化设置：鼠标提示中的对比、更好拾取的窗口、背包满时的帮助',
      questMarkers: '任务标记设置：在你仍需击杀的生物姓名板旁显示带进度的图标',
      actionButtons: '动作按钮设置：超出范围、法力不足和不可用的颜色，以及冷却数字',
      tooltip: '鼠标提示设置：出售价格、每个角色的数量、采集技能和分解',
      minimap: '小地图设置：形状、周围的游戏元素以及收纳的插件按钮',
      options: 'Readycheck 设置窗口，你的职业的起始页：带图块的触发提示和快捷设置，左侧为图标栏',
      moveMode: '移动模式：网格和可拖动的框体',
      questCompare: '“任务对比”窗口：每个任务一行，每个队友一列，显示进度和“完成”',
      questMapRing: '世界地图上队伍任务周围的脉动金色光环',
      questLogTrack: '任务日志的任务详情，“返回”旁边是队伍按钮“追踪”和“共享”',
      procAlerts: '触发提示：游戏的触发图案在角色旁边和上方亮起，并各自显示剩余时间',
      nameplates: '野猪的姓名板：五个连击点中的三个、等级框、任务标记 3/8 和 87% 的威胁小框',
      quickEmotes: '游戏中的快捷表情轮盘：你好、感谢、大笑、坐下和再见，“大笑”高亮',
      lootUpgrade: '双天赋的更好装备窗口：增强 +38%，恢复 +36%，下方为属性对比',
      rolls: '“试炼斗篷”的掷骰窗口（现代外观），下方展开的列表：谁选了需求或贪婪、谁还在选择，旁边是“掷骰记录”按钮',
      wealth: '“财富”设置页的柱状图：每个角色的金币以各自颜色堆叠，下方是本服务器的角色及其色块',
      luaErrors: 'Lua 错误的“已记录的错误”标签：一条带插件图标的记录，旁边的“错误文本”窗口以彩色显示完整文本',
      druidMana: '熊形态下的玩家框体，第三条为法力条（907/907），变形消耗处有一条细线',
      editMode: '游戏的编辑模式（显示网格）：选中了 Readycheck 的警告，旁边的小窗口有“重置位置”和“设置”，下方是拾取文字',
      fishing: '“钓鱼”设置页：抛竿和收竿的按键，以及钓鱼时的各项开关',
      rollHistory: '“掷骰记录”窗口：一次副本的物品按首领分组，每件附获胜者和时间，带搜索框',
    },
  },
}
