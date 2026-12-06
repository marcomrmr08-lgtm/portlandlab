// © 2026 Marco Martínez. Todos los derechos reservados. Ver LICENSE.
// Fichas de estudio: resúmenes propios de Flexeo School basados en Hayes, Strosahl y Wilson (2011).
// Las ideas son de los autores; la redacción es original. Las citas literales son breves y llevan su página.
import { esc } from './ui.js';
import { volver, nav } from './comun.js';
import { ILUSTRACION } from './ilustraciones.js';
import { PILAR } from './procesos.js';
import { ARTE } from './arte.js';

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
    id: 'act', k: 'modelo', tipo: 'Fundamentos', titulo: 'La ACT en 10 minutos', cap: 'Capítulos 1, 2 y 3', pags: '19–129', min: 12,
    lema: 'Por qué sufrimos y qué hacemos con ello.',
    bloques: [
      ['Sufrir es normal', [
        'La psicología clínica suele partir de que lo natural es estar bien, y que el sufrimiento aparece cuando algo se estropea. La ACT parte de lo contrario: el sufrimiento psicológico está en la vida de casi todo el mundo, y lo explican procesos normales y útiles que, aplicados donde no sirven, se vuelven contra nosotros. Los autores lo llaman <b>normalidad destructiva</b>.',
        'Por eso la ACT no se organiza por diagnósticos, sino por procesos que aparecen en cualquiera de ellos. La pregunta no es «¿qué trastorno tiene?», sino «¿qué está haciendo esta persona con lo que piensa y siente, y qué le cuesta?».',
      ]],
      ['El lenguaje, un arma de doble filo', [
        'Lo que nos hace tan capaces es también lo que nos hace sufrir: el lenguaje. Cuando aprendemos una relación en un sentido, la mente deduce el resto sin que nadie se lo enseñe. Un niño que sabe que «gato» es ese animal y que le arañó uno puede llorar después con solo oír la palabra. Lo que le pasó con el animal se ha trasladado a la palabra.',
        'Y como podemos relacionar cualquier cosa con cualquier cosa, el dolor viaja a lugares insospechados: un recuerdo, una comparación con un ideal, un futuro que no ha pasado. Uno de los autores tuvo un ataque de pánico hablando con tres enfermeras una semana después de dar una conferencia a cientos de personas sin problema: para su mente, un grupo pequeño era «peor».',
        'Dos consecuencias prácticas: lo aprendido no se borra, solo se le añaden relaciones nuevas; y suele ser más fácil cambiar el impacto de un pensamiento que su contenido.',
      ]],
      ['Las dos trampas: fusión y evitación', [
        '<b>Fusión cognitiva</b>: tomarse los pensamientos al pie de la letra, como si fueran la realidad y no algo que la mente produce. Una persona con distimia llega a una fiesta y su mente empieza a comprobar: «¿encajo?, ¿se nota que finjo?». Ese control constante no es la solución al problema: es el problema.',
        '<b>Evitación experiencial</b>: intentar no sentir, no recordar o no pensar lo que duele. Alivia a corto plazo, pero intentar suprimir algo suele hacerlo más frecuente e intenso, y la vida se va estrechando para no rozarlo.',
      ]],
      ['Lo que importa es si funciona', [
        'La base filosófica de la ACT es pragmática: no discutimos si un pensamiento es verdadero, sino si ayuda a la persona a ir hacia donde quiere. La pregunta de cabecera es «¿al servicio de qué está esto?».',
        'También importa por qué seguimos una regla: para agradar o no defraudar (<b>plegamiento</b>), porque la experiencia nos dice que funciona (<b>rastreo</b>) o porque conecta con algo que nos importa (<b>incrementación</b>). En terapia, el plegamiento suele ser parte del problema; los valores son el motor sano.',
      ]],
      ['La flexibilidad psicológica', [
        'Es la capacidad de estar en contacto con el presente, sin defenderse de lo que hay dentro, y seguir actuando o cambiar de rumbo según lo que uno valora. El Hexaflex la descompone en seis procesos, cada uno con su polo rígido:',
      ]],
    ],
    tabla: [
      ['Evitación experiencial', 'Aceptación'], ['Fusión cognitiva', 'Defusión'], ['Atención rígida al pasado o al futuro', 'Momento presente'],
      ['Apego al yo concepto', 'Yo como contexto'], ['Perder el contacto con los valores', 'Valores'], ['Inacción, impulsividad, evitación', 'Acción comprometida'],
    ],
    bloquesFinal: [
      ['Tres patas de un taburete', [
        'Los seis procesos se agrupan en tres estilos: <b>abierto</b> (aceptación y defusión), <b>centrado</b> (momento presente y yo como contexto) y <b>comprometido</b> (valores y acción comprometida). Funcionan como las patas de un taburete: si una falla, todo se tambalea. Trabajar uno siempre mueve los demás, y el orden de la terapia no tiene por qué ser el del libro.',
      ]],
    ],
    practicas: [
      {
        nombre: 'Jamón, jamón, jamón', duracion: '3–5 min', formato: 'Grupal',
        para: 'Ver en directo que una palabra pierde su peso cuando cambiamos el contexto en que la decimos, sin discutir si es verdad.',
        entrada: '«Vamos a hacer algo un poco absurdo con una palabra. Fíjate en lo que pasa.»',
        pasos: [
          '<b>Describir.</b> Elegir una palabra neutra, como «jamón». Entre todos, decir cómo es: su color, su sabor, su olor, su textura.',
          '<b>Repetir.</b> Decirla en voz alta, todos a la vez y muy deprisa, durante unos 30 segundos.',
          '<b>Notar.</b> «¿Qué queda de la palabra ahora?». Suele quedar solo un sonido raro.',
          '<b>Opcional.</b> Cada persona elige en silencio una palabra que le pese, como «inútil» o «fracaso», y repite el ejercicio en voz baja.',
        ],
        despues: ['¿Qué le pasó a la palabra?', '¿Cambió algo en cómo te afecta la palabra que elegiste?'],
        consejos: ['Empezar siempre con una palabra neutra y ofrecer la personal sin forzar.', 'Variantes del mismo principio: decirla muy despacio, cantarla o ponerle voz de dibujos animados.'],
        dificultades: [['A alguien le da vergüenza o le parece ridículo', 'Recogerlo con humor: «también es un pensamiento». Puede probar en voz baja.']],
      },
      {
        nombre: '¿Al servicio de qué?', duracion: '5–8 min', formato: 'En parejas',
        para: 'Pasar del contenido a la función: descubrir qué busca alguien con lo que hace, y si eso le acerca a lo que quiere.',
        entrada: '«Vamos a practicar la pregunta que más usa un terapeuta ACT.»',
        pasos: [
          '<b>Elegir.</b> Una persona cuenta algo que hace para sentirse mejor: mirar el móvil, evitar una conversación, darle vueltas a algo.',
          '<b>Preguntar.</b> La otra pregunta, sin juzgar: «¿Qué buscas con eso?».',
          '<b>Profundizar.</b> «Y si lo consiguieras, ¿qué harías entonces?». Repetir dos o tres veces.',
          '<b>Notar.</b> Debajo de «quitarme la ansiedad» suele aparecer algo como «hacer amigos» o «estar con los míos».',
          '<b>Cerrar.</b> «Lo que haces ahora, ¿te acerca a eso?». Después se cambian los papeles.',
        ],
        ejemplo: [["C", "Cuando estoy agobiada me pongo a mirar el móvil."], ["T", "¿Qué buscas cuando lo miras?"], ["C", "Desconectar, no pensar en lo que tengo pendiente."], ["T", "Y si consiguieras no pensar en eso, ¿qué harías entonces?"], ["C", "Supongo que estaría tranquila para ponerme con el TFM."], ["T", "¿Y para qué es importante para ti el TFM?"], ["C", "Porque quiero trabajar en esto. Ayudar a gente."], ["T", "Entonces, el rato de móvil, ¿te acerca o te aleja de eso?"], ["C", "… Me alivia un poco, pero me aleja."]],
        despues: ['¿Qué apareció debajo de la primera respuesta?', '¿Cómo te sentiste preguntando sin dar consejos?'],
        consejos: ['La pregunta es curiosa, nunca un reproche.', 'El objetivo no es convencer de nada, sino ver la función.'],
        dificultades: [['Se responde con razones y más razones', 'Volver a lo concreto: «¿Y qué consigues en la práctica?».']],
      },
    ],
    metafora: {
      nombre: 'El canto de las sirenas', cuando: 'Para explicar la fusión y la evitación sin tecnicismos, o para abrir una sesión de grupo.',
      contar: ["Contarla como una historia, no como una explicación: despacio, con imágenes (el mar, las rocas, la cera en los oídos).", "Detenerse un momento en Odiseo suplicando que lo suelten: es la parte en la que todo el mundo se reconoce.", "Dejar la última frase y callar. No explicar la moraleja."],
      llevar: ["¿Qué te promete tu canción cuando la escuchas?", "¿Qué has hecho alguna vez para alcanzar lo que prometía?", "¿Cuál sería tu mástil, eso que te mantiene en rumbo?"],
      texto: [
        'Odiseo vuelve a casa tras la guerra de Troya y su barco tiene que pasar junto a la isla de las sirenas. Su canto es irresistible porque promete justo lo que cada marinero quiere saber: su futuro. Quien lo escucha se lanza al mar y se estrella contra las rocas.',
        'Odiseo, avisado, manda a sus hombres taparse los oídos con cera y pide que lo aten al mástil, porque quiere oírlo. Al pasar, suplica que lo suelten. Ellos no lo hacen, y el barco sigue su rumbo.',
        'Nuestra mente también canta: promesas de certeza, de control, de dejar de sufrir si hacemos caso. La fusión es creerse la canción; la evitación es lanzarse al agua para alcanzar lo que promete. La ACT no consiste en que la canción deje de sonar, sino en poder oírla y mantener el rumbo.',
      ],
      cierre: ['<b>Para usarla después.</b> «¿Qué canción te está cantando tu mente ahora?».', '<b>Matiz.</b> Atarse al mástil no es aguantar con los dientes apretados: es elegir el rumbo antes de que suene la canción. Eso son los valores.'],
    },
    errores: [
      ['Tomarse este texto al pie de la letra', 'La propia ACT pide preguntarse de cualquier palabra, también de las suyas: «¿hasta qué punto me sirve?».'],
      ['Convertir la ACT en un saco de técnicas', 'Las técnicas sirven en la medida en que mueven procesos. Lo importante es la función, no el ejercicio.'],
      ['Seguir el orden del libro', 'Se puede empezar por cualquier proceso. El arte está en moverse entre ellos según lo que pasa en la sesión.'],
    ],
    cita: ['En todas las formas de contextualismo y en ACT, lo que es cierto es lo que funciona.', 52],
    conecta: [
      ['presente', 'Momento presente', 'El pilar centrado: dónde está la atención.'], ['yo', 'Yo como contexto', 'El pilar centrado: desde dónde se mira.'],
      ['aceptacion', 'Aceptación', 'El pilar abierto: hacer sitio a lo que hay dentro.'], ['valores', 'Valores', 'El pilar comprometido: hacia dónde ir.'],
      ['accion', 'Acción comprometida', 'El pilar comprometido: el paso concreto.'],
    ],
  },
  {
    id: 'desesperanza', k: 'desesperanza', tipo: 'Punto de partida', titulo: 'Desesperanza creativa', cap: 'Capítulo 6', pags: '', min: 10,
    lema: 'Soltar la pala.',
    intro: [
      'Mucha gente llega a terapia después de años intentando librarse de su malestar con estrategias muy razonables: evitar, distraerse, pensar en positivo, buscar seguridad, beber para no sentir. Detrás suele haber una misma agenda: «primero tengo que quitarme esto de encima, y luego ya viviré». Y muchas veces llegan pidiendo, sin decirlo, una técnica nueva para lo mismo.',
      'La desesperanza creativa consiste en mirar juntos, con honestidad y sin culpa, qué se ha intentado, qué ha conseguido a corto y a largo plazo y qué ha costado. La conclusión no la pone el terapeuta: la pone la experiencia de la persona. La desesperanza es hacia la <b>estrategia de control</b>, nunca hacia la persona. Y es «creativa» porque, al soltar lo que no funciona, se abre espacio para algo distinto.',
      'Por qué importa: es el punto de partida de muchos procesos ACT. Si la persona no ha visto que la lucha no le lleva a donde quiere, la aceptación se convierte en otra técnica para que el malestar desaparezca. A veces basta con un contacto breve con esta idea; no siempre hace falta trabajarla a fondo.',
    ],
    enSesion: [
      ['Cuándo trabajarlo', 'Pide una técnica nueva para controlar lo que siente. Lleva mucho tiempo peleando con lo mismo. Frases como «si me quitas la ansiedad, podré…» o «tiene que haber una forma de que no me pase».'],
      ['Señales de avance', 'Dice cosas como «he estado cavando» o «llevo años tirando de la cuerda». Deja de pedir trucos y aparece la curiosidad por algo diferente.'],
    ],
    practicas: [
      {
        nombre: 'El inventario de lo que he intentado', duracion: '15–20 min', formato: 'Individual (en grupo, con una hoja cada uno)',
        para: 'Que la persona vea, desde su propia experiencia, que el problema no es haberlo hecho mal, sino que esa manera de intentarlo no funciona.',
        entrada: '«Antes de buscar nada nuevo, me gustaría entender bien todo lo que ya has intentado. Seguro que ha sido mucho.»',
        pasos: [
          '<b>El problema.</b> «¿Con qué llevas tiempo peleando?» Nombrarlo con sus palabras.',
          '<b>La lista.</b> Apuntar todo lo que ha probado: evitar situaciones, distraerse, razonar, pensar en positivo, pedir consuelo, beber, otras terapias… Validar cada cosa: tiene sentido haberlo intentado.',
          '<b>A corto plazo.</b> Para cada estrategia: «¿Te alivió en el momento?». Casi siempre, sí.',
          '<b>A largo plazo.</b> «¿Y con el tiempo, el problema se ha hecho más pequeño?».',
          '<b>El coste.</b> «¿Qué te ha costado?» Tiempo, relaciones, cosas que ha dejado de hacer, sitios a los que ya no va.',
          '<b>La pregunta clave.</b> «Según tu experiencia, no según tu mente: ¿ha funcionado?»',
          '<b>Quedarse ahí.</b> No rescatar con una solución. Un silencio y validar: «Tiene sentido que estés agotado».',
          '<b>Abrir.</b> «¿Y si el problema no fuera que no lo has intentado lo bastante bien, sino que esta forma de intentarlo no lleva a donde quieres?»',
        ],
        ejemplo: [["T", "¿Qué has hecho hasta ahora con la ansiedad?"], ["C", "De todo. No ir a sitios con mucha gente, respirar hondo, decirme que no pasa nada, tomarme algo antes de salir…"], ["T", "Tiene todo el sentido. Cuando lo hacías, ¿te aliviaba?"], ["C", "Sí, en el momento sí."], ["T", "¿Y con los años? ¿La ansiedad se ha hecho más pequeña?"], ["C", "No… Ahora me pasa en más sitios que antes."], ["T", "¿Y qué te ha costado todo eso?"], ["C", "Dejé de ir a cenas con mis amigas. Y el viaje del año pasado."], ["T", "Entonces, según tu experiencia, no según lo que te dice la cabeza: ¿ha funcionado?"], ["C", "(silencio) … No."], ["T", "(pausa) Tiene sentido que estés cansada. Has puesto muchísimo esfuerzo."]],
        despues: ['¿Qué notas al ver la lista entera?', '¿Qué te sorprende?', '¿Qué te dice tu experiencia?'],
        consejos: ['Nunca culpar: «eres una persona lista y has hecho lo que haría cualquiera».', 'Manda la experiencia, no el argumento. Si hay que convencer, no está funcionando.', 'No ofrecer todavía la alternativa: el vacío también es parte del ejercicio.'],
        dificultades: [
          ['«Entonces, ¿no hay nada que hacer?»', '«Todavía no lo sé. Lo que sí sabemos es que lo de siempre no te ha llevado a donde querías.»'],
          ['Se enfada o se viene abajo', 'Validar. Es duro ver esto después de tanto esfuerzo.'],
          ['«Esto a veces sí me funciona»', 'Bien. ¿Y a largo plazo? ¿Y qué te cuesta?'],
        ],
      },
      {
        nombre: 'La trampa china para dedos', duracion: '3 min', formato: 'Grupal',
        para: 'Sentir en el cuerpo que, a veces, tirar para salir es justo lo que atrapa.',
        entrada: '«Os traigo un juguete. Meted un dedo de cada mano y tratad de salir.»',
        pasos: [
          '<b>Repartir</b> los tubos trenzados (se venden como juguete; también se puede describir si no hay).',
          '<b>Meter</b> los dos índices, uno por cada extremo.',
          '<b>Intentar salir.</b> Al tirar, el tubo se estrecha y aprieta más.',
          '<b>Descubrir.</b> Dejar que prueben. Si nadie lo encuentra, sugerir empujar los dedos hacia dentro: el tubo se ensancha y deja espacio para moverse.',
          '<b>Llevarlo a lo que sentimos.</b> «Con lo que sentimos pasa algo parecido: cuanto más tiramos para salir, más aprieta. Y lo que funciona va en contra de lo que pide el instinto: acercarse para tener espacio.»',
        ],
        despues: ['¿Qué pasaba cuanto más tirabais?', '¿Dónde hacéis eso con lo que sentís?'],
        consejos: ['Dejar que lo descubran: la gracia está en notarlo, no en que se lo expliques.'],
        dificultades: [['Alguien se frustra', 'Recogerlo: esa frustración es justo la que aparece con el malestar.']],
      },
    ],
    metafora: {
      nombre: 'La persona en el hoyo', cuando: 'Cuando la persona lleva tiempo esforzándose sin resultado y pide una forma mejor de hacer lo mismo.',
      contar: ["En segunda persona («imagina que tú…») y despacio. Que la persona se vea dentro del hoyo.", "Usar lo que ha contado en el inventario: «evitar las cenas fue una palada», «tomarte algo antes de salir, otra».", "Versión física: dale un bolígrafo y di «esta es tu pala». Al final, pregúntale si está dispuesta a dejarla en la mesa."],
      llevar: ["¿Cuáles han sido tus palas?", "¿Qué estás pidiendo cuando vienes aquí: otra pala?", "Si dejaras de cavar un momento, ¿qué notarías?"],
      texto: [
        'Imagina que te dejan en un campo con los ojos vendados y una bolsa de herramientas, y te dicen que tu tarea es recorrerlo. Nadie te avisa de que está lleno de hoyos. Al poco, caes en uno.',
        'Abres la bolsa y la única herramienta es una pala. Así que haces lo que haría cualquiera: cavar para salir. Pero cavar hace el hoyo más grande. Pruebas a cavar más deprisa, con otra técnica, con más ganas. El hoyo sigue creciendo.',
        'Y quizá vienes aquí esperando que te dé una pala mejor, una de oro. Pero ninguna pala sirve para salir de un hoyo. Lo primero quizá sea dejar de cavar. No porque no te hayas esforzado, sino porque cavar no sirve para esto. Y tú no tienes la culpa de haber caído: ibas con los ojos vendados.',
      ],
      cierre: [
        '<b>Para usarla después.</b> «¿Estás cavando?»',
        '<b>Si pregunta qué hacer en lugar de cavar.</b> No responder todavía: «No lo sé aún. Pero mientras tengas la pala en las manos, no puedes coger otra cosa».',
        '<b>Una idea para acompañarla.</b> Con lo que llevamos dentro pasa algo raro: si no estás dispuesto a tenerlo, lo tendrás. Cuanto más se lucha, más espacio ocupa.',
      ],
    },
    errores: [
      ['Convencer con argumentos', 'Si la conclusión la pone el terapeuta, se convierte en otra regla. Tiene que salir de la experiencia de la persona.'],
      ['Culpar', 'La desesperanza es hacia la estrategia, no hacia la persona. Lo razonable no tiene la culpa de no funcionar con el mundo interior.'],
      ['Alargarlo más de la cuenta', 'Muchas veces basta con que la persona contacte con que lo de siempre no funciona. No hace falta llevarla al límite.'],
      ['Rescatar enseguida', 'Ofrecer la solución en el momento del vacío corta lo que el ejercicio abre.'],
      ['Hacerlo sin cuidado en plena crisis', 'Con alguien muy vulnerable, ir despacio y sostener mucho más.'],
    ],
    cita: ['la capacidad de reconocer que una estrategia muy consolidada está destinada a fracasar es, ciertamente, un avance en aceptación', 326, 'capítulo 10, Aceptación'],
    conecta: [
      ['aceptacion', 'Aceptación', 'Soltar la pala deja las manos libres para hacer sitio a lo que hay.'],
      ['valores', 'Valores', '«¿Para qué querías salir del hoyo?» Debajo de la lucha suele haber algo valioso.'],
      ['act', 'La ACT en 10 minutos', 'La evitación experiencial, explicada desde el principio.'],
    ],
  },
  {
    id: 'presente', k: 'presente', tipo: 'Proceso', titulo: 'Momento presente', cap: 'Capítulo 7', pags: '243–262', min: 12,
    lema: 'Lo único que hay es ahora.',
    intro: [
      'La atención se nos va constantemente a historias: lo que salió mal, lo que podría salir mal. El pasado y el futuro solo existen como pensamientos que ocurren ahora; el problema no es tenerlos, sino que se lleven toda la atención mientras la vida pasa por debajo, como el mago que distrae con una mano mientras hace el truco con la otra.',
      'Trabajar el presente es entrenar una atención <b>flexible, voluntaria y centrada</b>: poder ampliarla, estrecharla y traerla de vuelta cuando se va. Hay dos dificultades distintas. A veces falta entrenamiento para atender (más frecuente en niños o en dificultades del desarrollo). Otras veces la capacidad está, pero la atención queda atrapada por la fusión y la evitación: la preocupación promete preparar para el futuro y la rumiación promete no repetir errores, pero ninguna cumple.',
      'Por qué importa: es el lugar donde ocurre todo lo demás. Solo se puede aceptar, defusionarse o actuar según los valores ahora. Y una advertencia: puede relajar, pero no es relajación. El objetivo es una atención más flexible, no sentirse mejor.',
    ],
    enSesion: [
      ['Cuándo trabajarlo', 'Habla deprisa y en automático, salta de tema en tema, evita la mirada o la pierde; todo gira en torno a «¿y si…?» o «¿por qué me pasó?».'],
      ['Señales de avance', 'Puede parar, ir más despacio o cambiar de dirección cuando conviene, y empieza a proponerlo por sí misma. Aguanta con algo difícil sin irse.'],
    ],
    practicas: [
      {
        nombre: 'Ralentizar y aterrizar en el cuerpo', duracion: '5–8 min', formato: 'Individual (adaptable a grupo)',
        para: 'Cortar el torbellino cuando la persona habla deprisa de «todo» y llevarla a una experiencia concreta que se pueda mirar.',
        entrada: '«Vamos tan deprisa que me temo que se nos está escapando algo importante. ¿Te parece si vamos más despacio?»',
        pasos: [
          '<b>Bajar tú el ritmo.</b> Voz más lenta y pausas largas. Las pausas funcionan como el espacio en blanco de un cuadro: dirigen la atención.',
          '<b>Elegir una frase suya</b> que condense el agobio, por ejemplo «son muchas cosas».',
          '<b>Centrar.</b> Ojos cerrados. Notar la respiración, dejar que el abdomen se expanda y que los hombros caigan.',
          '<b>Repetir su frase muy despacio</b> y preguntar: «¿Dónde lo notas en el cuerpo?».',
          '<b>La mano.</b> Que ponga la mano en esa zona y note la respiración y el latido debajo. Si la atención se va, volver a tu voz y a la sensación.',
          '<b>Aflojar.</b> «Mira si puedes soltar un poco la resistencia, solo un momento, como si respiraras suavidad en esa zona.»',
          '<b>Un puente a los valores.</b> «¿Qué cambiaría si llevaras un poco de esta calma a eso que te agobia?»',
          '<b>Volver</b> a la conversación manteniendo este ritmo.',
        ],
        guion: ["Vamos a ir más despacio… <i>(pausa)</i> Si te parece, cierra los ojos, o deja la mirada en un punto del suelo. <i>(pausa)</i>", "Nota tu respiración, sin cambiarla. Cómo entra el aire… y cómo sale. <i>(pausa)</i> Deja que el abdomen se expanda al inspirar. Y que los hombros caigan un poco al soltar el aire. <i>(pausa)</i>", "Hace un momento decías: «son muchas cosas»… <i>(pausa)</i> Son… muchas… cosas. <i>(pausa)</i> Cuando lo escuchas, ¿dónde lo notas en el cuerpo? <i>(pausa)</i> No hace falta que lo cambies. Solo localízalo.", "Si quieres, pon una mano en esa zona. Nota el contacto de la mano. Su peso. Su temperatura. <i>(pausa)</i> Y debajo de la mano, la respiración… quizá el latido. <i>(pausa)</i>", "Si la atención se va a otra cosa, está bien. Vuelve a mi voz y a la mano. <i>(pausa)</i>", "Mira si puedes aflojar un poco la resistencia ahí, solo durante un momento. Como si respiraras suavidad en esa zona. <i>(pausa)</i>", "Y desde aquí, pregúntate: si llevaras un poco de esta calma a eso que te agobia, ¿qué cambiaría? <i>(pausa)</i> Cuando quieras, abre los ojos y seguimos hablando a este ritmo."],
        despues: ['¿Qué has notado?', '¿Qué es distinto entre antes y ahora?'],
        consejos: ['No buscar que se relaje: buscar que note.', 'En grupo, se puede usar una frase común, como «no me da la vida».', 'Tú también te centras: el ritmo lo marca tu voz.'],
        dificultades: [
          ['«No siento nada»', 'Bien: notar el contacto de la mano, su peso y su temperatura.'],
          ['Aparece mucha tristeza', 'Quedarse, ir despacio y dejar espacio. No es un fallo del ejercicio.'],
          ['Se va a la cabeza y empieza a analizar', 'Volver a la voz, a la mano y a la respiración, sin discutir.'],
        ],
      },
      {
        nombre: 'Estrechar y ampliar la atención', duracion: '5–7 min', formato: 'Grupal',
        para: 'Entrenar la atención como una habilidad: enfocarla, abrirla y traerla de vuelta, al margen del contenido.',
        entrada: '«Vamos a entrenar la atención como se entrena un músculo. No importa cuántas veces se vaya: cada vez que vuelves, cuenta.»',
        pasos: [
          '<b>Centrar.</b> Tres respiraciones. Ojos cerrados o mirada en un punto del suelo.',
          '<b>Solo escuchar.</b> Los sonidos de la sala, los lejanos y los cercanos, sin ponerles nombre.',
          '<b>Estrechar.</b> Elegir un solo sonido y quedarse con él.',
          '<b>Ampliar.</b> Abrirse a todos los sonidos a la vez.',
          '<b>Sumar el cuerpo.</b> Notar las plantas de los pies en el suelo a la vez que los sonidos.',
          '<b>Sumar la mente.</b> Cuando aparezca un pensamiento, notarlo y volver con suavidad a los sonidos y los pies.',
          '<b>Volver</b> a la sala.',
        ],
        guion: ["Siéntate de forma que puedas estar despierto y cómodo. Cierra los ojos o deja la mirada en un punto del suelo. Tres respiraciones algo más lentas. <i>(pausa)</i>", "Ahora, solo escucha. Los sonidos de esta sala… <i>(pausa)</i> los de fuera… <i>(pausa)</i> los más lejanos. No hace falta ponerles nombre. Solo sonidos que aparecen y desaparecen. <i>(pausa)</i>", "Elige uno de esos sonidos y quédate con él. Solo ese. Si se va, espera a que vuelva o elige otro. <i>(pausa)</i>", "Ahora abre la atención otra vez. Todos los sonidos a la vez, como si escucharas una orquesta entera. <i>(pausa)</i>", "Sin dejar los sonidos, suma las plantas de los pies. El contacto con el suelo, el peso, la temperatura. Sonidos y pies a la vez. <i>(pausa)</i>", "En algún momento aparecerá un pensamiento. Cuando lo notes, puedes decirte por dentro «pensamiento», y volver con suavidad a los sonidos y a los pies. Cada vez que vuelves, eso es el entrenamiento. <i>(pausa)</i>", "Poco a poco, nota la silla, la sala… y cuando quieras, abre los ojos."],
        despues: ['¿Qué te resultó más fácil, estrechar o ampliar?', '¿Cuántas veces se fue tu atención y cómo volviste?'],
        consejos: ['Con música funciona muy bien: seguir solo el bajo, luego solo otro instrumento, luego todo.', 'Llevar la atención a las plantas de los pies sirve incluso a personas a las que les cuesta mucho centrarse.', 'Si «mindfulness» genera rechazo, llámalo «entrenar la atención».'],
        dificultades: [
          ['«Me distraigo todo el rato»', 'Eso es el ejercicio: notar que te has ido y volver.'],
          ['Alguien se agobia con los ojos cerrados', 'Ojos abiertos, mirando un punto fijo.'],
          ['Alguien se duerme', 'Postura más erguida y ojos abiertos.'],
        ],
      },
    ],
    metafora: {
      nombre: 'Modo «resolver problemas» y modo «atardecer»', cuando: 'Para presentar el trabajo con el presente y explicar por qué vamos a parar de vez en cuando.',
      contar: ["Pedir primero que recuerden un atardecer o una canción que les encanta, y luego contar la metáfora: así ya la han vivido.", "Con humor en la parte de «dos más dos»: que noten que la respuesta les sale sola, sin querer."],
      llevar: ["¿En qué momentos de tu día estás en modo resolver cuando no hace falta?", "¿Cuándo fue la última vez que estuviste en modo atardecer?"],
      texto: [
        'Tenemos dos maneras de usar la mente. Una resuelve problemas: es rápida y automática, compara, evalúa y predice. Si te digo «dos más dos», la respuesta sale sola. Es estupenda para cruzar una calle con tráfico o hacer la declaración de la renta. Su pega es que no sabe cuándo parar y se pone a resolver también lo que no es un problema.',
        'La otra es la que usamos ante un atardecer, un cuadro o una canción: no lo resolvemos, lo miramos y lo apreciamos. Quien vive todo el día en el primer modo se pierde muchos atardeceres.',
        'Y algo más: cuando paramos, lo agradable y lo triste suelen venir juntos. Si el modo «resolver» intenta quitar la tristeza, a menudo se lleva lo agradable con ella.',
      ],
      cierre: [
        '<b>Para usarla después.</b> «¿Ahora estamos en modo resolver o en modo atardecer?».',
        '<b>Una rutina.</b> Empezar cada sesión con uno o dos minutos en modo atardecer: respiración, cuerpo o los cinco sentidos.',
        '<b>Para casa.</b> Una alarma varias veces al día para parar y notar diez respiraciones, o fregar y caminar notando lo que se ve, se oye y se siente. Hacerlo también en días buenos, para que no se convierta en un truco contra el malestar.',
      ],
    },
    errores: [
      ['Venderlo como relajación', 'Si se usa para controlar el malestar, se convierte en otra forma de evitarlo.'],
      ['Usar el presente para huir', 'El terapeuta que se refugia en «centrarse» para no entrar en lo emocional. Centrarse es el primer paso, no el destino.'],
      ['Un lenguaje que choca', 'Con personas que rechazan lo espiritual u oriental, hablar de atención y entrenamiento.'],
      ['Ejercicios largos al principio', 'Empezar corto y alargar poco a poco, según responda la persona.'],
    ],
    cita: ['¡Si dudas, ante todo, céntrate!', 262],
    conecta: [
      ['yo', 'Yo como contexto', 'La toma de perspectiva es el espacio; la atención al presente, el movimiento dentro de él.'],
      ['aceptacion', 'Aceptación', 'Alternar entre la emoción difícil y algo neutro, como la respiración, ayuda a hacerle sitio.'],
      ['valores', 'Valores', 'Una pregunta de valores motiva a quedarse presente cuando cuesta.'],
    ],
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
        guion: ["Cierra los ojos, o deja la mirada en un punto del suelo. Durante un minuto, solo nota tu respiración. <i>(pausa)</i>", "Nota tu postura en la silla. Los puntos donde tu cuerpo toca el asiento. <i>(pausa)</i> Nota si hay alguna emoción ahora mismo… y los pensamientos que pasan. <i>(pausa)</i> Y date cuenta de una cosa: hay alguien que está notando todo esto. A esa parte de ti la vamos a llamar el «tú que observa». <i>(pausa)</i>", "Ahora trae un recuerdo cualquiera del verano pasado. Levanta un dedo cuando lo tengas. <i>(pausa)</i> Mira alrededor: qué veías… qué oías… qué sentías. <i>(pausa)</i> Y nota que había alguien detrás de tus ojos viendo todo eso. Tú estabas allí entonces. Y estás aquí ahora. <i>(pausa)</i>", "Ahora un recuerdo de cuando eras adolescente. Levanta un dedo cuando lo tengas. <i>(pausa)</i> Mira la escena… y nota a quien la miraba. <i>(pausa)</i> No te pido que lo creas. Solo comprueba si, de algún modo, eres el mismo que miraba entonces. <i>(pausa)</i>", "Y ahora, un recuerdo de cuando tenías seis o siete años. <i>(pausa)</i> La escena… y quien miraba. <i>(pausa)</i>", "Tu cuerpo ha cambiado mucho desde entonces: ha crecido, ha enfermado, se ha curado. Tienes un cuerpo… y tú has estado ahí a través de todo. <i>(pausa)</i>", "Has tenido muchos papeles: hijo, amigo, estudiante, profesional. Tienes papeles… y tú has estado ahí a través de todos. <i>(pausa)</i>", "Tus emociones van y vienen; las de hoy no son las de ayer. Tienes emociones… y tú has estado ahí. <i>(pausa)</i> Tus pensamientos cambian sin parar. Tienes pensamientos… y tú has estado ahí. <i>(pausa)</i>", "Poco a poco, imagina esta sala. Nota los sonidos. Y cuando quieras, abre los ojos."],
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
      contar: ["Despacio y con las manos: dibujar el tablero en el aire o en un papel mientras lo cuentas. La metáfora entra por los ojos.", "Usar sus propias piezas: «aquí está tu ‹no valgo›; aquí, tu ‹tienes que demostrarlo›».", "Hacer las preguntas del diálogo y esperar su respuesta. Que llegue al tablero por sí misma."],
      llevar: ["¿Cuáles son tus piezas negras más grandes?", "¿Con qué piezas blancas has intentado ganarles?", "¿Cuánto tiempo lleva tu partida?"],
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
    "id": "defusion",
    "k": "defusion",
    "tipo": "Proceso",
    "titulo": "Defusión",
    "cap": "Capítulo 9",
    "pags": "290–318",
    "min": 12,
    "lema": "Mirar los pensamientos, no desde ellos.",
    "intro": [
      "La mente no se calla nunca: compara, evalúa, predice y planifica. Es una herramienta magnífica para resolver problemas del mundo de fuera, pero no sabe cuándo parar, y acaba tratando la propia vida como un problema que hay que resolver. Cuando estamos <b>fusionados</b>, miramos el mundo <i>a través</i> de un pensamiento: «soy un fracaso» deja de ser algo que pienso y pasa a ser cómo son las cosas. Y entonces la conducta la decide el pensamiento, sin nada más que opinar.",
      "La <b>defusión</b> consiste en dar un paso atrás y ver el pensamiento como lo que es, un pensamiento ocurriendo ahora, y no como lo que dice ser. No elimina el contenido ni intenta cambiarlo o discutirlo: le quita poder automático sobre lo que hacemos, para que otras cosas (los valores, la experiencia directa) también cuenten. La ACT distingue entre <b>tener</b> un pensamiento, <b>mantenerlo</b> sin juzgarlo y <b>creérselo al pie de la letra</b>. El objetivo es poder tener y mantener sin tragárselo.",
      "Por qué importa: la fusión casi siempre lleva a la evitación, porque la mente dice que lo que sentimos es peligroso y hay que eliminarlo. Y un matiz importante: la fusión no es el enemigo. Leer una novela hecho un ovillo es fusión, y es estupenda. La defusión es una habilidad para usar cuando el pensamiento se convierte en una barrera, no un fin en sí misma."
    ],
    "enSesion": [
      [
        "Cuándo trabajarlo",
        "Habla de sus pensamientos como si fueran hechos («es que soy así», «siempre me pasa lo mismo»). Da razones y más razones para no hacer algo. Muchos «sí, pero…». Discute con su mente y pierde siempre. La misma historia sobre su pasado aparece una y otra vez como motivo de por qué nada puede cambiar."
      ],
      [
        "Señales de avance",
        "Se para en mitad de la sesión y dice «ahora me estoy fabricando razones» o «me acabo de dar cuenta de que estoy pensando que no valgo». Temas que parecían intocables se vuelven menos dramáticos. La sesión se siente más ligera, más abierta y con más humor."
      ]
    ],
    "practicas": [
      {
        "nombre": "Soldados desfilando",
        "duracion": "8–10 min",
        "formato": "Grupal o individual",
        "para": "Notar la diferencia entre mirar un pensamiento y mirar desde él: darse cuenta del momento exacto en que un pensamiento nos atrapa, y volver.",
        "entrada": "«Vamos a hacer un ejercicio para ver lo rápido que los pensamientos nos sacan de aquí cuando nos los creemos. No se trata de hacerlo bien: lo interesante es justo cuando falla.»",
        "pasos": [
          "<b>Elegir la imagen.</b> Soldados que desfilan delante de ti con un cartel cada uno, y tú los miras desde el palco. Si no gusta, hojas que bajan por un río o vagones de un tren.",
          "<b>Centrar.</b> Uno o dos minutos con la respiración.",
          "<b>Dejar que desfile.</b> Cada pensamiento que aparezca se escribe en un cartel (o se pone como imagen) y sigue su camino. Sin pararlo ni empujarlo.",
          "<b>Notar cuándo se para.</b> En algún momento el desfile se detendrá, o te descubrirás dentro de él. Eso es lo importante: retroceder unos segundos y ver qué pensamiento te enganchó.",
          "<b>Volver al palco.</b> Poner ese pensamiento en un cartel y dejar que siga. «Esto no funciona» o «lo estoy haciendo mal» también van en un cartel.",
          "<b>Dejar tiempo.</b> Dos o tres minutos con pocas palabras. Si alguien habla, sugerirle con suavidad que eso también es un pensamiento que puede desfilar.",
          "<b>Volver</b> a la sala poco a poco."
        ],
        "guion": [
          "Ponte cómodo y cierra los ojos, o deja la mirada en un punto del suelo. Durante un momento, solo nota la respiración. <i>(pausa)</i>",
          "Imagina que estás en un palco, mirando un desfile. Por delante de ti pasan soldados, uno detrás de otro, y cada uno lleva un cartel. <i>(pausa)</i> Cada pensamiento que te venga a la mente, escríbelo en un cartel, y deja que el soldado siga su camino. Si te vienen imágenes en lugar de palabras, pon la imagen en el cartel. <i>(pausa)</i>",
          "Tu único trabajo es mirar. No hace falta parar el desfile ni darle prisa. Solo mirar cómo pasa. <i>(pausa)</i>",
          "En algún momento vas a notar que el desfile se ha parado, o que estás tú dentro de él en lugar de en el palco. Es normal; le pasa a todo el mundo. Cuando ocurra, mira qué pensamiento había justo antes… ponlo en un cartel… y vuelve al palco. <i>(pausa)</i>",
          "Si aparece «esto no me sale» o «qué tontería», eso también es un pensamiento. Escríbelo en un cartel y déjalo pasar. <i>(pausa)</i>",
          "<i>(Dejar dos o tres minutos en silencio. De vez en cuando, en voz baja:)</i> Deja que siga pasando… y date cuenta de cuándo se para. <i>(pausa)</i>",
          "Ahora deja que pasen los últimos soldados. <i>(pausa)</i> Nota la silla, los sonidos de la sala. Y cuando quieras, abre los ojos."
        ],
        "despues": [
          "¿Hubo algún momento en que el desfile se paró?",
          "¿Qué pensamiento había justo antes?",
          "¿Cómo era estar en el palco, y cómo era estar dentro del desfile?"
        ],
        "consejos": [
          "Practicar primero con pensamientos cualquiera, no con lo que más duele: la defusión es una habilidad general.",
          "Nadie consigue que el desfile marche todo el rato. Lo valioso es notar cómo se siente quedarse atrapado y cómo se siente volver.",
          "En la puesta en común, preguntar más que explicar: «¿y te diste cuenta tú de ese pensamiento, o te pensó él a ti?».",
          "Para casa: unos minutos al día «observando la mente», como un naturalista que apunta los pájaros que ve."
        ],
        "dificultades": [
          [
            "«No me venía ningún pensamiento»",
            "«¿Y no apareció \"no me viene ningún pensamiento\"?» Ese también va en un cartel."
          ],
          [
            "Se queda enganchado en algo doloroso",
            "Volver a la respiración y a la sala. Después, valorar si hace falta antes trabajar aceptación."
          ],
          [
            "Abre los ojos o empieza a hablar",
            "Con calma, invitarle a cerrarlos y a poner lo que quiere decir en un cartel: «luego lo hablamos»."
          ]
        ]
      },
      {
        "nombre": "Llévate a tu mente de paseo",
        "duracion": "5–10 min",
        "formato": "En parejas",
        "para": "Sentir en el cuerpo que se puede seguir caminando con la mente criticando al lado, sin pararse a discutir con ella.",
        "entrada": "«Vamos a dar un paseo. Uno de los dos va a ser la persona y el otro, su mente. Es un poco raro, y suele ser muy revelador.»",
        "pasos": [
          "<b>Repartir papeles.</b> Una persona camina; la otra hace de «mente» y va justo detrás, hablándole al oído.",
          "<b>Preparar a la «mente».</b> Antes, quien camina le cuenta dos o tres cosas que su mente le dice a menudo («no vas a poder», «van a pensar que eres raro»). La mente las usará, sin pasarse.",
          "<b>Caminar.</b> La persona elige el ritmo y la dirección, sin destino. La mente comenta todo el rato: critica, duda, avisa, compara.",
          "<b>Una consigna.</b> Si quien camina se para o contesta a la mente, quien guía (o la propia «mente») dice: «¡pasa de tu mente!», y se sigue caminando.",
          "<b>Cambiar los papeles</b> después de tres o cuatro minutos."
        ],
        "ejemplo": [
          [
            "T",
            "(como mente) Vas demasiado despacio. Todo el mundo te está mirando."
          ],
          [
            "C",
            "(sigue caminando, se ríe un poco)"
          ],
          [
            "T",
            "(como mente) ¿Y por qué vas por aquí? Por allí es mejor. Siempre eliges mal."
          ],
          [
            "C",
            "(se para) Bueno, es que…"
          ],
          [
            "T",
            "¡Pasa de tu mente!"
          ],
          [
            "C",
            "(vuelve a caminar)"
          ],
          [
            "T",
            "(como mente) Esto es una tontería. No te va a servir de nada."
          ],
          [
            "C",
            "(sigue caminando)"
          ]
        ],
        "despues": [
          "¿Cuándo te paraste o le contestaste a la mente?",
          "¿Qué notaste al seguir caminando mientras hablaba?",
          "¿Se parece a algo de tu día a día?"
        ],
        "consejos": [
          "El humor ayuda mucho, pero nunca burlándose de los pensamientos de la otra persona: el humor va contra la trampa, no contra quien cae en ella.",
          "Si el contenido es muy duro, la mente puede decir frases más suaves. Lo que se entrena es la habilidad, no el aguante."
        ],
        "dificultades": [
          [
            "Se agobia con lo que dice la «mente»",
            "Bajar la intensidad y, si hace falta, invitar a hacer sitio a ese pensamiento sin intentar cambiarlo."
          ],
          [
            "Discute con la «mente» todo el rato",
            "Es justo lo que hacemos con la nuestra. Notarlo juntos y volver a caminar."
          ]
        ]
      }
    ],
    "metafora": {
      "nombre": "Los pasajeros del autobús",
      "cuando": "Cuando la persona deja que sus pensamientos y emociones decidan por dónde va su vida. Según el libro, en ella cabe todo el modelo de flexibilidad.",
      "contar": [
        "Despacio y en segunda persona. Usar los pasajeros de la persona: «el que dice que no vales», «la ansiedad del lunes».",
        "Detenerse en el trato secreto («os quedáis atrás y yo hago lo que digáis»): es la parte en la que todo el mundo se reconoce.",
        "Versión en grupo, muy potente: alguien hace de conductor con un volante imaginario y otros hacen de pasajeros detrás. Primero discute con ellos; después, pone la mano en el hombro de cada uno, le deja subir y conduce hacia su destino mientras ellos hablan."
      ],
      "texto": [
        "Imagina que conduces un autobús. Es tu autobús, y tú eliges hacia dónde va. A lo largo del camino han ido subiendo pasajeros: pensamientos, emociones, recuerdos, sensaciones. Algunos son agradables. Otros dan miedo: van vestidos de negro, con pinta de duros, y te gritan por dónde tienes que ir. «Gira a la izquierda.» «Por ahí no.» Y te amenazan: si no les haces caso, se vendrán a la parte de delante y tendrás que mirarlos de cerca.",
        "Así que hiciste un trato con ellos: «vosotros os quedáis al fondo, agachados para que no os vea, y yo hago lo que digáis». Funciona, más o menos. Pero cada vez decides menos. Al final ni siquiera hace falta que hablen: antes de cada desvío ya sabes por dónde no vas a ir.",
        "Algún día te hartas, paras el autobús y vas atrás a echarlos. Pero son fuertes y no se bajan. Y mientras discutes con ellos, el autobús está parado: no vas a ninguna parte.",
        "Ahora fíjate en algo: todo el poder que tienen es amenazarte con acercarse. Pueden gritar, pueden ponerse a tu lado, pueden dar mucho miedo. Pero nunca han cogido el volante. El volante es tuyo. Puedes llevarlos a todos contigo y conducir hacia donde te importa, mientras ellos dicen lo que quieran."
      ],
      "llevar": [
        "¿Quiénes son tus pasajeros más ruidosos?",
        "¿Qué tratos has hecho con ellos? ¿Qué desvíos ya no tomas?",
        "¿Hacia dónde conducirías si llevaras el volante tú?"
      ],
      "cierre": [
        "<b>Para usarla después.</b> «¿Qué pasajero está hablando ahora?» o «¿quién lleva el volante?».",
        "<b>Variante breve: phishing.</b> La mente a veces actúa como esos correos falsos que te asustan para que actúes deprisa: urgentes, en blanco y negro, en primera persona. Ante ellos, lo mismo que con un correo sospechoso: parar, dar un paso atrás, no responder en caliente.",
        "<b>Variante breve: la taza.</b> «Esta taza es de cerámica» seguiría siendo verdad aunque desapareciéramos todos. «Esta taza es bonita» no: lo pone quien la mira. Lo mismo pasa con «soy malo»: es una evaluación, no una descripción.",
        "<b>Un cambio de lenguaje para toda la terapia.</b> Usar «y» en lugar de «pero» («quiero ir y estoy nervioso»), y clasificar: «estoy teniendo el pensamiento de que no valgo»."
      ]
    },
    "errores": [
      [
        "Convencer con lógica",
        "Explicar por qué no debería creerse sus pensamientos alimenta el mismo sistema verbal que lo atrapa. Mejor ejercicios y metáforas que argumentos."
      ],
      [
        "Atiborrar de metáforas",
        "Cinco metáforas en una sesión no ayudan más que una. Elegir la que encaja con las formas de fusión de esta persona, o inventar una con su historia."
      ],
      [
        "Humor que suena a burla",
        "El humor es un gran aliado si la persona no se siente ridiculizada. Ante la duda, practicar con un pensamiento menos doloroso."
      ],
      [
        "Defusionar por defusionar",
        "Solo merece la pena con pensamientos que funcionan como barrera. Y no depende de si son negativos: «soy el mejor» también puede atrapar."
      ],
      [
        "Discutir si el pensamiento es verdad",
        "La pregunta no es si es cierto, sino si sirve: «admitamos que tienes razón. ¿Y ahora qué?»."
      ]
    ],
    "cita": [
      "Tu mente no es tu amiga pero tú no puedes funcionar sin ella.",
      294
    ],
    "conecta": [
      [
        "aceptacion",
        "Aceptación",
        "A menudo la defusión desemboca en aceptación: hacer sitio al pensamiento molesto sin intentar cambiarlo."
      ],
      [
        "presente",
        "Momento presente",
        "Si la persona se va o se queda en blanco con algo doloroso, volver primero a la sala: «¿puedes estar aquí conmigo un momento?»."
      ],
      [
        "yo",
        "Yo como contexto",
        "Mirar los pensamientos desde el palco es mirarlos desde el observador."
      ],
      [
        "valores",
        "Valores",
        "Los valores son la «puerta de servicio» de la defusión: dan un motivo para soltar el pensamiento y seguir conduciendo."
      ]
    ]
  },
  {
    id: 'aceptacion', k: 'aceptacion', tipo: 'Proceso', titulo: 'Aceptación', cap: 'Capítulo 10', pags: '320–346', min: 12,
    lema: 'Soltar la cuerda.',
    intro: [
      'Evitar lo que duele es lo más natural del mundo y alivia enseguida; por eso casi todos somos, en algún grado, «evitadores». Pero tiene costes: perdemos la información que nos dan nuestras emociones, a veces ni siquiera sabemos que estamos evitando, y la vida se va estrechando, porque casi todo lo que importa trae algo de malestar.',
      'Aceptar es <b>abrirse de forma activa, elegida y sin juicio</b> a lo que hay dentro: emociones, recuerdos, sensaciones. No es resignarse, ni aguantar como en el dentista, ni rendirse, ni regodearse en el dolor. La <b>disposición</b> es la decisión de entrar; la aceptación es lo que haces con la experiencia una vez dentro. Se puede elegir el tamaño del paso (cuánto tiempo, en qué situación), pero no se puede estar dispuesto a medias.',
      'Por qué importa: hay un <b>dolor limpio</b>, el malestar natural ante lo que nos pasa, y un <b>dolor sucio</b>, el que añadimos al luchar contra el primero. Lo segundo sí depende de nosotros. Y aceptar nunca es un fin en sí mismo: tiene sentido porque permite moverse hacia lo que importa.',
    ],
    enSesion: [
      ['Cuándo trabajarlo', 'Al tocar un tema el cuerpo se tensa, cambia de conversación, le tiembla la voz o acelera el habla. Frases como «no puedo permitirme recordarlo» o «solo quiero no sentir». Evita situaciones de su vida.'],
      ['Señales de avance', '«No me gusta, pero voy a hacerlo con esto encima.» Empieza a hacer cosas que ni habíais trabajado. Las sesiones se vuelven más ligeras.'],
    ],
    practicas: [
      {
        nombre: 'Dolor limpio y dolor sucio', duracion: '10–15 min', formato: 'Individual (en grupo, con un ejemplo propio)',
        para: 'Distinguir el malestar inevitable del que añade la lucha, y ver qué parte sí está en nuestra mano.',
        entrada: '«Me gustaría mirar lo que te pasa de otra manera. Si no te encaja, me paras y lo dejamos.»',
        pasos: [
          '<b>El dolor limpio.</b> Nombrar juntos las reacciones naturales a lo que le ha pasado: ansiedad, recuerdos, inquietud. Validarlas: le pasarían a cualquiera con esa historia.',
          '<b>El dolor sucio.</b> Nombrar lo que hace con ese dolor: los juicios sobre él («esto demuestra que no valgo»), los intentos de controlarlo y lo que deja de hacer por él.',
          '<b>El efecto.</b> «Todo esto, ¿qué efecto tiene sobre tu malestar total?»',
          '<b>El círculo.</b> Dibujar un círculo que represente todo su sufrimiento y pedirle que marque qué parte es dolor limpio.',
          '<b>La propuesta.</b> «¿Y si pudiéramos reducir a la mitad la otra parte? La condición es estar dispuesto a tener el dolor limpio tal como es, no como tu mente dice que es.»',
          '<b>Los dos mandos.</b> Uno se llama «tu historia» y no se puede tocar. El otro se llama «disposición» y sí: cuanto más alto, menos dolor sucio.',
          '<b>Para casa.</b> Puntuar cada día de 0 a 10 la disposición, el sufrimiento y la vitalidad, y anotar qué hizo que subiera la disposición.',
        ],
        ejemplo: [["T", "Después de la ruptura, ¿qué apareció?"], ["C", "Tristeza, mucha. Y no paro de recordar cosas."], ["T", "Eso le pasaría a cualquiera que haya querido a alguien. Llamémoslo dolor limpio. ¿Y qué haces cuando aparece?"], ["C", "Me digo que debería haberlo superado ya. Me encierro en casa. No quiero ver a nadie que me pregunte."], ["T", "Si dibujamos todo lo que sufres en este círculo, ¿qué parte sería la tristeza en sí, y qué parte todo lo demás?"], ["C", "(dibuja) La tristeza es esto… y lo demás es casi todo lo otro."], ["T", "Esa otra parte es la que quizá sí podemos mover."]],
        despues: ['¿Qué parte crees que puedes mover?', '¿Qué notas al imaginar que dejas de pelear con eso?'],
        consejos: ['El dolor sucio no es «culpa suya»: es lo que hace cualquier mente.', 'No prometer que el dolor limpio bajará.'],
        dificultades: [
          ['«Entonces mi reacción también es un problema»', 'No es un fallo; es humano. La pregunta es si le funciona.'],
          ['«¿Y cómo dejo de luchar?»', 'No responder con una técnica: «De momento, solo nota que mientras sujetas la cuerda no puedes hacer otra cosa».'],
        ],
      },
      {
        nombre: 'Darle forma a la emoción', duracion: '5–10 min', formato: 'Individual o grupal guiado',
        para: 'Relacionarse con una emoción como algo que se puede observar, en lugar de algo contra lo que hay que pelear.',
        entrada: '«Vamos a probar algo un poco raro con esta [ansiedad, tristeza…].»',
        pasos: [
          '<b>Centrar</b> unos segundos y traer la emoción.',
          '<b>Sacarla.</b> «Imagina que la pones fuera de ti, a un metro, en el suelo. Luego volverá contigo.»',
          '<b>Preguntas, de una en una.</b> Si tuviera tamaño, ¿cómo de grande sería? ¿Y color? ¿Forma? ¿Velocidad? ¿Peso? ¿Textura? ¿Temperatura? Respuestas breves, sin conversar.',
          '<b>Volver a mirar.</b> Repetir alguna pregunta del principio: ¿ha cambiado?',
          '<b>La segunda reacción.</b> «¿Qué te provoca ese objeto?» Suele aparecer rechazo, miedo o rabia. Ponerla al lado y repetir las preguntas.',
          '<b>Mirar de nuevo la primera.</b> A menudo se ha vuelto más ligera o menos amenazante.',
          '<b>Recibirla de vuelta</b>, sin tener que hacer nada con ella.',
        ],
        guion: ["Cierra los ojos un momento. Trae esa emoción que has notado [ansiedad, tristeza…]. Deja que esté aquí. <i>(pausa)</i>", "Ahora imagina que la sacas fuera de ti y la pones en el suelo, a un metro. Solo un momento; luego volverá contigo. <i>(pausa)</i>", "Si tuviera tamaño, ¿cómo de grande sería? <i>(pausa)</i> Si tuviera color, ¿de qué color sería? <i>(pausa)</i> ¿Y qué forma tendría? <i>(pausa)</i> Si se moviera, ¿a qué velocidad? <i>(pausa)</i> ¿Cuánto pesaría? <i>(pausa)</i> ¿Qué textura tendría si la tocaras? <i>(pausa)</i> ¿Qué temperatura? <i>(pausa)</i>", "Mírala otra vez. ¿Ha cambiado algo en su tamaño o en su color? <i>(pausa)</i>", "Ahora fíjate: ¿qué te provoca ese objeto? ¿Rechazo, miedo, ganas de que se vaya? <i>(pausa)</i> Pon esa reacción también en el suelo, al lado. ¿Qué tamaño tiene? ¿Qué color? ¿Qué forma? <i>(pausa)</i>", "Vuelve a mirar la primera. ¿Cómo está ahora? <i>(pausa)</i>", "Ahora, si estás dispuesto, deja que vuelva a su sitio, dentro de ti. No tienes que hacer nada con ella. Solo dejar que esté. <i>(pausa)</i> Cuando quieras, abre los ojos."],
        despues: ['¿Qué cambió al mirarla así?', '¿Cómo es tenerla de vuelta?'],
        consejos: ['No sugerir que debería cambiar: con mirarla sin pelear ya cambia la relación.'],
        dificultades: [
          ['No cambia nada', 'Está bien. Buscar si hay otra reacción que lo mantenga, o simplemente parar.'],
          ['No le sale ninguna imagen', 'Cualquier respuesta vale: «si tuviera color…».'],
        ],
      },
    ],
    metafora: {
      nombre: 'Tirar de la cuerda con un monstruo', cuando: 'Cuando la persona lleva tiempo luchando contra su ansiedad, su tristeza o sus recuerdos, y la lucha la está agotando.',
      contar: ["Versión física, la más potente: una toalla o una cuerda. Tú haces de monstruo y tiras; que la persona note el esfuerzo. Luego, que pruebe a soltar.", "Usar el nombre que la persona da a su monstruo: «el pánico», «la tristeza», «la voz».", "Contar el final de la clienta sin prisa: lo importante es lo que hizo con las manos libres."],
      llevar: ["¿Cómo se llama tu monstruo?", "¿Cuánto tiempo llevas tirando?", "¿Qué harías con las manos libres?"],
      texto: [
        'Esta metáfora la inventó una clienta que llevaba veinte años luchando contra el pánico. Se imaginaba tirando de una cuerda con un monstruo enorme, feo y muy fuerte. Entre los dos había un foso que parecía no tener fondo, y estaba convencida de que si perdía caería dentro.',
        'Así que tiraba y tiraba. Pero cuanto más fuerte tiraba ella, más fuerte tiraba el monstruo, y cada vez estaba más cerca del borde.',
        'En la terapia se dio cuenta de que su tarea no era ganar la partida. Era soltar la cuerda. El monstruo seguía ahí, pero sus manos quedaban libres para otras cosas. Después abrió un negocio, terminó sus estudios y dejó un matrimonio que no funcionaba, con la ansiedad como una parte más de su vida.',
      ],
      cierre: [
        '<b>Para usarla después.</b> «¿Estás tirando de la cuerda?» o «aquí tienes otra oportunidad de soltarla».',
        '<b>Si pregunta cómo soltarla.</b> No responder con una técnica: «De momento, solo date cuenta de que mientras sujetas la cuerda no puedes hacer otra cosa».',
        '<b>Variante: el vagabundo en la fiesta.</b> Invitas a todo el barrio a tu casa y aparece el vecino que menos te gusta. Puedes pasarte la fiesta vigilando la puerta para que no entre, o dejarle pasar aunque no te guste y disfrutar del resto. Útil cuando la persona quiere que «solo entren los invitados agradables».',
        '<b>Variante: saltar.</b> Saltar desde un libro o desde una silla es igual de saltar. Se elige la altura, no se puede saltar a medias.',
      ],
    },
    errores: [
      ['Demasiada explicación', 'La aceptación se aprende practicándola. Explicarla una y otra vez no ayuda.'],
      ['Convencer', 'Si la persona acepta para complacerte, no es aceptación. Paciencia y confianza en sus pasos, por pequeños que sean.'],
      ['Sobreproteger', 'Querer ahorrarle el contacto con lo doloroso puede ser una compasión que sabotea. Si el terapeuta no ha aceptado ese tema en sí mismo, le costará permitírselo al otro.'],
      ['Aceptar para que se vaya', '«Si lo acepto, desaparecerá» es control disfrazado. Puede bajar o no; no es el objetivo.'],
    ],
    cita: ['Metafóricamente, aceptación significa dejar de cavar como medio para salir del agujero.', 324],
    conecta: [
      ['yo', 'Yo como contexto', '«¿Eres lo bastante grande para tener esto dentro?» La perspectiva del observador hace posible abrirse.'],
      ['presente', 'Momento presente', 'Aceptar requiere estar aquí. Si la persona se va, primero volver al presente.'],
      ['valores', 'Valores', 'Sin valores, aceptar sería aguantar. Los valores le dan sentido.'],
      ['accion', 'Acción comprometida', 'La aceptación se practica en la vida real, al actuar con las barreras presentes.'],
    ],
  },
  {
    id: 'valores', k: 'valores', tipo: 'Proceso', titulo: 'Valores', cap: 'Capítulo 11', pags: '348–379', min: 12,
    lema: 'Una brújula, no un destino.',
    intro: [
      'Cuando la vida gira alrededor de controlar el malestar («primero que se me pase la ansiedad y luego ya viviré»), se pierde el rumbo. Es frecuente preguntar «¿qué harías si no tuvieras que gastar tanta energía en esto?» y escuchar «no lo sé».',
      'Los valores son <b>direcciones elegidas libremente</b>: cualidades de la manera de actuar que nunca se terminan de alcanzar, como un adverbio («cariñosamente», «honestamente»). Se diferencian de los objetivos: casarse es un objetivo que se cumple; ser una pareja cariñosa es un valor que se vive cada día. <b>Valorar es actuar, no sentir</b>: los sentimientos van y vienen, la dirección se mantiene. Y se eligen con razones, pero no por razones.',
      'Por qué importa: los valores dan sentido a abrirse a lo difícil y orientan cada paso. Además, cambian el tono de la terapia: de los fallos y déficits a lo que la persona tiene de más valioso.',
    ],
    enSesion: [
      ['Cuándo trabajarlo', '«No sé qué quiero.» Objetivos que en realidad son librarse de algo («quitarme la ansiedad»). Muchos «tengo que» y «debería». La sensación de ir con el piloto automático.'],
      ['Señales de avance', 'Habla de direcciones y propone pasos concretos. Lo que dice suena suyo, no dicho para agradar a nadie.'],
    ],
    practicas: [
      {
        nombre: '¿Qué quieres que represente tu vida?', duracion: '15 min', formato: 'Individual (versión ligera en grupo)',
        para: 'Contactar emocionalmente con lo que importa y ver la distancia con cómo se está viviendo ahora.',
        entrada: '«Te propongo un ejercicio que puede sorprenderte, o simplemente recordarte algo que ya sabías.»',
        pasos: [
          '<b>Centrar.</b> Ojos cerrados, dos o tres minutos para soltar los temas del día.',
          '<b>La escena.</b> Imaginar una despedida en la que hablan las personas importantes de tu vida. En la versión del libro es el propio funeral; en grupo funciona mejor una fiesta de jubilación o el 80 cumpleaños.',
          '<b>La pareja.</b> «¿Qué te gustaría que dijera de ti? Sé valiente, no te quedes corto: haz que diga exactamente lo que te gustaría.» Pausa.',
          '<b>La familia.</b> Lo mismo con hijos, padres o hermanos.',
          '<b>Los amigos.</b> «¿Qué te gustaría que recordaran de ti como amigo?»',
          '<b>El trabajo.</b> Compañeros o personas a las que ayudas.',
          '<b>Volver</b> a la sala con calma.',
        ],
        guion: ["Cierra los ojos. Durante un par de minutos, deja que se vayan asentando los temas del día. Nota la respiración. <i>(pausa)</i>", "Imagina que es tu ochenta cumpleaños. Hay una fiesta, y están las personas que han sido importantes en tu vida. En un momento, algunas se levantan para decir unas palabras sobre ti. <i>(pausa)</i>", "Se levanta tu pareja, o la persona más cercana a ti. ¿Qué te gustaría que dijera? No lo que crees que diría: lo que te gustaría de verdad. Sé valiente. Que diga exactamente lo que querrías oír. <i>(pausa)</i>", "Ahora se levanta alguien de tu familia: un hijo, un padre, un hermano. ¿Qué te gustaría que dijera de ti? <i>(pausa)</i>", "Ahora, un amigo. ¿Qué te gustaría que recordara de ti como amigo? <i>(pausa)</i>", "Y por último, alguien de tu trabajo o de tus estudios, o alguien a quien hayas ayudado. ¿Qué te gustaría que dijera? <i>(pausa)</i>", "Quédate un momento con todo lo que has escuchado. <i>(pausa)</i> Poco a poco, vuelve a la sala. Y cuando quieras, abre los ojos."],
        despues: ['¿Qué se te ha venido?', 'Con humor: ¿alguien dijo «se pasó la vida evitando la ansiedad» o «ganó mucho dinero»?', '¿Lo que haces hoy va en esa dirección?'],
        consejos: ['Muchas de las cosas por las que la persona se castiga no tienen nada que ver con lo que quiere que se recuerde de ella. Basta con hacerlo notar.', 'Variante corta: escribir el propio epitafio en una frase y preguntar si lo que se hace hoy lo está escribiendo.'],
        dificultades: [
          ['Se viene abajo: «he desperdiciado mi vida»', 'No se trata de qué es verdad, sino de qué funciona. «¿Qué podrías hacer hoy en esa dirección?»'],
          ['No le sale nada', 'Explorar sueños de otras etapas de la vida que se fueron apagando.'],
        ],
      },
      {
        nombre: 'La diana', duracion: '5–10 min', formato: 'Grupal o individual',
        para: 'Ver, sin juicio, lo cerca que se vive hoy de un valor y elegir un paso pequeño para acercarse.',
        entrada: '«Vamos a usar una diana para medir otro tipo de puntería: hasta qué punto estás viviendo en la dirección que te importa.»',
        pasos: [
          '<b>Dibujar</b> de cinco a siete círculos concéntricos.',
          '<b>Elegir un valor</b> ya formulado, por ejemplo «ayudar a quien lo necesita».',
          '<b>Explicar.</b> El centro es vivir plenamente ese valor; cuanto más lejos, menos.',
          '<b>Marcar</b> dónde se está hoy.',
          '<b>Validar.</b> Solo se puede empezar desde donde uno está, no desde donde le gustaría estar.',
          '<b>Recordar que se mueve.</b> La posición cambia continuamente; no es un certificado.',
          '<b>Elegir un gesto pequeño</b> para acercarse, como girar un poco el timón de un barco grande.',
        ],
        despues: ['¿Qué sentiste al poner la marca?', '¿Qué paso pequeño podrías dar esta semana?'],
        consejos: ['Si aparece «estoy fracasando»: «Dale las gracias a tu mente por ese pensamiento».'],
        dificultades: [
          ['Pone todo en el centro', 'Explorar con curiosidad. Quizá ha escogido un objetivo ya cumplido y no un valor.'],
          ['No consigue nombrar un valor', 'Volver a «¿al servicio de qué está eso que quieres?» hasta llegar a una dirección.'],
        ],
      },
    ],
    metafora: {
      nombre: 'Los calcetines de rombos', cuando: 'Cuando la persona cree que necesita sentir algo para poder actuar: motivación, ganas, seguridad.',
      contar: ["Hacerlo como un juego, con humor y un punto absurdo. Si se ríe, va bien.", "Insistir de verdad en «siéntelo con todas tus fuerzas»: el ejercicio funciona cuando la persona comprueba que no puede.", "Al final, bajar el tono y pasar a algo suyo que importe de verdad."],
      llevar: ["¿Qué estás esperando sentir antes de hacer algo que te importa?", "Si no tuvieras que sentirlo primero, ¿qué harías esta semana?"],
      texto: ['Un ejercicio en forma de diálogo, empezando por algo trivial para que se vea que valorar no es sentir.'],
      dialogo: [
        ['T', '¿Te importa mucho que la gente lleve calcetines de rombos?'], ['C', 'No. ¿Debería?'],
        ['T', 'Intenta sentir, de verdad, la convicción profunda de que los universitarios deberían llevarlos. Con todas tus fuerzas.'], ['C', 'No puedo.'],
        ['T', 'Vale. Ahora imagina que, aunque no lo sientas, actúas como si fuera lo más importante del mundo. ¿Qué harías?'], ['C', 'Regalar calcetines de rombos a mis compañeros… Hacer campaña…'],
        ['T', 'Eso sí podrías hacerlo. Y fíjate: nadie sabría lo que sientes, solo verían lo que haces. ¿Estarías haciendo que los calcetines de rombos fueran importantes en tu vida?'], ['C', 'Supongo que sí.'],
        ['T', 'Entonces, ¿qué se interpone entre tú y actuar según lo que de verdad te importa? Si los sentimientos no mandan ni en algo tan tonto…'],
      ],
      cierre: [
        '<b>Elige una mano.</b> Cierra los puños y di: «¡Rápido, elige una!». «¿Por qué esa?» Casi siempre: «Por nada». Se puede elegir sin necesitar razones. Luego subir poco a poco la importancia de lo que representa cada mano.',
        '<b>¿Y si nadie lo supiera?</b> Para detectar el «tengo que»: «¿Seguirías valorando esto si nadie se enterara nunca?».',
      ],
    },
    errores: [
      ['Moralizar', 'Usar la libre elección para culpar («tú sabrás lo que haces») convierte los valores en un juicio. La terapia no impone los valores de la sociedad.'],
      ['Confundir objetivos con valores', '«Quiero ser feliz» suena a valor, pero es un estado que se tiene o no. Preguntar «¿qué harías si lo tuvieras?».'],
      ['Valores para agradar', 'La persona puede decir lo que cree que el terapeuta quiere oír. Vigilar el plegamiento.'],
      ['Convertirlo en un «deberías»', 'Presionar para que viva según sus valores los convierte en otro látigo. Si aparece mucha fusión, trabajarla primero.'],
    ],
    cita: ['Un valor debe ser mantenido con delicadeza pero perseguido con empeño.', 371],
    conecta: [
      ['accion', 'Acción comprometida', 'El valor es la brújula; el compromiso, el paso que se da hoy.'],
      ['aceptacion', 'Aceptación', 'Lo que más nos importa es donde más nos pueden herir; para ir hacia ello hace falta hacer sitio a esa vulnerabilidad.'],
      ['yo', 'Yo como contexto', 'Las historias de «ya es tarde para mí» se trabajan desde el observador.'],
      ['presente', 'Momento presente', 'Hablar de valores lleva fácilmente al pasado y al futuro. Volver a cómo se viven ahora.'],
    ],
  },
  {
    id: 'accion', k: 'accion', tipo: 'Proceso', titulo: 'Acción comprometida', cap: 'Capítulo 12', pags: '381–408', min: 12,
    lema: 'El compromiso está en el paso que das.',
    intro: [
      'La ACT es, al final, terapia de conducta. Si la persona no cambia lo que hace, el trabajo de aceptación, defusión, presente, yo y valores se queda a medias.',
      'Comprometerse <b>no es prometer algo sobre el futuro</b>: es dar ahora un paso concreto en una dirección. Quien compra el billete para ir al Himalaya ya está escalando. El valor es la cualidad elegida; el compromiso es la acción concreta y la construcción de <b>patrones cada vez más amplios</b>. Cuando uno se desvía y vuelve a la dirección elegida, eso también es compromiso.',
      'Por qué importa: al actuar aparecen barreras (pensamientos, emociones, presiones de otros) y todo lo demás vuelve a ponerse en juego. Aquí cabe todo lo que funciona en terapia de conducta: exposición, entrenamiento en habilidades, tareas para casa o activación conductual, vividos como actos de compromiso con un valor.',
    ],
    enSesion: [
      ['Cuándo trabajarlo', 'Mucho «tengo que», «no puedo», «siempre» y «nunca». Responde «no sé» cuando se le piden pasos concretos. Predice que va a fallar.'],
      ['Señales de avance', 'Propone pasos pequeños y grandes con soltura. Vuelve a intentarlo después de fallar. Su vida se va ampliando.'],
    ],
    practicas: [
      {
        nombre: 'Del valor al paso: objetivos, acciones y barreras', duracion: '15–20 min', formato: 'Individual (en grupo, cada uno con un área)',
        para: 'Traducir un valor en pasos concretos y anticipar lo que los va a frenar.',
        entrada: '«Vamos a ver cómo se traduce lo que te importa en algo que puedas hacer esta semana.»',
        pasos: [
          '<b>Área y valor.</b> Por ejemplo: familia, «ser una madre presente».',
          '<b>Un objetivo alcanzable.</b> «Apuntar a mi hijo al equipo de fútbol.»',
          '<b>Acciones concretas y pequeñas.</b> «Llamar al club el martes. Llevarle al primer entrenamiento.»',
          '<b>Comprobar.</b> ¿Esta acción acerca al objetivo y sirve al valor? ¿Está a su alcance? ¿Cuándo dará fruto: enseguida o como una semilla?',
          '<b>Las barreras.</b> «¿Qué pensamientos, emociones o presiones van a aparecer?» En el ejemplo: corazón acelerado, falta de aire, ganas de volver a casa.',
          '<b>Hacerles sitio.</b> Para cada barrera: «¿Es algo que puedes llevar contigo mientras actúas?».',
          '<b>Ensayar en imaginación.</b> «Imagina que sientes todo eso y sigues conduciendo para apuntarle. Esto no va de la ansiedad; va de ser la madre que quieres ser.»',
          '<b>Acordar un paso</b> antes de la siguiente sesión y revisarlo después.',
        ],
        despues: ['¿Qué barrera te da más miedo?', '¿Qué te vas a llevar contigo cuando lo hagas?'],
        consejos: ['Mejor pasos pequeños y constantes que grandes gestas sueltas.', 'Ejemplo del libro: una madre con ansiedad volvió en dos semanas a hacer muchas cosas con sus hijos. La ansiedad no bajó (seguía en 8 o 9 sobre 10), pero dijo sentirse «viva otra vez».'],
        dificultades: [
          ['No sabe qué hacer', 'Buscar la acción más pequeña posible que vaya en esa dirección.'],
          ['Propone algo heroico', 'Reducirlo. Un paso real vale más que uno enorme que no se da.'],
          ['«Tengo que hacerlo por mis hijos»', 'Comprobar si es un valor o un deber: «Si ya fueras el mejor padre del mundo, ¿seguirías queriendo hacerlo?».'],
        ],
      },
      {
        nombre: 'Actuar con la barrera presente', duracion: '10–30 min', formato: 'En sesión o fuera (exposición flexible)',
        para: 'Practicar seguir actuando con el malestar presente. El objetivo no es que baje, sino ampliar lo que la persona puede hacer.',
        entrada: '«Vamos a ir a un sitio difícil, no para que se te pase la ansiedad, sino para que hagas lo que te importa con ella.»',
        pasos: [
          '<b>Elegir una situación</b> temida que esté conectada con un valor, como un centro comercial para alguien con agorafobia.',
          '<b>Nombrar el valor</b> antes de entrar.',
          '<b>Entrar y notar</b> las sensaciones, poniéndoles nombre sin pelearse con ellas.',
          '<b>Tareas de flexibilidad.</b> Notar las plantas de los pies, buscar el peinado más curioso del lugar o, con humor, hacer lo contrario de lo que dice la mente.',
          '<b>Una tarea de valor.</b> «No salimos hasta que hayas comprado un regalo para alguien a quien quieres.»',
          '<b>Registrar</b> lo que se hizo y la ansiedad de 0 a 10, sin esperar que baje.',
          '<b>Revisar</b> preguntando «¿qué hiciste?», no «¿cuánto bajó?».',
        ],
        despues: ['¿Qué hiciste que hace tiempo no hacías?', '¿Qué te llevaste contigo?'],
        consejos: ['El éxito se mide por lo que se hizo, no por lo que se sintió.'],
        dificultades: [
          ['La ansiedad no baja', 'No es el objetivo. Validarlo y preguntar qué ha podido hacer con ella.'],
          ['Quiere irse', 'Puede hacerlo. Antes, notar lo que siente y elegir desde ahí, no desde el impulso.'],
        ],
      },
    ],
    metafora: {
      nombre: 'El sendero de la montaña', cuando: 'Cuando la persona comprueba a cada paso si avanza y se desanima en cuanto el camino se tuerce.',
      contar: ["Dibujar el zigzag en un papel mientras la cuentas, y marcar con una cruz «aquí estás tú ahora».", "Usarla justo después de un tropiezo, no cuando todo va bien."],
      llevar: ["¿En qué tramo del camino sientes que estás?", "Si te miraras con prismáticos desde el valle, ¿qué verías?", "¿Cuál es el siguiente paso, aunque sea pequeño?"],
      texto: [
        'Imagina que subes una montaña. Los senderos de montaña zigzaguean: a veces giras en sentido contrario, y en algunos tramos incluso bajas por debajo de donde estabas hace un momento.',
        'Si en ese tramo te preguntara qué tal vas, me dirías que fatal, que nunca llegarás. Si estuvieras en un claro desde el que se ve la cima, me dirías que genial.',
        'Pero alguien que te mirara con prismáticos desde el valle vería otra cosa: que ese camino lleno de curvas es justo el que sube. Lo que cuenta es la dirección general, no cómo se ve el terreno desde cada recodo.',
      ],
      cierre: [
        '<b>El jardín.</b> Si cada vez que algo tarda en crecer te mudas a otro terreno, nunca verás crecer nada. Elegir un sitio permite seguir regando aunque la mente diga «aquí no va a salir nada».',
        '<b>Esquiar.</b> Llegar abajo es necesario, pero lo que importa es bajar esquiando. Si te bajan en helicóptero, no has esquiado. El objetivo está al servicio del proceso.',
        '<b>La burbuja en el camino.</b> Una barrera se cruza delante. Puedes pararte o llevártela dentro y seguir.',
        '<b>Tras una recaída.</b> Preguntar: «¿Cuál de tus valores ha cambiado?». Si ninguno, el siguiente paso es el mismo de antes: si quieres ir al oeste y te has desviado diez kilómetros, das la vuelta y sigues hacia el oeste.',
      ],
    },
    errores: [
      ['Un compromiso del terapeuta', 'La persona se compromete para agradarte. Pregunta: «Si mañana tuvieras otro terapeuta, ¿seguirías haciéndolo?».'],
      ['Presionar cuando no avanza', 'No hacer nada también es una elección legítima. Mejor acompañar el dilema que empujar.'],
      ['El «tengo que» disfrazado', 'Los compromisos por deber se caen con las primeras barreras. Volver al valor.'],
      ['Ignorar lo que remueve', 'Comprometerse con algo importante despierta mucho malestar. A veces conviene pausar la acción y volver a la aceptación y la defusión.'],
    ],
    cita: ['Si es hacia el oeste hacia donde quieres ir, ¡sube al coche y empieza a conducir!', 405],
    conecta: [
      ['valores', 'Valores', 'Sin valores claros, el compromiso no tiene hacia dónde ir. Y cada paso afina los valores.'],
      ['aceptacion', 'Aceptación', 'Comprometerse con algo importante es vivir «con el corazón fuera del cuerpo». Sin disposición a sentir, no hay compromiso.'],
      ['presente', 'Momento presente', 'El compromiso sucede ahora. La preocupación por el futuro y la rumiación del pasado lo sabotean.'],
      ['yo', 'Yo como contexto', '«Soy de los que no terminan nada» es una historia del yo, no un destino.'],
    ],
  },
];

