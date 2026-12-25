import type { Dict } from "./es";

export const nl: Dict = {
  meta: {
    title: "Mooi Assistent — een AI-assistent voor je website waar klanten tegen kunnen praten",
    description:
      "Zet een slimme AI-assistent op je website. Klanten typen of praten gewoon — en hij boekt afspraken, maakt offertes en stuurt leads door naar je CRM.",
  },
  nav: {
    links: [
      { href: "#workflow", label: "Functies" },
      { href: "#voice", label: "Spraak" },
      { href: "#dashboard", label: "Dashboard" },
      { href: "#faq", label: "Vragen" },
    ],
    demo: "Probeer met je site",
    login: "Inloggen",
    cta: "Probeer gratis",
  },
  hero: {
    titleA: "Help meer klanten,",
    titleB: "zonder extra personeel",
    body: "Je slimme AI-assistent beantwoordt vragen, boekt afspraken en maakt offertes — dag en nacht, in meer dan 30 talen.",
    primary: "14 dagen gratis proberen",
    secondary: "Bekijk wat hij doet",
    tryPlaceholder: "Zet je URL erin en zie je demo in seconden",
    tryButton: "Bekijk live demo",
  },
  widget: {
    title: "De slimme AI-assistent",
    subtitle: "van Mooi Assistent · Vraag maar raak",
    greeting: "Hoi! Ik ben de assistent van Mooi Assistent. Waarmee kan ik helpen?",
    pill: "Hulp nodig?",
    placeholder: "Typ of tik op de microfoon…",
    listening: "Ik luister…",
    close: "Sluiten",
    open: "Chat openen",
    send: "Verstuur",
    mic: "Praat tegen de chat",
    fallback:
      "Dit is een demo, dus ik antwoord hier met vaste voorbeelden. Op jouw website antwoordt de assistent op alles wat op je site staat. Wil je een demo met je eigen informatie?",
    items: [
      {
        question: "Wat kunnen klanten doen?",
        answer: "Je klant kan offertes aanvragen, afspraken maken, informatie opvragen en bestellen — gewoon in de chat, getypt of gesproken.",
        result: "Vraag beantwoord",
      },
      {
        question: "Offerte aanvragen?",
        answer: "Ja! Ik vraag naar de wensen, reken de prijs uit en stuur de offerte meteen naar je klant.",
        result: "Offerte gemaakt",
      },
      {
        question: "Afspraak maken?",
        answer: "Dat kan ook. Ik kijk in jouw agenda, stel een vrij moment voor en boek het direct in.",
        result: "Afspraak ingepland",
      },
      {
        question: "Demo aanvragen",
        answer: "Zeker! Geef me je website, dan maak ik een demo met jouw eigen informatie. Wat is je e-mailadres?",
        result: "Demo aangevraagd",
      },
    ],
  },
  workflow: {
    eyebrow: "Wat je assistent regelt",
    title: "Je assistent geeft niet alleen antwoord. Hij regelt het.",
    tasks: [
      "Afspraken in de agenda zetten",
      "Bezichtigingen, bezoeken en lessen boeken",
      "Offertes maken en versturen",
      "“Waar is mijn bestelling?” beantwoorden",
      "Reserveringen aannemen",
      "Leads doorsturen naar je CRM",
    ],
    cardLabel: "Workflow",
    cardTitle: "Een afspraak in de agenda zetten",
    when: "Wanneer",
    whenText: "iemand een afspraak wil",
    steps: [
      { title: "Beschikbaarheid checken", text: "Werktijden en buffers uit je agenda." },
      { title: "Een tijdstip voorstellen", text: "Alleen momenten die echt vrij zijn." },
      { title: "Inboeken", text: "In je agenda, plus een uitnodiging als de klant een e-mailadres achterliet." },
    ],
    footer:
      "Niemand beschikbaar? Dan noteert je assistent de gegevens van de klant voor opvolging. Eén keer instellen — hij werkt dag en nacht.",
  },
  voice: {
    eyebrow: "Spraak",
    title: "Klanten kunnen gewoon tegen je chat praten.",
    body: "Zet spraak aan en bezoekers praten rechtstreeks in het chatvenster — geen app en geen extra apparatuur. Makkelijker dan typen, en net zo slim.",
    points: [
      { title: "Lagere drempel", text: "Praten is makkelijker dan typen — zeker op mobiel." },
      { title: "Direct antwoord", text: "Een natuurlijk gesprek met reactietijden onder de seconde." },
      { title: "Werkt overal", text: "Elke moderne browser, op computer of mobiel. Geen app, geen installatie." },
    ],
  },
  dashboard: {
    eyebrow: "In de app",
    title: "Dit zie je als je inlogt",
    description:
      "Volg je assistent vanuit één dashboard: wat er binnenkwam, wat hij heeft opgeleverd en waar je aandacht nodig is.",
    nav: ["Inbox", "Dashboard", "Assistent", "Rapporten", "Helpcentrum"],
    greeting: "Goedemiddag",
    ready: "Mia staat voor je klaar.",
    live: "NU LIVE",
    channelActive: "Kanaal website actief",
    periods: ["24 uur", "7 dagen", "30 dagen"],
    conversations: "Gesprekken",
    goals: "Doelen bereikt",
    goalsHint: "Afspraken, offertes en leads afgehandeld",
    liveNow: "Nu live",
    activeConversations: "actieve gesprekken",
    vsPrevious: "t.o.v. vorige periode",
    channel: "Kanaal",
    channelStatus: "Kanaalstatus",
    manage: "Kanaal beheren",
    website: "Website",
    handling: "Gesprekken afhandelen",
    active: "ACTIEF",
    conversationsLower: "gesprekken",
    recent: [
      { text: "Kan ik mijn afspraak naar vrijdag verzetten?", result: "Afspraak verzet" },
      { text: "Ik wil een offerte voor 12 ramen", result: "Offerte gemaakt" },
      { text: "Waar is mijn bestelling 20417?", result: "Bestelstatus opgezocht" },
    ],
  },
  how: {
    eyebrow: "Zo werkt het",
    title: "In drie stappen live",
    steps: [
      { title: "Koppel je content", description: "Plak je website-URL of upload documenten. Je assistent leert binnen minuten." },
      { title: "Kies karakter en vaardigheden", description: "Kies een stem en toon, en zet vaardigheden aan zoals offertes, afspraken of leadverzameling." },
      { title: "Plaats één regel code", description: "Zet de widget op je site. Bezoekers kunnen meteen chatten of praten." },
    ],
  },
  faq: {
    eyebrow: "Veelgestelde vragen",
    title: "Vragen? Wij hebben antwoorden.",
    items: [
      {
        q: "Hoe werkt de spraakfunctie?",
        a: "Je chatwidget krijgt een microfoonknop. Bezoekers tikken erop, praten gewoon, en de assistent antwoordt hardop terwijl de tekst ook zichtbaar is. Het werkt in elke moderne browser — niets te installeren.",
      },
      {
        q: "Kan de assistent echt offertes maken?",
        a: "Ja. Bij een eigen assistent bepaal jij de producten, prijsregels en het offertesjabloon. De assistent stelt de juiste vragen, rekent de prijs uit en stuurt een offerte klaar voor akkoord per e-mail of naar je CRM.",
      },
      {
        q: "Welke talen worden ondersteund?",
        a: "Meer dan 30 talen, waaronder Nederlands, Engels, Duits, Frans, Spaans en Pools. De assistent herkent de taal van de bezoeker en antwoordt in diezelfde taal.",
      },
      {
        q: "Wat gebeurt er als de assistent het antwoord niet weet?",
        a: "Dat zegt hij eerlijk, en hij kan het gesprek overdragen aan een medewerker — door contactgegevens op te vragen of je team te waarschuwen via e-mail of Slack.",
      },
      { q: "Is er een gratis proefperiode?", a: "Elk betaald abonnement start met 14 dagen gratis proberen. Geen creditcard nodig." },
      {
        q: "Waar worden mijn gegevens opgeslagen?",
        a: "Op servers in de EU. Je content wordt alleen gebruikt om vragen te beantwoorden voor je eigen assistenten en nooit om openbare modellen te trainen.",
      },
    ],
  },
  cta: {
    title: "Laat je slimme AI-assistent het routinewerk overnemen",
    body: "Start je eerste assistent in minuten. 14 dagen gratis, geen creditcard nodig.",
    button: "Start gratis proefperiode",
  },
  footer: {
    tagline: "AI-assistent voor je website, waar klanten tegen kunnen praten.",
    rights: "© 2026 Mooi Assistent. Alle rechten voorbehouden.",
    links: ["Privacy", "Voorwaarden", "Contact"],
  },
  demo: {
    meta: {
      title: "Probeer Mooi Assistent met je website — direct een demo",
      description: "Plak het adres van je website en krijg meteen een AI-assistent die je bedrijf al kent.",
    },
    badge: "Live demo",
    title: "Zie hoe het eruitziet op je site",
    subtitle: "Plak het adres van je website en binnen seconden heb je een assistent die je bedrijf al kent.",
    placeholder: "jouwwebsite.nl",
    button: "Maak mijn demo",
    hint: "We lezen alleen de openbare informatie van je site.",
    steps: ["Je website lezen…", "Je diensten leren kennen…", "Je assistent voorbereiden…"],
    errors: {
      invalid: "Dat adres lijkt niet te kloppen. Probeer iets als jouwwebsite.nl",
      fetch: "Ik kon die website niet lezen. Controleer het adres en probeer het opnieuw.",
      rate: "Te veel demo's achter elkaar. Wacht even en probeer het opnieuw.",
      server: "Er ging iets mis bij het maken van de demo. Probeer het nog eens.",
    },
    chat: {
      pill: "Hulp nodig?",
      pillPrice: "Direct een prijs?",
      titlePrefix: "Slimme assistent",
      subtitle: "Demo · Vraag maar raak",
      ask: "Vraag me wat je wilt…",
      placeholder: "Typ of tik op de microfoon…",
      listening: "Ik luister…",
      send: "Verstuur",
      mic: "Praat tegen de chat",
      micTip: "Tik op de microfoon en vertel het me gewoon.",
      close: "Sluiten",
      open: "Chat openen",
      error: "Ik kan nu niet antwoorden. Probeer het over even nog eens.",
    },
  },
  sectors: {
    label: "Sectoren",
    items: [{ slug: "gestorias", name: "Gestorías", description: "Voor Spaanse administratie- en belastingadviesbureaus" }],
  },
  gestoria: {
    meta: {
      title: "Mooi Assistent voor gestorías — beantwoord klanten direct, ook 's nachts",
      description:
        "Een AI-assistent voor je gestoría: hij beantwoordt vragen over termijnen en papierwerk, plant afspraken in en vangt nieuwe klanten op, de klok rond.",
    },
    badge: "Gestorías",
    titleA: "Je klanten krijgen direct antwoord.",
    titleB: "Ook om 22:00.",
    body: "Klanten zoeken informatie 's avonds, 's nachts en in het weekend. Als je niet antwoordt, schrijven ze naar de volgende gestoría. Met Mooi Assistent beantwoord je elke vraag, plan je afspraken in en vang je contacten op, dag en nacht.",
    primary: "14 dagen gratis proberen",
    secondary: "Praat met de assistent",
    bullets: ["Geen creditcard nodig", "Live in 30 minuten", "Altijd opzegbaar"],
    chat: {
      title: "De slimme AI-assistent",
      subtitle: "van je gestoría · Vraag maar raak",
      greeting: "Hoi! Ik ben de assistent van de gestoría. Waarmee kan ik helpen?",
      quickReplies: ["Inschrijving als zzp'er", "Afspraak maken", "Documenten voor de btw", "Offerte aanvragen"],
      placeholder: "Typ of tik op de microfoon…",
      conversations: [
        {
          question: "Ik wil me inschrijven als zelfstandige. Kunnen jullie helpen?",
          answer: "Natuurlijk. Vertel me wat je doet, dan maak ik meteen je offerte voor de inschrijving.",
          result: "Offerte gemaakt",
        },
        {
          question: "Ik heb een afspraak nodig om mijn belastingaangifte te bespreken.",
          answer: "Geen probleem. Ik heb donderdag plek om 10:00 of om 12:30. Wat past je beter?",
          result: "Afspraak ingepland",
        },
        {
          question: "Welke documenten heb ik nodig voor de btw van dit kwartaal?",
          answer: "De verstuurde en ontvangen facturen van dit kwartaal en je bankafschriften. Je kunt ze hier sturen, dan geef ik ze door aan je adviseur.",
          result: "Vraag opgelost",
        },
        {
          question: "Kunnen jullie de boekhouding van mijn bedrijf doen?",
          answer: "Ja. Vertel me wat het bedrijf doet en hoeveel facturen je per maand hebt, dan maak ik een offerte op maat.",
          result: "Contact naar CRM gestuurd",
        },
      ],
    },
    recognize: {
      title: "Herken je dit?",
      items: [
        {
          title: "Klanten die buiten kantooruren wegvallen",
          text: "Iemand wil zich om 21:30 inschrijven als zelfstandige en heeft een vraag. Niemand antwoordt. De volgende dag heeft hij al een andere gestoría geschreven.",
        },
        {
          title: "Uren kwijt aan dezelfde vragen",
          text: "Btw-termijnen, documenten voor de aangifte, bijdragen voor zelfstandigen: je team beantwoordt dezelfde dingen tientallen keren per week. Tijd die naar adviseren zou moeten gaan.",
        },
        {
          title: "Vragen stapelen zich op in het drukke seizoen",
          text: "In de aangifteperiode of bij kwartaalafsluitingen kom je handen tekort. Terwijl je de ene klant helpt, wacht een ander op antwoord, haakt af en gaat naar een andere gestoría.",
        },
      ],
    },
    solution: {
      title: "Zo lost Mooi Assistent het op",
      items: [
        {
          title: "Klanten werven, dag en nacht",
          text: "De assistent ontvangt elke bezoeker op elk moment, beantwoordt de vraag en noteert de gegevens, zodat je team kan terugbellen. Jij rust, hij werkt.",
        },
        {
          title: "Afspraken automatisch ingepland",
          text: "Hij kijkt in je agenda, stelt echt vrije momenten voor en boekt de afspraak direct. Geen mailverkeer meer om een moment te vinden.",
        },
        {
          title: "Direct antwoord op veelgestelde vragen",
          text: "Termijnen, documenten, procedures, openingstijden: hij antwoordt met de informatie van jouw gestoría. Je team houdt het advies over dat er echt toe doet.",
        },
      ],
    },
    faq: {
      eyebrow: "Veelgestelde vragen",
      title: "Vragen van gestorías",
      items: [
        {
          q: "Kan hij vragen over de diensten van mijn gestoría beantwoorden?",
          a: "Ja. Hij leest je website uit en leert je diensten kennen, en je kunt je eigen documenten, tarieven en voorwaarden toevoegen. Weet hij iets niet, dan zegt hij dat eerlijk en noteert hij de gegevens zodat je team kan antwoorden.",
        },
        {
          q: "Hoe plant hij afspraken in?",
          a: "Hij koppelt aan je agenda en ziet je beschikbaarheid. De klant kiest een moment dat jullie allebei schikt, zonder tussenkomst van je team.",
        },
        {
          q: "Is het geschikt voor een kleine gestoría?",
          a: "Ja. Juist kleine gestorías hebben er het meeste aan: je bent bereikbaar als een groot kantoor zonder iemand aan te nemen. Live in 30 minuten.",
        },
        {
          q: "Hoe zet ik het op mijn website?",
          a: "Met één regel code die je op je site plakt, of met een plugin. Geen technische kennis nodig.",
        },
        {
          q: "Hoe zit het met gegevensbescherming?",
          a: "Gegevens worden op servers in de EU opgeslagen en alleen gebruikt om namens je gestoría te antwoorden, nooit om openbare modellen te trainen.",
        },
      ],
    },
    cta: {
      title: "Laat je assistent klanten ontvangen terwijl jij adviseert",
      body: "Binnen minuten aan de slag. 14 dagen gratis, geen creditcard nodig.",
      button: "Start gratis proefperiode",
    },
  },
};
