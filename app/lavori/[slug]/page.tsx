import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import { GlassTitle, titleLines } from "@/components/inner/glass-title"
import motion from "@/components/inner/motion.module.css"
import { TileCalendar } from "@/components/inner/tile-calendar"
import { Statement, WholeWords } from "@/components/inner/words"
import { Dive, Screen, Tall } from "@/components/inner/work-media"
import { ZoomLink } from "@/components/inner/zoom-link"
import { services } from "@/lib/services"
import { ogImage, siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"
import { breadcrumbs } from "@/lib/structured-data"
import { AGENCY_LABEL, getWork, works, workSeoTitle, type Work } from "@/lib/works"

export const dynamicParams = false

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const work = getWork((await params).slug)
  if (!work) return {}
  const url = `${siteConfig.url}/lavori/${work.slug}`
  // Chat apps do not show .webp previews reliably: those works use the site's card
  const shot = work.image && /\.(jpe?g|png)$/.test(work.image.src) ? work.image : undefined
  return {
    title: workSeoTitle(work),
    robots: work.unlisted ? { index: false, follow: true } : undefined,
    description: work.line,
    openGraph: {
      title: `${workSeoTitle(work)} | ${siteConfig.name}`,
      description: work.line,
      url,
      type: "article",
      images: [shot ? { url: shot.src, width: shot.width, height: shot.height, alt: shot.alt } : ogImage],
    },
    alternates: { canonical: url },
  }
}

const external = { target: "_blank", rel: "noopener noreferrer" } as const

function Intro({ work }: { work: Work }) {
  return (
    <div className="enter">
      <p className="max-w-xl text-balance text-xl font-medium leading-snug sm:text-2xl">{work.line}</p>
      <p className="mt-4 text-lg text-fg-soft">
        {work.kind === "agency" ? AGENCY_LABEL : work.tag}, {work.year}
      </p>
      {(work.liveUrl || work.repoUrl) && (
        <p className="mt-7 flex flex-wrap gap-3">
          {work.liveUrl && (
            <a href={work.liveUrl} {...external} className="btn btn-solid">
              Apri il sito <ArrowUpRight aria-hidden="true" className="size-5" strokeWidth={2.4} />
            </a>
          )}
          {work.repoUrl && <a href={work.repoUrl} {...external} className="btn lens [--r:99px]">Guarda il codice</a>}
        </p>
      )}
    </div>
  )
}

function Opening({ work }: { work: Work }) {
  // A wide screenshot goes under the title; a video or the calendar beside it
  if (work.image && !work.video)
    return (
      <section className="wrap pt-36 sm:pt-44">
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[auto_minmax(0,26rem)] lg:items-end lg:justify-between">
          <GlassTitle lines={titleLines(work.title)} />
          <Intro work={work} />
        </div>
        <div className="mt-14 sm:mt-20"><Dive work={work} /></div>
      </section>
    )
  return (
    <section className="wrap grid items-center gap-x-12 gap-y-14 pb-4 pt-36 lg:min-h-svh lg:grid-cols-[minmax(0,1fr)_auto] lg:pt-28">
      <div>
        <GlassTitle lines={titleLines(work.title, 10)} />
        <div className="mt-8 lg:mt-12"><Intro work={work} /></div>
      </div>
      {work.video ? (
        <Tall work={work} className="mx-auto w-[min(72vw,21rem)] lg:w-[min(27vw,calc((100svh-11rem)*.5625))]" />
      ) : (
        <TileCalendar slug={work.slug} className="w-full max-w-[34rem] lg:w-[36vw]" />
      )}
    </section>
  )
}

