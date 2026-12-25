import type { Metadata } from "next"
import { About } from "@/components/home/about"
import { BuildScene } from "@/components/home/build-scene"
import { Hero } from "@/components/home/hero"
import { Services } from "@/components/home/services"
import { VideoScene } from "@/components/home/video-scene"
import { WorksStack } from "@/components/home/works-stack"
import { siteConfig } from "@/lib/site-config"
import { generatePersonStructuredData, generateWebsiteStructuredData } from "@/lib/structured-data"

export const metadata: Metadata = { alternates: { canonical: siteConfig.url } }

export default function Home() {
  const structuredData = [generateWebsiteStructuredData(siteConfig.url), generatePersonStructuredData()]
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Hero />
      <BuildScene />
      <WorksStack />
      <Services />
      <VideoScene />
      <About />
    </main>
  )
}
