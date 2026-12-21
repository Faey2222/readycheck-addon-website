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
    navMore: 'Plus',
    navLabel: 'Aller à',
    items: [
      {
        id: 'panel',
        kicker: 'Panneau d’infos',
        title: 'Tout ce qui compte dans une seule barre',
        text: 'Une barre fine en haut ou en bas de l’écran, au style du jeu. Quels éléments, dans quel ordre et quel style : à vous de choisir.',
        bullets: [
          'L’or avec le bilan de la session et tous vos personnages dans l’infobulle',
          'Emplacements de sac, munitions, durabilité et XP par heure',
          'Zone, heure, courrier, latence et plus',
          'Un menu pour tous les boutons de la minicarte',
        ],
        shots: ['panelOptions', 'panelElements'],
      },
      {
        id: 'xp',
        kicker: 'XP, réputation et familiers',
        title: 'Une barre d’XP qui connaît vos quêtes',
        text: 'La barre d’XP montre à l’avance ce que vous rapporteront vos quêtes terminées. Avec une barre de réputation et une barre de familier.',
        bullets: [
          'Les quêtes terminées directement dans la barre',
          'Six styles, graduations et une infobulle détaillée',
          'XP et réputation aussi en anneaux autour de la minicarte',
          'XP du familier pour les chasseurs',
        ],
        shots: ['xpMinimap', 'xpRings'],
      },
      {
        id: 'together',
        kicker: 'Quêtes en groupe',
        title: 'Les quêtes de tout le groupe dans une fenêtre',
        isNew: true,
        text: 'Vous jouez à plusieurs avec Readycheck ? Voyez la progression de tous dans une seule fenêtre.',
        bullets: [
          'Les quêtes manquantes en haut, partagées en un clic',
          'Un son quand tout le monde a fini',
          'Niveau, XP et places de sac du groupe',
          'Utilisez les objets de quête depuis la fenêtre',
          { text: '« Abandonner ensemble » : quand le chef abandonne une quête, le groupe suit', beta: true },
        ],
        shots: ['togetherTurnIn', 'together'],
      },
      {
        id: 'compare',
        kicker: 'Comparaison des quêtes',
        title: 'À qui manque quelle quête dans le groupe',
        isNew: true,
        text: 'Toutes les quêtes du groupe côte à côte : une ligne par quête, une colonne par membre.',
        bullets: [
          'Les quêtes qui manquent à quelqu’un en premier',
          'Un clic partage la quête avec tous ceux à qui elle manque',
          'Un repère doré pour les quêtes du groupe sur la carte du monde',
        ],
        shots: ['questCompare', 'questMapRing'],
      },
      {
        id: 'radar',
        kicker: 'Radar ennemi',
        title: 'Voir les ennemis avant qu’ils vous voient',
        text: 'Les joueurs ennemis proches dans une liste compacte, avec niveau et couleur de classe. Un clic les cible.',
        bullets: [
          'Une alerte pour les ennemis qui passent en camouflage',
          'Une alerte quand quelqu’un vous cible',
          'Repérages partagés avec le groupe et la guilde',
        ],
        shots: ['radar'],
      },
      {
        id: 'warnings',
        kicker: 'Alertes',
        title: 'Ne plus jamais attaquer sans vos buffs',
        text: 'Buffs manquants, nourriture, flacons, buffs d’arme et munitions, avant le combat.',
        bullets: [
          'Un son par alerte, silence en ville',
          'Au milieu de l’écran, dans le panneau ou les deux',
          'Un avis quand le chasseur manque de munitions',
        ],
        shots: ['warningsBuffs', 'warningsConsumables'],
      },
      {
        id: 'procs',
        kicker: 'Alertes de proc',
        title: 'Ne ratez plus aucun proc',
        isNew: true,
        text: 'Quand un proc important arrive, l’illustration du jeu brille autour de votre personnage, avec le temps restant.',
        bullets: [
          'Pour toutes les classes, en combat aussi',
          'Les techniques après une esquive ou une parade',
          'Arme du Maelström avec ses charges',
          'Son, taille et position réglables',
        ],
        shots: ['procAlerts'],
      },
      {
        id: 'rolls',
        kicker: 'Jets de butin',
        title: 'Chaque jet sous les yeux, jusqu’au gagnant',
        isNew: true,
        text: 'Une fenêtre par jet et une liste dessous : qui a choisi Besoin, Cupidité ou Passer, et qui gagne.',
        bullets: [
          'Amélioration en % pour chaque joueur',
          'Historique des jets de la sortie, par boss',
          'Moderne au style du jeu, ou classique',
          'Des effets pour un 100 et un 1',
        ],
        shots: ['rolls', 'rollHistory'],
      },
      {
        id: 'loot',
        kicker: 'Optimiseur de butin',
        title: 'Savoir ce qui est mieux avant de l’équiper',
        text: 'Évalue l’équipement pour votre classe et votre arbre de talents et montre la comparaison dans l’infobulle. Les pondérations par défaut viennent de Pawn Forever.',
        bullets: [
          'Un meilleur objet ramassé ? Un clic l’équipe',
          'Double spécialisation : une note par spé',
          'Le butin ignoré reste sur le cadavre',
          'L’infobulle montre qui peut ramasser',
        ],
        shots: ['lootWeights', 'lootUpgrade'],
      },
    ],
    more: {
      title: 'Et bien plus encore',
      items: [
        {
          title: 'Quêtes et jeu',
          text: 'Accepter et rendre les quêtes automatiquement, vendre le gris, réparer. Des repères montrent votre progression sur les barres de nom.',
          shot: 'questMarkers',
        },
        {
          title: 'Journal de quêtes',
          isNew: true,
          text: 'Suivre et partager une quête pour le groupe en un clic.',
          shot: 'questLogTrack',
        },
        {
          title: 'Barres et boutons d’action',
          text: 'Les nouveaux sorts se placent seuls sur vos barres. Les boutons se teintent selon la portée et le mana et affichent le temps de recharge.',
          shot: 'actionButtons',
        },
        {
          title: 'Infobulles',
          text: 'Prix de vente, nombre sur tous vos personnages, compétence de récolte et ce que rapporte le désenchantement.',
          shot: 'tooltip',
        },
        {
          title: 'Minicarte',
          text: 'Ronde ou carrée, avec une bordure au style du panneau. Tous les boutons de la minicarte dans un menu.',
          shot: 'minimap',
        },
        {
          title: 'Options et assistant',
          text: 'Des options au style du jeu, avec recherche et une page d’accueil pour votre classe. Après chaque mise à jour, vous voyez les nouveautés.',
          shot: 'options',
        },
        {
          title: 'Déplacement en mode Édition',
          shot: 'editMode',
          isNew: true,
          text: 'Déplacez tous les cadres de Readycheck dans le mode Édition du jeu, sur la grille si vous voulez. Une petite fenêtre montre ce qui peut être déplacé.',
        },
        {
          title: 'Barres de nom',
          isNew: true,
          shot: 'nameplates',
          text: 'Repères de quête, points de combo en sept styles et votre menace en pourcentage, en combat aussi.',
        },
        {
          title: 'Mana du druide',
          shot: 'druidMana',
          isNew: true,
          text: 'En forme de félin et d’ours, votre mana reste visible, avec une ligne au coût du changement de forme.',
        },
        {
          title: 'Emotes rapides',
          isNew: true,
          shot: 'quickEmotes',
          text: 'Maintenez la touche, choisissez une emote, relâchez. Jusqu’à huit emotes dans une roue.',
        },
        {
          title: 'Erreurs Lua',
          shot: 'luaErrors',
          isNew: true,
          text: 'Capture les erreurs Lua de tous les addons, joue un son et montre le texte complet à copier.',
        },
        {
          title: 'Fortune',
          shot: 'wealth',
          isNew: true,
          text: 'L’or de vos personnages sur ce royaume en graphique, par jours, semaines ou mois.',
        },
        {
          title: 'Pêche',
          shot: 'fishing',
          isNew: true,
          text: 'Une touche lance la ligne et la ramène. En plus : son plus fort et butin immédiat.',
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
