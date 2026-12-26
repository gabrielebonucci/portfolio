// Works shown on the site, in order. Adding a work = adding an entry here:
// the list, the page and the sitemap are generated from this array.

export const AGENCY_LABEL = "Fatto in agenzia da GraphxStudio"

export interface Work {
  slug: string
  title: string
  // Only when title and tag together would sound odd
  seoTitle?: string
  // One sentence for lists
  line: string
  year: string
  // "own" works get a real screenshot; agency works are told in words only
  kind: "own" | "agency"
  // The big sheets on the home: only the strongest ones
  onHome?: boolean
  // Old look: the page answers at its address, but no list shows it (Gabriele, 25/12/2026)
  unlisted?: boolean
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
    slug: "regia",
    tag: "App per Windows",
    title: "Regia",
    line: "Tutti i miei progetti in una schermata, così la mattina so da dove partire.",
    year: "2026",
    kind: "own",
    onHome: true,
    image: { src: "/lavori/vetro/regia-2.webp", alt: "Regia con dati di esempio: la giornata, le cose che aspettano una risposta e i lavori in corso", width: 2400, height: 1500 },
    problem:
      "Seguo più progetti insieme. A un certo punto la memoria ha detto basta.",
    did: "È un'app per il mio computer, con i lavori in corso, le scadenze, le idee e le cose che aspettano un mio sì. Scrivo un compito, uno strumento AI prepara la bozza e me la ritrovo lì. Pubblicare, inviare e pagare lo faccio sempre io.",
    learned:
      "Mettere tutto in vista è facile. Il difficile è scegliere la prossima cosa da fare e mettere davanti quella.",
    stack: ["Electron", "JavaScript", "Claude Code"],
    withClaudeCode: true,
  },
  {
    slug: "prenota-calcetto",
    tag: "Piattaforma di prenotazione",
    title: "Prenota Calcetto",
    line: "Il campo si prenota dal telefono, senza chat infinite. È online con un campo di prova e cerco il primo gestore.",
    year: "2026",
    kind: "own",
    onHome: true,
    image: { src: "/lavori/vetro/prenota-2.webp", alt: "Prenota Calcetto: sul telefono si sceglie giorno e ora, sul computer la pagina per i gestori dei campi", width: 2400, height: 1500 },
    problem:
      "Chi gestisce un campo da calcetto prende le prenotazioni su WhatsApp. Messaggi a tutte le ore, disdette all'ultimo e quote da rincorrere.",
    did: "Il giocatore apre il link del centro, sceglie giorno e ora ed entra con Google. Paga al campo, come sempre. Il gestore vede le partite del giorno, segna chi ha pagato e gestisce gruppi fissi e chiusure. È online con un campo di prova: nessun centro la usa ancora.",
    learned:
      "Chi gestisce un campo non ha voglia di studiare un programma. Se una cosa si può fare con un tocco in meno, va fatta con un tocco in meno.",
    stack: ["Next.js", "React", "Supabase", "Resend", "Vitest"],
    withClaudeCode: true,
  },
  {
    slug: "barton-ai",
    tag: "Assistente AI per aziende",
    title: "Barton AI",
    line: "Risponde ai dipendenti su ferie e permessi, regolamento alla mano.",
    year: "2026",
    kind: "own",
    image: { src: "/lavori/barton-ai.jpg", alt: "Barton AI: la chat risponde sui giorni di ferie residui e cita il regolamento", width: 1440, height: 900 },
    problem:
      "Caso di studio per un colloquio con un'azienda multi-utility. «Quante ferie mi restano?» lo chiedono tutti, e la risposta cambia da persona a persona.",
    did: "È una chat per dipendenti e ufficio HR. L'AI gira in locale, quindi nessun dato esce dall'azienda. I conti li fa il codice con le regole scritte, e ogni azione passa da ruoli, approvazioni e un registro.",
    learned:
      "Quando c'è di mezzo un contratto, l'AI non può andare a sensazione. Deve leggere i dati veri e seguire regole scritte.",
    stack: ["React", "Node.js", "Express", "SQLite", "Ollama"],
    withClaudeCode: true,
  },
  {
    slug: "motion-design",
    tag: "Video fatti con il codice",
    title: "Motion design",
    line: "Video verticali per i social, montati scrivendo codice.",
    year: "2026",
    kind: "own",
    video: { src: "/lavori/vetro/motion.mp4", poster: "/lavori/vetro/motion.webp", alt: "Un mio video in motion design, senza audio", width: 720, height: 1280 },
    problem:
      "Per farsi notare sui social servono tanti video. Rimontarne uno perché è cambiata una parola fa passare la voglia.",
    did: "Parto da riprese vere o da un'animazione e scrivo in codice tagli, testi e tempi. Il filmato lo produce il computer. Se cambia una frase, cambio una riga e lo rifaccio.",
    learned: "Il ritmo conta più degli effetti. Prima scelgo i tempi, poi animo.",
    stack: ["HTML", "CSS", "JavaScript", "Python", "FFmpeg"],
    withClaudeCode: true,
  },
  {
    slug: "trankiliti-fc",
    tag: "Sito e gestionale",
    title: "Trankiliti FC",
    line: "Il sito della mia squadra di calcio a 7, con i gol segnati in diretta dal telefono.",
    year: "2026",
    kind: "own",
    image: { src: "/lavori/trankiliti-fc.jpg", alt: "Home del sito Trankiliti FC con lo stemma della squadra", width: 1280, height: 800 },
    problem:
      "La mia squadra gioca nella Seven League di Spoleto e non aveva un posto suo per risultati, classifica e rosa. Una squadra seria ha un sito, e pure noi.",
    did: "Sul sito trovi risultati, prossima partita, classifica, rosa e news. Il gestionale si usa dal telefono, anche durante la partita per segnare i gol in diretta. Classifica e statistiche si calcolano da sole.",
    learned: "A bordo campo il telefono si usa con una mano sola. Se ne servono due, ho sbagliato io.",
    stack: ["React", "Vite", "Firebase"],
    withClaudeCode: true,
    liveUrl: "https://trankilitifc-6f7ff.web.app",
  },
  {
    slug: "campetto-dei-trankiliti",
    tag: "Gioco per telefono",
    title: "Campetto dei Trankiliti",
    line: "Un gioco di calcio nato dalla mia squadra. Costruisci lo stadio, metti su la rosa e sfidi gli amici.",
    year: "2026",
    kind: "own",
    image: { src: "/lavori/vetro/campetto-1.webp", alt: "Il Campetto dei Trankiliti: lo stadio pieno e i giocatori in campo", width: 2400, height: 1500 },
    phone: { src: "/lavori/vetro/campetto-telefono-gol.webp", width: 1170, height: 2532 },
    problem:
      "Tra una partita e l'altra volevo qualcosa da fare con la squadra. Doveva aprirsi su ogni telefono, senza installare niente.",
    did: "Costruisci lo stadio, raccogli i giocatori, giochi la partita e sfidi gli amici, con classifica e tornei. Grafica, regole e suoni sono scritti in codice, senza un motore di gioco. A ogni aggiornamento i salvataggi restano validi.",
    learned:
      "Aggiornare un gioco mentre qualcuno ci sta giocando mette ansia. Per questo ogni novità passa dai test, e i progressi non si toccano.",
    stack: ["JavaScript", "Supabase", "Node.js"],
    withClaudeCode: true,
  },
  {
    slug: "web-hospitality",
    tag: "Plugin WordPress",
    title: "Web Hospitality",
    line: "Camere e caparra si prenotano dal sito dell'agriturismo.",
    year: "2026",
    kind: "agency",
    problem: "Un agriturismo ha già il suo sito. Tanto vale che le prenotazioni e le caparre arrivino da lì.",
    did: "È un plugin WordPress con prenotazione e caparra Stripe, calendario delle camere, stagioni, tariffe e offerte. L'ospite ha la sua area e fa il check-in, con l'invio ad Alloggiati Web. Funziona con qualsiasi tema tramite shortcode.",
    learned:
      "Quando entri nel sito di un altro, la prima regola è non rompere niente. La seconda è andarci piano con pagamenti e dati degli ospiti.",
    stack: ["WordPress", "PHP", "Stripe"],
    withClaudeCode: true,
  },
  {
    slug: "gestionale-prenotazioni",
    seoTitle: "Gestionale prenotazioni per agriturismi",
    tag: "Gestionale",
    title: "Gestionale prenotazioni",
    line: "Le prenotazioni di più agriturismi in una sola app.",
    year: "2026",
    kind: "agency",
    problem: "Se segui più agriturismi, ti serve un posto solo dove vedere tutte le prenotazioni.",
    did: "È un prototipo interno per GraphxStudio, con calendario, blocco delle camere e controllo delle doppie prenotazioni. L'ospite prenota dalla sua pagina e lascia la caparra con Stripe. Ci sono tre ruoli (agenzia, staff e ospite) e 190 test automatici.",
    learned:
      "Due famiglie nella stessa camera sono un problema serio. Le regole che non devono mai saltare le proteggo con i test.",
    stack: ["Laravel", "Livewire", "Stripe"],
    withClaudeCode: true,
  },
  {
    slug: "web-beauty",
    tag: "Prenotazioni online",
    title: "Web Beauty",
    line: "L'appuntamento dal parrucchiere o dall'estetista si prende online.",
    year: "2026",
    kind: "agency",
    problem: "Il telefono del salone squilla sempre mentre hai le mani nei capelli di qualcuno.",
    did: "Serve a prenotare online un appuntamento dal parrucchiere, in un centro estetico o in un'attività simile.",
    learned: "Chi prenota ha il telefono in mano e poco tempo. Pochi passaggi, poi basta.",
    stack: [],
    withClaudeCode: true,
  },
  {
    slug: "cruscotto-post-vendita",
    tag: "Strumento AI per officine",
    title: "Cruscotto Post-vendita",
    line: "Trova chi ha il tagliando in scadenza e prepara il messaggio da mandargli.",
    year: "2026",
    kind: "own",
    unlisted: true,
    image: { src: "/lavori/vetro/cruscotto-1.webp", alt: "Cruscotto Post-vendita con dati di esempio: scadenze per sede e ore di officina per settimana", width: 2400, height: 1500 },
    problem:
      "Demo per un'azienda del settore automotive. In officina c'è sempre qualcuno con il tagliando in scadenza, e a chiamarli tutti uno per uno qualcuno te lo dimentichi.",
    did: "Carichi l'elenco clienti e il programma trova chi ha tagliando, revisione o cambio gomme in arrivo. L'AI scrive il messaggio senza vedere mai nomi e targhe: quelli li mette il programma. Prima dell'invio lo legge sempre una persona. I dati sono di esempio e l'invio è simulato.",
    learned:
      "Le date le calcola il codice, perché devono essere giuste. All'AI lascio la parte che le riesce meglio, cioè scrivere.",
    stack: ["React", "Vite", "Node.js", "Express", "Groq", "Ollama"],
    withClaudeCode: true,
  },
]

// The title Google shows: the name alone says nothing to who has never heard it
export function workSeoTitle(w: Work): string {
  return w.seoTitle ?? `${w.title}, ${w.tag[0].toLowerCase()}${w.tag.slice(1)}`
}

export function getWork(slug: string): Work | undefined {
  return works.find((w) => w.slug === slug)
}
