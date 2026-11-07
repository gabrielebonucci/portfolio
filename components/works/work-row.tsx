import Link from "next/link"
import type { Work } from "@/lib/works"
import { WorkVisual } from "./work-visual"

export function WorkRow({ work, index }: { work: Work; index: number }) {
  return (
    <li className="border-b border-fg">
      <Link
        href={`/lavori/${work.slug}`}
        className="group grid grid-cols-[2.5rem_1fr] items-center gap-x-4 gap-y-2 py-5 sm:grid-cols-[3rem_140px_1fr_auto] sm:gap-x-6"
      >
        <span className="mono">{String(index + 1).padStart(2, "0")}</span>
        <WorkVisual work={work} size="thumb" className="hidden sm:block" />
        <span>
          <span className="block text-2xl font-extrabold tracking-[-0.02em] underline-offset-4 group-hover:underline sm:text-3xl">
            {work.title}
          </span>
          <span className="mt-1 block text-fg-soft">{work.line}</span>
        </span>
        <span className="mono col-start-2 sm:col-start-auto sm:text-right">
          {work.kind === "agency" ? "In agenzia" : "Progetto mio"} · {work.year}
        </span>
      </Link>
    </li>
  )
}
