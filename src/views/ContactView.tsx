import { Clock, Mail, MapPin } from 'lucide-react';
import { ContactForm } from './ContactForm';
import { getDict } from '@/lib/i18n';
import type { Locale } from '@/lib/site';

const ICONS = [<Mail key="m" />, <MapPin key="p" />, <Clock key="c" />];

export function ContactView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <>
      <div className="page-glow" aria-hidden="true" />
      <div className="container contact-page">
        <section className="contact-left" aria-labelledby="contact-title">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h1 id="contact-title" className="page-title">{t.contact.title}</h1>
          <p className="muted only-desktop">{t.contact.text}</p>
          <p className="muted only-mobile">{t.contact.mobileText}</p>
          <ul className="info-list">
            {t.contact.info.map(([label, value], i) => (
              <li key={label} className="card info-card">
                <span className="icon-tile" aria-hidden="true">{ICONS[i]}</span>
                <div><span className="small muted">{label}</span>
                  {i === 0 ? <a className="info-value" href={`mailto:${value}`}>{value}</a> : <span className="info-value">{value}</span>}</div>
              </li>
            ))}
          </ul>
        </section>
        <section className="card form-card" aria-labelledby="form-title">
          <h2 id="form-title" className="form-title">{t.contact.formTitle}</h2>
          <ContactForm locale={locale} />
        </section>
      </div>
    </>
  );
}
