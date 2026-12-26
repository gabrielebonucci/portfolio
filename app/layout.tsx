import type React from "react"
import type { Metadata } from "next"
import { Bricolage_Grotesque } from "next/font/google"
import { Ambient } from "@/components/glass/ambient"
import { GlassFilters } from "@/components/glass/glass-filters"
import { LiquidScene } from "@/components/glass/liquid-scene"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { ogImage, siteConfig } from "@/lib/site-config"

import "./globals.css"

// One family for everything: titles very heavy and tight
const title = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-title",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Gabriele Bonucci",
    "sviluppatore full stack",
    "piattaforme su misura",
    "agenti AI",
    "automazioni",
    "Spoleto",
    "Umbria",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "/",
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.shortName,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [ogImage.url],
  },
  robots: { index: true, follow: true },
  // Tells Google Search Console that the site is his: it is public, and removing it cancels the verification
  verification: { google: "YbltS7qeohw8Hki36UVVQYRX1Pdav6NWXl6hCdsHmZY" },
  // app/favicon.ico (16-48 px) is added by Next; the manifest comes from app/manifest.ts
  icons: {
    icon: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it" className={title.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        {/* Lets the CSS hide the title only when scripts run: without them the page is simply readable */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <LiquidScene />
        <GlassFilters />
        <Ambient />
        <div className="overflow-x-clip">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}
