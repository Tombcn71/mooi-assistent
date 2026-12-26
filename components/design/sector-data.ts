export const sectorPages = {
  gestorias: {
    name: "Gestorías",
    title: "Más atención para tus clientes.",
    emphasis: "Tu web ya te echa una mano.",
    description:
      "De preguntas sobre tus servicios a una primera reunión. Klerk ayuda a los visitantes de tu web mientras tú te ocupas de su gestión.",
    question: "¿Qué documentos llevo a una primera reunión?",
    answer:
      "En esta web te pedimos una breve descripción de tu negocio y del programa de contabilidad que usas ahora. El asesor comentará contigo qué más hace falta. ¿Te ayudo a pedir una primera reunión?",
    examples: [
      [
        "Claridad sobre los documentos",
        "Muestra a los visitantes qué información deben preparar según tu forma de trabajar.",
      ],
      [
        "Una primera reunión a medida",
        "Recoge el nombre del negocio, los datos de contacto y lo que necesita para una primera conversación.",
      ],
      [
        "Tus servicios, bien explicados",
        "Responde preguntas sobre contabilidad, nóminas y la forma de trabajar de tu gestoría.",
      ],
    ],
    intake: [
      { from: "klerk", text: "Hola, soy Klerk, el asistente inteligente de esta gestoría. Te ayudo con preguntas sobre tu gestión y te reservo una primera reunión. ¿Qué puedo hacer por ti?" },
      { from: "visitor", text: "Hola, acabo de darme de alta como autónomo. ¿Me podéis llevar la contabilidad?" },
      { from: "klerk", text: "¡Enhorabuena por el comienzo! La gestoría te ayuda con gusto. Para pasarte con la persona adecuada, te hago unas preguntas rápidas. ¿A qué te dedicas?" },
      { from: "visitor", text: "Soy diseñador gráfico." },
      { from: "klerk", text: "Gracias. ¿Qué prefieres delegar: la contabilidad, la declaración del IVA o las dos cosas?" },
      { from: "visitor", text: "Contabilidad e IVA." },
      { from: "klerk", text: "Entonces te reservo una primera reunión con un asesor. ¿A qué nombre pongo la solicitud, y cuál es tu correo o teléfono?" },
      { from: "visitor", text: "Javier Martín, javier.martin@gmail.com" },
      { from: "klerk", text: "¡Gracias, Javier! He pasado tu solicitud. La gestoría se pondrá en contacto contigo pronto para acordar un momento para la primera reunión." },
    ],
    lead: {
      title: "Nueva solicitud de primera reunión",
      rows: [
        ["Nombre", "Javier Martín"],
        ["Negocio", "Autónomo · diseñador gráfico"],
        ["Necesita", "Contabilidad e IVA"],
        ["Contacto", "javier.martin@gmail.com"],
      ],
      status: "Pasada a la gestoría",
    },
    boundary:
      "Klerk explica a partir de tu información. El asesoramiento fiscal o financiero personal sigue en manos de tu equipo.",
  },
  consultorias: {
    name: "Consultorías",
    title: "Que tu experiencia haga el trabajo.",
    emphasis: "Klerk atiende las primeras preguntas.",
    description:
      "Para consultoría de organización, empresa y RR. HH. Ayuda a los visitantes de tu web a entender lo que haces y guíalos hacia una solicitud de primera reunión.",
    question: "¿Nos podéis ayudar a mejorar nuestros procesos de trabajo?",
    answer:
      "La consultora ofrece asesoramiento de procesos. En una primera reunión, un consultor analiza vuestra situación y vuestros objetivos. ¿Quieres dejar tu pregunta y tus datos de contacto?",
    examples: [
      [
        "Tu experiencia, fácil de entender",
        "Explica servicios y proyectos con la información que pone a disposición tu consultora.",
      ],
      [
        "Una conversación bien preparada",
        "Recoge el reto, el tipo de organización y los datos de contacto de un visitante interesado.",
      ],
      [
        "Del interés a la solicitud",
        "Ayuda a los visitantes a pedir una primera reunión o una propuesta, sin prometer una solución de entrada.",
      ],
    ],
    intake: [
      { from: "klerk", text: "Hola, soy Klerk, el asistente inteligente de esta consultora. Respondo a tus preguntas y organizo una primera conversación con un consultor. ¿En qué te puedo ayudar?" },
      { from: "visitor", text: "Hola, queremos mejorar nuestros procesos de trabajo. ¿Nos podéis ayudar?" },
      { from: "klerk", text: "Un consultor lo hablará contigo encantado. Para preparar bien la conversación, te hago unas preguntas. ¿Qué tipo de organización tenéis?" },
      { from: "visitor", text: "Una empresa de instalaciones técnicas con sesenta empleados." },
      { from: "klerk", text: "Entendido. ¿Dónde tenéis ahora más problemas?" },
      { from: "visitor", text: "La planificación y el traspaso entre departamentos fallan a menudo." },
      { from: "klerk", text: "Gracias. ¿A qué nombre pongo la solicitud, y cuál es tu correo o teléfono?" },
      { from: "visitor", text: "Laura Gómez, laura.gomez@outlook.com" },
      { from: "klerk", text: "¡Gracias, Laura! He pasado tu pregunta. Un consultor se pondrá en contacto contigo pronto para ayudaros a que vuestros procesos funcionen con más fluidez." },
    ],
    lead: {
      title: "Nueva solicitud de primera reunión",
      rows: [
        ["Nombre", "Laura Gómez"],
        ["Organización", "Empresa instaladora · 60 empleados"],
        ["Reto", "Planificación y traspaso entre departamentos"],
        ["Contacto", "laura.gomez@outlook.com"],
      ],
      status: "Pasada a un consultor",
    },
    boundary:
      "Klerk hace accesibles tus servicios. El análisis, el asesoramiento y la propuesta final siguen en manos de tus consultores.",
  },
  formacion: {
    name: "Centros de formación",
    title: "Ayuda a los visitantes a elegir su siguiente paso.",
    emphasis: "También fuera del horario de clases.",
    description:
      "Da claridad sobre tus cursos a futuros alumnos y a empresas. Klerk responde las primeras preguntas y ayuda a preparar una solicitud de información o de inscripción.",
    question: "¿Puedo compaginar este curso con mi trabajo?",
    answer:
      "Puedes elegir la modalidad a tiempo parcial con clases por la tarde. El asesor de formación puede comentar contigo qué modalidad te encaja. ¿Sobre qué curso quieres más información?",
    examples: [
      [
        "Cursos bien explicados",
        "Responde preguntas sobre modalidades, duración y requisitos de acceso a partir de la información de tus cursos.",
      ],
      [
        "De la orientación al contacto",
        "Recoge el curso deseado y los datos de contacto para una conversación con un asesor de formación.",
      ],
      [
        "También para formación a empresas",
        "Deja que las empresas indiquen su objetivo de aprendizaje y el tamaño del grupo para una solicitud a medida.",
      ],
    ],
    intake: [
      { from: "klerk", text: "Hola, soy Klerk, el asistente inteligente de este centro de formación. Te ayudo a elegir y gestiono tu inscripción. ¿Qué estás buscando?" },
      { from: "visitor", text: "Me gustaría saber más sobre el curso de gestión de proyectos. ¿Puedo compaginarlo con mi trabajo?" },
      { from: "klerk", text: "Buena pregunta. El asesor de formación comentará contigo qué modalidad te encaja. Para ayudarte bien, te hago unas preguntas. ¿Cuántas horas trabajas a la semana?" },
      { from: "visitor", text: "Trabajo a jornada completa, así que mejor por la tarde." },
      { from: "klerk", text: "Entendido. ¿Buscas un curso para ti o una formación para tu equipo?" },
      { from: "visitor", text: "Para mí." },
      { from: "klerk", text: "¿A qué nombre pongo la solicitud, y cuál es tu correo o teléfono?" },
      { from: "visitor", text: "Ahmed El Amrani, ahmed.elamrani@gmail.com" },
      { from: "klerk", text: "¡Gracias, Ahmed! He pasado tu solicitud. El asesor de formación se pondrá en contacto contigo pronto y te contará todo sobre las clases de tarde y tus opciones." },
    ],
    lead: {
      title: "Nueva solicitud de información",
      rows: [
        ["Nombre", "Ahmed El Amrani"],
        ["Curso", "Gestión de proyectos"],
        ["Preferencia", "Clases de tarde, compatibles con jornada completa"],
        ["Contacto", "ahmed.elamrani@gmail.com"],
      ],
      status: "Pasada al asesor de formación",
    },
    boundary:
      "Klerk ayuda en la orientación. Tu centro confirma el acceso, la disponibilidad actual y la inscripción definitiva.",
  },
  instaladores: {
    name: "Empresas instaladoras",
    title: "Más instalaciones solicitadas.",
    emphasis: "También cuando estás en el tejado.",
    description:
      "Los visitantes que quieren instalar aerotermia, aire acondicionado, placas solares o reformar el baño reciben respuesta al momento. Klerk recoge lo que tu equipo necesita para un buen presupuesto y reserva una visita técnica, también por la tarde y el fin de semana.",
    question: "Quiero un presupuesto para aerotermia.",
    answer:
      "Perfecto, te ayudamos con gusto. ¿Qué tipo de vivienda tienes y de qué año es? Así la empresa puede prepararte un buen presupuesto.",
    examples: [
      ["Solicitudes de presupuesto bien preparadas", "Recoge el tipo de vivienda, el año de construcción, la calefacción actual y el código postal, para presupuestar sin tener que volver a llamar."],
      ["Reservar una visita técnica", "Deja que los visitantes elijan un momento para la visita a la vivienda, también por la tarde y el fin de semana."],
      ["Todas las instalaciones en un solo lugar", "Ya sea aerotermia, aire acondicionado, placas solares o un baño nuevo: Klerk recoge la solicitud."],
    ],
    intake: [
      { from: "klerk", text: "Hola, soy Klerk, el asistente inteligente de esta empresa instaladora. Respondo a tus preguntas y preparo tu presupuesto. ¿En qué te puedo ayudar?" },
      { from: "visitor", text: "Quiero un presupuesto para aerotermia." },
      { from: "klerk", text: "Perfecto, te ayudamos con gusto. Unas preguntas rápidas y la empresa te prepara un buen presupuesto. ¿Qué tipo de vivienda tienes y de qué año es?" },
      { from: "visitor", text: "Un adosado de 1995." },
      { from: "klerk", text: "Gracias. ¿Ya tienes suelo radiante o funcionas con radiadores?" },
      { from: "visitor", text: "Con radiadores." },
      { from: "klerk", text: "Anotado. ¿Cuál es tu código postal, y en qué correo o teléfono te puede contactar la empresa?" },
      { from: "visitor", text: "Carmen López, 28013, carmen.lopez@gmail.com" },
      { from: "klerk", text: "¡Gracias, Carmen! He pasado tu solicitud. La empresa se pondrá en contacto contigo pronto para acordar una visita a la vivienda." },
    ],
    lead: {
      title: "Nueva solicitud de presupuesto",
      rows: [
        ["Nombre", "Carmen López"],
        ["Quiere", "Aerotermia"],
        ["Vivienda", "Adosado, construido en 1995"],
        ["Calefacción", "Radiadores"],
        ["Código postal", "28013"],
        ["Contacto", "carmen.lopez@gmail.com"],
      ],
      status: "Pasada a la empresa",
    },
    boundary:
      "Klerk recoge la solicitud con cuidado. Tú haces el presupuesto y confirmas la visita.",
  },
} as const;

export type SectorKey = keyof typeof sectorPages;
export function sectorHead(key: SectorKey) {
  const data = sectorPages[key];
  return {
    meta: [
      { title: `Klerk para ${data.name.toLowerCase()} — Klerk IA` },
      { name: "description", content: data.description },
      { property: "og:title", content: `Klerk para ${data.name.toLowerCase()}` },
      { property: "og:description", content: data.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

export type IntakeTurn = { from: "visitor" | "klerk"; text: string };
