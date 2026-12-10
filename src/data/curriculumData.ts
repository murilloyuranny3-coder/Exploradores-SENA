import {
  BadgeInfo,
  DilemmaCase,
  MatchPair,
  QuizQuestion,
  TrueFalseStatement,
} from '../types/learning';

export const SENA_PROGRAM_INFO = {
  centro: 'Centro de Comercio — SENA',
  instructor: 'Vladimir Arenas Crespo',
  competencia: 'Procesar la información de acuerdo con las necesidades de la Organización',
  resultadoAprendizaje:
    '21060101101: Identificar las necesidades del proceso de información aplicado a las metodologías de investigación en la organización.',
  fecha: '05/05/2025 · V.1',
};

export const BADGES_CATALOG: BadgeInfo[] = [
  {
    id: 'cientifico_curioso',
    title: 'Científico en Acción',
    description: 'Completaste el reto práctico del método científico en el Laboratorio 1.',
    section: 'ciencia',
  },
  {
    id: 'detective_info',
    title: 'Detective de la Información',
    description: 'Clasificaste las formas de conocimiento y elegiste el ambiente de investigación adecuado.',
    section: 'investigacion',
  },
  {
    id: 'inventor_verde',
    title: 'Innovador Sostenible',
    description: 'Diseñaste y presentaste una solución tecnológica ambiental en el Laboratorio 3.',
    section: 'tecnologia',
  },
  {
    id: 'estratega_sena',
    title: 'Integrador Organizacional',
    description: 'Resolviste el caso práctico uniendo Ciencia, Investigación y Tecnología.',
    section: 'integracion',
  },
  {
    id: 'maestro_juegos',
    title: 'Retador del Conocimiento',
    description: 'Superaste desafíos en la arena de juegos y completaste el Desafío Final.',
    section: 'juegos',
  },
  {
    id: 'explorador_conocimiento',
    title: 'Explorador del Conocimiento',
    description: 'Completaste las 3 etapas de la Misión Conocimiento integrando todo lo aprendido.',
    section: 'mision',
  },
];

export const LEVELS = [
  { minPoints: 0, name: 'Aprendiz Observador', message: 'El primer paso del conocimiento comienza con una buena pregunta.' },
  { minPoints: 80, name: 'Analista Curioso', message: 'Ya conectas la observación con el razonamiento sistemático.' },
  { minPoints: 180, name: 'Investigador Riguroso', message: 'Dominas los métodos para buscar evidencia objetiva.' },
  { minPoints: 300, name: 'Innovador Ético', message: 'Aplicas la ciencia y la tecnología con responsabilidad social.' },
  { minPoints: 420, name: 'Explorador del Conocimiento', message: 'Excelente dominio integral de los tres laboratorios del SENA.' },
];

/* =========================================================
   LABORATORIO 1: LA CIENCIA
   ========================================================= */

export const SCIENCE_DEFINITIONS = [
  {
    author: 'Definición general (etimología)',
    detail:
      'Del latín scientia ("conocimiento"). Conjunto de conocimientos sistemáticamente estructurados obtenidos mediante la observación de patrones regulares, razonamientos y experimentación en ámbitos específicos, de los cuales se generan preguntas, se construyen hipótesis, se deducen principios y se elaboran leyes generales.',
  },
  {
    author: 'Diccionario de la Real Academia Española (RAE)',
    detail:
      'Conjunto de conocimientos obtenidos mediante la observación y el razonamiento, sistemáticamente estructurados y de los que se deducen principios y leyes generales.',
  },
  {
    author: 'Mario Bunge',
    detail:
      'Conjunto de conocimientos obtenidos mediante la observación y el razonamiento, y de los que se deducen principios y leyes generales. En su sentido más amplio se refiere al conocimiento en cualquier campo, pero suele aplicarse sobre todo a la organización del proceso experimental verificable.',
  },
  {
    author: 'Trefil James',
    detail:
      'Conocimiento racional, exacto y verificable. Por medio de la investigación científica, el hombre ha alcanzado una reconstrucción conceptual del mundo que es cada vez más amplia, profunda y exacta.',
  },
  {
    author: 'Hernán y Leo Sheneider',
    detail:
      'Denominación de un conjunto de disciplinas escolares, que abarcan una serie de materias basadas en la experimentación y las matemáticas.',
  },
  {
    author: 'Diccionario básico',
    detail: 'Conocimiento profundo acerca de la naturaleza, la sociedad, el hombre y sus pensamientos.',
  },
];

