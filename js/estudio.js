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
    id: 'yo', k: 'yo', tipo: 'Proceso', titulo: 'Yo como contexto', cap: 'Capítulo 8', pags: '264–288', min: 7,
    lema: 'Eres el tablero, no las piezas.',
    idea: 'Además de las historias que nos contamos sobre quiénes somos, hay un «yo» que simplemente observa: la perspectiva desde la que se ve todo lo demás. No es una cosa ni un contenido, sino un lugar desde el que mirar. Contactar con él da un espacio seguro: los pensamientos, emociones y recuerdos pueden aparecer sin que pongan en peligro quiénes somos.',
    rigidez: ['Defender la propia historia, aunque sea dolorosa: «yo soy así».', 'Confundirse con una etiqueta, positiva o negativa.', 'Sentirse vacío o perderse cuando falta la mirada de otro.'],
    flexibilidad: ['Describir lo que se siente sin juzgarlo ni justificarlo.', 'Cambiar de perspectiva: otro tiempo, otro lugar, otra persona.', 'Poder reírse de uno mismo con cariño.'],
    claves: [
      ['Tres maneras de ser «yo»', 'El yo concepto (la historia), el yo como proceso (el darse cuenta continuo) y el yo como contexto (el observador).'],
      ['Una perspectiva estable', 'El que observa hoy es el mismo que observaba de niño, aunque todo lo demás haya cambiado.'],
      ['Vivirlo, no explicarlo', 'Se aprende con ejercicios y metáforas, no con argumentos.'],
    ],
    recursos: [
      ['El tablero de ajedrez', 'Las piezas blancas y negras luchan; el tablero las sostiene todas sin estar en guerra. Se puede hacer con objetos sobre un tablero real.'],
      ['El ejercicio del observador', 'Recordar el verano pasado, la adolescencia y la infancia, y notar quién estaba ahí mirando; después, el cuerpo, los roles, las emociones y los pensamientos.'],
      ['Completo, entero, perfecto', 'Decir estas palabras despacio y notar cómo la mente responde con lo contrario.'],
      ['El argumento vital', 'Escribir la historia de la propia vida y reescribirla con los mismos hechos y otro final.'],
      ['El yo sabio del futuro', 'Imaginarse años más adelante y escribirse un consejo para hoy.'],
      ['El cielo y las nubes', 'Las nubes pasan; el cielo las contiene sin cambiar.'],
    ],
    cuidado: ['No convertirlo en una charla filosófica.', 'A algunas personas les asusta y lo viven como un vacío: ir despacio y apoyarse en el presente.', 'Usar la espiritualidad, no predicarla.'],
    citas: [['el “yo” no es una cosa; es la perspectiva desde la que se observa la actividad verbal', 269], ['tú las contienes a ellas, no son ellas las que te contienen a ti', 277]],
    preguntas: ['¿Cómo vas a ayudar a mirar los pensamientos desde fuera sin que se convierta en una charla?', '¿Qué metáfora encaja mejor con este grupo?', '¿Cómo cerrarás el ejercicio sin interpretar lo que han vivido?'],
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
  const lista = (xs) => `<ul class="es-lista">${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const pares = (xs) => xs.map(([t, d]) => `<div class="es-par"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('');
  const hero = ILUSTRACION[f.k] ? `<div class="ilus-caja pilar-${pilar(f)}">${ILUSTRACION[f.k]}</div>` : `<div class="es-hero pilar-${pilar(f)}">${icono(f.k, 120)}</div>`;
  const i = FICHAS.indexOf(f); const sig = FICHAS[i + 1]; const ant = FICHAS[i - 1];
  return {
    html: `<div class="pantalla es-ficha pilar-${pilar(f)}">${volver('#/biblioteca', 'Fichas de estudio')}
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
