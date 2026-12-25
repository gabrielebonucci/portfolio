"use client"

import { useEffect, useRef } from "react"
import { ArrowUp, Check, Code2, Compass, Rocket, ShieldCheck } from "lucide-react"

// The centre of the home: while you scroll, a sentence becomes a platform.
// The section is tall, the stage inside stays still, and `p` (0 to 1) drives every piece.
const REQUEST = "ho un'idea, la costruiamo?"

const steps = [
  { title: "Mi racconti l'idea", text: "Basta una frase, anche scritta male. Alla parte tecnica ci penso io." },
  { title: "La divido in pezzi", text: "Ogni pezzo lo vedi e lo provi mentre nasce. Se non ti convince, si cambia subito." },
  { title: "Li monto insieme", text: "Qui i pezzi diventano una cosa sola. La tua, con dentro quello che ti serve." },
  { title: "Ed è online", text: "La apri dal computer o dal telefono e la usi." },
]

const agents = [
  { name: "Progetto", doing: "pagine e percorsi", icon: Compass, x: -31, y: -27 },
  { name: "Sviluppo", doing: "moduli e pagamenti", icon: Code2, x: 30, y: -30 },
  { name: "Prove", doing: "una per ogni pezzo", icon: ShieldCheck, x: -33, y: 25 },
  { name: "Lancio", doing: "messa online e guida", icon: Rocket, x: 32, y: 27 },
]

const modules = [
  { name: "Prenotazioni", box: "col-span-2", from: [-70, -60, 520, 30], shape: "line" },
  { name: "Messaggi", box: "", from: [80, -70, 640, -34], shape: "bars" },
  { name: "Agenda", box: "", from: [-90, 60, 700, 26], shape: "days" },
  { name: "Pagamenti", box: "", from: [10, 90, 560, -20], shape: "wave" },
  { name: "Numeri", box: "", from: [90, 70, 760, -30], shape: "bars2" },
] as const

function Shape({ kind }: { kind: (typeof modules)[number]["shape"] }) {
  if (kind === "days")
    return (
      <div className="absolute inset-x-[10%] bottom-[12%] grid grid-cols-7 gap-[5%]">
        {Array.from({ length: 21 }, (_, i) => (
          <i key={i} className="aspect-square rounded-[28%]" style={{ background: [3, 8, 9, 16].includes(i) ? "#fff" : "rgb(255 255 255 / .16)" }} />
        ))}
      </div>
    )
  if (kind === "bars" || kind === "bars2")
    return (
      <div className="absolute inset-x-[10%] bottom-0 flex h-[56%] items-end gap-[6%]">
        {(kind === "bars" ? [34, 48, 42, 66, 78, 100] : [52, 40, 70, 58, 84, 96]).map((h, i) => (
          <i key={i} className="flex-1 rounded-t-[4px]" style={{ height: `${h}%`, background: i === 5 ? "#fff" : "#6b7bff" }} />
        ))}
      </div>
    )
  const d = kind === "line" ? "M0 34 C14 33 20 24 32 25 S52 29 62 17 S84 9 100 4" : "M0 28 C18 30 28 12 46 18 S76 16 100 7"
  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[62%] w-full" aria-hidden="true">
      <path d={`${d} V40 H0Z`} fill="#8fa0ff" opacity=".24" />
      <path d={d} fill="none" stroke={kind === "line" ? "#aebaff" : "#fff"} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

const clamp = (v: number) => Math.min(1, Math.max(0, v))
// Eased progress of `p` between a and b
const part = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a))
  return t * t * t * (t * (t * 6 - 15) + 10)
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t

