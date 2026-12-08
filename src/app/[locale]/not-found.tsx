import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, Compass } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { localeLabels, type Locale } from '@/i18n/routing';

export default function LocaleNotFound() {
  const locale = useLocale() as Locale;
  const t = useTranslations('errors');
  const dir = localeLabels[locale]?.dir ?? 'ltr';

  return (
    <section
      dir={dir}
      className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-nila-50 text-nila-900">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-brass-600">
        {t('notFoundCode')}
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-ink">{t('notFoundTitle')}</h1>
      <p className="mt-3 text-base leading-relaxed text-ink-muted">{t('notFoundBody')}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-nila-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-nila-800"
        >
          <span>{t('backHome')}</span>
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-lg border border-sand-border bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-nila-800 hover:text-nila-900"
        >
          <span>{t('browseProducts')}</span>
        </Link>
      </div>
    </section>
  );
}