export const SCIENCE_BRANCHES = [
  {
    id: 'exactas',
    name: 'Ciencias Exactas',
    definition: 'Las que solo admiten principios y hechos rigurosamente demostrables.',
    example: 'Matemáticas y lógica aplicadas al cálculo de inventarios o modelos estadísticos.',
  },
  {
    id: 'naturales',
    name: 'Ciencias Naturales',
    definition: 'Las que tienen por objeto el conocimiento de las leyes y propiedades de los cuerpos.',
    example: 'Física, química y biología que explican la gravedad, la energía o el genoma humano.',
  },
  {
    id: 'politicas',
    name: 'Ciencias Políticas',
    definition: 'Las que estudian y analizan la estructura y funciones del gobierno.',
    example: 'Análisis de políticas públicas, normas institucionales y organización estatal.',
  },
  {
    id: 'tierra',
    name: 'Ciencias de la Tierra',
    definition:
      'Conjunto de disciplinas que se ocupan de la historia, evolución y reconstrucción de los períodos del pasado ocurridos en la Tierra.',
    example: 'Geología y estudios sobre cambios climáticos, suelos y recursos del planeta.',
  },
  {
    id: 'humanas',
    name: 'Ciencias Humanas',
    definition: 'Disciplina que tiene como objeto el hombre y sus comportamientos individuales y colectivos.',
    example: 'Psicología, sociología e historia aplicadas al comportamiento en organizaciones.',
  },
  {
    id: 'filosofia',
    name: 'Filosofía de la ciencia',
    definition: 'Trata de averiguar si por medio de la ciencia, las teorías científicas revelan la verdad sobre un tema.',
    example: 'Reflexión crítica sobre la validez y alcance del conocimiento científico.',
  },
];

export const SCIENCE_CONTRIBUTIONS = [
  {
    title: 'Mejorar la calidad de vida',
    description:
      'El objetivo primario de la ciencia es mejorar la calidad de vida de los humanos y ayudar a resolver las preguntas cotidianas.',
  },
  {
    title: 'Descifrar incógnitas del entorno',
    description:
      'Resolver preguntas básicas —como si la Tierra era plana o redonda, por qué el agua moja o si existen otros planetas— ha servido de base para las investigaciones actuales.',
  },
  {
    title: 'Soluciones prácticas desde la antigüedad',
    description:
      'En la época antigua, la necesidad de controlar mercancías en un país o sitio impulsó un mecanismo de conteo que dio origen al sistema numérico actual.',
  },
  {
    title: 'Avances médicos, genética y vacunas',
    description:
      'Descubrimientos como los genes y el genoma humano permiten prevenir futuras enfermedades, sumado a vacunas contra la poliomielitis, malaria y fiebre amarilla, y aportes en matemáticas, estadística, física y astronomía.',
  },
];

export const SCIENCE_HISTORY = [
  {
    era: 'Prehistoria (Paleolítico y Neolítico)',
    period: 'Orígenes humanos',
    highlights:
      'Los esfuerzos por sistematizar el conocimiento se evidencian en dibujos en cuevas del Paleolítico, datos numéricos grabados en hueso o piedra y objetos fabricados por civilizaciones del Neolítico.',
  },
  {
    era: 'Mesopotamia y Babilonia',
    period: '~2000 a. C.',
    highlights:
      'Tablillas cuneiformes con datos de astronomía, sustancias químicas y síntomas de enfermedades. Los babilónicos conocían el teorema de Pitágoras, resolvían ecuaciones y crearon el sistema sexagesimal (base de unidades de tiempo y ángulos).',
  },
  {
    era: 'Valle del Nilo (Egipto)',
    period: 'Antigüedad clásica',
    highlights:
      'Papiros con información sobre distribución de pan y cerveza, cálculo del volumen de una pirámide, el sistema de medidas egipcio y el calendario que aún influye en nuestra medición del tiempo.',
  },
  {
    era: 'Grecia Clásica',
    period: 'Siglos VI–IV a. C.',
    highlights:
      'Tales de Mileto (Tierra como disco plano en el agua), Pitágoras (Tierra esférica), Platón y Aristóteles (síntesis lógica y primeras relaciones de biología, psicología y física), Arquímedes (matemática en la vida diaria) y Tolomeo (sistema geocéntrico).',
  },
  {
    era: 'Revolución Científica',
    period: 'Siglos XVI–XVII',
    highlights:
      'Nicolás Copérnico plantea el sistema heliocéntrico; Galileo Galilei impulsa la física moderna afirmando que Tierra y astros comparten leyes; Isaac Newton formula la gravitación universal (1687) y desarrolla el cálculo junto a Gottfried Leibniz; René Descartes impulsa la base físico-química.',
  },
  {
    era: 'Siglos XVIII, XIX y XX',
    period: 'Ciencia Moderna y Contemporánea',
    highlights:
      'John Dalton propone la teoría atómica y clasifica elementos por peso atómico; Carl Von Lineo desarrolla la nomenclatura binomial en botánica; Albert Einstein formula la relatividad y la naturaleza corpuscular de la luz. Se suman el proyecto de la NASA, el genoma humano y vacunas clave.',
  },
];

