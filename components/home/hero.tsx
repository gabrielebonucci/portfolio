import Image from "next/image"
import Link from "next/link"
import { WhatsAppButton } from "@/components/site/whatsapp-button"

const lines = ["Tu metti l’idea.", "Io la faccio", "funzionare."]

export function Hero() {
  return (
    <section className="wrap relative flex h-svh min-h-fit flex-col justify-end pb-7 pt-24 sm:pb-14 lg:pt-32">
      {/* Narrow screens leave a gap above the title: two works fill it, unless the screen is very short */}
      <div className="enter relative -mt-2 mb-5 min-h-0 flex-1 [@media(max-height:579px)]:hidden lg:hidden">
        <Image
          src="/lavori/vetro/schermi.webp" alt="Prenota Calcetto sul telefono e Regia sul computer" fill loading="eager"
          sizes="(min-width: 1024px) 1px, 100vw" className="scale-[1.06] object-contain object-bottom"
        />
      </div>
      <h1 className="h-hero" data-glass-title>
        {lines.map((line, i) => (
          <span key={line} className="block">
            <span data-glass-line>{line}</span>
            {i < lines.length - 1 && " "}
          </span>
        ))}
      </h1>
      <div className="mt-6 flex flex-col gap-5 sm:mt-10 sm:gap-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
        <p className="enter max-w-xl text-balance text-xl font-medium leading-snug sm:text-2xl">
          Software su misura, app, siti, automazioni e video.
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
