import Link from "next/link"
import { siteConfig } from "@/lib/site-config"
import { WhatsAppButton } from "./whatsapp-button"

const external = { target: "_blank", rel: "noopener noreferrer" } as const

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-fg">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pt-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-3xl font-extrabold tracking-tight sm:text-4xl">Raccontami cosa ti serve.</p>
          <ul className="mono mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <li>
              <a href={`mailto:${siteConfig.email}`} className="underline-offset-4 hover:underline">
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a href={siteConfig.linkedin} {...external} className="underline-offset-4 hover:underline">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={siteConfig.github} {...external} className="underline-offset-4 hover:underline">
                GitHub
              </a>
            </li>
            <li>
              <a href={siteConfig.instagram} {...external} className="underline-offset-4 hover:underline">
                {siteConfig.instagramHandle}
              </a>
            </li>
            <li>
              <Link href="/privacy" className="underline-offset-4 hover:underline">
                Privacy
              </Link>
            </li>
          </ul>
        </div>
        <WhatsAppButton className="self-start md:self-auto" />
      </div>
      {/* Giant name: sized in vw so it always fits the width */}
      <p
        aria-hidden="true"
        className="mt-10 whitespace-nowrap px-2 text-center text-[13.4vw] font-extrabold leading-[0.8] tracking-[-0.06em] select-none sm:px-4"
        style={{ marginBottom: "-0.12em" }}
      >
        gabriele bonucci
      </p>
      <p className="sr-only">gabriele bonucci</p>
    </footer>
  )
}
