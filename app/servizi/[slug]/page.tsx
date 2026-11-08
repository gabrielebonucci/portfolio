import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { LiveDemo } from "@/components/demo/live-demo"
import { WhatsAppButton } from "@/components/site/whatsapp-button"
import { WorkVisual } from "@/components/works/work-visual"
import { getService, services } from "@/lib/services"
import { ogImage, siteConfig } from "@/lib/site-config"
import { getWork } from "@/lib/works"

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = getService((await params).slug)
  if (!service) return {}
  const url = `${siteConfig.url}/servizi/${service.slug}`
  return {
    title: service.name,
    description: service.line,
    openGraph: { title: `${service.name} | ${siteConfig.name}`, description: service.line, url, type: "website", images: [ogImage] },
    alternates: { canonical: url },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug)
  if (!service) notFound()
  const work = service.proof.kind === "work" ? getWork(service.proof.workSlug) : undefined

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-8">
      {/* 1. The problem, as the owner would say it */}
      <section className="pb-16 pt-10 lg:pt-16">
        <p className="mono">
          {service.number} · {service.name}
        </p>
        <h1 className="mt-6 max-w-5xl text-[clamp(2.4rem,6vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
          {service.problem}
        </h1>
        <p className="mt-8 max-w-xl text-xl font-medium leading-snug">{service.line}</p>
      </section>

      {/* 2. How it works */}
      <section aria-labelledby="come-funziona" className="pb-20">
        <h2 id="come-funziona" className="mono border-b border-fg pb-3">
          Come funziona
        </h2>
        <ol className="grid md:grid-cols-3">
          {service.steps.map((step, i) => (
            <li key={step.title} className="border-b border-fg py-8 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2 text-lg leading-snug">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 3. The proof */}
      <section aria-labelledby="prova" className="pb-20">
        <h2 id="prova" className="mono border-b border-fg pb-3">
          {service.proof.kind === "demo" ? "Provalo adesso" : "Un esempio"}
        </h2>
        {service.proof.kind === "demo" ? (
          <div className="grid gap-12 pt-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div className="max-w-md space-y-4 text-lg leading-snug">
              <p>
                Questo è l&apos;assistente di un bar inventato, il Bar Gelsomino. Chiedigli gli orari, il menu o prenota un
                tavolo: risponde come risponderebbe ai tuoi clienti.
              </p>
              <p className="text-fg-soft">La prenotazione è simulata: ti mostra cosa arriverebbe al titolare, ma non salva niente.</p>
            </div>
            <LiveDemo />
          </div>
        ) : (
          work && (
            <Link href={`/lavori/${work.slug}`} className="group mt-8 grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
              <WorkVisual work={work} size="hero" />
              <span>
                <span className="block text-3xl font-extrabold tracking-[-0.02em] underline-offset-4 group-hover:underline">
                  {work.title}
                </span>
                <span className="mt-3 block text-lg leading-snug">{work.line}</span>
                <span className="mono mt-5 inline-block">Guarda il lavoro →</span>
              </span>
            </Link>
          )
        )}
      </section>

      {/* 4. FAQ */}
      <section aria-labelledby="domande" className="pb-20">
        <h2 id="domande" className="mono border-b border-fg pb-3">
          Domande frequenti
        </h2>
        <div>
          {service.faq.map((item) => (
            <details key={item.q} className="group border-b border-fg">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-bold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-lg leading-snug">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 5. Talk about it */}
      <section className="flex flex-col items-start gap-6 border-t-2 border-fg py-16 md:flex-row md:items-end md:justify-between">
        <h2 className="text-[clamp(2.4rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
          Parliamone su WhatsApp
        </h2>
        <WhatsAppButton text={service.whatsappText} />
      </section>
    </main>
  )
}
