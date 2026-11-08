import type React from "react"
import type { Metadata } from "next"
import { Bricolage_Grotesque, Space_Mono } from "next/font/google"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { ogImage, siteConfig } from "@/lib/site-config"

import "./globals.css"

// One family for all text (titles very heavy and tight), a monospace for labels and numbers
const title = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-title",
  display: "swap",
})
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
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
    "assistente WhatsApp",
    "automazioni AI",
    "prenotazioni online",
    "Gabriele Bonucci",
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
    <html lang="it" className={`${title.variable} ${spaceMono.variable}`}>
      <body className="font-sans antialiased">
        {/* The phone's lamp is wider than a small screen: clip it so the page never scrolls sideways */}
        <div className="overflow-x-clip">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}
