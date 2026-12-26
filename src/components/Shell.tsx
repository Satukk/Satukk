import { DeviceProvider } from '@/lib/devices';
import { Header } from './Header';
import { Footer } from './Footer';
import { getDict } from '@/lib/i18n';
import type { Locale, PageKey } from '@/lib/site';

/** Ortak sayfa iskeleti: ana icerige atla baglantisi, ust menu, <main>, alt bilgi. */
export function Shell({ locale, page, children }: { locale: Locale; page: PageKey | null; children: React.ReactNode }) {
  const t = getDict(locale);
  return (
    <DeviceProvider>
      <a className="skip-link" href="#main">{t.a11y.skip}</a>
      <Header locale={locale} page={page} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer locale={locale} />
    </DeviceProvider>
  );
}
