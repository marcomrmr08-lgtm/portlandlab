// © 2026 Marco Martínez. Todos los derechos reservados. Ver LICENSE.
// Fichas de estudio: resúmenes propios de Flexeo School basados en Hayes, Strosahl y Wilson (2011).
// Las ideas son de los autores; la redacción es original. Las citas literales son breves y llevan su página.
import { esc } from './ui.js';
import { volver, nav } from './comun.js';
import { ILUSTRACION } from './ilustraciones.js';
import { PILAR } from './procesos.js';

const REF = 'Hayes, S. C., Strosahl, K. D. y Wilson, K. G. (2011). <i>Terapia de Aceptación y Compromiso: proceso y práctica del cambio consciente (mindfulness)</i>. Desclée de Brouwer.';

// Iconos de trazo para las tarjetas
const ICO = {
  dilema: '<path d="M30 62 Q50 30 70 62" /><circle cx="50" cy="36" r="5" class="r"/><path d="M38 70 h24"/>',
  fundamentos: '<path d="M28 70 h44 M34 70 V44 M50 70 V44 M66 70 V44 M26 44 L50 28 L74 44 Z"/>',
  modelo: '<polygon points="50,24 72,37 72,63 50,76 28,63 28,37"/><path d="M50 24 V76 M28 37 L72 63 M72 37 L28 63" class="f"/>',
  presente: '<circle cx="50" cy="50" r="13"/><circle cx="50" cy="50" r="24" class="f"/>',
  yo: '<circle cx="50" cy="50" r="24"/><circle cx="50" cy="50" r="7" class="r"/>',
  aceptacion: '<path d="M26 44 Q50 76 74 44"/>',
  defusion: '<path d="M28 38 h44 M28 52 h30 M28 66 h18"/>',
  valores: '<path d="M50 24 L57 43 L77 43 L61 55 L67 75 L50 63 L33 75 L39 55 L23 43 L43 43 Z" class="r"/>',
  accion: '<path d="M28 66 L48 46 L60 58 L76 36 M64 36 h12 v12"/>',
};
const icono = (k, s = 56) => `<svg viewBox="0 0 100 100" width="${s}" height="${s}" aria-hidden="true" class="es-ico"><polygon points="50,3 91,26.5 91,73.5 50,97 9,73.5 9,26.5" class="h"/><g>${ICO[k] || ICO.modelo}</g></svg>`;

