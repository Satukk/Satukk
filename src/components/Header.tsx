'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Cpu, Globe, House, Mail, Menu, Moon, SlidersHorizontal, Sparkles, Sun, X } from 'lucide-react';
import { Logo } from './Logo';
import { Toggle } from './Toggle';
import { getDict } from '@/lib/i18n';
import { pathFor, type Locale, type PageKey } from '@/lib/site';
import { applyTheme, currentTheme, type Theme } from '@/lib/theme';

interface Props { locale: Locale; page: PageKey | null }

export function Header({ locale, page }: Props) {
  const t = getDict(locale);
  const home = pathFor(locale, 'home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>('dark');
  const menuBtn = useRef<HTMLButtonElement>(null);
  const langWrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTheme(currentTheme());
    const on = (e: Event) => setTheme((e as CustomEvent<Theme>).detail);
    window.addEventListener('satuk-theme', on);
    return () => window.removeEventListener('satuk-theme', on);
  }, []);

  const toggleTheme = () => applyTheme(theme === 'dark' ? 'light' : 'dark');

  // Dil menusu: disari tiklayinca / Esc ile kapat
  useEffect(() => {
    if (!langOpen) return;
    const click = (e: MouseEvent) => { if (!langWrap.current?.contains(e.target as Node)) setLangOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setLangOpen(false); };
    document.addEventListener('mousedown', click); document.addEventListener('keydown', key);
    return () => { document.removeEventListener('mousedown', click); document.removeEventListener('keydown', key); };
  }, [langOpen]);

  // Mobil menu: kaydirmayi kilitle, Esc ile kapat
  const closeMenu = useCallback(() => { setMenuOpen(false); menuBtn.current?.focus(); }, []);
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') closeMenu(); };
    const mq = window.matchMedia('(min-width: 1024px)');
    const resize = () => { if (mq.matches) setMenuOpen(false); };
    document.addEventListener('keydown', key); mq.addEventListener('change', resize);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', key); mq.removeEventListener('change', resize); };
  }, [menuOpen, closeMenu]);

  const items: { key: string; href: string; label: string; active: boolean; icon: React.ReactNode }[] = [
    { key: 'home', href: home, label: t.nav.home, active: false, icon: <House /> },
    { key: 'features', href: `${home}#features`, label: t.nav.features, active: false, icon: <Sparkles /> },
    { key: 'how', href: `${home}#how-it-works`, label: t.nav.how, active: false, icon: <Cpu /> },
    { key: 'panel', href: pathFor(locale, 'panel'), label: t.nav.panel, active: page === 'panel', icon: <SlidersHorizontal /> },
    { key: 'contact', href: pathFor(locale, 'contact'), label: t.nav.contact, active: page === 'contact', icon: <Mail /> },
  ];
  const desktopItems = items.filter((i) => i.key !== 'home');
  const hrefFor = (l: Locale) => pathFor(l, page ?? 'home');

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href={home} className="logo-link" aria-label={t.a11y.home}><Logo height={36} label="Satuk" /></Link>

        <nav className="nav-desktop" aria-label={t.a11y.mainNav}>
          {desktopItems.map((i) => (
            <Link key={i.key} href={i.href} aria-current={i.active ? 'page' : undefined} className="nav-link" data-active={i.active}>{i.label}</Link>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang" ref={langWrap}>
            <button type="button" className="icon-btn lang-btn" aria-expanded={langOpen} aria-controls="lang-list" aria-label={`${locale.toUpperCase()}, ${t.a11y.langMenu}`} onClick={() => setLangOpen((v) => !v)}>
              <Globe className="lang-globe" aria-hidden="true" />
              <span>{locale.toUpperCase()}</span>
              <ChevronDown className="lang-chev" aria-hidden="true" />
            </button>
            {langOpen && (
              <ul id="lang-list" className="lang-list">
                {(['tr', 'en'] as Locale[]).map((l) => (
                  <li key={l}>
                    <Link href={hrefFor(l)} lang={l} hrefLang={l} className="lang-item" aria-current={l === locale ? 'true' : undefined} onClick={() => setLangOpen(false)}>
                      <span>{l === 'tr' ? 'Türkçe' : 'English'}</span>{l === locale && <Check aria-hidden="true" />}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button type="button" className="icon-btn theme-btn" onClick={toggleTheme} aria-label={theme === 'dark' ? t.a11y.themeToLight : t.a11y.themeToDark}>
            {theme === 'dark' ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
          </button>

          <Link href={pathFor(locale, 'panel')} className="btn btn-primary header-cta">{t.nav.goPanel}</Link>

          <button ref={menuBtn} type="button" className="icon-btn menu-btn" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? t.a11y.menuClose : t.a11y.menuOpen} onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="mobile-menu" role="dialog" aria-modal="true" aria-label={t.a11y.mainNav}>
          <nav className="container mobile-menu-inner" aria-label={t.a11y.mainNav}>
            <ul className="mm-links">
              {items.map((i) => (
                <li key={i.key}>
                  <Link href={i.href} className="mm-link" data-active={i.active} aria-current={i.active ? 'page' : undefined} onClick={() => setMenuOpen(false)} autoFocus={i.key === 'home'}>
                    {i.icon}<span>{i.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mm-group">
              <span className="mm-label" id="mm-lang">{t.nav.language}</span>
              <div className="segmented" role="group" aria-labelledby="mm-lang">
                {(['tr', 'en'] as Locale[]).map((l) => (
                  <Link key={l} href={hrefFor(l)} lang={l} hrefLang={l} aria-current={l === locale ? 'true' : undefined} data-active={l === locale} onClick={() => setMenuOpen(false)}>{l === 'tr' ? 'Türkçe' : 'English'}</Link>
                ))}
              </div>
            </div>
            <div className="mm-group">
              <span className="mm-label" id="mm-theme">{t.nav.themeLabel}</span>
              <div className="mm-theme" onClick={toggleTheme}>
                {theme === 'dark' ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
                <span id="mm-theme-text">{theme === 'dark' ? t.nav.night : t.nav.day}</span>
                <Toggle on={theme === 'dark'} onChange={toggleTheme} label={t.nav.night} />
              </div>
            </div>
            <Link href={pathFor(locale, 'panel')} className="btn btn-primary btn-block mm-cta" onClick={() => setMenuOpen(false)}>{t.nav.goPanel}<ArrowRight aria-hidden="true" /></Link>
          </nav>
        </div>
      )}
    </header>
  );
}