export const SCIENTIFIC_METHOD_STEPS = [
  {
    step: 1,
    name: 'Observación',
    summary: 'Primer paso ante un evento o característica del mundo que genera una pregunta.',
    detail:
      'Por ejemplo, al dejar caer un vaso de agua y ver cómo se hace añicos en el piso, surge la pregunta: "¿Por qué se cayó el vaso?"',
  },
  {
    step: 2,
    name: 'Hipótesis',
    summary: 'Posible explicación o respuesta tentativa a la pregunta formulada.',
    detail:
      'En el ejemplo del vaso, una hipótesis posible sería afirmar que una fuerza invisible (la gravedad) jaló el vaso hacia el suelo.',
  },
  {
    step: 3,
    name: 'Experimentación',
    summary: 'Diseño de pruebas planificadas para comprobar o refutar la hipótesis.',
    detail:
      'Es el paso que verdaderamente separa la ciencia de otras disciplinas. A lo largo de los siglos se han diseñado experimentos para estudiar fenómenos como la gravedad.',
  },
  {
    step: 4,
    name: 'Registro y análisis de datos',
    summary: 'Recolección organizada de observaciones iniciales, durante y al final del experimento.',
    detail:
      'Se emplean tablas, gráficas o dibujos científicos para comparar los registros con un soporte teórico que explique por qué cambian o se mantienen los datos.',
  },
  {
    step: 5,
    name: 'Análisis de resultados',
    summary: 'Estudios matemáticos y estadísticos para extraer la mayor información posible.',
    detail:
      'Consiste en utilizar herramientas estadísticas para determinar la variación de un factor, como la moda, frecuencia, entre otros.',
  },
  {
    step: 6,
    name: 'Conclusiones',
    summary: 'Síntesis rigurosa que confirma o descarta la hipótesis inicial.',
    detail:
      'Permite al investigador y a otras personas identificar con facilidad los resultados del estudio y saber con precisión si la hipótesis fue comprobada o no.',
  },
];

/* =========================================================
   LABORATORIO 2: LA INVESTIGACIÓN
   ========================================================= */

export const KNOWLEDGE_FORMS = [
  {
    id: 'cotidiano',
    name: 'Conocimiento Cotidiano (o Vulgar)',
    origin: 'Vivencias diarias y contacto con el entorno y otras personas',
    verification: 'No surge de experimentación consciente; es plausible por ser ampliamente compartido.',
    description:
      'Es el conocimiento del mundo que la gente usa todos los días. Aunque puede resultar dudoso frente a una verdad irrefutable, resulta práctico porque nadie puede investigar científicamente cada acto diario.',
    example: 'Saber que si el cielo está muy oscuro y hace frío probablemente va a llover.',
  },
  {
    id: 'religioso',
    name: 'Conocimiento Revelado o Religioso',
    origin: 'Revelación profética, tradiciones y libros sagrados',
    verification: 'No admite dudas ni métodos basados en los sentidos o razonamiento lógico; se cree por fe.',
    description:
      'Proviene de la revelación divina o del mundo de Dios o de los dioses, transmitido por tradiciones sagradas.',
    example: 'Creencias y enseñanzas aceptadas por convicción espiritual en textos sagrados.',
  },
  {
    id: 'filosofico',
    name: 'Conocimiento Filosófico',
    origin: 'Reflexión sistemática y metódica sobre las verdades últimas',
    verification: 'Abierto permanentemente a revisión; admite más de una visión o posturas contradictorias.',
    description:
      'Busca las grandes verdades fundamentales de la vida, la existencia humana y el universo. Históricamente, las ciencias particulares se fueron separando de la filosofía para estudiar aspectos concretos.',
    example: 'Reflexionar sobre cuál es el sentido de la justicia o qué constituye la verdad.',
  },
  {
    id: 'cientifico',
    name: 'Conocimiento Científico',
    origin: 'Métodos sistemáticos de investigación, reflexión y experimentación',
    verification: 'Abierto a revisión y corrección permanente por una comunidad científica.',
    description:
      'Explicación de la realidad considerada verdadera precisamente porque puede ser corregida y perfeccionada con nueva evidencia. Se consolidó en la Edad Moderna y la Ilustración.',
    example: 'Determinar mediante pruebas controladas qué vacuna previene una enfermedad específica.',
  },
];

export const RESEARCH_CHARACTERISTICS = [
  {
    name: 'Planificación',
    description:
      'Requiere previa organización y establecimiento claro de objetivos, formas de recolección, elaboración de datos y realización de informes mediante un protocolo de investigación.',
  },
  {
    name: 'Organización',
    description:
      'Todos los miembros del equipo de investigación deben saber exactamente qué hacer, aplicando las mismas definiciones, criterios y procedimientos ante cualquier duda.',
  },
  {
    name: 'Objetividad',
    description:
      'El investigador debe eliminar preferencias personales, sentimientos o prejuicios; las conclusiones se basan únicamente en hechos observados y medidos.',
  },
  {
    name: 'Originalidad',
    description:
      'Debe apuntar a un conocimiento que aún no se posee o que esté en duda para verificarlo, evitando limitarse a repetir o reorganizar conocimientos ya existentes.',
  },
  {
    name: 'Recolección y análisis de información',
    description:
      'Exige instrumentos válidos, confiables y discriminativos, tiempo suficiente para no apresurar conclusiones y transformación de hallazgos en datos cuantitativos mediante muestreo riguroso.',
  },
];

