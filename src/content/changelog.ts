// "What's new" on the page: highlights per version, newest first, in all six languages.
// The full release notes stay on GitHub; keep these short (2–4 points per version).
// `upcoming: true` marks a version in progress; it shows only while site.showUpcoming is on.
// A language left out falls back to English.

import type { Lang } from '../config'

type PerLang<T> = { en: T } & Partial<Record<Exclude<Lang, 'en'>, T>>

export type ChangelogEntry = {
  version: string
  date: string // YYYY-MM-DD
  upcoming?: boolean
  title: PerLang<string>
  items: PerLang<string[]>
}

export function inLang<T>(v: PerLang<T>, lang: Lang): T {
  return v[lang] ?? v.en
}

export const changelog: ChangelogEntry[] = [
  {
    version: '2.4.5',
    date: '2026-12-23',
    title: {
      en: 'Right-clicking items in your bags',
      de: 'Rechtsklick auf Gegenstände in den Taschen',
      fr: 'Clic droit sur les objets de vos sacs',
      es: 'Clic derecho en los objetos de tus bolsas',
      ru: 'Правый клик по предметам в сумках',
      zh: '右键使用背包中的物品',
    },
    items: {
      en: [
        'Fixed: items in your bags, such as quest items or recipes, sometimes could not be used with a right-click, at times with “Action forbidden: UNKNOWN()”. Readycheck no longer calls any of the game’s bag functions. This very likely also covers the recipe issue known since 2.4.3',
        'Still seeing it with 2.4.5? Please send the report from Options > Lua errors',
      ],
      de: [
        'Behoben: Gegenstände in den Taschen, etwa Questgegenstände oder Rezepte, ließen sich teils nicht per Rechtsklick benutzen, manchmal mit „Aktion verboten: UNKNOWN()“. Readycheck ruft keine Taschenfunktionen des Spiels mehr auf. Das betrifft sehr wahrscheinlich auch das seit 2.4.3 bekannte Problem beim Rezeptlernen',
        'Tritt der Fehler mit 2.4.5 noch auf? Dann bitte den Bericht aus Optionen > Lua-Fehler schicken',
      ],
      fr: [
        'Corrigé : les objets de vos sacs, comme les objets de quête ou les recettes, ne s’utilisaient parfois pas d’un clic droit, parfois avec « Action interdite : UNKNOWN() ». Readycheck n’appelle plus aucune fonction de sac du jeu. Cela couvre très probablement aussi le problème des recettes connu depuis la 2.4.3',
        'Toujours le problème avec la 2.4.5 ? Envoyez le rapport depuis Options > Erreurs Lua',
      ],
      es: [
        'Corregido: los objetos de las bolsas, como objetos de misión o recetas, a veces no se podían usar con clic derecho, a veces con «Acción prohibida: UNKNOWN()». Readycheck ya no llama a ninguna función de bolsas del juego. Muy probablemente esto también cubre el problema de las recetas conocido desde la 2.4.3',
        '¿Sigue pasando con la 2.4.5? Envía el informe desde Opciones > Errores Lua',
      ],
      ru: [
        'Исправлено: предметы в сумках, например квестовые или рецепты, иногда не использовались правым кликом, порой с «Действие запрещено: UNKNOWN()». Readycheck больше не вызывает функции сумок игры. Скорее всего, это касается и проблемы с рецептами, известной с 2.4.3',
        'Ошибка осталась в 2.4.5? Пришлите отчёт из Настройки > Ошибки Lua',
      ],
      zh: [
        '已修复：背包中的物品（如任务物品或配方）有时无法右键使用，有时会出现“操作被禁止：UNKNOWN()”。Readycheck 不再调用游戏的任何背包函数。这很可能也解决了自 2.4.3 起已知的学习配方问题',
        '2.4.5 中仍然出现？请从 选项 > Lua 错误 发送报告',
      ],
    },
  },
  {
    version: '2.4.4',
    date: '2026-12-23',
    title: {
      en: 'A loot-roll window error fixed',
      de: 'Ein Fehler im Würfelfenster behoben',
      fr: 'Une erreur de la fenêtre de jet corrigée',
      es: 'Corregido un error de la ventana de tiradas',
      ru: 'Исправлена ошибка окна розыгрыша',
      zh: '修复掷骰窗口的一个错误',
    },
    items: {
      en: [
        'Fixed: a Lua error in the loot-roll window when a player changed gear while the game kept their ID hidden. Until it is shown, only that player’s upgrade percentage is missing',
        'Still a known issue: learning a recipe from your bags can show “Action forbidden: UNKNOWN()”',
      ],
      de: [
        'Behoben: ein Lua-Fehler im Würfelfenster, wenn ein Spieler Ausrüstung wechselte, während das Spiel seine ID verborgen hielt. Solange sie verborgen ist, fehlt bei diesem Spieler nur die Upgrade-Prozentangabe',
        'Weiterhin bekanntes Problem: Beim Lernen eines Rezepts aus der Tasche kann „Aktion verboten: UNKNOWN()“ erscheinen',
      ],
      fr: [
        'Corrigé : une erreur Lua dans la fenêtre de jet quand un joueur changeait d’équipement pendant que le jeu masquait son identifiant. Tant qu’il reste masqué, seul le pourcentage d’amélioration de ce joueur manque',
        'Toujours un problème connu : apprendre une recette depuis vos sacs peut afficher « Action interdite : UNKNOWN() »',
      ],
      es: [
        'Corregido: un error Lua en la ventana de tiradas cuando un jugador cambiaba de equipo mientras el juego ocultaba su ID. Mientras siga oculto, solo falta el porcentaje de mejora de ese jugador',
        'Sigue siendo un problema conocido: aprender una receta desde las bolsas puede mostrar «Acción prohibida: UNKNOWN()»',
      ],
      ru: [
        'Исправлено: ошибка Lua в окне розыгрыша, когда игрок менял снаряжение, а игра скрывала его ID. Пока ID скрыт, у этого игрока не показывается только процент улучшения',
        'Всё ещё известная проблема: при изучении рецепта из сумки может появиться «Действие запрещено: UNKNOWN()»',
      ],
      zh: [
        '已修复：当游戏隐藏某玩家的 ID 时该玩家更换装备，掷骰窗口会出现 Lua 错误。ID 隐藏期间，只是缺少该玩家的提升百分比',
        '仍是已知问题：从背包学习配方时可能出现“操作被禁止：UNKNOWN()”',
      ],
    },
  },
  {
    version: '2.4.3',
    date: '2026-12-23',
    title: {
      en: 'Clearer blocked-action errors',
      de: 'Verständlichere Fehler bei blockierten Aktionen',
      fr: 'Erreurs d’action bloquée plus claires',
      es: 'Errores de acción bloqueada más claros',
      ru: 'Понятнее ошибки заблокированных действий',
      zh: '更清楚的操作被阻止错误',
    },
    items: {
      en: [
        'Improved: “Action forbidden” and “Action blocked” entries in the error list (Options > Lua errors) now show the calls that led to them and which game values on bags and confirmation windows an addon changed. Before, they often said only “UNKNOWN()”',
        'Known issue: learning a recipe from your bags can show “Action forbidden: UNKNOWN()”. The cause is still being looked for',
      ],
      de: [
        'Verbessert: Einträge „Aktion verboten“ und „Aktion blockiert“ in der Fehlerliste (Optionen > Lua-Fehler) zeigen jetzt die Aufrufe, die dazu geführt haben, und welche Werte des Spiels an Taschen und Bestätigungsfenstern ein Addon verändert hat. Bisher stand dort oft nur „UNKNOWN()“',
        'Bekanntes Problem: Beim Lernen eines Rezepts aus der Tasche kann „Aktion verboten: UNKNOWN()“ erscheinen. Die Ursache wird noch gesucht',
      ],
      fr: [
        'Amélioré : les entrées « Action interdite » et « Action bloquée » de la liste d’erreurs (Options > Erreurs Lua) montrent désormais les appels qui y ont mené et les valeurs du jeu des sacs et fenêtres de confirmation qu’un addon a modifiées. Avant, on n’y lisait souvent que « UNKNOWN() »',
        'Problème connu : apprendre une recette depuis vos sacs peut afficher « Action interdite : UNKNOWN() ». La cause est encore recherchée',
      ],
      es: [
        'Mejorado: las entradas «Acción prohibida» y «Acción bloqueada» de la lista de errores (Opciones > Errores Lua) muestran ahora las llamadas que las causaron y qué valores del juego en bolsas y ventanas de confirmación cambió un addon. Antes solían decir solo «UNKNOWN()»',
        'Problema conocido: aprender una receta desde las bolsas puede mostrar «Acción prohibida: UNKNOWN()». Aún se busca la causa',
      ],
      ru: [
        'Улучшено: записи «Действие запрещено» и «Действие заблокировано» в списке ошибок (Настройки > Ошибки Lua) теперь показывают вызовы, которые к ним привели, и какие значения игры у сумок и окон подтверждения изменил аддон. Раньше там часто было только «UNKNOWN()»',
        'Известная проблема: при изучении рецепта из сумки может появиться «Действие запрещено: UNKNOWN()». Причину ещё ищем',
      ],
      zh: [
        '改进：错误列表（选项 > Lua 错误）中的“操作被禁止”和“操作被阻止”条目现在会显示导致它们的调用，以及某个插件改动了背包和确认窗口上的哪些游戏数值。以前往往只显示“UNKNOWN()”',
        '已知问题：从背包学习配方时可能出现“操作被禁止：UNKNOWN()”。原因仍在查找中',
      ],
    },
  },
  {
    version: '2.4.2',
    date: '2026-12-22',
    title: {
      en: 'Right-click works again in groups',
      de: 'Rechtsklick in Gruppen wieder zuverlässig',
      fr: 'Le clic droit refonctionne en groupe',
      es: 'El clic derecho vuelve a funcionar en grupo',
      ru: 'Правый клик в группе снова работает',
      zh: '队伍中右键恢复正常',
    },
    items: {
      en: [
        'Fixed: in groups, right-clicks in the lower middle of the screen could stop working (no looting, no turning the camera), a little more with every loot roll, until a /reload. Affected 2.2.0 to 2.4.1',
      ],
      de: [
        'Behoben: In Gruppen konnten Rechtsklicks in der unteren Bildschirmmitte ausfallen (kein Looten, kein Drehen der Kamera), mit jedem Beutewurf etwas mehr, bis zu einem /reload. Betraf 2.2.0 bis 2.4.1',
      ],
      fr: [
        'Corrigé : en groupe, les clics droits en bas au centre de l’écran pouvaient ne plus marcher (pas de butin, pas de rotation de la caméra), un peu plus à chaque jet de butin, jusqu’à un /reload. Concernait 2.2.0 à 2.4.1',
      ],
      es: [
        'Corregido: en grupo, los clics derechos en la parte inferior central de la pantalla podían dejar de funcionar (sin despojar, sin girar la cámara), un poco más con cada tirada de botín, hasta un /reload. Afectaba de 2.2.0 a 2.4.1',
      ],
      ru: [
        'Исправлено: в группе правый клик внизу по центру экрана мог переставать работать (нельзя собрать добычу или повернуть камеру), всё сильнее с каждым розыгрышем добычи, до /reload. Затрагивало версии 2.2.0–2.4.1',
      ],
      zh: [
        '已修复：在队伍中，屏幕下方中部的右键点击可能失效（无法拾取、无法转动镜头），每次拾取掷骰后更严重，直到 /reload。影响 2.2.0 至 2.4.1',
      ],
    },
  },
  {
    version: '2.4.1',
    date: '2026-12-22',
    title: {
      en: 'Using items from your bags',
      de: 'Gegenstände aus den Taschen benutzen',
      fr: 'Utiliser les objets de vos sacs',
      es: 'Usar objetos de tus bolsas',
      ru: 'Предметы из сумок снова используются',
      zh: '使用背包中的物品',
    },
    items: {
      en: [
        'Fixed: after opening bags with a click on the panel, the game could refuse to use items from them. The panel now opens them through the game’s bag buttons; in combat, bags open only with their key',
        'Fixed: grey items are sold only through the merchant’s sell-junk button',
      ],
      de: [
        'Behoben: Nach dem Öffnen der Taschen per Klick im Panel konnte das Spiel das Benutzen von Gegenständen daraus verweigern. Das Panel öffnet sie jetzt über die Taschenknöpfe des Spiels; im Kampf gehen sie nur über ihre Taste auf',
        'Behoben: Graue Gegenstände werden nur noch über den Plunder-Verkauf des Händlers verkauft',
      ],
      fr: [
        'Corrigé : après l’ouverture des sacs d’un clic sur le panneau, le jeu pouvait refuser l’utilisation de leurs objets. Le panneau les ouvre désormais par les boutons de sac du jeu ; en combat, ils ne s’ouvrent qu’avec leur touche',
        'Corrigé : les objets gris ne sont vendus que par le bouton de vente des camelotes du marchand',
      ],
      es: [
        'Corregido: tras abrir las bolsas con un clic en el panel, el juego podía impedir usar sus objetos. El panel las abre ahora con los botones de bolsa del juego; en combate solo se abren con su tecla',
        'Corregido: los objetos grises solo se venden con el botón de vender basura del comerciante',
      ],
      ru: [
        'Исправлено: после открытия сумок щелчком по панели игра могла не давать использовать предметы из них. Теперь панель открывает их через кнопки сумок игры; в бою сумки открываются только своей клавишей',
        'Исправлено: серые предметы продаются только кнопкой продажи хлама у торговца',
      ],
      zh: [
        '已修复：在面板上点击打开背包后，游戏可能拒绝使用其中的物品。面板现在通过游戏的背包按钮打开背包；战斗中只能用其按键打开',
        '已修复：灰色物品只通过商人的出售垃圾功能出售',
      ],
    },
  },
  {
    version: '2.4.0',
    date: '2026-12-22',
    title: {
      en: 'The pet’s level at its bar',
      de: 'Die Stufe des Begleiters an seiner Leiste',
      fr: 'Le niveau du familier sur sa barre',
      es: 'El nivel de la mascota en su barra',
      ru: 'Уровень питомца на его полосе',
      zh: '宠物等级显示在宠物条上',
    },
    items: {
      en: [
        'Hunters: the pet bar shows your pet’s level, beside or on the bar, or off',
        '“Abandoned together” is no longer beta',
      ],
      de: [
        'Jäger: die Begleiter-Leiste zeigt die Stufe des Begleiters, neben oder auf der Leiste oder aus',
        '„Gemeinsam abbrechen“ ist keine Beta mehr',
      ],
      fr: [
        'Chasseurs : la barre du familier affiche son niveau, à côté ou sur la barre, ou désactivé',
        '« Abandonner ensemble » n’est plus en bêta',
      ],
      es: [
        'Cazadores: la barra de mascota muestra su nivel, junto a la barra, sobre ella o desactivado',
        '«Abandonar juntos» ya no está en beta',
      ],
      ru: [
        'Охотники: полоса питомца показывает его уровень — рядом с полосой, на ней или выключено',
        '«Отменять вместе» больше не бета',
      ],
      zh: [
        '猎人：宠物条显示宠物等级，可在条旁、条上或关闭',
        '“一起放弃”不再是测试版',
      ],
    },
  },
  {
    version: '2.3.0',
    date: '2026-12-21',
    title: {
      en: 'What can be moved, combo points below the cast bar',
      de: 'Was sich verschieben lässt, Combo-Punkte unter der Zauberleiste',
      fr: 'Ce qui se déplace, points de combo sous la barre d’incantation',
      es: 'Qué se puede mover, puntos de combo bajo la barra de lanzamiento',
      ru: 'Что можно переместить, приёмы серии под полосой заклинаний',
      zh: '哪些可以移动，连击点位于施法条下方',
    },
    items: {
      en: [
        'Edit Mode: a small window lists what can be moved, says why if not, and changes place or on/off right there',
        'Upgrade % per player in loot rolls is now on by default',
        'Combo points sit just below the enemy’s cast bar; the nameplate preview shows the cast bar too',
        'Fixed: roll windows can always be moved in Edit Mode, before the first roll too',
        'Fixed: characters with the same first name no longer share their data',
      ],
      de: [
        'Bearbeitungsmodus: ein kleines Fenster zeigt, was sich verschieben lässt, nennt sonst den Grund und ändert Platz oder An/Aus direkt dort',
        'Verbesserung in % je Spieler beim Würfeln ist jetzt standardmäßig an',
        'Combo-Punkte sitzen direkt unter der Zauberleiste des Gegners; die Vorschau zeigt die Zauberleiste mit',
        'Behoben: Würfelfenster lassen sich im Bearbeitungsmodus immer verschieben, auch vor dem ersten Wurf',
        'Behoben: Charaktere mit gleichem Vornamen teilen sich keine Daten mehr',
      ],
      fr: [
        'Mode Édition : une petite fenêtre liste ce qui se déplace, dit pourquoi sinon, et change l’emplacement ou l’activation sur place',
        'L’amélioration en % par joueur dans les jets de butin est activée par défaut',
        'Les points de combo sont juste sous la barre d’incantation de l’ennemi ; l’aperçu la montre aussi',
        'Corrigé : les fenêtres de jet se déplacent toujours en mode Édition, même avant le premier jet',
        'Corrigé : deux personnages au même prénom ne partagent plus leurs données',
      ],
      es: [
        'Modo de edición: una pequeña ventana muestra qué se puede mover, explica por qué si no, y cambia el lugar o lo activa allí mismo',
        'La mejora en % por jugador en las tiradas de botín está activada por defecto',
        'Los puntos de combo quedan justo bajo la barra de lanzamiento del enemigo; la vista previa también la muestra',
        'Corregido: las ventanas de tirada siempre se pueden mover en el modo de edición, también antes de la primera tirada',
        'Corregido: los personajes con el mismo nombre ya no comparten datos',
      ],
      ru: [
        'Режим редактирования: небольшое окно показывает, что можно переместить, иначе называет причину, и прямо там меняет место или включает элемент',
        'Улучшение в % для каждого игрока при розыгрыше теперь включено по умолчанию',
        'Приёмы серии теперь прямо под полосой заклинаний врага; предпросмотр показывает и её',
        'Исправлено: окна розыгрыша всегда можно переместить в режиме редактирования, даже до первого броска',
        'Исправлено: персонажи с одинаковым именем больше не делят данные',
      ],
      zh: [
        '编辑模式：一个小窗口列出哪些可以移动，不可移动时说明原因，并可直接更改位置或开关',
        '掷骰时每位玩家的提升百分比现已默认开启',
        '连击点位于敌人施法条正下方；姓名板预览也会显示施法条',
        '已修复：掷骰窗口在编辑模式中始终可以移动，即使还没有掷过骰',
        '已修复：同名角色不再共享数据',
      ],
    },
  },
  {
    version: '2.2.0',
    date: '2026-12-20',
    title: {
      en: 'Loot rolls, wealth, Lua errors and more on nameplates',
      de: 'Würfeln, Vermögen, Lua-Fehler und mehr an den Namensplaketten',
      fr: 'Jets de butin, fortune, erreurs Lua et plus sur les barres de nom',
      es: 'Tiradas de botín, patrimonio, errores Lua y más en las placas de nombre',
      ru: 'Розыгрыш добычи, состояние, ошибки Lua и больше на индикаторах',
      zh: '掷骰拾取、财富、Lua 错误以及更丰富的姓名板',
    },
    items: {
      en: [
        'Loot rolls: a Need / Greed window of our own with a list, roll history and upgrade %',
        'Wealth: your characters’ gold on this realm as a chart',
        'Fishing: one key casts and reels in',
        'Nameplates: combo points, threat in percent and a colour when an enemy is on you',
        'Druid mana in Cat and Bear Form',
        'Quick emotes: a wheel of emotes on one key',
        'Lua errors are caught and shown, ready to copy',
        'Readycheck’s frames move in the game’s Edit Mode',
        'Options with an icon bar; previews in their own window',
        'Loot optimizer: dual spec and up-to-date weights',
        'Warnings on a mount too; several fixes',
      ],
      de: [
        'Würfeln: eigenes Bedarf/Gier-Fenster mit Liste, Wurfverlauf und Verbesserung in %',
        'Vermögen: das Gold deiner Charaktere auf diesem Realm als Diagramm',
        'Angeln: eine Taste wirft aus und holt ein',
        'Namensplaketten: Combo-Punkte, Bedrohung in Prozent und Farbe, wenn ein Gegner auf dir ist',
        'Druiden-Mana in Katzen- und Bärengestalt',
        'Quick-Emotes: ein Emote-Rad auf einer Taste',
        'Lua-Fehler werden eingefangen und zum Kopieren angezeigt',
        'Die Rahmen von Readycheck verschieben sich im Bearbeitungsmodus des Spiels',
        'Optionen mit Symbolleiste; Vorschauen im eigenen Fenster',
        'Loot-Optimierer: Dual-Spec und aktuelle Gewichte',
        'Warnungen auch auf dem Reittier; mehrere Fehler behoben',
      ],
      fr: [
        'Jets de butin : une fenêtre Besoin / Cupidité à nous, avec liste, historique et amélioration en %',
        'Fortune : l’or de vos personnages sur ce royaume en graphique',
        'Pêche : une touche lance et ramène la ligne',
        'Barres de nom : points de combo, menace en pourcentage et une couleur quand un ennemi vous cible',
        'Mana du druide en forme de félin et d’ours',
        'Emotes rapides : une roue d’emotes sur une touche',
        'Les erreurs Lua sont capturées et affichées, prêtes à copier',
        'Les cadres de Readycheck se déplacent dans le mode Édition du jeu',
        'Options avec barre d’icônes ; aperçus dans leur propre fenêtre',
        'Optimiseur de butin : double spécialisation et pondérations à jour',
        'Alertes aussi sur une monture ; plusieurs corrections',
      ],
      es: [
        'Tiradas de botín: una ventana propia de Necesidad / Codicia con lista, historial y mejora en %',
        'Patrimonio: el oro de tus personajes en este reino en un gráfico',
        'Pesca: una tecla lanza y recoge',
        'Placas de nombre: puntos de combo, amenaza en porcentaje y un color cuando un enemigo va a por ti',
        'Maná de druida en forma felina y de oso',
        'Emotes rápidos: una rueda de emotes en una tecla',
        'Los errores Lua se capturan y se muestran, listos para copiar',
        'Los marcos de Readycheck se mueven en el modo de edición del juego',
        'Opciones con barra de iconos; vistas previas en su propia ventana',
        'Optimizador de botín: doble especialización y pesos actualizados',
        'Avisos también en montura; varias correcciones',
      ],
      ru: [
        'Розыгрыш добычи: своё окно «Нужно / Не откажусь» со списком, историей и улучшением в %',
        'Состояние: золото ваших персонажей в этом мире на графике',
        'Рыбалка: одна клавиша забрасывает и вытаскивает',
        'Индикаторы: приёмы серии, угроза в процентах и цвет, когда враг атакует вас',
        'Мана друида в облике кошки и медведя',
        'Быстрые эмоции: круг эмоций на одной клавише',
        'Ошибки Lua перехватываются и показываются для копирования',
        'Рамки Readycheck перемещаются в режиме редактирования игры',
        'Настройки с панелью значков; предпросмотр в отдельном окне',
        'Оптимизатор добычи: двойная специализация и актуальные веса',
        'Предупреждения и верхом; несколько исправлений',
      ],
      zh: [
        '掷骰拾取：自有的需求/贪婪窗口，带列表、掷骰记录和提升百分比',
        '财富：以图表显示你在本服务器角色的金币',
        '钓鱼：一个按键抛竿和收竿',
        '姓名板：连击点、百分比威胁值，以及敌人攻击你时的颜色',
        '猎豹和熊形态下的德鲁伊法力',
        '快捷表情：一个按键呼出表情轮盘',
        '捕获并显示 Lua 错误，可直接复制',
        'Readycheck 的框体可在游戏的编辑模式中移动',
        '带图标栏的设置；预览在独立窗口中',
        '拾取优化：双天赋和最新权重',
        '骑乘时也显示提醒；多项修复',
      ],
    },
  },
  {
    version: '2.1.2',
    date: '2026-12-13',
    title: {
      en: 'New characters on the right realm',
      de: 'Neue Charaktere auf dem richtigen Realm',
      fr: 'Les nouveaux personnages sur le bon royaume',
      es: 'Los personajes nuevos en el reino correcto',
      ru: 'Новые персонажи в правильном мире',
      zh: '新角色归入正确的服务器',
    },
    items: {
      en: [
        'Fixed: a new character no longer lands under no realm (the game lately does not tell the realm’s name) and so goes missing from the gold overview and the mail list; Readycheck learns each realm from the characters it already knows, by the server they play on',
        'A character still under “Realm unknown” gets a button per realm under General › Characters, such as “To PvP”, to put it where it belongs',
      ],
      de: [
        'Behoben: Ein neuer Charakter landet nicht mehr ohne Realm (das Spiel nennt den Realm-Namen zurzeit nicht) und fehlt damit nicht mehr in Gold-Übersicht und Post-Liste; Readycheck lernt jeden Realm über die Server-Nummer der Charaktere, die es schon kennt',
        'Steht ein Charakter trotzdem unter „Realm unbekannt“, ordnet ihn unter Allgemein › Charaktere ein Knopf je Realm zu, etwa „Zu PvP“',
      ],
      fr: [
        'Corrigé : un nouveau personnage n’arrive plus sans royaume (le jeu n’indique plus son nom en ce moment) et ne manque donc plus dans l’aperçu de l’or ni dans la liste du courrier ; Readycheck apprend chaque royaume grâce au serveur des personnages qu’il connaît déjà',
        'Un personnage resté sous « Royaume inconnu » reçoit sous Général › Personnages un bouton par royaume, comme « Vers PvP », pour le ranger au bon endroit',
      ],
      es: [
        'Corregido: un personaje nuevo ya no queda sin reino (el juego no indica ahora su nombre) y ya no falta en el resumen de oro ni en la lista del correo; Readycheck aprende cada reino por el servidor de los personajes que ya conoce',
        'Un personaje que siga en «Reino desconocido» recibe en General › Personajes un botón por reino, como «A PvP», para asignarlo al correcto',
      ],
      ru: [
        'Исправлено: новый персонаж больше не остаётся без мира (игра сейчас не сообщает его название) и не пропадает из обзора золота и списка почты; Readycheck узнаёт каждый мир по серверу уже известных персонажей',
        'Если персонаж всё же остался в «Мир неизвестен», в разделе «Общие» › «Персонажи» есть кнопка для каждого мира, например «В PvP», чтобы указать нужный',
      ],
      zh: [
        '已修复：新角色不再没有服务器（游戏目前不提供服务器名称），因此不会再从金币总览和邮件列表中消失；Readycheck 会根据已知角色所在的服务器识别每个服务器',
        '若角色仍显示为“服务器未知”，可在“常规 › 角色”中用每个服务器对应的按钮（如“移至 PvP”）将其归入正确的服务器',
      ],
    },
  },
  {
    version: '2.1.1',
    date: '2026-12-13',
    title: {
      en: 'Group numbers kept up to date',
      de: 'Gruppenzahlen bleiben aktuell',
      fr: 'Les chiffres du groupe restent à jour',
      es: 'Las cifras del grupo se mantienen al día',
      ru: 'Цифры группы снова актуальны',
      zh: '队伍进度数字保持最新',
    },
    items: {
      en: [
        'Fixed: in Questing together, the group’s progress numbers no longer stay behind, for the leader and the members alike',
        'Readycheck keeps to the server’s limit for addon messages, sends only the newest progress of a quest and puts the group’s messages before enemy-radar sightings; a member whose list no longer matches is asked again after half a minute at most',
      ],
      de: [
        'Behoben: In „Zusammen questen“ bleiben die Fortschrittszahlen der Gruppe nicht mehr stehen, beim Leiter wie bei den Mitgliedern',
        'Readycheck hält das Server-Limit für Addon-Nachrichten ein, sendet je Quest nur den neuesten Fortschritt und schickt Gruppen-Nachrichten vor Feindradar-Sichtungen; passt die Liste eines Mitglieds nicht mehr, wird nach spätestens einer halben Minute neu abgeglichen',
      ],
      fr: [
        'Corrigé : dans Quêtes en groupe, les chiffres de progression du groupe ne restent plus figés, pour le chef comme pour les membres',
        'Readycheck respecte la limite du serveur pour les messages d’addon, n’envoie que la dernière progression d’une quête et fait passer les messages du groupe avant les repérages du radar ; si la liste d’un membre ne correspond plus, elle est redemandée au bout d’une demi-minute au plus',
      ],
      es: [
        'Corregido: en Misiones en grupo, las cifras de progreso del grupo ya no se quedan atrás, ni para el líder ni para los miembros',
        'Readycheck respeta el límite del servidor para los mensajes de addon, envía solo el progreso más reciente de cada misión y antepone los mensajes del grupo a los avistamientos del radar; si la lista de un miembro ya no coincide, se vuelve a pedir en medio minuto como máximo',
      ],
      ru: [
        'Исправлено: в «Заданиях вместе» цифры прогресса группы больше не застревают — ни у лидера, ни у участников',
        'Readycheck соблюдает лимит сервера на сообщения аддонов, отправляет только последний прогресс задания и ставит сообщения группы перед обнаружениями радара; если список участника больше не совпадает, он запрашивается заново не позже чем через полминуты',
      ],
      zh: [
        '已修复：在“组队任务”中，队伍的进度数字不再停滞，队长和队员都是如此',
        'Readycheck 遵守服务器对插件消息的限制，每个任务只发送最新进度，并让队伍消息优先于敌人雷达发现；若某位队员的列表不再一致，最多半分钟后重新同步',
      ],
    },
  },
  {
    version: '2.1.0',
    date: '2026-12-13',
    title: {
      en: 'Abandoned together (Beta)',
      de: 'Gemeinsam abbrechen (Beta)',
      fr: 'Abandonner ensemble (Bêta)',
      es: 'Abandonar juntos (Beta)',
      ru: 'Отменять вместе (Бета)',
      zh: '一起放弃（测试版）',
    },
    items: {
      en: [
        'When the group leader abandons a quest in the quest log, the members using Readycheck abandon it too, if they have it',
        'Each member chooses under Questing together › Sharing: “Ask” (default, a window with “Abandon quest” and “Keep”), “Abandon” (at once, after a fight) or “Keep”; if the game does not let the addon abandon it, the window appears',
        'The leader can switch the sending off: “Abandoning as leader abandons for the group”',
      ],
      de: [
        'Bricht der Gruppenleiter im Questlog eine Quest ab, brechen die Mitglieder mit Readycheck sie ebenfalls ab, sofern sie sie haben',
        'Jedes Mitglied wählt unter Zusammen questen › Teilen: „Fragen“ (Standard, ein Fenster mit „Quest abbrechen“ und „Behalten“), „Abbrechen“ (sofort, nach einem Kampf) oder „Behalten“; lässt das Spiel das Addon nicht selbst abbrechen, erscheint das Fenster',
        'Der Leiter kann das Senden abschalten: „Abbrechen als Leiter bricht für die Gruppe ab“',
      ],
      fr: [
        'Quand le chef du groupe abandonne une quête dans le journal, les membres utilisant Readycheck l’abandonnent aussi, s’ils l’ont',
        'Chaque membre choisit dans Quêtes en groupe › Partage : « Demander » (par défaut, une fenêtre avec « Abandonner » et « Garder »), « Abandonner » (aussitôt, après un combat) ou « Garder » ; si le jeu ne laisse pas l’addon l’abandonner, la fenêtre apparaît',
        'Le chef peut couper l’envoi : « Abandonner en tant que chef abandonne pour le groupe »',
      ],
      es: [
        'Cuando el líder del grupo abandona una misión en el registro, los miembros con Readycheck también la abandonan, si la tienen',
        'Cada miembro elige en Misiones en grupo › Compartir: «Preguntar» (por defecto, una ventana con «Abandonar» y «Conservar»), «Abandonar» (al instante, tras un combate) o «Conservar»; si el juego no deja que el addon la abandone, aparece la ventana',
        'El líder puede desactivar el envío: «Abandonar como líder abandona para el grupo»',
      ],
      ru: [
        'Когда лидер группы отменяет задание в журнале, участники с Readycheck тоже его отменяют, если оно у них есть',
        'Каждый участник выбирает в разделе «Задания вместе» › «Передача»: «Спросить» (по умолчанию, окно с кнопками «Отменить» и «Оставить»), «Отменить» (сразу, после боя) или «Оставить»; если игра не позволит аддону отменить задание, появится окно',
        'Лидер может отключить отправку: «Отказ лидера отменяет задание у группы»',
      ],
      zh: [
        '队长在任务日志中放弃任务时，使用 Readycheck 的队员如果也有该任务，也会放弃',
        '每位队员在“组队任务 › 共享”中选择：“询问”（默认，弹出带“放弃任务”和“保留”的窗口）、“放弃”（立即，战斗后）或“保留”；若游戏不允许插件放弃，则弹出窗口',
        '队长可以关闭发送：“队长放弃任务时全队放弃”',
      ],
    },
  },
  {
    version: '2.0.1',
    date: '2026-12-12',
    title: {
      en: 'Map error in combat fixed',
      de: 'Kartenfehler im Kampf behoben',
      fr: 'Erreur de la carte en combat corrigée',
      es: 'Corregido el error del mapa en combate',
      ru: 'Исправлена ошибка карты в бою',
      zh: '修复战斗中的地图错误',
    },
    items: {
      en: ['Fixed: the world map no longer shows the error “SetPassThroughButtons” in a fight; the group’s quests are now tracked and focused in the game only after the fight'],
      de: ['Behoben: Die Weltkarte zeigt im Kampf nicht mehr die Fehlermeldung „SetPassThroughButtons“; die Gruppen-Quests werden im Spiel erst nach dem Kampf verfolgt und fokussiert'],
      fr: ['Corrigé : la carte du monde n’affiche plus l’erreur « SetPassThroughButtons » en combat ; les quêtes du groupe ne sont suivies et mises en avant dans le jeu qu’après le combat'],
      es: ['Corregido: el mapa del mundo ya no muestra el error «SetPassThroughButtons» en combate; las misiones del grupo se siguen y se enfocan en el juego solo después del combate'],
      ru: ['Исправлено: карта мира больше не выдаёт ошибку «SetPassThroughButtons» в бою; задания группы отслеживаются и выбираются в игре только после боя'],
      zh: ['已修复：战斗中世界地图不再出现“SetPassThroughButtons”错误；队伍任务改为在战斗结束后才在游戏中追踪并设为焦点'],
    },
  },
  {
    version: '2.0.0',
    date: '2026-12-12',
    title: {
      en: 'New name, proc alerts, a short setup tour, quest comparison, the group’s quests on the map, ignored loot',
      de: 'Neuer Name, Proc-Anzeige, kurze Einrichtungstour, Quest-Abgleich, Gruppen-Quests auf der Karte, ignorierter Loot',
      fr: 'Nouveau nom, alertes de proc, courte visite de configuration, comparaison des quêtes, les quêtes du groupe sur la carte, butin ignoré',
      es: 'Nuevo nombre, avisos de proc, breve recorrido de configuración, comparación de misiones, misiones del grupo en el mapa, botín ignorado',
      ru: 'Новое имя, оповещения о проках, короткий тур настройки, сравнение заданий, задания группы на карте, игнорируемая добыча',
      zh: '新名称、触发提示、简短设置导览、任务对比、地图上的队伍任务、忽略的战利品',
    },
    items: {
      en: [
        'New name and a colour scheme “Readycheck” in night blue and gold; settings and /fqp stay as they are',
        'Proc alerts for every class: the game’s proc art around your character, in combat too, set up as one tile per proc; Maelstrom Weapon builds up per stack; warnings can show in the panel too, with an icon and a red count',
        'A short setup tour on first start: six topics with presets (Lean, Recommended, Everything on); options open on a page for your class, and an update window shows the news with screenshots',
        'Quest comparison: who in the group has which quest, with progress; a click shares a quest with everyone who lacks it',
        'The group’s quests: a golden marker on the world map, tracked in the game with the top one showing its way, shared at once when accepted, quest items to use right in the group window, and “Track for the group” and “Share for the group” buttons in the quest log',
        'Ignored loot: items on your list stay on the corpse or are picked up, to delete with one click; in a group, a dead enemy’s tooltip shows who may loot it',
        'Fixed: “Wanted” quests count as shareable, sturdier group sync, fewer taint errors, proc art no longer flickers in combat; “Better gear” offers mail and plate only once learned from the class trainer at level 40',
      ],
      de: [
        'Neuer Name und Farbschema „Readycheck“ in Nachtblau und Gold; Einstellungen und /fqp bleiben, wie sie sind',
        'Proc-Anzeige für alle Klassen: die Proc-Grafik des Spiels um deine Figur, auch im Kampf, eingerichtet als Kachel pro Proc; Waffe des Mahlstroms baut sich pro Stapel auf; Warnungen auch im Panel, mit Symbol und roter Zahl',
        'Kurze Einrichtungstour beim ersten Start: sechs Themen mit Vorlagen (Schlicht, Empfohlen, Alles an); die Optionen öffnen mit einer Seite für deine Klasse, ein Update-Fenster zeigt die Neuerungen mit Screenshots',
        'Quest-Abgleich: wer in der Gruppe welche Quest hat, mit Fortschritt; ein Klick teilt eine Quest mit allen, denen sie fehlt',
        'Gruppen-Quests: goldene Markierung auf der Weltkarte, im Spiel verfolgt (die oberste zeigt ihren Weg) beim Annehmen sofort geteilt, Quest-Gegenstände zum Benutzen direkt im Gruppenfenster, und die Knöpfe „Für die Gruppe verfolgen“ und „Für die Gruppe teilen“ im Questlog',
        'Ignorierter Loot: Gegenstände auf deiner Liste bleiben beim Gegner liegen oder werden aufgehoben, zum Löschen per Klick; in der Gruppe zeigt der Tooltip eines toten Gegners, wer plündern darf',
        'Behoben: „Gesucht“-Quests gelten als teilbar, robustere Gruppen-Synchronisation, weniger Taint-Fehler, Proc-Grafiken flackern im Kampf nicht mehr; „Bessere Ausrüstung“ bietet Schwere Rüstung und Platte erst an, wenn sie mit Stufe 40 beim Klassenlehrer gelernt sind',
      ],
      fr: [
        'Nouveau nom et jeu de couleurs « Readycheck » en bleu nuit et or ; les réglages et /fqp restent tels quels',
        'Alertes de proc pour toutes les classes : l’art de proc du jeu autour de votre personnage, aussi en combat, réglées par une tuile par proc ; Arme du Maelström se construit à chaque cumul ; les alertes peuvent aussi s’afficher dans le panneau, avec une icône et un nombre rouge',
        'Courte visite de configuration au premier lancement : six thèmes avec des préréglages (Sobre, Recommandé, Tout activé) ; les options s’ouvrent sur une page pour votre classe, une fenêtre de mise à jour montre les nouveautés en images',
        'Comparaison des quêtes : qui a quelle quête dans le groupe, avec la progression ; un clic partage une quête avec ceux à qui elle manque',
        'Les quêtes du groupe : un repère doré sur la carte du monde, suivies dans le jeu (celle du haut indique son chemin) partagées dès qu’on les accepte, les objets de quête à utiliser dans la fenêtre du groupe, et les boutons « Suivre pour le groupe » et « Partager pour le groupe » dans le journal',
        'Butin ignoré : les objets de votre liste restent sur le cadavre ou sont ramassés, à supprimer d’un clic ; en groupe, l’infobulle d’un ennemi mort montre qui peut le piller',
        'Corrigé : des quêtes partageables n’apparaissent plus comme non partageables, synchronisation du groupe plus fiable, moins d’erreurs de taint, l’art de proc ne clignote plus en combat ; « Meilleur équipement » ne propose les mailles et les plaques qu’une fois apprises auprès du maître de classe au niveau 40',
      ],
      es: [
        'Nuevo nombre y esquema de colores «Readycheck» en azul noche y oro; los ajustes y /fqp siguen igual',
        'Avisos de proc para todas las clases: el arte de proc del juego alrededor de tu personaje, también en combate, con un mosaico por proc; Arma vorágine se construye con cada acumulación; los avisos también pueden mostrarse en la barra, con un icono y un número rojo',
        'Breve recorrido de configuración al primer inicio: seis temas con ajustes predefinidos (Sencillo, Recomendado, Todo activado); las opciones se abren en una página para tu clase y una ventana de actualización muestra las novedades con capturas',
        'Comparación de misiones: quién del grupo tiene cada misión, con su progreso; un clic comparte una misión con quienes no la tienen',
        'Las misiones del grupo: un marcador dorado en el mapa del mundo, seguidas en el juego (la de arriba muestra su camino) compartidas al aceptarlas, objetos de misión para usar en la ventana del grupo, y los botones «Seguir para el grupo» y «Compartir para el grupo» en el registro',
        'Botín ignorado: los objetos de tu lista se quedan en el cadáver o se recogen para borrarlos con un clic; en grupo, la descripción de un enemigo muerto muestra quién puede saquearlo',
        'Corregido: misiones compartibles ya no aparecen como no compartibles, sincronización del grupo más fiable, menos errores de taint, el arte de proc ya no parpadea en combate; «Mejor equipo» solo ofrece malla y placas una vez aprendidas con el instructor de clase al nivel 40',
      ],
      ru: [
        'Новое имя и цветовая схема «Readycheck» в ночном синем и золоте; ваши настройки и /fqp сохраняются',
        'Оповещения о проках для всех классов: графика проков игры вокруг персонажа, и в бою тоже, по плитке на каждый прок; Оружие Водоворота нарастает с каждым зарядом; предупреждения теперь и на панели – значок с красным числом',
        'Короткий тур настройки при первом запуске: шесть тем с наборами (Минимум, Рекомендуется, Всё включено); настройки открываются со страницы для вашего класса, окно обновления показывает новое со снимками',
        'Сравнение заданий: у кого в группе какое задание и с каким прогрессом; щелчок делится заданием со всеми, у кого его нет',
        'Задания группы: золотой маркер на карте мира, отслеживание в игре (верхнее показывает путь) мгновенная передача принятых заданий, предметы заданий прямо в окне группы и кнопки «Отслеживать для группы» и «Поделиться с группой» в журнале',
        'Игнорируемая добыча: предметы из вашего списка остаются на трупе или подбираются, чтобы удалить их одним щелчком; в группе подсказка убитого врага показывает, кто может его обыскать',
        'Исправлено: задания, которыми можно поделиться, больше не помечаются как недоступные, синхронизация группы надёжнее, меньше ошибок taint, графика проков больше не мерцает в бою; «Лучшее снаряжение» предлагает кольчугу и латы, только когда они изучены у учителя класса на 40-м уровне',
      ],
      zh: [
        '新名称和“Readycheck”配色方案（夜蓝与金色）；设置和 /fqp 保持不变',
        '全职业触发提示：游戏自带的触发图案在角色周围亮起，战斗中同样有效，每个触发效果一个图块；漩涡武器随层数逐步显现；提醒也可显示在面板中，带图标和红色数字',
        '首次启动时的简短设置导览：六个主题并提供预设（简洁、推荐、全部开启）；设置以你职业的页面打开，更新窗口用截图展示新内容',
        '任务对比：队伍中谁有哪个任务及其进度；点击即可将任务共享给缺少的人',
        '队伍任务：世界地图上的金色标记、在游戏中追踪（最上方的任务显示路线），接受后立即共享、队伍窗口中可直接使用的任务物品，以及任务日志中的“为队伍追踪”和“为队伍共享”按钮',
        '忽略的战利品：列表中的物品留在尸体上，或拾取后一键删除；组队时，死亡敌人的鼠标提示会显示谁可以拾取',
        '修复：可共享的任务不再显示为不可共享，队伍同步更稳定，污染（taint）错误更少，触发图案在战斗中不再闪烁；“更好的装备”只有在 40 级向职业训练师学会锁甲和板甲后才会推荐它们',
      ],
    },
  },
  {
    version: '1.8.8',
    date: '2026-12-05',
    title: { en: 'Map fix', de: 'Kartenfix', fr: 'Correctif de la carte', es: 'Arreglo del mapa', ru: 'Исправление карты', zh: '地图修复' },
    items: {
      en: [
        'The world map stays fully usable after opening it from the panel or from “Questing together”',
        'A click on a quest title opens the quest log with that quest selected',
      ],
      de: [
        'Die Weltkarte bleibt voll bedienbar, wenn du sie aus dem Panel oder aus „Zusammen questen“ öffnest',
        'Ein Klick auf einen Questtitel öffnet das Questlog mit dieser Quest',
      ],
      fr: [
        'La carte du monde reste pleinement utilisable après l’avoir ouverte depuis la barre ou les « Quêtes en groupe »',
        'Un clic sur le titre d’une quête ouvre le journal des quêtes sur celle-ci',
      ],
      es: [
        'El mapa del mundo sigue funcionando por completo al abrirlo desde la barra o desde «Misiones en grupo»',
        'Un clic en el título de una misión abre el registro de misiones con ella seleccionada',
      ],
      ru: [
        'Карта мира полностью работает после открытия с панели или из «Заданий вместе»',
        'Клик по названию задания открывает журнал заданий на этом задании',
      ],
      zh: ['从面板或“组队任务”打开世界地图后，地图可以正常使用', '点击任务标题会打开任务日志并选中该任务'],
    },
  },
  {
    version: '1.8.7',
    date: '2026-12-05',
    title: {
      en: 'Quest suggestions, sleeping bag and ammo warnings',
      de: 'Questvorschläge, Schlafsack- und Munitionswarnung',
      fr: 'Suggestions de quêtes, alertes de sac de couchage et de munitions',
      es: 'Sugerencias de misiones, avisos de saco de dormir y munición',
      ru: 'Предложения заданий, предупреждения о спальнике и боеприпасах',
      zh: '任务建议、睡袋和弹药提醒',
    },
    items: {
      en: [
        '“Questing together” can now sit in place of the game’s quest objectives, in their look',
        'Everyone in the group can suggest quests; the leader accepts or declines them',
        'A warning when the sleeping bag’s buff is missing or about to run out',
        'A hunter in your group low on ammo? Everyone hears a sound and sees a note',
      ],
      de: [
        '„Zusammen questen“ kann jetzt an der Stelle der Questziele des Spiels stehen, in deren Look',
        'Alle in der Gruppe können Quests vorschlagen, die Gruppenleitung nimmt sie an oder lehnt ab',
        'Warnung, wenn der Buff des Schlafsacks fehlt oder bald ausläuft',
        'Jäger in der Gruppe knapp an Munition? Alle hören einen Ton und sehen einen Hinweis',
      ],
      fr: [
        'Les « Quêtes en groupe » peuvent désormais remplacer les objectifs de quête du jeu, dans leur style',
        'Tout le groupe peut proposer des quêtes ; le chef les accepte ou les refuse',
        'Une alerte quand le buff du sac de couchage manque ou va expirer',
        'Un chasseur du groupe à court de munitions ? Tout le monde entend un son et voit une note',
      ],
      es: [
        '«Misiones en grupo» puede ocupar ahora el lugar de los objetivos de misión del juego, con su estilo',
        'Todo el grupo puede sugerir misiones; el líder las acepta o las rechaza',
        'Un aviso cuando falta el beneficio del saco de dormir o está a punto de acabar',
        '¿Un cazador del grupo con poca munición? Todos oyen un sonido y ven una nota',
      ],
      ru: [
        '«Задания вместе» теперь могут стоять на месте целей заданий игры, в их стиле',
        'Любой в группе может предложить задание; лидер принимает или отклоняет его',
        'Предупреждение, если баффа спального мешка нет или он скоро закончится',
        'У охотника в группе кончаются боеприпасы? Все услышат звук и увидят заметку',
      ],
      zh: [
        '“组队任务”现在可以替代游戏的任务目标，并采用其外观',
        '队伍中的每个人都可以建议任务，由队长接受或拒绝',
        '睡袋增益缺失或即将结束时发出提醒',
        '队伍中的猎人弹药不足？所有人都会听到提示音并看到提示',
      ],
    },
  },
  {
    version: '1.8.6',
    date: '2026-12-03',
    title: {
      en: 'Finished quests fold away',
      de: 'Fertige Quests klappen weg',
      fr: 'Les quêtes terminées se replient',
      es: 'Las misiones terminadas se pliegan',
      ru: 'Выполненные задания сворачиваются',
      zh: '已完成的任务会自动收起',
    },
    items: {
      en: [
        'A quest everyone has done glows golden and folds out of the window a few seconds later',
        'A click on the quest title opens the quest’s details',
      ],
      de: [
        'Eine Quest, die alle erledigt haben, leuchtet golden und klappt kurz darauf aus dem Fenster',
        'Ein Klick auf den Questtitel öffnet die Details der Quest',
      ],
      fr: [
        'Une quête terminée par tous brille d’un éclat doré puis disparaît de la fenêtre quelques secondes plus tard',
        'Un clic sur le titre de la quête ouvre ses détails',
      ],
      es: [
        'Una misión que todos han completado brilla dorada y desaparece de la ventana unos segundos después',
        'Un clic en el título de la misión abre sus detalles',
      ],
      ru: [
        'Задание, выполненное всеми, светится золотом и через несколько секунд исчезает из окна',
        'Клик по названию задания открывает его подробности',
      ],
      zh: ['所有人都完成的任务会发出金色光芒，几秒后从窗口中收起', '点击任务标题可打开任务详情'],
    },
  },
  {
    version: '1.8.5',
    date: '2026-11-29',
    title: {
      en: 'Questing together: reliable progress',
      de: 'Zusammen questen: verlässlicher Fortschritt',
      fr: 'Quêtes en groupe : progression fiable',
      es: 'Misiones en grupo: progreso fiable',
      ru: 'Задания вместе: надёжный прогресс',
      zh: '组队任务：可靠的进度',
    },
    items: {
      en: [
        'Everyone’s progress is checked every minute, and lost messages are fetched again',
        'Members who are offline or don’t answer are greyed out',
        'Fewer stutters in a group: windows and lists only redraw when something changed',
      ],
      de: [
        'Der Fortschritt aller wird jede Minute abgeglichen, verlorene Nachrichten holt das Addon nach',
        'Mitglieder, die offline sind oder nicht antworten, werden ausgegraut',
        'Weniger Ruckler in der Gruppe: Fenster und Listen zeichnen nur neu, wenn sich etwas ändert',
      ],
      fr: [
        'La progression de chacun est vérifiée chaque minute, et les messages perdus sont redemandés',
        'Les membres hors ligne ou qui ne répondent pas sont grisés',
        'Moins de saccades en groupe : fenêtres et listes ne se redessinent que si quelque chose change',
      ],
      es: [
        'El progreso de todos se comprueba cada minuto y los mensajes perdidos se vuelven a pedir',
        'Los miembros desconectados o que no responden aparecen en gris',
        'Menos tirones en grupo: ventanas y listas solo se redibujan cuando algo cambia',
      ],
      ru: [
        'Прогресс всех проверяется каждую минуту, потерянные сообщения запрашиваются снова',
        'Участники не в сети или не отвечающие выделяются серым',
        'Меньше подтормаживаний в группе: окна и списки перерисовываются только при изменениях',
      ],
      zh: ['每分钟核对一次所有人的进度，丢失的消息会重新获取', '离线或无响应的成员会显示为灰色', '组队时更流畅：窗口和列表只在有变化时重绘'],
    },
  },
  {
    version: '1.8.0',
    date: '2026-11-27',
    title: {
      en: 'Questing together, enemy radar and pet XP',
      de: 'Zusammen questen, Feindradar und Begleiter-EP',
      fr: 'Quêtes en groupe, radar ennemi et XP du familier',
      es: 'Misiones en grupo, radar de enemigos y PE de mascota',
      ru: 'Задания вместе, радар врагов и опыт питомца',
      zh: '组队任务、敌人雷达和宠物经验',
    },
    items: {
      en: [
        'Questing together: the whole group’s quests and progress in one window, with group XP',
        'Enemy radar with warnings for stealth and for enemies targeting you',
        'Pet XP bar for hunters and disenchanting info in the tooltip',
        'New things are marked with the turquoise diamond in the options',
      ],
      de: [
        'Zusammen questen: Quests und Fortschritt der ganzen Gruppe in einem Fenster, mit EP der Gruppe',
        'Feindradar mit Warnungen für Verstohlenheit und für Gegner, die dich anvisieren',
        'Begleiter-Leiste für Jäger und Entzauberungs-Info im Tooltip',
        'Neues ist in den Optionen mit dem türkisen Diamanten markiert',
      ],
      fr: [
        'Quêtes en groupe : les quêtes et la progression de tout le groupe dans une fenêtre, avec l’XP du groupe',
        'Radar ennemi avec alertes pour le camouflage et pour les ennemis qui vous ciblent',
        'Barre du familier pour les chasseurs et infos de désenchantement dans l’infobulle',
        'Les nouveautés sont marquées d’un diamant turquoise dans les options',
      ],
      es: [
        'Misiones en grupo: las misiones y el progreso de todo el grupo en una ventana, con PE del grupo',
        'Radar de enemigos con avisos de sigilo y de enemigos que te seleccionan',
        'Barra de mascota para cazadores e información de desencantar en la descripción',
        'Las novedades llevan un diamante turquesa en las opciones',
      ],
      ru: [
        'Задания вместе: задания и прогресс всей группы в одном окне, с опытом группы',
        'Радар врагов с предупреждениями о незаметности и о врагах, выбравших вас целью',
        'Полоса питомца для охотников и сведения о распылении в подсказке',
        'Новое в настройках отмечено бирюзовым ромбом',
      ],
      zh: [
        '组队任务：全队的任务和进度集中在一个窗口，并显示队伍经验',
        '敌人雷达，带潜行警告和被敌人选为目标的警告',
        '猎人宠物经验条，鼠标提示中显示分解信息',
        '设置中的新内容用青绿色菱形标记',
      ],
    },
  },
  {
    version: '1.7.0',
    date: '2026-11-21',
    title: {
      en: 'Rings around the minimap',
      de: 'Ringe um die Minimap',
      fr: 'Anneaux autour de la minicarte',
      es: 'Anillos alrededor del minimapa',
      ru: 'Кольца вокруг миникарты',
      zh: '小地图周围的圆环',
    },
    items: {
      en: [
        'XP and reputation as rings around the minimap',
        'Square minimap with a border in the panel’s look',
        'New elements: tracking and whispers',
        'Options window with tabs',
      ],
      de: ['EP und Ruf als Ringe um die Minimap', 'Quadratische Minimap mit Rahmen im Look des Panels', 'Neue Elemente: Aufspüren und Flüsternachrichten', 'Optionsfenster mit Tabs'],
      fr: [
        'XP et réputation en anneaux autour de la minicarte',
        'Minicarte carrée avec une bordure dans le style du panneau',
        'Nouveaux éléments : pistage et chuchotements',
        'Fenêtre d’options avec onglets',
      ],
      es: [
        'PE y reputación como anillos alrededor del minimapa',
        'Minimapa cuadrado con borde al estilo del panel',
        'Elementos nuevos: rastreo y susurros',
        'Ventana de opciones con pestañas',
      ],
      ru: [
        'Опыт и репутация кольцами вокруг миникарты',
        'Квадратная миникарта с рамкой в стиле панели',
        'Новые элементы: отслеживание и шёпот',
        'Окно настроек с вкладками',
      ],
      zh: ['经验和声望作为小地图周围的圆环', '方形小地图，带面板风格的边框', '新元素：追踪和密语', '带标签页的设置窗口'],
    },
  },
  {
    version: '1.6.0',
    date: '2026-11-21',
    title: {
      en: 'Cast bars and warning sounds',
      de: 'Zauberleisten und Warntöne',
      fr: 'Barres d’incantation et sons d’alerte',
      es: 'Barras de lanzamiento y sonidos de aviso',
      ru: 'Полосы заклинаний и звуки предупреждений',
      zh: '施法条和警告音',
    },
    items: {
      en: ['Move or hide the cast bars of target and focus', 'Its own sound for each kind of warning'],
      de: ['Zauberleisten von Ziel und Fokus verschieben oder ausblenden', 'Eigener Warnton für jede Art von Warnung'],
      fr: ['Déplacer ou masquer les barres d’incantation de la cible et de la focalisation', 'Un son propre à chaque type d’alerte'],
      es: ['Mover u ocultar las barras de lanzamiento del objetivo y del foco', 'Un sonido propio para cada tipo de aviso'],
      ru: ['Перемещение и скрытие полос заклинаний цели и фокуса', 'Свой звук для каждого вида предупреждений'],
      zh: ['移动或隐藏目标和焦点的施法条', '每种警告都有自己的提示音'],
    },
  },
  {
    version: '1.5.0',
    date: '2026-11-16',
    title: {
      en: 'Coloured action buttons',
      de: 'Farbige Aktionsknöpfe',
      fr: 'Boutons d’action colorés',
      es: 'Botones de acción de colores',
      ru: 'Цветные кнопки действий',
      zh: '彩色动作按钮',
    },
    items: {
      en: ['State colours and cooldown numbers on the action buttons', 'Panel height, font size and notice effect adjustable'],
      de: ['Zustandsfarben und Abklingzahlen auf den Aktionsknöpfen', 'Höhe, Schriftgröße und Hinweis-Effekt des Panels einstellbar'],
      fr: ['Couleurs d’état et chiffres de recharge sur les boutons d’action', 'Hauteur, taille de police et effet d’attention du panneau réglables'],
      es: ['Colores de estado y cifras de reutilización en los botones de acción', 'Altura, tamaño de letra y efecto de aviso del panel ajustables'],
      ru: ['Цвета состояния и цифры восстановления на кнопках действий', 'Настраиваемые высота, размер шрифта и эффект привлечения внимания панели'],
      zh: ['动作按钮上的状态颜色和冷却数字', '可调整面板高度、字号和提示效果'],
    },
  },
  {
    version: '1.4.0',
    date: '2026-11-15',
    title: {
      en: 'Loot optimizer',
      de: 'Loot-Optimierer',
      fr: 'Optimiseur de butin',
      es: 'Optimizador de botín',
      ru: 'Оптимизатор добычи',
      zh: '拾取优化',
    },
    items: {
      en: ['Loot optimizer with stat weights for every class', 'Quest items keep their sparkle'],
      de: ['Loot-Optimierer mit Wertgewichtungen für jede Klasse', 'Funkeln auf Questgegenständen bleibt an'],
      fr: ['Optimiseur de butin avec des pondérations pour chaque classe', 'Les objets de quête gardent leur scintillement'],
      es: ['Optimizador de botín con pesos de atributos para cada clase', 'Los objetos de misión siguen brillando'],
      ru: ['Оптимизатор добычи с весами характеристик для каждого класса', 'Предметы для заданий снова мерцают'],
      zh: ['为每个职业提供属性权重的拾取优化', '任务物品保持闪光效果'],
    },
  },
]
