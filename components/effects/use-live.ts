"use client"

import { useEffect, useRef, useState } from "react"

let webgl: boolean | undefined
const canDraw = () => (webgl ??= !!document.createElement("canvas").getContext("webgl2"))

// Effects are loaded and running only while their section is near the screen, and only where the graphics card can draw them
export function useLive<T extends HTMLElement>(margin = "20% 0px", needsWebgl = true) {
  const ref = useRef<T>(null)
  const [live, setLive] = useState(false)
  useEffect(() => {
    if (needsWebgl && !canDraw()) return
    const eye = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: margin })
    eye.observe(ref.current!)
    return () => eye.disconnect()
  }, [margin, needsWebgl])
  return [ref, live] as const
}
