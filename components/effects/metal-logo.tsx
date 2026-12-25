"use client"

import dynamic from "next/dynamic"
import { useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"
import { useLive } from "./use-live"

const LiquidMetal = dynamic(() => import("@paper-design/shaders-react").then((m) => m.LiquidMetal), { ssr: false })

const G = "M52 74H104V176A52 52 0 0 1 52 228H24V199H52A23 23 0 0 0 75 176V172.64A52 52 0 1 1 52 74ZM52 103A23 23 0 1 0 52.01 103Z"
const B = "M132 18H161V79.36A52 52 0 1 1 184 178H132ZM184 103A23 23 0 1 0 184.01 103Z"

// The gb mark as it is drawn on dark backgrounds: white letters, with a cursor block over the b
export function GbMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 254 228" aria-hidden="true" className={className} fillRule="evenodd">
      <path d={G} fill="#fff" />
      <path d="M114 0h140v228H114z" fill="var(--blue)" />
      <path d={B} fill="#fff" />
    </svg>
  )
}

// The same mark in liquid metal. The darkest reflections are lifted to blue or the g would get lost on the night background,
// the block is kept blue and the b stays plain white, so the two letters read at a glance. Below about 80px use GbMark instead.
export function MetalLogo({ className }: { className?: string }) {
  const [ref, live] = useLive<HTMLSpanElement>("0px")
  const still = useReducedMotion()
  return (
    <span ref={ref} aria-hidden="true" className={cn("relative isolate block aspect-[254/228]", className)}>
      {live && (
        <LiquidMetal
          className="size-full" image="/effetti/gb.png" colorBack="#00000000" colorTint="#f2f4ff" repetition={1.8} softness={0.3}
          shiftRed={0.05} shiftBlue={0.2} distortion={0.06} contour={0.4} angle={70} fit="contain" scale={1} speed={still ? 0 : 0.8}
        />
      )}
      <span className="absolute inset-0 bg-[#bcc4ff] mix-blend-lighten [mask:url(/effetti/gb.png)_center/contain_no-repeat]" />
      <span className="absolute inset-y-0 left-[44.88%] right-0 bg-[#4553ff] mix-blend-multiply" />
      <svg viewBox="0 0 254 228" className="absolute inset-0 size-full"><path d={B} fill="#fff" fillRule="evenodd" /></svg>
    </span>
  )
}
