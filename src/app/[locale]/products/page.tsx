import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { products } from '@/data/products';
import { ProductCatalogClient } from '@/components/ProductCatalogClient';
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
  const t = await getTranslations({ locale, namespace: 'productsPage.seo' });
  return buildStaticMetadata({
    locale,
    route: '/products',
    title: t('title'),
    description: t('description'),
    image: '/images/catalog/raw-saharan-nila.webp',
  });
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'productsPage' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  const breadcrumbs = buildBreadcrumbSchema([
    { name: tNav('home'), url: getStaticLocalizedUrl(locale, '/') },
    { name: tNav('products'), url: getStaticLocalizedUrl(locale, '/products') },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} />

      <section className="border-b border-sand-border bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-brass-600">
            {t('eyebrow')}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-nila-950 sm:text-5xl">
            {t('h1')}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {t('subtitle')}
          </p>
        </div>
      </section>

      <section className="bg-canvas py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalogClient
            items={products}
            locale={locale}
            labels={{
              all: t('filterAll'),
              raw: t('filterRaw'),
              formulated: t('filterFormulated'),
              viewDetails: t('viewDetails'),
              moqLabel: t('moqLabel'),
            }}
          />

          <div className="mt-14 rounded-2xl border border-sand-border bg-white p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-serif text-2xl font-semibold text-nila-950 sm:text-3xl">
                  {t('bulkBanner.heading')}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {t('bulkBanner.description')}
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-nila-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-nila-800"
              >
                <span>{t('bulkBanner.cta')}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
