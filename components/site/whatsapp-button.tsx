import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { whatsappUrl } from "@/lib/site-config"

// The main action of the site: a pill that opens WhatsApp with an optional pre-filled message
export function WhatsAppButton({
  text,
  variant = "solid",
  children = "Scrivimi su WhatsApp",
  className,
}: {
  text?: string
  variant?: "solid" | "outline"
  children?: ReactNode
  className?: string
}) {
  return (
    <a
      href={whatsappUrl(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 text-base font-semibold transition-transform hover:-translate-y-0.5",
        variant === "solid" ? "bg-fg text-blue" : "border-2 border-fg text-fg",
        className,
      )}
    >
      {children}
    </a>
  )
}
