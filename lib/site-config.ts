export const siteConfig = {
  name: "Gabriele Bonucci",
  shortName: "Gabriele Bonucci",
  title: "Gabriele Bonucci, junior web developer",
  description:
    "Junior web developer di Spoleto. Lavoro con Claude Code, un'AI che aiuta a scrivere codice: le decisioni e i controlli restano miei.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.gabrielebonucci.com",
  location: "Spoleto, Umbria",
  role: "Junior Web Developer",
  employer: "GraphxStudio",
  email: "g.bonucci99@gmail.com",
  phone: "+39 366 147 3344",
  phoneHref: "tel:+393661473344",
  whatsappNumber: "393661473344",
  cvUrl: "/cv.pdf",
  github: "https://github.com/gabrielebonucci",
  linkedin: "https://linkedin.com/in/gabriele-bonucci-5334201b1",
  instagram: "https://www.instagram.com/unbugalgiorno/",
  instagramHandle: "@unbugalgiorno",
} as const

// The CV service has its own site. The switch is OFF because cv.gabrielebonucci.com is not connected yet:
// today the address answers 404, so a link would open an error page.
// To turn it on: open the address, check that the CV page loads, set `enabled` to true and publish.
// The service then appears in "Servizi" on the home, and `npm run check` tests that the address answers.
export const cvService: { enabled: boolean; url: string; name: string; line: string } = {
  enabled: false,
  url: "https://cv.gabrielebonucci.com",
  name: "Servizio CV",
  line: "Il tuo CV in una pagina, su misura per un annuncio. Lo preparo con l'AI e lo controllo io.",
}

// Preview shown next to a shared link (WhatsApp, Facebook, LinkedIn). Pages that set their own
// openGraph must list it again: Next replaces the whole openGraph object, image included.
export const ogImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Gabriele Bonucci: faccio siti e app per il web. Junior web developer, Spoleto.",
}

// Link "click to chat": opens WhatsApp with an optional pre-filled message
export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

export const socialLinks = [
  { label: "GitHub", href: siteConfig.github, handle: "@gabrielebonucci", icon: "Github" as const },
  { label: "LinkedIn", href: siteConfig.linkedin, handle: "/in/gabriele-bonucci-5334201b1", icon: "Linkedin" as const },
  { label: "Email", href: `mailto:${siteConfig.email}`, handle: siteConfig.email, icon: "Mail" as const },
  { label: "Phone", href: siteConfig.phoneHref, handle: siteConfig.phone, icon: "Phone" as const },
]
