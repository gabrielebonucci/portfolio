import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { GlassTitle } from "@/components/inner/glass-title"
import { WorkSheet } from "@/components/inner/work-sheet"
import { ogImage, siteConfig } from "@/lib/site-config"
import { works } from "@/lib/works"

const description = "Software, app, giochi e video fatti da Gabriele Bonucci, sviluppatore full stack freelance."

export const metadata: Metadata = {
  title: "Lavori: app, siti e software su misura",
  description,
  openGraph: { title: `Lavori | ${siteConfig.name}`, description, url: `${siteConfig.url}/lavori`, type: "website", images: [ogImage] },
  alternates: { canonical: `${siteConfig.url}/lavori` },
}

export default function WorksPage() {
  const own = works.filter((w) => w.kind === "own" && !w.unlisted)
  const agency = works.filter((w) => w.kind === "agency")
  return (
    <main>
      <section className="wrap pt-36 sm:pt-48">
        <GlassTitle lines={["Lavori"]} />
        <p className="enter mt-8 max-w-xl text-balance text-xl font-medium leading-snug sm:text-2xl">
          C&apos;è un gestionale, un gioco, un&apos;app per Windows. Per ognuno ti dico perché l&apos;ho fatto e cosa ci ho capito.
        </p>
      </section>

      <section aria-label="Progetti miei" className="wrap pt-14 sm:pt-20">
        <ul className="grid gap-5 md:grid-cols-12">
          {own.map((w, i) => (
            <WorkSheet key={w.slug} work={w} index={i} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="agenzia" className="wrap pt-28 sm:pt-44">
        <h2 id="agenzia" className="h-section lines">
          <span><span>In agenzia,</span></span>
          <span><span>da GraphxStudio.</span></span>
        </h2>
        <p className="mt-7 max-w-xl text-lg font-medium leading-snug sm:text-xl">
          Ci ho lavorato da agosto a dicembre 2026. Le schermate non sono mie da mostrare, quindi te li racconto e basta.
        </p>
        <ul className="mt-12 sm:mt-16">
          {agency.map((w) => (
            <li key={w.slug} className="border-t border-white/25 last:border-b">
              <Link href={`/lavori/${w.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-7 lg:grid-cols-[1fr_1fr_auto]">
                <h3 className="h-card transition-transform duration-500 ease-(--ease) group-hover:translate-x-3">{w.title}</h3>
                <p className="row-start-2 text-lg leading-snug text-fg-soft lg:row-start-auto">{w.line}</p>
                <ArrowUpRight aria-hidden="true" className="size-7 transition-transform duration-500 ease-(--ease) group-hover:-translate-y-1 group-hover:translate-x-1 max-lg:row-span-2 max-lg:row-start-1 max-lg:col-start-2" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
