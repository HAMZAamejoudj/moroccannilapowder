'use client';

import { useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { CheckCircle2, Send, AlertCircle } from 'lucide-react';
import { products } from '@/data/products';
import type { Locale } from '@/i18n/routing';

interface FormState {
  name: string;
  company: string;
  email: string;
  country: string;
  inquiryType: 'bulk' | 'privateLabel' | 'samples' | 'distribution';
  product: string;
  volume: string;
  message: string;
}

export function ContactForm() {
  const locale = useLocale() as Locale;
  const t = useTranslations('contactPage.form');

  const initialProduct = products[0].translations[locale].shortTitle;

  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    country: '',
    inquiryType: 'bulk',
    product: initialProduct,
    volume: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState | 'server', string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = t('errors.name');
    if (form.company.trim().length < 2) next.company = t('errors.company');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = t('errors.email');
    if (form.country.trim().length < 2) next.country = t('errors.country');
    if (form.message.trim().length < 15) next.message = t('errors.message');
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setErrors({});
    try {
      const honeypot = new FormData(e.currentTarget as HTMLFormElement).get('website');
      if (honeypot) {
        setErrors({ server: t('errors.server') });
        return;
      }
      const refId = `MNP-${crypto.randomUUID().slice(0, 12).toUpperCase()}`;
      const payload = new FormData();
      payload.set('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || 'fcd22b6a-e86f-42d0-b7f4-8dad051746b6');
      payload.set('subject', `[${refId}] B2B inquiry`);
      payload.set('from_name', 'MoroccanNilaPowder.com B2B Desk');
      payload.set('name', form.name.trim());
      payload.set('company', form.company.trim());
      payload.set('email', form.email.trim());
      payload.set('country', form.country.trim());
      payload.set('inquiryType', form.inquiryType);
      payload.set('product', form.product);
      payload.set('volume', form.volume.trim());
      payload.set('message', form.message.trim());
      payload.set('locale', locale);

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      });
      const data = (await res.json()) as { success?: boolean };
      if (!res.ok || data.success !== true) {
        setErrors({ server: t('errors.server') });
      } else {
        setReferenceId(refId);
      }
    } catch {
      setErrors({ server: t('errors.server') });
    } finally {
      setSubmitting(false);
    }
  }

  if (referenceId) {
    return (
      <div className="rounded-2xl border border-sand-border bg-white p-8 text-center sm:p-10">
        <CheckCircle2 className="mx-auto h-12 w-12 text-nila-800" aria-hidden="true" />
        <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">{t('successTitle')}</h2>
        <p className="mt-2 inline-block rounded-full bg-nila-50 px-3 py-1 text-xs font-semibold text-nila-900">
          {referenceId}
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
          {t('successBody')}
        </p>
        <button
          type="button"
          onClick={() => {
            setReferenceId(null);
            setForm({
              name: '',
              company: '',
              email: '',
              country: '',
              inquiryType: 'bulk',
              product: initialProduct,
              volume: '',
              message: '',
            });
          }}
          className="mt-6 rounded-lg border border-sand-border bg-canvas px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-nila-800 hover:text-nila-900"
        >
          {t('reset')}
        </button>
      </div>
    );
  }

  const inputClass =
    'mt-1.5 block w-full rounded-lg border border-sand-border bg-canvas/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-nila-800 focus:bg-white focus:outline-none';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-sand-border bg-white p-6 sm:p-8"
    >
      <div className="hidden" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
      <h2 className="font-serif text-2xl font-semibold text-ink">{t('heading')}</h2>

      {errors.server && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errors.server}</span>
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
            {t('nameLabel')} *
          </label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder={t('namePlaceholder')}
            aria-invalid={Boolean(errors.name)}
            className={inputClass}
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-company" className="block text-sm font-medium text-ink">
            {t('companyLabel')} *
          </label>
          <input
            id="contact-company"
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder={t('companyPlaceholder')}
            aria-invalid={Boolean(errors.company)}
            className={inputClass}
          />
          {errors.company && <p className="mt-1 text-xs text-red-700">{errors.company}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
            {t('emailLabel')} *
          </label>
          <input
            id="contact-email"
            type="email"
            dir="ltr"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder={t('emailPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="contact-country" className="block text-sm font-medium text-ink">
            {t('countryLabel')} *
          </label>
          <input
            id="contact-country"
            type="text"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            placeholder={t('countryPlaceholder')}
            aria-invalid={Boolean(errors.country)}
            className={inputClass}
          />
          {errors.country && <p className="mt-1 text-xs text-red-700">{errors.country}</p>}
        </div>

        <div>
          <label htmlFor="contact-type" className="block text-sm font-medium text-ink">
            {t('inquiryTypeLabel')}
          </label>
          <select
            id="contact-type"
            value={form.inquiryType}
            onChange={(e) =>
              setForm({ ...form, inquiryType: e.target.value as FormState['inquiryType'] })
            }
            className={inputClass}
          >
            <option value="bulk">{t('inquiryTypes.bulk')}</option>
            <option value="privateLabel">{t('inquiryTypes.privateLabel')}</option>
            <option value="samples">{t('inquiryTypes.samples')}</option>
            <option value="distribution">{t('inquiryTypes.distribution')}</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-product" className="block text-sm font-medium text-ink">
            {t('productLabel')}
          </label>
          <select
            id="contact-product"
            value={form.product}
            onChange={(e) => setForm({ ...form, product: e.target.value })}
            className={inputClass}
          >
            {products.map((p) => (
              <option key={p.id} value={p.translations[locale].shortTitle}>
                {p.translations[locale].shortTitle}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-volume" className="block text-sm font-medium text-ink">
          {t('volumeLabel')}
        </label>
        <input
          id="contact-volume"
          type="text"
          value={form.volume}
          onChange={(e) => setForm({ ...form, volume: e.target.value })}
          placeholder={t('volumePlaceholder')}
          className={inputClass}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
          {t('messageLabel')} *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder={t('messagePlaceholder')}
          aria-invalid={Boolean(errors.message)}
          className={inputClass}
        />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-nila-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-nila-800 disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
        <span>{submitting ? t('submitting') : t('submit')}</span>
      </button>
    </form>
  );
}
