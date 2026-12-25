// Prototype data per sector. Nothing here is stored; it only shows what each kind of customer would see.
export type LeadStatus = "nieuw" | "gebeld" | "gewonnen" | "verloren";
export type SkillKey = "answers" | "request" | "appointment" | "price" | "listings" | "handoff" | "afterHours" | "documents" | "photo";

export type SampleLead = {
  id: number;
  name: string;
  phone: string;
  kind: string; // what kind of request
  summary: string;
  when: string;
  status: LeadStatus;
  channel: "chat" | "spraak";
  transcript: { from: "klant" | "assistent"; text: string }[];
};

export type Skill = { key: SkillKey; title: string; text: string; locked?: boolean; soon?: boolean };

export type SectorData = {
  key: string;
  label: string;
  company: string;
  tagline: string;
  leads: SampleLead[];
  questions: { q: string; n: number }[];
  bubbles: string[];
  skills: Skill[];
  defaultOn: SkillKey[];
  requestFields: string[];
  knowledgeNote: string;
  knowledgeSource: string;
  mailSubject: string;
  mailBody: string;
};

const answers: Skill = { key: "answers", title: "Vragen beantwoorden", text: "Antwoorden uit de kennis van je website.", locked: true };
const request: Skill = { key: "request", title: "Aanvraag opvangen", text: "Naam, telefoon en waar het over gaat, direct in je overzicht." };
const appointment: Skill = { key: "appointment", title: "Afspraak inplannen", text: "De klant kiest een dag of tijd, jij bevestigt." };
const handoff: Skill = { key: "handoff", title: "Doorverbinden naar jou", text: "Knop 'Liever iemand spreken' met je telefoon of WhatsApp." };
const afterHours: Skill = { key: "afterHours", title: "Buiten kantoortijd", text: "De assistent zegt wanneer je terugbelt." };