const pilar = (f) => PILAR[f.k] || (f.k === 'desesperanza' ? 'dusk' : 'flexeo');
const ficha = (id) => FICHAS.find((f) => f.id === id);

// ---------- Lista ----------
export function htmlEstudio() {
  const guias = FICHAS.filter((f) => f.practicas);
  const tarjeta = (f, i) => `<a class="es-banda pilar-${pilar(f)}" href="#/biblioteca/estudio/${f.id}">
      ${(ARTE[f.k] || ARTE.modelo)('l-' + f.id)}
      <span class="es-banda-txt">
        <span class="es-banda-tipo">${esc(f.tipo === 'Proceso' ? 'Guía práctica' : f.tipo)}</span>
        <span class="es-banda-tit">${esc(f.titulo)}</span>
        <span class="es-banda-lema">${esc(f.lema)}</span>
        <span class="es-banda-meta">${f.practicas.length} ejercicios · 1 metáfora · ${f.min} min</span>
      </span>
    </a>`;
  return `<p class="pequeno suave" style="margin:0;line-height:1.5">Cómo llevar cada proceso a una sesión: qué es, ejercicios paso a paso, una metáfora contada entera y los errores más frecuentes. Basadas en el manual de Hayes, Strosahl y Wilson.</p>
    <div class="es-bandas">${guias.map(tarjeta).join('')}</div>`;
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
    html: `<div class="pantalla es-ficha pilar-${pilar(f)}">${volver('#/biblioteca', 'Guías de estudio')}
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
  const bloques = (bs) => bs.map(([t, ps]) => `<section class="tarjeta gp-texto"><span class="es-etq">${esc(t)}</span>${ps.map((x) => `<p>${x}</p>`).join('')}</section>`).join('');
  const hero = `<div class="es-banda es-banda-hero">${(ARTE[f.k] || ARTE.modelo)('h-' + f.id)}</div>`;
  const practica = (x, n) => `<section class="tarjeta gp-practica">
      <div class="gp-pcab"><span class="gp-num">${n}</span><div><h3>${esc(x.nombre)}</h3><span class="gp-meta">${esc(x.duracion)} · ${esc(x.formato)}</span></div></div>
      <p class="gp-para"><b>Para qué:</b> ${esc(x.para)}</p>
      <div class="gp-entrada"><span>Cómo presentarlo</span>${esc(x.entrada)}</div>
      <span class="es-etq">Paso a paso</span>
      <ol class="gp-pasos">${x.pasos.map((t) => `<li>${t}</li>`).join('')}</ol>
      ${x.guion ? `<details class="gp-desplegable"><summary>Guion para leer en voz alta</summary><div class="gp-guion">${x.guion.map((t) => `<p>${t}</p>`).join('')}</div></details>` : ''}
      ${x.ejemplo ? `<details class="gp-desplegable"><summary>Así puede sonar en sesión</summary><div class="gp-dialogo">${x.ejemplo.map(([q, t]) => `<p class="${q === 'T' ? 'gp-t' : 'gp-c'}"><b>${q === 'T' ? 'Terapeuta' : 'Cliente'}</b>${esc(t)}</p>`).join('')}</div></details>` : ''}
      <span class="es-etq">Después, para comentar</span>
      <ul class="es-lista">${x.despues.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      ${x.consejos?.length ? `<span class="es-etq">Detalles que marcan la diferencia</span><ul class="es-lista">${x.consejos.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      ${x.dificultades?.length ? `<span class="es-etq">Si pasa esto…</span>${x.dificultades.map(([a, b]) => `<div class="gp-si"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}` : ''}
    </section>`;
  const m = f.metafora;
  return {
    html: `<div class="pantalla es-ficha pilar-${p}">${volver('#/biblioteca', 'Guías de estudio')}
      <div class="item-texto"><span class="es-tipo-txt">${f.tipo === 'Proceso' ? 'Guía práctica' : esc(f.tipo)} · ${esc(f.cap)}</span><h1 class="titulo">${esc(f.titulo)}</h1><span class="es-lema-g">${esc(f.lema)}</span></div>
      ${hero}
      <nav class="gp-indice" aria-label="En esta guía">${[["gp-que", "Qué es"], ["gp-practicas", "Ejercicios"], ["gp-metafora", "Metáfora"], ["gp-errores", "Errores"]].map(([d, t]) => `<button type="button" data-act="gp-ir" data-v="${d}">${t}</button>`).join("")}</nav>
      ${f.bloques ? `<div id="gp-que" class="gp-bloques">${bloques(f.bloques)}${f.tabla ? `<section class="tarjeta"><span class="es-etq">De la rigidez a la flexibilidad</span><div class="es-tabla">${f.tabla.map(([a, b]) => `<span class="es-r">${esc(a)}</span><span class="es-flecha" aria-hidden="true">→</span><span class="es-f">${esc(b)}</span>`).join('')}</div></section>` : ''}${bloques(f.bloquesFinal || [])}</div>`
        : `<section class="tarjeta gp-texto" id="gp-que"><span class="es-etq">Qué es y por qué importa</span>${f.intro.map((t) => `<p>${t}</p>`).join('')}</section>`}
      ${f.enSesion ? (PILAR[f.k]
        ? `<section class="tarjeta">${f.enSesion.filter(([a]) => a !== 'Cuándo trabajarlo').map(([a, b]) => `<div class="es-par"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}
            <a class="es-par gp-con" href="#/hexaflex/p/${f.k}"><b class="pilar-txt-${PILAR[f.k]}">Cuándo trabajarlo →</b><span>Señales para detectarlo en sesión y pregunta de evaluación, en el Hexaflex.</span></a></section>`
        : `<section class="tarjeta">${f.enSesion.map(([a, b]) => `<div class="es-par"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</section>`) : ''}
      <h2 class="etiqueta-grupo" id="gp-practicas">Dos ejercicios para llevar a la sesión</h2>
      ${f.practicas.map((x, i) => practica(x, i + 1)).join('')}
      <h2 class="etiqueta-grupo" id="gp-metafora">Una metáfora, contada entera</h2>
      <section class="tarjeta gp-metafora">
        <h3>${esc(m.nombre)}</h3><p class="gp-para"><b>Cuándo:</b> ${esc(m.cuando)}</p>
        ${m.contar ? `<div class="gp-entrada"><span>Cómo contarla</span><ul class="es-lista">${m.contar.map((t) => `<li>${t}</li>`).join('')}</ul></div>` : ''}
        <div class="gp-relato">${m.texto.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
        ${m.dialogo ? `<div class="gp-dialogo">${m.dialogo.map(([q, t]) => `<p class="${q === 'T' ? 'gp-t' : 'gp-c'}"><b>${q === 'T' ? 'Terapeuta' : 'Cliente'}</b>${esc(t)}</p>`).join('')}</div>` : ''}
        ${m.llevar ? `<span class="es-etq">Llevarla a su caso</span><ul class="es-lista">${m.llevar.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        <ul class="es-lista gp-cierre">${m.cierre.map((t) => `<li>${t}</li>`).join('')}</ul>
      </section>
      <blockquote class="es-cita">«${esc(f.cita[0])}»<span>p. ${f.cita[1]}${f.cita[2] ? ` · ${esc(f.cita[2])}` : ''}</span></blockquote>
      <h2 class="etiqueta-grupo" id="gp-errores">Errores frecuentes</h2>
      <section class="tarjeta">${f.errores.map(([a, b]) => `<div class="es-par"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</section>
      ${PILAR[f.k] ? `<a class="btn gp-practicar" href="#/hexaflex/p/${f.k}">Practicar este proceso en el Hexaflex →</a>` : ''}
      <h2 class="etiqueta-grupo">Cómo conecta con el resto</h2>
      <section class="tarjeta">${f.conecta.map(([k, n, t]) => `<a class="es-par gp-con" href="#/biblioteca/estudio/${k}"><b class="pilar-txt-${PILAR[k]}">${esc(n)}</b><span>${esc(t)}</span></a>`).join('')}</section>
      <p class="mini suave es-ref">${REF} ${esc(f.cap)}${f.pags ? `, pp. ${esc(f.pags)}` : ''}.<br>Guía redactada por Flexeo School a partir del capítulo: las ideas son de los autores y el texto es propio, salvo la cita, que es literal. Para profundizar, ve al libro.</p>
    </div>${nav('biblioteca')}`,
  };
}

export const accionesEstudio = {
  'gp-ir': (b) => document.getElementById(b.dataset.v)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
};