export const RESEARCHER_TRAITS = [
  'Especialista en el campo del conocimiento donde investiga',
  'Conoce el método científico',
  'Creador y constante',
  'Objetivo y crítico',
  'Percepción clara e íntima de la verdad',
  'Honrado con su trabajo científico',
  'Pone la ciencia al servicio del hombre',
  'Trabaja en equipo y escucha a los que más saben',
];

export const RESEARCH_ENVIRONMENTS = [
  {
    id: 'laboratorio',
    name: 'Ambiente de Laboratorio',
    strengths: [
      'Los factores que influyen en el estudio se identifican de forma más fácil y efectiva.',
      'Ofrece mayor control y precisión, generando hallazgos sólidos y exactos.',
    ],
    limitations: [
      'Dificultad para generalizar los datos: es complejo asegurar que lo ocurrido en un ambiente artificial sucederá igual en la vida real.',
    ],
    whenToUse:
      'Ideal cuando se necesita aislar variables exactas, controlar temperatura, tiempos o reacciones químicas/técnicas sin interferencias externas.',
  },
  {
    id: 'campo',
    name: 'Ambiente de Campo (sobre el terreno)',
    strengths: [
      'Se realiza en el medio de la vida diaria y en una atmósfera más realista.',
      'Proporciona resultados que se pueden generalizar con mayor facilidad a situaciones reales.',
    ],
    limitations: [
      'Se debe sacrificar parte del control estricto y la precisión propios del laboratorio.',
    ],
    whenToUse:
      'Ideal para estudiar hábitos de clientes, clima laboral en oficinas, procesos organizacionales en operación real o comportamiento social.',
  },
];

/* =========================================================
   LABORATORIO 3: LA TECNOLOGÍA
   ========================================================= */

export const TECH_AGES = [
  {
    id: 'piedra',
    name: 'Edad de Piedra',
    period: 'Prehistoria inicial',
    description:
      'La especie humana era nómada, dedicada a la caza y recolección. Aprendió a usar instrumentos de piedra y hueso para cazar, triturar alimentos o defenderse, y logró dominar el fuego para cocinar y ahuyentar depredadores.',
  },
  {
    id: 'metales',
    name: 'Edad de los Metales (Cobre, Bronce y Hierro)',
    period: 'Prehistoria sedentaria',
    description:
      'Surgieron asentamientos permanentes, domesticación de animales y la fragua (metalurgia). Se subdivide en: Edad del Cobre (primeras fundiciones, metal blando), Edad del Bronce (aleación cobre + estaño, más resistente y menos oxidable) y Edad del Hierro (metal abundante, resistente y moldeable).',
  },
  {
    id: 'media',
    name: 'Edad Media',
    period: 'Siglos V – XV',
    description:
      'Representó un enlentecimiento tecnológico en Occidente porque el pensamiento místico reemplazó a la razón. Mientras tanto, pueblos como el musulmán y el chino florecieron con grandes avances en química, física y matemáticas (por ejemplo, la invención de la brújula en China en el año 900).',
  },
  {
    id: 'moderna',
    name: 'Edad Moderna',
    period: 'Siglos XV – XIX',
    description:
      'Impulsada por el Renacimiento y la Revolución Científica (XV–XVI). La Revolución Industrial (XVIII–XIX, con la máquina de vapor en 1774) trajo máquinas, artefactos mecánicos y fábricas masivas, logrando grandes avances con un altísimo impacto ecológico.',
  },
  {
    id: 'contemporanea',
    name: 'Edad Contemporánea',
    period: 'Últimos dos siglos – Hoy',
    description:
      'Alcances sin precedentes: Segunda Revolución Industrial (1870–1914), satélite Sputnik 1 (1957), computadora personal IBM (1981), Revolución Digital (1985–2000) y secuenciación del genoma humano (2001). Elevó la expectativa de vida, aunque a un alto costo ambiental, moral y ético.',
  },
];

export const TECH_CLASSIFICATIONS = [
  {
    pair: 'Tecnologías Blandas vs. Duras',
    itemA: {
      name: 'Tecnologías Blandas',
      desc: 'Básicamente aquellas que son intangibles (metodologías organizacionales, software de gestión, procesos administrativos).',
    },
    itemB: {
      name: 'Tecnologías Duras',
      desc: 'Básicamente aquellas que son tangibles (máquinas, utensilios, hardware, equipos industriales).',
    },
  },
  {
    pair: 'Tecnologías Flexibles vs. Fijas',
    itemA: {
      name: 'Tecnologías Flexibles',
      desc: 'Máquinas, conocimiento técnico y materias primas que pueden utilizarse en otros productos o servicios diversos.',
    },
    itemB: {
      name: 'Tecnologías Fijas',
      desc: 'No pueden reutilizarse fácilmente en otros productos/servicios o no cambian continuamente (ej. refinerías de petróleo, siderúrgica, cemento).',
    },
  },
];

