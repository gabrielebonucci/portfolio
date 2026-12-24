"use client"

import type { MouseEvent, ReactNode } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import "./zoom.css"

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))
const name = (el: HTMLElement | null | undefined, value: string) => el && (el.style.viewTransitionName = value)

// Link to a work. Its picture (the element with data-shot) grows into the picture of the new page.
export function ZoomLink({ slug, className, children }: { slug: string; className?: string; children: ReactNode }) {
  const router = useRouter()
  const href = `/lavori/${slug}`

  const open = (e: MouseEvent<HTMLAnchorElement>) => {
    const plain = e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey
    if (plain || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    e.preventDefault()
    const from = e.currentTarget.querySelector<HTMLElement>("[data-shot]")
    name(from, "shot")
    let to: HTMLElement | null | undefined
    const move = document.startViewTransition(async () => {
      router.push(href)
      // Rendering is on hold here, so no animation frames: look for the new page with a timer
      let page: HTMLElement | null = null
      for (let i = 0; i < 120 && !page; i++) {
        await wait(20)
        page = document.querySelector<HTMLElement>(`main[data-work="${slug}"]`)
      }
      name(from, "")
      to = page?.querySelector<HTMLElement>("[data-shot]")
      name(to, "shot")
      const picture = to?.querySelector("img")
      if (picture) await Promise.race([picture.decode().catch(() => {}), wait(300)])
    })
    move.finished.catch(() => {}).then(() => name(to, ""))
    move.ready.catch(() => {})
  }

  return <Link href={href} onClick={open} className={className}>{children}</Link>
}
