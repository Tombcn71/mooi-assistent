import type { Dict, Locale } from "./index";
import { getDictionary } from "./index";

// Landing pages for the other sectors reuse the gestoría page layout; only the words change.
type Page = Dict["gestoria"];
type Spec = {
  title: string;
  desc: string;
  badge: string;
  a: string;
  b: string;
  body: string;
  chatTitle: string;
  chatSub: string;
  greet: string;
  chips: string[];
  convs: [string, string, string][];
  recTitle: string;
  rec: [string, string][];
  solTitle: string;
  sol: [string, string][];
  faqTitle: string;
  faq: [string, string][];
  ctaTitle: string;
};

function build(base: Page, s: Spec): Page {
  return {
    ...base,
    meta: { title: s.title, description: s.desc },
    badge: s.badge,
    titleA: s.a,
    titleB: s.b,
    body: s.body,
    chat: {
      ...base.chat,
      title: s.chatTitle,
      subtitle: s.chatSub,
      greeting: s.greet,
      quickReplies: s.chips,
      conversations: s.convs.map(([question, answer, result]) => ({ question, answer, result })),
    },
    recognize: { title: s.recTitle, items: s.rec.map(([title, text]) => ({ title, text })) },
    solution: { title: s.solTitle, items: s.sol.map(([title, text]) => ({ title, text })) },
    faq: { ...base.faq, title: s.faqTitle, items: s.faq.map(([q, a]) => ({ q, a })) },
    cta: { ...base.cta, title: s.ctaTitle },
  };
}

export type SectorSlug = "gestorias" | "inmobiliarias" | "formacion" | "instaladores";
export const sectorSlugs: SectorSlug[] = ["gestorias", "inmobiliarias", "formacion", "instaladores"];

