import Link from 'next/link';
import { ArrowRight, BedDouble, ChefHat, Clock, Cpu, Lightbulb, Plug, ShieldCheck, Smartphone, Sofa, Tv, Wifi } from 'lucide-react';
import { House } from '@/components/House';
import { RoomCardLive } from '@/components/Cards';
import { getDict } from '@/lib/i18n';
import { pathFor, type Locale } from '@/lib/site';

const FEATURE_ICONS = [<Lightbulb key="l" />, <Plug key="p" />, <Clock key="c" />, <ShieldCheck key="s" />];
const STEP_ICONS = [<Cpu key="c" />, <Wifi key="w" />, <Smartphone key="s" />];

export function HomeView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const panel = pathFor(locale, 'panel');
  const mini = [
    { n: t.rooms.mutfak, sub: t.state.lightOn, on: true, icon: <ChefHat /> },
    { n: t.rooms.salon, sub: t.state.lightOff, on: false, icon: <Sofa /> },
    { n: t.rooms.yatak, sub: t.state.lightOff, on: false, icon: <BedDouble /> },
    { n: t.plugs.tv, sub: t.state.plugOn, on: true, icon: <Tv /> },
  ];
  return (
    <>
      <div className="page-glow" aria-hidden="true" />

      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="badge"><i aria-hidden="true" />{t.hero.badge}</p>
          <h1 id="hero-title">{t.hero.title}</h1>
          <p className="lead hero-text"><span className="only-desktop">{t.hero.text}</span><span className="only-mobile">{t.hero.textShort}</span></p>
          <div className="hero-actions">
            <Link href={panel} className="btn btn-primary">{t.hero.cta}<ArrowRight aria-hidden="true" /></Link>
            <Link href="#how-it-works" className="btn btn-secondary">{t.hero.ctaSecondary}</Link>
          </div>
          <ul className="hero-stats">
            {t.hero.stats.map(([n, l]) => (
              <li key={l}><strong>{n}</strong><span>{l}</span></li>
            ))}
          </ul>
        </div>
        <div className="hero-visual">
          <House locale={locale} />
          <div className="hero-room-card"><RoomCardLive room="mutfak" locale={locale} /></div>
          <p className="hero-hint small muted">{t.hero.hint}</p>
        </div>
      </section>

      <section id="features" className="section container" aria-labelledby="features-title">
        <div className="section-head">
          <p className="eyebrow">{t.features.eyebrow}</p>
          <h2 id="features-title">{t.features.title}</h2>
          <p>{t.features.text}</p>
        </div>
        <ul className="grid grid-4">
          {t.features.items.map(([title, text], i) => (
            <li key={title} className="card feature-card">
              <span className="icon-tile" aria-hidden="true">{FEATURE_ICONS[i]}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="how-it-works" className="section container" aria-labelledby="how-title">
        <div className="section-head">
          <p className="eyebrow">{t.steps.eyebrow}</p>
          <h2 id="how-title">{t.steps.title}</h2>
          <p>{t.steps.text}</p>
        </div>
        <ol className="grid grid-3">
          {t.steps.items.map(([title, text], i) => (
            <li key={title} className="card step-card">
              <div className="step-top"><span className="step-num" aria-hidden="true">{i + 1}</span><span className="step-icon" aria-hidden="true">{STEP_ICONS[i]}</span></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section container preview" aria-labelledby="preview-title">
        <div className="preview-copy">
          <p className="eyebrow">{t.previewSection.eyebrow}</p>
          <h2 id="preview-title">{t.previewSection.title}</h2>
          <p className="muted">{t.previewSection.text}</p>
          <Link href={panel} className="btn btn-primary btn-block btn-block-m">{t.previewSection.cta}<ArrowRight aria-hidden="true" /></Link>
        </div>
        <div className="mini-window card" aria-hidden="true">
          <div className="mini-bar"><i /><i /><i /><span>{t.previewSection.window}</span></div>
          <div className="mini-grid">
            {mini.map((m) => (
              <div key={m.n} className="device-card" data-on={m.on}>
                <span className="device-tile">{m.icon}</span>
                <span className="device-text"><span className="device-name">{m.n}</span><span className="device-sub">{m.sub}</span></span>
                <span className="toggle" data-checked={m.on} />
              </div>
            ))}
          </div>
          <div className="mini-slider">
            <div className="mini-slider-top"><span>{t.previewSection.brightness}</span><span>%72</span></div>
            <div className="range-track"><div className="range-fill" style={{ width: '72%' }} /><div className="range-knob" style={{ left: '72%' }} /></div>
          </div>
        </div>
      </section>

      <section className="section container" aria-labelledby="cta-title">
        <div className="cta-box">
          <div><h2 id="cta-title">{t.cta.title}</h2><p>{t.cta.text}</p></div>
          <Link href={panel} className="btn btn-primary">{t.cta.button}<ArrowRight aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
