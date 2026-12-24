import type { ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { whatsappUrl } from "@/lib/site-config"

// The main action of the site: opens WhatsApp with an optional pre-filled message
export function WhatsAppButton({
  text = "Ciao Gabriele, ho visto il tuo sito. Ti racconto un'idea:",
  variant = "solid",
  children = "Raccontami la tua idea",
  className,
  arrow = true,
}: {
  text?: string
  variant?: "solid" | "outline"
  children?: ReactNode
  className?: string
  arrow?: boolean
}) {
  return (
    <a
      href={whatsappUrl(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("btn", variant === "solid" ? "btn-solid" : "lens [--r:99px]", className)}
    >
      {children}
      {arrow && <ArrowUpRight aria-hidden="true" className="size-5" strokeWidth={2.4} />}
    </a>
  )
}
