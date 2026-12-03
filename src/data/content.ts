// Todos los textos de la landing en un solo lugar.
// Voz (manual de marca, p. 5): tuteo, el dato primero, frases cortas,
// un solo signo de exclamación por pieza y nombres completos de cursos y fechas.
// Los datos salen del manual de marca v1 (nov. 2026) y del sitio anterior del colegio.

export const school = {
  name: 'Colegio Campestre Exploradores del Saber',
  shortName: 'Exploradores del Saber',
  city: 'Zipaquirá',
  region: 'Cundinamarca',
  country: 'CO',
  url: 'https://colexploradoresdelsaber.com',
  address: 'Km 5 vía Zipaquirá - Nemocón, vereda La Granja',
  addressFull: 'Km 5 vía Zipaquirá - Nemocón, vereda La Granja, Zipaquirá, Cundinamarca',
  phones: [
    { display: '310 211 9422', e164: '+573102119422' },
    { display: '311 215 3953', e164: '+573112153953' },
  ],
  email: 'rectoria@colexploradoresdelsaber.com',
  instagram: { handle: '@cceszipa', url: 'https://www.instagram.com/cceszipa/' },
  facebook: {
    name: 'Colegio Campestre Exploradores del Saber Zipaquirá',
    url: 'https://www.facebook.com/ColegioCampestreExploradoresDelSaberZipaquira/',
  },
  mapsUrl: 'https://maps.app.goo.gl/3YkqKFrv2nAttDM67',
  // Coordenadas de la ficha de Google Maps del colegio.
  geo: { lat: 5.0354664, lng: -73.9648342 },
  resolution: 'Resolución 009688 del 16 de diciembre de 2009',
  // Código del establecimiento en el directorio oficial del MEN (DUE/SIMAT).
  dane: '425899090358',
};

const waText = encodeURIComponent(
  'Hola, quiero información sobre las inscripciones 2027 en el Colegio Campestre Exploradores del Saber.',
);
export const whatsappUrl = `https://wa.me/573102119422?text=${waText}`;

export const seo = {
  title: 'Colegio campestre en Zipaquirá | Exploradores del Saber',
  description:
    'Preescolar y primaria a cinco minutos de Zipaquirá. Grupos pequeños, huerta escolar y ruta escolar. Inscripciones 2027 abiertas. Agenda tu visita.',
};

export const hero = {
  kicker: 'Colegio campestre de preescolar y primaria en Zipaquirá',
  title: ['Vive la', 'aventura de', 'aprender'],
  lead:
    'Grupos pequeños, huerta escolar y senderos dentro del campus, a cinco minutos de Zipaquirá por la vía a Nemocón. Recibimos niños de 3 a 11 años, de prejardín a quinto.',
  primary: 'Agenda una visita',
  secondary: 'Escríbenos por WhatsApp',
  tag: { top: 'Inscripciones', year: '2027', bottom: 'abiertas' },
  photoAlt:
    'Zona verde del Colegio Campestre Exploradores del Saber con juegos infantiles y los cerros de Zipaquirá al fondo',
};

export const propuesta = {
  title: 'Un colegio en el campo, a cinco minutos de la ciudad',
  intro:
    'Somos un colegio campestre privado sobre la vía Zipaquirá - Nemocón. Los niños aprenden en grupos pequeños y muchas clases salen del salón a la huerta y a los senderos del campus.',
  points: [
    {
      title: 'Grupos pequeños',
      text: 'Cada profesor conoce a sus estudiantes por su nombre y sabe a qué ritmo aprende cada uno.',
    },
    {
      title: 'La clase también es afuera',
      text: 'Trabajamos con una metodología activa que usa el campus como aula: caminatas guiadas, observación de fauna y flora y experimentos al aire libre.',
    },
    {
      title: 'Jornada completa',
      text: 'Te contamos los horarios de cada curso durante la visita, porque cambian según el nivel.',
    },
  ],
  facts: [
    { label: 'Aprobación oficial', value: 'Desde 2009', note: 'Resolución 009688' },
    { label: 'Familias', value: 'Más de 300', note: 'han confiado en nosotros' },
    { label: 'Edades', value: '3 a 11 años', note: 'de prejardín a quinto' },
  ],
};