const es: Record<Exclude<SectorSlug, "gestorias">, Spec> = {
  inmobiliarias: {
    title: "Mooi Assistent para inmobiliarias — responde a cada interesado al instante",
    desc: "Un asistente de IA para tu inmobiliaria: conoce tus inmuebles, responde dudas, agenda visitas y capta propietarios, también de noche.",
    badge: "Inmobiliarias",
    a: "Cada interesado recibe respuesta al instante.",
    b: "Antes que tu competencia.",
    body: "Quien busca casa escribe a varias inmobiliarias y se queda con la que contesta primero. Con Mooi Assistent respondes sobre tus inmuebles, agendas visitas y captas propietarios, a cualquier hora.",
    chatTitle: "El asistente de IA inteligente",
    chatSub: "de tu inmobiliaria · Pregúntame lo que quieras",
    greet: "¡Hola! Soy el asistente de la inmobiliaria. ¿Buscas comprar, vender o alquilar?",
    chips: ["Quiero comprar", "¿Cuánto vale mi casa?", "Pedir una visita", "Quiero vender"],
    convs: [
      ["¿Tenéis pisos de tres habitaciones por menos de 250.000 euros?", "Sí, tenemos varios. ¿En qué zona los buscas?", "Contacto con presupuesto y zona"],
      ["Quiero saber cuánto vale mi casa.", "Te ayudo. ¿Dónde está y cuántos metros tiene, más o menos?", "Valoración solicitada"],
      ["¿Puedo visitar el piso de la calle Mayor este sábado?", "Claro. Tengo hueco a las 11:00 o a las 12:30. ¿Cuál prefieres?", "Visita reservada"],
    ],
    recTitle: "¿Te suena?",
    rec: [
      ["Interesados que escriben fuera de horario", "Alguien ve un piso a las 22:00 y pregunta. Nadie contesta. A la mañana siguiente ya ha visitado otro con otra agencia."],
      ["Las mismas preguntas una y otra vez", "Precio, gastos, orientación, si admite mascotas. Tu equipo contesta lo mismo decenas de veces en vez de enseñar casas."],
      ["Visitas difíciles de coordinar", "Mensajes de ida y vuelta para fijar una hora. Muchos interesados se cansan y se van."],
    ],
    solTitle: "Así lo resuelve Mooi Assistent",
    sol: [
      ["Conoce tus inmuebles", "Lee tu web y responde con los datos reales de cada inmueble: precio, metros, zona y características."],
      ["Visitas agendadas sin vaivén", "Propone huecos libres y deja la visita reservada, con el contacto del interesado."],
      ["Capta también a propietarios", "Quien quiere vender o valorar su casa deja sus datos y recibes un aviso al momento."],
    ],
    faqTitle: "Preguntas de las inmobiliarias",
    faq: [
      ["¿Conoce mis inmuebles?", "Sí. Lee los inmuebles que tienes en tu web y responde con sus datos. Si no sabe algo, lo dice y recoge el contacto."],
      ["¿Puede agendar visitas?", "Sí. Propone horarios y te deja la solicitud en el panel, con nombre, teléfono y el inmueble."],
      ["¿Cómo lo añado a mi web?", "Con una línea de código o un plugin. En marcha en 30 minutos."],
    ],
    ctaTitle: "Que tu asistente atienda a los interesados mientras tú enseñas casas",
  },
  formacion: {
    title: "Mooi Assistent para escuelas de negocios y formación profesional — responde a empresas y profesionales al instante",
    desc: "Un asistente de IA para tu escuela de negocios o centro de formación profesional: responde sobre programas, fechas, precios y formación in company, y recoge solicitudes.",
    badge: "Formación profesional",
    a: "Cada empresa y cada profesional recibe respuesta al instante.",
    b: "Y pide su plaza sin esperar.",
    body: "Quien busca formación compara programas y se queda con quien responde primero. Con Mooi Assistent respondes sobre programas, fechas, precios y formación in company, y recoges solicitudes de información e inscripciones, a cualquier hora.",
    chatTitle: "El asistente de IA inteligente",
    chatSub: "de tu escuela · Pregúntame lo que quieras",
    greet: "¡Hola! Soy el asistente de la escuela. ¿Buscas un programa para ti o formación para tu equipo?",
    chips: ["Programas y fechas", "Formación para mi equipo", "Precios", "Hablar con un asesor"],
    convs: [
      ["Queremos formación en liderazgo para 12 directivos.", "Podemos hacerla in company o en nuestra sede. ¿Cuándo os gustaría empezar?", "Solicitud de propuesta"],
      ["¿Cuánto cuesta el programa de dirección de proyectos?", "El precio es por participante y depende de la edición. ¿Para cuántas personas sería?", "Consulta resuelta"],
      ["Quiero asistir a la sesión informativa.", "Perfecto. Es el jueves a las 18:30, presencial u online. ¿Cuál prefieres?", "Inscripción a la sesión"],
    ],
    recTitle: "¿Te suena?",
    rec: [
      ["Empresas que piden información y no reciben respuesta", "Un responsable de RR. HH. pide información sobre formación para su equipo por la tarde. Nadie contesta y pide propuesta a otra escuela."],
      ["Admisiones respondiendo siempre lo mismo", "Fechas, duración, precio, certificación y requisitos: las mismas preguntas todos los días."],
      ["Consultas fuera de horario", "Los profesionales se informan por la noche y el fin de semana, cuando nadie contesta."],
    ],
    solTitle: "Así lo resuelve Mooi Assistent",
    sol: [
      ["Responde con la información de tus programas", "Aprende de tu web y tus folletos: contenidos, fechas, duración, precio y certificación."],
      ["Solicitudes de propuesta sin llamar", "Las empresas piden formación in company con número de participantes y fechas, y tú lo ves en un panel."],
      ["Con voz y en varios idiomas", "Habla o escribe, en el idioma que prefiera."],
    ],
    faqTitle: "Preguntas de las escuelas y centros de formación",
    faq: [
      ["¿Puede responder sobre programas, fechas y precios?", "Sí, con la información de tu web y los documentos que añadas."],
      ["¿Puede recoger solicitudes de formación para empresas?", "Sí: empresa, número de participantes, tema y fechas deseadas. Te llega la solicitud completa."],
      ["¿Cómo lo añado a la web de la escuela?", "Con una línea de código o un plugin. En marcha en 30 minutos."],
    ],
    ctaTitle: "Que tu asistente atienda a empresas y profesionales mientras tú formas",
  },
  instaladores: {
    title: "Mooi Assistent para instaladores — presupuestos y avisos al instante",
    desc: "Un asistente de IA para tu empresa de instalaciones: da precios orientativos, recoge averías con urgencia y agenda visitas.",
    badge: "Instaladores",
    a: "Cada cliente recibe un precio al instante.",
    b: "Y las averías llegan con todos los datos.",
    body: "Quien tiene una avería o quiere una instalación llama a varios y se queda con quien responde. Con Mooi Assistent das un precio orientativo, recoges marca, modelo y urgencia, y agendas la visita.",
    chatTitle: "El asistente de IA inteligente",
    chatSub: "de tu empresa · Pregúntame lo que quieras",
    greet: "¡Hola! Soy el asistente de la empresa. ¿Tienes una avería o quieres un presupuesto?",
    chips: ["Tengo una avería", "Precio de aire acondicionado", "Placas solares", "Mantenimiento"],
    convs: [
      ["Mi caldera no funciona y no tengo agua caliente.", "Qué fastidio. ¿Qué marca es y sale algún código de error?", "Aviso urgente creado"],
      ["¿Cuánto cuesta un aire acondicionado para el salón?", "Depende de los metros. ¿Cuántos m² tiene el salón, más o menos?", "Presupuesto orientativo"],
      ["Quiero contratar el mantenimiento anual de la caldera.", "Perfecto. ¿Qué día te va mejor para la revisión?", "Cita reservada"],
    ],
    recTitle: "¿Te suena?",
    rec: [
      ["Llamadas que no puedes coger", "Estás en una obra, subido a un tejado. El cliente llama, no contestas y llama al siguiente."],
      ["Visitas para presupuestos que no salen", "Vas, mides, preparas un presupuesto y el cliente ya ha elegido a otro. Horas perdidas."],
      ["Averías sin datos", "El cliente solo dice que no funciona. Vas sin saber marca, modelo ni error."],
    ],
    solTitle: "Así lo resuelve Mooi Assistent",
    sol: [
      ["Precio orientativo al instante", "Con tus tarifas, da un precio por instalación o servicio. Solo te llegan clientes que ya conocen el precio."],
      ["Averías con todos los datos", "Recoge marca, modelo, código de error, dirección y urgencia antes de que salgas."],
      ["Visitas agendadas", "El cliente elige un hueco y recibes la solicitud en tu panel."],
    ],
    faqTitle: "Preguntas de los instaladores",
    faq: [
      ["¿Puede dar precios?", "Sí, con las tarifas de tu web o las que añadas. El total lo calcula el sistema, no un cálculo a ojo."],
      ["¿Y si es una urgencia?", "Marca la solicitud como urgente y te avisa por correo al instante."],
      ["¿Cómo lo añado a mi web?", "Con una línea de código o un plugin. En marcha en 30 minutos."],
    ],
    ctaTitle: "Que tu asistente atienda a los clientes mientras tú instalas",
  },
};

