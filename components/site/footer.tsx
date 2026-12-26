import Link from "next/link"
import { services } from "@/lib/services"
import { siteConfig } from "@/lib/site-config"
import { WhatsAppButton } from "./whatsapp-button"

const external = { target: "_blank", rel: "noopener noreferrer" } as const

export function Footer() {
  return (
    <footer className="wrap relative overflow-clip pt-24 sm:pt-36">
      <h2 className="h-section lines max-w-5xl">
        <span><span>Hai un&apos;idea in testa?</span></span>
        <span><span>Costruiamola.</span></span>
      </h2>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <WhatsAppButton />
        <a href={`mailto:${siteConfig.email}`} className="btn lens [--r:99px]">
          {siteConfig.email}
        </a>
      </div>
      <ul className="mt-20 flex flex-wrap gap-x-8 gap-y-1 text-lg font-medium">
        {services.map((s) => (
          <li key={s.slug}>
            <Link href={`/servizi/${s.slug}`} className="inline-flex min-h-11 items-center"><span className="link">{s.name}</span></Link>
          </li>
        ))}
      </ul>
      <ul className="mt-2 flex flex-wrap gap-x-8 gap-y-1 text-lg font-medium">
        {[
          ["LinkedIn", siteConfig.linkedin],
          ["GitHub", siteConfig.github],
        ].map(([label, href]) => (
          <li key={label}>
            <a href={href} {...external} className="inline-flex min-h-11 items-center"><span className="link">{label}</span></a>
          </li>
        ))}
        <li>
          <Link href="/privacy" className="inline-flex min-h-11 items-center"><span className="link">Privacy</span></Link>
        </li>
      </ul>
      {/* Giant name, sized in vw so it always fits the width */}
      <p
        aria-hidden="true"
        className="mt-6 -mb-[0.13em] whitespace-nowrap bg-gradient-to-b from-white to-[#7d8bff] bg-clip-text pr-[0.06em] text-center text-[min(12.1vw,11.4rem)] font-extrabold leading-[0.95] tracking-[-0.06em] text-transparent select-none"
      >
        Gabriele Bonucci
      </p>
    </footer>
  )
}
