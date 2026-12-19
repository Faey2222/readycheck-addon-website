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
    version: '2.2.0',
    date: '2026-12-19', // TODO: set to the release date
    title: {
      en: 'Combo points and threat on nameplates, druid mana in forms',
      de: 'Combo-Punkte und Bedrohung an Namensplaketten, Druiden-Mana in Gestalten',
      fr: 'Points de combo et menace sur les barres de nom, mana du druide en forme',
      es: 'Puntos de combo y amenaza en placas de nombre, maná de druida en forma',
      ru: 'Приемы в серии и угроза на индикаторах, мана друида в облике',
      zh: '姓名板连击点与威胁、德鲁伊变形时的法力',
    },
    items: {
      en: [
        'Combo points on nameplates: rogues, and druids in Cat Form, see their points at the target’s health bar, in seven looks from the game’s own art: “Combo bar”, “Classic”, “Sapphire”, “Jade”, “Arcane”, “Golden runes” or “Prism”, in combat too; an enemy still holding your points after a target switch shows them fainter',
        'Threat on nameplates: your threat on every enemy in percent, in a box in the look of the level box, “Until you pull” or “Raw”, its rim in the game’s threat colour; it fills, pulses from a threshold and shows your lead while the enemy is on you, in combat too',
        'Colour while it is on you (threat tab): if you like, an enemy on you colours its health bar, violet as a warning if you are not the tank, green as a tank (group role); in combat too, shown in the preview',
        'Druid mana: in Cat and Bear Form the player frame gets a third bar with your mana, grey while too little for a shift, with a line at the shift cost',
        'Nameplates in one place: the “Quest markers” page is now “Nameplates”, with the tabs “Quest markers”, “Combo points” and “Threat” and a preview of your settings; the druid mana page has a preview too',
        'Previews in their own window: the previews for nameplates, druid mana, action bar buttons and, new, the quick emotes wheel now sit in a “Preview” window right beside the options (left if there is no room on the right); it shows only on pages with a preview, stays visible while scrolling and shows every change at once; it now also shows warnings in your chosen look (font, colour, background, icon shape, alignment) with their animation every few seconds; new previews: your enabled procs in turn with position, size, transparency, pulse and countdown; loot text lines rising and fading as set; a short made-up radar scene in a loop (enemies appear in the list, one in stealth triggers the warning, one targets you); and “Questing together” as it looks in the game, with a made-up partner, group XP and quests with objectives and counters, in your chosen look (own window or in place of the game’s objectives); on the “Done & turned in” tab the partner has turned in, the quest glows red and the reminder asks',
        'Fixed: switching the colour scheme takes effect at once instead of needing a second switch',
        'Options window with an icon bar: on the left a slim bar with the main sections Start, General, Interface, Combat, Loot, Automation, Group and Notices, beside it only the pages of the chosen one; each section remembers its last page and one with a single page shows no page list; the search now sits in the window’s header next to the title and still covers everything; the start page uses the full width: its header shows your class crest and name in class colour, below come your class’s procs as picture tiles with switch and test, class switches (such as ammo, weapon buffs, combo points, druid mana) as tiles with icon, name and on/off that toggle with a click, and tiles with icon, page and section for the jumps to other pages; the new “Combat” section holds action buttons, cast bars, nameplates, druid mana and proc alerts, the new “Loot” section the loot optimizer, loot text and looting (fast looting and sparkle, formerly under “Quests and gameplay”); the window is a little wider',
        'Lua errors (under “General”, tabs “Settings” and “Recorded errors”): every Lua error is caught, from Readycheck and from all other addons, also blocked actions, and kept across logins (up to 40, repeats counted); a sound (by default “Error tone”, for every error, only a flood of the same one stays silent), a red, pulsing sign gliding in and a small field sliding out of the panel (addon icon, name, first line) tell you at once, a click opens the recorded errors with the addon’s icon, time, count and first line, ten per page, and the full text with versions and call stack, highlighted in colour in its own “Error text” window, can be copied for sharing',
        'Warnings now show on a mount too (still hidden on a flight path, when dead and with windows open); fixed: “Questing together” hides the game’s quest tracker in a group instead of collapsing it, which ends error messages in the tracker and in edit mode',
        'Dual spec in the loot optimizer: rates every piece for two specs (automatically from your primary and secondary talents or by hand); the tooltip shows one percentage per spec, the upgrade window shows both, highlights the better spec and opens when the piece is better for at least one',
        'The loot optimizer’s stat weights are up to date with WoW Forever’s latest patches (newer simulations, tuned for raids); armor penetration and spell penetration on items now count too',
        'Quick emotes: a wheel of emotes on a key of your choice, in the look of the game’s ping wheel; hold, point, let go, or tap and click; 2 to 8 emotes out of 27, with its own options page; its key, like the radar keys, can now also be a mouse button (middle, 4, 5, wheel), with Ctrl/Alt/Shift too',
      ],
      de: [
        'Combo-Punkte an Namensplaketten: Schurken und Druiden in Katzengestalt sehen ihre Punkte an der Lebensleiste des Ziels, in sieben Optiken aus der Grafik des Spiels: „Combo-Leiste“, „Klassisch“, „Saphir“, „Jade“, „Arkan“, „Goldene Runen“ oder „Prisma“, auch im Kampf; ein Gegner, der nach einem Zielwechsel noch deine Punkte hält, zeigt sie blasser',
        'Bedrohung an Namensplaketten: deine Bedrohung auf jedem Gegner in Prozent, in einem Kästchen im Look des Stufenschilds, „Bis zum Ziehen“ oder „Roh“, mit der Bedrohungsfarbe des Spiels am Rand; es füllt sich, pulsiert ab einer Schwelle und zeigt deinen Vorsprung, solange der Gegner auf dir ist, auch im Kampf',
        'Farbe, wenn er auf dir ist (Tab Bedrohung): Auf Wunsch färbt sich die Lebensleiste eines Gegners, der auf dir ist, Violett als Warnung, wenn du nicht der Tank bist, Grün als Tank (Gruppenrolle); auch im Kampf, mit Vorschau',
        'Druiden-Mana: In Katzen- und Bärengestalt bekommt der Spielerrahmen eine dritte Leiste mit deinem Mana, grau, solange es nicht für einen Wechsel reicht, mit einer Linie bei den Gestaltwandel-Kosten',
        'Namensplaketten an einem Ort: Die Seite „Questmarker“ heißt jetzt „Namensplaketten“, mit den Tabs „Questmarker“, „Combo-Punkte“ und „Bedrohung“ und einer Vorschau deiner Einstellungen; auch die Seite für Druiden-Mana hat eine Vorschau',
        'Vorschauen im eigenen Fenster: Die Vorschauen für Namensplaketten, Druiden-Mana, Aktionsleisten-Knöpfe und, neu, das Quick-Emotes-Rad stehen jetzt in einem Fenster „Vorschau“ direkt neben den Optionen (links, wenn rechts kein Platz ist); es erscheint nur auf Seiten mit Vorschau, bleibt beim Scrollen sichtbar und zeigt jede Änderung sofort; es zeigt jetzt auch Warnungen im eingestellten Aussehen (Schrift, Farbe, Hintergrund, Icon-Form, Ausrichtung), mit ihrer Animation alle paar Sekunden; neue Vorschauen: deine eingeschalteten Procs im Wechsel, mit Position, Größe, Transparenz, Pulsieren und Countdown; Loot-Text-Zeilen, die wie eingestellt aufsteigen und verblassen; eine kurze erfundene Radar-Szene in Schleife (Gegner erscheinen in der Liste, einer in Verstohlenheit löst die Warnung aus, einer visiert dich an); und „Zusammen questen“, wie es im Spiel aussieht, mit einem erfundenen Partner, EP der Gruppe und Quests mit Zielen und Zählern, in der gewählten Darstellung (eigenes Fenster oder an der Stelle der Ziele des Spiels); im Tab „Fertig & abgegeben“ hat der Partner abgegeben, die Quest glüht rot und die Erinnerung fragt',
        'Behoben: Ein Wechsel des Farbschemas wirkt sofort, statt erst nach einem zweiten Wechsel',
        'Optionsfenster mit Icon-Leiste: links eine schmale Leiste mit den Oberpunkten Start, Allgemein, Oberfläche, Kampf, Beute, Automatik, Gruppe und Hinweise, daneben nur die Seiten des gewählten; jeder Oberpunkt merkt sich seine letzte Seite, einer mit nur einer Seite zeigt keine Seitenliste; die Suche steht jetzt oben im Kopf neben dem Titel und durchsucht weiter alles; die Startseite nutzt die volle Breite: Im Seitenkopf stehen Klassenwappen und Klassenname in Klassenfarbe, darunter die Procs deiner Klasse als Bild-Kacheln mit Schalter und Test, die Klassen-Schalter (etwa Munition, Waffenbuffs, Combo-Punkte, Druiden-Mana) als Kacheln mit Icon, Name und An/Aus, die ein Klick umschaltet, und Kacheln mit Icon, Seitenname und Bereich für die Sprünge zu anderen Seiten; der neue Oberpunkt „Kampf“ bündelt Aktionsknöpfe, Zauberleisten, Namensplaketten, Druiden-Mana und Proc-Anzeige, der neue Oberpunkt „Beute“ Loot-Optimierer, Loot-Text und Plündern (schnelles Plündern und Glitzern, vorher unter „Quests und Gameplay“); das Fenster ist etwas breiter',
        'Lua-Fehler (unter „Allgemein“, Tabs „Einstellungen“ und „Aufgezeichnete Fehler“): Jeder Lua-Fehler wird eingefangen, von Readycheck und allen anderen Addons, auch blockierte Aktionen, und bleibt über Logins erhalten (bis zu 40, gleiche gezählt); ein Ton (als Standard „Fehlerton“, bei jedem Fehler, nur eine Flut desselben Fehlers bleibt still), ein rotes, pulsierendes Zeichen, das sanft einblendet, und ein kleines Feld, das aus dem Panel aufklappt (Addon-Symbol, Name, erste Zeile), melden ihn sofort, ein Klick öffnet die aufgezeichneten Fehler mit Addon-Symbol, Zeit, Anzahl und erster Zeile, zehn pro Seite, und der ganze Text samt Versionen und Aufrufliste, farbig im eigenen Fenster „Fehlertext“, lässt sich zum Teilen kopieren',
        'Warnungen erscheinen jetzt auch auf dem Reittier (weiter ausgeblendet im Flugpfad, beim Tod und bei offenen Fenstern); behoben: „Zusammen questen“ blendet die Questanzeige des Spiels in der Gruppe aus, statt sie einzuklappen, das beendet Fehlermeldungen im Questtracker und im Bearbeitungsmodus',
        'Dual-Spec im Loot-Optimierer: bewertet jedes Teil für zwei Specs (automatisch aus primären und sekundären Talenten oder von Hand); der Tooltip zeigt je Spec eine Prozentzahl, das Upgrade-Fenster zeigt beide, hebt den besseren Spec hervor und erscheint, wenn das Teil für mindestens einen besser ist',
        'Die Wertgewichtungen des Loot-Optimierers sind auf dem Stand der neuesten Patches von WoW Forever (neuere Simulationen, auf Raids abgestimmt); Rüstungsdurchschlag und Zauberdurchschlag auf Gegenständen zählen jetzt mit',
        'Quick-Emotes: ein Rad mit Emotes auf einer frei wählbaren Taste, im Look des Ping-Rads des Spiels; halten, zeigen, loslassen oder tippen und klicken; 2 bis 8 Emotes aus 27, mit eigener Optionsseite; als Taste gehen, wie bei den Radar-Tasten, jetzt auch Maustasten (mittlere, 4, 5, Mausrad), auch mit Strg/Alt/Umschalt',
      ],
      fr: [
        'Points de combo sur les barres de nom : les voleurs, et les druides en forme de félin, voient leurs points sur la barre de vie de la cible, en sept styles tirés des graphismes du jeu : « Barre de combo », « Classique », « Saphir », « Jade », « Arcanes », « Runes dorées » ou « Prisme », aussi en combat ; un ennemi qui garde vos points après un changement de cible les affiche plus pâles',
        'Menace sur les barres de nom : votre menace sur chaque ennemi en pourcentage, dans une case au style du cadre de niveau, « Jusqu’à l’aggro » ou « Brut », bordée de la couleur de menace du jeu ; elle se remplit, clignote à partir d’un seuil et montre votre avance tant que l’ennemi est sur vous, aussi en combat',
        'Couleur quand il est sur vous (onglet Menace) : si vous le voulez, la barre de vie d’un ennemi qui est sur vous se colore, en violet comme avertissement si vous n’êtes pas le tank, en vert en tank (rôle de groupe) ; aussi en combat, avec aperçu',
        'Mana du druide : en forme de félin et d’ours, le cadre du joueur reçoit une troisième barre avec votre mana, grise tant qu’il ne suffit pas pour un changement, avec une ligne au coût du changement',
        'Les barres de nom réunies : la page « Marqueurs de quête » devient « Barres de nom », avec les onglets « Marqueurs de quête », « Points de combo » et « Menace » et un aperçu de vos réglages ; la page du mana du druide a aussi un aperçu',
        'Aperçus dans leur propre fenêtre : les aperçus des barres de nom, du mana du druide, des boutons des barres d’action et, nouveau, de la roue d’emotes rapides sont maintenant dans une fenêtre « Aperçu » juste à côté des options (à gauche s’il n’y a pas de place à droite) ; elle n’apparaît que sur les pages avec aperçu, reste visible au défilement et montre chaque changement aussitôt ; elle montre aussi les alertes dans l’apparence choisie (police, couleur, fond, forme d’icône, alignement) avec leur animation toutes les quelques secondes ; nouveaux aperçus : vos procs activés à tour de rôle, avec position, taille, transparence, pulsation et compte à rebours ; des lignes de texte de butin qui montent et s’estompent comme réglé ; une courte scène de radar inventée en boucle (des ennemis apparaissent dans la liste, l’un camouflé déclenche l’alerte, un autre vous cible) ; et « Quêtes en groupe » tel qu’il apparaît en jeu, avec un partenaire inventé, l’EXP du groupe et des quêtes avec objectifs et compteurs, dans l’affichage choisi (fenêtre propre ou à la place des objectifs du jeu) ; dans l’onglet « Fini & rendu » le partenaire a rendu, la quête rougeoie et le rappel demande',
        'Corrigé : changer de jeu de couleurs prend effet aussitôt, sans second changement',
        'Fenêtre d’options avec barre d’icônes : à gauche une fine barre avec les rubriques Accueil, Général, Interface, Combat, Butin, Automatisation, Groupe et Indications, à côté seulement les pages de la rubrique choisie ; chaque rubrique retient sa dernière page, et une rubrique d’une seule page n’affiche pas de liste ; la recherche est maintenant dans l’en-tête à côté du titre et couvre toujours tout ; la page d’accueil occupe toute la largeur : son en-tête montre l’emblème et le nom de ta classe dans sa couleur, puis viennent les procs de ta classe en tuiles illustrées avec interrupteur et test, les interrupteurs de classe (munitions, buffs d’arme, points de combo, mana du druide…) en tuiles avec icône, nom et activé/désactivé qu’un clic bascule, et des tuiles avec icône, page et rubrique pour aller vers d’autres pages ; la nouvelle rubrique « Combat » réunit boutons d’action, barres d’incantation, barres de nom, mana du druide et alertes de proc, la nouvelle rubrique « Butin » l’optimiseur de butin, le texte de butin et le ramassage (ramassage rapide et scintillement, auparavant sous « Quêtes et jeu ») ; la fenêtre est un peu plus large',
        'Erreurs Lua (sous « Général », onglets « Réglages » et « Erreurs enregistrées ») : chaque erreur Lua est capturée, de Readycheck et de tous les autres addons, y compris les actions bloquées, et gardée d’une connexion à l’autre (jusqu’à 40, répétitions comptées) ; un son (par défaut « Son d’erreur », à chaque erreur, seule une avalanche de la même erreur reste silencieuse), un signe rouge pulsant qui apparaît en fondu et un petit cadre qui s’ouvre depuis le panneau (icône, nom de l’addon, première ligne) préviennent aussitôt, un clic ouvre les erreurs enregistrées avec icône de l’addon, moment, nombre et première ligne, dix par page, et le texte complet avec versions et pile d’appels, en couleur dans sa propre fenêtre « Texte de l’erreur », peut être copié pour le partager',
        'Les alertes s’affichent maintenant aussi sur une monture (toujours masquées en vol, mort ou fenêtres ouvertes) ; corrigé : « Quêtes en groupe » masque le suivi des quêtes du jeu en groupe au lieu de le replier, ce qui met fin aux messages d’erreur du suivi et du mode d’édition',
        'Double spécialisation dans l’optimiseur de butin : chaque pièce est évaluée pour deux spécialisations (automatiquement d’après les talents principaux et secondaires ou à la main) ; l’infobulle montre un pourcentage par spécialisation, la fenêtre d’amélioration montre les deux, met en avant la meilleure et s’ouvre si la pièce est meilleure pour au moins l’une',
        'Les pondérations de l’optimiseur de butin sont à jour avec les derniers patchs de WoW Forever (simulations plus récentes, adaptées aux raids) ; la pénétration d’armure et la pénétration des sorts sur les objets comptent désormais aussi',
        'Emotes rapides : une roue d’emotes sur la touche de votre choix, au style de la roue de signalement du jeu ; maintenir, viser, relâcher, ou appuyer et cliquer ; 2 à 8 emotes parmi 27, avec sa propre page d’options ; sa touche, comme celles du radar, peut maintenant aussi être un bouton de souris (milieu, 4, 5, molette), aussi avec Ctrl/Alt/Maj',
      ],
      es: [
        'Puntos de combo en placas de nombre: los pícaros, y los druidas en forma felina, ven sus puntos en la barra de salud del objetivo, en siete estilos con gráficos del propio juego: «Barra de combo», «Clásico», «Zafiro», «Jade», «Arcano», «Runas doradas» o «Prisma», también en combate; un enemigo que conserva tus puntos tras cambiar de objetivo los muestra más tenues',
        'Amenaza en placas de nombre: tu amenaza sobre cada enemigo en porcentaje, en un recuadro con el aspecto del escudo de nivel, «Hasta atraer» o «Bruto», con el borde en el color de amenaza del juego; se llena, parpadea desde un umbral y muestra tu ventaja mientras el enemigo va a por ti, también en combate',
        'Color cuando te ataca (pestaña Amenaza): si quieres, la barra de salud de un enemigo que te ataca se colorea, violeta como aviso si no eres el tanque, verde como tanque (rol de grupo); también en combate, con vista previa',
        'Maná de druida: en forma felina y de oso el marco del jugador recibe una tercera barra con tu maná, gris mientras no alcance para un cambio, con una línea en el coste del cambio',
        'Placas de nombre en un solo lugar: la página «Marcadores de misión» ahora se llama «Placas de nombre», con las pestañas «Marcadores de misión», «Puntos de combo» y «Amenaza» y una vista previa de tus ajustes; la página del maná de druida también tiene vista previa',
        'Vistas previas en su propia ventana: las vistas previas de placas de nombre, maná de druida, botones de las barras de acción y, nuevo, la rueda de emotes rápidos están ahora en una ventana «Vista previa» junto a las opciones (a la izquierda si no hay sitio a la derecha); solo aparece en páginas con vista previa, sigue visible al desplazarse y muestra cada cambio al instante; ahora también muestra los avisos con el aspecto elegido (fuente, color, fondo, forma del icono, alineación) y su animación cada pocos segundos; nuevas vistas previas: tus procs activados por turnos, con posición, tamaño, transparencia, pulso y cuenta atrás; líneas de texto de botín que suben y se desvanecen como está configurado; una breve escena inventada del radar en bucle (aparecen enemigos en la lista, uno en sigilo activa el aviso, otro te fija como objetivo); y «Misiones en grupo» tal como se ve en el juego, con un compañero inventado, la experiencia del grupo y misiones con objetivos y contadores, en la vista elegida (ventana propia o en lugar de los objetivos del juego); en la pestaña «Terminada y entregada» el compañero ya entregó, la misión brilla en rojo y el recordatorio pregunta',
        'Corregido: cambiar el esquema de colores surte efecto al instante, sin un segundo cambio',
        'Ventana de opciones con barra de iconos: a la izquierda una barra fina con los apartados Inicio, General, Interfaz, Combate, Botín, Automatización, Grupo y Avisos, al lado solo las páginas del elegido; cada apartado recuerda su última página, y uno con una sola página no muestra lista; la búsqueda está ahora en la cabecera junto al título y sigue abarcando todo; la página de inicio usa todo el ancho: su cabecera muestra el emblema y el nombre de tu clase en su color, debajo los procs de tu clase como mosaicos con imagen, interruptor y prueba, los interruptores de clase (munición, buffs de arma, puntos de combo, maná de druida…) como mosaicos con icono, nombre y activado/desactivado que cambian con un clic, y mosaicos con icono, página y apartado para saltar a otras páginas; el nuevo apartado «Combate» reúne botones de acción, barras de lanzamiento, placas de nombre, maná de druida y avisos de proc, el nuevo apartado «Botín» el optimizador de botín, el texto de botín y el saqueo (saqueo rápido y destello, antes en «Misiones y juego»); la ventana es algo más ancha',
        'Errores Lua (en «General», pestañas «Ajustes» y «Errores registrados»): se captura cada error Lua, de Readycheck y de todos los demás addons, también las acciones bloqueadas, y se guarda entre sesiones (hasta 40, repetidos contados); un sonido (por defecto «Tono de error», con cada error, solo una avalancha del mismo error queda en silencio), una señal roja pulsante que aparece con suavidad y un pequeño recuadro que se despliega del panel (icono, nombre del addon, primera línea) avisan al momento, un clic abre los errores registrados con icono del addon, momento, número y primera línea, diez por página, y el texto completo con versiones y pila de llamadas, en color en su propia ventana «Texto del error», se puede copiar para compartirlo',
        'Los avisos ahora aparecen también sobre una montura (siguen ocultos en ruta de vuelo, al morir y con ventanas abiertas); corregido: «Misiones en grupo» oculta el seguimiento de misiones del juego en grupo en lugar de plegarlo, lo que acaba con los mensajes de error del seguimiento y del modo de edición',
        'Especialización doble en el optimizador de botín: valora cada pieza para dos especializaciones (automáticamente según los talentos principales y secundarios o a mano); la descripción muestra un porcentaje por especialización, la ventana de mejora muestra ambos, resalta la mejor y aparece si la pieza es mejor para al menos una',
        'Los pesos de atributos del optimizador de botín están al día con los últimos parches de WoW Forever (simulaciones más recientes, ajustadas para bandas); la penetración de armadura y la penetración de hechizos en los objetos ahora también cuentan',
        'Emotes rápidos: una rueda de emotes en la tecla que elijas, con el aspecto de la rueda de avisos del juego; mantener, apuntar, soltar, o pulsar y hacer clic; de 2 a 8 emotes entre 27, con su propia página de opciones; su tecla, como las del radar, ahora también puede ser un botón del ratón (central, 4, 5, rueda), también con Ctrl/Alt/Mayús',
      ],
      ru: [
        'Приемы в серии на индикаторах: разбойники и друиды в облике кошки видят свои приемы у полосы здоровья цели, в семи вариантах из графики самой игры: «Панель приемов», «Классика», «Сапфир», «Нефрит», «Тайная магия», «Золотые руны» или «Призма», в том числе в бою; противник, на котором после смены цели остались ваши приемы, показывает их бледнее',
        'Угроза на индикаторах: ваша угроза на каждом противнике в процентах, в рамке в стиле значка уровня — «До срыва» или «Сырое», с цветом угрозы игры по краю; рамка заполняется, мигает от порога и показывает ваш отрыв, пока противник атакует вас, в том числе в бою',
        'Цвет, когда он на вас (вкладка «Угроза»): по желанию полоса здоровья противника, который бьёт вас, окрашивается — фиолетовым как предупреждение, если вы не танк, зелёным для танка (роль в группе); работает и в бою, видно в предпросмотре',
        'Мана друида: в облике кошки и медведя рамка игрока получает третью полосу с маной, серую, пока маны мало для смены облика, с линией на стоимости смены облика',
        'Индикаторы в одном месте: страница «Метки заданий» теперь называется «Индикаторы», с вкладками «Метки заданий», «Приемы в серии» и «Угроза» и предпросмотром ваших настроек; у страницы маны друида тоже есть предпросмотр',
        'Предпросмотр в отдельном окне: предпросмотры индикаторов, маны друида, кнопок панелей команд и, впервые, колеса быстрых эмоций теперь в окне «Предпросмотр» рядом с настройками (слева, если справа нет места); оно появляется только на страницах с предпросмотром, остаётся видимым при прокрутке и сразу показывает каждое изменение; теперь оно показывает и предупреждения в выбранном виде (шрифт, цвет, фон, форма значка, выравнивание) с анимацией каждые несколько секунд; новые предпросмотры: ваши включённые проки по очереди, с положением, размером, прозрачностью, пульсацией и отсчётом; строки текста добычи, которые поднимаются и гаснут, как настроено; короткая вымышленная сцена радара по кругу (враги появляются в списке, один в незаметности вызывает предупреждение, другой берёт вас в цель); и «Задания вместе» в том виде, как в игре, с вымышленным напарником, опытом группы и заданиями с целями и счётчиками, в выбранном виде (своё окно или на месте целей игры); на вкладке «Выполнено и сдано» напарник уже сдал, задание светится красным и напоминание спрашивает',
        'Исправлено: смена цветовой схемы действует сразу, без повторной смены',
        'Окно настроек с панелью значков: слева узкая панель с разделами «Начало», «Общее», «Интерфейс», «Бой», «Добыча», «Автоматизация», «Группа» и «Подсказки», рядом только страницы выбранного; каждый раздел запоминает последнюю страницу, а раздел с одной страницей не показывает список; поиск теперь в заголовке окна рядом с названием и по-прежнему охватывает всё; стартовая страница занимает всю ширину: в её заголовке герб и название вашего класса в цвете класса, ниже проки класса в виде плиток с картинкой, переключателем и тестом, переключатели класса (боеприпасы, усиления оружия, приемы в серии, мана друида и др.) в виде плиток со значком, названием и вкл./выкл., переключаемых одним кликом, и плитки со значком, страницей и разделом для перехода на другие страницы; новый раздел «Бой» объединяет кнопки действий, полосы заклинаний, индикаторы, ману друида и оповещения о проках, новый раздел «Добыча» — оптимизатор добычи, текст добычи и сбор добычи (быстрый сбор и блеск, раньше в «Задания и игра»); окно стало немного шире',
        'Ошибки Lua (в разделе «Общее», вкладки «Настройки» и «Записанные ошибки»): перехватывается каждая ошибка Lua — от Readycheck и всех остальных аддонов, включая заблокированные действия, — и сохраняется между входами (до 40, повторы считаются); звук (по умолчанию «Сигнал ошибки», при каждой ошибке, молчит только поток одной и той же ошибки), плавно появляющийся красный пульсирующий знак и небольшое поле, выдвигающееся из панели (значок, название аддона, первая строка), сразу сообщают о ней, клик открывает записанные ошибки со значком аддона, временем, числом и первой строкой, по десять на странице, а полный текст с версиями и стеком вызовов, в цвете в отдельном окне «Текст ошибки», можно скопировать, чтобы поделиться',
        'Предупреждения теперь видны и верхом (по-прежнему скрыты в полете, после смерти и при открытых окнах); исправлено: «Задания вместе» в группе скрывает отслеживание заданий игры вместо сворачивания, и ошибки в отслеживании и режиме редактирования больше не появляются',
        'Двойная специализация в оптимизаторе добычи: каждый предмет оценивается для двух специализаций (автоматически по основным и дополнительным талантам или вручную); подсказка показывает процент для каждой, окно улучшения показывает оба, выделяет лучшую и появляется, если предмет лучше хотя бы для одной',
        'Веса характеристик оптимизатора добычи обновлены под последние патчи WoW Forever (более новые симуляции, настроены для рейдов); пробивание брони и проникающая способность заклинаний на предметах теперь тоже учитываются',
        'Быстрые эмоции: колесо эмоций на клавише по вашему выбору, в стиле колеса меток игры; удерживать, навести, отпустить или нажать и кликнуть; от 2 до 8 эмоций из 27, со своей страницей настроек; клавишей, как и для радара, теперь может быть и кнопка мыши (средняя, 4, 5, колесо), также с Ctrl/Alt/Shift',
      ],
      zh: [
        '姓名板连击点：盗贼和猎豹形态的德鲁伊可在目标生命条旁看到连击点，提供七种取自游戏自身图形的样式：“连击条”“经典”“蓝宝石”“翡翠”“奥术”“金色符文”或“棱镜”，战斗中同样有效；切换目标后仍保留你连击点的敌人会以较淡的样式显示',
        '姓名板威胁值：你对每个敌人的威胁以百分比显示在等级框风格的小框中，可选“直到仇恨转移”或“原始”，边框为游戏的威胁颜色；小框会填充、从阈值开始闪烁，并在敌人攻击你时显示你的领先幅度，战斗中同样有效',
        '被攻击时的颜色（威胁标签）：可选让正在攻击你的敌人的生命条变色，非坦克时为紫色以示警告，坦克（队伍职责）时为绿色；战斗中同样有效，并显示在预览中',
        '德鲁伊法力：在猎豹和熊形态下，玩家头像框新增第三条显示法力，法力不足以变形时为灰色，并有一条线标出变形消耗',
        '姓名板设置集中一处：“任务标记”页面现名为“姓名板”，含“任务标记”“连击点”和“威胁”标签及设置预览；德鲁伊法力页面同样提供预览',
        '预览独立成窗：姓名板、德鲁伊法力、动作条按钮以及新增的快捷表情轮盘的预览，现在位于选项旁的“预览”窗口中（右侧没有空间时显示在左侧）；该窗口仅在有预览的页面出现，滚动时保持可见，并即时显示每项更改；现在还会按所选外观（字体、颜色、背景、图标形状、对齐）显示警告，每隔几秒播放动画；新增预览：轮流显示你已开启的触发效果，包含位置、大小、透明度、脉动和倒计时；拾取文字按设置上升并淡出；一段循环播放的虚构雷达场景（敌人出现在列表中，一个潜行的敌人触发警告，另一个将你选为目标）；以及与游戏中一致的“组队任务”：虚构的队友、队伍经验和带目标与计数的任务，按所选样式显示（独立窗口或替代游戏的任务目标）；在“完成与交任务”标签中，队友已交任务，任务泛红光，提醒随之询问',
        '已修复：切换配色方案会立即生效，无需再切换一次',
        '带图标栏的设置窗口：左侧窄栏列出开始、常规、界面、战斗、战利品、自动化、队伍和提示等大类，旁边只显示所选大类的页面；每个大类会记住上次的页面，只有一页的大类不显示页面列表；搜索现位于窗口标题栏、标题右侧，仍覆盖全部内容；起始页占满整个宽度：页头显示职业纹章和职业颜色的职业名，下方是本职业触发效果的图片磁贴（带开关和测试）、职业开关磁贴（如弹药、武器增益、连击点、德鲁伊法力，带图标、名称和开/关，点击即切换），以及带图标、页面名和分区的跳转磁贴；新的“战斗”大类汇集动作按钮、施法条、姓名板、德鲁伊法力和触发提示，新的“战利品”大类包含拾取优化、拾取文字和拾取（快速拾取与闪光，原在“任务与玩法”中）；窗口略微加宽',
        'Lua 错误（位于“常规”，含“设置”和“已记录的错误”两个标签）：捕获每一个 Lua 错误，无论来自 Readycheck 还是其他插件，也包括被阻止的操作，并跨登录保存（最多 40 条，相同错误计数）；声音（默认为“错误提示音”，每个错误都会响起，只有同一错误短时间内大量刷屏时保持静音）、平滑淡入的红色闪烁标志和从面板展开的小框（插件图标、名称、第一行）会立即提醒，点击打开已记录的错误，显示插件图标、时间、次数和第一行，每页十条，包含版本和调用栈的完整文本在独立的“错误文本”窗口中彩色显示，可复制以便分享',
        '警告现在骑乘时也会显示（飞行、死亡和打开窗口时仍隐藏）；已修复：“组队任务”在队伍中会隐藏而非折叠游戏的任务追踪，不再出现追踪器和编辑模式中的错误信息',
        '拾取优化的双天赋：为两个天赋分别评分（按主天赋和副天赋自动选择或手动选择）；提示中每个天赋显示一个百分比，升级窗口显示两者并突出更好的天赋，只要对其中一个更好就会出现',
        '拾取优化的属性权重已更新至 WoW Forever 最新补丁（更新的模拟，针对团队副本调整）；装备上的护甲穿透和法术穿透现在也会计入',
        '快捷表情：在自选按键上呼出表情轮盘，外观与游戏的标记轮盘一致；按住、指向、松开，或短按后点击；可从 27 个表情中选 2 到 8 个，并有独立的选项页面；与雷达按键一样，现在也可设为鼠标按键（中键、4、5、滚轮），并可搭配 Ctrl/Alt/Shift',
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
        'New elements: tracking and WIM whispers',
        'Options window with tabs',
      ],
      de: ['EP und Ruf als Ringe um die Minimap', 'Quadratische Minimap mit Rahmen im Look des Panels', 'Neue Elemente: Aufspüren und WIM-Nachrichten', 'Optionsfenster mit Tabs'],
      fr: [
        'XP et réputation en anneaux autour de la minicarte',
        'Minicarte carrée avec une bordure dans le style du panneau',
        'Nouveaux éléments : pistage et messages WIM',
        'Fenêtre d’options avec onglets',
      ],
      es: [
        'PE y reputación como anillos alrededor del minimapa',
        'Minimapa cuadrado con borde al estilo del panel',
        'Elementos nuevos: rastreo y mensajes de WIM',
        'Ventana de opciones con pestañas',
      ],
      ru: [
        'Опыт и репутация кольцами вокруг миникарты',
        'Квадратная миникарта с рамкой в стиле панели',
        'Новые элементы: отслеживание и сообщения WIM',
        'Окно настроек с вкладками',
      ],
      zh: ['经验和声望作为小地图周围的圆环', '方形小地图，带面板风格的边框', '新元素：追踪和 WIM 消息', '带标签页的设置窗口'],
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
      en: ['Loot optimizer with the stat weights of Pawn Forever', 'Quest items keep their sparkle'],
      de: ['Loot-Optimierer mit den Wertgewichtungen von Pawn Forever', 'Funkeln auf Questgegenständen bleibt an'],
      fr: ['Optimiseur de butin avec les pondérations de Pawn Forever', 'Les objets de quête gardent leur scintillement'],
      es: ['Optimizador de botín con los pesos de Pawn Forever', 'Los objetos de misión siguen brillando'],
      ru: ['Оптимизатор добычи с весами характеристик из Pawn Forever', 'Предметы для заданий снова мерцают'],
      zh: ['使用 Pawn Forever 属性权重的拾取优化', '任务物品保持闪光效果'],
    },
  },
]