export const FICHAS = [
  {
    id: 'dilema', k: 'dilema', tipo: 'Fundamentos', titulo: 'El dilema del sufrimiento humano', cap: 'Capítulo 1', pags: '19–44', min: 5,
    lema: 'Sufrir no es raro: es humano.',
    idea: 'El sufrimiento psicológico no es una anomalía que les pasa a unos pocos, sino algo que atraviesa la vida de casi todo el mundo. La ACT parte de una idea incómoda: procesos normales y muy útiles —sobre todo el lenguaje— son los mismos que, aplicados donde no sirven, nos hacen sufrir. Por eso, en lugar de catalogar síndromes, propone mirar los procesos que hay debajo de cualquier diagnóstico.',
    claves: [
      ['Normalidad destructiva', 'Frente a la idea de que lo natural es estar bien, la ACT asume que mecanismos sanos pueden generar daño cuando se exageran o se aplican al mundo interior.'],
      ['El lenguaje, de doble filo', 'Nos deja planificar, anticipar y cooperar… y también revivir el dolor, compararnos con un ideal y temer lo que aún no ha pasado.'],
      ['Fusión cognitiva', 'Tomarse los pensamientos al pie de la letra, como si fueran la realidad y no algo que la mente produce.'],
      ['Evitación experiencial', 'Intentar no sentir, no recordar o no pensar lo que duele. Alivia a corto plazo y estrecha la vida a largo plazo.'],
      ['Dolor y sufrimiento', 'El dolor viene con la vida. El sufrimiento crece cuando la mente trata ese dolor como un problema que hay que eliminar.'],
    ],
    recursos: [
      ['El árbol del conocimiento', 'La historia del Génesis como imagen de lo que ganamos y perdemos al poder evaluarlo todo, incluidos nosotros mismos.'],
      ['El canto de las sirenas', 'Odiseo atado al mástil: la fusión y la evitación prometen algo irresistible y nos llevan contra las rocas.'],
      ['Una alergia al mundo interior', 'Como el sistema inmune que ataca al propio cuerpo, la mente aplica su modo de resolver problemas contra nuestras emociones.'],
    ],
    citas: [['es normal ser “anormal”', 29], ['un objetivo de vida saludable no es tanto sentirse bien como sentir bien', 40]],
    preguntas: ['¿Qué habilidad útil de tu mente se vuelve en tu contra cuando algo duele?', '¿Recuerdas una vez en que luchar contra un malestar lo hizo más grande?', '¿Cómo transmitirías al grupo que sufrir no significa estar «roto»?'],
  },
  {
    id: 'fundamentos', k: 'fundamentos', tipo: 'Fundamentos', titulo: 'Los fundamentos de la ACT', cap: 'Capítulo 2', pags: '46–82', min: 7,
    lema: 'Lo que importa es si funciona.',
    idea: 'La ACT se apoya en dos pilares. El contextualismo funcional: no preguntamos si un pensamiento es verdadero, sino si ayuda a la persona a ir hacia donde quiere. Y la Teoría del Marco Relacional (RFT): el lenguaje nos permite relacionar cualquier cosa con cualquier cosa, y al hacerlo trasladamos funciones de un lado a otro. Por eso una palabra o un recuerdo pueden doler casi como el hecho mismo.',
    claves: [
      ['Acto en contexto', 'Toda conducta se entiende por su función. La pregunta de cabecera es «¿al servicio de qué está esto?».'],
      ['Verdad pragmática', 'En vez de discutir si un pensamiento es cierto, miramos si es útil en este momento y para este objetivo.'],
      ['Marcos relacionales', 'Aprendemos relaciones en un sentido y la mente deduce el resto. Un niño arañado por un gato puede asustarse luego solo con oír la palabra «gato».'],
      ['Las redes crecen, no se borran', 'No se desaprende un pensamiento: se le añaden nuevas relaciones. Es más fácil cambiar su impacto que su contenido.'],
      ['Tres maneras de seguir reglas', 'Por agradar o rebelarse (plegamiento), porque la experiencia dice que funcionan (rastreo) o porque conectan con lo que valoramos (incrementación).'],
      ['Dos modos de mente', 'El modo de resolver problemas es útil fuera, pero se desborda dentro. Existe otro modo: notar, apreciar y elegir.'],
    ],
    recursos: [
      ['«¿Y eso está al servicio de…?»', 'Pregunta corta para pasar del contenido de lo que dice el cliente a la función que cumple.'],
      ['Una palabra de mil maneras', 'Decir «naranja» muy despacio, cantada o con voz de dibujos animados: la palabra es la misma y su efecto cambia.'],
      ['Cinco formas de oír un pensamiento', 'Ante «si salgo de casa me dará pánico»: tratarlo como un acto, notarlo sin discutirlo, buscar contextos en los que no manda, probar a actuar mientras se dice en voz alta, imaginar qué harías si lo dijera alguien a quien quieres.'],
    ],
    citas: [['En todas las formas de contextualismo y en ACT, lo que es cierto es lo que funciona.', 52], ['ACT es a-ontológica, no anti-ontológica.', 56]],
    preguntas: ['¿Qué norma sigues en consulta por quedar bien y cuál porque te funciona?', '¿Cómo puedes cambiar el impacto de un pensamiento sin discutir si es verdad?', '¿Qué pregunta de función usarías con el grupo?'],
  },
  {
    id: 'modelo', k: 'modelo', tipo: 'Modelo', titulo: 'El modelo de flexibilidad psicológica', cap: 'Capítulo 3', pags: '84–129', min: 8,
    lema: 'Seis procesos, tres maneras de estar en la vida.',
    idea: 'El Hexaflex reúne seis procesos que, juntos, forman la flexibilidad psicológica. Cada uno tiene un polo rígido que explica buena parte del sufrimiento. Se agrupan en tres estilos que funcionan como las patas de un taburete: abierto (aceptación y defusión), centrado (momento presente y yo como contexto) y comprometido (valores y acción comprometida). Si una pata falla, todo se tambalea.',
    tabla: [
      ['Evitación experiencial', 'Aceptación'], ['Fusión cognitiva', 'Defusión'], ['Atención rígida al pasado o al futuro', 'Momento presente'],
      ['Apego al yo concepto', 'Yo como contexto'], ['Perder el contacto con los valores', 'Valores'], ['Inacción, impulsividad, evitación', 'Acción comprometida'],
    ],
    claves: [
      ['Tres estilos de respuesta', 'Abierto para hacer sitio a lo que hay dentro, centrado para estar aquí y desde una perspectiva estable, comprometido para moverse hacia lo que importa.'],
      ['Tres formas de vivir el yo', 'El yo como historia (concepto), el yo que se da cuenta momento a momento (proceso) y el yo como lugar desde el que se observa (contexto).'],
      ['La perspectiva se aprende', 'Surge de relaciones como yo–tú, aquí–allí y ahora–entonces. Por eso es social: no hay «yo» sin «tú».'],
      ['Mindfulness, en ACT', 'Son los cuatro procesos del lado izquierdo del Hexaflex: aceptación, defusión, momento presente y yo como contexto.'],
      ['Todo está conectado', 'Trabajar un proceso activa los demás. El Hexaflex sirve a la vez para entender el caso, planificar y seguir el avance.'],
    ],
    recursos: [
      ['Jamón, jamón, jamón', 'Repetir una palabra deprisa durante unos 30 segundos hasta que pierde su significado y se queda en sonido.'],
      ['Si no sabes qué es «juzzwuzz», da una palmada', 'Un ejemplo rápido de cómo las palabras nos empujan a actuar aunque no haga falta.'],
      ['Preguntas de perspectiva', '«Si tú fueras yo y yo fuera tú, ¿qué sentirías?». Entrenan el cambio de punto de vista.'],
      ['El taburete de tres patas', 'Para explicar al grupo los tres estilos y ver cuál está más flojo en cada uno.'],
    ],
    citas: [['estar en contacto con el momento presente, como ser humano consciente, de manera total y sin necesidad de defensa (...) y persistir en una conducta, o cambiarla, en función de los valores elegidos', 126]],
    preguntas: ['¿Cuál es tu pata más firme y cuál la más floja?', 'En tu intervención, ¿qué otros procesos del Hexaflex van a aparecer?', '¿Cómo explicarías el Hexaflex en un minuto?'],
  },
  {
    id: 'presente', k: 'presente', tipo: 'Proceso', titulo: 'Momento presente', cap: 'Capítulo 7', pags: '243–262', min: 6,
    lema: 'Lo único que hay es ahora.',
    idea: 'Se trata de poder llevar la atención al aquí y ahora de forma flexible y voluntaria: ampliarla, estrecharla y volver cuando se escapa. El pasado y el futuro solo existen como historias que suceden en este momento; el problema aparece cuando esas historias se llevan toda la atención y la vida se escurre por debajo.',
    rigidez: ['Piloto automático, como si la vida pasara de largo.', 'Rumiar lo que salió mal o preocuparse por lo que vendrá.', 'Hablar deprisa y en bucle, con la mirada perdida.'],
    flexibilidad: ['Notar lo que ocurre dentro y fuera, momento a momento.', 'Ampliar o estrechar el foco según lo que pida la situación.', 'Darse cuenta de que la atención se ha ido y traerla de vuelta con suavidad.'],
    claves: [
      ['Dos tipos de dificultad', 'Que falte entrenamiento para atender (más común en niños o en dificultades del desarrollo) o que la atención quede atrapada por la fusión y la evitación.'],
      ['Ir más despacio', 'Bajar el ritmo de la conversación rompe el automatismo y deja ver lo que la prisa tapa.'],
      ['No es relajación', 'Puede relajar, pero el objetivo es una atención más flexible, no sentirse mejor.'],
    ],
    recursos: [
      ['Modo «resolver problemas» y modo «atardecer»', 'Uno categoriza y arregla; el otro nota y aprecia. Útil para presentar el trabajo con el presente.'],
      ['Centrarse al empezar', 'Uno o dos minutos con la respiración, el cuerpo o los cinco sentidos para marcar el paso de la charla al trabajo.'],
      ['Repetir despacio', 'Devolver al cliente sus propias palabras muy lentamente y preguntarle dónde las nota en el cuerpo.'],
      ['Las plantas de los pies', 'Llevar la atención a los pies: sencillo y útil incluso con personas a las que les cuesta mucho centrarse.'],
      ['Diez respiraciones', 'Una alarma en el móvil varias veces al día para parar y notar diez respiraciones completas.'],
      ['Tareas cotidianas', 'Fregar, planchar o caminar notando lo que se ve, se oye y se siente.'],
    ],
    cuidado: ['No venderlo como un truco para estar bien.', 'Adaptar el lenguaje: «entrenar la atención» puede encajar mejor que «mindfulness».', 'El terapeuta también se centra. Ante la duda, primero centrarse.'],
    citas: [['Lo que hay, es el ahora, ahora y ahora.', 244], ['¡Si dudas, ante todo, céntrate!', 262]],
    preguntas: ['¿Cómo vas a ayudar al grupo a pasar del modo «resolver problemas» al modo «atardecer»?', '¿Qué ancla vas a usar: la respiración, los sonidos, los pies…?', '¿Cómo vas a marcar el ritmo con tu voz y tus pausas?'],
  },
  {
    id: 'yo', k: 'yo', tipo: 'Proceso', titulo: 'Yo como contexto', cap: 'Capítulo 8', pags: '264–288', min: 12,
    lema: 'Eres el tablero, no las piezas.',
    intro: [
      'Solemos vivir pegados a una historia sobre quiénes somos: «soy ansioso», «soy de los que no se rinden», «yo soy así». Esa historia, sea buena o mala, se defiende como si fuera la propia vida, y todo lo que no encaja en ella se esquiva o se reinterpreta. El problema no es que la historia sea negativa, sino que nos identificamos con ella.',
      'La ACT distingue tres maneras de vivir el «yo». El <b>yo concepto</b> es esa historia. El <b>yo como proceso</b> es el darse cuenta, momento a momento, de lo que pienso y siento. Y el <b>yo como contexto</b> es el lugar desde el que se observa todo lo anterior: no es un contenido más, sino la perspectiva que lo contiene. El que mira hoy es el mismo que miraba con siete años, aunque el cuerpo, los roles y las ideas hayan cambiado.',
      'Por qué importa: desde esa perspectiva, los pensamientos y emociones difíciles pueden aparecer sin amenazar quiénes somos. Es el «espacio seguro» que hace posible la aceptación y la defusión. No se aprende explicándolo, sino viviéndolo en ejercicios y metáforas.',
    ],
    enSesion: [
      ['Cuándo trabajarlo', 'La persona dice «yo soy así» y defiende su historia aunque le haga daño; se incomoda cuando la conversación sale de su relato habitual; depende mucho de la mirada de otros o se siente vacía cuando está sola.'],
      ['Señales de avance', 'Empieza a hablar de sus pensamientos «desde fuera» («me doy cuenta de que mi mente me dice…»), y sobre todo cuando lo hace de forma espontánea. Otra muy buena señal: poder reírse de sí misma con cariño.'],
    ],
    practicas: [
      {
        nombre: 'El ejercicio del observador', duracion: '10–12 min', formato: 'Grupal o individual',
        para: 'Que la persona contacte, como experiencia y no como idea, con el «yo» que observa y que ha estado presente toda su vida.',
        entrada: '«Vamos a hacer un ejercicio para notar algo que siempre está ahí y casi nunca miramos. No se puede hacer mal: cualquier cosa que aparezca vale.»',
        pasos: [
          '<b>Centrar.</b> Ojos cerrados o la mirada en un punto del suelo. Un minuto notando la respiración.',
          '<b>El cuerpo, ahora.</b> «Nota tu postura en la silla, los puntos donde tu cuerpo toca el asiento. Nota cualquier emoción que haya y los pensamientos que pasan.» Y después: «Date cuenta de que hay alguien que está notando todo esto. A esa parte la llamaremos el yo observador.»',
          '<b>Un recuerdo del verano pasado.</b> «Trae un recuerdo cualquiera y levanta un dedo cuando lo tengas. Mira alrededor: qué veías, qué oías, qué sentías. Y nota que había alguien detrás de tus ojos viendo todo eso. Tú estabas allí entonces y estás aquí ahora.»',
          '<b>La adolescencia y la infancia.</b> Repetir con un recuerdo de adolescente y otro de los 6 o 7 años: notar la escena y notar a quien miraba. «No te pido que lo creas; solo que compruebes si, en algún sentido, eres el mismo que miraba entonces.»',
          '<b>Lo que cambia y lo que no.</b> Recorrer cuatro ámbitos. El cuerpo: ha crecido, enfermado y sanado. Los roles: hijo, amigo, profesional. Las emociones: van y vienen. Los pensamientos: cambian sin parar y a veces nos arrastran. Tras cada uno: «Tienes un cuerpo, roles, emociones y pensamientos… y tú has estado ahí a través de todo.»',
          '<b>Volver.</b> Imaginar la sala, notar los sonidos y abrir los ojos cuando cada uno quiera.',
        ],
        despues: ['¿Qué has notado?', '¿Hubo algún momento en que sintieras a ese que observa?', '¿Qué fue más fácil y qué más difícil?'],
        consejos: ['Preguntar por la experiencia, no interpretarla ni sacar la moraleja.', 'En grupo, pedir recuerdos neutros o agradables: no es momento de abrir heridas.'],
        dificultades: [
          ['«No he notado nada»', 'Está bien. Puedes preguntar con curiosidad: «¿y quién se dio cuenta de que no notaba nada?».'],
          ['A alguien le inquieta o lo vive como un vacío', 'No forzar. Volver a algo concreto, como los pies en el suelo o la respiración, y trabajar el presente antes de insistir.'],
          ['Se vuelve una charla filosófica', 'No discutir. «Fíjate en ese pensamiento… ¿y quién lo está notando?».'],
        ],
      },
      {
        nombre: 'Completo, entero, perfecto', duracion: '5 min', formato: 'Grupal',
        para: 'Mostrar por experiencia que no hay paz en el terreno del contenido: cada etiqueta positiva sobre uno mismo trae su contraria.',
        entrada: '«Voy a decir unas palabras. Tú solo observa qué aparece en tu mente mientras las escuchas.»',
        pasos: [
          '<b>Centrar.</b> Dos o tres respiraciones profundas. Notar el pequeño momento de pausa entre inspirar y espirar.',
          '<b>Las palabras.</b> Decir muy despacio, con pausas: «Estoy… entero… completo… perfecto».',
          '<b>Opcional.</b> Probar con palabras negativas y observar que la mente también protesta contra ellas.',
          '<b>Abrir los ojos</b> y comentar.',
        ],
        despues: ['¿Qué palabra pesó más?', '¿Qué te respondió la mente?', '¿Te diste cuenta de que te aplicaste las palabras a ti?'],
        consejos: ['Casi todo el mundo responde por dentro con «sí, pero no soy perfecto». Ese es el punto: cada polo atrae al opuesto.', 'Al final, señala algo que casi nadie nota: nunca pedí que se aplicaran las palabras a sí mismos. La mente lo hizo sola.', 'Si encaja, cuenta que «per-fecto» viene de «bien hecho»: quizá la perfección tiene más que ver con estar presente que con valer.'],
        dificultades: [['Alguien se siente mal al oírlo', 'Validarlo como dato: «eso que ha aparecido es justo lo que queríamos ver».']],
      },
    ],
    metafora: {
      nombre: 'El tablero de ajedrez', cuando: 'Cuando la persona vive su malestar como una guerra contra sí misma: pensamientos «buenos» contra «malos», confianza contra ansiedad.',
      texto: [
        'Imagina un tablero que se extiende sin fin en todas direcciones, lleno de piezas blancas y negras. Las piezas son tus pensamientos, emociones y recuerdos, y forman bandos: la ansiedad, la tristeza y los recuerdos duros por un lado; la confianza y los pensamientos animosos por otro.',
        'Lo que hacemos casi siempre es subirnos al caballo blanco y salir a ganar la guerra. Pero hay un problema: si tienes que ganar esta batalla, una parte de ti es tu enemigo. Y como estás al mismo nivel que las piezas, pueden parecer tan grandes como tú o más. Cuanto más luchas, más espacio ocupan en tu vida. Y la guerra no termina nunca.',
      ],
      dialogo: [['T', 'Si en esta imagen no fueras ninguna pieza, ¿quién podrías ser?'], ['C', '¿El jugador?'], ['T', 'Puede ser lo que has intentado ser. Pero el jugador tiene mucho que perder según cómo vaya la partida. ¿Y si tampoco fueras el jugador?'], ['C', '… ¿El tablero?'], ['T', 'Mira qué pasa al verlo así. El tablero está en contacto con todas las piezas, las sostiene sin esfuerzo y no tiene que ganar nada. Las piezas te necesitan a ti; no eres tú quien está dentro de ellas.']],
      cierre: [
        '<b>Versión física.</b> Un tablero o una hoja en el suelo con objetos encima, agradables y desagradables. Que la persona note que sostenerlos no le cuesta nada al tablero.',
        '<b>Para usarla después.</b> En cualquier momento de la sesión: «¿Ahora estás a nivel de pieza o de tablero?».',
        '<b>Puente a la acción.</b> El tablero puede moverse en la dirección que elija con todas las piezas encima.',
        '<b>Si pregunta «¿y cómo me pongo en el tablero?».</b> Mejor no responder con una técnica: «Lo iremos viendo. De momento, solo nota lo difícil que es no pelear con los pensamientos cuando crees que son tú».',
      ],
    },
    errores: [
      ['Convencer con argumentos', 'Explicar por qué no debería creerse sus pensamientos alimenta el mismo sistema verbal que lo atrapa. Mejor ejercicios que razones.'],
      ['Convertirlo en un logro', '«Yo ya estoy en el tablero» puede ser una nueva historia del yo, ahora con orgullo. Volver a la experiencia del momento.'],
      ['Predicar la espiritualidad', 'Usar las imágenes con las que conecta la persona, como el cielo y las nubes o la oración, sin defender ninguna creencia.'],
    ],
    cita: ['tú las contienes a ellas, no son ellas las que te contienen a ti', 277],
    conecta: [
      ['presente', 'Momento presente', 'La toma de perspectiva es el espacio; la atención al presente es el movimiento dentro de él. Van de la mano.'],
      ['aceptacion', 'Aceptación y defusión', 'Desde el observador es más fácil hacer sitio. Por ejemplo, ver «soy una mala persona» escrito en un papel lejano y notar que quien lo lee no es el papel.'],
      ['valores', 'Valores', 'Soltar la historia del yo suele dejar ver lo que de verdad importa, como dar y recibir cariño.'],
    ],
  },
  {
    id: 'aceptacion', k: 'aceptacion', tipo: 'Proceso', titulo: 'Aceptación', cap: 'Capítulo 10', pags: '320–346', min: 7,
    lema: 'Soltar la cuerda.',
    idea: 'Aceptar es abrirse de forma activa y elegida a lo que se siente, se piensa o se recuerda, sobre todo cuando es difícil, porque eso permite moverse hacia lo que importa. No es resignarse, aguantar ni rendirse. Estar dispuesto es dar el salto; aceptar es lo que haces con la experiencia una vez dentro.',
    rigidez: ['Evitar situaciones, escapar o intentar controlar lo que se siente.', 'Una vida cada vez más pequeña para no sentir.', 'Evitar sin darse cuenta de que se está evitando.'],
    flexibilidad: ['Hacer sitio a lo incómodo con curiosidad.', 'Dar pasos pequeños, pero de verdad.', 'Llevar las emociones difíciles consigo mientras se avanza.'],
    claves: [
      ['Dolor limpio y dolor sucio', 'El limpio es el malestar natural ante lo que pasa. El sucio es el que añadimos al luchar contra el limpio.'],
      ['Disposición, todo o nada', 'Se puede elegir lo grande que es el salto (cuánto tiempo, en qué situación), pero no saltar a medias.'],
      ['No es exposición clásica', 'El objetivo no es que baje la ansiedad, sino ampliar lo que la persona puede hacer con ella presente.'],
    ],
    recursos: [
      ['Tirar de la cuerda con un monstruo', 'Cuanto más tiras, más tira él. La salida no es ganar, sino soltar la cuerda.'],
      ['El vagabundo en la fiesta', 'Invitaste a todo el barrio. Si vigilas la puerta para que no entre, te pierdes la fiesta.'],
      ['Saltar', 'Desde un libro o desde una silla, saltar es saltar. Se elige la altura, no la manera.'],
      ['El mando de la disposición', 'La historia no se puede bajar de volumen; la disposición, sí. Al subirla, baja el dolor sucio.'],
      ['Darle forma', 'Imaginar la emoción fuera, a un metro, y describir su tamaño, color, forma y peso.'],
      ['Llevarse las llaves', 'Cada llave es algo que se evita. Cogerlas no impide ir a ningún sitio, y algunas abren puertas.'],
    ],
    cuidado: ['Demasiada explicación: la aceptación se practica, no se razona.', 'No forzar ni convencer; dejar claro que se puede parar.', 'No sobreproteger: la compasión también puede sabotear.'],
    citas: [['Metafóricamente, aceptación significa dejar de cavar como medio para salir del agujero.', 324], ['Estar “medio dispuesto” es como estar “medio embarazada”', 331]],
    preguntas: ['¿A qué experiencia vas a invitar al grupo a hacerle sitio?', '¿Ejercicio vivencial o metáfora? ¿Cuánto tiempo?', '¿Cómo dejarás claro que se puede parar en cualquier momento?'],
  },
  {
    id: 'valores', k: 'valores', tipo: 'Proceso', titulo: 'Valores', cap: 'Capítulo 11', pags: '348–379', min: 8,
    lema: 'Una brújula, no un destino.',
    idea: 'Los valores son direcciones elegidas libremente: cualidades de la manera de actuar que nunca se terminan de alcanzar. Se diferencian de los objetivos, que sí se cumplen y se tachan de una lista. Valorar es algo que se hace, no algo que se siente, y se elige con razones pero no por razones.',
    rigidez: ['Vivir para evitar el malestar y aplazar la vida: «cuando se me pase…».', 'Valores impuestos: «tengo que», por agradar o por no defraudar.', 'Agarrarse a un valor de forma rígida, hasta que asfixia.'],
    flexibilidad: ['Saber qué importa y en qué dirección se quiere ir.', 'Sostener los valores con suavidad y perseguirlos con empeño.', 'Dar ya un paso pequeño en esa dirección.'],
    claves: [
      ['Valor y objetivo', 'Casarse es un objetivo; ser una pareja cariñosa es un valor. Para distinguirlos: «¿al servicio de qué está esto?».'],
      ['Elegir y decidir', 'Decidir es seleccionar por razones. Elegir es seleccionar aunque haya razones, sin que ellas manden.'],
      ['Detrás del dolor, un valor', 'Lo que más duele suele señalar lo que más importa.'],
    ],
    recursos: [
      ['Los calcetines de rombos', 'Nadie siente pasión por ellos, pero cualquiera podría actuar como si le importaran. Valorar es actuar.'],
      ['Elige una mano', 'Dos puños cerrados: «¡elige uno!». Se puede elegir sin necesitar razones.'],
      ['¿Qué quieres que represente tu vida?', 'Imaginar lo que te gustaría que dijeran de ti. Hay versiones más ligeras, como una fiesta de despedida.'],
      ['El epitafio', 'Una frase sobre lo que representó tu vida. Muestra la distancia entre lo que importa y lo que se hace.'],
      ['La diana', 'Marcar lo cerca o lejos del centro que se está viviendo hoy según un valor.'],
      ['¿Y si nadie lo supiera?', 'Comprobar si un valor seguiría importando sin aplauso, para detectar el «tengo que».'],
    ],
    cuidado: ['No moralizar ni usar la elección para culpar.', 'No confundir objetivos con valores.', 'Adaptar los ejercicios que hablan de la muerte si el contexto es delicado.'],
    citas: [['Un valor debe ser mantenido con delicadeza pero perseguido con empeño.', 371], ['En un mundo lleno de imperfecciones, los valores de una persona son perfectos.', 362]],
    preguntas: ['¿Cómo vas a ayudar a conectar con lo que importa sin que suene a deber?', '¿Qué versión del ejercicio encaja con el grupo: diana, epitafio, fiesta…?', '¿Cómo vas a bajar del valor a un paso concreto para esta semana?'],
  },
  {
    id: 'accion', k: 'accion', tipo: 'Proceso', titulo: 'Acción comprometida', cap: 'Capítulo 12', pags: '381–408', min: 7,
    lema: 'El compromiso está en el paso que das.',
    idea: 'Comprometerse no es prometer algo sobre el futuro: es dar ahora un paso concreto al servicio de un valor e ir construyendo patrones de conducta cada vez más amplios. Cuando uno se desvía, volver a la dirección elegida también es compromiso. Aquí cabe todo lo que funciona en terapia de conducta: exposición, habilidades, tareas para casa.',
    rigidez: ['No hacer nada o hacerlo a golpes, sin dirección.', 'Esperar a sentirse preparado para empezar.', 'Abandonar al primer tropiezo.'],
    flexibilidad: ['Pasos pequeños y constantes, mejor que grandes gestas sueltas.', 'Prever las barreras y hacerles sitio.', 'Volver a la dirección elegida después de una recaída.'],
    claves: [
      ['Valores, objetivos, acciones y barreras', 'Del valor se pasa a objetivos alcanzables, de ahí a acciones concretas, y se anticipa lo que puede frenarlas.'],
      ['La disposición, otra vez', 'Elegir actuar sabiendo que van a aparecer emociones difíciles.'],
      ['Integrar lo conductual', 'Exposición, entrenamiento en habilidades o activación conductual pueden vivirse como actos de compromiso con un valor.'],
    ],
    recursos: [
      ['El jardín', 'Si cambias de terreno cada vez que aparecen dudas, nunca verás crecer nada.'],
      ['Esquiar', 'Llegar abajo es necesario, pero lo que importa es bajar esquiando. El objetivo está al servicio del proceso.'],
      ['El sendero de la montaña', 'De cerca parece que bajas; desde el valle se ve que el camino sube. Mira la dirección general.'],
      ['La burbuja en el camino', 'Una barrera se cruza delante. Puedes pararte o llevarla dentro y seguir.'],
      ['Objetivos, acciones y barreras', 'Una tabla por áreas de la vida para concretar los siguientes pasos.'],
      ['¿Qué valor ha cambiado?', 'Tras una recaída: si el valor sigue ahí, el siguiente paso es el mismo de antes.'],
    ],
    cuidado: ['El compromiso es del cliente, no del terapeuta.', 'No hacer nada también es una elección legítima.', 'Vigilar el «tengo que»: se viene abajo con las primeras barreras.'],
    citas: [['el compromiso no se refiere para nada al futuro sino que se trata de emprender una acción específica in situ', 382], ['Si es hacia el oeste hacia donde quieres ir, ¡sube al coche y empieza a conducir!', 405]],
    preguntas: ['¿Qué paso pequeño y concreto podría proponerse cada persona del grupo?', '¿Qué barreras es probable que aparezcan y cómo les harás sitio?', '¿Cómo vas a acompañar una recaída sin culpa?'],
  },
];

