export const siteConfig = {
  name: "Gabriele Bonucci",
  shortName: "Gabriele Bonucci",
  title: "Gabriele Bonucci, Web Developer",
  description:
    "Junior Web Developer da GraphxStudio. Costruisco siti e applicazioni web in React e JavaScript e sviluppo ogni giorno con Claude Code.",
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
