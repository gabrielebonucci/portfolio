import Image from "next/image"
import Link from "next/link"
import { KineticTitle } from "@/components/motion/kinetic-title"
import { Marquee } from "@/components/motion/marquee"
import { PhoneStage } from "@/components/motion/phone-stage"
import { ServiceList } from "@/components/services/service-list"
import { WhatsAppButton } from "@/components/site/whatsapp-button"
import { WorkRow } from "@/components/works/work-row"
import { siteConfig } from "@/lib/site-config"
import { generatePersonStructuredData, generateWebsiteStructuredData } from "@/lib/structured-data"
import { works } from "@/lib/works"

export default function Home() {
  const structuredData = [generateWebsiteStructuredData(siteConfig.url), generatePersonStructuredData()]

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section className="mx-auto grid max-w-7xl gap-14 px-4 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pt-16">
        <div>
          <KineticTitle lines={["Junior", "web", "developer."]} className="text-[clamp(3.4rem,9.5vw,8rem)]" />
          <p className="mt-7 max-w-md text-xl font-medium leading-snug">
            Sono di Spoleto e lavoro con Claude Code, un&apos;AI che aiuta a scrivere codice: le decisioni e i controlli restano miei.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton text="Ciao Gabriele, ho visto il tuo sito. Ne parliamo?" />
            <Link
              href="/lavori"
              className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-fg px-6 py-3 text-base font-semibold"
            >
              Guarda i lavori
            </Link>
          </div>
        </div>
        <div>
          <PhoneStage>
            <div className="h-full bg-white pt-10">
              <Image
                src="/lavori/prenota-calcetto-telefono.png"
                alt="Prenota Calcetto sul telefono: il giocatore sceglie giorno, campo e orario libero"
                width={750}
                height={1000}
                className="w-full"
                priority
              />
            </div>
          </PhoneStage>
          <p className="mx-auto mt-8 max-w-[320px] text-center text-sm text-fg-soft">
            Prenota Calcetto, la mia app per prenotare i campi. Qui vedi il campo di prova.
          </p>
        </div>
      </section>

      <Marquee items={works.filter((w) => w.kind === "own").map((w) => w.title)} />

      <ServiceList />

      <section aria-labelledby="lavori-title" className="mx-auto max-w-7xl px-4 pb-24 sm:px-8">
        <div className="mono flex justify-between border-b border-fg pb-3">
          <h2 id="lavori-title">Lavori</h2>
          <span>{works.length} progetti</span>
        </div>
        <ul>
          {works.map((w, i) => (
            <WorkRow key={w.slug} work={w} index={i} />
          ))}
        </ul>
      </section>
    </main>
  )
}
