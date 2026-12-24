"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

// Two small things for the whole site: the light that follows the pointer on `.glow` panes,
// and darker water while a `data-dark` section fills the screen.
export function Ambient() {
  const path = usePathname()
  useEffect(() => {
    const light = (e: PointerEvent) => {
      const pane = (e.target as Element).closest?.<HTMLElement>(".glow")
      if (!pane) return
      const box = pane.getBoundingClientRect()
      pane.style.setProperty("--mx", `${e.clientX - box.left}px`)
      pane.style.setProperty("--my", `${e.clientY - box.top}px`)
    }
    addEventListener("pointermove", light, { passive: true })
    const inside = new Set<Element>()
    const eye = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inside.add(e.target)
        else inside.delete(e.target)
      }
      document.documentElement.dataset.tone = inside.size ? "dark" : "light"
    }, { rootMargin: "-50% 0px -50% 0px" })
    document.querySelectorAll("[data-dark]").forEach((s) => eye.observe(s))
    return () => {
      removeEventListener("pointermove", light)
      eye.disconnect()
      document.documentElement.dataset.tone = "light"
    }
  }, [path])
  return null
}
