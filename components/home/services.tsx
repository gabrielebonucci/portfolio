import type { CSSProperties } from "react"
import Link from "next/link"
import { FileText, Mail, Users } from "lucide-react"
import { AgentOrb } from "@/components/effects/agent-orb"
import { ServiceWords } from "@/components/effects/service-words"

const box = (vars: Record<string, string | number>) => vars as CSSProperties

function Agents() {
  const nodes = [
    { icon: Mail, x: 12, y: 22 }, { icon: FileText, x: 12, y: 78 }, { icon: Users, x: 88, y: 50 },
  ]
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[2/1] w-full max-w-[600px]">
      <svg viewBox="0 0 600 300" className="absolute inset-0 size-full" fill="none" stroke="#aebaff" strokeWidth="2">
        <path d="M72 66C190 66 190 150 300 150" /><path d="M72 234C190 234 190 150 300 150" /><path d="M300 150H528" />
        {["M72 66C190 66 190 150 300 150", "M72 234C190 234 190 150 300 150", "M300 150H528"].map((d, i) => (
          <circle key={d} r="6" fill="#fff" stroke="none" className="motion-reduce:hidden">
            <animateMotion dur="2.4s" begin={`${i * 0.7}s`} repeatCount="indefinite" path={d} />
          </circle>
        ))}
      </svg>
      {nodes.map((n, i) => (
        <span key={i} className="lens absolute grid aspect-square w-[13%] -translate-x-1/2 -translate-y-1/2 place-items-center [--r:28%]" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
          <n.icon className="size-[42%]" />
        </span>
      ))}
      <AgentOrb className="absolute left-1/2 top-1/2 block aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2" />
    </div>
  )
}

function Platform() {
  const tiles = [
    ["col-span-2", "-30%", "-40%"], ["", "50%", "-46%"], ["", "-60%", "50%"], ["col-span-2", "34%", "60%"],
  ]
  return (
    <div aria-hidden="true" className="grid aspect-[8/5] w-full grid-cols-3 grid-rows-2 gap-3 [perspective:900px]">
      {tiles.map(([span, fx, fy], i) => (
        <span key={i} className={`slot relative ice [--r:18px] ${span}`} style={box({ "--i": i, "--fx": fx, "--fy": fy })}>
          <i className="absolute left-4 top-4 h-2 w-1/3 rounded-full bg-white/80" />
          <i className="absolute bottom-4 left-4 right-4 h-2 rounded-full bg-white/20" />
        </span>
      ))}
    </div>
  )
}

function Phones() {
  return (
    <div aria-hidden="true" className="relative aspect-[8/5] w-full [perspective:900px]">
      {[
        ["6%", "rotateY(26deg) rotateZ(-6deg)", "#dfe3ff"], ["66%", "rotateY(-26deg) rotateZ(6deg)", "#dfe3ff"], ["35%", "translateZ(80px)", "#2f3cff"],
      ].map(([left, t, tint], i) => (
        <span key={i} className="float absolute top-[4%] block aspect-[9/17] h-[96%] rounded-[1.5rem] bg-night p-1.5 shadow-[0_0_0_1px_rgb(255_255_255/.4),0_30px_60px_-16px_rgb(2_3_30/.9)]" style={box({ left, "--t": t, "--i": i })}>
          <span className="milk flex size-full flex-col gap-2 rounded-[1.2rem] p-3 pt-5">
            <i className="h-[34%] rounded-xl" style={{ background: tint }} />
            <i className="h-2 w-4/5 rounded-full bg-deep/80" /><i className="h-2 w-3/5 rounded-full bg-deep/25" />
            <i className="mt-auto h-[11%] rounded-full bg-deep" />
          </span>
        </span>
      ))}
    </div>
  )
}

type Service = { title: string; text: string; examples: string[]; href: string; see: string }

const software: Service = {
  title: "Software su misura",
  text: "Se il programma che ti serve non esiste, lo costruisco. Parto da come lavori adesso e tolgo i passaggi che ti fanno perdere tempo.",
  examples: ["Programmi per il computer dell'ufficio", "Prenotazioni, calendari e pagamenti", "Anche quell'idea strana che hai da anni"],
  href: "/lavori/regia",
  see: "Guarda Regia, la mia app per Windows",
}
const others: (Service & { art: React.ReactNode })[] = [
  {
    title: "App e siti",
    text: "Si aprono dal telefono, senza installare niente. Va bene la pagina singola, va bene l'app con accesso e pagamenti.",
    examples: ["Siti e pagine per lanciare un prodotto", "App web", "Giochi da browser"],
    href: "/lavori/prenota-calcetto",
    see: "Guarda Prenota Calcetto",
    art: <Phones />,
  },
  {
    title: "Automazioni e AI",
    text: "Se rifai la stessa cosa ogni settimana, di solito può farla il computer. Tu controlli e dai l'ok.",
    examples: ["Messaggi ai clienti già scritti", "Dati copiati da un programma all'altro", "Risposte prese dai tuoi documenti"],
    href: "/lavori/cruscotto-post-vendita",
    see: "Guarda il Cruscotto per officine",
    art: <Agents />,
  },
]

function Text({ s, big }: { s: Service; big?: boolean }) {
  return (
    <>
      <h3 className={big ? "text-[clamp(2rem,3.6vw,3.5rem)] font-extrabold leading-[0.97] tracking-[-0.045em]" : "mt-12 text-[clamp(1.9rem,3vw,2.9rem)] font-extrabold leading-none tracking-[-0.045em]"}>{s.title}</h3>
      <p className="mt-5 max-w-md text-lg font-medium leading-snug sm:text-xl">{s.text}</p>
      <ul className="mt-7 max-w-md text-lg font-medium leading-snug">
        {s.examples.map((e) => <li key={e} className="border-t border-white/25 py-3 last:border-b">{e}</li>)}
      </ul>
      <Link href={s.href} className="mt-auto inline-flex min-h-11 items-center self-start pt-6 text-lg font-semibold"><span className="link">{s.see}</span></Link>
    </>
  )
}

export function Services() {
  return (
    <section id="cosa-faccio" aria-labelledby="cosa-faccio-titolo" className="wrap pt-16 sm:pt-24">
      <h2 id="cosa-faccio-titolo" className="h-section lines max-w-5xl">
        <span><span>Cosa posso</span></span>
        <span><span>fare per te.</span></span>
      </h2>
      <ServiceWords className="mt-6 h-[24svh] sm:mt-8 sm:h-[38svh]" />
      <div className="mt-6 grid gap-5 sm:mt-8 lg:grid-cols-2">
        <article className="lift pane glow relative grid items-center gap-10 p-7 [--r:clamp(1.75rem,3vw,2.75rem)] sm:p-12 lg:col-span-2 lg:grid-cols-[2fr_3fr]">
          <div className="flex flex-col"><Text s={software} big /></div>
          <Platform />
        </article>
        {others.map((s) => (
          <article key={s.title} className="lift pane glow relative flex flex-col overflow-clip p-7 [--r:clamp(1.75rem,3vw,2.75rem)] sm:p-12">
            <div className="mx-auto grid aspect-[8/5] w-full max-w-md items-center">{s.art}</div>
            <Text s={s} />
          </article>
        ))}
      </div>
    </section>
  )
}
