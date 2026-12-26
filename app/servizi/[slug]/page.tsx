import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight, Plus } from "lucide-react"
import { GlassTitle, titleLines } from "@/components/inner/glass-title"
import { Statement } from "@/components/inner/words"
import { Screen } from "@/components/inner/work-media"
import { WhatsAppButton } from "@/components/site/whatsapp-button"
import { getService, services } from "@/lib/services"
import { ogImage, siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"
import { breadcrumbs, generateServiceStructuredData } from "@/lib/structured-data"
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
    title: service.seo.title,
    description: service.seo.description,
    openGraph: { title: `${service.seo.title} | ${siteConfig.name}`, description: service.seo.description, url, type: "website", images: [ogImage] },
    alternates: { canonical: url },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug)
  if (!service) notFound()
  const work = getWork(service.workSlug)
  const others = (service.alsoSee ?? []).flatMap((s) => getWork(s) ?? [])
  const structuredData = [generateServiceStructuredData(service), breadcrumbs([service.name, `/servizi/${service.slug}`])]

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="wrap flex min-h-[88svh] flex-col justify-end pt-36 sm:min-h-svh sm:pb-14">
        <GlassTitle lines={service.lines ?? titleLines(service.name)} />
        <div className="mt-8 flex flex-col gap-8 lg:mt-12 lg:flex-row lg:items-end lg:justify-between">
          <p className="enter max-w-xl text-balance text-xl font-medium leading-snug sm:text-2xl">{service.line}</p>
          <div className="enter">
            <WhatsAppButton text={service.whatsappText}>Parliamone su WhatsApp</WhatsAppButton>
          </div>
        </div>
      </section>

      {/* The problem, as the owner would say it */}
      <section aria-labelledby="problema" className="wrap pt-28 sm:pt-44" data-dark>
        <h2 id="problema" className="h-card">Il problema</h2>
        <Statement text={service.problem} className="mt-6" />
      </section>

      {service.examples && (
        <section aria-labelledby="esempi" className="wrap grid gap-x-14 gap-y-10 pt-28 sm:pt-44 lg:grid-cols-[4fr_8fr]">
          <h2 id="esempi" className="h-section">Cosa posso farti</h2>
          <ul>
            {service.examples.map((e) => (
              <li key={e.title} className="grid gap-x-10 gap-y-3 border-t border-white/25 py-7 last:border-b sm:grid-cols-2 sm:py-9">
                <h3 className="h-card">{e.title}</h3>
                <p className="text-pretty text-lg font-medium leading-snug sm:text-xl">{e.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="come-funziona" className="wrap pt-28 sm:pt-44">
        <h2 id="come-funziona" className="h-section lines"><span><span>{service.examples ? "Come lavoriamo" : "Come funziona"}</span></span></h2>
        {/* Three steps, one lower than the other */}
        <ol className="mt-12 grid items-start gap-5 sm:mt-16 lg:grid-cols-3">
          {service.steps.map((step, i) => (
            <li key={step.title} className={cn("lift pane glow relative p-7 [--r:clamp(1.75rem,3vw,2.75rem)] sm:p-10", i === 1 && "lg:mt-16", i === 2 && "lg:mt-32")}>
              <span aria-hidden="true" className="block text-[clamp(4rem,7vw,6.5rem)] font-extrabold leading-[0.8] tracking-[-0.05em]">{i + 1}</span>
              <h3 className="h-card mt-10 lg:mt-20">{step.title}</h3>
              <p className="mt-4 text-pretty text-lg font-medium leading-snug">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {work && (
        <section aria-labelledby="prova" className="wrap grid items-center gap-x-14 gap-y-12 pt-28 sm:pt-44 lg:grid-cols-[4fr_8fr]">
          <div>
            <h2 id="prova" className="h-section">{service.examples ? "Un esempio" : <>Ecco com&apos;è</>}</h2>
            {service.examples && <p className="h-card mt-8">{work.title}</p>}
            <p className="mt-6 max-w-md text-pretty text-lg font-medium leading-snug sm:text-xl">{work.line}</p>
            <Link href={`/lavori/${work.slug}`} className="btn lens mt-8 [--r:99px]">
              Come l&apos;ho fatta <ArrowUpRight aria-hidden="true" className="size-5" strokeWidth={2.4} />
            </Link>
            {others.length > 0 && (
              <p className="mt-8 text-lg font-medium leading-relaxed">
                Guarda anche{" "}
                {others.map((w, i) => (
                  <span key={w.slug}>
                    {i > 0 && (i === others.length - 1 ? " e " : ", ")}
                    <Link href={`/lavori/${w.slug}`} className="inline-flex min-h-11 items-center"><span className="link">{w.title}</span></Link>
                  </span>
                ))}
              </p>
            )}
          </div>
          <Screen work={work} sizes="(min-width: 1024px) 60vw, 92vw" />
        </section>
      )}

      <section aria-labelledby="domande" className="wrap grid gap-x-14 gap-y-10 pt-28 sm:pt-44 lg:grid-cols-[4fr_8fr]">
        <h2 id="domande" className="h-section">Domande</h2>
        <div className="space-y-4">
          {service.faq.map((item) => (
            <details key={item.q} className="pane group [--r:1.75rem]">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 rounded-[1.75rem] p-6 text-xl font-semibold leading-snug tracking-[-0.02em] sm:px-8 sm:text-2xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus aria-hidden="true" className="size-6 shrink-0 transition-transform duration-500 ease-(--ease) group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl px-6 pb-7 text-pretty text-lg font-medium leading-snug sm:px-8">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  )
}
