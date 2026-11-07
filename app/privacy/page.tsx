import type { Metadata } from "next"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Privacy",
  description: "Quali dati passano da questo sito e dove vanno.",
  alternates: { canonical: `${siteConfig.url}/privacy` },
}

const sections = [
  {
    title: "Chi gestisce il sito",
    text: `Questo sito è di ${siteConfig.name}, ${siteConfig.location}. Per qualsiasi domanda sui dati puoi scrivere a ${siteConfig.email}.`,
  },
  {
    title: "Dove gira il sito",
    text: "Il sito è ospitato da Netlify. Come ogni servizio di hosting, Netlify registra dati tecnici delle visite (per esempio l'indirizzo IP e il browser) per far funzionare e proteggere le pagine.",
  },
  {
    title: "Cookie e statistiche",
    text: "Il sito non usa cookie di profilazione e non raccoglie statistiche delle visite. La demo ricorda nel tuo browser solo quanti messaggi hai mandato oggi, per rispettare il limite giornaliero.",
  },
  {
    title: "La demo dell'assistente",
    text: "La chat del Bar Gelsomino è una demo con un locale inventato. I messaggi che scrivi vengono mandati a Groq, il servizio che genera le risposte con l'AI, e il sito non li salva. Le prenotazioni sono simulate: non arrivano a nessuno. Per questo nella demo non scrivere dati personali.",
  },
  {
    title: "Quando mi scrivi",
    text: "Se mi scrivi su WhatsApp o per email, uso i tuoi dati solo per risponderti e non li passo a nessuno.",
  },
]

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-10 sm:px-8 lg:pt-16">
      <h1 className="text-[clamp(3rem,9vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">Privacy</h1>
      <p className="mt-6 text-xl font-medium leading-snug">Cosa passa da questo sito e dove va, detto semplice.</p>
      <div className="mt-14 space-y-10">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="mono border-b border-fg pb-3">{s.title}</h2>
            <p className="mt-4 text-lg leading-relaxed">{s.text}</p>
          </section>
        ))}
      </div>
    </main>
  )
}
