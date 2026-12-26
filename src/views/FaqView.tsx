import { getDict } from '@/lib/i18n';
import type { Locale } from '@/lib/site';

export function FaqView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <>
      <div className="page-glow" aria-hidden="true" />
      <div className="container prose-page">
        <p className="eyebrow">{t.faq.eyebrow}</p>
        <h1 className="page-title">{t.faq.title}</h1>
        <p className="muted">{t.faq.text}</p>
        <div className="faq-list">
          {t.faq.items.map(([q, a]) => (
            <details key={q} className="card faq-item">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