const pilar = (f) => PILAR[f.k] || 'flexeo';
const ficha = (id) => FICHAS.find((f) => f.id === id);

// ---------- Lista ----------
export function htmlEstudio() {
  const tarjeta = (f) => `<a class="es-tarjeta pilar-${pilar(f)}" href="#/biblioteca/estudio/${f.id}">
      <span class="es-cab">${icono(f.k)}<span class="es-tipo">${esc(f.tipo)}</span></span>
      <span class="es-titulo">${esc(f.titulo)}</span>
      <span class="es-lema">${esc(f.lema)}</span>
      <span class="es-pie">${esc(f.cap)} · ${f.min} min</span>
    </a>`;
  const bloque = (t, sub, lista) => `<h2 class="etiqueta-grupo">${t}</h2>${sub ? `<p class="pequeno suave" style="margin:-4px 0 4px">${sub}</p>` : ''}<div class="es-rejilla">${lista.map(tarjeta).join('')}</div>`;
  return `<section class="tarjeta es-intro"><b>Fichas de estudio</b><span class="pequeno suave">Resúmenes de Flexeo School del manual de Hayes, Strosahl y Wilson: la idea clave, ejercicios y metáforas, citas y preguntas para preparar tu intervención.</span></section>
    ${bloque('Para empezar', '', FICHAS.filter((f) => f.tipo !== 'Proceso'))}
    ${bloque('Los procesos', '', FICHAS.filter((f) => f.tipo === 'Proceso'))}
    <p class="mini suave" style="text-align:center;line-height:1.5">Pronto: Defusión y Desesperanza creativa.</p>`;
}