export const TECH_GLOSSARY = [
  { term: 'Tecnología de punta', meaning: 'Tecnología de avanzada en un momento histórico determinado.' },
  { term: 'Tecnología obsoleta', meaning: 'Tecnología superada por alternativas más eficientes o actuales.' },
  { term: 'Transferencia de tecnología', meaning: 'Intercambio y adopción de saberes o herramientas técnicas entre sectores o países.' },
  { term: 'Tecnofilia', meaning: 'Afición o entusiasmo marcado hacia las tecnologías.' },
  { term: 'Tecnofobia', meaning: 'Rechazo o temor hacia el uso de las tecnologías.' },
  { term: 'Analfabetismo tecnológico', meaning: 'Falta de conocimientos básicos para comprender y manejar las nuevas tecnologías.' },
];

export const MCLUHAN_IMPACTS = [
  {
    dimension: 'Impacto práctico',
    question: '¿Para qué sirve? ¿Qué permite hacer que sin ella sería imposible? ¿Qué facilita?',
  },
  {
    dimension: 'Impacto simbólico',
    question: '¿Qué simboliza o representa? ¿Qué connota en estatus o identidad?',
  },
  {
    dimension: 'Impacto tecnológico',
    question: '¿Qué objetos o saberes técnicos preexistentes la hacen posible? ¿Qué deja obsoleto?',
  },
  {
    dimension: 'Impacto ambiental',
    question: '¿El uso de qué recursos aumenta, disminuye o reemplaza? ¿Qué residuos produce y qué efecto tiene en la biosfera?',
  },
  {
    dimension: 'Impacto ético',
    question: '¿Qué necesidad humana básica satisface mejor? ¿Qué daños reversibles o irreversibles puede causar?',
  },
  {
    dimension: 'Impacto epistemológico',
    question: '¿Qué conocimientos previos cuestiona? ¿Qué nuevos campos de conocimiento abre o potencia?',
  },
];

export const RETHINK_TECH_STEPS = [
  {
    step: 1,
    title: 'Reconoce el problema',
    detail: 'Cuestiónate qué papel tiene la tecnología en tu vida y qué quieres cambiar o mejorar.',
  },
  {
    step: 2,
    title: 'Audita y evalúa tus fuentes',
    detail:
      'Revisa noticias, perfiles y contactos: ¿ofrecen contenido de calidad?, ¿cómo te hacen sentir?, ¿aportan información útil y necesaria?',
  },
  {
    step: 3,
    title: '"Cura" tu feed',
    detail:
      'Selecciona redes y fuentes de noticias que construyan. Si algo te lastima o es de baja calidad, evítalo tal como evitarías comprar una revista que no aporta.',
  },
  {
    step: 4,
    title: 'Modela un buen comportamiento',
    detail:
      'Aplica dos máximas: "No hagas lo que no quieras que te hagan" y "Pensar antes de postear", cuidando tu imagen y la calidad del diálogo.',
  },
];

/* =========================================================
   SECCIÓN 5: JUEGOS Y RETOS INTERACTIVOS
   ========================================================= */

export const WHEEL_QUESTIONS: QuizQuestion[] = [
  {
    id: 'w1',
    lab: 'ciencia',
    question: '¿Cuál es el paso del método científico que verdaderamente separa a la ciencia de otras disciplinas?',
    options: ['La opinión popular', 'La experimentación', 'La tradición oral', 'La intuición'],
    correctIndex: 1,
    explanation:
      'Según el Laboratorio 1, la experimentación es el paso que separa la ciencia de otras disciplinas porque permite comprobar o refutar una hipótesis mediante pruebas planificadas.',
  },
  {
    id: 'w2',
    lab: 'investigacion',
    question: '¿De dónde provienen etimológicamente las palabras "investigar" e "investigación"?',
    options: [
      'Del griego logos ("discurso")',
      'Del latín in y vestigare ("seguir las huellas" o indagar)',
      'Del inglés know-how',
      'Del latín scientia ("arte manual")',
    ],
    correctIndex: 1,
    explanation:
      'Investigar proviene del latín in y vestigare (hallar, inquirir, indagar, "seguir las huellas").',
  },
  {
    id: 'w3',
    lab: 'tecnologia',
    question: 'Según las teorías sociales y antropológicas del Laboratorio 3, ¿qué elemento permite medir el progreso tecnológico de una sociedad?',
    options: [
      'La cantidad de teléfonos vendidos',
      'La información disponible (saber acumulado y aplicable)',
      'La altura de los edificios',
      'El número de redes sociales activas',
    ],
    correctIndex: 1,
    explanation:
      'A mayor cantidad de información disponible (entendida como saber acumulado y aplicable en distintas áreas), más avanzado es el desarrollo tecnológico.',
  },
  {
    id: 'w4',
    lab: 'ciencia',
    question: '¿Qué rama de la ciencia admite únicamente principios y hechos rigurosamente demostrables?',
    options: ['Ciencias Humanas', 'Ciencias Políticas', 'Ciencias Exactas', 'Ciencias de la Tierra'],
    correctIndex: 2,
    explanation:
      'Las Ciencias Exactas son las que solo admiten principios y hechos rigurosamente demostrables.',
  },
  {
    id: 'w5',
    lab: 'investigacion',
    question: '¿Qué cualidad del conocimiento científico parece contradictoria pero es su mayor fortaleza?',
    options: [
      'Que nunca puede ser cuestionado',
      'Que se considera verdadero pero está abierto a revisión y corrección permanente',
      'Que depende únicamente de la fe',
      'Que solo sirve para quien lo descubre',
    ],
    correctIndex: 1,
    explanation:
      'El conocimiento científico es producto de métodos rigurosos y se considera verdadero, pero permanece abierto a revisión y corrección continua por la comunidad científica.',
  },
  {
    id: 'w6',
    lab: 'tecnologia',
    question: '¿Cómo se clasifica una metodología administrativa o un software de gestión organizacional?',
    options: ['Tecnología fija', 'Tecnología dura', 'Tecnología blanda', 'Tecnología obsoleta'],
    correctIndex: 2,
    explanation:
      'Las tecnologías blandas son las intangibles (como sistemas de organización, software o métodos de gestión), mientras las duras son tangibles.',
  },
];

