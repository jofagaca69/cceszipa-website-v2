// Textos de las páginas internas del sitio.
// Voz del manual (p. 5): tuteo, el dato primero, frases cortas.
// Fuentes: manual de marca, sitio anterior del colegio (/cursos y /conocenos) y datos que dio el colegio.
// Lo que falta confirmar está marcado con TODO.

export type Miga = { name: string; href: string };

/* ---------------- Navegación ---------------- */
export const navPrincipal = [
  { href: '/conocenos/', label: 'Nosotros' },
  {
    href: '/cursos/',
    label: 'Cursos',
    children: [
      { href: '/cursos/', label: 'Todos los cursos' },
      { href: '/cursos/preescolar/', label: 'Preescolar' },
      { href: '/cursos/primaria/', label: 'Primaria' },
    ],
  },
  { href: '/servicios/', label: 'Servicios' },
  { href: '/galeria/', label: 'Galería' },
  { href: '/blog/', label: 'Blog' },
  { href: '/inscripciones/', label: 'Inscripciones' },
];

export const navFamilias = [
  { href: '/calendario/', label: 'Calendario' },
  { href: '/documentos/', label: 'Documentos' },
  { href: '/politica-de-datos/', label: 'Política de datos' },
];

/* ---------------- Nosotros ---------------- */
export const nosotros = {
  seo: {
    title: 'Nosotros: historia, misión y valores | Exploradores del Saber',
    description:
      'Colegio campestre privado en Zipaquirá con aprobación oficial desde 2009. Conoce nuestra historia, misión, visión y los valores del sello.',
  },
  title: 'Quiénes somos',
  intro:
    'Somos un colegio campestre privado a cinco minutos de Zipaquirá, por la vía a Nemocón. Funcionamos con aprobación oficial desde el 16 de diciembre de 2009.',
  historiaTitle: 'Nuestra historia',
  // Contenido tomado del índice del manual (edición 2020, Ley 1620 y Decreto 1965 de 2013).
  manual: {
    title: 'Manual de convivencia',
    text: 'Aquí están los acuerdos que guían la vida en el colegio: la convivencia y la prevención de la violencia escolar (Ley 1620 de 2013), el sistema de evaluación y promoción, el proceso de admisión y matrícula, y la misión y la visión.',
    nota: 'Edición 2020. Te recomendamos leerlo antes de la matrícula.',
    cta: 'Descargar el manual',
    otros: 'Ver todos los documentos',
  },
  historia: [
    'El Colegio Campestre Exploradores del Saber nació en Zipaquirá para formar niños curiosos, autónomos y comprometidos con su entorno. Desde el comienzo creemos que la educación debe despertar la creatividad y dar a cada estudiante las herramientas para construir su propio camino.',
    'El campus es parte del proyecto. La huerta, los senderos y las zonas verdes acompañan las clases, y en ese ambiente los estudiantes aprenden también a respetar, a ser responsables y a trabajar en equipo.',
    'Cada niño aprende de una manera distinta. Por eso trabajamos con grupos que permiten a los docentes acompañar de cerca a cada estudiante y hablar seguido con su familia.',
    'Más de 300 familias han confiado en nosotros. Seguimos con la idea del primer día: formar exploradores del conocimiento, listos para aprender y crecer.',
  ],
  selloTitle: 'El sello',
  selloText:
    'Es la firma del colegio desde su fundación. Arriba dice Colegio Campestre y abajo Exploradores del Saber Zipaquirá. En el libro abierto del centro está escrito el lema: respeto, paciencia y sabiduría.',
};

/* ---------------- Cursos ---------------- */
export const cursosPagina = {
  seo: {
    title: 'Cursos: preescolar y primaria en Zipaquirá | Exploradores',
    description:
      'Ocho cursos, de prejardín a quinto, para niños de 3 a 11 años. Grupos pequeños y jornada completa en un colegio campestre de Zipaquirá.',
  },
  title: 'Cursos de prejardín a quinto',
  intro: 'Recibimos niños de 3 a 11 años en ocho cursos. Los cupos son limitados en cada uno.',
};

export type Grado = { name: string; age: string; text: string; enfoque: string[] };

