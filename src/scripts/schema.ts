/** Generadores de datos estructurados (Schema.org, JSON-LD). */
import { site } from '../config/site';

export const abs = (path: string) => new URL(path, site.url).toString();

const sameAs = () => Object.values(site.social).filter(Boolean);

/** Entidad principal de la web (persona, empresa o negocio). Va en todas las páginas. */
export function entitySchema() {
  const s = site.schema;
  const base: Record<string, unknown> = {
    '@type': s.type,
    '@id': abs('/#entidad'),
    name: site.name,
    url: abs('/'),
    description: site.description,
    image: abs(site.ogImage),
  };
  if (s.type === 'Person') {
    if (s.jobTitle) base.jobTitle = s.jobTitle;
  } else {
    base.logo = abs(s.logo);
    if (s.founder) base.founder = { '@type': 'Person', name: s.founder };
    if (s.priceRange) base.priceRange = s.priceRange;
  }
  if (site.contact.email) base.email = site.contact.email;
  if (site.contact.phone) base.telephone = site.contact.phone;
  const hasAddress = Object.values(s.address).some(Boolean);
  if (hasAddress) base.address = { '@type': 'PostalAddress', ...s.address };
  if (s.areaServed.length) base.areaServed = s.areaServed;
  const links = sameAs();
  if (links.length) base.sameAs = links;
  return base;
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': abs('/#web'),
    url: abs('/'),
    name: site.name,
    inLanguage: site.lang,
    publisher: { '@id': abs('/#entidad') },
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.href),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function articleSchema(a: {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished: Date;
  dateModified?: Date;
  author?: string;
}) {
  return {
    '@type': 'BlogPosting',
    '@id': a.url + '#articulo',
    headline: a.title,
    description: a.description,
    image: a.image,
    url: a.url,
    mainEntityOfPage: a.url,
    inLanguage: site.lang,
    datePublished: a.datePublished.toISOString(),
    dateModified: (a.dateModified ?? a.datePublished).toISOString(),
    author: a.author
      ? { '@type': 'Person', name: a.author }
      : { '@id': abs('/#entidad') },
    publisher: { '@id': abs('/#entidad') },
  };
}

/** Une varios nodos en un único @graph. */
export const graph = (...nodes: Record<string, unknown>[]) => ({
  '@context': 'https://schema.org',
  '@graph': nodes,
});
