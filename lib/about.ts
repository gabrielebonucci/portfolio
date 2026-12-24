// Copy for the "Chi sono" page (the page for recruiters). Facts must match Gabriele's LinkedIn profile.
// Skill levels must stay honest: back-end work is "sviluppato con Claude Code".

// The first paragraph stands on the glass beside the portrait
export const bio: [string, ...string[]] = [
  "Sviluppatore full stack freelance, di Spoleto. Collaboro con Digitale Locale, a Foligno: coordino la parte tecnica dei progetti e ne sviluppo una parte.",
  "Vengo dalla meccatronica. Poi un anno e mezzo di data entry, un Master per diventare sviluppatore e il lavoro in agenzia.",
  "Progetto, sviluppo e provo tutto prima di metterlo online. Uso l'AI per andare più veloce, ma il codice lo leggo sempre.",
]

export const skills: { title: string; items: string }[] = [
  { title: "Front-end", items: "JavaScript, React, HTML, CSS, Vite, responsive design" },
  { title: "WordPress e hosting", items: "Temi e plugin, manutenzione e sicurezza, Plesk, cPanel, DNS, SEO" },
  { title: "Sviluppo con l'AI", items: "Claude Code, n8n, API dei modelli AI (Groq), modelli in locale con Ollama" },
  { title: "Progetti sviluppati con Claude Code", items: "Node.js, Express, PHP, Laravel, Firebase, Stripe" },
  { title: "Strumenti", items: "Git, GitHub, MySQL (livello base), Vercel, Photoshop, Canva" },
]

export const experience: { role: string; company: string; period: string; text: string }[] = [
  {
    role: "Full Stack Developer",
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
    title: "Diploma Tecnico Superiore in Automazione e Sistemi Meccatronici",
    school: "ITS Umbria Academy",
    period: "nov 2021 - nov 2023",
    text: "1800 ore, di cui 800 di tirocinio in azienda. Voto 95/100.",
  },
  {
    title: "Diploma di Istituto Tecnico",
    period: "2015 - 2020",
  },
]

export const languages = "Italiano (madrelingua), Inglese (B2)"

export const outside: string[] = [
  "Nel weekend faccio l'assistente arbitrale AIA-FIGC. Ti abitua a decidere in fretta.",
  "Un Bug al Giorno: brevi video animati su Instagram e TikTok, sugli errori di chi sviluppa.",
]