const nl: typeof es = {
  inmobiliarias: {
    title: "Mooi Assistent voor makelaars — beantwoord elke gegadigde direct",
    desc: "Een AI-assistent voor je makelaarskantoor: kent je woningen, beantwoordt vragen, plant bezichtigingen en vangt verkopers op, ook 's avonds.",
    badge: "Makelaars",
    a: "Elke gegadigde krijgt direct antwoord.",
    b: "Eerder dan je concurrent.",
    body: "Wie een huis zoekt, mailt meerdere makelaars en blijft bij degene die het eerst antwoordt. Met Mooi Assistent beantwoord je vragen over je woningen, plan je bezichtigingen en vang je verkopers op, op elk uur.",
    chatTitle: "De slimme AI-assistent",
    chatSub: "van je makelaarskantoor · Vraag me wat je wilt",
    greet: "Hoi! Ik ben de assistent van het kantoor. Zoek je een woning, wil je verkopen of laten taxeren?",
    chips: ["Ik zoek een woning", "Wat is mijn huis waard?", "Bezichtiging plannen", "Ik wil verkopen"],
    convs: [
      ["Hebben jullie een drie-kamerwoning onder € 400.000?", "Ja, we hebben er een paar. In welke plaats zoek je?", "Contact met budget en plaats"],
      ["Wat is mijn huis waard?", "Daar help ik je mee. Waar staat het en hoe groot is het ongeveer?", "Waardebepaling aangevraagd"],
      ["Kan ik zaterdag de woning aan de Oranjelaan bekijken?", "Zeker. Ik heb ruimte om 11:00 of 12:30. Wat past je?", "Bezichtiging gepland"],
    ],
    recTitle: "Herkenbaar?",
    rec: [
      ["Gegadigden die 's avonds schrijven", "Iemand ziet om 22:00 een woning en stelt een vraag. Niemand antwoordt. De volgende ochtend heeft hij al bij een ander gekeken."],
      ["Steeds dezelfde vragen", "Prijs, kosten, ligging, huisdieren. Je team beantwoordt tientallen keren hetzelfde in plaats van huizen te laten zien."],
      ["Bezichtigingen die moeilijk te plannen zijn", "Heen-en-weer berichten om een tijdstip te prikken. Veel mensen haken af."],
    ],
    solTitle: "Zo lost Mooi Assistent het op",
    sol: [
      ["Kent je woningen", "Leest je site en antwoordt met de echte gegevens van elke woning: prijs, oppervlakte, plaats en kenmerken."],
      ["Bezichtigingen zonder gedoe", "Stelt vrije tijden voor en zet de bezichtiging klaar, met de gegevens van de gegadigde."],
      ["Vangt ook verkopers op", "Wie wil verkopen of laten taxeren laat zijn gegevens achter en jij krijgt direct een melding."],
    ],
    faqTitle: "Vragen van makelaars",
    faq: [
      ["Kent hij mijn woningen?", "Ja. Hij leest de woningen op je site en antwoordt met hun gegevens. Weet hij iets niet, dan zegt hij dat en vraagt contactgegevens."],
      ["Kan hij bezichtigingen plannen?", "Ja. Hij stelt tijden voor en zet de aanvraag in je overzicht, met naam, telefoon en woning."],
      ["Hoe zet ik hem op mijn site?", "Met één regel code of een plug-in. In 30 minuten aan het werk."],
    ],
    ctaTitle: "Laat je assistent de gegadigden opvangen terwijl jij huizen laat zien",
  },
  formacion: {
    title: "Mooi Assistent voor business schools en trainingsinstituten — beantwoord bedrijven en professionals direct",
    desc: "Een AI-assistent voor je business school of trainingsinstituut: beantwoordt vragen over programma's, data, kosten en incompany trainingen en neemt aanvragen aan.",
    badge: "Professionele opleidingen",
    a: "Elk bedrijf en elke professional krijgt direct antwoord.",
    b: "En vraagt meteen een plek aan.",
    body: "Wie een opleiding zoekt, vergelijkt programma's en kiest wie het eerst antwoordt. Met Mooi Assistent beantwoord je vragen over programma's, data, kosten en incompany trainingen en vang je aanvragen en inschrijvingen op, op elk uur.",
    chatTitle: "De slimme AI-assistent",
    chatSub: "van je opleiding · Vraag me wat je wilt",
    greet: "Hoi! Ik ben de assistent van de opleiding. Zoek je een programma voor jezelf of een training voor je team?",
    chips: ["Programma's en data", "Training voor mijn team", "Prijzen", "Adviseur spreken"],
    convs: [
      ["We zoeken een leiderschapstraining voor 12 leidinggevenden.", "Dat kan incompany of bij ons op locatie. Wanneer willen jullie starten?", "Aanvraag voorstel"],
      ["Wat kost het programma projectmanagement?", "De prijs is per deelnemer en hangt af van de editie. Voor hoeveel personen zou het zijn?", "Vraag beantwoord"],
      ["Ik wil naar de infosessie komen.", "Prima. Die is donderdag om 18:30, ter plaatse of online. Wat past je?", "Aanmelding infosessie"],
    ],
    recTitle: "Herkenbaar?",
    rec: [
      ["Bedrijven die informatie vragen en geen antwoord krijgen", "Een HR-manager vraagt 's avonds informatie over een training voor zijn team. Niemand antwoordt en hij vraagt een voorstel aan bij een andere opleider."],
      ["Studieadvies dat steeds hetzelfde antwoordt", "Data, duur, prijs, certificering en toelatingseisen: elke dag dezelfde vragen."],
      ["Vragen buiten kantoortijd", "Professionals zoeken 's avonds en in het weekend informatie, als niemand antwoordt."],
    ],
    solTitle: "Zo lost Mooi Assistent het op",
    sol: [
      ["Antwoordt met de informatie van je programma's", "Leert van je site en je brochures: inhoud, data, duur, prijs en certificering."],
      ["Aanvragen voor trainingen zonder te bellen", "Bedrijven vragen een incompany training aan met aantal deelnemers en gewenste periode, en jij ziet het in een overzicht."],
      ["Met stem en in meerdere talen", "Praat of typ, in de taal die iemand prefereert."],
    ],
    faqTitle: "Vragen van opleiders en business schools",
    faq: [
      ["Kan hij vragen over programma's, data en prijzen beantwoorden?", "Ja, met de informatie van je site en de documenten die je toevoegt."],
      ["Kan hij aanvragen van bedrijven opvangen?", "Ja: bedrijf, aantal deelnemers, thema en gewenste periode. Je krijgt de volledige aanvraag."],
      ["Hoe zet ik hem op de site van de opleiding?", "Met één regel code of een plug-in. In 30 minuten aan het werk."],
    ],
    ctaTitle: "Laat je assistent bedrijven en professionals opvangen terwijl jij opleidt",
  },
  instaladores: {
    title: "Mooi Assistent voor installateurs — direct een prijs, storingen met alle gegevens",
    desc: "Een AI-assistent voor je installatiebedrijf: geeft een indicatieprijs, vangt storingen met spoed op en plant afspraken.",
    badge: "Installateurs",
    a: "Elke klant krijgt direct een prijs.",
    b: "En storingen komen binnen met alle gegevens.",
    body: "Wie een storing heeft of een installatie wil, belt meerdere bedrijven en kiest degene die antwoordt. Met Mooi Assistent geef je een indicatieprijs, vraag je merk, type en spoed uit en plan je de afspraak.",
    chatTitle: "De slimme AI-assistent",
    chatSub: "van je bedrijf · Vraag me wat je wilt",
    greet: "Hoi! Ik ben de assistent van het bedrijf. Heb je een storing of wil je een offerte?",
    chips: ["Mijn cv doet het niet", "Wat kost een airco?", "Zonnepanelen", "Onderhoud inplannen"],
    convs: [
      ["Mijn cv-ketel doet het niet en ik heb geen warm water.", "Vervelend. Welk merk is het en staat er een foutcode op het scherm?", "Spoedmelding gemaakt"],
      ["Wat kost een airco voor mijn woonkamer?", "Dat hangt af van de grootte. Hoeveel m² is de woonkamer ongeveer?", "Indicatieprijs gegeven"],
      ["Ik wil jaarlijks onderhoud aan mijn ketel.", "Prima. Welke dag past je het best voor de controle?", "Afspraak gepland"],
    ],
    recTitle: "Herkenbaar?",
    rec: [
      ["Telefoontjes die je niet kunt opnemen", "Je staat op een klus, op een dak. De klant belt, je neemt niet op en hij belt de volgende."],
      ["Voor niets rijden voor een offerte", "Je gaat langs, meet op, maakt een offerte en de klant heeft al voor een ander gekozen. Uren kwijt."],
      ["Storingen zonder gegevens", "De klant zegt alleen dat het niet werkt. Je gaat erheen zonder merk, type of foutcode."],
    ],
    solTitle: "Zo lost Mooi Assistent het op",
    sol: [
      ["Direct een indicatieprijs", "Met je eigen tarieven geeft hij een prijs per installatie of dienst. Je krijgt alleen klanten die de prijs al kennen."],
      ["Storingen met alle gegevens", "Vraagt merk, type, foutcode, adres en spoed uit voordat je vertrekt."],
      ["Afspraken ingepland", "De klant kiest een moment en jij krijgt de aanvraag in je overzicht."],
    ],
    faqTitle: "Vragen van installateurs",
    faq: [
      ["Kan hij prijzen geven?", "Ja, met de tarieven van je site of die je toevoegt. Het totaal rekent het systeem uit, geen schatting uit het hoofd."],
      ["En als het een spoedgeval is?", "Hij markeert de aanvraag als spoed en stuurt je direct een mail."],
      ["Hoe zet ik hem op mijn site?", "Met één regel code of een plug-in. In 30 minuten aan het werk."],
    ],
    ctaTitle: "Laat je assistent de klanten opvangen terwijl jij installeert",
  },
};

