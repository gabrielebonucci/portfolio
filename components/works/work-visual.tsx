import Image from "next/image"
import { cn } from "@/lib/utils"
import type { Work } from "@/lib/works"
import { AbstractArt } from "./abstract-art"

// The screenshot of an own work, or the abstract illustration when there is none
export function WorkVisual({ work, size, className }: { work: Work; size: "thumb" | "hero"; className?: string }) {
  const frame = cn(
    "relative block overflow-hidden bg-deep",
    size === "thumb" ? "aspect-[16/10] rounded-lg" : "aspect-[16/10] rounded-2xl",
    className,
  )
  if (!work.image) {
    return (
      <span className={frame}>
        <AbstractArt seed={work.slug} className="absolute inset-0 h-full w-full" />
      </span>
    )
  }
  return (
    <span className={frame}>
      <Image
        src={work.image.src}
        alt={size === "thumb" ? "" : work.image.alt}
        fill
        sizes={size === "thumb" ? "160px" : "(min-width: 1024px) 1100px, 100vw"}
        className="object-cover object-top"
        priority={size === "hero"}
      />
    </span>
  )
}
