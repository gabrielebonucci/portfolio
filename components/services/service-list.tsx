import Link from "next/link"
import { services } from "@/lib/services"

export function ServiceList() {
  return (
    <section id="servizi" aria-labelledby="servizi-title" className="mx-auto max-w-7xl scroll-mt-8 px-4 py-16 sm:px-8 sm:py-24">
      <div className="mono flex justify-between border-b border-fg pb-3">
        <h2 id="servizi-title">Servizi</h2>
        <span>Spoleto, Umbria</span>
      </div>
      <ul className="grid md:grid-cols-3">
        {services.map((s) => (
          <li key={s.slug} className="border-b border-fg md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
            <Link href={`/servizi/${s.slug}`} className="group block py-8">
              <span className="mono">{s.number}</span>
              <span className="mt-3 block text-3xl font-extrabold tracking-[-0.02em] underline-offset-4 group-hover:underline">
                {s.name}
              </span>
              <span className="mt-2 block text-lg leading-snug">{s.line}</span>
              <span className="mono mt-5 inline-block">Scopri come funziona →</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
