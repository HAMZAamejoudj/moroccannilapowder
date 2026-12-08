'use client';

import { useTranslations } from 'next-intl';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Link } from '@/i18n/navigation';

export default function LocaleError({ reset }: { error: Error; reset: () => void }) {
  const t = useTranslations('errors');

  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brass-100 text-brass-600">
        <AlertTriangle className="h-7 w-7" aria-hidden="true" />
      </div>
      <h1 className="mt-5 font-serif text-3xl font-semibold text-ink">{t('errorTitle')}</h1>
      <p className="mt-3 text-base leading-relaxed text-ink-muted">{t('errorBody')}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-lg bg-nila-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-nila-800"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>{t('retry')}</span>
        </button>
        <Link
          href="/"
          className="inline-flex items-center rounded-lg border border-sand-border bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-nila-800"
        >
          {t('backHome')}
        </Link>
      </div>
    </section>
  );
}
