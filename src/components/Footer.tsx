import Link from 'next/link';
import { Logo } from './Logo';
import { getDict } from '@/lib/i18n';
import { pathFor, type Locale } from '@/lib/site';

export function Footer({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const home = pathFor(locale, 'home');
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href={home} aria-label={t.a11y.home}><Logo height={36} label="Satuk" /></Link>
            <p className="muted">{t.footer.text}</p>
          </div>
          <nav aria-label={t.a11y.footerNav} className="footer-cols">
            <div>
              <h2 className="footer-h">{t.footer.site}</h2>
              <ul>
                <li><Link href={`${home}#features`}>{t.nav.features}</Link></li>
                <li><Link href={`${home}#how-it-works`}>{t.nav.how}</Link></li>
                <li><Link href={pathFor(locale, 'panel')}>{t.nav.panel}</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="footer-h">{t.footer.support}</h2>
              <ul>
                <li><Link href={pathFor(locale, 'contact')}>{t.nav.contact}</Link></li>
                <li><Link href={pathFor(locale, 'faq')}>{t.footer.faq}</Link></li>
                <li><Link href={pathFor(locale, 'privacy')}>{t.footer.privacy}</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="footer-h">{t.footer.language}</h2>
              <ul>
                <li><Link href={pathFor('tr', 'home')} lang="tr" hrefLang="tr" aria-current={locale === 'tr' ? 'true' : undefined}>Türkçe</Link></li>
                <li><Link href={pathFor('en', 'home')} lang="en" hrefLang="en" aria-current={locale === 'en' ? 'true' : undefined}>English</Link></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>{t.footer.copy}</span>
          <span>{t.footer.school}</span>
        </div>
      </div>
    </footer>
  );
}