const en: typeof es = {
  inmobiliarias: {
    title: "Mooi Assistent for estate agents — answer every buyer instantly",
    desc: "An AI assistant for your agency: it knows your listings, answers questions, books viewings and captures sellers, even at night.",
    badge: "Estate agents",
    a: "Every buyer gets an instant answer.",
    b: "Before your competitor.",
    body: "People looking for a home message several agents and stay with whoever answers first. With Mooi Assistent you answer questions about your listings, book viewings and capture sellers, at any hour.",
    chatTitle: "The smart AI assistant",
    chatSub: "of your agency · Ask me anything",
    greet: "Hi! I'm the agency's assistant. Are you looking to buy, sell or get a valuation?",
    chips: ["I'm looking for a home", "What is my home worth?", "Book a viewing", "I want to sell"],
    convs: [
      ["Do you have a three-bedroom home under 400,000?", "Yes, a few. Which area are you looking in?", "Contact with budget and area"],
      ["What is my home worth?", "I can help. Where is it and roughly how big?", "Valuation requested"],
      ["Can I view the Oranje Street home on Saturday?", "Sure. I have 11:00 or 12:30. Which suits you?", "Viewing booked"],
    ],
    recTitle: "Sound familiar?",
    rec: [
      ["Buyers who write after hours", "Someone sees a home at 10 pm and asks a question. Nobody answers. By morning they have seen another agent's."],
      ["The same questions again and again", "Price, costs, location, pets. Your team answers the same thing dozens of times instead of showing homes."],
      ["Viewings that are hard to schedule", "Back-and-forth messages to find a time. Many people give up."],
    ],
    solTitle: "How Mooi Assistent solves it",
    sol: [
      ["Knows your listings", "Reads your site and answers with the real details of each home: price, size, area and features."],
      ["Viewings without the back-and-forth", "Proposes free slots and sets the viewing up with the buyer's details."],
      ["Captures sellers too", "Anyone who wants to sell or get a valuation leaves their details and you get an alert straight away."],
    ],
    faqTitle: "Questions from estate agents",
    faq: [
      ["Does it know my listings?", "Yes. It reads the listings on your site and answers with their details. If it doesn't know, it says so and takes contact details."],
      ["Can it book viewings?", "Yes. It proposes times and puts the request in your overview with name, phone and the home."],
      ["How do I add it to my site?", "One line of code or a plugin. Up and running in 30 minutes."],
    ],
    ctaTitle: "Let your assistant welcome buyers while you show homes",
  },
  formacion: {
    title: "Mooi Assistent for business schools and training providers — answer companies and professionals instantly",
    desc: "An AI assistant for your business school or training provider: it answers questions on programmes, dates, fees and in-company training and takes enquiries.",
    badge: "Professional training",
    a: "Every company and professional gets an instant answer.",
    b: "And requests a place straight away.",
    body: "People looking for training compare programmes and choose whoever answers first. With Mooi Assistent you answer questions on programmes, dates, fees and in-company training and capture enquiries and sign-ups, at any hour.",
    chatTitle: "The smart AI assistant",
    chatSub: "of your school · Ask me anything",
    greet: "Hi! I'm the school's assistant. Are you looking for a programme for yourself or training for your team?",
    chips: ["Programmes and dates", "Training for my team", "Fees", "Speak to an adviser"],
    convs: [
      ["We're looking for leadership training for 12 managers.", "We can do it in-company or at our site. When would you like to start?", "Proposal requested"],
      ["How much is the project management programme?", "The fee is per participant and depends on the edition. How many people would it be for?", "Question answered"],
      ["I'd like to attend the info session.", "Great. It's on Thursday at 18:30, in person or online. Which do you prefer?", "Info session sign-up"],
    ],
    recTitle: "Sound familiar?",
    rec: [
      ["Companies who ask for information and get no reply", "An HR manager asks about training for their team in the evening. Nobody answers and they request a proposal from another provider."],
      ["Advisers answering the same questions", "Dates, length, fees, certification and requirements: the same questions every day."],
      ["Questions outside office hours", "Professionals look for information in the evening and at weekends, when nobody answers."],
    ],
    solTitle: "How Mooi Assistent solves it",
    sol: [
      ["Answers with your programme information", "Learns from your site and brochures: content, dates, length, fees and certification."],
      ["Training requests without calling", "Companies request in-company training with the number of participants and preferred period, and you see it in an overview."],
      ["With voice and in several languages", "Talk or type, in the language they prefer."],
    ],
    faqTitle: "Questions from training providers and business schools",
    faq: [
      ["Can it answer about programmes, dates and fees?", "Yes, with the information from your site and the documents you add."],
      ["Can it take requests from companies?", "Yes: company, number of participants, topic and preferred period. You get the full request."],
      ["How do I add it to the school's site?", "One line of code or a plugin. Up and running in 30 minutes."],
    ],
    ctaTitle: "Let your assistant welcome companies and professionals while you train",
  },
  instaladores: {
    title: "Mooi Assistent for installers — instant prices, breakdowns with all the details",
    desc: "An AI assistant for your installation company: it gives indicative prices, takes urgent breakdowns and books visits.",
    badge: "Installers",
    a: "Every customer gets a price instantly.",
    b: "And breakdowns arrive with all the details.",
    body: "People with a breakdown or an installation need call several companies and choose whoever answers. With Mooi Assistent you give an indicative price, collect brand, model and urgency, and book the visit.",
    chatTitle: "The smart AI assistant",
    chatSub: "of your company · Ask me anything",
    greet: "Hi! I'm the company's assistant. Do you have a breakdown or want a quote?",
    chips: ["My boiler isn't working", "Price of air conditioning", "Solar panels", "Book a service"],
    convs: [
      ["My boiler isn't working and I have no hot water.", "Annoying. What brand is it and is there an error code on the screen?", "Urgent call created"],
      ["How much is air conditioning for my living room?", "It depends on the size. Roughly how many m² is the living room?", "Indicative price given"],
      ["I want an annual boiler service.", "Great. Which day suits you for the check?", "Visit booked"],
    ],
    recTitle: "Sound familiar?",
    rec: [
      ["Calls you can't pick up", "You're on a job, on a roof. The customer calls, you don't answer and they call the next one."],
      ["Driving out for quotes that go nowhere", "You visit, measure, prepare a quote and the customer has already chosen someone else. Hours lost."],
      ["Breakdowns with no details", "The customer only says it isn't working. You go without brand, model or error code."],
    ],
    solTitle: "How Mooi Assistent solves it",
    sol: [
      ["An instant indicative price", "With your own rates it gives a price per installation or service. You only get customers who already know the price."],
      ["Breakdowns with all the details", "Collects brand, model, error code, address and urgency before you set off."],
      ["Visits booked", "The customer picks a slot and you get the request in your overview."],
    ],
    faqTitle: "Questions from installers",
    faq: [
      ["Can it give prices?", "Yes, with the rates from your site or ones you add. The system works out the total, not a guess."],
      ["What if it's an emergency?", "It marks the request as urgent and emails you straight away."],
      ["How do I add it to my site?", "One line of code or a plugin. Up and running in 30 minutes."],
    ],
    ctaTitle: "Let your assistant welcome customers while you install",
  },
};

