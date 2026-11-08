import type { Metadata } from "next"
import Image from "next/image"
import { WhatsAppButton } from "@/components/site/whatsapp-button"
import { bio, education, experience, languages, outside, skills } from "@/lib/about"
import { ogImage, siteConfig } from "@/lib/site-config"

const description =
  "Gabriele Bonucci, junior web developer di Spoleto: esperienza in GraphxStudio, formazione, competenze e CV."

export const metadata: Metadata = {
  title: "Chi sono",
  description,
  openGraph: { title: `Chi sono | ${siteConfig.name}`, description, url: `${siteConfig.url}/chi-sono`, type: "profile", images: [ogImage] },
  alternates: { canonical: `${siteConfig.url}/chi-sono` },
}

// The page for recruiters: here technical terms are fine
export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-8 lg:pt-16">
      <section className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <h1 className="text-[clamp(3.4rem,10vw,8rem)] font-extrabold leading-[0.86] tracking-[-0.045em]">Chi sono</h1>
          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed">
            {bio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={siteConfig.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-fg px-6 py-3 font-semibold text-blue"
            >
              Scarica il CV
            </a>
            <WhatsAppButton variant="outline" />
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl border-2 border-fg bg-deep">
          <Image
            src="/developer-portrait.jpg"
            alt="Ritratto di Gabriele Bonucci"
            fill
            sizes="(min-width: 1024px) 384px, 90vw"
            className="object-cover"
            priority
          />
        </div>
      </section>

      <section aria-labelledby="competenze" className="mt-24">
        <h2 id="competenze" className="mono border-b border-fg pb-3">
          Cosa uso
        </h2>
        <dl>
          {skills.map((s) => (
            <div key={s.title} className="grid gap-1 border-b border-fg py-5 md:grid-cols-[1fr_2fr]">
              <dt className="text-xl font-extrabold tracking-[-0.02em]">{s.title}</dt>
              <dd className="text-lg">{s.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="esperienza" className="mt-20">
        <h2 id="esperienza" className="mono border-b border-fg pb-3">
          Esperienza
        </h2>
        <ol>
          {experience.map((e) => (
            <li key={e.company} className="grid gap-2 border-b border-fg py-6 md:grid-cols-[1fr_2fr]">
              <div>
                <p className="text-2xl font-extrabold tracking-[-0.02em]">{e.company}</p>
                <p className="mono mt-1">{e.period}</p>
              </div>
              <div>
                <p className="text-lg font-semibold">{e.role}</p>
                <p className="mt-1 text-lg">{e.text}</p>
                {e.points && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-fg-soft marker:text-fg">
                    {e.points.map((p) => (
                      <li key={p.slice(0, 24)}>{p}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="formazione" className="mt-20">
        <h2 id="formazione" className="mono border-b border-fg pb-3">
          Formazione
        </h2>
        <ol>
          {education.map((e) => (
            <li key={e.title} className="grid gap-2 border-b border-fg py-6 md:grid-cols-[1fr_2fr]">
              <div>
                {e.school && <p className="text-2xl font-extrabold tracking-[-0.02em]">{e.school}</p>}
                <p className="mono mt-1">{e.period}</p>
              </div>
              <div>
                <p className="text-lg font-semibold">{e.title}</p>
                {e.text && <p className="mt-1 text-lg">{e.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20 grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="mono border-b border-fg pb-3">Lingue</h2>
          <p className="mt-5 text-lg">{languages}</p>
        </div>
        <div>
          <h2 className="mono border-b border-fg pb-3">Fuori dal lavoro</h2>
          <ul className="mt-5 space-y-3 text-lg">
            {outside.map((o) => (
              <li key={o.slice(0, 24)}>{o}</li>
            ))}
            <li>
              <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                {siteConfig.instagramHandle} su Instagram
              </a>
            </li>
          </ul>
        </div>
      </section>
    </main>
  )
}
