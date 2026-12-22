import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { WhatsAppButton } from "@/components/site/whatsapp-button"
import { WorkVisual } from "@/components/works/work-visual"
import { services } from "@/lib/services"
import { ogImage, siteConfig } from "@/lib/site-config"
import { AGENCY_LABEL, getWork, works } from "@/lib/works"

export const dynamicParams = false

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const work = getWork((await params).slug)
  if (!work) return {}
  const url = `${siteConfig.url}/lavori/${work.slug}`
  return {
    title: work.title,
    description: work.line,
    openGraph: {
      title: `${work.title} | ${siteConfig.name}`,
      description: work.line,
      url,
      type: "article",
      // Own works show their screenshot; agency works (no screenshots) the site's card
      images: [work.image ? { url: work.image.src, width: work.image.width, height: work.image.height, alt: work.image.alt } : ogImage],
    },
    alternates: { canonical: url },
  }
}

const external = { target: "_blank", rel: "noopener noreferrer" } as const

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const work = getWork((await params).slug)
  if (!work) notFound()
  const index = works.indexOf(work)
  const prev = works[(index - 1 + works.length) % works.length]
  const next = works[(index + 1) % works.length]

  const isService = services.some((s) => s.workSlug === work.slug)

  const sections = [
    { title: "Il problema", text: work.problem },
    { title: "Cosa ho fatto", text: work.did },
    { title: "Cosa ho imparato", text: work.learned },
  ]

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-8">
      <section className="pb-12 pt-10 lg:pt-16">
        <p className="mono">
          <Link href="/lavori" className="underline-offset-4 hover:underline">
            Lavori
          </Link>{" "}
          / {String(index + 1).padStart(2, "0")}
        </p>
        <h1 className="mt-6 text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.88] tracking-[-0.045em]">{work.title}</h1>
        <p className="mt-6 max-w-2xl text-xl font-medium leading-snug">{work.line}</p>
        <p className="mono mt-6">
          {work.kind === "agency" ? AGENCY_LABEL : "Progetto mio"} · {work.year}
        </p>
      </section>

      <WorkVisual work={work} size="hero" />
      {work.kind === "agency" && (
        <p className="mt-3 text-sm text-fg-soft">Lavoro fatto in agenzia: lo racconto a parole, senza schermate.</p>
      )}

      <div className="grid gap-x-12 pb-8 pt-16 lg:grid-cols-[1fr_2fr]">
        <div className="mb-10 lg:mb-0">
          <h2 className="mono border-b border-fg pb-3">Tecnologie</h2>
          {work.stack.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {work.stack.map((t) => (
                <li key={t} className="rounded-full border border-fg px-3 py-1 text-sm">
                  {t}
                </li>
              ))}
            </ul>
          )}
          {work.withClaudeCode && <p className="mt-5 text-lg">Sviluppato con Claude Code.</p>}
          {(work.liveUrl || work.repoUrl) && (
            <ul className="mono mt-6 space-y-3">
              {work.liveUrl && (
                <li>
                  <a href={work.liveUrl} {...external} className="underline underline-offset-4">
                    Sito online ↗
                  </a>
                </li>
              )}
              {work.repoUrl && (
                <li>
                  <a href={work.repoUrl} {...external} className="underline underline-offset-4">
                    Codice ↗
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
        <div className="space-y-12">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="mono border-b border-fg pb-3">{s.title}</h2>
              <p className="mt-5 max-w-2xl text-xl leading-relaxed">{s.text}</p>
            </section>
          ))}
        </div>
      </div>

      <nav aria-label="Altri lavori" className="mt-12 grid border-y border-fg sm:grid-cols-2">
        <Link href={`/lavori/${prev.slug}`} className="group block border-b border-fg py-6 sm:border-b-0 sm:border-r sm:pr-6">
          <span className="mono">← Precedente</span>
          <span className="mt-2 block text-2xl font-extrabold tracking-[-0.02em] group-hover:underline">{prev.title}</span>
        </Link>
        <Link href={`/lavori/${next.slug}`} className="group block py-6 sm:pl-6 sm:text-right">
          <span className="mono">Successivo →</span>
          <span className="mt-2 block text-2xl font-extrabold tracking-[-0.02em] group-hover:underline">{next.title}</span>
        </Link>
      </nav>

      <section className="flex flex-col items-start gap-6 py-16 md:flex-row md:items-end md:justify-between">
        {/* "Do you need one?" only for what is really on offer in lib/services.ts */}
        <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
          {isService ? "Ti serve qualcosa di simile?" : "Vuoi sapere come lavoro?"}
        </h2>
        <WhatsAppButton
          text={
            work.kind === "own"
              ? `Ciao Gabriele, ho visto ${work.title} sul tuo sito. Ne parliamo?`
              : "Ciao Gabriele, ho visto i tuoi lavori sul sito. Ne parliamo?"
          }
        />
      </section>
    </main>
  )
}
