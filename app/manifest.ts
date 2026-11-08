import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/site-config"

// Used when the site is added to a phone's home screen
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    lang: "it",
    start_url: "/",
    display: "standalone",
    background_color: "#2f3cff",
    theme_color: "#2f3cff",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  }
}
