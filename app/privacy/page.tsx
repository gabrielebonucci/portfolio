import type { Metadata } from "next"
import { GlassTitle } from "@/components/inner/glass-title"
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
    text: "Il sito è ospitato da Vercel. Come ogni servizio di hosting, Vercel registra dati tecnici delle visite (per esempio l'indirizzo IP e il browser) per far funzionare e proteggere le pagine.",
  },
  {
    title: "Cookie e statistiche",
    text: "Il sito non usa cookie di profilazione e non raccoglie statistiche delle visite.",
  },
  {
    title: "Quando mi scrivi",
    text: "Se mi scrivi su WhatsApp o per email, uso i tuoi dati solo per risponderti e non li passo a nessuno.",
  },
]

export default function PrivacyPage() {
  return (
    <main className="wrap pt-36 sm:pt-48">
      <GlassTitle lines={["Privacy"]} />
      <p className="enter mt-8 max-w-xl text-balance text-xl font-medium leading-snug sm:text-2xl">
        Cosa passa da questo sito e dove va, detto semplice.
      </p>
      <div className="pane mt-14 space-y-10 p-7 [--r:clamp(1.75rem,3vw,2.75rem)] sm:mt-20 sm:space-y-14 sm:p-12 lg:p-16">
        {sections.map((s) => (
          <section key={s.title} className="grid gap-x-12 gap-y-3 lg:grid-cols-[5fr_7fr]">
            <h2 className="h-card">{s.title}</h2>
            <p className="max-w-[42rem] text-pretty text-lg font-medium leading-relaxed [overflow-wrap:anywhere] sm:text-xl sm:leading-relaxed">{s.text}</p>
          </section>
        ))}
      </div>
    </main>
  )
}
