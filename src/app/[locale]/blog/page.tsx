import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { blogArticles, blogCategories } from '@/data/blog';
import { BlogCatalogClient } from '@/components/BlogCatalogClient';
import { JsonLd } from '@/components/JsonLd';
import {
  buildStaticMetadata,
  buildBreadcrumbSchema,
  getStaticLocalizedUrl,
} from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'blogPage.seo' });
  return buildStaticMetadata({
    locale,
    route: '/blog',
    title: t('title'),
    description: t('description'),
    image: '/images/catalog/raw-saharan-nila.webp',
  });
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'blogPage' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  const breadcrumbs = buildBreadcrumbSchema([
    { name: tNav('home'), url: getStaticLocalizedUrl(locale, '/') },
    { name: tNav('blog'), url: getStaticLocalizedUrl(locale, '/blog') },
  ]);

  const localizedCategories = blogCategories.map((c) => ({
    id: c.id,
    label: c.labels[locale],
  }));

  return (
    <>
      <JsonLd data={breadcrumbs} />

      <div className="bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="max-w-3xl pb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-brass-600">
              {t('eyebrow')}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-bold text-nila-950 sm:text-5xl">
              {t('h1')}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              {t('subtitle')}
            </p>
          </header>

          <BlogCatalogClient
            articles={blogArticles}
            categories={localizedCategories}
            locale={locale}
            labels={{
              allCategories: t('allCategories'),
              featuredLabel: t('featuredLabel'),
              searchPlaceholder: t('searchPlaceholder'),
              clearSearch: t('clearSearch'),
              noResults: t('noResults'),
              readMore: t('readMore'),
              minRead: t('minRead'),
              illustrative: t('illustrative'),
            }}
          />
        </div>
      </div>
    </>
  );
}
