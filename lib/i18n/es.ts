import { euro, plans, trialDays } from "../pricing";

export const es = {
  meta: {
    title: "Klerk IA — un asistente de IA para tu web con el que tus clientes pueden hablar",
    description:
      "Pon un asistente de IA inteligente en tu web. Tus clientes escriben o simplemente hablan — y él reserva citas, prepara presupuestos y te pasa los contactos.",
  },
  nav: {
    links: [
      { href: "#workflow", label: "Funciones" },
      { href: "#dashboard", label: "Panel" },
      { href: "#faq", label: "Preguntas" },
    ],
    demo: "Prueba con tu web",
    login: "Acceder",
    cta: "Prueba gratis",
  },
  hero: {
    titleA: "Atiende a más clientes,",
    titleB: "sin más personal",
    body: "Tu asistente de IA inteligente responde preguntas, reserva citas y prepara presupuestos — día y noche, en más de 30 idiomas.",
    primary: "Prueba gratis 14 días",
    secondary: "Mira lo que hace",
    tryPlaceholder: "Pon tu URL y mira tu demo en segundos",
    tryButton: "Ver demo en vivo",
  },
  widget: {
    title: "El asistente de IA inteligente",
    subtitle: "Responde al instante, reserva citas, capta nuevos clientes",
    greeting: "¡Hola! Soy el asistente de Klerk IA. ¿En qué te puedo ayudar?",
    pill: "Pregúntale a Klerk",
    other: "Otra cosa…",
    placeholder: "Escribe o pulsa el micrófono…",
    listening: "Te escucho…",
    close: "Cerrar",
    open: "Abrir chat",
    send: "Enviar",
    mic: "Habla con el chat",
    fallback:
      "En tu web, Klerk responde a todo lo que aparece en ella. Escribe arriba la dirección de tu web y compruébalo tú mismo.",
    items: [
      {
        question: "¿Qué hace Klerk por mi negocio?",
        answer:
          "Klerk responde a las preguntas de tus visitantes, reserva citas y recoge solicitudes, también por la noche. ¿Para qué tipo de negocio buscas un asistente?",
        result: "Pregunta respondida",
        choices: ["Gestoría", "Consultoría", "Centro de formación", "Empresa instaladora"],
      },
      {
        question: "¿Cómo funciona?",
        answer:
          "Nos das la dirección de tu web, Klerk la lee y enseguida está en tu página. ¿Te enseño cómo queda?",
        result: "Explicación dada",
        choices: ["Míralo en tu web", "¿Cuánto cuesta?", "¿Qué idiomas habla?"],
      },
      {
        question: "¿Puedo probarlo primero?",
        answer: "Claro, gratis y sin cuenta. ¿Quieres escribir ya la dirección de tu web?",
        result: "Demo lista para probar",
        choices: ["Míralo en tu web", "¿Cómo funciona?", "¿Cuánto cuesta?"],
      },
      {
        question: "¿Cuánto cuesta?",
        answer: `${plans[0]!.name} ${euro(plans[0]!.monthly)}, ${plans[1]!.name} ${euro(plans[1]!.monthly)} al mes, IVA no incluido. ${trialDays} días gratis. ¿Quieres saber qué incluye?`,
        result: "Planes explicados",
        choices: [`¿Qué incluye ${plans[1]!.name}?`, "¿Puedo pagar al año?", "Míralo en tu web"],
      },
    ],
  },
  workflow: {
    eyebrow: "Lo que gestiona tu asistente",
    title: "Tu asistente no solo responde. Lo resuelve.",
    tasks: [
      "Poner citas en la agenda",
      "Reservar visitas, clases y sesiones",
      "Preparar y enviar presupuestos",
      "Responder “¿dónde está mi pedido?”",
      "Aceptar reservas",
      "Pasar contactos a tu CRM",
    ],
    cardLabel: "Flujo de trabajo",
    cardTitle: "Poner una cita en la agenda",
    when: "Cuándo",
    whenText: "alguien quiere una cita",
    steps: [
      { title: "Comprobar disponibilidad", text: "Horarios y márgenes de tu agenda." },
      { title: "Proponer un hueco", text: "Solo momentos realmente libres." },
      { title: "Reservarlo", text: "En tu agenda, más una invitación si el cliente dejó su correo." },
    ],
    footer:
      "¿Nadie disponible? Tu asistente anota los datos del cliente para que le contactes después. Se configura una vez y trabaja día y noche.",
  },
  voice: {
    eyebrow: "Voz",
    title: "Tus clientes pueden hablar con tu chat.",
    body: "Activa la voz y los visitantes hablan directamente en la ventana del chat — sin app y sin aparatos extra. Más fácil que escribir, e igual de listo.",
    points: [
      { title: "Menos barreras", text: "Hablar es más fácil que escribir — sobre todo en el móvil." },
      { title: "Respuesta inmediata", text: "Una conversación natural con tiempos de respuesta de menos de un segundo." },
      { title: "Funciona en todas partes", text: "Cualquier navegador moderno, en ordenador o móvil. Sin app ni instalación." },
    ],
  },
  dashboard: {
    eyebrow: "Dentro de la app",
    title: "Esto es lo que ves al entrar",
    description:
      "Sigue a tu asistente desde un solo panel: qué ha entrado, qué ha conseguido y dónde hace falta tu atención.",
    nav: ["Bandeja", "Panel", "Asistente", "Informes", "Centro de ayuda"],
    greeting: "Buenas tardes",
    ready: "Mia está lista para ti.",
    live: "EN DIRECTO",
    channelActive: "Canal web activo",
    periods: ["24 horas", "7 días", "30 días"],
    conversations: "Conversaciones",
    goals: "Objetivos logrados",
    goalsHint: "Citas, presupuestos y contactos gestionados",
    liveNow: "En directo",
    activeConversations: "conversaciones activas",
    vsPrevious: "frente al periodo anterior",
    channel: "Canal",
    channelStatus: "Estado del canal",
    manage: "Gestionar canal",
    website: "Web",
    handling: "Atendiendo conversaciones",
    active: "ACTIVO",
    conversationsLower: "conversaciones",
    recent: [
      { text: "¿Puedo pasar mi cita al viernes?", result: "Cita cambiada" },
      { text: "Quiero un presupuesto para 12 ventanas", result: "Presupuesto creado" },
      { text: "¿Dónde está mi pedido 20417?", result: "Estado del pedido consultado" },
    ],
  },
  how: {
    eyebrow: "Cómo funciona",
    title: "En marcha en tres pasos",
    steps: [
      { title: "Conecta tu contenido", description: "Pega la dirección de tu web o sube documentos. Tu asistente aprende en minutos." },
      { title: "Elige carácter y habilidades", description: "Elige una voz y un tono, y activa habilidades como presupuestos, citas o captación de contactos." },
      { title: "Añade una línea de código", description: "Pon el widget en tu web. Los visitantes pueden chatear o hablar al momento." },
    ],
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "¿Dudas? Tenemos respuestas.",
    items: [
      {
        q: "¿Cómo funciona la función de voz?",
        a: "Tu widget de chat tiene un botón de micrófono. Los visitantes lo pulsan, hablan con naturalidad y el asistente responde en voz alta mientras también muestra el texto. Funciona en cualquier navegador moderno — sin instalar nada.",
      },
      {
        q: "¿De verdad puede preparar presupuestos?",
        a: "Sí. Con tu propio asistente tú decides los productos, las reglas de precio y la plantilla del presupuesto. El asistente hace las preguntas adecuadas, calcula el precio y envía un presupuesto listo para aceptar por correo o a tu CRM.",
      },
      {
        q: "¿Qué idiomas admite?",
        a: "Más de 30 idiomas, entre ellos español, inglés, catalán, francés, alemán y portugués. El asistente detecta el idioma del visitante y responde en ese mismo idioma.",
      },
      {
        q: "¿Qué pasa si el asistente no sabe la respuesta?",
        a: "Lo dice con honestidad y puede pasar la conversación a una persona: pide los datos de contacto o avisa a tu equipo por correo o Slack.",
      },
      { q: "¿Hay prueba gratuita?", a: "Cada plan de pago empieza con 14 días de prueba gratis. Cancela cuando quieras." },
      {
        q: "¿Dónde se guardan mis datos?",
        a: "En servidores de la UE. Tu contenido solo se usa para responder preguntas de tus propios asistentes y nunca para entrenar modelos públicos.",
      },
    ],
  },
  cta: {
    title: "Deja que tu asistente de IA inteligente se encargue del trabajo rutinario",
    body: "Pon en marcha tu primer asistente en minutos. 14 días gratis. Cancela cuando quieras.",
    button: "Empieza la prueba gratis",
  },
  footer: {
    tagline: "Asistente de IA para tu web con el que tus clientes pueden hablar.",
    rights: "© 2026 Klerk IA. Todos los derechos reservados.",
    links: ["Privacidad", "Condiciones", "Contacto"],
  },
  demo: {
    meta: {
      title: "Prueba Klerk IA con tu web — demo al instante",
      description: "Pega la dirección de tu web y obtén al instante un asistente de IA que ya conoce tu negocio.",
    },
    badge: "Demo en vivo",
    title: "Mira cómo queda en tu web",
    subtitle: "Pega la dirección de tu web y en segundos tendrás un asistente que ya conoce tu negocio.",
    placeholder: "tuweb.es",
    button: "Crear mi demo",
    hint: "Solo leemos la información pública de tu web.",
    steps: ["Leyendo tu web…", "Aprendiendo tus servicios…", "Preparando tu asistente…"],
    errors: {
      invalid: "Esa dirección no parece válida. Prueba con algo como tuweb.es",
      fetch: "No he podido leer esa web. Revisa la dirección e inténtalo de nuevo.",
      rate: "Demasiadas demos seguidas. Espera un poco e inténtalo de nuevo.",
      server: "Algo ha ido mal al preparar la demo. Inténtalo otra vez.",
    },
    chat: {
      pill: "Pregúntale a {name}",
      other: "Otra cosa…",
      pillPrice: "Pregúntale a Klerk",
      titlePrefix: "Asistente inteligente",
      subtitle: "Demo · Pregúntame lo que quieras",
      ask: "Pregúntame lo que quieras…",
      placeholder: "Escribe o pulsa el micrófono…",
      listening: "Te escucho…",
      send: "Enviar",
      mic: "Habla con el chat",
      micTip: "Pulsa el micrófono y cuéntamelo sin más.",
      close: "Cerrar",
      open: "Abrir chat",
      error: "Ahora mismo no puedo responder. Inténtalo de nuevo en un momento.",
    },
  },
  sectors: {
    label: "Sectores",
    items: [{ slug: "gestorias", name: "Gestorías", description: "Para gestorías y asesorías administrativas" }],
  },
  gestoria: {
    meta: {
      title: "Klerk IA para gestorías — responde a tus clientes al instante, en su propio idioma",
      description:
        "Un asistente de IA para tu gestoría: explica tus servicios y tarifas, responde en cualquier idioma, reserva primeras reuniones y capta nuevos clientes, día y noche.",
    },
    badge: "Gestorías",
    titleA: "Tus clientes reciben respuesta al instante.",
    titleB: "También a las 22:00, en su propio idioma.",
    body: "Los emprendedores buscan gestoría por la tarde y en fin de semana. Si no contestas, preguntan a la siguiente. Con Klerk IA tu asistente explica tus servicios y tarifas, responde en español, inglés, rumano o cualquier otro idioma, y reserva una primera reunión.",
    primary: "Prueba gratis 14 días",
    secondary: "Habla con el asistente",
    bullets: ["14 días gratis", "En marcha en 30 minutos", "Cancela cuando quieras"],
    chat: {
      title: "El asistente de IA inteligente",
      subtitle: "de tu gestoría · Pregúntame lo que quieras",
      greeting: "¡Hola! Soy el asistente de la gestoría. ¿En qué te puedo ayudar?",
      quickReplies: ["¿Cuánto cuesta?", "Darme de alta como autónomo", "Declaración del IVA", "Pedir una primera reunión"],
      placeholder: "Escribe o pulsa el micrófono…",
      conversations: [
        {
          question: "¿Cuánto cuesta que me llevéis la contabilidad como autónomo?",
          answer: "Depende de tu forma jurídica. Para autónomos, las cuotas empiezan en 59 € al mes. ¿Qué tipo de negocio tienes?",
          result: "Tarifa indicada",
        },
        {
          question: "Quiero empezar como autónomo. ¿Me podéis ayudar?",
          answer: "Claro. Nos encargamos del alta y de tu contabilidad. ¿Qué día te viene bien para una primera reunión? Te la reservo.",
          result: "Primera reunión reservada",
        },
        {
          question: "Hello, can you help me with my tax return in Spain?",
          answer: "Yes, of course. We can file your tax return. Are you self-employed (autónomo) or do you have a company (S.L.)?",
          result: "Pregunta respondida en inglés",
        },
        {
          question: "¿También hacéis las nóminas?",
          answer: "Sí. ¿Cuántos empleados tienes? Así te digo el precio por nómina.",
          result: "Solicitud de presupuesto",
        },
      ],
    },
    recognize: {
      title: "¿Te suena?",
      items: [
        {
          title: "Solicitudes que se pierden fuera de horario",
          text: "Alguien que empieza busca gestoría a las 21:30 y tiene una duda. Nadie contesta. A la mañana siguiente ya está hablando con otra gestoría.",
        },
        {
          title: "Las mismas preguntas, cada día",
          text: "Cuánto cuesta, qué incluye, cuánto tiempo me comprometo, me hacéis el IVA. Tu equipo responde lo mismo decenas de veces por semana.",
        },
        {
          title: "Clientes que no hablan tu idioma",
          text: "Muchos emprendedores se sienten más cómodos en su propio idioma. Quien no recibe respuesta en su idioma, sigue buscando.",
        },
      ],
    },
    solution: {
      title: "Así lo resuelve Klerk IA",
      items: [
        {
          title: "Conoce tus servicios y tarifas",
          text: "El asistente lee tu web e indica el precio por servicio y por forma jurídica, como autónomo o S.L. Tú no tienes que rellenar nada.",
        },
        {
          title: "Habla el idioma de tu cliente",
          text: "Responde en español, inglés, rumano o cualquier otro idioma, según lo que escriba o diga el emprendedor.",
        },
        {
          title: "Primeras reuniones y solicitudes, día y noche",
          text: "Reserva una primera reunión o recoge una solicitud, y tú recibes al momento un correo con el nombre, el teléfono y lo que busca el emprendedor.",
        },
      ],
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Preguntas de las gestorías",
      items: [
        {
          q: "¿Conoce mis servicios y tarifas?",
          a: "Sí. Lee tu web, incluidas tus tarifas y servicios. Si falta algo o no es correcto, puedes completarlo en tu panel.",
        },
        {
          q: "¿Habla otros idiomas?",
          a: "Sí. Responde en el idioma en el que escribe el emprendedor, como inglés o rumano.",
        },
        {
          q: "¿Qué pasa con una solicitud?",
          a: "Recibes al momento un correo con los datos del emprendedor y lo que preguntó, y también lo ves en tu panel.",
        },
        {
          q: "¿Cómo lo pongo en mi web?",
          a: "Con una línea de código que pegas en tu web, o con un plugin para WordPress. No hacen falta conocimientos técnicos.",
        },
        {
          q: "¿Qué pasa con la protección de datos?",
          a: "Los datos se guardan en servidores de la UE y solo se usan para responder en nombre de tu gestoría, nunca para entrenar modelos públicos.",
        },
      ],
    },
    cta: {
      title: "Que tu asistente atienda a los clientes mientras tú asesoras",
      body: "En marcha en minutos. 14 días gratis. Cancela cuando quieras.",
      button: "Empieza la prueba gratis",
    },
  },
};

export type Dict = typeof es;
