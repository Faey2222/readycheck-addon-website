// Textos en español. Misma forma que en.ts (TypeScript lo comprueba al compilar).
import type { Dict } from './en'

export const es: Dict = {
  meta: {
    title: 'Readycheck – Quality of Life Tools para WoW: Forever',
    description:
      'Readycheck es el addon todo en uno para WoW: Forever: un panel de información con barra de PE, misiones en grupo, radar de enemigos, avisos, un optimizador de botín y más, con el estilo del juego. Gratis, en 6 idiomas.',
  },

  nav: {
    skip: 'Saltar al contenido',
    label: 'Navegación principal',
    home: 'Readycheck, volver arriba',
    features: 'Funciones',
    changelog: 'Novedades',
    download: 'Descargar',
    faq: 'Preguntas',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    language: 'Idioma',
  },

  hero: {
    eyebrow: 'Addon para WoW: Forever',
    titleA: 'Todo de un vistazo.',
    titleB: 'Listo para cada pull.',
    lead:
      'Un panel discreto con todo lo que quieres ver, una barra de PE que conoce tus misiones terminadas y decenas de ayudas para las misiones, el botín y el juego en grupo. Hecho para parecer parte del juego.',
    ctaDownload: 'Descargar en CurseForge',
    ctaGithub: 'GitHub Releases',
    version: 'Versión {version}',
    released: 'publicada el {date}',
    free: 'Gratis y de código abierto',
    languages: '6 idiomas',
    formerly: 'antes «{name}»',
    strip: 'Captura real del juego',
    stripAlt:
      'El panel de información de Readycheck en el juego: estado JcJ, piedra de hogar, honor, durabilidad, zona, coordenadas, oro, espacio en bolsas, fragmentos de alma, reloj, correo y menú de addons, con la barra de PE debajo',
  },

  intro: {
    title: 'Un addon en lugar de un puñado',
    text:
      'Readycheck reúne las funciones de comodidad que de otro modo buscarías en muchos addons. Está hecho solo para WoW: Forever y diseñado para encajar en la interfaz del juego como si siempre hubiera estado ahí. En tu primer inicio de sesión, un breve asistente de configuración te guía por lo esencial.',
    facts: [
      'Cada función se desactiva por separado',
      'En inglés, alemán, francés, español, ruso y chino',
      'Gratis y de código abierto con licencia MIT',
    ],
  },

  features: {
    title: 'Funciones',
    lead: 'Del panel de información al radar de enemigos. Todas las capturas son del juego.',
    shotsNote: 'Las capturas muestran el cliente alemán; en el tuyo, el addon habla tu idioma.',
    newBadge: 'Nuevo',
    betaBadge: 'Beta',
    soonBadge: 'Con la {version}',
    navMore: 'Más',
    navLabel: 'Ir a',
    items: [
      {
        id: 'panel',
        kicker: 'Panel de información',
        title: 'Todo lo importante en una barra',
        text: 'Una barra fina arriba o abajo de la pantalla, con el aspecto del juego. Qué elementos, en qué orden y con qué estilo: tú decides.',
        bullets: [
          'Oro con el balance de la sesión y todos tus personajes en la descripción',
          'Huecos de bolsa, munición, durabilidad y PE por hora',
          'Zona, hora, correo, latencia y más',
          'Un menú para todos los botones del minimapa',
        ],
        shots: ['panelOptions', 'panelElements'],
      },
      {
        id: 'xp',
        kicker: 'PE, reputación y mascotas',
        title: 'Una barra de PE que conoce tus misiones',
        text: 'La barra de PE muestra de antemano lo que te darán tus misiones terminadas. Con barra de reputación y barra de mascota.',
        bullets: [
          'Las misiones terminadas, en la propia barra',
          'Seis estilos, marcas y una descripción detallada',
          'PE y reputación también como anillos en el minimapa',
          'PE de la mascota para cazadores',
        ],
        shots: ['xpMinimap', 'xpRings'],
      },
      {
        id: 'together',
        kicker: 'Misiones en grupo',
        title: 'Las misiones de todo el grupo en una ventana',
        isNew: true,
        text: '¿Juegas en grupo con Readycheck? Ve el progreso de todos en una sola ventana.',
        bullets: [
          'Las misiones que faltan arriba, compartidas con un clic',
          'Un sonido cuando todos han terminado',
          'Nivel, PE y huecos de bolsa del grupo',
          'Usa los objetos de misión desde la ventana',
          { text: '«Abandonar juntos»: si el líder abandona una misión, el grupo lo sigue', beta: true },
        ],
        shots: ['togetherTurnIn', 'together'],
      },
      {
        id: 'compare',
        kicker: 'Comparación de misiones',
        title: 'A quién del grupo le falta cada misión',
        isNew: true,
        text: 'Todas las misiones del grupo, lado a lado: una fila por misión, una columna por miembro.',
        bullets: [
          'Primero las misiones que le faltan a alguien',
          'Un clic comparte la misión con quienes no la tienen',
          'Una marca dorada para las misiones del grupo en el mapa del mundo',
        ],
        shots: ['questCompare', 'questMapRing'],
      },
      {
        id: 'radar',
        kicker: 'Radar de enemigos',
        title: 'Ve a los enemigos antes de que te vean',
        text: 'Los jugadores enemigos cercanos en una lista compacta, con nivel y color de clase. Un clic los selecciona.',
        bullets: [
          'Aviso de enemigos en sigilo',
          'Aviso cuando alguien te selecciona',
          'Avistamientos compartidos con el grupo y la hermandad',
        ],
        shots: ['radar'],
      },
      {
        id: 'warnings',
        kicker: 'Avisos',
        title: 'Nunca más a combatir sin tus beneficios',
        text: 'Bufos que faltan, comida, frascos, bufos de arma y munición, antes del combate.',
        bullets: [
          'Un sonido por aviso, silencio en ciudades',
          'En el centro de la pantalla, en el panel o en ambos',
          'Un aviso cuando al cazador le falta munición',
        ],
        shots: ['warningsBuffs', 'warningsConsumables'],
      },
      {
        id: 'procs',
        kicker: 'Avisos de proc',
        title: 'No te pierdas ningún proc',
        isNew: true,
        text: 'Cuando llega un proc importante, el arte del juego brilla alrededor de tu personaje, con el tiempo restante.',
        bullets: [
          'Para todas las clases, también en combate',
          'Habilidades tras esquivar o parar',
          'Arma vorágine con sus acumulaciones',
          'Sonido, tamaño y posición ajustables',
        ],
        shots: ['procAlerts'],
      },
      {
        id: 'rolls',
        kicker: 'Tiradas de botín',
        title: 'Cada tirada a la vista, hasta saber quién gana',
        isNew: true,
        text: 'Una ventana por tirada y una lista debajo: quién eligió Necesidad, Codicia o Pasar, y quién gana.',
        bullets: [
          'Mejora en % para cada jugador',
          'Historial de tiradas de la incursión, por jefe',
          'Moderno con el aspecto del juego, o clásico',
          'Efectos para un 100 y un 1',
        ],
        shots: ['rolls', 'rollHistory'],
      },
      {
        id: 'loot',
        kicker: 'Optimizador de botín',
        title: 'Saber qué es mejor antes de ponértelo',
        text: 'Valora el equipo para tu clase y tu rama de talentos y muestra la comparación en la descripción. Los pesos por defecto vienen de Pawn Forever.',
        bullets: [
          '¿Algo mejor en el botín? Un clic te lo equipa',
          'Doble especialización: una nota por especialización',
          'El botín ignorado se queda en el cadáver',
          'La descripción muestra quién puede despojar',
        ],
        shots: ['lootWeights', 'lootUpgrade'],
      },
    ],
    more: {
      title: 'Y mucho más',
      items: [
        {
          title: 'Misiones y juego',
          text: 'Acepta y entrega misiones automáticamente, vende lo gris, repara. Los marcadores muestran tu progreso en las placas de nombre.',
          shot: 'questMarkers',
        },
        {
          title: 'Registro de misiones',
          isNew: true,
          text: 'Sigue y comparte misiones para el grupo con un clic.',
          shot: 'questLogTrack',
        },
        {
          title: 'Barras y botones de acción',
          text: 'Los hechizos nuevos se colocan solos en tus barras. Los botones se tiñen por alcance y maná y muestran el tiempo de reutilización.',
          shot: 'actionButtons',
        },
        {
          title: 'Descripciones emergentes',
          text: 'Precio de venta, cantidad en todos tus personajes, habilidad de recolección y lo que da desencantar.',
          shot: 'tooltip',
        },
        {
          title: 'Minimapa',
          text: 'Redondo o cuadrado, con borde al estilo del panel. Todos los botones del minimapa en un menú.',
          shot: 'minimap',
        },
        {
          title: 'Opciones y asistente',
          text: 'Opciones con el estilo del juego, con búsqueda y una página de inicio para tu clase. Tras cada actualización ves las novedades.',
          shot: 'options',
        },
        {
          title: 'Mover en el modo de edición',
          shot: 'editMode',
          isNew: true,
          text: 'Mueve todos los marcos de Readycheck en el modo de edición del juego, en la cuadrícula si quieres. Una pequeña ventana muestra qué se puede mover.',
        },
        {
          title: 'Placas de nombre',
          isNew: true,
          shot: 'nameplates',
          text: 'Marcadores de misión, puntos de combo en siete estilos y tu amenaza en porcentaje, también en combate.',
        },
        {
          title: 'Maná de druida',
          shot: 'druidMana',
          isNew: true,
          text: 'En forma felina y de oso tu maná sigue a la vista, con una línea en el coste del cambio de forma.',
        },
        {
          title: 'Emotes rápidos',
          isNew: true,
          shot: 'quickEmotes',
          text: 'Mantén la tecla, elige un emote, suelta. Hasta ocho emotes en una rueda.',
        },
        {
          title: 'Errores Lua',
          shot: 'luaErrors',
          isNew: true,
          text: 'Captura los errores Lua de todos los addons, suena un aviso y muestra el texto completo para copiar.',
        },
        {
          title: 'Patrimonio',
          shot: 'wealth',
          isNew: true,
          text: 'El oro de tus personajes en este reino en un gráfico, por días, semanas o meses.',
        },
        {
          title: 'Pesca',
          shot: 'fishing',
          isNew: true,
          text: 'Una tecla lanza y recoge. Además, sonido más alto y despojo inmediato.',
        },
      ],
    },
  },

  changelog: {
    title: 'Novedades',
    lead: 'Readycheck no deja de crecer. Esto es lo último que ha llegado.',
    upcoming: 'En desarrollo',
    latest: 'Actual',
    showOlder: 'Ver versiones anteriores',
    showLess: 'Ver menos',
    allNotes: 'Todas las notas de versión en GitHub',
  },

  download: {
    title: 'Descargar',
    lead: 'Readycheck es gratis. Consíguelo en CurseForge, y se actualiza solo, o directamente en GitHub.',
    current: 'Versión actual',
    curseforge: {
      title: 'CurseForge',
      text: 'Recomendado. Con la aplicación de CurseForge, Readycheck se instala y se actualiza con un clic.',
      cta: 'Ir a CurseForge',
      badge: 'Recomendado',
    },
    github: {
      title: 'GitHub Releases',
      text: 'El archivo ZIP de cada versión, con sus notas. Ideal para instalarlo a mano.',
      cta: 'Descargar ZIP',
      ctaAll: 'Todas las versiones',
      size: '{size} MB',
    },
    install: {
      title: 'Instalar a mano',
      steps: [
        'Descarga el archivo ZIP y descomprímelo.',
        'Copia la carpeta «ForeverQoLPanel» en la carpeta AddOns de tu cliente de WoW: Forever (…\\Interface\\AddOns).',
        'Inicia el juego. El asistente de configuración se abre solo en tu primer inicio de sesión.',
      ],
    },
    commands: {
      title: 'Comandos en el juego',
      items: [
        { cmd: '/fqp', text: 'abrir las opciones' },
        { cmd: '/fqp setup', text: 'asistente de configuración' },
        { cmd: '/fqp compare', text: 'comparación de misiones' },
        { cmd: '/fqp help', text: 'todos los comandos' },
      ],
    },
  },

  faq: {
    title: 'Preguntas frecuentes',
    items: [
      {
        q: '¿Cuánto cuesta Readycheck?',
        a: 'Nada. Readycheck es gratis y de código abierto (licencia MIT). El código fuente es público en GitHub.',
      },
      {
        q: '¿Para qué versión de WoW es el addon?',
        a: 'Para WoW: Forever. Las demás versiones del juego no se prueban ni tienen soporte.',
      },
      {
        q: '¿El addon tenía otro nombre?',
        a: 'Sí, hasta ahora se llamaba «Forever QoL Panel». A partir de la 2.0.0 se llama «Readycheck – Quality of Life Tools», en el chat simplemente Readycheck. La carpeta, los ajustes y el comando /fqp no cambian, así que una actualización conserva todo lo que hayas configurado.',
      },
      {
        q: '¿Tengo que usar todas las funciones?',
        a: 'No. Cada función se desactiva por separado. El asistente de configuración del primer inicio te ayuda a activar solo lo que quieras.',
      },
      {
        q: '¿Mis amigos necesitan el addon para «Misiones en grupo»?',
        a: 'Sí. El progreso, los PE del grupo y los avisos de munición solo se comparten entre miembros que usan Readycheck con «Misiones en grupo» activado. A los demás no les afecta.',
      },
      {
        q: '¿Readycheck funciona con otros addons?',
        a: 'Por lo general, sí. El radar de enemigos también puede compartir avistamientos en el formato de otros radares de enemigos comunes, y el elemento de susurros funciona con un addon de mensajería común. Si algo falla, cuéntanoslo en GitHub.',
      },
      {
        q: '¿Qué idiomas habla el addon?',
        a: 'Inglés, alemán, francés, español, ruso y chino. Sigue a tu cliente del juego, y puedes cambiar el idioma en las opciones.',
      },
      {
        q: 'He encontrado un error o tengo una idea. ¿Dónde lo digo?',
        a: 'Mejor como issue en GitHub. También leemos los comentarios de CurseForge.',
      },
    ],
  },


  footer: {
    tagline: 'Quality of life para WoW: Forever.',
    disclaimer:
      'World of Warcraft, Warcraft y Blizzard Entertainment son marcas comerciales o marcas registradas de Blizzard Entertainment, Inc. Readycheck es un proyecto de fans y no está afiliado a Blizzard Entertainment ni respaldado por ella.',
    credits: 'Créditos',
    creditsText:
      'Habilidades de bestias: Petopia (Warcraft Hunters Union) · Pesos de atributos: Pawn Forever de turlockmike (MIT) · Sonidos: freesound.org (CC0) · Fuente: Ysabeau Office de Christian Thalmann (OFL)',
    imprint: 'Aviso legal',
    privacy: 'Privacidad',
    top: 'Volver arriba',
    links: 'Enlaces',
  },

  shots: {
    placeholder: 'Espacio reservado, captura en camino',
    zoom: 'Ampliar imagen',
    close: 'Cerrar',
    alt: {
      panelOptions: 'Ventana de opciones, página «Panel»: posición, estilo, color del borde, separadores, altura y tamaño de letra',
      panelElements: 'Ventana de opciones, página «Elementos»: los elementos de personaje y progreso, como durabilidad, avisos y misiones en grupo, cada uno con una casilla',
      xpMinimap: 'Opciones de la barra de PE y reputación: dónde va la barra de PE, su ancho, las marcas y el texto de estado',
      xpRings: 'Anillo de PE y anillo de reputación alrededor del minimapa redondo',
      together: 'Ventana «Misiones en grupo»: PE del grupo de dos jugadores y su progreso en cada misión',
      togetherTurnIn: 'Nota junto al que da la misión: quién ya la entregó y quién no, con la misión marcada en la ventana',
      radar: 'Radar de enemigos: los avisos «¡te selecciona!» y «Enemigo en sigilo» sobre la lista de enemigos cercanos con su nivel',
      warningsBuffs: 'Opciones de avisos, pestaña «Beneficios»: beneficios de clase que faltan y beneficios a punto de acabar',
      warningsConsumables: 'Opciones de avisos, pestaña «Consumibles»: comida, frascos, beneficios de arma y munición',
      lootWeights: 'Opciones del optimizador de botín: el peso de cada atributo para la clase elegida',
      lootOptimizer: 'Opciones del optimizador de botín: comparación en la descripción, ventana para mejor botín, ayuda con las bolsas llenas',
      questMarkers: 'Opciones de los marcadores de misión: un icono con tu progreso junto a las placas de nombre de las criaturas que aún necesitas',
      actionButtons: 'Opciones de los botones de acción: colores para fuera de alcance, sin maná y no utilizable, y cifras de reutilización',
      tooltip: 'Opciones de la descripción emergente: precio de venta, cantidad por personaje, habilidad de recolección y desencantar',
      minimap: 'Opciones del minimapa: forma, elementos del juego alrededor y botones de addons reunidos',
      options: 'La ventana de opciones de Readycheck, página de inicio para tu clase: indicador de procs con mosaicos y ajustes rápidos, a la izquierda la barra de iconos',
      moveMode: 'Modo mover: una cuadrícula y los marcos que se pueden arrastrar',
      questCompare: 'Ventana «Comparación de misiones»: una fila por misión, una columna por miembro del grupo, con progreso y «Lista»',
      questMapRing: 'Mapa del mundo con anillos dorados pulsantes alrededor de las misiones del grupo',
      questLogTrack: 'Detalles de misión en el registro con los botones de grupo «Seguir» y «Compartir» junto a «Atrás»',
      procAlerts: 'Aviso de proc: el arte de proc del juego brilla junto al personaje y sobre él, cada uno con el tiempo restante',
      nameplates: 'Placa de nombre de un jabalí con tres de cinco puntos de combo, el escudo de nivel, el marcador de misión 3/8 y el recuadro de amenaza al 87 %',
      quickEmotes: 'La rueda de emotes rápidos en el juego: Hola, Agradecer, Reír, Sentarse y Adiós, con Reír resaltado',
      lootUpgrade: 'La ventana de mejor equipo con especialización doble: Mejora +38 %, Restauración +36 %, con la comparación de atributos',
      rolls: 'Una ventana de tirada para «Capa de la prueba» con el aspecto moderno y la lista abierta debajo: quién eligió Necesidad o Codicia y quién aún elige, al lado el botón «Historial de tiradas»',
      wealth: 'Página de opciones «Patrimonio» con el gráfico en barras: el oro de cada personaje apilado en su color, debajo los personajes de este reino con su muestra de color',
      luaErrors: 'Errores Lua, pestaña «Errores registrados»: una entrada con el icono del addon y, al lado, la ventana «Texto del error» con el texto completo en color',
      druidMana: 'Marco del jugador en forma de oso con una tercera barra para el maná, 907 de 907, y una línea fina en el coste del cambio de forma',
      editMode: 'El modo de edición del juego con cuadrícula: los avisos de Readycheck seleccionados, al lado la pequeña ventana con «Restablecer posición» y «Ajustes», debajo el texto de botín',
      fishing: 'Página de opciones «Pesca»: la tecla para lanzar y recoger, y los ajustes mientras pescas',
      rollHistory: 'La ventana «Historial de tiradas»: los objetos de una incursión agrupados por jefe, cada uno con su ganador y la hora, con un campo de búsqueda',
    },
  },
}
