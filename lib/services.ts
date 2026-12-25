// The services, in the order they appear on the site.
// Copy is written the way the owner of a sports centre talks: no technical terms here.
// The CV service is not here: it has its own site, see cvService in lib/site-config.ts.

export interface Step {
  title: string
  text: string
}

export interface Service {
  slug: string
  number: string
  name: string
  // The rows of the title, when the name should not break before its last word
  lines?: string[]
  // What Google shows: what people search for, and where
  seo: { title: string; description: string }
  // The sentence under the title
  line: string
  // The problem, as the owner would say it
  problem: string
  // What he can make, for the services made to measure
  examples?: Step[]
  steps: [Step, Step, Step]
  // The work page that shows the service in action
  workSlug: string
  // Other works to look at
  alsoSee?: string[]
  faq: { q: string; a: string }[]
  // Pre-filled WhatsApp message for this service
  whatsappText: string
}

export const services: Service[] = [
  {
    slug: "software-su-misura",
    number: "01",
    name: "Software su misura",
    lines: ["Software", "su misura"],
    seo: {
      title: "Software su misura in Umbria",
      description:
        "Gestionali, prenotazioni e programmi fatti sul tuo modo di lavorare. Se quello che ti serve non esiste, lo costruisco. Sono a Spoleto, in Umbria.",
    },
    line: "Il programma lo adatto io a come lavori tu. Sono a Spoleto, in Umbria.",
    problem:
      "Un foglio Excel per i clienti, uno per i lavori, il resto su WhatsApp e a memoria. Finché un giorno qualcosa salta.",
    examples: [
      { title: "Un gestionale solo tuo", text: "Clienti, lavori e scadenze nello stesso posto. Con i campi che usi tu e senza i cento che non userai mai." },
      { title: "Un programma per l'ufficio", text: "Si apre sul computer e ti dice cosa c'è da fare oggi. Come Regia, che ho fatto per me." },
      { title: "Prenotazioni e calendari", text: "Camere, campi o appuntamenti. Se un posto è preso, è preso: niente doppioni." },
      { title: "L'idea strana che hai da anni", text: "Raccontamela. Male che va, ci facciamo due risate." },
    ],
    steps: [
      { title: "Mi fai vedere come lavori", text: "Anche il foglio Excel di cui ti vergogni. Da lì capisco cosa ti fa perdere tempo." },
      { title: "Provi una prima versione", text: "Piccola, ma che funziona. La usi e mi dici cosa non va." },
      { title: "La finiamo insieme", text: "Aggiungo quello che manca e tolgo quello che non serve." },
    ],
    workSlug: "regia",
    alsoSee: ["gestionale-prenotazioni", "prenota-calcetto"],
    faq: [
      { q: "Non so spiegarlo in termini tecnici. È un problema?", a: "No, meglio così. Tu raccontami la giornata, a tradurla in un programma ci penso io." },
      { q: "Posso partire da una cosa piccola?", a: "Sì, e te lo consiglio. Si parte dal pezzo che ti fa perdere più tempo, il resto si aggiunge dopo." },
      { q: "Usi l'intelligenza artificiale per programmare?", a: "Sì, per andare più veloce. Il codice però lo leggo sempre, e online va solo quello che ho provato." },
    ],
    whatsappText: "Ciao Gabriele, mi serve un software su misura. Ti racconto come lavoro adesso.",
  },
  {
    slug: "siti-e-app",
    number: "02",
    name: "Siti web e app",
    lines: ["Siti web", "e app"],
    seo: {
      title: "Siti web e app a Spoleto e in Umbria",
      description:
        "Siti e app su misura per attività di Spoleto, Foligno e tutta l'Umbria. Si leggono bene dal telefono e parli direttamente con chi li fa.",
    },
    line: "Per attività di Spoleto, Foligno e tutta l'Umbria. Parli direttamente con chi li fa, cioè io.",
    problem:
      "Ti cercano dal telefono e trovano un sito di dieci anni fa, con gli orari sbagliati. Oppure non trovano niente.",
    examples: [
      { title: "Il sito della tua attività", text: "Chi sei, cosa fai, gli orari giusti e un tasto per scriverti." },
      { title: "La pagina per un lancio", text: "Una pagina sola, per un prodotto nuovo o un evento da riempire." },
      { title: "L'app con prenotazioni e pagamenti", text: "Il cliente entra, sceglie e prenota. Si apre dal browser, senza scaricare niente." },
      { title: "Il sito che hai già", text: "Lo aggiorno o lo rifaccio. Va bene anche se è in WordPress." },
    ],
    steps: [
      { title: "Mi racconti cosa ti serve", text: "Basta un messaggio su WhatsApp. Se hai già un sito, mandami il link." },
      { title: "Vedi il sito prima che sia online", text: "Lo apri dal tuo telefono e mi dici cosa cambiare." },
      { title: "Lo pubblichiamo", text: "Con il tuo indirizzo e preparato perché Google lo legga bene." },
    ],
    workSlug: "prenota-calcetto",
    alsoSee: ["web-hospitality", "web-beauty", "trankiliti-fc"],
    faq: [
      { q: "Quanto costa un sito?", a: "Dipende da cosa deve fare. Raccontami l'idea e il prezzo te lo dico prima di iniziare." },
      { q: "Arrivo primo su Google?", a: "Non lo prometto, e diffida di chi lo fa. Preparo il sito perché Google lo capisca, poi contano anche tempo, recensioni e concorrenza." },
      { q: "Hai già lavorato con WordPress?", a: "Sì. In agenzia ho seguito circa 30 siti WordPress, tra hosting, sicurezza e SEO." },
      { q: "L'app va scaricata dallo store?", a: "Di solito no. Si apre dal browser del telefono e basta il link." },
    ],
    whatsappText: "Ciao Gabriele, vorrei un sito o un'app per la mia attività.",
  },
  {
    slug: "automazioni-ai",
    number: "03",
    name: "Automazioni e AI",
    lines: ["Automazioni", "e AI"],
    seo: {
      title: "Automazioni e AI per aziende in Umbria",
      description:
        "Messaggi già scritti, dati che si copiano da soli, risposte prese dai tuoi documenti. Automazioni su misura per piccole aziende, da Spoleto.",
    },
    line: "Le cose noiose le fa il computer. Tu controlli e dai l'ok.",
    problem:
      "Ogni settimana riscrivi gli stessi messaggi e copi gli stessi dati da una parte all'altra. Sempre di venerdì sera, chissà perché.",
    examples: [
      { title: "Messaggi ai clienti", text: "Promemoria e conferme li trovi già scritti. Tu li leggi e li mandi." },
      { title: "Dati da copiare", text: "Dalla mail al foglio Excel, dal modulo al gestionale. Senza riscriverli a mano." },
      { title: "Risposte dai tuoi documenti", text: "Fai una domanda e l'AI cerca la risposta nei tuoi listini, manuali o regolamenti." },
      { title: "Il riepilogo della mattina", text: "Cosa scade oggi e cosa è rimasto fermo, prima del caffè." },
    ],
    steps: [
      { title: "Scegliamo un lavoro noioso", text: "Uno solo, quello che ti pesa di più. Me lo fai vedere passo per passo." },
      { title: "Lo proviamo su casi veri", text: "Tu lo fai come sempre, il computer lo fa accanto. Se sbaglia, lo correggo." },
      { title: "Poi va da sola", text: "Quando ti fidi tu. Le cose delicate aspettano sempre il tuo ok." },
    ],
    workSlug: "barton-ai",
    alsoSee: ["regia"],
    faq: [
      { q: "L'AI scrive ai miei clienti da sola?", a: "Solo se lo vuoi tu. Di base prepara il messaggio e aspetta che lo legga una persona." },
      { q: "Dove finiscono i miei dati?", a: "Lo decidiamo prima di iniziare. Si può anche tenere tutto in azienda: con Barton AI l'ho fatto, l'AI gira in locale." },
      { q: "Devo cambiare i programmi che uso?", a: "Di solito no. Prima guardo se quelli che hai si possono collegare." },
    ],
    whatsappText: "Ciao Gabriele, c'è un lavoro che rifaccio ogni settimana e vorrei automatizzarlo.",
  },
  {
    slug: "prenota-calcetto",
    number: "04",
    name: "Prenota Calcetto",
    seo: {
      title: "Prenotazione campi da calcetto online",
      description:
        "Per chi gestisce campi da calcetto: i giocatori prenotano dal telefono e tu vedi partite, pagamenti e gruppi fissi in una pagina.",
    },
    line: "I giocatori prenotano il campo dal telefono e tu la sera guardi la partita.",
    problem:
      "Le prenotazioni arrivano su WhatsApp a tutte le ore. Uno disdice all'ultimo, un altro la quota te la deve ancora.",
    steps: [
      {
        title: "Il giocatore apre il link del centro",
        text: "Vede i campi liberi, sceglie giorno e ora ed entra con il suo account Google.",
      },
      {
        title: "Prenota senza scriverti",
        text: "La prenotazione la vedi subito nella tua pagina. Si paga al campo, come sempre.",
      },
      {
        title: "Tu vedi tutto in una pagina",
        text: "Le partite del giorno, chi ha pagato, i gruppi fissi e le chiusure. Orari e prezzi li decidi tu.",
      },
    ],
    workSlug: "prenota-calcetto",
    faq: [
      {
        q: "È già in uso?",
        a: "Non ancora. È online con un campo di prova e cerco il primo gestore.",
      },
      {
        q: "I giocatori devono pagare online?",
        a: "No: si paga al campo, come fanno già.",
      },
      {
        q: "Serve un'app da scaricare?",
        a: "No, funziona dal browser del telefono: basta il link del centro.",
      },
    ],
    whatsappText: "Ciao Gabriele, gestisco un centro sportivo e mi interessa Prenota Calcetto.",
  },
]

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}
