import type { Metadata } from "next"
import { WorkRow } from "@/components/works/work-row"
import { ogImage, siteConfig } from "@/lib/site-config"
import { works } from "@/lib/works"

const description =
  "Lavori di Gabriele Bonucci: automazioni con l'AI, prenotazioni online e strumenti web, fatti da solo o in agenzia."

export const metadata: Metadata = {
  title: "Lavori",
  description,
  openGraph: { title: `Lavori | ${siteConfig.name}`, description, url: `${siteConfig.url}/lavori`, type: "website", images: [ogImage] },
  alternates: { canonical: `${siteConfig.url}/lavori` },
}

export default function WorksPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-8 lg:pt-16">
      <h1 className="text-[clamp(3.4rem,10vw,8rem)] font-extrabold leading-[0.86] tracking-[-0.045em]">Lavori</h1>
      <p className="mt-6 max-w-xl text-xl font-medium leading-snug">
        Progetti miei e progetti fatti in agenzia. Per ognuno: il problema, cosa ho fatto e cosa ho imparato.
      </p>
      <div className="mono mt-14 flex justify-between border-b border-fg pb-3">
        <span>Progetto</span>
        <span>{works.length} lavori</span>
      </div>
      <ul>
        {works.map((w, i) => (
          <WorkRow key={w.slug} work={w} index={i} />
        ))}
      </ul>
    </main>
  )
}
