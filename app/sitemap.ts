import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/site-config"
import { services } from "@/lib/services"
import { works } from "@/lib/works"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url
  const page = (path: string, priority: number) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority,
  })

  return [
    page("", 1),
    ...services.map((s) => page(`/servizi/${s.slug}`, 0.9)),
    page("/lavori", 0.8),
    ...works.map((w) => page(`/lavori/${w.slug}`, 0.7)),
    page("/chi-sono", 0.7),
    page("/privacy", 0.2),
  ]
}
