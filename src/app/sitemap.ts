import type { MetadataRoute } from 'next';
import { ALL_PAGES, LOCALES, urlFor } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-26');
  return ALL_PAGES.flatMap((page) =>
    LOCALES.map((locale) => ({
      url: urlFor(locale, page),
      lastModified,
      changeFrequency: page === 'home' ? ('weekly' as const) : ('monthly' as const),
      priority: page === 'home' ? 1 : page === 'privacy' ? 0.3 : 0.7,
      alternates: { languages: { tr: urlFor('tr', page), en: urlFor('en', page) } },
    })),
  );
}