export function BuildScene() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = ref.current!
    const one = (name: string) => root.querySelector<HTMLElement>(`[data-p="${name}"]`)!
    const all = (name: string) => [...root.querySelectorAll<HTMLElement>(`[data-p="${name}"]`)]
    const bar = one("bar"), typed = one("typed"), caret = one("caret"), platform = one("window"), phone = one("phone"), live = one("live"), words = one("words")
    const cards = all("agent"), wires = [...root.querySelectorAll<SVGPathElement>("[data-p=wire]")], mods = all("module"), texts = all("step"), marks = all("mark")
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    let p = -1
    let frame = 0
    let before = 0

    const paint = () => {
      const small = innerWidth < 1024
      const type = clamp(p / 0.15)
      typed.textContent = REQUEST.slice(0, Math.round(REQUEST.length * type))
      caret.style.opacity = type < 1 || p < 0.18 ? "1" : "0"

      const sent = part(p, 0.18, 0.3)
      const gone = part(p, 0.46, 0.58)
      bar.style.transform = `translate(-50%,-50%) translateZ(${mix(0, 40, sent)}px) scale(${mix(1, 0.72, sent) * mix(1, 0.8, gone)})`
      bar.style.opacity = `${1 - gone}`

      cards.forEach((card, i) => {
        const a = agents[i]
        const out = part(p, 0.2 + i * 0.025, 0.36 + i * 0.025)
        const back = part(p, 0.52 + i * 0.02, 0.7 + i * 0.02)
        const spread = small ? 0.76 : 0.92
        const x = mix(0, a.x * spread, out) * mix(1, 1.5, back)
        const y = mix(0, a.y * (small ? 1.22 : 1), out) * mix(1, 1.4, back)
        card.style.transform = `translate(-50%,-50%) translate3d(${x}cqw,${y}cqh,${mix(-260, 120, out) + back * 260}px) rotateY(${mix(0, a.x > 0 ? -16 : 16, out)}deg) rotateX(${mix(40, a.y > 0 ? 7 : -7, out)}deg) scale(${mix(0.4, 1, out)})`
        card.style.opacity = `${Math.min(out * 1.6, 1) * (1 - back)}`
        const done = p > 0.4 + i * 0.035
        card.dataset.done = `${done}`
        card.style.setProperty("--done", `${part(p, 0.28 + i * 0.03, 0.42 + i * 0.035)}`)
      })
      wires.forEach((w, i) => {
        w.style.strokeDashoffset = `${1 - part(p, 0.26 + i * 0.025, 0.4 + i * 0.025)}`
        w.style.opacity = `${1 - part(p, 0.46, 0.54)}`
      })

      const born = part(p, 0.44, 0.6)
      const set = part(p, 0.7, 0.86)
      platform.style.opacity = `${born}`
      platform.style.transform = `translate(-50%,-50%) translate3d(${mix(0, small ? 0 : -5, set)}cqw,${mix(12, small ? -7 : 0, born)}cqh,${mix(-900, 0, born)}px) rotateX(${mix(58, 0, part(p, 0.5, 0.86))}deg) rotateZ(${mix(-24, 0, part(p, 0.5, 0.84))}deg) rotateY(${mix(0, small ? 0 : 9, set)}deg)`
      mods.forEach((m, i) => {
        const [fx, fy, fz, r] = modules[i].from
        const t = part(p, 0.54 + i * 0.03, 0.7 + i * 0.03)
        m.style.transform = `translate3d(${fx * (1 - t)}%,${fy * (1 - t)}%,${fz * (1 - t)}px) rotateY(${r * (1 - t)}deg) rotateX(${r * -0.7 * (1 - t)}deg)`
        m.style.opacity = `${Math.min(1, t * 2.4)}`
      })

      const pop = part(p, 0.75, 0.88)
      phone.style.opacity = `${Math.min(1, pop * 2)}`
      phone.style.transform = `translate3d(${mix(-40, 0, pop)}%,${mix(30, 0, pop)}%,${mix(-200, small ? 70 : 190, pop)}px) rotateY(${mix(50, -14, pop)}deg) rotateZ(${mix(-8, 3, pop)}deg)`
      const on = part(p, 0.85, 0.91)
      live.style.opacity = `${on}`
      live.style.transform = `translateZ(${small ? 90 : 230}px) scale(${mix(0.6, 1, on)})`

      // The last stretch: the camera goes through the window, into the works
      const dive = part(p, 0.955, 1)
      if (dive > 0) {
        platform.style.transform += ` translateZ(${dive * dive * 1250}px)`
        platform.style.opacity = `${1 - part(p, 0.982, 1)}`
      }
      words.style.opacity = `${1 - dive}`

      const step = p < 0.2 ? 0 : p < 0.48 ? 1 : p < 0.77 ? 2 : 3
      texts.forEach((t, i) => {
        t.dataset.state = i === step ? "now" : i < step ? "past" : "next"
        t.setAttribute("aria-hidden", `${i !== step}`)
      })
      marks.forEach((m, i) => m.style.setProperty("--f", `${clamp((p - [0, 0.2, 0.48, 0.77][i]) / [0.2, 0.28, 0.29, 0.16][i])}`))
    }

    const goal = () => {
      const box = root.getBoundingClientRect()
      return clamp(-box.top / (box.height - innerHeight))
    }
    const tick = (now = performance.now()) => {
      const g = goal()
      // Tied to time, not to frames: a slow computer sees fewer steps, not a slower scene
      const pull = 1 - Math.exp(-Math.min(now - before, 200) / 95)
      before = now
      const next = p < 0 || still ? g : p + (g - p) * pull
      if (Math.abs(g - next) < 0.0004) {
        p = g
        frame = 0
      } else {
        p = next
        frame = requestAnimationFrame(tick)
      }
      paint()
    }
    const wake = () => {
      if (frame) return
      before = performance.now() - 16
      frame = requestAnimationFrame(tick)
    }
    // The wires are drawn in real pixels, so their width never stretches
    const lay = () => {
      const svg = wires[0].ownerSVGElement!
      const { width: w, height: h } = svg.parentElement!.parentElement!.getBoundingClientRect()
      const small = innerWidth < 1024
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`)
      wires.forEach((wire, i) => {
        const dx = (agents[i].x / 100) * w * (small ? 0.76 : 0.92)
        const dy = (agents[i].y / 100) * h * (small ? 1.22 : 1)
        wire.setAttribute("d", `M${w / 2} ${h / 2} c${dx * 0.12} ${dy * 0.85} ${dx * 0.5} ${dy} ${dx} ${dy}`)
      })
      wake()
    }
    lay()
    tick()
    addEventListener("scroll", wake, { passive: true })
    addEventListener("resize", lay)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener("scroll", wake)
      removeEventListener("resize", lay)
    }
  }, [])

  return (
    <section ref={ref} className="relative h-[580svh]" aria-label="Come nasce un progetto" data-dark>
      <div className="sticky top-0 grid h-svh grid-rows-[auto_1fr] overflow-clip lg:grid-cols-[minmax(20rem,30%)_1fr] lg:grid-rows-1">
        <div data-p="words" className="wrap z-10 flex flex-col justify-end pt-28 lg:justify-center lg:pr-0 lg:pt-0">
          <div className="grid">
            {steps.map((s) => (
              <div
                key={s.title}
                data-p="step"
                data-state="next"
                className="[grid-area:1/1] transition-[opacity,transform,filter] duration-600 ease-(--ease) data-[state=past]:duration-200 data-[state=next]:translate-y-10 data-[state=past]:-translate-y-10 data-[state=next]:opacity-0 data-[state=past]:opacity-0 data-[state=next]:blur-sm data-[state=past]:blur-sm"
              >
                <h2 className="h-section lg:text-[clamp(2.4rem,4vw,4.2rem)]">{s.title}</h2>
                <p className="mt-4 max-w-sm text-lg font-medium leading-snug text-fg-soft lg:mt-6 lg:text-xl">{s.text}</p>
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="mt-6 flex max-w-sm gap-2 lg:mt-10">
            {steps.map((s) => (
              <span key={s.title} data-p="mark" className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20">
                <i className="block h-full origin-left rounded-full bg-white" style={{ transform: "scaleX(var(--f, 0))" }} />
              </span>
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="@container-[size] relative min-h-0 [perspective:1500px]">
          <div className="absolute inset-0 [transform-style:preserve-3d]">
            <svg className="absolute inset-0 size-full">
              {agents.map((a) => (
                <path
                  key={a.name}
                  data-p="wire"
                  pathLength={1}
                  fill="none"
                  stroke="#aebaff"
                  strokeWidth="2"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                />
              ))}
            </svg>

            <div data-p="window" className="ice absolute left-1/2 top-1/2 flex h-[min(62cqh,58cqw)] w-[min(76cqw,104cqh)] opacity-0 [--r:26px] [transform-style:preserve-3d] max-lg:h-[min(60cqh,74cqw)] max-lg:w-[90cqw]">
              <div className="flex w-[9%] flex-col items-center gap-[4%] py-[4%]">
                {[1, 0.2, 0.5, 0.2, 0.2].map((o, i) => (
                  <i key={i} className="aspect-square w-[46%] rounded-[30%] bg-white" style={{ opacity: o }} />
                ))}
              </div>
              <div className="flex flex-1 flex-col py-[3%] pr-[3%] [transform-style:preserve-3d]">
                <p className="pb-[2%] text-[clamp(1rem,2.3cqw,1.7rem)] font-bold tracking-[-0.035em]">La tua idea</p>
                <div className="grid flex-1 grid-cols-3 grid-rows-2 gap-[2.4%] [transform-style:preserve-3d]">
                  {modules.map((m) => (
                    <div key={m.name} data-p="module" className={`relative overflow-hidden rounded-[16px] bg-[linear-gradient(155deg,#4652e8,#232c9f)] shadow-[inset_0_0_0_1px_rgb(255_255_255/.14),inset_1px_1px_0_rgb(255_255_255/.3),0_20px_40px_-16px_rgb(3_5_40/.7)] opacity-0 ${m.box}`}>
                      <p className="p-[6%] text-[clamp(.72rem,1.5cqw,1.05rem)] font-semibold tracking-[-0.02em]">{m.name}</p>
                      <Shape kind={m.shape} />
                    </div>
                  ))}
                </div>
              </div>

              <div data-p="phone" className="absolute -bottom-[14%] -right-[7%] max-lg:right-[1%] aspect-[9/18.6] w-[23%] rounded-[2.2cqw] bg-night p-[1%] opacity-0 shadow-[inset_0_0_0_2px_rgb(255_255_255/.4),0_40px_70px_-20px_rgb(2_3_30/.9)] max-lg:w-[29%] max-lg:rounded-[4.6cqw]">
                <div className="milk flex size-full flex-col gap-[4%] rounded-[1.8cqw] p-[9%] max-lg:rounded-[4cqw]">
                  <p className="pt-[8%] text-[clamp(.7rem,1.5cqw,1.15rem)] font-extrabold tracking-[-0.03em]">Oggi</p>
                  {[90, 70, 82, 58].map((w, i) => (
                    <span key={i} className="flex h-[13%] items-center rounded-[22%/50%] px-[8%]" style={{ background: i === 1 ? "#2f3cff" : "#dfe3ff" }}>
                      <i className="h-[22%] rounded-full" style={{ width: `${w}%`, background: i === 1 ? "#fff" : "#8f9aff" }} />
                    </span>
                  ))}
                  <span className="mt-auto h-[13%] rounded-full bg-deep" />
                </div>
              </div>
              <div data-p="live" className="milk absolute -left-[4%] -top-[7%] max-lg:left-[3%] flex items-center gap-2 rounded-full px-5 py-3 text-lg font-bold tracking-[-0.02em] opacity-0 shadow-2xl max-lg:px-4 max-lg:py-2 max-lg:text-base">
                <i className="size-3 rounded-full bg-[#1f9d58]" /> Online
              </div>
            </div>

            {agents.map((a) => (
              <div key={a.name} data-p="agent" className="group ice absolute left-1/2 top-1/2 w-[min(17rem,43cqw)] p-3.5 opacity-0 [--r:24px] sm:p-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-white text-blue max-sm:size-9">
                    <a.icon className="size-5" strokeWidth={2.3} />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <b className="block text-lg tracking-[-0.03em] max-sm:text-base">{a.name}</b>
                    <span className="block text-sm text-fg-soft max-sm:text-xs">{a.doing}</span>
                  </span>
                  <span className="ml-auto grid size-6 shrink-0 scale-50 place-items-center rounded-full bg-[#1f9d58] opacity-0 transition duration-500 group-data-[done=true]:scale-100 group-data-[done=true]:opacity-100 max-sm:hidden">
                    <Check className="size-4" strokeWidth={3.4} />
                  </span>
                </div>
                <span className="mt-4 block h-1.5 overflow-hidden rounded-full bg-white/20">
                  <i className="block h-full origin-left rounded-full bg-white" style={{ transform: "scaleX(var(--done, 0))" }} />
                </span>
              </div>
            ))}

            <div data-p="bar" className="milk absolute left-1/2 top-1/2 flex w-[min(42rem,88cqw)] items-center gap-3 rounded-[2.2rem] py-3 pl-6 pr-3 shadow-[0_40px_90px_-20px_rgb(3_5_40/.8)] sm:pl-8">
              <p className="min-h-[1.25em] flex-1 text-balance text-[clamp(1.1rem,2.6cqw,1.6rem)] font-medium leading-tight tracking-[-0.025em] max-lg:min-h-[2.5em] max-lg:content-center">
                <span data-p="typed">{REQUEST}</span>
                <i data-p="caret" className="ml-1 inline-block h-[1.15em] w-[3px] translate-y-[.2em] rounded bg-blue" />
              </p>
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-blue text-white max-sm:size-12">
                <ArrowUp className="size-6" strokeWidth={2.8} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
