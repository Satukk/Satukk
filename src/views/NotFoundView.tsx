'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Shell } from '@/components/Shell';
import { House } from '@/components/House';
import { getDict } from '@/lib/i18n';
import { pathFor, type Locale } from '@/lib/site';

/** 404: adres /en ile basliyorsa Ingilizce, degilse Turkce gosterilir (statik 404.html tek dosya oldugu icin istemcide secilir). */
export function NotFoundView() {
  const [locale, setLocale] = useState<Locale>('tr');
  useEffect(() => {
    const l: Locale = window.location.pathname.startsWith('/en') ? 'en' : 'tr';
    setLocale(l); document.documentElement.lang = l; document.title = getDict(l).meta.notFound.title;
  }, []);
  const t = getDict(locale);
  return (
    <Shell locale={locale} page={null}>
      <div className="page-glow" aria-hidden="true" />
      <section className="container nf" aria-labelledby="nf-title">
        <div className="nf-copy">
          <p className="nf-code" aria-hidden="true">{t.notFound.code}</p>
          <p className="eyebrow">{t.notFound.label}</p>
          <h1 id="nf-title">{t.notFound.title}</h1>
          <p className="lead">{t.notFound.text}</p>
          <div className="hero-actions">
            <Link href={pathFor(locale, 'home')} className="btn btn-primary">{t.notFound.home}<ArrowRight aria-hidden="true" /></Link>
            <Link href={pathFor(locale, 'panel')} className="btn btn-secondary">{t.notFound.panel}</Link>
          </div>
        </div>
        <div className="nf-house"><House locale={locale} /></div>
      </section>
    </Shell>
  );
}
