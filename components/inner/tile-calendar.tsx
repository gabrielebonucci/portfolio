import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"
import motion from "./motion.module.css"

// Agency works have no screenshots, and all of them are booking tools: a calendar made with the
// tiles of the wall stands in for the picture. The slug decides which days are taken.
const COLS = 7
const ROWS = 6

function takenDays(slug: string) {
  let s = 0
  for (const ch of slug) s = (s * 31 + ch.charCodeAt(0)) >>> 0
  const days = new Set<number>()
  for (let row = 0; row < ROWS; row++) {
    s = (s * 1103515245 + 12345) >>> 0
    const from = (s >>> 8) % 5
    const nights = 1 + ((s >>> 16) % 3)
    for (let i = 0; i < nights; i++) days.add(row * COLS + from + i)
  }
  return days
}

export function TileCalendar({ slug, className }: { slug: string; className?: string }) {
  const taken = takenDays(slug)
  return (
    <div aria-hidden="true" className={cn(motion.stage, className)}>
      <div className="grid grid-cols-7 gap-[1.2%]">
        {Array.from({ length: COLS * ROWS }, (_, i) => {
          // The day after a stay is caught halfway through its turn
          const half = !taken.has(i) && taken.has(i - 1) && i % COLS > 0
          const vars = { "--i": (i % COLS) + Math.floor(i / COLS), "--turn": taken.has(i) ? "180deg" : half ? "38deg" : "0deg" }
          return (
            <span key={i} style={vars as CSSProperties} className={cn("relative aspect-square", motion.tile)}>
              <i /><i />
            </span>
          )
        })}
      </div>
    </div>
  )
}