export const TRUE_FALSE_BANK: TrueFalseStatement[] = [
  {
    id: 'tf1',
    lab: 'ciencia',
    statement:
      'La ciencia y la tecnología se relacionan porque la ciencia desarrolla leyes que la tecnología aplica para crear avances observables.',
    isTrue: true,
    explanation:
      'Verdadero. La ciencia se enfoca en formular leyes y explicar fenómenos, mientras la tecnología aplica esas leyes en objetos y soluciones perceptibles con los sentidos.',
  },
  {
    id: 'tf2',
    lab: 'investigacion',
    statement: 'Investigación y método científico son exactamente sinónimos y significan lo mismo.',
    isTrue: false,
    explanation:
      'Falso. Aunque están relacionados, no son sinónimos: la investigación es el proceso o fase especializada mediante la cual se lleva a cabo el método científico.',
  },
  {
    id: 'tf3',
    lab: 'investigacion',
    statement:
      'La investigación de campo permite generalizar resultados más fácilmente a la vida diaria, aunque sacrifica parte del control del laboratorio.',
    isTrue: true,
    explanation:
      'Verdadero. El trabajo de campo ocurre en un entorno realista y facilita generalizar datos, mientras el laboratorio ofrece mayor control y precisión.',
  },
  {
    id: 'tf4',
    lab: 'tecnologia',
    statement: 'La tecnología es intrínsecamente mala porque siempre genera contaminación y desempleo.',
    isTrue: false,
    explanation:
      'Falso. La tecnología es amoral (ni buena ni mala por sí misma); los juicios éticos aplican al uso que las personas y organizaciones hacen de ella.',
  },
  {
    id: 'tf5',
    lab: 'tecnologia',
    statement:
      'El término FOMO (Fear Of Missing Out) describe la ansiedad por desconectarse de las redes sociales y perderse noticias o interacciones.',
    isTrue: true,
    explanation:
      'Verdadero. El Laboratorio 3 explica el FOMO como un factor de ansiedad vinculado a la economía de la atención y el miedo a quedar fuera de lo que ocurre en línea.',
  },
  {
    id: 'tf6',
    lab: 'ciencia',
    statement:
      'En el análisis de resultados del método científico se utilizan herramientas estadísticas como la moda y la frecuencia.',
    isTrue: true,
    explanation:
      'Verdadero. El análisis de resultados somete los datos recolectados a estudios matemáticos y estadísticos para determinar la variación de factores.',
  },
  {
    id: 'tf7',
    lab: 'investigacion',
    statement:
      'La investigación vulgar se caracteriza por tener un protocolo escrito obligatorio para toda la comunidad científica.',
    isTrue: false,
    explanation:
      'Falso. La investigación vulgar es cualquier diligencia hecha por una persona a su manera y suele importar solo a quien la realiza; el protocolo riguroso pertenece a la investigación científica.',
  },
  {
    id: 'tf8',
    lab: 'tecnologia',
    statement:
      'A diferencia de la técnica (que es más manual y empírica), la tecnología se apoya en aportes científicos y puede explicarse con textos o gráficos.',
    isTrue: true,
    explanation:
      'Verdadero. El Laboratorio 3 distingue la técnica empírica/manual de la tecnología basada en conocimiento científico sistematizado.',
  },
];

