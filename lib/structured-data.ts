import type { Service } from './services'
import { siteConfig } from './site-config'

export function generateWebsiteStructuredData(url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    description: siteConfig.description,
    url,
    inLanguage: 'it',
    author: {
      '@type': 'Person',
      name: siteConfig.name,
      url: siteConfig.url,
    },
  }
}

export function generatePersonStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}/developer-portrait.jpg`,
    sameAs: [siteConfig.github, siteConfig.linkedin],
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Spoleto',
      addressRegion: 'Umbria',
      addressCountry: 'IT',
    },
  }
}

// The path of a page, as Google shows it above the title: Home > Lavori > Regia
export function breadcrumbs(...pages: [name: string, path: string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', ''] as const, ...pages].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${siteConfig.url}${path}`,
    })),
  }
}

export function generateServiceStructuredData(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.seo.description,
    url: `${siteConfig.url}/servizi/${service.slug}`,
    areaServed: { '@type': 'AdministrativeArea', name: 'Umbria' },
    provider: { '@type': 'Person', name: siteConfig.name, url: siteConfig.url },
  }
}