export const preescolar = {
  slug: 'preescolar',
  seo: {
    title: 'Preescolar y jardín infantil en Zipaquirá | Exploradores',
    description:
      'Preescolar y jardín infantil campestre en Zipaquirá para niños de 3 a 6 años: prejardín, jardín y transición, con juego, huerta y grupos pequeños.',
  },
  name: 'Preescolar',
  title: 'Preescolar: prejardín, jardín y transición',
  ages: '3 a 6 años',
  intro:
    'Si buscas jardín infantil en Zipaquirá, nuestro preescolar recibe niños desde los 3 años. En los primeros años construimos las bases del aprendizaje: el juego, la exploración y el contacto con la naturaleza guían cada jornada en el campus.',
  grados: [
    {
      name: 'Prejardín',
      age: '3 a 4 años',
      text: 'Empiezan el camino escolar con juego libre, exploración sensorial y pequeños pasos hacia la autonomía.',
      enfoque: ['Juego como herramienta de aprendizaje', 'Estimulación sensorial y motriz', 'Rutinas de convivencia y autocuidado'],
    },
    {
      name: 'Jardín',
      age: '4 a 5 años',
      text: 'Fortalecen el lenguaje, la creatividad y la relación con los demás. Desde jardín participan en la huerta escolar.',
      enfoque: ['Lenguaje oral y artístico', 'Actividades cooperativas y lúdicas', 'Contacto guiado con la naturaleza'],
    },
    {
      name: 'Transición',
      age: '5 a 6 años',
      text: 'Se preparan para primaria con la lectura inicial, el pensamiento lógico-matemático y los valores de convivencia.',
      enfoque: ['Aprestamiento lector y escritor', 'Pensamiento lógico', 'Formación en valores y ciudadanía'],
    },
  ] as Grado[],
};

export const primaria = {
  slug: 'primaria',
  seo: {
    title: 'Primaria en Zipaquirá: de primero a quinto | Exploradores',
    description:
      'Básica primaria campestre en Zipaquirá para niños de 6 a 11 años. Lectura, ciencias, inglés desde tercero y preparación para las pruebas Saber.',
  },
  name: 'Primaria',
  title: 'Primaria: de primero a quinto',
  ages: '6 a 11 años',
  intro:
    'De primero a quinto trabajamos el pensamiento crítico, la curiosidad científica y la expresión. Cada grado profundiza lo que se aprendió en el anterior.',
  grados: [
    {
      name: 'Primero',
      age: '6 a 7 años',
      text: 'Consolidan la lectura, la escritura y las operaciones básicas, y aprenden a trabajar en equipo.',
      enfoque: ['Lectoescritura y comprensión lectora', 'Matemáticas con material concreto', 'Proyectos de ciencias naturales'],
    },
    {
      name: 'Segundo',
      age: '7 a 8 años',
      text: 'Amplían el vocabulario, escriben sus primeros textos y practican el cálculo con situaciones del entorno.',
      enfoque: ['Producción de textos y ortografía', 'Operaciones aritméticas aplicadas', 'Exploración del entorno social'],
    },
    {
      name: 'Tercero',
      age: '8 a 9 años',
      text: 'Empiezan a investigar, trabajan inglés básico comunicativo y desarrollan el razonamiento espacial y geométrico.',
      enfoque: ['Inglés básico comunicativo', 'Geometría y medición', 'Proyectos cortos de investigación'],
    },
    {
      name: 'Cuarto',
      age: '9 a 10 años',
      text: 'Profundizan en ciencias e historia de Colombia y aprenden a argumentar sus ideas.',
      enfoque: ['Historia y geografía de Colombia', 'Ciencias naturales experimentales', 'Lectura crítica y debate'],
    },
    {
      name: 'Quinto',
      age: '10 a 11 años',
      text: 'Cierran la primaria con proyectos que unen varias materias y se preparan para el bachillerato.',
      enfoque: ['Proyectos integradores', 'Competencias ciudadanas y liderazgo', 'Preparación para las pruebas Saber'],
    },
  ] as Grado[],
};

/* ---------------- Servicios ---------------- */
export const servicios = {
  seo: {
    title: 'Servicios: actividades, ruta escolar y almuerzo | Exploradores',
    description:
      'Natación, defensa personal, gimnasia, fútbol y artes. Ruta escolar en Zipaquirá y municipios cercanos y servicio de almuerzo.',
  },
  title: 'Servicios para las familias',
  intro: 'Actividades después de clase, ruta escolar y almuerzo en el colegio. Te contamos los detalles de cada uno durante la visita.',
  actividadesTitle: 'Actividades lúdicas y deportivas',
  actividadesIntro: 'Además de las clases, cada estudiante puede descubrir lo que le gusta con estas actividades.',
  // TODO: confirmar con el colegio en qué cursos se ofrece cada actividad, dónde se hace natación y si alguna tiene costo extra.
  actividades: [
    { name: 'Natación', detail: 'Clases de natación para ganar confianza en el agua.', icon: 'ola' },
    { name: 'Defensa personal', detail: 'Coordinación, disciplina y cuidado de sí mismos.', icon: 'escudo' },
    { name: 'Gimnasia', detail: 'Equilibrio, flexibilidad y fuerza a la medida de cada edad.', icon: 'estrella' },
    { name: 'Fútbol', detail: 'En la cancha del campus, con juegos en equipo y atletismo.', icon: 'balon' },
    { name: 'Artes', detail: 'Pintura, manualidades, música, danza y teatro desde transición.', icon: 'pincel' },
    { name: 'Huerta escolar', detail: 'Desde jardín aprenden el ciclo de la vida y la alimentación saludable.', icon: 'brote' },
  ],
  rutaTitle: 'Ruta escolar',
  rutaText:
    'La ruta recoge a los estudiantes en distintos sectores de Zipaquirá y en municipios cercanos. Tiene un costo adicional a la matrícula. Escríbenos con tu dirección y te confirmamos si pasa cerca y si hay cupo.',
  rutaSabi: 'Paso por ti',
  almuerzoTitle: 'Almuerzo',
  // TODO: confirmar si el almuerzo está incluido o se paga aparte, y cómo se publica el menú.
  almuerzoText:
    'Con la jornada completa, los estudiantes almuerzan en el colegio. Durante la visita te contamos cómo funciona el servicio y qué incluye.',
};

