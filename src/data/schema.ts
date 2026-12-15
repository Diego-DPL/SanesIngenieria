import { site, areas, faqs as homeFaqs } from './site';
import { services, type Service, type Faq } from './services';

const ORG = `${site.url}/#empresa`;
const WEB = `${site.url}/#web`;

export const orgSchema = () => ({
  '@type': ['ProfessionalService', 'Electrician'],
  '@id': ORG,
  name: site.name,
  alternateName: 'Sanes Ingenieria',
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: `${site.url}/logo.png`,
  image: `${site.url}/og-image.png`,
  telephone: site.phoneE164,
  email: site.email,
  priceRange: '€€',
  currenciesAccepted: 'EUR',
  knowsLanguage: 'es',
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.country,
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: site.region },
    ...areas.map((name) => ({ '@type': 'City', name })),
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '19:00',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: site.phoneE164,
    email: site.email,
    contactType: 'customer service',
    availableLanguage: 'Spanish',
    areaServed: 'ES',
  },
  knowsAbout: [
    'Ingeniería energética',
    'Energías renovables',
    'Eficiencia energética',
    'Ingeniería eléctrica',
    'Reglamento Electrotécnico para Baja Tensión (REBT)',
    'Certificado de eficiencia energética',
    'Certificado de instalación eléctrica',
    'Autoconsumo fotovoltaico',
    'Recarga de vehículo eléctrico (ITC-BT-52)',
    'Auditoría energética',
    'Topografía',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios de ingeniería',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', '@id': `${site.url}/servicios/${s.slug}/#servicio`, name: s.name, url: `${site.url}/servicios/${s.slug}/` },
    })),
  },
});

export const webSchema = () => ({
  '@type': 'WebSite',
  '@id': WEB,
  url: site.url,
  name: site.name,
  description: site.description,
  inLanguage: 'es-ES',
  publisher: { '@id': ORG },
});

export const pageSchema = (url: string, name: string, description: string) => ({
  '@type': 'WebPage',
  '@id': `${url}#pagina`,
  url,
  name,
  description,
  inLanguage: 'es-ES',
  isPartOf: { '@id': WEB },
  about: { '@id': ORG },
});

export const faqSchema = (list: readonly Faq[] = homeFaqs) => ({
  '@type': 'FAQPage',
  mainEntity: list.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const crumbSchema = (items: { name: string; url: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
});

export const serviceSchema = (s: Service) => ({
  '@type': 'Service',
  '@id': `${site.url}/servicios/${s.slug}/#servicio`,
  name: s.name,
  serviceType: s.name,
  description: s.description,
  url: `${site.url}/servicios/${s.slug}/`,
  provider: { '@id': ORG },
  areaServed: { '@type': 'AdministrativeArea', name: site.region },
  audience: { '@type': 'Audience', audienceType: 'Empresas y particulares' },
  offers: {
    '@type': 'Offer',
    description: 'Presupuesto gratuito y sin compromiso en menos de 24 horas',
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock',
    url: `${site.url}/servicios/${s.slug}/`,
  },
});

export const graph = (...nodes: object[]) => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes });
