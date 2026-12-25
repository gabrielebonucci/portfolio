// Copy for the "Chi sono" page (the page for recruiters). Facts must match Gabriele's LinkedIn profile.
// The list of tools lives only in the CV. Back-end work must stay honest: it is "sviluppato con Claude Code".

// The first paragraph stands on the glass beside the portrait
export const bio: [string, ...string[]] = [
  "Sono uno sviluppatore full stack freelance. Con Digitale Locale, a Foligno, coordino la parte tecnica dei progetti e una parte la sviluppo io.",
  "Per un anno e mezzo ho compilato schede prodotto a mano. Poi ho fatto un Master per diventare sviluppatore e ho lavorato in agenzia.",
  "Uso l'AI per andare più veloce, ma il codice lo leggo sempre. Online va solo quello che ho provato.",
]

export const experience: { role: string; company: string; period: string; text: string }[] = [
  {
    role: "Coordinatore tecnico e Full Stack Developer",
    company: "Freelance",
    period: "dic 2026 - oggi",
    text: "Applicazioni web, automazioni e strumenti che usano l'AI. Collaboro con Digitale Locale.",
  },
  {
    role: "Junior Web & Software Developer",
    company: "GraphxStudio",
    period: "ago 2026 - dic 2026",
    text: "Ho seguito circa 30 siti WordPress, tra hosting, sicurezza e SEO. Con Claude Code ho sviluppato strumenti di prenotazione per agriturismi e saloni.",
  },
  {
    role: "Data Entry Specialist",
    company: "AgriEuro",
    period: "ott 2023 - mar 2025",
    text: "Dati di prodotto e catalogo outlet di un e-commerce di macchine agricole.",
  },
  {
    role: "Junior Web Designer (stage)",
    company: "Very Important Web",
    period: "gen - giu 2023",
    text: "Grafiche e interfacce per aziende clienti, secondo il Material Design.",
  },
]

export const education: { title: string; school?: string; period: string; text?: string }[] = [
  {
    title: "Master in Web Development (Full Stack)",
    school: "Boolean",
    period: "lug 2025 - giu 2026",
    text: "600 ore a tempo pieno, con JavaScript e React al centro. Certificazione AI Coding Upskilling ad agosto 2026.",
  },
  {
    title: "Diploma ITS in Automazione e sistemi",
    school: "ITS Umbria Academy",
    period: "nov 2021 - nov 2023",
    text: "1800 ore, di cui 800 di tirocinio in azienda. Voto 95/100.",
  },
  {
    title: "Diploma di Istituto Tecnico",
    period: "2015 - 2020",
  },
]

export const outside: string[] = [
  "Nel weekend faccio il guardalinee, assistente arbitrale AIA-FIGC. Alle lamentele sono abituato, quindi scrivimi tranquillo.",
]