// ---------- Detalle ----------
export function vFichaEstudio(id) {
  const f = ficha(id);
  if (!f) return null;
  if (f.practicas) return vGuia(f);
  const lista = (xs) => `<ul class="es-lista">${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const pares = (xs) => xs.map(([t, d]) => `<div class="es-par"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('');
  const hero = ILUSTRACION[f.k] ? `<div class="ilus-caja pilar-${pilar(f)}">${ILUSTRACION[f.k]}</div>` : `<div class="es-hero pilar-${pilar(f)}">${icono(f.k, 120)}</div>`;
  const i = FICHAS.indexOf(f); const sig = FICHAS[i + 1]; const ant = FICHAS[i - 1];
  return {
    html: `<div class="pantalla es-ficha pilar-${pilar(f)}">${volver('#/biblioteca/estudio', 'Fichas de estudio')}
      <div class="item-texto"><span class="es-tipo-txt">${esc(f.tipo)} · ${esc(f.cap)}</span><h1 class="titulo">${esc(f.titulo)}</h1><span class="es-lema-g">${esc(f.lema)}</span></div>
      ${hero}
      <section class="tarjeta es-idea"><span class="es-etq">La idea clave</span><p>${esc(f.idea)}</p></section>
      ${f.tabla ? `<section class="tarjeta"><span class="es-etq">De la rigidez a la flexibilidad</span><div class="es-tabla">${f.tabla.map(([a, b]) => `<span class="es-r">${esc(a)}</span><span class="es-flecha" aria-hidden="true">→</span><span class="es-f">${esc(b)}</span>`).join('')}</div></section>` : ''}
      ${f.rigidez ? `<div class="es-dos"><section class="tarjeta es-rig"><span class="es-etq">Cuando falta</span>${lista(f.rigidez)}</section><section class="tarjeta es-flex"><span class="es-etq">Cuando está</span>${lista(f.flexibilidad)}</section></div>` : ''}
      <section class="tarjeta"><span class="es-etq">Para entenderlo</span>${pares(f.claves)}</section>
      <section class="tarjeta"><span class="es-etq">Ejercicios y metáforas</span>${pares(f.recursos)}</section>
      ${f.citas.map(([c, p]) => `<blockquote class="es-cita">«${esc(c)}»<span>p. ${p}</span></blockquote>`).join('')}
      <section class="tarjeta es-preg"><span class="es-etq">Para preparar tu intervención</span>${lista(f.preguntas)}</section>
      ${f.cuidado ? `<section class="tarjeta"><span class="es-etq">Ojo con</span>${lista(f.cuidado)}</section>` : ''}
      <div class="es-nav">${ant ? `<a class="btn" href="#/biblioteca/estudio/${ant.id}">← ${esc(ant.titulo)}</a>` : '<span></span>'}${sig ? `<a class="btn" href="#/biblioteca/estudio/${sig.id}">${esc(sig.titulo)} →</a>` : ''}</div>
      <p class="mini suave es-ref">${REF} ${esc(f.cap)}, pp. ${esc(f.pags)}.<br>Ficha de estudio redactada por Flexeo School: las ideas son de los autores y el texto es propio. Las citas son breves y llevan su página. Para profundizar, ve al libro.</p>
    </div>${nav('biblioteca')}`,
  };
}

