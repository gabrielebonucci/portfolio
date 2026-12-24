"use client"

import { useEffect, useRef } from "react"
import type { Work } from "@/lib/works"

// Silent loop that plays only while it is on screen. With reduced motion it waits for a click.
export function LoopVideo({ video, className }: { video: NonNullable<Work["video"]>; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = ref.current!
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.controls = true
      return
    }
    const eye = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.play().catch(() => (el.controls = true))
      else el.pause()
    }, { threshold: 0.2 })
    eye.observe(el)
    return () => eye.disconnect()
  }, [])

  return (
    <video
      ref={ref} src={video.src} poster={video.poster} width={video.width} height={video.height}
      muted loop playsInline preload="metadata" aria-label={video.alt} className={className}
    />
  )
}