function NextWork({ work }: { work: Work }) {
  const tall = Boolean(work.video)
  return (
    <section className="wrap pt-24 sm:pt-40">
      <ZoomLink
        slug={work.slug}
        className="lift pane glow relative group grid overflow-clip [--r:clamp(1.75rem,3vw,2.75rem)] lg:min-h-[34rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
      >
        <div className="flex flex-col p-7 sm:p-12 lg:p-14">
          <h2 className="h-section"><WholeWords text={work.title} /></h2>
          <p className="mt-6 max-w-md text-lg font-medium leading-snug sm:text-xl">{work.line}</p>
          <span className="mt-8 inline-flex items-center gap-2 self-start text-lg font-semibold lg:mt-auto">
            <span className="link">Vai al prossimo lavoro</span>
            <ArrowUpRight aria-hidden="true" className="size-5 transition-transform duration-500 ease-(--ease) group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={2.4} />
          </span>
        </div>
        {tall ? (
          <Tall work={work} className="mx-auto -mb-24 mt-4 w-[min(62%,19rem)] lg:mt-14" />
        ) : work.image ? (
          <Screen work={work} sizes="(min-width: 1024px) 60vw, 92vw" className="-mr-10 ml-7 -mb-6 sm:ml-12 lg:-mr-40 lg:-mb-16 lg:ml-0 lg:mt-14" />
        ) : (
          <TileCalendar slug={work.slug} className="mx-7 mb-7 sm:mx-12 sm:mb-12 lg:m-14 lg:ml-0 lg:self-center" />
        )}
      </ZoomLink>
    </section>
  )
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const work = getWork((await params).slug)
  if (!work) notFound()
  // Own works lead to own works: the agency ones are reached from the bottom of /lavori
  const others = work.kind === "own" ? works.filter((w) => w.kind === "own" && !w.unlisted) : works.filter((w) => !w.unlisted)
  const next = others[(others.indexOf(work) + 1) % others.length]
  const service = services.find((s) => s.slug === work.slug)
  const tools = work.stack.filter((t) => t !== "Claude Code")

  return (
    <main data-work={work.slug}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs(["Lavori", "/lavori"], [work.title, `/lavori/${work.slug}`])) }}
      />
      <Opening work={work} />

      <section aria-labelledby="problema" className="wrap pt-28 sm:pt-44" data-dark>
        <h2 id="problema" className="h-card">Perché l&apos;ho fatto</h2>
        <Statement text={work.problem} className="mt-6" />
      </section>

      <section className="wrap grid gap-5 pt-20 sm:pt-28 lg:grid-cols-12">
        <div className="lift pane glow relative p-7 [--r:clamp(1.75rem,3vw,2.75rem)] sm:p-12 lg:col-span-8 lg:p-14">
          <h2 className="h-card">Cosa fa</h2>
          <p className="mt-6 max-w-[42rem] text-pretty text-lg font-medium leading-relaxed sm:text-xl sm:leading-relaxed">{work.did}</p>
          {service && (
            <Link href={`/servizi/${service.slug}`} className="btn lens mt-9 whitespace-normal text-center [--r:99px]">
              Gestisci un campo? Ecco come funziona
            </Link>
          )}
        </div>
        <div className="lift p-7 sm:p-12 lg:col-span-4 lg:self-end lg:p-10">
          <h2 className="h-card">Fatto con</h2>
          {tools.length > 0 && (
            <ul className="mt-5 text-2xl font-semibold leading-snug tracking-[-0.02em]">
              {tools.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
          {work.withClaudeCode && <p className="mt-5 text-lg text-fg-soft">Sviluppato con Claude Code.</p>}
        </div>
        <div className={cn(motion.flip, "milk rounded-[clamp(1.75rem,3vw,2.75rem)] p-7 shadow-[0_40px_90px_-30px_rgb(2_3_30/.9)] sm:p-12 lg:col-span-9 lg:col-start-4 lg:p-14")}>
          <h2 className="h-card">Cosa ci ho capito</h2>
          <p className="mt-6 max-w-[46rem] text-pretty text-xl font-medium leading-snug sm:text-2xl">{work.learned}</p>
        </div>
      </section>

      <NextWork work={next} />
    </main>
  )
}
