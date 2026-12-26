export const LOCALES = ['tr', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

/** Canli adres. Yayina alinca NEXT_PUBLIC_SITE_URL ortam degiskeniyle degistir. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://satuk.example').replace(/\/$/, '');
export const SITE_NAME = 'Satuk';

export type PageKey = 'home' | 'panel' | 'contact' | 'faq' | 'privacy';

const PATHS: Record<Locale, Record<PageKey, string>> = {
  tr: { home: '/', panel: '/panel/', contact: '/iletisim/', faq: '/sss/', privacy: '/gizlilik/' },
  en: { home: '/en/', panel: '/en/panel/', contact: '/en/contact/', faq: '/en/faq/', privacy: '/en/privacy/' },
};

export const pathFor = (locale: Locale, page: PageKey) => PATHS[locale][page];
export const urlFor = (locale: Locale, page: PageKey) => SITE_URL + pathFor(locale, page);
export const otherLocale = (l: Locale): Locale => (l === 'tr' ? 'en' : 'tr');
export const ALL_PAGES: PageKey[] = ['home', 'panel', 'contact', 'faq', 'privacy'];