const specs: Record<Locale, typeof es> = { es, nl, en };

export function getSectorPage(lang: Locale, slug: SectorSlug): Page {
  const base = getDictionary(lang).gestoria;
  if (slug === "gestorias") return base;
  return build(base, specs[lang][slug]);
}

/** Menu entries for the Sectors dropdown. */
export const sectorMenu: Record<Locale, { slug: SectorSlug; name: string; description: string }[]> = {
  es: [
    { slug: "gestorias", name: "Gestorías", description: "Para asesorías y gestorías administrativas" },
    { slug: "inmobiliarias", name: "Inmobiliarias", description: "Visitas, valoraciones y captación de propietarios" },
    { slug: "formacion", name: "Formación profesional", description: "Escuelas de negocios y formación profesional" },
    { slug: "instaladores", name: "Instaladores", description: "Precios, averías y citas" },
  ],
  nl: [
    { slug: "gestorias", name: "Administratiekantoren", description: "Voor administratie- en belastingadviesbureaus" },
    { slug: "inmobiliarias", name: "Makelaars", description: "Bezichtigingen, taxaties en verkopers opvangen" },
    { slug: "formacion", name: "Opleidingen", description: "Voor business schools en trainingsinstituten" },
    { slug: "instaladores", name: "Installateurs", description: "Prijzen, storingen en afspraken" },
  ],
  en: [
    { slug: "gestorias", name: "Accountancy firms", description: "For tax and administrative advisory firms" },
    { slug: "inmobiliarias", name: "Estate agents", description: "Viewings, valuations and capturing sellers" },
    { slug: "formacion", name: "Training", description: "For business schools and professional education" },
    { slug: "instaladores", name: "Installers", description: "Prices, breakdowns and appointments" },
  ],
};
