import type { Metadata } from 'next';
import { getDict } from './i18n';
import { SITE_NAME, SITE_URL, pathFor, urlFor, type Locale, type PageKey } from './site';

export function buildMetadata(locale: Locale, page: PageKey): Metadata {
  const m = getDict(locale).meta[page];
  const url = urlFor(locale, page);
  return {
    metadataBase: new URL(SITE_URL),
    title: m.title,
    description: m.description,
    alternates: {
      canonical: pathFor(locale, page),
      languages: { tr: pathFor('tr', page), en: pathFor('en', page), 'x-default': pathFor('tr', page) },
    },
    openGraph: {
      type: 'website', url, siteName: SITE_NAME, title: m.title, description: m.description,
      locale: locale === 'tr' ? 'tr_TR' : 'en_US', alternateLocale: locale === 'tr' ? ['en_US'] : ['tr_TR'],
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Satuk' }],
    },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: ['/og-image.png'] },
  };
}

/** Sayfa tipine gore schema.org JSON-LD */
export function pageSchema(locale: Locale, page: PageKey) {
  const t = getDict(locale); const m = t.meta[page]; const url = urlFor(locale, page);
  const org = { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/logo/logo_kapali.svg` };
  const site = { '@type': 'WebSite', '@id': `${SITE_URL}/#site`, name: SITE_NAME, url: SITE_URL, inLanguage: ['tr', 'en'], publisher: { '@id': `${SITE_URL}/#org` } };
  const webpage = { '@type': page === 'contact' ? 'ContactPage' : page === 'faq' ? 'FAQPage' : 'WebPage', '@id': `${url}#page`, url, name: m.title, description: m.description, inLanguage: locale, isPartOf: { '@id': `${SITE_URL}/#site` } } as Record<string, unknown>;
  if (page === 'faq') webpage.mainEntity = t.faq.items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }));
  const graph: unknown[] = [org, site, webpage];
  if (page === 'home') graph.push({ '@type': 'SoftwareApplication', name: SITE_NAME, applicationCategory: 'HomeAutomationApplication', operatingSystem: 'Web', description: m.description, inLanguage: locale, offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' } });
  if (page !== 'home') graph.push({ '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: t.nav.home, item: urlFor(locale, 'home') },
    { '@type': 'ListItem', position: 2, name: m.title.split(' | ')[0], item: url },
  ] });
  return { '@context': 'https://schema.org', '@graph': graph };
}
