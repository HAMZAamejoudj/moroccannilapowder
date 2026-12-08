'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { ArrowRight, Clock, Search, X } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { BlogArticle, BlogCategoryId } from '@/data/blog';

interface CategoryOption {
  id: BlogCategoryId;
  label: string;
}

export function BlogCatalogClient({
  articles,
  categories,
  locale,
  labels,
}: {
  articles: BlogArticle[];
  categories: CategoryOption[];
  locale: Locale;
  labels: {
    allCategories: string;
    featuredLabel: string;
    searchPlaceholder: string;
    clearSearch: string;
    noResults: string;
    readMore: string;
    minRead: string;
    illustrative: string;
  };
}) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | BlogCategoryId>('all');
  const [query, setQuery] = useState('');

  const featuredArticle = articles.find((a) => a.featured) ?? articles[0];

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      if (selectedCategory !== 'all' && article.categoryId !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const t = article.translations[locale];
      return (
        t.title.toLowerCase().includes(q) ||
        t.excerpt.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [articles, locale, query, selectedCategory]);

  const showFeatured = selectedCategory === 'all' && query.trim() === '' && Boolean(featuredArticle);
  const gridArticles = showFeatured
    ? filteredArticles.filter((a) => a.id !== featuredArticle.id)
    : filteredArticles;

  const featuredT = featuredArticle?.translations[locale];

  return (
    <div className="space-y-10">
      {/* Featured Article Highlight */}
      {showFeatured && featuredArticle && featuredT && (
        <Link
          href={{ pathname: '/blog/[slug]', params: { slug: featuredArticle.slugs[locale] } }}
          className="group grid overflow-hidden rounded-2xl border border-sand-border bg-white transition hover:border-nila-700/50 lg:grid-cols-12"
        >
          <div className="relative aspect-video w-full overflow-hidden bg-sand lg:col-span-6 lg:aspect-auto lg:min-h-[320px]">
            <Image
              src={featuredArticle.image}
              alt={featuredT.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-bold uppercase tracking-wider text-brass-600">
                {labels.featuredLabel}
              </span>
              <span className="text-sand-border">•</span>
              <span className="font-semibold text-nila-900">{featuredT.category}</span>
              <span className="text-sand-border">•</span>
              <span className="inline-flex items-center gap-1 text-ink-muted">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {featuredT.readMinutes} {labels.minRead}
              </span>
            </div>
            <h2 className="mt-3 font-serif text-2xl font-bold leading-snug text-nila-950 transition group-hover:text-nila-800 sm:text-3xl">
              {featuredT.title}
            </h2>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {featuredT.excerpt}
            </p>
            <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-nila-900">
              <span>{labels.readMore}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </div>
          </div>
        </Link>
      )}

      {/* Search + Category Filters */}
      <div className="flex flex-col gap-4 border-y border-sand-border py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            aria-pressed={selectedCategory === 'all'}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
              selectedCategory === 'all'
                ? 'bg-nila-900 text-white'
                : 'border border-sand-border bg-white text-ink hover:border-nila-800 hover:text-nila-900'
            }`}
          >
            {labels.allCategories}
          </button>
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                aria-pressed={active}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-nila-900 text-white'
                    : 'border border-sand-border bg-white text-ink hover:border-nila-800 hover:text-nila-900'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full shrink-0 lg:w-72">
          <Search
            className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            aria-label={labels.searchPlaceholder}
            className="w-full rounded-lg border border-sand-border bg-white py-2 ps-9 pe-8 text-sm text-ink placeholder:text-ink-muted/70 focus:border-nila-800 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={labels.clearSearch}
              className="absolute end-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Continuous Responsive 3-Column Grid (3 desktop, 2 tablet, 1 mobile) */}
      {gridArticles.length === 0 ? (
        <div className="rounded-2xl border border-sand-border bg-white p-10 text-center">
          <p className="text-sm font-medium text-ink-muted">{labels.noResults}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gridArticles.map((article) => {
            const a = article.translations[locale];
            return (
              <Link
                key={article.id}
                href={{ pathname: '/blog/[slug]', params: { slug: article.slugs[locale] } }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-border bg-white transition hover:border-nila-700/50"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-sand">
                  <Image
                    src={article.image}
                    alt={a.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-brass-600">{a.category}</span>
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {a.readMinutes} {labels.minRead}
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-serif text-xl font-bold leading-snug text-nila-950 transition group-hover:text-nila-800">
                    {a.title}
                  </h2>

                  <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {a.excerpt}
                  </p>

                  {(article.image.includes('concept') || article.image.endsWith('.jpg')) && <p className="mt-3 text-xs text-ink-muted">{labels.illustrative}</p>}
                  <div className="mt-5 border-t border-sand-border pt-4">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-nila-900">
                      <span>{labels.readMore}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
