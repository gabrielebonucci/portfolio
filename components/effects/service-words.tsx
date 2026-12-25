"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import { useReducedMotion } from "motion/react"
import { useLive } from "./use-live"

const ParticleMorph = dynamic(() => import("./vendor/particle-morph").then((m) => m.ParticleMorph), { ssr: false })
const words = ["Agenti AI", "Automazioni", "Piattaforme", "App e siti"]

// The services, one at a time, written with dots. The same words are real text in the cards below.
export function ServiceWords({ className }: { className?: string }) {
  const [ref, live] = useLive<HTMLDivElement>("0px", false)
  const still = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!live || still) return
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 4200)
    return () => clearInterval(t)
  }, [live, still])
  return (
    <div ref={ref} aria-hidden="true" className={className}>
      {live && <ParticleMorph shape={words[i]} gap={5} scatterRadius={80} className="h-full font-extrabold tracking-normal text-white" />}
    </div>
  )
}
