"use client"

import dynamic from "next/dynamic"
import { useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react"
import { useLive } from "./use-live"

const VoiceOrb = dynamic(() => import("./vendor/voice-orb").then((m) => m.VoiceOrb), { ssr: false })
const colors = ["#4f5dff", "#ffffff", "#0b0f55"] as const

// The agent in the middle of the diagram: it stirs each time something reaches it
export function AgentOrb({ className }: { className?: string }) {
  const [ref, live] = useLive<HTMLSpanElement>("0px")
  const still = useReducedMotion()
  const activity = useMotionValue(0)
  useAnimationFrame((t) => {
    if (live && !still) activity.set(0.25 + 0.6 * Math.max(0, Math.sin(t / 420)) * (0.6 + 0.4 * Math.sin(t / 1300)))
  })
  return (
    <span ref={ref} className={className}>
      {/* A still sphere stays underneath, for whoever cannot see the moving one */}
      <i className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_40%_30%,#aebaff,#2f3cff_45%,#0b0f55)] shadow-[0_24px_60px_-12px_rgb(3_5_40/.8)]" />
      {live && <VoiceOrb activity={activity} colors={colors} speed={1.1} className="absolute inset-0 w-full" />}
    </span>
  )
}
