import type { Metadata } from "next"
import Image from "next/image"
import { ArrowUpRight, Download } from "lucide-react"
import { GlassTitle } from "@/components/inner/glass-title"
import motion from "@/components/inner/motion.module.css"
import { Statement } from "@/components/inner/words"
import { WhatsAppButton } from "@/components/site/whatsapp-button"
import { bio, education, experience, languages, outside, skills } from "@/lib/about"
import { ogImage, siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"

const description = "Gabriele Bonucci, sviluppatore full stack freelance di Spoleto. La mia storia, dove ho lavorato, cosa uso e il CV."

export const metadata: Metadata = {
  title: "Chi sono",
  description,
  openGraph: { title: `Chi sono | ${siteConfig.name}`, description, url: `${siteConfig.url}/chi-sono`, type: "profile", images: [ogImage] },
  alternates: { canonical: `${siteConfig.url}/chi-sono` },
}

// The page for recruiters: here technical terms are fine
export default function AboutPage() {
  const [intro, ...story] = bio
  return (
    <main>
      {/* The portrait stands behind a sheet of glass that carries the introduction */}
      <section className="wrap relative flex flex-col pt-24 lg:min-h-svh lg:justify-between lg:pb-14 lg:pt-44">
        <GlassTitle lines={["Chi sono"]} />
        <div className={cn(motion.behind, "mx-auto w-[min(100%,48svh)] max-lg:order-first lg:absolute lg:bottom-0 lg:right-[max(1.25rem,calc((100vw-82rem)/2))] lg:w-[min(50vw,calc(100svh-8rem),50rem)]")}>
          <Image
            src="/gabriele.webp" alt="Gabriele Bonucci, a mezzo busto" width={1200} height={1200} priority sizes="(min-width: 1024px) 50vw, 100vw"
            className="w-full [mask-image:linear-gradient(#000_80%,transparent)]"
          />
        </div>
        <div className="enter pane glow relative z-10 mt-8 p-7 [--r:clamp(1.75rem,3vw,2.75rem)] sm:p-10 lg:mt-24 lg:max-w-[40rem]">
          <p className="text-pretty text-xl font-medium leading-snug sm:text-2xl">{intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={siteConfig.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid max-sm:px-5">
              Scarica il CV <Download aria-hidden="true" className="size-5" strokeWidth={2.4} />
            </a>
            <WhatsAppButton variant="outline" className="max-sm:px-5" text="Ciao Gabriele, ho letto la tua storia sul sito. Ne parliamo?" arrow={false}>Scrivimi</WhatsAppButton>
          </div>
        </div>
      </section>

      <section aria-label="La mia storia" className="wrap pt-28 sm:pt-44" data-dark>
        {story.map((p, i) => (
          <Statement key={p.slice(0, 24)} text={p} className={i > 0 ? "mt-9 sm:mt-14" : undefined} />
        ))}
      </section>

      <section aria-labelledby="esperienza" className="wrap pt-28 sm:pt-44">
        <h2 id="esperienza" className="h-section lines"><span><span>Dove ho lavorato</span></span></h2>
        <ol className="mt-12 sm:mt-16">
          {experience.map((e) => (
            <li key={e.company} className="grid gap-x-12 gap-y-4 border-t border-white/25 py-8 last:border-b sm:py-10 lg:grid-cols-[5fr_7fr]">
              <div>
                <h3 className="h-card">{e.company}</h3>
                <p className="mt-2 text-lg text-fg-soft">{e.period}</p>
              </div>
              <div className="max-w-[44rem]">
                <p className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">{e.role}</p>
                <p className="mt-2 text-pretty text-lg leading-relaxed">{e.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="competenze" className="wrap pt-28 sm:pt-44">
        <div className={cn(motion.flip, "milk rounded-[clamp(1.75rem,3vw,2.75rem)] p-7 shadow-[0_40px_90px_-30px_rgb(2_3_30/.9)] sm:p-12 lg:p-16")}>
          <h2 id="competenze" className="h-section">Cosa uso</h2>
          <dl className="mt-10 grid gap-x-16 gap-y-9 sm:mt-14 md:grid-cols-2">
            {[...skills, { title: "Lingue", items: languages }].map((s) => (
              <div key={s.title}>
                <dt className="text-2xl font-bold leading-tight tracking-[-0.03em] text-blue">{s.title}</dt>
                <dd className="mt-2 text-pretty text-lg font-medium leading-snug">{s.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="formazione" className="wrap pt-28 sm:pt-44">
        <h2 id="formazione" className="h-section lines"><span><span>Dove ho studiato</span></span></h2>
        <ol className="mt-12 grid items-start gap-5 sm:mt-16 lg:grid-cols-12">
          {education.map((e, i) => (
            <li
              key={e.title}
              className={cn(
                "lift p-7 sm:p-10",
                i < 2 && "pane glow relative [--r:clamp(1.75rem,3vw,2.75rem)]",
                i === 0 && "lg:col-span-7", i === 1 && "lg:col-span-5 lg:row-span-2 lg:mt-24", i > 1 && "lg:col-span-7",
              )}
            >
              <h3 className="h-card">{e.school ?? e.title}</h3>
              {e.school && <p className="mt-4 text-xl font-semibold leading-snug tracking-[-0.02em]">{e.title}</p>}
              <p className="mt-2 text-lg text-fg-soft">{e.period}</p>
              {e.text && <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed">{e.text}</p>}
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="fuori" className="wrap grid gap-x-12 gap-y-8 pt-28 sm:pt-44 lg:grid-cols-[5fr_7fr]">
        <h2 id="fuori" className="h-section">Fuori dal lavoro</h2>
        <div className="max-w-[44rem] space-y-6 text-pretty text-xl font-medium leading-snug sm:text-2xl">
          {outside.map((o) => <p key={o.slice(0, 24)}>{o}</p>)}
          <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2">
            <span className="link">{siteConfig.instagramHandle}</span>
            <ArrowUpRight aria-hidden="true" className="size-5" strokeWidth={2.4} />
          </a>
        </div>
      </section>
    </main>
  )
}
