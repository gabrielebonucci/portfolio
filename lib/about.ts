// Copy for the "Chi sono" page (the page for recruiters).
// Skill levels must stay honest: back-end work is "sviluppato con Claude Code".

export const bio: string[] = [
  "Sono un junior web developer di Spoleto. Da agosto 2026 lavoro da GraphxStudio, un'agenzia di Umbertide: sviluppo siti e strumenti web per i clienti e seguo la manutenzione di circa 30 siti WordPress.",
  "Lavoro ogni giorno con Claude Code. Mi aiuta a progettare e scrivere codice più in fretta, ma le decisioni e i controlli restano miei: leggo quello che produce, scrivo i test e verifico prima di mettere online. Così in agenzia ho costruito un plugin di prenotazioni e un gestionale in Laravel.",
  "Vengo dalla meccatronica (ITS Umbria Academy) e dal web design, e mi sono formato come sviluppatore con il Master full-time di Boolean. Nel weekend arbitro partite di calcio: si impara a decidere in fretta e con calma.",
]

export const skills: { title: string; items: string }[] = [
  { title: "Front-end", items: "JavaScript, React, HTML, CSS, Vite, responsive design" },
  { title: "WordPress e hosting", items: "Temi e plugin, manutenzione e sicurezza, Plesk, cPanel, DNS, SEO" },
  { title: "Sviluppo con l'AI", items: "Claude Code, n8n, API dei modelli AI (Groq), modelli in locale con Ollama" },
  { title: "Progetti sviluppati con Claude Code", items: "Node.js, Express, PHP, Laravel, Firebase, Stripe" },
  { title: "Strumenti", items: "Git, GitHub, MySQL (livello base), Vercel, Photoshop, Canva" },
]

export const experience: { role: string; company: string; period: string; text: string; points?: string[] }[] = [
  {
    role: "Junior Web & Software Developer",
    company: "GraphxStudio",
    period: "ago 2026 - oggi",
    text: "Siti, plugin e gestionali per i clienti dell'agenzia.",
    points: [
      "Sviluppo siti e strumenti web per i clienti, dalla progettazione alla messa online.",
      "Plugin WordPress di prenotazioni per agriturismi e B&B, tool di prenotazione appuntamenti per saloni (Web Beauty) e prototipo di gestionale prenotazioni in Laravel, sviluppati con Claude Code.",
      "Manutenzione e sicurezza di circa 30 siti WordPress; hosting, domini, DNS e SSL su Plesk e cPanel.",
      "SEO on-page con Google Search Console, email marketing con Mailchimp, automazioni con WP-CLI e strumenti di IA.",
    ],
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
    text: "600 ore full-time: HTML, CSS, JavaScript, React, Node.js, Express, MySQL. Certificazione AI Coding Upskilling (ago 2026).",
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
  "Arbitro e assistente arbitrale AIA-FIGC dal 2018.",
  "Un Bug al Giorno: brevi video animati in 3D su Instagram e TikTok, in cui racconto errori e buone abitudini dello sviluppo con Claude Code.",
]
