// The three services, in the order they appear on the site.
// Copy is written the way a bar owner talks: no technical terms here.

export type ServiceSlug = "assistente-whatsapp" | "automazioni" | "prenota-calcetto"

export interface Step {
  title: string
  text: string
}

export interface Service {
  slug: ServiceSlug
  number: "01" | "02" | "03"
  name: string
  // One sentence for the home list
  line: string
  // The problem, as the owner would say it
  problem: string
  steps: [Step, Step, Step]
  // The live demo, or a work page that shows the service in action
  proof: { kind: "demo" } | { kind: "work"; workSlug: string }
  faq: { q: string; a: string }[]
  // Pre-filled WhatsApp message for this service
  whatsappText: string
}

export const services: Service[] = [
  {
    slug: "assistente-whatsapp",
    number: "01",
    name: "Assistente WhatsApp",
    line: "Risponde ai clienti e prende prenotazioni, anche alle 23:40.",
    problem:
      "Il telefono vibra tutto il giorno: «siete aperti?», «cosa c'è oggi?», «avete posto stasera?». E tu intanto stai lavorando.",
    steps: [
      {
        title: "Mi racconti come lavori",
        text: "Orari, menu, prezzi, come prendi le prenotazioni. Bastano una chiacchierata e le informazioni che già dai ai clienti.",
      },
      {
        title: "Preparo l'assistente",
        text: "Risponde solo con le informazioni della tua attività. Se non sa una cosa non la inventa: lo dice e lascia la parola a te.",
      },
      {
        title: "Ti arrivano le prenotazioni",
        text: "Quando un cliente prenota, ti arriva un avviso per email, sul calendario o su WhatsApp. Scegli tu come.",
      },
    ],
    proof: { kind: "demo" },
    faq: [
      {
        q: "Posso tenere il mio numero?",
        a: "Sì, il numero resta quello di sempre: i clienti continuano a scriverti dove ti scrivono oggi. Il resto lo decidiamo insieme.",
      },
      {
        q: "E se un cliente chiede una cosa che l'assistente non sa?",
        a: "Non inventa: dice che non lo sa e ti lascia la conversazione. Puoi sempre rispondere tu, quando vuoi.",
      },
      {
        q: "Devo saper usare il computer?",
        a: "No. Una volta acceso, l'assistente lavora da solo. Se cambiano orari o menu me lo dici e lo aggiorno io.",
      },
      {
        q: "Funziona per la mia attività?",
        a: "Se i clienti ti fanno spesso le stesse domande, probabilmente sì. Raccontami come lavori e ti dico con sincerità se ha senso.",
      },
    ],
    whatsappText: "Ciao Gabriele, mi interessa l'assistente WhatsApp per la mia attività.",
  },
  {
    slug: "automazioni",
    number: "02",
    name: "Automazioni",
    line: "Preventivi, Excel, email: li fa l'AI al posto tuo.",
    problem:
      "Ogni settimana copi gli stessi dati da un foglio all'altro, riscrivi le stesse email e rifai gli stessi conti. È tempo tolto al tuo lavoro vero.",
    steps: [
      {
        title: "Mi fai vedere cosa ripeti",
        text: "Un foglio Excel, le email, i preventivi: mi mostri il lavoro di tutti i giorni e scegliamo insieme cosa togliere di mezzo.",
      },
      {
        title: "Lo faccio fare all'AI",
        text: "I conti e le regole li fa il programma, che non si distrae. I testi e i riassunti li scrive l'AI.",
      },
      {
        title: "Tu controlli e decidi",
        text: "Prima che parta qualcosa lo vedi tu: puoi correggere, approvare o cambiare idea.",
      },
    ],
    proof: { kind: "work", workSlug: "cruscotto-post-vendita" },
    faq: [
      {
        q: "Che lavori si possono automatizzare?",
        a: "Quelli che fai sempre allo stesso modo: preventivi, riepiloghi, promemoria ai clienti, dati da spostare tra file e programmi.",
      },
      {
        q: "I dati dei miei clienti finiscono all'AI?",
        a: "Si può evitare. Nel Cruscotto Post-vendita, per esempio, l'AI scrive solo il testo del messaggio e i nomi li inserisce il programma. Ne parliamo caso per caso.",
      },
      {
        q: "Devo cambiare i programmi che uso?",
        a: "Di solito no: si parte da quello che usi già, come Excel o la tua email.",
      },
    ],
    whatsappText: "Ciao Gabriele, vorrei togliermi un po' di lavoro ripetitivo. Ne parliamo?",
  },
  {
    slug: "prenota-calcetto",
    number: "03",
    name: "Prenota Calcetto",
    line: "Il campo si prenota da solo, senza chat infinite.",
    problem:
      "Le prenotazioni arrivano su WhatsApp a tutte le ore, qualcuno disdice all'ultimo e alla fine devi rincorrere chi non ha pagato la sua quota.",
    steps: [
      {
        title: "Il giocatore apre il link del centro",
        text: "Vede i campi liberi, sceglie giorno e ora ed entra con il suo account Google.",
      },
      {
        title: "Prenota senza scriverti",
        text: "La prenotazione ti arriva subito. Si paga al campo, come sempre.",
      },
      {
        title: "Tu vedi tutto in una pagina",
        text: "Le partite del giorno, chi ha pagato, i gruppi fissi e le chiusure. Le regole, come le disdette, le decidi tu.",
      },
    ],
    proof: { kind: "work", workSlug: "prenota-calcetto" },
    faq: [
      {
        q: "È già in uso?",
        a: "È in prova con il primo centro sportivo, e lo sto migliorando insieme a chi lo usa ogni giorno.",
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