export const MATCH_PAIRS_DATA: MatchPair[] = [
  {
    id: 'm1',
    term: 'Ciencia',
    definition:
      'Conjunto de conocimientos sistemáticamente estructurados obtenidos mediante observación, razonamiento y experimentación de los que se deducen leyes.',
  },
  {
    id: 'm2',
    term: 'Hipótesis',
    definition:
      'Respuesta o explicación tentativa que formula quien investiga para intentar contestar la pregunta surgida de la observación.',
  },
  {
    id: 'm3',
    term: 'Investigación',
    definition:
      'Procedimiento reflexivo, sistemático, controlado y crítico que busca descubrir o interpretar hechos y solucionar problemas ("seguir las huellas").',
  },
  {
    id: 'm4',
    term: 'Experimentación',
    definition:
      'Diseño de pruebas planificadas para comprobar o refutar una hipótesis; es el paso que distingue a la ciencia.',
  },
  {
    id: 'm5',
    term: 'Tecnología',
    definition:
      'Conjunto de conocimientos técnicos ordenados científicamente (tekne + logos) para crear bienes, procesos y servicios que satisfacen necesidades.',
  },
  {
    id: 'm6',
    term: 'Conocimiento científico',
    definition:
      'Saber producto de la investigación y experimentación sistemática que se acepta como válido pero permanece abierto a revisión y corrección.',
  },
];

export const DILEMMA_CASES: DilemmaCase[] = [
  {
    id: 'd1',
    context: 'Entorno empresarial',
    title: 'Confidencialidad y huella digital laboral',
    scenario:
      'Un aprendiz en etapa productiva recibe acceso a documentos internos de clientes. Al finalizar un turno exitoso, toma una foto de su escritorio donde se alcanzan a ver datos del sistema interno y piensa subirla a sus redes sociales.',
    options: [
      {
        id: 'd1_a',
        label: 'Publicar la foto porque demuestra orgullo por su trabajo.',
        isRecommended: false,
        feedback:
          'Riesgoso. Según los datos del Laboratorio 3, el 91 % de reclutadores revisa redes sociales y un 7 % ha descartado candidatos por compartir información confidencial de su empresa.',
      },
      {
        id: 'd1_b',
        label: 'No publicar imágenes del sistema interno y aplicar la regla "pensar antes de postear".',
        isRecommended: true,
        feedback:
          'Decisión ética y segura. Protege la información organizacional, cuida tu reputación digital y aplica el uso responsable de la tecnología.',
      },
      {
        id: 'd1_c',
        label: 'Publicarla solo para mejores amigos esperando que nadie la comparta.',
        isRecommended: false,
        feedback:
          'Incorrecto. En entornos digitales los límites privados se diluyen fácilmente y cualquier captura puede filtrar información confidencial.',
      },
    ],
  },
  {
    id: 'd2',
    context: 'Vida cotidiana',
    title: 'Ansiedad digital y fuentes de información',
    scenario:
      'Notas que pasas más de 8 horas al día conectado, sientes angustia si no revisas notificaciones al instante (FOMO) y te comparas constantemente con logros ajenos en redes.',
    options: [
      {
        id: 'd2_a',
        label: 'Seguir más cuentas de entretenimiento para distraer la mente.',
        isRecommended: false,
        feedback:
          'Esto refuerza la economía de la atención y aumenta la saturación informativa sin resolver el malestar.',
      },
      {
        id: 'd2_b',
        label: 'Auditar fuentes, "curar" el feed eliminando contenido dañino y fijar horarios sin pantalla.',
        isRecommended: true,
        feedback:
          'Excelente decisión. Aplica directamente los 4 pasos del Laboratorio 3 para replantear el papel de la tecnología y proteger la salud mental.',
      },
      {
        id: 'd2_c',
        label: 'Eliminar todas las herramientas tecnológicas incluyendo las de estudio.',
        isRecommended: false,
        feedback:
          'Extremo innecesario (tecnofobia). El documento recomienda no satanizar la tecnología, sino usarla de forma consciente, ética y equilibrada.',
      },
    ],
  },
  {
    id: 'd3',
    context: 'Entorno empresarial',
    title: 'Elección metodológica en una empresa comercial',
    scenario:
      'Una tienda observa caída en las ventas de la tarde. El gerente dice: "Yo creo que es porque hace calor, cambiemos todo el horario ya". Como asistente de información, ¿qué propones?',
    options: [
      {
        id: 'd3_a',
        label: 'Aceptar la suposición del gerente porque su experiencia cotidiana basta.',
        isRecommended: false,
        feedback:
          'Esa sería una decisión basada solo en conocimiento cotidiano o investigación vulgar, sin datos objetivos ni comprobación.',
      },
      {
        id: 'd3_b',
        label: 'Planificar una recolección objetiva de datos en campo (registros de flujo, horarios y encuesta breve) para analizar causas reales.',
        isRecommended: true,
        feedback:
          'Correcto. Aplicas la objetividad, planificación y análisis cuantitativo propios de la investigación científica en ambiente de campo.',
      },
      {
        id: 'd3_c',
        label: 'Copiar la estrategia de otra empresa sin medir los datos propios.',
        isRecommended: false,
        feedback:
          'Falta originalidad y rigurosidad: cada organización requiere validar sus propios datos con instrumentos confiables.',
      },
    ],
  },
];