export const niveles = {
  title: 'Preescolar y primaria en Zipaquirá',
  intro: 'Ocho cursos, de prejardín a quinto. Los cupos son limitados en cada uno.',
  preescolar: {
    name: 'Preescolar',
    ages: '3 a 6 años',
    text: 'Aprenden jugando. En transición empiezan a leer y escribir, con calma y a su ritmo.',
    grades: [
      { name: 'Prejardín', age: '3 a 4 años' },
      { name: 'Jardín', age: '4 a 5 años' },
      { name: 'Transición', age: '5 a 6 años' },
    ],
    photoAlt: 'Rodadero y parque infantil junto al corredor de los salones del colegio',
  },
  primaria: {
    name: 'Primaria',
    ages: '6 a 11 años',
    text: 'En tercero trabajan inglés básico comunicativo, en cuarto estudian la historia y la geografía de Colombia y en quinto se preparan para las pruebas Saber.',
    grades: [
      { name: 'Primero', age: '6 a 7 años' },
      { name: 'Segundo', age: '7 a 8 años' },
      { name: 'Tercero', age: '8 a 9 años' },
      { name: 'Cuarto', age: '9 a 10 años' },
      { name: 'Quinto', age: '10 a 11 años' },
    ],
    photoAlt: 'Un curso de primaria con uniforme rojo y su profesora en el jardín del colegio',
  },
  actividadesTitle: 'Después de clase',
  actividades: [
    { name: 'Huerta escolar', detail: 'Desde jardín.', icon: 'brote' },
    { name: 'Exploración natural', detail: 'Caminatas guiadas, observación de fauna y flora y experimentos al aire libre.', icon: 'lupa' },
    { name: 'Deporte y recreación', detail: 'Fútbol, atletismo y juegos en equipo.', icon: 'balon' },
    { name: 'Arte y manualidades', detail: 'Para todos los cursos.', icon: 'pincel' },
    { name: 'Música y danza', detail: 'Incluye danzas típicas colombianas.', icon: 'nota' },
    { name: 'Teatro y expresión', detail: 'Desde transición.', icon: 'mascara' },
  ],
};

export const valores = {
  title: 'Respeto, paciencia y sabiduría',
  intro:
    'Estas tres palabras están escritas en el libro de nuestro sello desde la fundación del colegio. Las otras tres completan lo que queremos para cada estudiante.',
  sello: [
    { name: 'Respeto', text: 'Escuchamos, tratamos a todos con justicia y cuidamos la dignidad de cada persona, dentro y fuera del aula.' },
    { name: 'Paciencia', text: 'Cada niño aprende a su ritmo. Lo acompañamos con calma y constancia, confiando en lo que puede lograr.' },
    { name: 'Sabiduría', text: 'Enseñamos a pensar con criterio, a hacer preguntas y a aprender de lo vivido.' },
  ],
  otros: [
    { name: 'Responsabilidad', text: 'Cada estudiante responde por sus actos y por su proceso ante su familia y su comunidad.' },
    { name: 'Empatía', text: 'Ponerse en el lugar del otro y trabajar en equipo.' },
    { name: 'Amor por la naturaleza', text: 'El campus es parte de la clase y desde pequeños aprenden a cuidarlo.' },
  ],
  mision:
    'Formar personas íntegras, democráticas, solidarias y respetuosas de la dignidad humana, que promuevan el bien común. Personas creativas, activas y competitivas en el aprendizaje autónomo, en lo social y en lo personal.',
  vision:
    'Ser reconocidos en el país por nuestro nivel académico, fundamentado en la formación en valores, la convivencia y las competencias ciudadanas.',
};

export const campus = {
  title: 'Así se vive el campus',
  intro:
    'Zonas verdes, huerta, parque infantil y cancha, todo dentro del colegio. Las fotos de los niños son del Festival del dulce y la galleta de 2025.',
  sabi: 'Te espero en la huerta',
};

export const ruta = {
  title: 'Ruta escolar desde Zipaquirá y municipios cercanos',
  text: 'La ruta recoge a los estudiantes en distintos sectores de Zipaquirá y en municipios cercanos. Tiene un costo adicional a la matrícula. Escríbenos con tu dirección y te confirmamos si pasa cerca y si hay cupo.',
  addressTitle: 'Dónde estamos',
  addressNote: 'A cinco minutos de Zipaquirá, por la vía a Nemocón.',
  mapsCta: 'Ver en Google Maps',
  routeCta: 'Preguntar por la ruta',
};

export const admision = {
  title: 'Cómo inscribir a tu hijo para 2027',
  intro: 'Recibimos solicitudes durante todo el año, mientras haya cupo en el curso.',
  steps: [
    { title: 'Escríbenos', text: 'Por WhatsApp o con el formulario de esta página. Te contamos qué cupos hay.' },
    { title: 'Visita el campus', text: 'Recorres los salones y la huerta, y resolvemos tus preguntas en persona.' },
    { title: 'Entrega los documentos', text: 'Revisamos la documentación y te damos los valores y las formas de pago.' },
    { title: 'Matrícula', text: 'Aprobamos la solicitud y firmas la matrícula.' },
  ],
  docsTitle: 'Documentos que te pedimos',
  docs: [
    'Registro civil del estudiante',
    'Carnet de vacunación al día',
    'Boletines o informe académico del año anterior, a partir de jardín',
    'Informe psicomotriz, para preescolar',
    'Constancia del grado aprobado, para primaria',
  ],
  sabiSign: ['Inscripciones', '2027'],
};

