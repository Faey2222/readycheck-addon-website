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
    items: [
      {
        id: 'panel',
        kicker: '信息面板',
        title: '重要信息尽在一条面板',
        text: '屏幕顶部或底部的一条细面板，风格与游戏一致。样式、边框颜色和分隔线由你选择，元素和顺序也由你决定。右键即可访问一切。',
        bullets: [
          '金币和本次收支，鼠标提示中显示所有角色',
          '背包和材料空位、弹药、灵魂碎片、耐久度',
          '区域和坐标、每小时经验、时钟和服务器时间',
          '炉石、追踪、邮件、WIM、延迟、帧数、秒表',
          '插件菜单，收纳所有小地图按钮',
          '“Readycheck”配色方案，以夜蓝与金色用于面板、其窗口和设置；“Forever”保留青铜外观',
        ],
        shots: ['panelOptions', 'panelElements'],
      },
      {
        id: 'xp',
        kicker: '经验、声望和宠物',
        title: '知道你任务进度的经验条',
        text: '经验条显示休息经验，并提前显示已完成任务将带来的经验。六种外观、刻度线和详细的鼠标提示。另有声望条，猎人还有宠物经验条。',
        bullets: [
          '任务预览：已完成但尚未交付的任务直接显示在经验条上',
          '你关注的阵营的声望条',
          '经验和声望可作为小地图周围的圆环，圆形或方形均可',
          '猎人宠物经验：在面板上、自由放置或位于宠物头像下方',
        ],
        shots: ['xpMinimap', 'xpRings'],
      },
      {
        id: 'together',
        kicker: '组队任务',
        title: '全队的任务都在一个窗口里',
        isNew: true,
        text: '和同样使用 Readycheck 的朋友一起玩？你可以在一个窗口里看到所有人的进度，立刻知道谁还缺哪个任务。',
        bullets: [
          '每个任务中每个人的进度，任务标题按难度着色',
          '缺少的任务排在最上方并按区域排序，一键共享并自动接受',
          '所有人完成时会有提示音；有人已交付时，任务给予者处会显示提示',
          '队伍经验：每个人的等级、经验条、背包空位和弹药',
          '作为独立窗口，或替代游戏的任务目标',
          '队伍任务会在游戏中被追踪，最上方的任务成为聚焦任务并显示路线；队长可用箭头为全队排序',
          '在游戏允许时，你接受的任务会立即与队伍共享；别人共享给你的任务不会再次共享',
          '可使用的任务物品会显示在队伍窗口中你自己任务的前面，边框与面板中的其他物品相同；点击即可使用，并显示数量和冷却时间',
          { text: '“一起放弃”：队长在任务日志中放弃任务时，使用 Readycheck 的队员如果也有该任务，也会放弃。每位队员在“组队任务 › 共享”中选择：“询问”（默认：弹出窗口建议放弃，带“放弃任务”和“保留”按钮）、“放弃”（立即，战斗后）或“保留”。若游戏不允许插件自行放弃任务，同样会弹出窗口。队长可以关闭发送（“队长放弃任务时全队放弃”）', beta: true },
        ],
        shots: ['togetherTurnIn', 'together'],
      },
      {
        id: 'compare',
        kicker: '任务对比',
        title: '队伍中谁缺少哪个任务',
        isNew: true,
        text:
          '新窗口将队伍的任务排列在一起：每个任务一行，每个使用 Readycheck 的队友一列，按区域排序。每个格子显示进度、“完成”、“已交付”，缺少时显示红叉，尚无应答时显示问号。',
        bullets: [
          '有人缺少的任务排在最前；可在“仅显示差异”和“全部任务”之间切换',
          '点击某一行即可将任务共享给所有缺少的人',
          '世界地图上的队伍任务会显示金色标记，可选四种样式：脉动光环、波纹、箭头或低调；打开某个任务的详情时，只有该任务发光',
          '通过队伍窗口标题栏、信息栏元素的菜单或 /fqp compare 打开',
        ],
        shots: ['questCompare', 'questMapRing'],
      },
      {
        id: 'radar',
        kicker: '敌人雷达',
        title: '在敌人发现你之前发现他们',
        text: '附近的敌方玩家会显示在一个紧凑的列表中，带有等级和职业颜色，点击即可选中。独立的警告各有提示音和按键，提醒你有敌人进入潜行或正在以你为目标。',
        bullets: [
          '最近的敌人排在最上方；已报告的敌人变淡但仍可选中',
          '在战场中更安静，在城市和旅店中静音',
          '与队伍和公会共享发现，兼容 Spy',
        ],
        shots: ['radar'],
      },
      {
        id: 'warnings',
        kicker: '提醒',
        title: '再也不会忘带增益就开怪',
        text: '缺少的职业增益、即将结束的增益、食物、合剂、武器增益、睡袋和弹药。每种提醒都有自己的提示音，可在城市中静音，并按你的意愿显示在你想要的位置。',
        bullets: [
          '带图标和红色数字的面板元素，下方列出缺少的内容；提醒可显示在屏幕中央、面板中或两处',
          '队伍中的猎人弹药不足？所有人都会收到提示',
          '睡袋增益结束前提醒你',
        ],
        shots: ['warningsBuffs', 'warningsConsumables'],
      },
      {
        id: 'procs',
        kicker: '触发提示',
        title: '再也不会错过触发效果',
        isNew: true,
        text:
          '值得应对的触发效果出现时，游戏自带的触发图案会在角色周围亮起并显示剩余时间，战斗中同样有效。闪避或招架后可用的技能会在其短暂窗口内亮起。',
        bullets: [
          '节能施法、暗影冥思、寒冰指等，覆盖所有职业',
          '闪避或招架后的压制、复仇、还击、反击和猫鼬撕咬',
          '萨满：漩涡武器随每层叠加逐步显现并显示剩余时间（也可改为显示层数），5层时闪电箭和闪电链发光',
          '触发效果出现时播放声音，战斗中同样有效；漩涡武器仅在充满时发声',
          '以图块方式设置，每个触发效果一个图块并配有图像：点击即可开关，下方按钮选择显示位置',
          '大小、不透明度、脉动和倒计时均可调整，图像上数字的字体、颜色和描边也可自选',
        ],
        shots: ['procAlerts'],
      },
      {
        id: 'loot',
        kicker: '拾取优化',
        title: '穿上之前就知道哪件更好',
        text: '使用 Pawn Forever 的属性权重，按你的职业和天赋分支评估装备，在鼠标提示中显示对比并指出更好的装备。只计算你的职业能穿的装备。',
        bullets: [
          '拾取到更好的装备？会弹出窗口建议装备并说明原因',
          '背包满了？Readycheck 告诉你哪些值得保留',
          '方案、权重和命中上限均可调整，可通过导出分享',
          '“忽略的战利品”：按名称、物品 ID 或在背包中 Shift+点击将物品加入列表。自动拾取时它们留在尸体上，或按你的选择拾取，并弹出一个小窗口显示物品图标和数量，提供“删除”“保留”和“打开列表”。“删除”只会移除刚拾取的物品。背包上的按钮（游戏背包与 Baganator）可打开列表',
          '组队时，死亡敌人的鼠标提示会显示谁可以拾取：如果是你，你的名字显示为绿色；否则以红色显示可拾取的人。其他人无需安装插件；只有当游戏未显示任何人时，Readycheck 才会询问使用它的队员',
        ],
        shots: ['lootWeights', 'lootOptimizer'],
      },
    ],
    more: {
      title: '还有更多',
      items: [
        {
          title: '任务与玩法',
          text: '自动接受和交付任务，标记最有价值的奖励，自动出售灰色物品、修理装备、快速拾取。姓名板旁的任务标记显示你的进度。',
          shot: 'questMarkers',
        },
        {
          title: '任务日志',
          isNew: true,
          text: '任务详情中的“为队伍追踪”按钮：队长将任务加入队伍窗口，也可通过“停止队伍追踪”将其移出，其他人进行推荐。旁边的“为队伍共享”按钮会共享任务，使用 Readycheck 的队员会立即接受。',
          shot: 'questLogTrack',
        },
        {
          title: '动作条与动作按钮',
          text: '新法术和更高等级会自动放到动作条上。超出范围或法力不足时按钮会变色，并以数字显示冷却时间。',
          shot: 'actionButtons',
        },
        {
          title: '鼠标提示',
          text: '出售价格、所有角色的数量、所需采集技能、分解所得，猎人还能看到哪只野兽教哪个技能。',
          shot: 'tooltip',
        },
        {
          title: '小地图',
          text: '圆形或方形，带有与面板风格一致的边框。隐藏周围的游戏元素，并把所有小地图按钮收进一个菜单。',
          shot: 'minimap',
        },
        {
          title: '设置与向导',
          text: '游戏风格的设置窗口，带搜索和标签页。新设置带有青绿色菱形标记，每次更新后向导会展示新内容。2.0.0 起，设置将以你职业的起始页打开，并用截图展示设置的效果。简短的设置导览涵盖六个主题，并提供预设（简洁、推荐、全部开启）；更新后会有窗口先用截图展示重要新内容。',
          shot: 'options',
        },
        {
          title: '移动模式',
          text: 'Readycheck 在屏幕上显示的所有内容都能在一个模式中移动，并可对齐网格。',
          shot: 'moveMode',
        },
        {
          title: '姓名板',
          isNew: true,
          text: '三个标签，均带有游戏姓名板风格的预览：任务标记、连击点和威胁。盗贼和猎豹形态的德鲁伊可在目标生命条旁看到连击点，可选“连击条”或“经典”；切换目标后仍保留你连击点的敌人会以较淡的样式显示。你对每个敌人的威胁以百分比显示在等级框风格的小框中，可选“直到仇恨转移”或“原始”，边框为游戏的威胁颜色（坦克时可反转）；小框随威胁填充，并从阈值开始闪烁。两者在战斗中同样有效，即使游戏向插件隐藏这些数值。',
        },
        {
          title: '德鲁伊法力',
          isNew: true,
          text: '在猎豹和熊形态下，法力值显示在玩家头像框的第三条中，采用游戏原版图形。法力不足以变形时该条变为灰色（颜色可选），一条细线标出从游戏读取的变形消耗。战斗中同样有效；数值可关闭，选项页面提供预览。',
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
        a: '通常可以。敌人雷达以 Spy 能识别的方式共享发现，WIM 元素可与 WIM 3 配合使用。如果出现问题，请在 GitHub 上告诉我们。',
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


  makers: {
    by: '同一团队的另一款插件',
    text: '长途飞行时玩的小游戏',
    cta: '在 CurseForge 上查看',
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
      options: 'Readycheck 设置窗口“常规”页，左侧是所有分区的列表',
      moveMode: '移动模式：网格和可拖动的框体',
      questCompare: '“任务对比”窗口：每个任务一行，每个队友一列，显示进度和“完成”',
      questMapRing: '世界地图上队伍任务周围的脉动金色光环',
      questLogTrack: '任务日志的任务详情，“返回”旁边是队伍按钮“追踪”和“共享”',
      procAlerts: '触发提示：游戏的触发图案在角色旁边和上方亮起，并各自显示剩余时间',
    },
  },
}
