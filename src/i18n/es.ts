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
    items: [
      {
        id: 'panel',
        kicker: 'Panel de información',
        title: 'Todo lo importante en una barra',
        text:
          'Una barra fina en la parte superior o inferior de la pantalla, con el estilo del juego. Elige su estilo, el color del borde y los separadores, los elementos y su orden. Con un clic derecho llegas a todo.',
        bullets: [
          'Oro y oro de la sesión; la descripción emergente muestra todos tus personajes y la sesión: ganado, gastado y el balance',
          'Espacio en bolsas y de materiales, munición, fragmentos de alma, durabilidad',
          'Zona y coordenadas, experiencia por hora, reloj y hora del servidor',
          'Piedra de hogar, rastreo, correo, susurros, latencia, fotogramas por segundo, cronómetro',
          'Un menú de addons que reúne todos los botones del minimapa',
          'El esquema de colores «Readycheck» en azul noche y oro para el panel, sus ventanas y las opciones; «Forever» mantiene el aspecto de bronce',
        ],
        shots: ['panelOptions', 'panelElements'],
      },
      {
        id: 'xp',
        kicker: 'PE, reputación y mascotas',
        title: 'Una barra de PE que conoce tus misiones',
        text:
          'La barra de PE muestra los PE de descanso y, por adelantado, lo que te darán tus misiones terminadas. Seis estilos, marcas de división y una descripción detallada. Incluye una barra de reputación y, para cazadores, una barra de mascota.',
        bullets: [
          'Vista previa de misiones: las terminadas que aún no has entregado, en la misma barra',
          'Barra de reputación para la facción que sigues',
          'PE y reputación como anillos alrededor del minimapa, redondo o cuadrado',
          'PE de la mascota para cazadores: en el panel, libre o bajo su retrato',
        ],
        shots: ['xpMinimap', 'xpRings'],
      },
      {
        id: 'together',
        kicker: 'Misiones en grupo',
        title: 'Las misiones de todo el grupo en una ventana',
        isNew: true,
        text:
          '¿Juegas con amigos que también usan Readycheck? Entonces ves el progreso de todos en una sola ventana y sabes al instante a quién le falta qué misión.',
        bullets: [
          'El progreso de cada uno por misión, títulos con el color de su dificultad',
          'Las misiones que faltan arriba, ordenadas por zona, compartidas con un clic y aceptadas automáticamente',
          'Un sonido cuando todos han terminado, y una nota junto al que da la misión cuando alguien ya la entregó',
          'PE del grupo: nivel, barra de PE, espacio libre y munición de todos',
          'En su propia ventana o en lugar de los objetivos de misión del juego',
          'Las misiones del grupo se siguen en el juego y la de arriba pasa a ser la misión enfocada que muestra su camino; el líder las ordena con una flecha, para todos',
          'Las misiones que aceptas se comparten al instante con el grupo cuando el juego lo permite; las que te compartieron no se vuelven a compartir',
          'Los objetos de misión para usar aparecen delante de tus propias misiones en la ventana del grupo, enmarcados como los demás objetos de la barra; un clic los usa, con cantidad y tiempo de reutilización',
          { text: '«Abandonar juntos»: cuando el líder del grupo abandona una misión en el registro, los miembros con Readycheck también la abandonan, si la tienen. Cada miembro elige en Misiones en grupo › Compartir: «Preguntar» (por defecto: una ventana lo recomienda, con «Abandonar» y «Conservar»), «Abandonar» (al instante, tras un combate) o «Conservar». Si el juego no deja que el addon abandone una misión por sí mismo, también aparece la ventana. El líder puede desactivar el envío («Abandonar como líder abandona para el grupo»)', beta: true },
        ],
        shots: ['togetherTurnIn', 'together'],
      },
      {
        id: 'compare',
        kicker: 'Comparación de misiones',
        title: 'A quién del grupo le falta cada misión',
        isNew: true,
        text:
          'Una nueva ventana pone en fila las misiones del grupo: una fila por misión, una columna por miembro que usa Readycheck, ordenadas por zona. Cada casilla muestra el progreso, «Lista», «Ya entregada», una cruz roja si falta la misión o un signo de interrogación mientras no haya respuesta.',
        bullets: [
          'Las misiones que le faltan a alguien van primero; a elegir «Solo diferencias» o «Todas las misiones»',
          'Un clic en una fila comparte la misión con todos los que no la tienen',
          'En el mapa del mundo, las misiones del grupo reciben un marcador dorado con cuatro estilos a elegir: anillo pulsante, ondas, flecha o discreto; con los detalles de una misión abiertos, solo brilla esa',
          'Se abre desde la barra de título de la ventana del grupo, el menú del elemento de la barra o con /fqp compare',
        ],
        shots: ['questCompare', 'questMapRing'],
      },
      {
        id: 'radar',
        kicker: 'Radar de enemigos',
        title: 'Ve a los enemigos antes de que te vean',
        text:
          'Los jugadores enemigos cercanos aparecen en una lista compacta con su nivel y el color de su clase; un clic los selecciona. Avisos propios, cada uno con su sonido y su tecla, informan de enemigos en sigilo y de enemigos que te seleccionan.',
        bullets: [
          'Los enemigos más cercanos arriba; los ya avisados se atenúan pero se pueden seleccionar',
          'Más discreto en campos de batalla, en silencio en ciudades y posadas',
          'Avistamientos compartidos con el grupo, la banda y la hermandad, también con jugadores que usan otro radar de enemigos común',
        ],
        shots: ['radar'],
      },
      {
        id: 'warnings',
        kicker: 'Avisos',
        title: 'Nunca más a combatir sin tus beneficios',
        text:
          'Beneficios de clase que faltan, beneficios a punto de acabar, comida, frascos, beneficios de arma, saco de dormir y munición. Cada tipo tiene su propio sonido, calla en las ciudades si quieres y aparece donde y como tú digas.',
        bullets: [
          'Un elemento de la barra con icono y un número rojo, y debajo la lista de lo que falta; avisos en el centro de la pantalla, en la barra o en ambos sitios',
          '¿Un cazador del grupo con poca munición? Todos reciben una nota',
          'Un recordatorio antes de que acabe el beneficio del saco de dormir',
        ],
        shots: ['warningsBuffs', 'warningsConsumables'],
      },
      {
        id: 'procs',
        kicker: 'Avisos de proc',
        title: 'No te pierdas ningún proc',
        isNew: true,
        text:
          'Cuando aparece un proc al que conviene reaccionar, el arte de proc del juego brilla alrededor de tu personaje, también en combate y con el tiempo restante. Las habilidades que se iluminan tras esquivar o parar se muestran durante su breve ventana.',
        bullets: [
          'Claridad mental, Trance de las Sombras, Dedos de escarcha y más, para todas las clases',
          'Abrumar, Revancha, Estocada, Contraataque y Mordedura de mangosta tras esquivar o parar',
          'Chamanes: Arma vorágine se construye con cada acumulación, muestra el tiempo restante (o, si quieres, las acumulaciones) y hace brillar Descarga de relámpagos y Cadena de relámpagos con 5',
          'Un sonido en cuanto aparece un proc, también en combate; Arma vorágine solo suena con la carga completa',
          'Se configura con mosaicos, uno por proc con su imagen: un clic lo activa o desactiva, el botón de debajo elige dónde aparece',
          'Tamaño, opacidad, latido y cuenta atrás ajustables, y los números de las imágenes con fuente, color y contorno a elegir',
        ],
        shots: ['procAlerts'],
      },
      {
        id: 'rolls',
        kicker: 'Tiradas de botín',
        title: 'Cada tirada a la vista, hasta saber quién gana',
        isNew: true,
        text:
          'Una ventana propia de Necesidad / Codicia para cada tirada, apiladas, con una lista debajo: quién eligió Necesidad (especialización principal o secundaria), Codicia o Pasar, las tiradas, quién está eligiendo aún y quién gana.',
        bullets: [
          'Tras tu elección la ventana se queda, se reduce a una línea o desaparece; el resultado se mantiene de 1 a 60 segundos a elegir, luego se desvanece y la pila se recoloca',
          'La lista se abre al pasar el ratón, con un clic o siempre, hacia abajo, arriba, izquierda o derecha; se ven cinco filas y la rueda del ratón desplaza',
          'Si quieres: mejora en % por jugador con los pesos del optimizador de botín (para su árbol de talentos, talentos y equipo leídos al inspeccionar), precio de subasta, marca de «se liga al equipar», ganados en esta incursión, líneas de tiradas ocultas en el chat y un botón para compartir el resultado en el chat de grupo',
          'Efectos: un 100 salta dorado con una estrella giratoria, un 1 tiembla en rojo con una calavera y se hunde',
          'Aspecto moderno al estilo de la ventana de tiradas del juego (borde del color de calidad, fino temporizador amarillo, en tu propia tirada ruedan los dados del juego y luego aparece tu número, verde si va delante, si no rojo) o clásico (borde dorado con dragón si se liga al recogerlo); tamaño y posición libres, oculto en combate si quieres',
          'Historial de tiradas de la mazmorra o banda, agrupado por jefe, con búsqueda y ejemplo; teclas para las últimas tiradas, listas completas, el historial y los ajustes',
          'Tiradas de prueba con 5 o 40 jugadores o 4 objetos a la vez, y una vista previa animada junto a los ajustes',
        ],
        shots: ['rolls', 'rollHistory'],
      },
      {
        id: 'loot',
        kicker: 'Optimizador de botín',
        title: 'Saber qué es mejor antes de ponértelo',
        text:
          'Valora el equipo para tu clase y tu rama de talentos con los pesos de Pawn Forever, muestra la comparación en la descripción y señala las mejoras. Solo cuenta lo que tu clase puede llevar.',
        bullets: [
          '¿Has despojado algo mejor? Una ventana te ofrece equipártelo y explica por qué',
          '¿Bolsas llenas? Readycheck te dice qué vale la pena guardar',
          'Perfiles, pesos y tope de golpe ajustables, compartibles por exportación',
          '«Especialización doble»: valora cada pieza para dos especializaciones, automáticamente según tus talentos principales y secundarios o con un perfil elegido a mano; la descripción muestra una línea por especialización con su porcentaje, la ventana de mejora muestra ambos y resalta la especialización a la que más aporta',
          '«Botín ignorado»: pon objetos en una lista por nombre, ID de objeto o Mayús-clic en tus bolsas. Con el botín automático se quedan en el cadáver o, si lo eliges, se recogen, y una pequeña ventana muestra el objeto con su icono y cantidad, con «Borrar», «Conservar» y «Abrir la lista». «Borrar» solo quita lo recién recogido. Un botón en tu mochila abre la lista',
          'En grupo, la descripción de un enemigo muerto muestra quién puede saquearlo: tu nombre en verde si eres tú y, si no, en rojo quién puede. Los demás no necesitan el addon para ello; solo si el juego no nombra a nadie, Readycheck pregunta a los miembros que lo usan',
        ],
        shots: ['lootWeights', 'lootUpgrade'],
      },
    ],
    more: {
      title: 'Y mucho más',
      items: [
        {
          title: 'Misiones y juego',
          text: 'Aceptar y entregar misiones automáticamente, la recompensa más valiosa marcada, objetos grises vendidos, equipo reparado, despojo rápido. Marcadores de misión en las placas de nombre muestran tu progreso.',
          shot: 'questMarkers',
        },
        {
          title: 'Registro de misiones',
          isNew: true,
          text: 'Un botón «Seguir para el grupo» en los detalles de misión: el líder añade la misión a la ventana del grupo y la quita con «Dejar de seguir», los demás la proponen. Al lado, «Compartir para el grupo» comparte la misión y los miembros con Readycheck la aceptan al instante.',
          shot: 'questLogTrack',
        },
        {
          title: 'Barras y botones de acción',
          text: 'Los hechizos nuevos y los rangos superiores llegan solos a tus barras. Los botones se tiñen fuera de alcance o sin maná y muestran su reutilización en cifras.',
          shot: 'actionButtons',
        },
        {
          title: 'Descripciones emergentes',
          text: 'Precio de venta, cantidad en todos tus personajes, la habilidad de recolección necesaria, lo que da desencantar, y para cazadores qué bestia enseña qué habilidad.',
          shot: 'tooltip',
        },
        {
          title: 'Minimapa',
          text: 'Redondo o cuadrado, con un borde al estilo del panel. Oculta los elementos del juego que lo rodean y reúne todos los botones en un menú.',
          shot: 'minimap',
        },
        {
          title: 'Opciones y asistente',
          text: 'Una ventana de opciones con el estilo del juego, con búsqueda y pestañas. Una barra fina de iconos a la izquierda reúne los apartados (Inicio, General, Interfaz, Combate, Botín, Automatización, Grupo, Avisos); al lado solo aparecen las páginas del apartado elegido, y cada uno recuerda la última página abierta. La búsqueda, en la cabecera de la ventana, abarca todo. Los ajustes nuevos llevan un diamante turquesa, y tras cada actualización el asistente muestra lo que trae. Desde la 2.0.0, las opciones se abren en una página para tu clase y muestran con capturas lo que hace cada ajuste. Un breve recorrido de configuración cubre seis temas con ajustes predefinidos (Sencillo, Recomendado, Todo activado), y tras una actualización una ventana muestra primero lo importante, con capturas.',
          shot: 'options',
        },
        {
          title: 'Mover en el modo de edición',
          shot: 'editMode',
          isNew: true,
          text: 'Las barras liberadas, los avisos, el texto de botín, las barras de lanzamiento, los avisos del radar y las ventanas de tiradas se mueven en el modo de edición del juego (Esc → Modo de edición, o el botón en los ajustes de Readycheck), junto a sus marcos y con su aspecto. Un clic elige uno y una pequeña ventana restablece su posición o abre sus ajustes; con la cuadrícula del juego visible y el ajuste activado, quedan sobre la cuadrícula.',
        },
        {
          title: 'Placas de nombre',
          isNew: true,
          shot: 'nameplates',
          text: 'Tres pestañas, cada una con vista previa al estilo de las placas del juego: Marcadores de misión, Puntos de combo y Amenaza. Los pícaros, y los druidas en forma felina, ven sus puntos de combo en la barra de salud del objetivo, en siete estilos con gráficos del propio juego: «Barra de combo», «Clásico», «Zafiro», «Jade», «Arcano», «Runas doradas» o «Prisma»; un enemigo que conserva tus puntos tras cambiar de objetivo los muestra más tenues. Tu amenaza sobre cada enemigo aparece en porcentaje en un recuadro con el aspecto del escudo de nivel, «Hasta atraer» o «Bruto», con el borde en el color de amenaza del juego (invertido como tanque si quieres); se llena con la amenaza y parpadea desde un umbral. En «Color cuando te ataca», la barra de salud de un enemigo que te ataca puede tomar un color a elegir: violeta como aviso si no eres el tanque, verde como tanque, para que destaquen los demás. Ambos funcionan también en combate, donde el juego oculta estos valores a los addons.',
        },
        {
          title: 'Maná de druida',
          shot: 'druidMana',
          isNew: true,
          text: 'En forma felina y de oso tu maná sigue a la vista en una tercera barra del marco del jugador, con el arte original del juego. La barra se vuelve gris (color a elegir) mientras el maná no alcance para un cambio, y una línea fina marca el coste del cambio de forma, leído del juego. Funciona también en combate; el número se puede ocultar, y una ventana de vista previa junto a las opciones muestra cada cambio al instante.',
        },
        {
          title: 'Emotes rápidos',
          isNew: true,
          shot: 'quickEmotes',
          text: 'Emotes con una tecla, en una rueda con el aspecto de la rueda de avisos del juego. Mantén la tecla, apunta a un emote, suelta: listo. Una pulsación corta deja la rueda abierta para un clic; el centro, Esc o un clic derecho cancelan. De 2 a 8 emotes, cada uno entre 27, por defecto Hola, Agradecer, Reír, Sentarse y Adiós. Se abre en el cursor si quieres, tamaño ajustable; la tecla se elige en la página de opciones o en los atajos del juego en AddOns. También valen botones del ratón: botón central, botones 4 y 5 o la rueda, también con Ctrl, Alt o Mayús. Una ventana de vista previa junto a las opciones muestra la rueda tal como la configuraste.',
        },
        {
          title: 'Errores Lua',
          shot: 'luaErrors',
          isNew: true,
          text: 'Se captura cada error Lua, de Readycheck y de todos los demás addons, aunque el juego no muestre ninguno, y también las acciones que el juego bloquea, siempre que no haya otro addon de errores Lua activo. Se guardan hasta 40 errores entre sesiones y los repetidos se cuentan. Cuando ocurre uno, suena un sonido (por defecto «Tono de error», a elegir, desactivable) y en el panel aparece una señal roja pulsante y se despliega un pequeño recuadro, como la lista del radar de enemigos: icono y nombre del addon y la primera línea del error; un clic abre los errores registrados, si no desaparece tras unos cuatro segundos. La lista (en «General», pestaña «Errores registrados») muestra cada error con el icono del addon que lo causó, cuándo, cuántas veces y la primera línea, diez por página. Un clic muestra el texto completo con versiones y pila de llamadas, resaltado en color para leerlo fácilmente, en una pequeña ventana «Texto del error» junto a las opciones, y un botón copia el texto para compartirlo, por ejemplo con el autor del addon.',
        },
        {
          title: 'Patrimonio',
          shot: 'wealth',
          isNew: true,
          text: 'En «General», el oro de tus personajes en este reino (ambas facciones) y un gráfico de cómo creció o menguó: como «Barras», una barra por tramo con el oro de cada personaje apilado en su propio color (el color de clase, un tono más oscuro para un segundo personaje de la misma clase), o como «Líneas», el total como línea dorada con un área suave debajo y cada personaje como línea fina de su color; por horas, días, semanas o meses. El cambio aparece arriba, en «En este periodo». Quita personajes uno a uno, cada uno con su muestra de color, o elige «Todos» o «Ninguno»; al pasar el ratón por un tramo aparecen el oro de cada personaje, el total y el cambio. Registrado desde la versión 2.2.0. Un clic izquierdo en «Oro en este reino» u «Oro de la sesión» del panel abre la página.',
        },
        {
          title: 'Pesca',
          shot: 'fishing',
          isNew: true,
          text: 'Una tecla a elegir lanza la caña; cuando el corcho chapotea, una segunda pulsación de la misma tecla lo recoge, sin buscarlo ni hacer clic. Mientras pescas, cada una de estas opciones se puede desactivar: sonido más alto (efectos más altos, volumen 20–100 %, música y ambiente apagados, sonido también con el juego en segundo plano), nombres y placas de los PNJ amistosos ocultos mientras los enemigos conservan los suyos, y la captura saqueada al instante aunque el despojo automático del juego esté desactivado. Un rato después del último lanzamiento, o al empezar un combate, todos los ajustes del juego vuelven a ser como antes.',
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
