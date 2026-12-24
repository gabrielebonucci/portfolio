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
  // The big sheets on the home: only the strongest ones
  onHome?: boolean
  // Screenshot in /public, e.g. "/lavori/barton-ai.jpg"
  image?: { src: string; alt: string; width: number; height: number }
  problem: string
  did: string
  learned: string
  stack: string[]
  withClaudeCode: boolean
  // What it is, in two or three words
  tag: string
  // Extra pictures for the big sheets of the home
  phone?: { src: string; width: number; height: number }
  video?: { src: string; poster: string; alt: string; width: number; height: number }
  liveUrl?: string
  // Only public repositories: agency and most own code is private
  repoUrl?: string
}

export const works: Work[] = [
  {
    slug: "cruscotto-post-vendita",
    tag: "Strumento AI per officine",
    title: "Cruscotto Post-vendita",
    line: "Richiami per tagliandi e revisioni scritti dall'AI e controllati da una persona.",
    year: "2026",
    kind: "own",
    onHome: true,
    image: { src: "/lavori/vetro/cruscotto-1.webp", alt: "Cruscotto Post-vendita con dati di esempio: scadenze per sede e ore di officina per settimana", width: 2400, height: 1500 },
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
    tag: "Piattaforma di prenotazione",
    title: "Prenota Calcetto",
    line: "Prenotazioni dei campi da calcetto. È online con un campo di prova e cerco il primo gestore.",
    year: "2026",
    kind: "own",
    onHome: true,
    image: { src: "/lavori/vetro/prenota-1.webp", alt: "Prenota Calcetto: la pagina per i gestori dei campi", width: 2400, height: 1500 },
    problem:
      "I gestori dei campi da calcetto prendono le prenotazioni su WhatsApp: messaggi a tutte le ore, disdette all'ultimo minuto e quote dei giocatori da rincorrere.",
    did: "Un'app web. Il giocatore apre il link del centro, sceglie giorno e ora ed entra con Google; paga al campo, come sempre. Il gestore vede le prenotazioni del giorno, segna i pagamenti e gestisce gruppi fissi e chiusure, con regole che decide lui. È online con un campo di prova: nessun centro la usa ancora.",
    learned:
      "Partire dai problemi veri di chi gestisce un campo e tenere l'interfaccia semplicissima. E scrivere i test prima del codice, anche per le regole del database.",
    stack: ["Next.js", "React", "Supabase", "Resend", "Vitest"],
    withClaudeCode: true,
  },
  {
    slug: "regia",
    tag: "App per Windows",
    title: "Regia",
    line: "Una sala di controllo per il lavoro: progetti, compiti e cose da decidere in un posto solo.",
    year: "2026",
    kind: "own",
    onHome: true,
    image: { src: "/lavori/vetro/regia-1.webp", alt: "Regia con dati di esempio: i lavori in corso, il campo per dare un compito e le cose da decidere", width: 2400, height: 1500 },
    problem:
      "Seguo più progetti insieme, e tenere a mente a che punto è ognuno e cosa aspetta una mia decisione non era più possibile.",
    did: "Un'app per il mio computer. Mostra i lavori divisi per contesto, le scadenze, le idee e le cose che aspettano me. Scrivo un compito, uno strumento AI prepara la bozza e il risultato torna nell'app. Pubblicare, inviare e pagare restano azioni mie.",
    learned:
      "Una buona schermata non mostra tutto: mostra la prossima cosa da fare.",
    stack: ["Electron", "JavaScript", "Claude Code"],
    withClaudeCode: true,
  },
  {
    slug: "barton-ai",
    tag: "Assistente AI per aziende",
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
    slug: "motion-design",
    tag: "Video fatti con il codice",
    title: "Motion design",
    line: "Animazioni e video per i social scritti come si scrive un sito, fotogramma per fotogramma.",
    year: "2026",
    kind: "own",
    video: { src: "/lavori/vetro/motion.mp4", poster: "/lavori/vetro/motion.webp", alt: "Un mio video in motion design, senza audio", width: 720, height: 1280 },
    problem:
      "Un prodotto nuovo va anche raccontato. Un video a settimana fatto a mano costa ore, e cambiare una parola vuol dire rimontarlo.",
    did: "Scrivo i video come pagine web: testi, tempi e movimenti sono codice, e il computer produce il filmato finito. Per cambiare una frase o un formato basta modificare una riga e rifarlo.",
    learned: "Il ritmo conta più degli effetti: prima si scelgono i tempi, poi si anima.",
    stack: ["HTML", "CSS", "JavaScript", "FFmpeg"],
    withClaudeCode: true,
  },
  {
    slug: "trankiliti-fc",
    tag: "Sito e gestionale",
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
  {
    slug: "campetto-dei-trankiliti",
    tag: "Gioco per telefono",
    title: "Campetto dei Trankiliti",
    line: "Un gioco gestionale di calcio nato dalla mia squadra, che si gioca dal browser.",
    year: "2026",
    kind: "own",
    image: { src: "/lavori/vetro/campetto-1.webp", alt: "Il Campetto dei Trankiliti: lo stadio pieno e i giocatori in campo", width: 2400, height: 1500 },
    phone: { src: "/lavori/vetro/campetto-telefono-gol.webp", width: 1170, height: 2532 },
    problem:
      "Volevo dare alla mia squadra di calcio a 7 qualcosa di suo da fare insieme tra una partita e l'altra, che funzionasse su ogni telefono senza installare niente.",
    did: "Si costruisce lo stadio, si raccolgono i giocatori, si gioca la partita e ci si sfida con gli amici, con classifica e tornei. Grafica, regole e suoni sono fatti in codice, senza un motore di gioco. I salvataggi restano validi a ogni aggiornamento.",
    learned:
      "Aggiornare un gioco mentre altri ci giocano: ogni novità passa dai test automatici, e i progressi di nessuno si possono perdere.",
    stack: ["JavaScript", "Supabase", "Node.js"],
    withClaudeCode: true,
  },
  {
    slug: "web-hospitality",
    tag: "Plugin WordPress",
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
    tag: "Gestionale",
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
    tag: "Prenotazioni online",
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
]

export function getWork(slug: string): Work | undefined {
  return works.find((w) => w.slug === slug)
}