export const faq = {
  title: 'Preguntas de las familias',
  items: [
    {
      q: '¿Qué edades reciben?',
      a: 'De 3 a 11 años. Preescolar va de prejardín (3 a 4 años) a transición (5 a 6 años) y primaria va de primero a quinto (6 a 11 años).',
    },
    {
      q: '¿Ya están abiertas las inscripciones para 2027?',
      a: 'Sí. Recibimos solicitudes durante todo el año mientras haya cupo en el curso. Escríbenos al 310 211 9422 para saber cuántos cupos quedan en el curso que te interesa.',
    },
    {
      q: '¿Dónde queda el colegio?',
      a: 'En el km 5 de la vía Zipaquirá - Nemocón, vereda La Granja. Son cinco minutos en carro desde Zipaquirá.',
    },
    {
      q: '¿Tienen ruta escolar?',
      a: 'Sí. La ruta cubre distintos sectores de Zipaquirá y municipios cercanos, y tiene un costo adicional a la matrícula. Te confirmamos el recorrido cuando nos des tu dirección.',
    },
    {
      q: '¿Cuál es el horario?',
      a: 'Manejamos jornada completa. El horario exacto depende del curso y te lo entregamos durante el proceso de admisión.',
    },
    {
      q: '¿Cuánto cuestan la matrícula y la pensión?',
      a: 'Te damos los valores y las formas de pago después de revisar los documentos del estudiante. La ruta escolar se cobra aparte de la matrícula.',
    },
    {
      q: '¿Qué documentos necesito para la matrícula?',
      a: 'Registro civil, carnet de vacunación al día, boletines del año anterior (a partir de jardín), informe psicomotriz para preescolar y constancia del grado aprobado para primaria.',
    },
    {
      q: '¿El colegio tiene aprobación oficial?',
      a: 'Sí. Funcionamos con aprobación oficial desde el 16 de diciembre de 2009, por la Resolución 009688.',
    },
  ],
};

export const contacto = {
  title: 'Agenda una visita al campus',
  intro:
    'Déjanos tus datos y te escribimos para cuadrar el día. Si prefieres, escríbenos directo por WhatsApp.',
  fields: {
    nombre: 'Tu nombre',
    telefono: 'Celular o WhatsApp',
    curso: 'Curso de interés',
    cursoPlaceholder: 'Elige un curso',
    mensaje: 'Algo que quieras contarnos (opcional)',
    consentimiento:
      'Autorizo al colegio a usar estos datos para contactarme sobre la inscripción, según la Ley 1581 de 2012.',
  },
  cursos: ['Prejardín', 'Jardín', 'Transición', 'Primero', 'Segundo', 'Tercero', 'Cuarto', 'Quinto'],
  submit: 'Enviar solicitud',
  sending: 'Enviando…',
  success: {
    title: 'Solicitud recibida',
    text: 'Te escribimos al número que dejaste para acordar la visita.',
  },
  // Sin clave de Web3Forms el formulario no llega a ningún servidor: la solicitud sale por WhatsApp
  // y hay que pedirle a la familia que la envíe allá. No decir "recibida" hasta que la envíe.
  successWhatsapp: {
    title: 'Falta un paso',
    text: 'Abrimos WhatsApp con tu solicitud escrita. Toca «Enviar» allá para que nos llegue.',
    cta: 'Abrir WhatsApp',
  },
  error:
    'No pudimos enviar el formulario. Revisa tu conexión e inténtalo de nuevo, o escríbenos por WhatsApp al 310 211 9422.',
  whatsapp: 'Prefiero WhatsApp',
};

export const footer = {
  tagline: 'Preescolar y primaria a cinco minutos de Zipaquirá.',
  legal: 'Aprobación oficial: Resolución 009688 del 16 de diciembre de 2009. Código DANE 425899090358.',
  privacy:
    'Tratamos los datos que nos envías solo para responder tu solicitud, según la Ley 1581 de 2012. Para consultarlos o eliminarlos, escribe a rectoría.',
};

// Video aéreo del campus (sección del inicio, src/components/CampusVideo.astro)
export const campusVideo = {
  title: 'El campus desde el aire',
  text: 'Así se ve el colegio desde un dron: los salones rodean las zonas verdes y el parque infantil, con los cerros de la sabana alrededor.',
  pie: 'Km 5 vía Zipaquirá - Nemocón, vereda La Granja',
  cta: 'Agenda una visita para recorrerlo',
  pausar: 'Pausar el video del campus',
  reproducir: 'Reproducir el video del campus',
};
