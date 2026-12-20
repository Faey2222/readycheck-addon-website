// Textes français. Même forme que en.ts (TypeScript le vérifie au build).
import type { Dict } from './en'

export const fr: Dict = {
  meta: {
    title: 'Readycheck – Quality of Life Tools pour WoW: Forever',
    description:
      'Readycheck est l’addon tout-en-un pour WoW: Forever : un panneau d’infos avec barre d’XP, les quêtes en groupe, un radar ennemi, des alertes, un optimiseur de butin et plus encore, dans le style du jeu. Gratuit, en 6 langues.',
  },

  nav: {
    skip: 'Aller au contenu',
    label: 'Navigation principale',
    home: 'Readycheck, retour en haut',
    features: 'Fonctions',
    changelog: 'Nouveautés',
    download: 'Télécharger',
    faq: 'FAQ',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    language: 'Langue',
  },

  hero: {
    eyebrow: 'Addon pour WoW: Forever',
    titleA: 'Tout en un coup d’œil.',
    titleB: 'Prêt pour chaque pull.',
    lead:
      'Un panneau discret avec tout ce que vous voulez voir, une barre d’XP qui connaît vos quêtes terminées et des dizaines d’aides pour les quêtes, le butin et le jeu en groupe. Pensé pour faire partie du jeu.',
    ctaDownload: 'Sur CurseForge',
    ctaGithub: 'GitHub Releases',
    version: 'Version {version}',
    released: 'publiée le {date}',
    free: 'Gratuit et open source',
    languages: '6 langues',
    formerly: 'anciennement « {name} »',
    strip: 'Vraie capture d’écran du jeu',
    stripAlt:
      'Le panneau d’infos de Readycheck en jeu : statut JcJ, pierre de foyer, honneur, durabilité, zone, coordonnées, or, emplacements de sac, fragments d’âme, horloge, courrier et menu des addons, avec la barre d’XP en dessous',
  },

  intro: {
    title: 'Un addon au lieu d’une poignée',
    text:
      'Readycheck réunit les fonctions de confort que vous iriez sinon chercher dans de nombreux addons. Il est fait uniquement pour WoW: Forever et conçu pour s’intégrer à l’interface du jeu comme s’il y avait toujours été. À votre première connexion, un court assistant de configuration vous guide dans l’essentiel.',
    facts: [
      'Chaque fonction se désactive séparément',
      'En anglais, allemand, français, espagnol, russe et chinois',
      'Gratuit et open source sous licence MIT',
    ],
  },

  features: {
    title: 'Fonctions',
    lead: 'Du panneau d’infos au radar ennemi. Toutes les captures viennent du jeu.',
    shotsNote: 'Les captures montrent le client allemand ; dans le vôtre, l’addon parle votre langue.',
    newBadge: 'Nouveau',
    betaBadge: 'Bêta',
    soonBadge: 'Avec la {version}',
    items: [
      {
        id: 'panel',
        kicker: 'Panneau d’infos',
        title: 'Tout ce qui compte dans une seule barre',
        text:
          'Une fine barre en haut ou en bas de l’écran, dans le style du jeu. Choisissez son style, la couleur de la bordure et les séparateurs, puis les éléments et leur ordre. Un clic droit donne accès à tout.',
        bullets: [
          'Or et or de la session ; l’infobulle montre tous vos personnages et la session : gagné, dépensé et le bilan',
          'Emplacements de sac et de matériaux, munitions, fragments d’âme, durabilité',
          'Zone et coordonnées, expérience par heure, horloge et heure du serveur',
          'Pierre de foyer, pistage, courrier, chuchotements, latence, images par seconde, chronomètre',
          'Un menu des addons qui regroupe tous les boutons de la minicarte',
          'Le jeu de couleurs « Readycheck » en bleu nuit et or pour la barre, ses fenêtres et les options ; « Forever » garde le look bronze',
        ],
        shots: ['panelOptions', 'panelElements'],
      },
      {
        id: 'xp',
        kicker: 'XP, réputation et familiers',
        title: 'Une barre d’XP qui connaît vos quêtes',
        text:
          'La barre d’XP affiche l’XP de repos et, à l’avance, ce que vos quêtes terminées vont rapporter. Six apparences, des graduations et une infobulle détaillée. Avec une barre de réputation et, pour les chasseurs, une barre du familier.',
        bullets: [
          'Aperçu des quêtes : les quêtes terminées mais pas encore rendues, directement dans la barre',
          'Barre de réputation pour la faction suivie',
          'XP et réputation en anneaux autour de la minicarte, ronde ou carrée',
          'XP du familier pour les chasseurs : sur le panneau, placée librement ou sous son portrait',
        ],
        shots: ['xpMinimap', 'xpRings'],
      },
      {
        id: 'together',
        kicker: 'Quêtes en groupe',
        title: 'Les quêtes de tout le groupe dans une fenêtre',
        isNew: true,
        text:
          'Vous jouez avec des amis qui utilisent aussi Readycheck ? Vous voyez alors la progression de chacun dans une seule fenêtre et savez tout de suite à qui il manque quelle quête.',
        bullets: [
          'La progression de chacun par quête, les titres colorés selon la difficulté',
          'Les quêtes manquantes en haut, triées par zone, partagées d’un clic et acceptées automatiquement',
          'Un son quand tout le monde a fini, et une note chez le donneur de quête quand quelqu’un l’a déjà rendue',
          'XP du groupe : niveau, barre d’XP, places libres et munitions de chacun',
          'Dans sa propre fenêtre ou à la place des objectifs de quête du jeu',
          'Les quêtes du groupe sont suivies dans le jeu, celle du haut devient la quête ciblée et indique son chemin ; le chef les trie avec une flèche, pour tout le groupe',
          'Les quêtes que vous acceptez sont aussitôt partagées avec le groupe quand le jeu le permet ; celles qu’on vous a partagées ne sont pas repartagées',
          'Les objets de quête à utiliser apparaissent devant vos propres quêtes dans la fenêtre du groupe, encadrés comme les autres objets du panneau ; un clic les utilise, avec quantité et temps de recharge',
          { text: '« Abandonner ensemble » : quand le chef du groupe abandonne une quête dans le journal, les membres utilisant Readycheck l’abandonnent aussi, s’ils l’ont. Chaque membre choisit dans Quêtes en groupe › Partage : « Demander » (par défaut : une fenêtre le recommande, avec « Abandonner » et « Garder »), « Abandonner » (aussitôt, après un combat) ou « Garder ». Si le jeu ne laisse pas l’addon abandonner une quête lui-même, la fenêtre apparaît aussi. Le chef peut couper l’envoi (« Abandonner en tant que chef abandonne pour le groupe »)', beta: true },
        ],
        shots: ['togetherTurnIn', 'together'],
      },
      {
        id: 'compare',
        kicker: 'Comparaison des quêtes',
        title: 'À qui manque quelle quête dans le groupe',
        isNew: true,
        text:
          'Une nouvelle fenêtre aligne les quêtes du groupe : une ligne par quête, une colonne par membre qui utilise Readycheck, triées par zone. Chaque case indique la progression, « Finie », « Déjà rendue », une croix rouge si la quête manque ou un point d’interrogation tant qu’il n’y a pas de réponse.',
        bullets: [
          'Les quêtes qui manquent à quelqu’un viennent en premier ; au choix « Différences seulement » ou « Toutes les quêtes »',
          'Un clic sur une ligne partage la quête avec tous ceux à qui elle manque',
          'Sur la carte du monde, les quêtes du groupe reçoivent un repère doré au choix parmi quatre styles : anneau pulsant, ondes, flèche ou discret ; quand les détails d’une quête sont ouverts, seule celle-ci brille',
          'À ouvrir depuis la barre de titre de la fenêtre du groupe, le menu de l’élément du panneau ou avec /fqp compare',
        ],
        shots: ['questCompare', 'questMapRing'],
      },
      {
        id: 'radar',
        kicker: 'Radar ennemi',
        title: 'Voir les ennemis avant qu’ils vous voient',
        text:
          'Les joueurs ennemis proches apparaissent dans une liste compacte avec leur niveau et la couleur de leur classe ; un clic les cible. Des alertes séparées, chacune avec son son et son raccourci, signalent les ennemis camouflés et ceux qui vous ciblent.',
        bullets: [
          'Les ennemis les plus proches en haut ; ceux déjà signalés pâlissent mais restent ciblables',
          'Plus discret en champ de bataille, silencieux en ville et dans les auberges',
          'Repérages partagés avec le groupe, le raid et la guilde, aussi avec les joueurs qui utilisent un autre radar ennemi courant',
        ],
        shots: ['radar'],
      },
      {
        id: 'warnings',
        kicker: 'Alertes',
        title: 'Ne plus jamais attaquer sans vos buffs',
        text:
          'Buffs de classe manquants, buffs sur le point d’expirer, nourriture, flacons, buffs d’arme, sac de couchage et munitions. Chaque type a son propre son, se tait en ville si vous voulez, et s’affiche où et comme vous le souhaitez.',
        bullets: [
          'Un élément du panneau avec une icône et un nombre rouge, et en dessous la liste de ce qui manque ; les alertes au centre de l’écran, dans le panneau ou aux deux endroits',
          'Un chasseur du groupe à court de munitions ? Tout le monde est prévenu',
          'Un rappel avant la fin du buff du sac de couchage',
        ],
        shots: ['warningsBuffs', 'warningsConsumables'],
      },
      {
        id: 'procs',
        kicker: 'Alertes de proc',
        title: 'Ne ratez plus aucun proc',
        isNew: true,
        text:
          'Quand un proc utile arrive, l’art de proc du jeu brille autour de votre personnage, aussi en combat et avec le temps restant. Les techniques qui s’allument après une esquive ou une parade s’affichent pendant leur courte fenêtre.',
        bullets: [
          'Idées claires, Transe de l’ombre, Doigts de givre et d’autres, pour toutes les classes',
          'Fulgurance, Vengeance, Riposte, Contre-attaque et Morsure de la mangouste après une esquive ou une parade',
          'Chamans : Arme du Maelström se construit à chaque cumul, affiche le temps restant (ou, au choix, les cumuls) et fait briller Éclair et Chaîne d’éclairs à 5 cumuls',
          'Un son dès qu’un proc arrive, aussi en combat ; Arme du Maelström ne sonne qu’une fois pleinement chargée',
          'Réglé sous forme de tuiles, une par proc avec son image : un clic l’active ou le désactive, le bouton en dessous choisit où il s’affiche',
          'Taille, opacité, pulsation et compte à rebours réglables, et les nombres sur les images avec police, couleur et contour au choix',
        ],
        shots: ['procAlerts'],
      },
      {
        id: 'rolls',
        kicker: 'Jets de butin',
        title: 'Chaque jet sous les yeux, jusqu’au gagnant',
        isNew: true,
        text:
          'Une fenêtre Besoin / Cupidité à nous pour chaque jet, en pile, avec une liste dessous : qui a choisi Besoin (spé principale ou secondaire), Cupidité ou Passer, les jets, qui choisit encore et qui gagne.',
        bullets: [
          'Après votre choix, la fenêtre reste, se réduit à une ligne ou disparaît ; le résultat reste de 1 à 60 secondes au choix, puis s’estompe et la pile se resserre',
          'La liste s’ouvre au survol, au clic ou toujours, vers le bas, le haut, la gauche ou la droite ; cinq lignes visibles, la molette fait défiler',
          'Au choix : amélioration en % par joueur avec les pondérations de l’optimiseur de butin (pour leur arbre de talents, talents et équipement lus par inspection), prix de l’hôtel des ventes, marque « lié quand équipé », gains de cette sortie, lignes de jets masquées dans le chat et un bouton de partage qui annonce le résultat dans le chat de groupe',
          'Effets : un 100 jaillit en or avec une étoile tournante, un 1 tremble en rouge avec une tête de mort et s’enfonce',
          'Apparence moderne dans le style de la fenêtre de jets du jeu (bord à la couleur de qualité, fin minuteur jaune, les dés du jeu roulent pour votre propre jet, puis votre nombre s’affiche, en vert s’il mène, sinon en rouge) ou classique (bord doré avec dragon si lié quand ramassé) ; taille et position libres, masquable en combat',
          'Historique des jets du donjon ou du raid, groupé par boss, avec recherche et exemple ; raccourcis pour les derniers jets, les listes complètes, l’historique et les réglages',
          'Jets de test avec 5 ou 40 joueurs ou 4 objets à la fois, et un aperçu animé à côté des réglages',
        ],
        shots: ['rolls', 'rollHistory'],
      },
      {
        id: 'loot',
        kicker: 'Optimiseur de butin',
        title: 'Savoir ce qui est mieux avant de l’équiper',
        text:
          'Évalue l’équipement pour votre classe et votre arbre de talents avec les pondérations de Pawn Forever, montre la comparaison dans l’infobulle et signale les améliorations. Seul ce que votre classe peut porter compte.',
        bullets: [
          'Un meilleur objet ramassé ? Une fenêtre propose de l’équiper et explique pourquoi',
          'Sacs pleins ? Readycheck vous dit ce qui vaut la peine d’être gardé',
          'Profils, pondérations et plafond de toucher réglables, partageables par export',
          '« Double spécialisation » : évalue chaque pièce pour deux spécialisations, automatiquement d’après vos talents principaux et secondaires ou avec un profil choisi à la main ; l’infobulle affiche une ligne par spécialisation avec son pourcentage, la fenêtre d’amélioration montre les deux et met en avant celle à qui la pièce apporte le plus',
          '« Butin ignoré » : mettez des objets sur une liste par nom, ID d’objet ou Maj-clic dans vos sacs. Avec le butin automatique ils restent sur le cadavre ou, si vous le choisissez, sont ramassés, et une petite fenêtre montre l’objet avec son icône et sa quantité, avec « Supprimer », « Garder » et « Ouvrir la liste ». « Supprimer » n’enlève que ce qui vient d’être ramassé. Un bouton sur votre sac à dos ouvre la liste',
          'En groupe, l’infobulle d’un ennemi mort montre qui peut le piller : votre nom en vert si c’est vous, sinon en rouge qui le peut. Les autres n’ont pas besoin de l’addon pour cela ; ce n’est que si le jeu ne nomme personne que Readycheck interroge les membres qui l’utilisent',
        ],
        shots: ['lootWeights', 'lootUpgrade'],
      },
    ],
    more: {
      title: 'Et bien plus encore',
      items: [
        {
          title: 'Quêtes et jeu',
          text: 'Accepter et rendre les quêtes automatiquement, la récompense la plus chère marquée, objets gris vendus, équipement réparé, butin rapide. Des marqueurs de quête sur les barres de nom montrent votre progression.',
          shot: 'questMarkers',
        },
        {
          title: 'Journal de quêtes',
          isNew: true,
          text: 'Un bouton « Suivre pour le groupe » dans les détails de quête : le chef ajoute la quête à la fenêtre du groupe et la retire avec « Ne plus suivre », les autres la proposent. À côté, « Partager pour le groupe » partage la quête, et les membres utilisant Readycheck l’acceptent aussitôt.',
          shot: 'questLogTrack',
        },
        {
          title: 'Barres et boutons d’action',
          text: 'Les nouveaux sorts et rangs supérieurs arrivent seuls sur vos barres. Les boutons se teintent hors de portée ou sans mana et affichent leur recharge en chiffres.',
          shot: 'actionButtons',
        },
        {
          title: 'Infobulles',
          text: 'Prix de vente, nombre sur tous vos personnages, compétence de récolte requise, résultat du désenchantement, et pour les chasseurs quelle bête enseigne quelle technique.',
          shot: 'tooltip',
        },
        {
          title: 'Minicarte',
          text: 'Ronde ou carrée, avec une bordure dans le style du panneau. Masquez les éléments du jeu autour et regroupez tous les boutons dans un menu.',
          shot: 'minimap',
        },
        {
          title: 'Options et assistant',
          text: 'Une fenêtre d’options dans le style du jeu, avec recherche et onglets. Une fine barre d’icônes à gauche regroupe les rubriques (Accueil, Général, Interface, Combat, Butin, Automatisation, Groupe, Indications) ; à côté ne figurent que les pages de la rubrique choisie, et chacune retient la dernière page ouverte. La recherche, dans l’en-tête de la fenêtre, couvre tout. Les nouveaux réglages portent un diamant turquoise, et après chaque mise à jour l’assistant montre les nouveautés. Depuis la 2.0.0, les options s’ouvrent sur une page pour votre classe et montrent en image l’effet d’un réglage. Une courte visite de configuration couvre six thèmes avec des préréglages (Sobre, Recommandé, Tout activé), et après une mise à jour une fenêtre montre d’abord l’essentiel, en images.',
          shot: 'options',
        },
        {
          title: 'Déplacement en mode Édition',
          shot: 'editMode',
          isNew: true,
          text: 'Barres libérées, alertes, texte de butin, barres d’incantation, alertes du radar et fenêtres de jets se déplacent dans le mode Édition du jeu (Échap → Mode Édition, ou le bouton dans les réglages de Readycheck), à côté de ses cadres et dans son style. Un clic en choisit un, une petite fenêtre réinitialise sa position ou ouvre ses réglages ; avec la grille du jeu affichée et l’aimantation active, ils se calent sur la grille.',
        },
        {
          title: 'Barres de nom',
          isNew: true,
          shot: 'nameplates',
          text: 'Trois onglets, chacun avec un aperçu dans le style des barres de nom du jeu : Marqueurs de quête, Points de combo et Menace. Les voleurs, et les druides en forme de félin, voient leurs points de combo sur la barre de vie de la cible, en sept styles tirés des graphismes du jeu : « Barre de combo », « Classique », « Saphir », « Jade », « Arcanes », « Runes dorées » ou « Prisme » ; un ennemi qui garde vos points après un changement de cible les affiche plus pâles. Votre menace sur chaque ennemi s’affiche en pourcentage dans une case au style du cadre de niveau, « Jusqu’à l’aggro » ou « Brut », bordée de la couleur de menace du jeu (inversée en tank si vous le voulez) ; elle se remplit avec la menace et clignote à partir d’un seuil. Sous « Couleur quand il est sur vous », la barre de vie d’un ennemi qui est sur vous peut prendre une couleur au choix : violet en avertissement si vous n’êtes pas le tank, vert en tank, pour que les autres ressortent. Les deux fonctionnent aussi en combat, où le jeu cache ces valeurs aux addons.',
        },
        {
          title: 'Mana du druide',
          shot: 'druidMana',
          isNew: true,
          text: 'En forme de félin et d’ours, votre mana reste visible dans une troisième barre du cadre du joueur, avec les graphismes d’origine du jeu. La barre devient grise (couleur au choix) tant que le mana ne suffit pas pour un changement, et une fine ligne marque le coût du changement, lu dans le jeu. Fonctionne aussi en combat ; le nombre peut être masqué, et une fenêtre d’aperçu à côté des options montre chaque changement aussitôt.',
        },
        {
          title: 'Emotes rapides',
          isNew: true,
          shot: 'quickEmotes',
          text: 'Des emotes d’une touche, dans une roue au style de la roue de signalement du jeu. Maintenez la touche, visez une emote, relâchez : c’est fait. Un appui bref laisse la roue ouverte pour un clic ; le centre, Échap ou un clic droit annule. 2 à 8 emotes, chacune parmi 27, par défaut Bonjour, Remercier, Rire, S’asseoir et Au revoir. Ouverture au curseur si vous le voulez, taille réglable ; la touche se règle sur la page d’options ou dans les raccourcis du jeu sous AddOns. Les boutons de la souris marchent aussi : bouton du milieu, boutons 4 et 5 ou la molette, aussi avec Ctrl, Alt ou Maj. Une fenêtre d’aperçu à côté des options montre la roue telle que réglée.',
        },
        {
          title: 'Erreurs Lua',
          shot: 'luaErrors',
          isNew: true,
          text: 'Chaque erreur Lua est capturée, de Readycheck comme de tous les autres addons, même quand le jeu n’en affiche aucune, ainsi que les actions bloquées par le jeu, tant qu’aucun autre addon d’erreurs Lua n’est actif. Jusqu’à 40 erreurs sont gardées d’une connexion à l’autre, les répétitions sont comptées. Quand il y en a une, un son est joué (par défaut « Son d’erreur », au choix, désactivable) et un signe rouge pulsant apparaît au panneau et un petit cadre s’ouvre, comme la liste du radar ennemi : icône et nom de l’addon et première ligne de l’erreur ; un clic ouvre les erreurs enregistrées, sinon il disparaît après environ quatre secondes. La liste (sous « Général », onglet « Erreurs enregistrées ») montre chaque erreur avec l’icône de l’addon en cause, le moment, le nombre et la première ligne, dix par page. Un clic affiche le texte complet avec versions et pile d’appels, mis en couleur pour une lecture facile, dans une petite fenêtre « Texte de l’erreur » à côté des options, et un bouton copie le texte pour le partager, par exemple avec l’auteur de l’addon.',
        },
        {
          title: 'Fortune',
          shot: 'wealth',
          isNew: true,
          text: 'Sous « Général », l’or de vos personnages sur ce royaume (les deux factions) et un graphique de son évolution : en « Barres », une barre par période où l’or de chaque personnage s’empile dans sa propre couleur (la couleur de classe, un ton plus sombre pour un second personnage de la même classe), ou en « Lignes », le total en ligne dorée avec une zone douce dessous et chaque personnage en fine ligne de sa couleur ; par heures, jours, semaines ou mois. La variation figure plus haut, sous « Sur la période ». Retirez des personnages un à un, chacun avec sa pastille de couleur, ou choisissez « Tous » ou « Aucun » ; au survol d’une période apparaissent l’or de chaque personnage, le total et la variation. Enregistré à partir de la version 2.2.0. Un clic gauche sur « Or sur ce royaume » ou « Or de la session » dans le panneau ouvre la page.',
        },
        {
          title: 'Pêche',
          shot: 'fishing',
          isNew: true,
          text: 'Une touche au choix lance votre ligne ; quand le bouchon fait plouf, un second appui sur la même touche le ramène, sans chercher ni cliquer. Pendant la pêche, chaque option peut être désactivée : son plus fort (effets plus forts, volume 20–100 %, musique et ambiance coupées, son aussi avec le jeu en arrière-plan), noms et barres de nom des PNJ amicaux masqués tandis que les ennemis gardent les leurs, et votre prise ramassée aussitôt même si le ramassage automatique du jeu est désactivé. Un moment après le dernier lancer, ou dès qu’un combat commence, tous les réglages du jeu redeviennent comme avant.',
        },
      ],
    },
  },

  changelog: {
    title: 'Nouveautés',
    lead: 'Readycheck ne cesse de grandir. Voici les derniers ajouts.',
    upcoming: 'En cours',
    latest: 'Actuelle',
    showOlder: 'Voir les versions plus anciennes',
    showLess: 'Voir moins',
    allNotes: 'Toutes les notes de version sur GitHub',
  },

  download: {
    title: 'Télécharger',
    lead: 'Readycheck est gratuit. Installez-le via CurseForge, il se met alors à jour tout seul, ou directement depuis GitHub.',
    current: 'Version actuelle',
    curseforge: {
      title: 'CurseForge',
      text: 'Recommandé. Avec l’application CurseForge, Readycheck s’installe et se met à jour en un clic.',
      cta: 'Aller sur CurseForge',
      badge: 'Recommandé',
    },
    github: {
      title: 'GitHub Releases',
      text: 'Le fichier ZIP de chaque version, avec ses notes. Idéal pour une installation manuelle.',
      cta: 'Télécharger le ZIP',
      ctaAll: 'Toutes les versions',
      size: '{size} Mo',
    },
    install: {
      title: 'Installation manuelle',
      steps: [
        'Téléchargez le fichier ZIP et décompressez-le.',
        'Copiez le dossier « ForeverQoLPanel » dans le dossier AddOns de votre client WoW: Forever (…\\Interface\\AddOns).',
        'Lancez le jeu. L’assistant de configuration s’ouvre de lui-même à la première connexion.',
      ],
    },
    commands: {
      title: 'Commandes en jeu',
      items: [
        { cmd: '/fqp', text: 'ouvrir les options' },
        { cmd: '/fqp setup', text: 'assistant de configuration' },
        { cmd: '/fqp compare', text: 'comparaison des quêtes' },
        { cmd: '/fqp help', text: 'toutes les commandes' },
      ],
    },
  },

  faq: {
    title: 'Questions fréquentes',
    items: [
      {
        q: 'Combien coûte Readycheck ?',
        a: 'Rien. Readycheck est gratuit et open source (licence MIT). Le code source est public sur GitHub.',
      },
      {
        q: 'Pour quelle version de WoW est l’addon ?',
        a: 'Pour WoW: Forever. Les autres versions du jeu ne sont ni testées ni prises en charge.',
      },
      {
        q: 'L’addon avait-il un autre nom ?',
        a: 'Oui, il s’appelait jusqu’ici « Forever QoL Panel ». À partir de la 2.0.0, il s’appelle « Readycheck – Quality of Life Tools », Readycheck tout court dans le chat. Le dossier, les réglages et la commande /fqp restent les mêmes : une mise à jour conserve tout ce que vous avez configuré.',
      },
      {
        q: 'Dois-je utiliser toutes les fonctions ?',
        a: 'Non. Chaque fonction se désactive séparément. L’assistant de configuration, à la première connexion, vous aide à n’activer que ce que vous voulez.',
      },
      {
        q: 'Mes amis ont-ils besoin de l’addon pour les « Quêtes en groupe » ?',
        a: 'Oui. La progression, l’XP du groupe et les alertes de munitions ne sont partagées qu’entre membres qui utilisent Readycheck avec les « Quêtes en groupe » activées. Les autres ne sont pas concernés.',
      },
      {
        q: 'Readycheck fonctionne-t-il avec d’autres addons ?',
        a: 'En règle générale, oui. Le radar ennemi peut aussi partager ses repérages au format des autres radars ennemis courants, et l’élément des chuchotements fonctionne avec un addon de messagerie courant. Si quelque chose coince, dites-le-nous sur GitHub.',
      },
      {
        q: 'Quelles langues l’addon parle-t-il ?',
        a: 'Anglais, allemand, français, espagnol, russe et chinois. Il suit votre client de jeu, et vous pouvez changer la langue dans les options.',
      },
      {
        q: 'J’ai trouvé un bug ou j’ai une idée. Où m’adresser ?',
        a: 'De préférence par une issue sur GitHub. Nous lisons aussi les commentaires sur CurseForge.',
      },
    ],
  },


  footer: {
    tagline: 'Quality of life pour WoW: Forever.',
    disclaimer:
      'World of Warcraft, Warcraft et Blizzard Entertainment sont des marques ou des marques déposées de Blizzard Entertainment, Inc. Readycheck est un projet de fans, sans lien avec Blizzard Entertainment ni approuvé par celle-ci.',
    credits: 'Remerciements',
    creditsText:
      'Techniques des bêtes : Petopia (Warcraft Hunters Union) · Pondérations : Pawn Forever par turlockmike (MIT) · Sons : freesound.org (CC0) · Police : Ysabeau Office par Christian Thalmann (OFL)',
    imprint: 'Mentions légales',
    privacy: 'Confidentialité',
    top: 'Retour en haut',
    links: 'Liens',
  },

  shots: {
    placeholder: 'Emplacement, capture à venir',
    zoom: 'Agrandir l’image',
    close: 'Fermer',
    alt: {
      panelOptions: 'Fenêtre d’options, page « Panneau » : position, style, couleur de bordure, séparateurs, hauteur et taille de police',
      panelElements: 'Fenêtre d’options, page « Éléments » : les éléments pour le personnage et la progression, comme la durabilité, les alertes et les quêtes en groupe, chacun avec une case à cocher',
      xpMinimap: 'Options de la barre d’XP et de réputation : où se place la barre d’XP, sa largeur, les graduations et le texte d’état',
      xpRings: 'Anneau d’XP et anneau de réputation autour de la minicarte ronde',
      together: 'Fenêtre « Quêtes en groupe » : XP du groupe de deux joueurs et leur progression dans chaque quête',
      togetherTurnIn: 'Note chez le donneur de quête : qui a déjà rendu la quête et qui ne l’a pas fait, la quête marquée dans la fenêtre',
      radar: 'Radar ennemi : les alertes « vous cible ! » et « Ennemi camouflé » au-dessus de la liste des ennemis proches avec leur niveau',
      warningsBuffs: 'Options des alertes, onglet « Buffs » : buffs de classe manquants et buffs sur le point d’expirer',
      warningsConsumables: 'Options des alertes, onglet « Consommables » : nourriture, flacons, buffs d’arme et munitions',
      lootWeights: 'Options de l’optimiseur de butin : le poids de chaque caractéristique pour la classe choisie',
      lootOptimizer: 'Options de l’optimiseur de butin : comparaison dans l’infobulle, fenêtre pour un meilleur butin, aide quand les sacs sont pleins',
      questMarkers: 'Options des marqueurs de quête : une icône avec votre progression près des barres de nom des créatures qu’il vous faut encore',
      actionButtons: 'Options des boutons d’action : couleurs hors de portée, pas assez de mana et inutilisable, et chiffres de recharge',
      tooltip: 'Options de l’infobulle : prix de vente, nombre par personnage, compétence de récolte et désenchantement',
      minimap: 'Options de la minicarte : forme, éléments du jeu autour et boutons d’addons regroupés',
      options: 'La fenêtre d’options de Readycheck, page d’accueil pour votre classe : affichage des procs avec tuiles et réglages rapides, à gauche la barre d’icônes',
      moveMode: 'Mode déplacement : une grille et les cadres que l’on peut faire glisser',
      questCompare: 'Fenêtre « Comparaison des quêtes » : une ligne par quête, une colonne par membre du groupe, avec la progression et « Finie »',
      questMapRing: 'Carte du monde avec des anneaux dorés pulsants autour des quêtes du groupe',
      questLogTrack: 'Détails de quête dans le journal avec les boutons de groupe « Suivre » et « Partager » à côté de « Retour »',
      procAlerts: 'Alerte de proc : l’art de proc du jeu brille à côté et au-dessus du personnage, chacun avec le temps restant',
      nameplates: 'Barre de nom d’un sanglier avec trois points de combo sur cinq, le cadre de niveau, le marqueur de quête 3/8 et la case de menace à 87 %',
      quickEmotes: 'La roue d’emotes rapides en jeu : Bonjour, Remercier, Rire, S’asseoir et Au revoir, Rire en surbrillance',
      lootUpgrade: 'La fenêtre d’équipement meilleur avec double spécialisation : Amélioration +38 %, Restauration +36 %, avec la comparaison des caractéristiques',
      rolls: 'Une fenêtre de jet pour « Cape de l’épreuve » à l’aspect moderne, la liste ouverte dessous : qui a choisi Besoin ou Cupidité et qui choisit encore, à côté le bouton « Historique des jets »',
      wealth: 'Page d’options « Fortune » avec le graphique en barres : l’or de chaque personnage empilé dans sa couleur, dessous les personnages de ce royaume avec leur pastille',
      luaErrors: 'Erreurs Lua, onglet « Erreurs enregistrées » : une entrée avec l’icône de l’addon, à côté la fenêtre « Texte de l’erreur » avec le texte complet en couleur',
      druidMana: 'Cadre du joueur en forme d’ours avec une troisième barre pour le mana, 907 sur 907, et une fine ligne au coût du changement de forme',
      editMode: 'Le mode Édition du jeu avec la grille : les avertissements de Readycheck sélectionnés, à côté la petite fenêtre avec « Réinitialiser la position » et « Réglages », dessous le texte de butin',
      fishing: 'Page d’options « Pêche » : la touche pour lancer et ramener la ligne, et les réglages pendant la pêche',
      rollHistory: 'La fenêtre « Historique des jets » : les objets d’une sortie regroupés par boss, chacun avec son gagnant et l’heure, avec un champ de recherche',
    },
  },
}
