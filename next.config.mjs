import path from "node:path"
import { fileURLToPath } from "node:url"

/** @type {import('next').NextConfig} */
const nextConfig = {
  // A stray lockfile in the user folder makes Next guess the wrong workspace root
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
  images: {
    unoptimized: true,
  },
  // Blog and workbench were removed in October 2026; /projects and /introduction renamed in November 2026
  async redirects() {
    return [
      { source: "/projects", destination: "/lavori", permanent: true },
      { source: "/introduction", destination: "/chi-sono", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:slug*", destination: "/", permanent: true },
      { source: "/workbench", destination: "/", permanent: true },
    ]
  },
}

export default nextConfig
