'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/i18n/routing';
import type { ProductItem, ProductCategory } from '@/data/products';
import { ProductCard } from './ProductCard';

export function ProductCatalogClient({
  items,
  locale,
  labels,
}: {
  items: ProductItem[];
  locale: Locale;
  labels: {
    all: string;
    raw: string;
    formulated: string;
    viewDetails: string;
    moqLabel: string;
  };
}) {
  const [filter, setFilter] = useState<'all' | ProductCategory>('all');

  const [query, setQuery] = useState('');
  const t = useTranslations('productsPage');
  const filtered = items.filter((item) => (filter === 'all' || item.category === filter) &&
    [item.translations[locale].name, item.translations[locale].shortTitle, item.translations[locale].summary, item.sku].join(' ').toLocaleLowerCase(locale).includes(query.trim().toLocaleLowerCase(locale)));

  const buttons: { id: 'all' | ProductCategory; label: string }[] = [
    { id: 'all', label: labels.all },
    { id: 'raw', label: labels.raw },
    { id: 'fine', label: labels.formulated },
  ];

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-2.5">
        {buttons.map((btn) => {
          const active = filter === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              aria-pressed={active}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? 'bg-nila-900 text-white'
                  : 'border border-sand-border bg-white text-ink hover:border-nila-800 hover:text-nila-900'
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p aria-live="polite" className="text-sm text-ink-muted">{filtered.length} / {items.length}</p>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label={t('searchPlaceholder')} placeholder={t('searchPlaceholder')} className="w-full rounded-lg border border-sand-border bg-white px-4 py-2 text-sm sm:w-72" />
      </div>
      {!filtered.length && <p role="status" className="py-8 text-ink-muted">{t('noResults')}</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            locale={locale}
            ctaLabel={labels.viewDetails}
            moqLabel={labels.moqLabel}
          />
        ))}
      </div>
    </div>
  );
}