export const FINAL_QUIZ_10: QuizQuestion[] = [
  {
    id: 'q1',
    lab: 'ciencia',
    question: '1. ¿Qué significa la raíz latina "scientia", origen de la palabra ciencia?',
    options: ['Experimento', 'Conocimiento', 'Tecnología', 'Naturaleza'],
    correctIndex: 1,
    explanation: 'La palabra ciencia proviene del latín scientia, que significa conocimiento.',
  },
  {
    id: 'q2',
    lab: 'ciencia',
    question: '2. ¿Cuál es la secuencia correcta de las etapas del método científico trabajadas en el Laboratorio 1?',
    options: [
      'Conclusiones, hipótesis, observación, registro',
      'Observación, hipótesis, experimentación, registro y análisis de datos, análisis de resultados y conclusiones',
      'Experimentación, intuición, publicación y opinión',
      'Hipótesis, análisis estadístico, observación y fe',
    ],
    correctIndex: 1,
    explanation:
      'El proceso comienza con la observación y pregunta, sigue con hipótesis, experimentación, registro y análisis de datos, análisis de resultados y conclusiones.',
  },
  {
    id: 'q3',
    lab: 'ciencia',
    question: '3. ¿Qué científico del siglo XVII formuló la ley de gravitación universal en 1687 y contribuyó al cálculo?',
    options: ['Tolomeo', 'Isaac Newton', 'Tales de Mileto', 'John Dalton'],
    correctIndex: 1,
    explanation:
      'Isaac Newton aportó la teoría de la gravitación universal en 1687 y creó el cálculo (junto con Leibniz).',
  },
  {
    id: 'q4',
    lab: 'investigacion',
    question: '4. ¿Qué forma de conocimiento se acepta por fe y no puede someterse a pruebas de los sentidos o razonamiento lógico?',
    options: ['Conocimiento filosófico', 'Conocimiento científico', 'Conocimiento revelado o religioso', 'Conocimiento cotidiano'],
    correctIndex: 2,
    explanation:
      'El conocimiento revelado o religioso proviene de tradiciones y libros sagrados y se acepta por fe.',
  },
  {
    id: 'q5',
    lab: 'investigacion',
    question: '5. ¿Qué característica de la investigación científica exige eliminar preferencias personales y prejuicios al interpretar datos?',
    options: ['Originalidad', 'Objetividad', 'Tecnofilia', 'Subjetividad'],
    correctIndex: 1,
    explanation:
      'La objetividad obliga a basar las conclusiones en hechos observados y medidos, evitando sesgos o sentimientos personales.',
  },
  {
    id: 'q6',
    lab: 'investigacion',
    question: '6. ¿Cuál es la principal desventaja de realizar una investigación exclusivamente en ambiente de laboratorio?',
    options: [
      'No se pueden tomar medidas numéricas',
      'Es más difícil generalizar los datos de un ambiente artificial a la vida real',
      'No permite observar el fenómeno',
      'Carece de instrumentos de medición',
    ],
    correctIndex: 1,
    explanation:
      'Aunque el laboratorio da precisión y control, dificulta asegurar que los resultados se repitan igual fuera del ambiente artificial.',
  },
  {
    id: 'q7',
    lab: 'investigacion',
    question: '7. Según el diagrama del Laboratorio 2, ¿qué constituye el primer acercamiento a la realidad que habrá de investigarse?',
    options: ['Las ideas', 'Los prejuicios', 'Las máquinas', 'La publicidad'],
    correctIndex: 0,
    explanation:
      'El origen de las investigaciones nace en las ideas, que representan el primer acercamiento a la realidad por investigar.',
  },
  {
    id: 'q8',
    lab: 'tecnologia',
    question: '8. ¿Qué significan los vocablos griegos "tekne" y "logos" que forman la palabra tecnología?',
    options: [
      'Máquina y futuro',
      'Arte/técnica/oficio y conjunto de saberes/ciencia',
      'Naturaleza y experimento',
      'Trabajo y economía',
    ],
    correctIndex: 1,
    explanation:
      'Tekne significa arte, técnica u oficio y logos significa conjunto de saberes o ciencia.',
  },
  {
    id: 'q9',
    lab: 'tecnologia',
    question: '9. ¿En qué edad de la tecnología ocurrió un enlentecimiento en Occidente mientras los pueblos musulmán y chino avanzaban en física, química y matemáticas?',
    options: ['Edad Moderna', 'Edad de Piedra', 'Edad Media', 'Edad Contemporánea'],
    correctIndex: 2,
    explanation:
      'Durante la Edad Media en Occidente predominó el pensamiento místico sobre la razón, mientras otras culturas florecieron en ciencia y técnica.',
  },
  {
    id: 'q10',
    lab: 'tecnologia',
    question: '10. ¿Qué pregunta corresponde al impacto ambiental al evaluar una tecnología según el Laboratorio 3?',
    options: [
      '¿Qué estatus simbólico otorga a quien la usa?',
      '¿Qué recursos aumenta o reemplaza y qué residuos o efectos produce en animales y plantas?',
      '¿Qué teorías filosóficas anteriores refuta?',
      '¿Cuántos likes genera en redes sociales?',
    ],
    correctIndex: 1,
    explanation:
      'El impacto ambiental analiza el uso intensivo de recursos, los residuos o emanaciones y sus efectos en la biosfera.',
  },
];
