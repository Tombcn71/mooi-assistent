import type { Dict } from "./es";

export const en: Dict = {
  meta: {
    title: "Mooi Assistent — an AI assistant for your website that customers can talk to",
    description:
      "Add a smart AI assistant to your website. Your customers type or simply speak — and it books appointments, drafts quotes and passes leads to your CRM.",
  },
  nav: {
    links: [
      { href: "#workflow", label: "What it does" },
      { href: "#how", label: "How it works" },
      { href: "#dashboard", label: "Dashboard" },
      { href: "#faq", label: "FAQ" },
    ],
    demo: "Try it with your site",
    login: "Log in",
    cta: "Try free",
  },
  hero: {
    titleA: "Help more customers,",
    titleB: "without extra staff",
    highlight: "more customers",
    body: "Your smart AI assistant answers questions, books appointments and drafts quotes — day and night, in 30+ languages.",
    primary: "Try free for 14 days",
    secondary: "See what it does",
    tryPlaceholder: "Enter your URL and see your demo in seconds",
    tryButton: "See live demo",
  },
  widget: {
    title: "The smart AI assistant",
    subtitle: "of Mooi Assistent · Ask me anything",
    greeting:
      "Hi! I'm the Mooi Assistent assistant. How can I help?",
    pill: "Need help?",
    placeholder: "Type or tap the mic…",
    listening: "Listening…",
    close: "Close",
    open: "Open chat",
    send: "Send",
    mic: "Talk to the chat",
    fallback:
      "This is a demo, so I answer with set examples here. On your website the assistant answers anything that's on your site. Want a demo with your own information?",
    items: [
      {
        question: "What can customers do?",
        answer: "Your customer can request quotes, book appointments, ask for information and place orders — right in the chat, typed or spoken.",
        result: "Question answered",
      },
      {
        question: "Request a quote?",
        answer: "Yes! I ask about their needs, calculate the price and send the quote straight to your customer.",
        result: "Quote created",
      },
      {
        question: "Book an appointment?",
        answer: "That works too. I check your calendar, suggest a free slot and book it right away.",
        result: "Appointment booked",
      },
      {
        question: "Request a demo",
        answer: "Of course! Give me your website and I'll build a demo with your own information. What's your email address?",
        result: "Demo requested",
      },
    ],
  },
  workflow: {
    eyebrow: "What your assistant handles",
    title: "Your assistant doesn't just answer. It gets things done.",
    tasks: [
      "Put appointments in the calendar",
      "Book viewings, visits and classes",
      "Draft and send quotes",
      "Answer “where is my order?”",
      "Take reservations",
      "Push leads into your CRM",
    ],
    cardLabel: "Workflow",
    cardTitle: "Put an appointment in the calendar",
    when: "When",
    whenText: "someone wants an appointment",
    steps: [
      { title: "Check availability", text: "Working hours and buffers from your calendar." },
      { title: "Offer a slot", text: "Only times that are genuinely free." },
      { title: "Book it in", text: "In your calendar, plus an invite if the customer left an email." },
    ],
    footer:
      "Nobody available? Your assistant collects the customer's details for a follow-up. Set it up once — it runs day and night.",
  },
  voice: {
    eyebrow: "Voice",
    title: "Customers can just talk to your chat.",
    body: "Switch on voice and visitors can speak straight into the chat window — no app and no extra hardware. Easier than typing, and just as smart.",
    points: [
      { title: "Lower the threshold", text: "Speaking is easier than typing — especially on mobile." },
      { title: "Real-time replies", text: "Natural conversation with sub-second response times." },
      { title: "Works everywhere", text: "Any modern browser, desktop or mobile. No app, no install." },
    ],
  },
  dashboard: {
    eyebrow: "Inside the app",
    title: "This is what you see when you log in",
    description:
      "Follow your assistant from one dashboard: what came in, what it delivered and what needs your attention.",
    nav: ["Inbox", "Dashboard", "Assistant", "Reports", "Help centre"],
    greeting: "Good afternoon",
    ready: "Mia is ready for you.",
    live: "LIVE NOW",
    channelActive: "Website channel active",
    periods: ["24 hours", "7 days", "30 days"],
    conversations: "Conversations",
    goals: "Goals reached",
    goalsHint: "Appointments, quotes and leads handled",
    liveNow: "Live now",
    activeConversations: "active conversations",
    vsPrevious: "vs. previous period",
    channel: "Channel",
    channelStatus: "Channel status",
    manage: "Manage channel",
    website: "Website",
    handling: "Handling conversations",
    active: "ACTIVE",
    conversationsLower: "conversations",
    recent: [
      { text: "Can I move my appointment to Friday?", result: "Appointment moved" },
      { text: "I'd like a quote for 12 windows", result: "Quote created" },
      { text: "Where is my order 20417?", result: "Order status looked up" },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "Live in three simple steps",
    steps: [
      { title: "Connect your content", description: "Paste your website URL or upload documents. Your assistant learns in minutes." },
      { title: "Pick a personality & skills", description: "Choose a voice and tone, then switch on skills like quotes, bookings or lead capture." },
      { title: "Add one line of code", description: "Drop the widget on your site. Visitors can chat or speak right away." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions? We have answers.",
    items: [
      {
        q: "How does the voice feature work?",
        a: "Your chat widget gets a microphone button. Visitors tap it, speak naturally, and the assistant replies with a spoken answer while also showing the text. It works in any modern browser — nothing to install.",
      },
      {
        q: "Can the assistant really create quotes?",
        a: "Yes. With a custom assistant, you define the products, price rules and quote template. The assistant asks the right questions, calculates the price and sends a ready-to-approve quote by email or to your CRM.",
      },
      {
        q: "What languages are supported?",
        a: "Over 30 languages, including English, Dutch, German, French, Spanish and Polish. The assistant detects the visitor's language and replies in it.",
      },
      {
        q: "What happens if the assistant doesn't know the answer?",
        a: "It says so honestly and can hand the conversation over to a human — by collecting contact details or notifying your team on email or Slack.",
      },
      { q: "Is there a free trial?", a: "Every paid plan comes with a 14-day free trial. No credit card required." },
      {
        q: "Where is my data stored?",
        a: "On EU servers. Your content is only used to answer questions for your assistants and is never used to train public models.",
      },
    ],
  },
  cta: {
    title: "Let your smart AI assistant take the routine work off your plate",
    body: "Launch your first assistant in minutes. 14 days free, no credit card required.",
    button: "Start free trial",
  },
  footer: {
    tagline: "AI assistant for your website, that customers can talk to.",
    rights: "© 2026 Mooi Assistent. All rights reserved.",
    links: ["Privacy", "Terms", "Contact"],
  },
  demo: {
    meta: {
      title: "Try Mooi Assistent with your website — instant demo",
      description: "Paste your website address and instantly get an AI assistant that already knows your business.",
    },
    badge: "Live demo",
    title: "See how it would look on your site",
    subtitle: "Paste your website address and in seconds you'll have an assistant that already knows your business.",
    placeholder: "yourwebsite.com",
    button: "Create my demo",
    hint: "We only read the public information on your site.",
    steps: ["Reading your website…", "Learning your services…", "Preparing your assistant…"],
    errors: {
      invalid: "That address doesn't look valid. Try something like yourwebsite.com",
      fetch: "I couldn't read that website. Check the address and try again.",
      rate: "Too many demos in a row. Wait a moment and try again.",
      server: "Something went wrong preparing the demo. Please try again.",
    },
    chat: {
      pill: "Need help?",
      pillPrice: "Get a price now?",
      titlePrefix: "Smart assistant",
      subtitle: "Demo · Ask me anything",
      ask: "Ask me anything…",
      placeholder: "Type or tap the mic…",
      listening: "Listening…",
      send: "Send",
      mic: "Talk to the chat",
      micTip: "Tap the microphone and just tell me.",
      close: "Close",
      open: "Open chat",
      error: "I can't answer right now. Please try again in a moment.",
    },
  },
  sectors: {
    label: "Sectors",
    items: [{ slug: "gestorias", name: "Gestorías", description: "For tax and administrative advisory firms" }],
  },
  gestoria: {
    meta: {
      title: "Mooi Assistent for gestorías — answer clients instantly, even at night",
      description:
        "An AI assistant for your gestoría: it answers questions about deadlines and paperwork, books appointments and wins new clients around the clock.",
    },
    badge: "Gestorías",
    titleA: "Your clients get an answer instantly.",
    titleB: "Even at 10 pm.",
    body: "Clients look for information in the evening, at night and at weekends. If you don't answer, they write to the next gestoría. With Mooi Assistent you answer every question, book appointments and capture contacts, day and night.",
    primary: "Try free for 14 days",
    secondary: "Talk to the assistant",
    bullets: ["No credit card required", "Live in 30 minutes", "Cancel anytime"],
    chat: {
      title: "The smart AI assistant",
      subtitle: "of your gestoría · Ask me anything",
      greeting:
        "Hi! I'm the gestoría's assistant. How can I help?",
      quickReplies: ["Freelancer registration", "Book an appointment", "VAT documents", "Request a quote"],
      placeholder: "Type or tap the mic…",
      conversations: [
        {
          question: "I want to register as self-employed. Can you help me?",
          answer: "Of course. Tell me what you do and I'll prepare your quote for the registration right now.",
          result: "Quote created",
        },
        {
          question: "I need an appointment to review my income tax return.",
          answer: "No problem. I have a slot on Thursday at 10:00 or at 12:30. Which suits you better?",
          result: "Appointment booked",
        },
        {
          question: "What documents do I need for this quarter's VAT?",
          answer: "The invoices issued and received this quarter and your bank statements. You can send them here and I'll pass them on to your advisor.",
          result: "Question resolved",
        },
        {
          question: "Can you handle the accounting for my company?",
          answer: "Yes. Tell me what the company does and how many invoices you have per month, and I'll prepare a tailored quote.",
          result: "Contact sent to CRM",
        },
      ],
    },
    recognize: {
      title: "Sound familiar?",
      items: [
        {
          title: "Clients lost outside office hours",
          text: "Someone wants to register as self-employed at 9:30 pm and has a question. Nobody answers. By the next day they've already written to another gestoría.",
        },
        {
          title: "Hours lost on the same questions",
          text: "VAT deadlines, documents for the tax return, freelancer fees: your team answers the same things dozens of times a week. Time that should go to advising.",
        },
        {
          title: "Enquiries pile up during peak season",
          text: "During tax-return season or quarterly closings you can't keep up. While you help one client, another waits for an answer, gets tired and goes to another gestoría.",
        },
      ],
    },
    solution: {
      title: "How Mooi Assistent solves it",
      items: [
        {
          title: "Win clients, day and night",
          text: "The assistant welcomes every visitor at any time, answers their question and collects their details so your team can get back to them. You rest, it works.",
        },
        {
          title: "Appointments booked automatically",
          text: "It checks your calendar, suggests genuinely free slots and books the appointment instantly. No more email chains to find a time.",
        },
        {
          title: "Instant answers to common questions",
          text: "Deadlines, documents, procedures, opening hours: it answers with your gestoría's information. Your team keeps the advice that really matters.",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Questions from gestorías",
      items: [
        {
          q: "Can it answer questions about my gestoría's services?",
          a: "Yes. It crawls your website and learns your services, and you can add your own documents, fees and terms. If it doesn't know something, it says so honestly and collects the details so your team can reply.",
        },
        {
          q: "How does it book appointments?",
          a: "It connects to your calendar and sees your availability. The client picks a slot that suits you both, with no involvement from your team.",
        },
        {
          q: "Is it suitable for a small gestoría?",
          a: "Yes. Small gestorías gain the most: you're available like a big one without hiring anyone. Live in 30 minutes.",
        },
        {
          q: "How do I add it to my website?",
          a: "With one line of code that you paste into your site, or with a plugin. No technical knowledge needed.",
        },
        {
          q: "What about data protection?",
          a: "Data is stored on EU servers and only used to answer on behalf of your gestoría, never to train public models.",
        },
      ],
    },
    cta: {
      title: "Let your assistant welcome clients while you advise",
      body: "Get it running in minutes. 14 days free, no credit card required.",
      button: "Start free trial",
    },
  },
};
