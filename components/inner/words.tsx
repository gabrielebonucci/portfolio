import { Fragment, type CSSProperties } from "react"
import { cn } from "@/lib/utils"
import motion from "./motion.module.css"

// Keeps "Post-vendita" on one row: browsers would break it at the hyphen
export function WholeWords({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="inline-block">{word}</span>
    </Fragment>
  ))
}

// Large sentence whose words rise and lock into place while you scroll
export function Statement({ text, className }: { text: string; className?: string }) {
  return (
    <p className={cn(motion.words, "max-w-[62rem] text-pretty text-[clamp(1.6rem,3.3vw,3.1rem)] font-semibold leading-[1.15] tracking-[-0.035em]", className)}>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className={motion.word} style={{ "--i": i % 9 } as CSSProperties}>{word}</span>
        </Fragment>
      ))}
    </p>
  )
}
