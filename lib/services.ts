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
  // One sentence for the home list
  line: string
  // The problem, as the owner would say it
  problem: string
  steps: [Step, Step, Step]
  // The work page that shows the service in action
  workSlug: string
  faq: { q: string; a: string }[]
  // Pre-filled WhatsApp message for this service
  whatsappText: string
}

export const services: Service[] = [
  {
    slug: "prenota-calcetto",
    number: "01",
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
        text: "La prenotazione la vedi subito nella tua pagina. Si paga al campo, come sempre.",
      },
      {
        title: "Tu vedi tutto in una pagina",
        text: "Le partite del giorno, chi ha pagato, i gruppi fissi e le chiusure. Le regole, come le disdette, le decidi tu.",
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
