import Link from "next/link"
import { MetalLogo } from "@/components/effects/metal-logo"
import { WhatsAppButton } from "@/components/site/whatsapp-button"

const lines = ["Costruisco", "piattaforme e", "soluzioni AI."]

export function Hero() {
  return (
    <section className="wrap relative flex min-h-svh flex-col justify-end pb-10 pt-32 sm:pb-14">
      <MetalLogo className="pointer-events-none mb-6 aspect-[13/11] w-[min(46vw,26svh)] lg:absolute lg:right-(--edge) lg:top-[24svh] lg:mb-0 lg:w-[min(27vw,46svh)]" />
      <h1 className="h-hero" data-glass-title>
        {lines.map((line, i) => (
          <span key={line} className="block">
            <span data-glass-line>{line}</span>
            {i < lines.length - 1 && " "}
          </span>
        ))}
      </h1>
      <div className="mt-10 flex flex-col gap-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
        <p className="enter max-w-xl text-balance text-xl font-medium leading-snug sm:text-2xl">
          Dall&apos;idea al lancio: progetto, sviluppo, provo e metto online.
        </p>
        <div className="enter flex flex-wrap gap-3" style={{ "--i": 2 } as React.CSSProperties}>
          <WhatsAppButton />
          <Link href="/lavori" className="btn lens [--r:99px]">
            Guarda i lavori
          </Link>
        </div>
      </div>
    </section>
  )
}
