"use client"

import dynamic from "next/dynamic"
import { useReducedMotion } from "motion/react"
import { useLive } from "./use-live"

const LiquidMetal = dynamic(() => import("@paper-design/shaders-react").then((m) => m.LiquidMetal), { ssr: false })

// The "gb" of the site icon, in liquid metal
export function MetalLogo({ className }: { className?: string }) {
  const [ref, live] = useLive<HTMLDivElement>("0px")
  const still = useReducedMotion()
  return (
    <div ref={ref} aria-hidden="true" className={className}>
      {live && (
        <LiquidMetal
          className="size-full" image="/effetti/gb.png" colorBack="#00000000" colorTint="#c3ccff" repetition={2.5} softness={0.15}
          shiftRed={0.1} shiftBlue={0.3} distortion={0.08} contour={0.5} angle={70} fit="contain" scale={1} speed={still ? 0 : 0.9}
        />
      )}
    </div>
  )
}