/* ---------------- Inscripciones ---------------- */
export const inscripcionesPagina = {
  seo: {
    title: 'Inscripciones 2027 | Colegio campestre en Zipaquirá',
    description:
      'Inscripciones abiertas para 2027 en prejardín, jardín, transición y primaria. Pasos, documentos, preguntas frecuentes y formulario para agendar tu visita.',
  },
  title: 'Inscripciones 2027',
  intro:
    'Abrimos matrículas para 2027 en prejardín, jardín, transición y primaria. Escríbenos al 310 211 9422 y agenda una visita al campus.',
};

/* ---------------- Galería y blog ---------------- */
export const galeriaPagina = {
  seo: {
    title: 'Galería de fotos | Colegio Exploradores del Saber Zipaquirá',
    description: 'Fotos del campus, los eventos y la vida en el Colegio Campestre Exploradores del Saber de Zipaquirá.',
  },
  title: 'Galería',
  intro: 'Fotos del campus y de los eventos del año, organizadas por álbum.',
};

export const blogPagina = {
  seo: {
    title: 'Blog y noticias | Colegio Exploradores del Saber Zipaquirá',
    description: 'Noticias, eventos y la vida diaria del Colegio Campestre Exploradores del Saber en Zipaquirá.',
  },
  title: 'Blog',
  intro: 'Noticias, eventos y lo que pasa en el colegio durante el año.',
  vacio: 'Aún no hay entradas publicadas. Mientras tanto, en Instagram compartimos lo que pasa cada semana.',
};

/* ---------------- Calendario y documentos ---------------- */
export const calendarioPagina = {
  seo: {
    title: 'Calendario escolar | Colegio Exploradores del Saber Zipaquirá',
    description: 'Fechas de eventos, reuniones y celebraciones del Colegio Campestre Exploradores del Saber en Zipaquirá.',
  },
  title: 'Calendario',
  intro: 'Eventos, reuniones y celebraciones del año escolar, con fecha, hora y cursos que participan.',
  vacio: 'Todavía no hay eventos publicados para las próximas semanas. Las circulares también llegan por WhatsApp.',
  pasados: 'Eventos pasados',
};

export const documentosPagina = {
  seo: {
    title: 'Documentos institucionales | Exploradores del Saber Zipaquirá',
    description: 'Manual de convivencia y documentos institucionales del Colegio Campestre Exploradores del Saber para descargar en PDF.',
  },
  title: 'Documentos',
  intro: 'Documentos del colegio para descargar en PDF.',
  vacio: 'Estamos subiendo los documentos. Si necesitas uno, escríbenos a rectoría y te lo enviamos.',
};

// Cada documento aparece en la página solo si su archivo existe en public/.
export const documentos = [
  {
    title: 'Manual de convivencia',
    description:
      'Convivencia y prevención de la violencia escolar, evaluación y promoción, admisión y matrícula. Edición 2020.',
    file: '/Manual_de_convivencia_CCESZIPA.pdf',
  },
  { title: 'Proyecto Educativo Institucional (PEI)', description: 'El proyecto pedagógico del colegio.', file: '/documentos/pei.pdf' },
  { title: 'Lista de útiles 2027', description: 'Útiles y materiales por curso.', file: '/documentos/lista-de-utiles-2027.pdf' },
  { title: 'Calendario académico 2027', description: 'Periodos, vacaciones y entregas de boletines.', file: '/documentos/calendario-academico-2027.pdf' },
];

/* ---------------- Política de datos ---------------- */
export const politicaPagina = {
  seo: {
    title: 'Política de tratamiento de datos | Exploradores del Saber',
    description: 'Cómo tratamos los datos personales que nos envías por el sitio web, según la Ley 1581 de 2012.',
  },
  title: 'Política de tratamiento de datos personales',
  vigencia: '1 de diciembre de 2026',
};
