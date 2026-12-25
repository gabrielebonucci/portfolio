import Image from "next/image"
import Link from "next/link"

export function About() {
  return (
    <section aria-labelledby="chi-sono" className="wrap pt-32 sm:pt-48">
      <div className="lift pane relative grid overflow-clip [--r:clamp(1.75rem,3vw,2.75rem)] lg:min-h-[42rem] lg:grid-cols-2">
        <div className="relative z-10 flex flex-col justify-center p-7 sm:p-12 lg:p-16">
          <h2 id="chi-sono" className="h-section">Ciao, sono Gabriele.</h2>
          <p className="mt-7 max-w-lg text-lg font-medium leading-snug sm:text-xl">
            Per un anno e mezzo ho compilato schede prodotto a mano. Adesso i lavori così li faccio fare al computer.
          </p>
          <p className="mt-5 max-w-lg text-lg font-medium leading-snug sm:text-xl">
            Sono uno sviluppatore full stack freelance e coordino la parte tecnica dei progetti di Digitale Locale, a Foligno.
          </p>
          <p className="mt-5 max-w-lg text-lg font-medium leading-snug sm:text-xl">
            Nel weekend faccio il guardalinee, quindi alle lamentele sono abituato. Scrivimi tranquillo.
          </p>
          <Link href="/chi-sono" className="btn lens mt-10 self-start [--r:99px]">La mia storia e il CV</Link>
        </div>
        <div className="relative min-h-[88vw] sm:min-h-[36rem] lg:min-h-0">
          <Image src="/gabriele.webp" alt="Gabriele Bonucci" width={1200} height={1200} sizes="(min-width: 1024px) 50vw, 100vw"
            className="absolute bottom-0 left-1/2 w-[min(100%,38rem)] max-w-none -translate-x-1/2 drop-shadow-[0_20px_40px_rgb(2_3_30/.5)]" />
        </div>
      </div>
    </section>
  )
}
