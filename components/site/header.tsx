"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { WhatsAppButton } from "./whatsapp-button"

const navItems = [
  { label: "Servizi", href: "/#servizi" },
  { label: "Lavori", href: "/lavori" },
  { label: "Chi sono", href: "/chi-sono" },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const close = () => setIsMenuOpen(false)

  return (
    <header className="relative z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-8">
        <Link href="/" className="mono" onClick={close}>
          {siteConfig.name}
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="mono underline-offset-[6px] hover:underline">
              {item.label}
            </Link>
          ))}
          <WhatsAppButton className="px-5 py-2.5 text-sm">WhatsApp</WhatsAppButton>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label="Menu"
          className="inline-flex h-11 w-11 items-center justify-center md:hidden"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {isMenuOpen && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full border-y border-fg bg-blue px-4 pb-6 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className="block border-b border-fg py-4 text-2xl font-extrabold tracking-tight"
            >
              {item.label}
            </Link>
          ))}
          <WhatsAppButton className="mt-6 w-full" />
        </div>
      )}
    </header>
  )
}
