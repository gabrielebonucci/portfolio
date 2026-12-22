// Works shown on the site, in order. Adding a work = adding an entry here:
// the list, the page and the sitemap are generated from this array.

export const AGENCY_LABEL = "Fatto in agenzia da GraphxStudio"

export interface Work {
  slug: string
  title: string
  // One sentence for lists
  line: string
  year: string
  // "own" works get a real screenshot; agency works are told in words only
  kind: "own" | "agency"
  // Screenshot in /public, e.g. "/lavori/barton-ai.jpg"
  image?: { src: string; alt: string; width: number; height: number }
  problem: string
  did: string
  learned: string
  stack: string[]
  withClaudeCode: boolean
  liveUrl?: string
  // Only public repositories: agency and most own code is private
  repoUrl?: string
}

export const works: Work[] = [
  {
    slug: "cruscotto-post-vendita",
    title: "Cruscotto Post-vendita",
    line: "Richiami per tagliandi e revisioni scritti dall'AI e controllati da una persona.",
    year: "2026",
    kind: "own",
    image: { src: "/lavori/cruscotto-post-vendita.jpg", alt: "Cruscotto Post-vendita: scadenze per sede e ore di officina per settimana, con dati di esempio", width: 1440, height: 900 },
    problem:
      "Demo per un'azienda del settore automotive. Un'officina ha tanti clienti con tagliando, revisione o cambio gomme in scadenza, e richiamarli uno per uno a mano porta via tempo: molti se ne dimenticano.",
    did: "Si importa l'elenco clienti dell'officina, un file CSV come quello che esce dal gestionale. Il programma calcola chi ha una scadenza vicina con regole fisse e testate. L'AI scrive il messaggio di richiamo come testo-modello: nomi, targhe e date li inserisce il programma, così l'AI non vede mai i dati dei clienti. Prima dell'invio una persona controlla sempre il testo. I dati sono di esempio e l'invio è simulato.",
    learned:
      "Dividere bene i compiti: le date le calcola il codice, perché devono essere giuste, e all'AI resta la scrittura. E far funzionare la demo anche senza internet, con un modello in locale di riserva.",
    stack: ["React", "Vite", "Node.js", "Express", "Groq", "Ollama"],
    withClaudeCode: true,
  },
  {
    slug: "prenota-calcetto",
    title: "Prenota Calcetto",
    line: "Prenotazioni dei campi da calcetto. È online con un campo di prova e cerco il primo gestore.",
    year: "2026",
    kind: "own",
    image: { src: "/lavori/prenota-calcetto.jpg", alt: "Prenota Calcetto con dati di esempio: a sinistra gli orari liberi per il giocatore, a destra la serata del gestore con chi ha pagato", width: 1440, height: 900 },
    problem:
      "I gestori dei campi da calcetto prendono le prenotazioni su WhatsApp: messaggi a tutte le ore, disdette all'ultimo minuto e quote dei giocatori da rincorrere.",
    did: "Un'app web. Il giocatore apre il link del centro, sceglie giorno e ora ed entra con Google; paga al campo, come sempre. Il gestore vede le prenotazioni del giorno, segna i pagamenti e gestisce gruppi fissi e chiusure, con regole che decide lui. È online con un campo di prova: nessun centro la usa ancora.",
    learned:
      "Partire dai problemi veri di chi gestisce un campo e tenere l'interfaccia semplicissima. E scrivere i test prima del codice, anche per le regole del database.",
    stack: ["Next.js", "React", "Supabase", "Resend", "Vitest"],
    withClaudeCode: true,
  },
  {
    slug: "barton-ai",
    title: "Barton AI",
    line: "Assistente HR con un modello AI in locale: risponde su ferie e permessi citando il regolamento.",
    year: "2026",
    kind: "own",
    image: { src: "/lavori/barton-ai.jpg", alt: "Barton AI: la chat risponde sui giorni di ferie residui e cita il regolamento", width: 1440, height: 900 },
    problem:
      "Caso di studio preparato per un colloquio con un'azienda multi-utility. Le domande su ferie, permessi e smart working occupano gli uffici HR, e la risposta dipende dai dati del singolo dipendente e dal regolamento interno.",
    did: "Un assistente in chat per dipendenti e HR. Il modello gira in locale con Ollama, quindi nessun dato dei dipendenti esce dall'azienda. Non calcola niente da solo: agisce solo tramite funzioni che applicano le regole, con ruoli, approvazioni e registro delle azioni.",
    learned:
      "Un chatbot generico non basta quando le risposte toccano il contratto: l'AI deve leggere i dati veri e restare dentro regole scritte nel codice.",
    stack: ["React", "Node.js", "Express", "SQLite", "Ollama"],
    withClaudeCode: true,
  },
  {
    slug: "web-hospitality",
    title: "Web Hospitality",
    line: "Plugin WordPress per agriturismi e B&B, con prenotazione e caparra online.",
    year: "2026",
    kind: "agency",
    problem: "Agriturismi e B&B vogliono ricevere prenotazioni e caparre direttamente dal proprio sito.",
    did: "Un plugin per i siti di agriturismi e B&B: modulo di prenotazione con caparra Stripe, calendario camere, stagioni e tariffe, offerte, area ospite e check-in con invio ad Alloggiati Web. Funziona con qualsiasi tema tramite shortcode.",
    learned:
      "Lavorare dentro WordPress senza rompere i temi dei clienti, e trattare con attenzione pagamenti e dati degli ospiti.",
    stack: ["WordPress", "PHP", "Stripe"],
    withClaudeCode: true,
  },
  {
    slug: "gestionale-prenotazioni",
    title: "Gestionale prenotazioni",
    line: "Una sola app per gestire le prenotazioni di più agriturismi.",
    year: "2026",
    kind: "agency",
    problem: "Un'agenzia che segue più agriturismi ha bisogno di un posto unico dove gestire tutte le prenotazioni.",
    did: "Prototipo interno per GraphxStudio: calendario prenotazioni, blocchi camera e controllo delle doppie prenotazioni, pagina di prenotazione per l'ospite e caparra con Stripe. Tre ruoli (agenzia, staff, ospite) e 190 test automatici.",
    learned:
      "Usare Laravel con Claude Code e proteggere con i test le regole che non devono mai saltare, come le doppie prenotazioni.",
    stack: ["Laravel", "Livewire", "Stripe"],
    withClaudeCode: true,
  },
  {
    slug: "web-beauty",
    title: "Web Beauty",
    line: "Prenotazione online degli appuntamenti per parrucchieri, centri estetici e saloni.",
    year: "2026",
    kind: "agency",
    problem: "Parrucchieri e centri estetici ricevono gli appuntamenti al telefono, spesso mentre stanno lavorando.",
    did: "Tool per prenotare online un appuntamento in un salone di parrucchieri, un centro estetico o un'attività simile.",
    learned: "Pensare la prenotazione dal punto di vista di chi prenota dal telefono, in pochi passaggi.",
    stack: [],
    withClaudeCode: true,
  },
  {
    slug: "trankiliti-fc",
    title: "Trankiliti FC",
    line: "Sito e gestionale da telefono per la mia squadra di calcio a 7.",
    year: "2026",
    kind: "own",
    image: { src: "/lavori/trankiliti-fc.jpg", alt: "Home del sito Trankiliti FC con lo stemma della squadra", width: 1280, height: 800 },
    problem:
      "La mia squadra nella Seven League di Spoleto non aveva un posto unico per risultati, classifica, rosa e news.",
    did: "Il sito della squadra: risultati, prossima partita, classifica, rosa e news. Il gestionale si usa dal telefono, anche durante la partita per segnare i gol in diretta, e classifica e statistiche si calcolano da sole.",
    learned: "Progettare prima di tutto per il telefono: il gestionale si usa a bordo campo, con una mano sola.",
    stack: ["React", "Vite", "Firebase"],
    withClaudeCode: true,
    liveUrl: "https://trankilitifc-6f7ff.web.app",
  },
]

export function getWork(slug: string): Work | undefined {
  return works.find((w) => w.slug === slug)
}
