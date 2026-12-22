import Link from "next/link"
import { services } from "@/lib/services"
import { cvService } from "@/lib/site-config"

export function ServiceList() {
  const rows = services.map((s) => ({ href: `/servizi/${s.slug}`, name: s.name, line: s.line, action: "Scopri come funziona →" }))
  // Off until its address works: see cvService in lib/site-config.ts
  if (cvService.enabled) rows.push({ href: cvService.url, name: cvService.name, line: cvService.line, action: "Vai alla pagina →" })

  return (
    <section id="servizi" aria-labelledby="servizi-title" className="mx-auto max-w-7xl scroll-mt-8 px-4 py-16 sm:px-8 sm:py-24">
      <div className="mono flex justify-between border-b border-fg pb-3">
        <h2 id="servizi-title">Servizi</h2>
        <span>Spoleto, Umbria</span>
      </div>
      <ul>
        {rows.map((row, i) => (
          <li key={row.href} className="border-b border-fg">
            <Link href={row.href} className="group grid gap-x-12 gap-y-2 py-8 md:grid-cols-2">
              <span>
                {rows.length > 1 && <span className="mono">{String(i + 1).padStart(2, "0")}</span>}
                <span className={`${rows.length > 1 ? "mt-3 " : ""}block text-3xl font-extrabold tracking-[-0.02em] underline-offset-4 group-hover:underline sm:text-4xl`}>
                  {row.name}
                </span>
              </span>
              <span className="md:self-end">
                <span className="block text-lg leading-snug">{row.line}</span>
                <span className="mono mt-5 inline-block">{row.action}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
