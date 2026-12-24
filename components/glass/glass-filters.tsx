"use client"

import { useEffect, useRef } from "react"

// Gives every element with the class "lens" its own bending filter: the edge of the glass
// pulls in what is behind it. Only Chromium can bend a backdrop; elsewhere the CSS blur stays.
const NS = "http://www.w3.org/2000/svg"

function bendMap(w: number, h: number, radius: number, edge: number) {
  const canvas = document.createElement("canvas")
  canvas.width = w
  canvas.height = h
  const pen = canvas.getContext("2d")!
  const image = pen.createImageData(w, h)
  const r = Math.min(radius, w / 2, h / 2)
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const px = i + 0.5 - w / 2
      const py = j + 0.5 - h / 2
      const qx = Math.abs(px) - (w / 2 - r)
      const qy = Math.abs(py) - (h / 2 - r)
      const ox = Math.max(qx, 0)
      const oy = Math.max(qy, 0)
      const l = Math.hypot(ox, oy)
      const inside = -(l + Math.min(Math.max(qx, qy), 0) - r)
      let nx = 0
      let ny = 0
      if (inside < edge) {
        if (l > 0) {
          nx = (ox / l) * Math.sign(px)
          ny = (oy / l) * Math.sign(py)
        } else if (qx > qy) nx = Math.sign(px)
        else ny = Math.sign(py)
        const force = Math.pow(1 - Math.max(inside, 0) / edge, 3)
        nx *= force
        ny *= force
      }
      image.data.set([128 - nx * 127, 128 - ny * 127, 128, 255], (j * w + i) * 4)
    }
  pen.putImageData(image, 0, 0)
  return canvas.toDataURL()
}

export function GlassFilters() {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!/Chrome\//.test(navigator.userAgent)) return
    const svg = ref.current!
    const made = new Map<string, SVGFilterElement>()
    const waiting = new Map<Element, number>()
    const seen = new WeakSet<Element>()

    const filterFor = (w: number, h: number, r: number) => {
      const id = `g${w}x${h}x${r}`
      if (!made.has(id)) {
        const edge = Math.min(30, Math.min(w, h) / 2)
        const filter = document.createElementNS(NS, "filter")
        filter.id = id
        const box = { x: "0", y: "0", width: `${w}`, height: `${h}` }
        for (const [k, v] of Object.entries({ ...box, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" })) filter.setAttribute(k, v)
        filter.innerHTML = `<feImage href="${bendMap(w, h, r, edge)}" x="0" y="0" width="${w}" height="${h}" result="m" preserveAspectRatio="none"/><feGaussianBlur in="SourceGraphic" stdDeviation="${h > 160 ? 10 : 3}" result="s"/><feDisplacementMap in="s" in2="m" scale="${edge * 2.6}" xChannelSelector="R" yChannelSelector="G"/>`
        svg.append(filter)
        made.set(id, filter)
      }
      return id
    }

    const sizes = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        clearTimeout(waiting.get(target))
        waiting.set(target, window.setTimeout(() => {
          waiting.delete(target)
          const el = target as HTMLElement
          const w = Math.round(el.offsetWidth)
          const h = Math.round(el.offsetHeight)
          // Very large panes keep the plain blur: a bent edge there costs more than it shows
          if (w < 20 || h < 20 || w * h > 420_000 || !el.isConnected) return
          el.style.setProperty("backdrop-filter", `url(#${filterFor(w, h, parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0)}) saturate(1.5)`)
        }, 80))
      }
    })
    const find = () => {
      for (const el of document.querySelectorAll(".lens"))
        if (!seen.has(el)) {
          seen.add(el)
          sizes.observe(el)
        }
    }
    find()
    const watch = new MutationObserver(find)
    watch.observe(document.body, { childList: true, subtree: true })
    return () => {
      watch.disconnect()
      sizes.disconnect()
    }
  }, [])

  return <svg ref={ref} aria-hidden="true" width="0" height="0" className="absolute" />
}