export const sectors: SectorData[] = [
  {
    key: "administratie",
    label: "Administratiekantoor / gestoría",
    company: "Administratiekantoor Van Dijk",
    tagline: "Aangifte, boekhouding en starten als zzp'er",
    leads: [
      {
        id: 1, name: "Sandra Molina", phone: "06 21436587", kind: "Starten als zzp'er",
        summary: "Wil beginnen als zelfstandige, vraagt om kennismaking. Heeft nog geen KvK.",
        when: "Vandaag, 10:12", status: "nieuw", channel: "spraak",
        transcript: [
          { from: "klant", text: "Ik wil beginnen als zzp'er, hoe werkt dat?" },
          { from: "assistent", text: "Dat helpen wij graag mee. Begin je al binnenkort of ben je nog aan het oriënteren?" },
          { from: "klant", text: "Volgende maand al." },
          { from: "assistent", text: "Dan plannen we snel een kennismaking. Welke dag past je?" },
        ],
      },
      {
        id: 2, name: "Jan Willems", phone: "06 33445566", kind: "Btw-aangifte",
        summary: "Wil de btw-aangifte over het laatste kwartaal uitbesteden.",
        when: "Gisteren, 16:40", status: "nieuw", channel: "chat",
        transcript: [{ from: "klant", text: "Kunnen jullie mijn btw-aangifte doen?" }],
      },
      {
        id: 3, name: "Bakkerij De Korenaar", phone: "020 1234567", kind: "Jaarrekening",
        summary: "Offerte voor de jaarrekening van een eenmanszaak.",
        when: "Maandag", status: "gebeld", channel: "chat",
        transcript: [{ from: "klant", text: "Wat kost een jaarrekening voor een eenmanszaak?" }],
      },
      {
        id: 4, name: "Lucía Ortega", phone: "+34 612 345 678", kind: "Autónomo in Nederland",
        summary: "Spaanse ondernemer, vraagt naar btw en inschrijving.",
        when: "Vorige week", status: "gewonnen", channel: "spraak",
        transcript: [{ from: "klant", text: "Soy autónoma y quiero trabajar en Holanda." }],
      },
    ],
    questions: [
      { q: "Hoe start ik als zzp'er?", n: 38 },
      { q: "Wat kost jullie administratie per maand?", n: 24 },
      { q: "Kunnen jullie mijn btw-aangifte doen?", n: 19 },
      { q: "Werken jullie ook met Spaanse ondernemers?", n: 8 },
    ],
    bubbles: ["Wat kost jullie administratie?", "Ik wil starten als zzp'er", "Kunnen jullie mijn aangifte doen?"],
    skills: [answers, request, appointment, handoff, afterHours, { key: "documents", title: "Documenten ontvangen", text: "Klant uploadt facturen of een jaaropgave in de chat.", soon: true }],
    defaultOn: ["answers", "request", "appointment", "handoff"],
    requestFields: ["Naam", "Telefoon", "E-mail", "Soort onderneming", "Waar gaat het over", "Gewenste dag"],
    knowledgeNote: "Uren: ma t/m vr 9 tot 17 uur.\nEerste kennismaking is gratis.\nWe werken niet met cryptohandel.",
    knowledgeSource: "7 pagina's · 12 diensten",
    mailSubject: "Nieuwe aanvraag: Sandra Molina — starten als zzp'er",
    mailBody: "Naam: Sandra Molina\nTelefoon: 06 21436587\nOnderwerp: starten als zzp'er\nStart: volgende maand, nog geen KvK\nVoorkeur: kennismaking donderdag",
  },
  {
    key: "makelaar",
    label: "Makelaar",
    company: "Van Beek Makelaars",
    tagline: "Woningen kopen, verkopen en laten taxeren",
    leads: [
      {
        id: 1, name: "Familie Hoekstra", phone: "06 12121212", kind: "Bezichtiging",
        summary: "Wil de woning aan de Oranjelaan 14 bezichtigen. Zaterdag liefst.",
        when: "Vandaag, 08:55", status: "nieuw", channel: "chat",
        transcript: [
          { from: "klant", text: "Is de woning aan de Oranjelaan nog beschikbaar?" },
          { from: "assistent", text: "Ja, die is nog beschikbaar. Wil je een bezichtiging plannen?" },
          { from: "klant", text: "Graag zaterdag." },
        ],
      },
      {
        id: 2, name: "Mohamed El Idrissi", phone: "06 98765432", kind: "Waardebepaling",
        summary: "Wil weten wat zijn tussenwoning (120 m²) waard is. Overweegt te verkopen.",
        when: "Gisteren, 19:20", status: "nieuw", channel: "spraak",
        transcript: [{ from: "klant", text: "Wat is mijn huis waard?" }],
      },
      {
        id: 3, name: "Esther Visser", phone: "06 77766655", kind: "Zoekopdracht",
        summary: "Zoekt gezinswoning, budget tot € 450.000, rond Haarlem, minimaal 3 slaapkamers.",
        when: "Maandag", status: "gebeld", channel: "chat",
        transcript: [{ from: "klant", text: "Ik zoek een huis voor ons gezin." }],
      },
      {
        id: 4, name: "Piet Kok", phone: "06 55544433", kind: "Verkoop",
        summary: "Wil verkopen, vraagt om een intake.",
        when: "Vorige week", status: "gewonnen", channel: "chat",
        transcript: [{ from: "klant", text: "Ik wil mijn huis verkopen." }],
      },
    ],
    questions: [
      { q: "Wat is mijn huis waard?", n: 44 },
      { q: "Kan ik de woning bezichtigen?", n: 31 },
      { q: "Wat kost een makelaar?", n: 17 },
      { q: "Hebben jullie woningen onder € 400.000?", n: 12 },
    ],
    bubbles: ["Wat is mijn huis waard?", "Ik zoek een woning", "Ik wil een bezichtiging"],
    skills: [answers, { key: "listings", title: "Woningen zoeken in je aanbod", text: "De assistent kent je woningen (uit je site) en zoekt op budget en wensen." }, request, appointment, handoff, afterHours],
    defaultOn: ["answers", "listings", "request", "appointment", "handoff"],
    requestFields: ["Naam", "Telefoon", "E-mail", "Koop of verkoop", "Budget", "Plaats", "Gewenste dag"],
    knowledgeNote: "Courtage: 1,2% bij verkoop.\nBezichtigingen op zaterdag van 10 tot 14 uur.\nWe werken in regio Haarlem en Zuid-Kennemerland.",
    knowledgeSource: "9 pagina's · 23 woningen",
    mailSubject: "Nieuwe aanvraag: Familie Hoekstra — bezichtiging Oranjelaan 14",
    mailBody: "Naam: Familie Hoekstra\nTelefoon: 06 12121212\nWoning: Oranjelaan 14\nVoorkeur: zaterdag\nBudget: –",
  },
  {
    key: "opleiding",
    label: "Opleiding / business school",
    company: "Business Academy Noord",
    tagline: "Professionele trainingen en opleidingen",
    leads: [
      {
        id: 1, name: "Ilse Koster", phone: "06 24681357", kind: "Incompany training",
        summary: "HR-manager. Leiderschapstraining voor 12 leidinggevenden, liefst in het najaar.",
        when: "Vandaag, 11:03", status: "nieuw", channel: "chat",
        transcript: [
          { from: "klant", text: "We zoeken een leiderschapstraining voor 12 leidinggevenden." },
          { from: "assistent", text: "Dat kan incompany of bij ons op locatie. Wanneer willen jullie starten?" },
          { from: "klant", text: "Het liefst in het najaar." },
        ],
      },
      {
        id: 2, name: "Marta Gil", phone: "+34 611 223 344", kind: "Inschrijving programma",
        summary: "Wil zich inschrijven voor het programma projectmanagement, start in oktober.",
        when: "Gisteren, 19:42", status: "nieuw", channel: "spraak",
        transcript: [{ from: "klant", text: "Ik wil me inschrijven voor projectmanagement." }],
      },
      {
        id: 3, name: "Thomas de Groot", phone: "06 98123456", kind: "Infosessie",
        summary: "Meldt zich aan voor de infosessie van donderdag, online.",
        when: "Maandag", status: "gebeld", channel: "chat",
        transcript: [{ from: "klant", text: "Ik wil naar de infosessie." }],
      },
      {
        id: 4, name: "Sandra Jansen", phone: "06 55511122", kind: "Teamtraining",
        summary: "Voorstel voor een teamtraining voor 8 medewerkers is geaccepteerd.",
        when: "Vorige week", status: "gewonnen", channel: "chat",
        transcript: [{ from: "klant", text: "We nemen de training af." }],
      },
    ],
    questions: [
      { q: "Welke trainingen hebben jullie?", n: 52 },
      { q: "Doen jullie incompany trainingen?", n: 36 },
      { q: "Wat kost de opleiding per deelnemer?", n: 28 },
      { q: "Krijg ik een certificaat?", n: 14 },
    ],
    bubbles: ["Trainingen en data", "Training voor mijn team", "Prijs per deelnemer"],
    skills: [answers, { key: "appointment", title: "Aanmelden voor infosessie of intake", text: "Geïnteresseerden melden zich aan, jij ziet wie er komt." }, { ...request, title: "Aanvraag opvangen (ook voor teams)", text: "Bedrijf, aantal deelnemers, thema en gewenste periode." }, { ...handoff, title: "Doorverbinden naar een adviseur" }, afterHours, { key: "documents", title: "Meertalig", text: "Antwoorden in de taal van de geïnteresseerde.", soon: true }],
    defaultOn: ["answers", "appointment", "request", "handoff"],
    requestFields: ["Naam", "Telefoon", "E-mail", "Bedrijf", "Aantal deelnemers", "Gewenst thema", "Gewenste periode"],
    knowledgeNote: "Incompany trainingen op locatie of bij ons.\nCertificaat na afronding.\nInfosessie: elke eerste donderdag, 18.30, ter plaatse of online.",
    knowledgeSource: "14 pagina's · programmabrochures",
    mailSubject: "Nieuwe aanvraag: Ilse Koster — incompany leiderschapstraining (12 deelnemers)",
    mailBody: "Naam: Ilse Koster (HR-manager)\nTelefoon: 06 24681357\nAanvraag: leiderschapstraining incompany\nDeelnemers: 12\nPeriode: najaar",
  },
  {
    key: "installatie",
    label: "Installatiebedrijf",
    company: "Installatiebedrijf Jansen",
    tagline: "Cv, airco, zonnepanelen en storingen",
    leads: [
      {
        id: 1, name: "Karin Peters", phone: "06 40302010", kind: "Storing cv-ketel",
        summary: "Cv-ketel (Remeha, 2014) geeft foutcode, geen warm water. Spoed.",
        when: "Vandaag, 07:48", status: "nieuw", channel: "chat",
        transcript: [
          { from: "klant", text: "Mijn cv-ketel doet het niet meer." },
          { from: "assistent", text: "Vervelend. Welk merk is de ketel, en staat er een foutcode op het scherm?" },
          { from: "klant", text: "Remeha, code E.34." },
        ],
      },
      {
        id: 2, name: "Dhr. Maas", phone: "06 99887766", kind: "Airco",
        summary: "Wil een airco in de woonkamer (35 m²), vraagt om een indicatie.",
        when: "Gisteren, 21:05", status: "nieuw", channel: "spraak",
        transcript: [{ from: "klant", text: "Wat kost een airco voor mijn woonkamer?" }],
      },
      {
        id: 3, name: "VvE Zonnehof", phone: "06 12345098", kind: "Zonnepanelen",
        summary: "Informeert naar zonnepanelen op een dak van 80 m².",
        when: "Maandag", status: "gebeld", channel: "chat",
        transcript: [{ from: "klant", text: "Hoeveel panelen passen op ons dak?" }],
      },
      {
        id: 4, name: "Anne Bos", phone: "06 77788899", kind: "Onderhoud",
        summary: "Jaarlijks onderhoud cv-ketel, afspraak gepland.",
        when: "Vorige week", status: "gewonnen", channel: "chat",
        transcript: [{ from: "klant", text: "Ik wil onderhoud aan mijn ketel." }],
      },
    ],
    questions: [
      { q: "Mijn cv doet het niet, kunnen jullie komen?", n: 47 },
      { q: "Wat kost een airco?", n: 29 },
      { q: "Wat kost onderhoud?", n: 22 },
      { q: "Werken jullie ook in mijn plaats?", n: 15 },
    ],
    bubbles: ["Mijn cv doet het niet", "Wat kost een airco?", "Onderhoud inplannen"],
    skills: [answers, { key: "price", title: "Prijs berekenen uit je prijslijst", text: "Voorrijkosten, uurtarief en vaste prijzen voor onderhoud." }, request, appointment, handoff, afterHours, { key: "photo", title: "Foto van het probleem of de installatie", text: "Klant stuurt een foto van de ketel of meterkast.", soon: true }],
    defaultOn: ["answers", "price", "request", "appointment", "handoff", "afterHours"],
    requestFields: ["Naam", "Telefoon", "Adres", "Soort installatie", "Merk en type", "Foutcode of klacht", "Spoed"],
    knowledgeNote: "Voorrijkosten € 55.\nUurtarief € 78.\nStoringsdienst ma t/m za 8 tot 20 uur.",
    knowledgeSource: "8 pagina's · 31 prijzen",
    mailSubject: "SPOED: Karin Peters — storing cv-ketel Remeha E.34",
    mailBody: "Naam: Karin Peters\nTelefoon: 06 40302010\nKlacht: geen warm water, Remeha, E.34\nSpoed: ja\nVoorrijkosten: € 55",
  },
];

export const euro = (n: number) => `€ ${n.toLocaleString("nl-NL")}`;
