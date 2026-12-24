"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"
import { WhatsAppButton } from "./whatsapp-button"

const navItems = [
  { label: "Lavori", href: "/lavori" },
  { label: "Cosa faccio", href: "/#cosa-faccio" },
  { label: "Chi sono", href: "/chi-sono" },
]

// A floating strip of glass. The drop behind the links slides to the one under the pointer.
export function Header() {
  const [open, setOpen] = useState(false)
  const [away, setAway] = useState(false)
  const [moved, setMoved] = useState(false)
  const links = useRef<HTMLDivElement>(null)
  const path = usePathname()
  const close = () => setOpen(false)

  // The strip leaves while scrolling down and comes back as soon as you scroll up
  useEffect(() => {
    let last = scrollY
    const onScroll = () => {
      setMoved(scrollY > 60)
      if (Math.abs(scrollY - last) < 8) return
      setAway(scrollY > last && scrollY > 500)
      last = scrollY
    }
    addEventListener("scroll", onScroll, { passive: true })
    return () => removeEventListener("scroll", onScroll)
  }, [])

  const slideTo = (el: HTMLElement | null) => {
    const box = links.current!
    box.style.setProperty("--o", el ? "1" : "0")
    if (!el) return
    box.style.setProperty("--x", `${el.offsetLeft}px`)
    box.style.setProperty("--w", `${el.offsetWidth}px`)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Principale"
        data-moved={moved || undefined}
        onFocus={() => setAway(false)}
        className={cn("bar lens mx-auto flex max-w-3xl items-center justify-between gap-2 py-1.5 pl-6 pr-1.5", away && !open && "-translate-y-28")}
      >
        <Link href="/" onClick={close} className="py-3 text-[1.05rem] font-bold tracking-[-0.03em]">
          {siteConfig.name}
        </Link>
        <div ref={links} className="relative hidden items-center md:flex" onPointerLeave={() => slideTo(null)}>
          <span aria-hidden="true" className="bar-drop" />
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={path === item.href ? "page" : undefined}
              onPointerEnter={(e) => slideTo(e.currentTarget)}
              onFocus={(e) => slideTo(e.currentTarget)}
              onBlur={() => slideTo(null)}
              className="relative px-4 py-3 text-[0.98rem] font-medium tracking-[-0.01em]"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <WhatsAppButton className="hidden min-h-11 px-5 py-2 text-[0.98rem] md:inline-flex" arrow={false}>
          Scrivimi
        </WhatsAppButton>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Chiudi il menu" : "Apri il menu"}
          className="inline-flex size-12 items-center justify-center rounded-full md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="pane enter mx-auto mt-3 p-6 md:hidden" style={{ animationDelay: "0s", animationDuration: "0.45s" }}>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={close} className="block py-3 text-4xl font-extrabold tracking-[-0.045em]">
              {item.label}
            </Link>
          ))}
          <WhatsAppButton className="mt-6 w-full" />
        </div>
      )}
    </header>
  )
}