// ---------- Guía práctica (formato nuevo) ----------
const NOMBRE_PROC = { presente: 'Momento presente', yo: 'Yo como contexto', aceptacion: 'Aceptación', defusion: 'Defusión', valores: 'Valores', accion: 'Acción comprometida' };
function vGuia(f) {
  const p = pilar(f);
  const hero = ILUSTRACION[f.k] ? `<div class="ilus-caja pilar-${p}">${ILUSTRACION[f.k]}</div>` : '';
  const practica = (x, n) => `<section class="tarjeta gp-practica">
      <div class="gp-pcab"><span class="gp-num">${n}</span><div><h3>${esc(x.nombre)}</h3><span class="gp-meta">${esc(x.duracion)} · ${esc(x.formato)}</span></div></div>
      <p class="gp-para"><b>Para qué:</b> ${esc(x.para)}</p>
      <div class="gp-entrada"><span>Cómo presentarlo</span>${esc(x.entrada)}</div>
      <span class="es-etq">Paso a paso</span>
      <ol class="gp-pasos">${x.pasos.map((t) => `<li>${t}</li>`).join('')}</ol>
      <span class="es-etq">Después, para comentar</span>
      <ul class="es-lista">${x.despues.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      ${x.consejos?.length ? `<span class="es-etq">Detalles que marcan la diferencia</span><ul class="es-lista">${x.consejos.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      ${x.dificultades?.length ? `<span class="es-etq">Si pasa esto…</span>${x.dificultades.map(([a, b]) => `<div class="gp-si"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}` : ''}
    </section>`;
  const m = f.metafora;
  return {
    html: `<div class="pantalla es-ficha pilar-${p}">${volver('#/biblioteca/estudio', 'Fichas de estudio')}
      <div class="item-texto"><span class="es-tipo-txt">Guía práctica · ${esc(f.cap)}</span><h1 class="titulo">${esc(f.titulo)}</h1><span class="es-lema-g">${esc(f.lema)}</span></div>
      ${hero}
      <nav class="gp-indice" aria-label="En esta guía">${[["gp-que", "Qué es"], ["gp-practicas", "Ejercicios"], ["gp-metafora", "Metáfora"], ["gp-errores", "Errores"]].map(([d, t]) => `<button type="button" data-act="gp-ir" data-v="${d}">${t}</button>`).join("")}</nav>
      <section class="tarjeta gp-texto" id="gp-que"><span class="es-etq">Qué es y por qué importa</span>${f.intro.map((t) => `<p>${t}</p>`).join('')}</section>
      <section class="tarjeta">${f.enSesion.map(([a, b]) => `<div class="es-par"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</section>
      <h2 class="etiqueta-grupo" id="gp-practicas">Dos ejercicios para llevar a la sesión</h2>
      ${f.practicas.map((x, i) => practica(x, i + 1)).join('')}
      <h2 class="etiqueta-grupo" id="gp-metafora">Una metáfora, contada entera</h2>
      <section class="tarjeta gp-metafora">
        <h3>${esc(m.nombre)}</h3><p class="gp-para"><b>Cuándo:</b> ${esc(m.cuando)}</p>
        <div class="gp-relato">${m.texto.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
        ${m.dialogo ? `<div class="gp-dialogo">${m.dialogo.map(([q, t]) => `<p class="${q === 'T' ? 'gp-t' : 'gp-c'}"><b>${q === 'T' ? 'Terapeuta' : 'Cliente'}</b>${esc(t)}</p>`).join('')}</div>` : ''}
        <ul class="es-lista gp-cierre">${m.cierre.map((t) => `<li>${t}</li>`).join('')}</ul>
      </section>
      <blockquote class="es-cita">«${esc(f.cita[0])}»<span>p. ${f.cita[1]}</span></blockquote>
      <h2 class="etiqueta-grupo" id="gp-errores">Errores frecuentes</h2>
      <section class="tarjeta">${f.errores.map(([a, b]) => `<div class="es-par"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</section>
      <h2 class="etiqueta-grupo">Cómo conecta con el resto</h2>
      <section class="tarjeta">${f.conecta.map(([k, n, t]) => `<a class="es-par gp-con" href="#/biblioteca/estudio/${k}"><b class="pilar-txt-${PILAR[k]}">${esc(n)}</b><span>${esc(t)}</span></a>`).join('')}</section>
      <p class="mini suave es-ref">${REF} ${esc(f.cap)}, pp. ${esc(f.pags)}.<br>Guía redactada por Flexeo School a partir del capítulo: las ideas son de los autores y el texto es propio, salvo la cita, que es literal. Para profundizar, ve al libro.</p>
    </div>${nav('biblioteca')}`,
  };
}

export const accionesEstudio = {
  'gp-ir': (b) => document.getElementById(b.dataset.v)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
};
