"use client"

import { useEffect, useRef, type ReactNode } from "react"

const MAX_TILT = 10 // degrees

// CSS 3D phone lit by a lamp. It sways slowly; on desktop it also tilts toward the mouse.
export function PhoneStage({ children }: { children: ReactNode }) {
  const tiltRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia("(pointer: fine) and (min-width: 1024px)")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const el = tiltRef.current
    if (!el) return

    function onMove(e: MouseEvent) {
      if (!el || !desktop.matches || reduced.matches) return
      const x = e.clientX / window.innerWidth - 0.5
      const y = e.clientY / window.innerHeight - 0.5
      el.style.setProperty("--tilt-y", `${(x * 2 * MAX_TILT).toFixed(2)}deg`)
      el.style.setProperty("--tilt-x", `${(-y * 2 * MAX_TILT).toFixed(2)}deg`)
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <div className="relative mx-auto w-fit [perspective:1100px]">
      {/* The lamp: soft white light from above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-25%] h-[150%] w-[180%] -translate-x-1/2"
        style={{ background: "radial-gradient(ellipse 45% 40% at 50% 35%, rgba(255,255,255,.45), transparent)" }}
      />
      <div ref={tiltRef} className="phone-tilt relative [transform-style:preserve-3d]">
        <div className="phone-sway">
          <div className="relative flex h-[480px] w-[min(280px,82vw)] sm:h-[540px] sm:w-[300px] flex-col overflow-hidden rounded-[38px] border-8 border-deep bg-deep shadow-[40px_50px_70px_rgba(0,0,0,.35)] lg:h-[580px] lg:w-[310px]">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
