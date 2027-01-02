// Each pair contains English and Latin American Spanish. Keep the guide independent of release data.
const feature = (icon, title, summary, detail) => ({ icon, title, summary, detail });

export const topics = [
  {
    id: 'campaign', title: ['Campaign', 'Campaña'],
    options: [
      { label: ['Solo', 'Individual'],
        description: ['You, two items, a key and three enemies.', 'Tu posición, dos objetos, una llave y tres enemigos.'] },
      { label: ['Co-op', 'Cooperativo'],
        description: ['Your partner is above you on the left.', 'Tu compañero está arriba a la izquierda.'] }
    ],
    example: feature('map', ['Minimap', 'Minimapa'],
      ['See nearby platforms, doors, items, keys and enemies as you move. In co-op, an amber marker helps you find your partner.',
       'Ubica plataformas, puertas, objetos, llaves y enemigos a tu alrededor. En cooperativo, una marca ámbar señala a tu compañero.'],
      ['Turn the minimap on or off in Gameplay. It follows you wherever a stage map is available.',
       'Puedes activar o desactivar el minimapa en las opciones de juego. Te sigue en los niveles que tienen mapa.']),
    items: [
      feature('book', ['Story & save slots', 'Historia y partidas guardadas'],
        ['Play the campaign with the original character or an imported fighter. Story and Randomizer share three save slots.',
         'Juega la campaña con el personaje original o con un luchador importado. Historia y Randomizer comparten tres espacios de guardado.'],
        ['Pick one of five difficulty levels, 1–10 lives and 0–6 continues for a new Story game. Continue returns to your last stage save. Mid-stage checkpoints last for the current session.',
         'Al empezar una historia, elige entre cinco dificultades, de 1 a 10 vidas y de 0 a 6 continuaciones. Al continuar, vuelves al último nivel guardado. Los puntos de control intermedios duran hasta que sales.']),
      feature('shuffle', ['Seeded Randomizer', 'Randomizer por semilla'],
        ['Start in any of eight stages. Share a seed and the same rules with a friend to get the same item layout.',
         'Empieza en cualquiera de los ocho niveles. Comparte la semilla y las reglas con un amigo para encontrar los objetos en los mismos lugares.'],
        ['Choose whether every location must be reachable or just enough to finish. You can shuffle enemies, add stage rewards, carry health between stages and set up to five continues.',
         'Elige si deben ser accesibles todos los lugares o solo los necesarios para terminar. Puedes mezclar enemigos, añadir premios por completar niveles, conservar la salud entre ellos y tener hasta cinco continuaciones.']),
      feature('route', ['Stage map & progress', 'Mapa de niveles y progreso'],
        ['Check what you found, where each key belongs and how many locations you can reach before choosing your next stage.',
         'Antes de elegir un nivel, revisa qué encontraste, dónde va cada llave y a cuántos lugares puedes llegar.'],
        ['Randomizer saves as you play. Leave a stage and come back from the beginning with your finds intact. You can go straight to the next stage after a clear or return to the map. The optional spoiler list reveals all placements.',
         'Randomizer guarda tu progreso mientras juegas. Al salir y volver a un nivel, empiezas desde el inicio con lo que ya recogiste. Al completarlo, puedes pasar al siguiente o volver al mapa. La lista de pistas revela la ubicación de todos los objetos.']),
      feature('burst', ['Power progression', 'Progreso de poderes'],
        ['Earn powers through experience or hide nine upgrades among the pickups. You can shuffle their order, too.',
         'Desbloquea poderes con experiencia o esconde nueve mejoras entre los objetos. También puedes cambiar el orden en que aparecen.'],
        ['Set the number of powers needed at the final door, leave the original requirement or let the seed decide. To try out a route, you can also start with every power unlocked or every door open.',
         'Fija la cantidad de poderes necesarios para la puerta final, conserva el requisito original o deja que la semilla lo decida. Para probar una ruta, también puedes empezar con todos los poderes o con todas las puertas abiertas.']),
      feature('boxes', ['Expanded inventory', 'Inventario ampliado'],
        ['Randomizer gives you four boxes of ten slots, plus separate pages for the current stage’s keys and your powers.',
         'Randomizer ofrece cuatro cajas de diez espacios, además de páginas separadas para las llaves del nivel y tus poderes.'],
        ['Use Run in the solo inventory to turn pages. Rewards that arrive when the boxes are full wait for space. Optional messages tell you what you picked up and which stage a key opens.',
         'En el inventario individual, usa el botón de correr para cambiar de página. Los premios que llegan con las cajas llenas esperan a que haya espacio. Los mensajes opcionales indican qué recogiste y para qué nivel sirve cada llave.']),
      feature('voice', ['Opening scenes & voices', 'Introducción y voces'],
        ['Keep the opening sequence or skip straight to the action in Randomizer. An N64 import of MKT adds alternate voices and an optional cameo.',
         'En Randomizer puedes ver la introducción o pasar directo a la acción. Si importas MKT de N64, también tendrás voces alternativas y una aparición especial opcional.'],
        ['With opening voices enabled, your seed picks the voice for one line. You can turn the cameo on or off separately in Gameplay.',
         'Al activar las voces de la introducción, la semilla elige la voz de una de las frases. La aparición especial se activa por separado en las opciones de juego.'])
    ]
  },
  {
    id: 'together', title: ['Multiplayer', 'Multijugador'],
    options: [
      { label: ['Co-op', 'Cooperativo'],
        description: ['Two players share one world.', 'Dos jugadores comparten un mundo.'] },
      { label: ['Archipelago', 'Archipelago'],
        description: ['Two separate worlds exchange items.', 'Dos mundos distintos intercambian objetos.'] }
    ],
    example: feature('link', ['One campaign or two worlds', 'Una campaña o dos mundos'],
      ['In co-op, both players share a campaign. In Archipelago, an item you find can unlock something in a friend’s game, even if they’re playing a different title.',
       'En cooperativo, dos personas comparten la campaña. En Archipelago, un objeto que encuentres puede desbloquear algo en la partida de un amigo, incluso si juega a otro título.'],
      ['Co-op uses two fighters on the same stage. The built-in Archipelago client connects your own run to a multiworld.',
       'En cooperativo, los dos luchan en el mismo nivel. El cliente integrado de Archipelago conecta tu partida a un multimundo.']),
    items: [
      feature('duo', ['Local co-op', 'Cooperativo local'],
        ['Play Story together on one screen. Share supplies and lives, drop items for your partner and help each other return after a fall.',
         'Jueguen la historia en una sola pantalla. Compartan vidas y objetos, dejen provisiones para el otro y ayúdense a volver tras una caída.'],
        ['Each player has an inventory cursor and the action continues while you browse. Toggle friendly fire, adjust enemy health and damage, and share, scale or split experience. A manual co-op save stays separate from solo games.',
         'Cada jugador tiene su propio cursor de inventario y la acción continúa mientras lo consultas. Activa el fuego amigo, ajusta la salud y el daño de los enemigos o elige cómo repartir la experiencia. La partida cooperativa se guarda aparte.']),
      feature('signal', ['Online co-op', 'Cooperativo en línea'],
        ['Host Story or Randomizer and share a one-use room code. Both players choose a fighter and outfit before starting.',
         'Crea una sala de Historia o Randomizer y comparte un código de un solo uso. Cada jugador elige su luchador y atuendo antes de empezar.'],
        ['Codes last 15 minutes. Use the same build and matching selected fighters and styles. The game checks them locally. It tries a direct connection, then a relay if needed. Rollback corrects late inputs and you can adjust input delay. On a trusted local network, you can also join by address.',
         'El código dura 15 minutos. Usen la misma versión y las mismas variantes y estilos elegidos. El juego los verifica en cada equipo. Intenta conectarse directamente y, si hace falta, usa un servidor intermediario. El rollback corrige las entradas tardías y puedes ajustar el retardo de los controles. En una red local de confianza también puedes conectarte por dirección IP.']),
      feature('save', ['Resume a campaign', 'Retomar una campaña'],
        ['The host keeps three online saves. Continue with a fresh invitation or go back to the beginning of the stage.',
         'Quien crea la sala cuenta con tres espacios de guardado en línea. Continúen con una nueva invitación o vuelvan al principio del nivel.'],
        ['The host saves at each stage, every 30 seconds and when someone leaves. After a disconnect, keep both games open and use Invite Again when it appears. Either player can pause for both.',
         'La partida se guarda al entrar a un nivel, cada 30 segundos y cuando alguien sale. Si se corta la conexión, mantengan ambos juegos abiertos y vuelvan a enviar la invitación cuando aparezca la opción. Cualquiera puede pausar la partida.']),
      feature('compass', ['Co-op Randomizer', 'Randomizer cooperativo'],
        ['The host sets the seed and rules. Both players can choose stages, use the shared pack and unlock their own moves from the same upgrades.',
         'El anfitrión elige la semilla y las reglas. Ambos pueden elegir niveles, usar el inventario común y desbloquear sus propios movimientos con las mismas mejoras.'],
        ['This mode runs online. Compare the seed before starting. To leave a stage together, close both inventories and hold Block and Run together for about half a second on both controllers.',
         'Este modo se juega en línea. Comparen la semilla antes de empezar. Para salir juntos de un nivel, cierren ambos inventarios y mantengan presionados bloqueo y correr a la vez durante medio segundo en ambos controles.']),
      feature('world', ['Archipelago multiworld', 'Multimundo de Archipelago'],
        ['Join with your server address and slot name. Track deliveries, chat, spend points on hints or enable DeathLink to share lost lives.',
         'Ingresa con la dirección del servidor y el nombre de tu jugador. Sigue los envíos, conversa, pide pistas con puntos o activa DeathLink para compartir las vidas perdidas.'],
        ['Each session saves separately. If you lose the connection, keep playing. Finds are sent when you reconnect. Multiple people can also play the same slot from separate computers.',
         'Cada sesión se guarda por separado. Si pierdes la conexión, sigue jugando. Los hallazgos se envían cuando vuelves a conectarte. Varias personas también pueden compartir un mismo jugador desde equipos distintos.']),
      feature('sheet', ['Player file editor', 'Editor de configuración'],
        ['Start with an Archipelago preset or import a YAML file. Set stage access, goals, powers and traps, then export a checked copy for the host.',
         'Elige una configuración de Archipelago o importa un archivo YAML. Define el acceso a niveles, las metas, los poderes y las trampas. Exporta una copia validada para el anfitrión.'],
        ['The editor is in Extras. Create a player file without installing extra tools. Only the person generating the multiworld needs the matching .apworld package.',
         'El editor está en Extras y permite crear el archivo sin instalar otras herramientas. Solo quien genera el multimundo necesita el paquete .apworld correspondiente.'])
    ]
  },
  {
    id: 'fighters', title: ['Fighters & mods', 'Luchadores y mods'],
    options: [
      { label: ['MKT · N64', 'MKT · N64'],
        description: ['28 fighters from MKT for N64, USA Rev. 2.', '28 luchadores de MKT para N64, EE. UU. Rev. 2.'] },
      { label: ['MKT · PC', 'MKT · PC'],
        description: ['33 fighters from MKT for PC, GOG edition.', '33 luchadores de MKT para PC, edición de GOG.'] },
      { label: ['MKT · PS1', 'MKT · PS1'],
        description: ['33 fighters from MKT for PlayStation, USA v1.1.', '33 luchadores de MKT para PlayStation, EE. UU. v1.1.'] },
      { label: ['.soul', '.soul'],
        description: ['One custom fighter.', 'Un luchador personalizado.'] }
    ],
    example: feature('person', ['Character import', 'Importar personajes'],
      ['In Extras, select or drop your own copy of MKT or a .soul package. Import one fighter or a full roster. The N64, PC and PlayStation versions can coexist.',
       'En Extras, selecciona o arrastra tu propia copia de MKT o un paquete .soul. Importa a un luchador o al elenco completo. Las versiones de N64, PC y PlayStation pueden convivir.'],
      ['The game builds each fighter locally and keeps your edits when you import a full roster. Open Manage characters to check moves or update a fighter.',
       'El juego prepara a cada luchador en tu equipo y conserva tus cambios al importar el elenco completo. En la gestión de personajes puedes consultar movimientos o actualizar a un luchador.']),
    items: [
      feature('forms', ['Alternate forms', 'Formas alternativas'],
        ['Some imported fighters can borrow moves or change form. Their available forms depend on which other fighters you’ve imported from the same edition of MKT.',
         'Algunos luchadores importados pueden usar movimientos de otros o cambiar de forma. Las formas disponibles dependen de los demás luchadores que importaste de la misma edición de MKT.'],
        ['On PC and PlayStation, one fighter cycles through up to seven forms. Import the full roster from the same edition or check the move list for missing forms. Another fighter changes on command while keeping your powers and inventory.',
         'En PC y PlayStation, un luchador puede alternar entre siete formas. Importa todo el elenco de la misma edición o consulta las formas que te faltan en la lista de movimientos. Otro cambia de forma con un comando y conserva tus poderes y tu inventario.']),
      feature('palette', ['Outfits & color', 'Atuendos y colores'],
        ['Keep the original colors, pick a preset, dial in a hue or cycle through a rainbow. Preview each player’s look separately.',
         'Conserva los colores originales, elige uno de la lista, ajusta el tono o activa el arcoíris. Cada jugador puede ver su atuendo por separado.'],
        ['Randomizer can choose a color from the seed. In co-op, automatic contrast changes the second outfit when both look the same. Player two can turn it off. Local and online choices are remembered separately.',
         'Randomizer puede elegir el color según la semilla. Si ambos se ven iguales en cooperativo, el contraste automático cambia el segundo atuendo. El jugador dos puede desactivarlo. Las preferencias locales y en línea se guardan por separado.']),
      feature('exchange', ['Campaign enemies', 'Enemigos de la campaña'],
        ['Keep the original encounters, shuffle regular enemies within a stage, mix in imports or use only your chosen pool.',
         'Conserva los encuentros originales, mezcla los enemigos comunes dentro de cada nivel, combina ambos elencos o usa solo los personajes importados que elijas.'],
        ['In Mixed, set the chance of meeting an import from 0 to 100% in steps of five. Avoid duplicates or assign a replacement to each enemy type for the whole run. Bosses and scripted encounters keep their roles.',
         'En el modo mixto, ajusta la probabilidad de encontrar un luchador importado de 0 a 100 % en pasos de cinco. Evita duplicados o asigna un reemplazo por tipo para toda la partida. Los jefes y encuentros de la historia conservan su función.']),
      feature('branch', ['Fighting styles', 'Estilos de combate'],
        ['Let a replacement fight with its own style or follow the attack rhythm of the enemy it replaced.',
         'Haz que un reemplazo luche con su propio estilo o siga el ritmo de ataque del enemigo original.'],
        ['You can also change the opening opponent independently. In co-op the host picks the enemy rules, and both players see the selection before the run starts.',
         'También puedes elegir al primer rival por separado. En cooperativo, el anfitrión fija las reglas de los enemigos y ambos ven la selección antes de empezar.']),
      feature('cube', ['Create a fighter with S.O.U.L.', 'Crea un luchador con S.O.U.L.'],
        ['Start with the included example. Edit sprites, palettes, sounds, commands and moves in ordinary files without rebuilding the game.',
         'Empieza con el ejemplo incluido. Edita imágenes, paletas, sonidos, comandos y movimientos en archivos comunes sin recompilar el juego.'],
        ['Changes take effect when you open a stage again. A .soul package can carry an original character and its behavior. Keep any imports that contain assets from your own games private.',
         'Los cambios se aplican al volver a abrir un nivel. Un paquete .soul puede incluir un personaje original y su comportamiento. Mantén en privado las importaciones que contengan recursos de tus juegos.']),
      feature('mind', ['Customize AI with M.I.N.D.', 'Personaliza la IA con M.I.N.D.'],
        ['A .mind file tells a fighter when to approach, defend or attack. Edit a personal style or share one across several opponents.',
         'Un archivo .mind le indica al luchador cuándo acercarse, defenderse o atacar. Edita un estilo individual o usa el mismo para varios oponentes.'],
        ['Try one of seven shared examples in Training. Auto looks for the fighter’s own rules before using the built-in behavior. Edit the selected file and resume practice to try it.',
         'Prueba uno de los siete ejemplos compartidos en Entrenamiento. El modo automático busca primero las reglas del luchador y luego recurre al comportamiento integrado. Edita el archivo activo y reanuda la práctica para probarlo.']),
      feature('bolt', ['Eight-second power boost', 'Potenciador de ocho segundos'],
        ['With a full meter, hold Block, tap Forward twice, then press Run. Imported fighters can use unlocked specials freely for eight seconds.',
         'Con la barra llena, mantén el bloqueo, pulsa dos veces hacia adelante y luego presiona correr. Los luchadores importados pueden usar sus especiales desbloqueados sin costo durante ocho segundos.'],
        ['Eligible hits that get past a guard briefly immobilize the target instead of dealing damage. Both players can activate the boost independently, including in Training and Versus.',
         'Los golpes compatibles que superan la defensa inmovilizan al rival en lugar de causar daño. Los dos jugadores pueden activarlo por separado, incluso en Entrenamiento y Versus.'])
    ]
  },
  {
    id: 'practice', title: ['Training & Versus', 'Práctica y Versus'],
    initial: 1,
    options: [
      { label: ['½×', '½×'],
        description: ['30 seconds', '30 segundos'] },
      { label: ['1×', '1×'],
        description: ['15 seconds', '15 segundos'] },
      { label: ['2×', '2×'],
        description: ['7.5 seconds', '7,5 segundos'] }
    ],
    example: feature('replay', ['Instant replay', 'Repetición instantánea'],
      ['Press F6, click the right stick or save from Pause to keep the last 15 seconds at normal speed. In local play, player two can also use F7.',
       'Presiona F6, pulsa el stick derecho o guarda desde la pausa para conservar los últimos 15 segundos a velocidad normal. En partidas locales, el segundo jugador también puede usar F7.'],
      ['At half speed you can save 30 seconds of practice. At double speed you get 7.5 seconds. Paused time doesn’t count.',
       'A media velocidad puedes guardar 30 segundos de práctica. Al doble de velocidad, 7,5 segundos. El tiempo en pausa no cuenta.']),
    items: [
      feature('target', ['Training partners', 'Compañeros de práctica'],
        ['Practice against a stationary target, a jumping or blocking partner, an active opponent or a second player on the same device.',
         'Practica contra un blanco quieto, un rival que salta, bloquea, te sigue o ataca, o contra otra persona en el mismo equipo.'],
        ['Pick both sides independently, including imports and training guests. Mirror matches work too. All powers start unlocked and nothing you do here changes a campaign save.',
         'Elige ambos lados por separado, incluidos los personajes importados y los exclusivos de práctica. También pueden usar al mismo luchador. Todos los poderes están disponibles y la campaña queda intacta.']),
      feature('cycle', ['Drills & quick reset', 'Ejercicios y reinicio rápido'],
        ['Slow a drill down, replenish health and energy or place an item. Press R or click the left stick to retry with the same settings.',
         'Baja la velocidad, recupera salud y energía o coloca un objeto. Presiona R o pulsa el stick izquierdo para repetir con los mismos ajustes.'],
        ['Switch between half, normal and double speed. Check your last combo’s hit count and experience in Pause. Quick reset clears loose items and returns both fighters to their starting positions.',
         'Alterna entre media velocidad, normal y doble. Consulta los golpes y la experiencia del último combo al pausar. El reinicio rápido quita los objetos sueltos y devuelve a ambos al punto de partida.']),
      feature('list', ['Move lists', 'Listas de movimientos'],
        ['Pause in any mode to inspect inputs, costs, conditions and follow-ups. The guide shows the bindings for the selected player.',
         'Pausa en cualquier modo para consultar comandos, costos, condiciones y continuaciones. La guía muestra los controles del jugador elegido.'],
        ['Check either fighter in two-player modes or preview a training opponent. You can read a locked move’s requirements before earning it. Return to the pause menu without resuming the fight.',
         'Consulta a cualquiera de los dos jugadores o al rival de entrenamiento. Puedes ver los requisitos de los movimientos bloqueados y volver al menú de pausa sin reanudar la pelea.']),
      feature('swords', ['Local Versus', 'Versus local'],
        ['Win rounds, fight until one player runs out of lives or race for the most knockouts before time runs out.',
         'Gana asaltos, juega hasta que se agoten las vidas de un rival o intenta sumar más victorias por nocaut antes de que se acabe el tiempo.'],
        ['Set the timer, starting health, damage and energy. Each player picks a fighter. After the result, choose a rematch, swap fighters or change the rules without leaving the mode.',
         'Ajusta el tiempo, la salud inicial, el daño y la energía. Cada jugador elige su luchador. Al terminar, pide la revancha, cambia de luchador o modifica las reglas sin salir del modo.']),
      feature('peaks', ['Arena hazards & items', 'Peligros y objetos de la arena'],
        ['Choose among three layouts. Adjust hazard speed, change how falls are scored or turn on timed item drops.',
         'Elige entre tres arenas. Ajusta la velocidad de los peligros, decide qué ocurre al caer o activa la aparición periódica de objetos.'],
        ['A fall can cost health or a life. Switch crushing hazards to damage only or turn them off. Each fighter can carry three items for healing, energy, defense or extra damage.',
         'Una caída puede costar salud o una vida. Los aplastamientos pueden causar solo daño o desactivarse. Cada luchador puede llevar tres objetos de salud, energía, defensa o daño extra.']),
      feature('film', ['Replay gallery', 'Galería de repeticiones'],
        ['Open Extras to browse clips from all modes, newest first. Play them offline, pause, resume or open their folder.',
         'En Extras puedes ver clips de todos los modos, del más reciente al más antiguo. Reprodúcelos sin conexión, páusalos o abre su carpeta.'],
        ['To watch a friend’s clip, put their .azclip file in your replay folder. You’ll need a compatible game version and the same fighters. Watching a clip leaves your saves alone.',
         'Para ver un clip de un amigo, coloca su archivo .azclip en la carpeta de repeticiones. Necesitas una versión compatible del juego y los mismos luchadores. Ver el clip no afecta tus partidas.'])
    ]
  },
  {
    id: 'picture', title: ['Video & audio', 'Video y audio'],
    initial: 1,
    options: [
      { label: ['4:3', '4:3'],
        description: ['Original field of view.', 'Campo de visión original.'] },
      { label: ['16:9', '16:9'],
        description: ['More scenery on both sides.', 'Más paisaje a ambos lados.'] }
    ],
    example: feature('screen', ['Widescreen', 'Pantalla panorámica'],
      ['Switch from 4:3 to 16:9 to see farther on both sides. The extra view keeps the same movement and encounter timing.',
       'Cambia de 4:3 a 16:9 para ver más a ambos lados. La vista ampliada conserva los movimientos y el ritmo de los encuentros.'],
      ['Keep the status bars in their original position or move them to the screen edges. The illustration uses the website artwork to compare the two views.',
       'Deja las barras en su lugar original o llévalas a los bordes. La ilustración usa el paisaje del sitio para comparar las dos vistas.']),
    items: [
      feature('speed', ['High refresh rates', 'Alta frecuencia de actualización'],
        ['Use a frame limit from 30 to 360 FPS or leave it uncapped. Smooth motion fills the gaps between the original 30 steps per second.',
         'Limita los cuadros por segundo entre 30 y 360 o quita el límite. La opción de movimiento fluido interpola los 30 pasos por segundo del original.'],
        ['The game clock stays the same. Try V-Sync to match the display. F2 cycles through frame limits and F3 switches motion smoothing on or off.',
         'El juego conserva su ritmo. Prueba la sincronización vertical para seguir la frecuencia de tu pantalla. F2 cambia el límite de cuadros y F3 activa o desactiva la interpolación.']),
      feature('layers', ['Original & enhanced graphics', 'Gráficos originales y mejorados'],
        ['Start at the original 240p or render at window resolution. Tune scaling, pixel filtering and antialiasing up to 8×.',
         'Elige los 240p originales o la resolución de tu ventana. Ajusta la escala, el filtro de píxeles y el suavizado de bordes hasta 8×.'],
        ['Start with an Original or Enhanced preset and fine-tune individual settings. Effect Blending lets you choose how translucent layers and light combine, independently of your selected presentation.',
         'Parte de una configuración original o mejorada y personaliza cada ajuste. La mezcla de efectos cambia cómo se combinan la luz y las transparencias, independientemente de la presentación elegida.']),
      feature('disc', ['Two presentations', 'Dos presentaciones'],
        ['With your own N64 and US PlayStation media, switch the artwork, sound and story presentation outside gameplay.',
         'Con tus copias de N64 y PlayStation de EE. UU., cambia el arte, el sonido y la presentación de la historia fuera de la partida.'],
        ['Choose the original pages or disc cinematics under Video. The gallery can play all 28 movies with just the supported disc installed. Gameplay still requires the N64 version. Online co-op skips movie breaks.',
         'En Video, elige las páginas originales o las cinemáticas del disco. La galería permite ver los 28 videos solo con el disco compatible. Para jugar necesitas la versión de N64. El cooperativo en línea omite las cinemáticas.']),
      feature('film', ['Remaster Cinematics', 'Remaster Cinematics'],
        ['The optional app processes your own movies offline at 1440 × 1080, with 4:3 framing, 24 FPS motion and restored stereo audio.',
         'La aplicación opcional procesa tus videos sin conexión a 1440 × 1080, con encuadre 4:3, movimiento a 24 FPS y audio estéreo restaurado.'],
        ['Start a batch, skip a movie or stop and return later. Finished copies are picked up automatically. If a copy is missing or damaged, the game plays the original.',
         'Inicia un lote, salta un video o detente y vuelve más tarde. El juego usa automáticamente las copias terminadas. Si una falta o está dañada, reproduce el original.']),
      feature('audio', ['Sound mix', 'Mezcla de audio'],
        ['Adjust music and effects separately, set the overall volume and choose stereo or mono output.',
         'Ajusta la música y los efectos por separado, regula el volumen general y elige entre sonido estéreo o mono.'],
        ['Voices follow the effects slider. You can mute the game when you switch windows and decide separately whether gameplay should pause in the background.',
         'El volumen de los efectos también controla las voces. Al cambiar de ventana puedes silenciar el juego y decidir por separado si quieres pausarlo en segundo plano.'])
    ]
  },
  {
    id: 'controls', title: ['Controls', 'Controles'],
    options: [
      { label: ['Keyboard', 'Teclado'],
        description: ['C turns, D uses an item, F6 saves a replay.', 'C gira, D usa un objeto, F6 guarda una repetición.'] },
      { label: ['Gamepad', 'Control'],
        description: ['LT turns, RT uses an item, pressing the right stick saves a replay.', 'LT gira, RT usa un objeto, pulsar el stick derecho guarda una repetición.'] }
    ],
    example: feature('pad', ['Player controls', 'Controles por jugador'],
      ['Set up two layouts independently. Use two controllers, a keyboard and a controller, or share a keyboard with separate keys.',
       'Configura dos esquemas independientes. Usa dos controles, un teclado y un control o comparte el teclado con teclas distintas.'],
      ['The example shows player one’s default bindings. Pick a preferred device in Options and change assignments for a local session.',
       'El ejemplo muestra los botones predeterminados del primer jugador. Elige un dispositivo en Opciones y cambia la asignación para una sesión local.']),
    items: [
      feature('sliders', ['Classic & modern inputs', 'Controles clásicos y modernos'],
        ['Keep manual turning or face the way you walk. Switch to automatic running or combine an attack button with a direction.',
         'Conserva el giro manual o mira hacia donde caminas. Activa la carrera automática o combina un botón de ataque con una dirección.'],
        ['With automatic turning, hold Turn to walk backward. With automatic running, hold Run to walk. For The Character, combine Low Punch with a direction to perform a special. Jumping with the kick buttons requires both modern attacks and modern specials.',
         'Con el giro automático, mantén el botón de giro para caminar hacia atrás. Con la carrera automática, mantén correr para caminar. Con el personaje original, combina el golpe bajo con una dirección para hacer un especial. Saltar con los botones de patada requiere ataques y especiales modernos.']),
      feature('pad', ['Remapping & vibration', 'Asignación de botones y vibración'],
        ['Reassign keys and buttons for each player. Adjust the stick threshold and switch controller vibration on or off.',
         'Asigna teclas y botones a cada jugador. Ajusta el umbral del stick y activa o desactiva la vibración.'],
        ['Choosing a button already in use swaps the two assignments. In a local match, reconnect a controller and select it again from Pause. Online, both players use their own first-player layout.',
         'Si eliges un botón ocupado, se intercambian las asignaciones. En una partida local, vuelve a conectar el control y selecciónalo en la pausa. En línea, cada persona usa su propia configuración del primer jugador.']),
      feature('text', ['Accessible game text', 'Texto accesible'],
        ['Choose original lettering, high-resolution text in the same style or a single easy-to-read font with a dark outline.',
         'Elige las letras originales, texto en alta resolución que conserva el estilo o una fuente legible con contorno oscuro.'],
        ['Accessible text applies to menus too. For a personal look, replace individual text styles with your own TrueType or OpenType fonts in the local fonts folder.',
         'El texto accesible también se aplica a los menús. Para personalizarlo, sustituye cada estilo por tus propias fuentes TrueType u OpenType en la carpeta local de fuentes.']),
      feature('cursor', ['Menus & quick actions', 'Menús y accesos rápidos'],
        ['Navigate with the mouse, keyboard or controller. Open Pause to inspect moves, save a clip or change options without leaving a session.',
         'Navega con el mouse, el teclado o el control. Abre la pausa para consultar movimientos, guardar un clip o cambiar opciones durante la partida.'],
        ['Unavailable menu items stay in place and the cursor skips them. Press F11 to switch fullscreen, or use the pause menu on a controller. F1 shows performance and connection details. You can export a local diagnostics file from Extras.',
         'Las opciones no disponibles conservan su lugar y el cursor las salta. Presiona F11 para cambiar a pantalla completa o usa la pausa con un control. F1 muestra datos de rendimiento y conexión. Desde Extras puedes exportar un archivo de diagnóstico local.']),
      feature('drive', ['Local profiles & media', 'Perfil y archivos locales'],
        ['Absolute Zero runs natively on Windows, Linux and Steam Deck. Your settings, saves, imports and clips stay in your local profile.',
         'Absolute Zero funciona de forma nativa en Windows, Linux y Steam Deck. Las opciones, partidas, importaciones y repeticiones quedan en tu perfil local.'],
        ['The game reads your own media once to build local resources and leaves the originals untouched. Refreshing installed resources preserves your saves, settings and edited characters.',
         'El juego lee tus copias para crear los recursos locales sin alterar los originales. Actualizar esos recursos conserva tus partidas, opciones y personajes editados.'])
    ]
  }
];

// Match both languages, including unaccented queries, "coop" and dotted package names.
function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.·‐‑-]/g, '');
}

const groups = topics.map(topic => ({
  topic,
  entries: [topic.example, ...topic.items].map(item => {
    const fields = [topic.title, item.title, item.summary, item.detail];
    if (item === topic.example) {
      for (const option of topic.options) fields.push(option.label, option.description);
    }
    return { item, text: normalize(fields.flat().join(' ')) };
  })
}));

export function searchFeatures(query) {
  const terms = normalize(query.trim()).split(/\s+/);
  return groups.map(({ topic, entries }) => ({
    topic,
    matches: entries.filter(({ text }) => terms.every(term => text.includes(term))).map(entry => entry.item)
  })).filter(group => group.matches.length);
}
