'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Send } from 'lucide-react';
import { getDict } from '@/lib/i18n';
import { pathFor, type Locale } from '@/lib/site';

type Field = 'name' | 'email' | 'topic' | 'message' | 'consent';
type Errors = Partial<Record<Field, string>>;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const W3F_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '188ecda0-e97e-4513-b80a-8cd91be49fcf'; // Web3Forms anahtari herkese aciktir (sayfada gorunmesi normal)
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || (W3F_KEY ? 'https://api.web3forms.com/submit' : undefined);

export function ContactForm({ locale }: { locale: Locale }) {
  const t = getDict(locale); const e = t.contact.errors;
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
  const form = useRef<HTMLFormElement>(null);

  const validate = (fd: FormData): Errors => {
    const err: Errors = {};
    const name = String(fd.get('name') || '').trim(); const email = String(fd.get('email') || '').trim();
    const message = String(fd.get('message') || '').trim();
    if (name.length < 2) err.name = e.name;
    if (!email) err.email = e.emailEmpty; else if (!EMAIL.test(email)) err.email = e.emailBad;
    if (!fd.get('topic')) err.topic = e.topic;
    if (!message) err.message = e.messageEmpty; else if (message.length < 10) err.message = e.messageShort;
    if (!fd.get('consent')) err.consent = e.consent;
    return err;
  };

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const err = validate(fd); setErrors(err);
    const first = (['name', 'email', 'topic', 'message', 'consent'] as Field[]).find((k) => err[k]);
    if (first) { form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    setStatus('sending');
    try {
      if (ENDPOINT) {
        const data: Record<string, FormDataEntryValue> = Object.fromEntries(fd);
        if (W3F_KEY) { data.access_key = W3F_KEY; data.subject = `Satuk iletisim: ${String(data.topic)}`; data.from_name = String(data.name); }
        const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(String(res.status));
        const out = await res.json().catch(() => ({ success: true }));
        if (out && out.success === false) throw new Error('rejected');
      } else await new Promise((r) => setTimeout(r, 700)); // endpoint yoksa demo gonderim
      setStatus('done');
    } catch { setStatus('failed'); }
  };

  // Alan degisince o alanin hatasini temizle
  const clear = (k: Field) => () => setErrors((p) => (p[k] ? { ...p, [k]: undefined } : p));
  const inv = (k: Field) => (errors[k] ? true : undefined);
  const desc = (k: Field) => (errors[k] ? `err-${k}` : undefined);
  const Err = ({ k }: { k: Field }) => (errors[k] ? <p id={`err-${k}`} className="field-error">{errors[k]}</p> : null);
  const [consentBefore, consentAfter] = t.contact.consent.split(t.contact.consentLink);
  const count = Object.values(errors).filter(Boolean).length;

  if (status === 'done') {
    return (
      <div className="form-success" role="status">
        <p>{t.contact.success}</p>
        <button type="button" className="btn btn-secondary" onClick={() => { setStatus('idle'); setErrors({}); }}>{t.contact.newMessage}</button>
      </div>
    );
  }

  return (
    <form ref={form} noValidate onSubmit={onSubmit} className="contact-form" aria-describedby={count ? 'form-summary' : undefined}>
      {count > 0 && <p id="form-summary" className="field-error form-summary" role="alert">{t.contact.fixErrors}</p>}
      {status === 'failed' && <p className="field-error form-summary" role="alert">{e.send}</p>}
      <div className="field">
        <label htmlFor="f-name">{t.contact.name}</label>
        <input id="f-name" name="name" className="input" autoComplete="name" placeholder={t.contact.namePh} aria-invalid={inv('name')} aria-describedby={desc('name')} onChange={clear('name')} />
        <Err k="name" />
      </div>
      <div className="field">
        <label htmlFor="f-email">{t.contact.email}</label>
        <input id="f-email" name="email" type="email" inputMode="email" className="input" autoComplete="email" placeholder={t.contact.emailPh} aria-invalid={inv('email')} aria-describedby={desc('email')} onChange={clear('email')} />
        <Err k="email" />
      </div>
      <div className="field">
        <label htmlFor="f-topic">{t.contact.topic}</label>
        <select id="f-topic" name="topic" className="input" defaultValue="" aria-invalid={inv('topic')} aria-describedby={desc('topic')} onChange={clear('topic')}>
          <option value="" disabled>{t.contact.topicPh}</option>
          {t.contact.topics.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <Err k="topic" />
      </div>
      <div className="field">
        <label htmlFor="f-message">{t.contact.message}</label>
        <textarea id="f-message" name="message" className="input" rows={5} placeholder={t.contact.messagePh} aria-invalid={inv('message')} aria-describedby={desc('message')} onChange={clear('message')} />
        <Err k="message" />
      </div>
      <div className="field">
        <div className="check">
          <input id="f-consent" name="consent" type="checkbox" aria-invalid={inv('consent')} aria-describedby={desc('consent')} onChange={clear('consent')} />
          <label htmlFor="f-consent">{consentBefore}<Link href={pathFor(locale, 'privacy')}>{t.contact.consentLink}</Link>{consentAfter}</label>
        </div>
        <Err k="consent" />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-block btn-block-m" disabled={status === 'sending'} aria-disabled={status === 'sending'}>
          {status === 'sending' ? t.contact.sending : t.contact.submit}<Send aria-hidden="true" />
        </button>
        <p className="small muted">{t.contact.allRequired}</p>
      </div>
    </form>
  );
}
