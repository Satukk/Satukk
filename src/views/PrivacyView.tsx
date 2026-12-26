import { getDict } from '@/lib/i18n';
import type { Locale } from '@/lib/site';

export function PrivacyView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <>
      <div className="page-glow" aria-hidden="true" />
      <div className="container prose-page">
        <p className="eyebrow">{t.privacy.eyebrow}</p>
        <h1 className="page-title">{t.privacy.title}</h1>
        <p className="muted small">{t.privacy.updated}</p>
        {t.privacy.sections.map(([h, p]) => (
          <section key={h} className="prose-section"><h2>{h}</h2><p className="muted">{p}</p></section>
        ))}
      </div>
    </>
  );
}
