import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, CheckCircle2, ChevronRight, FlaskConical, FileText } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { locales, type Locale } from '@/i18n/routing';
import { products, getProductBySlug, isRetiredProductSlug } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { JsonLd } from '@/components/JsonLd';
import {
  buildDynamicMetadata,
  buildProductSchema,
  buildFaqSchema,
  buildBreadcrumbSchema,
  getStaticLocalizedUrl,
  getProductLocalizedUrl,
} from '@/lib/seo';

export function generateStaticParams() {
  const params: { locale: Locale; slug: string }[] = [];
  for (const locale of locales) {
    for (const product of products) {
      params.push({ locale, slug: product.slugs[locale] });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProductBySlug(locale, slug);
  if (!product) return {};

  const t = product.translations[locale];
  const urls = {
    en: getProductLocalizedUrl('en', product.slugs),
    fr: getProductLocalizedUrl('fr', product.slugs),
    ar: getProductLocalizedUrl('ar', product.slugs),
    es: getProductLocalizedUrl('es', product.slugs),
  };

  return buildDynamicMetadata({
    locale,
    urls,
    title: t.seoTitle,
    description: `${t.shortTitle}. ${t.seoDescription}`,
    image: product.image,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const product = getProductBySlug(locale, slug);
  if (!product) {
    if (isRetiredProductSlug(slug)) permanentRedirect(`/${locale}/${locale === 'fr' ? 'produits' : locale === 'es' ? 'productos' : 'products'}`);
    notFound();
  }

  const p = product.translations[locale];
  const t = await getTranslations({ locale, namespace: 'productDetail' });
  const tProductsPage = await getTranslations({ locale, namespace: 'productsPage' });

  const related = products.filter((item) => item.id !== product.id).slice(0, 3);

  const specs = [
    { label: t('specLabels.sku'), value: product.sku },
    { label: t('specLabels.origin'), value: p.origin },
    { label: t('specLabels.inci'), value: t('onRequest') },
    { label: t('specLabels.mesh'), value: p.mesh },
    { label: t('specLabels.moqBulk'), value: p.moqBulk },
    { label: t('specLabels.moqPrivateLabel'), value: p.moqPrivateLabel },
    { label: t('specLabels.packaging'), value: p.packaging },
    { label: t('specLabels.shelfLife'), value: p.shelfLife },
    { label: t('specLabels.leadTime'), value: p.leadTime },
    { label: t('specLabels.docs'), value: p.docs },
  ];

  const breadcrumbs = buildBreadcrumbSchema([
    { name: t('breadcrumbHome'), url: getStaticLocalizedUrl(locale, '/') },
    { name: t('breadcrumbProducts'), url: getStaticLocalizedUrl(locale, '/products') },
    { name: p.shortTitle, url: getProductLocalizedUrl(locale, product.slugs) },
  ]);

  return (
    <>
      <JsonLd
        data={[
          ...(product.id !== 'fine-nila-powder' ? [buildProductSchema(locale, product)] : []),
          buildFaqSchema(p.faqs),
          breadcrumbs,
        ]}
      />

      {/* Breadcrumb + Top Summary */}
      <section className="border-b border-sand-border bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
            <Link href="/" className="hover:text-nila-900">
              {t('breadcrumbHome')}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            <Link href="/products" className="hover:text-nila-900">
              {t('breadcrumbProducts')}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            <span className="font-medium text-ink">{p.shortTitle}</span>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-sand-border bg-sand">
                <Image
                  src={product.image}
                  alt={p.imageAlt}
                  width={product.id === 'nila-stone' ? 1400 : 800}
                  height={product.id === 'nila-stone' ? 630 : 600}
                  priority
                  className="h-auto w-full object-cover"
                />
                <p className="bg-white px-4 py-3 text-sm text-ink-muted">{t(product.id !== 'fine-nila-powder' ? 'actualPhoto' : 'illustrative')}</p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-nila-50 px-3 py-1 text-xs font-semibold text-nila-900">
                  {p.badge}
                </span>
                <span className="text-xs font-medium text-brass-600">{product.sku}</span>
              </div>
              <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-nila-950 sm:text-4xl">
                {p.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">{p.tagline}</p>
              <p className="mt-3 text-sm text-ink-muted">{t('verificationNotice')}</p>

              <div className="mt-6 rounded-xl border border-sand-border bg-white p-5">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-brass-600">
                  {t('overviewHeading')}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink">{p.description}</p>
                <div className="mt-4 border-t border-sand-border pt-4">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-nila-900">
                    <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {t('certificationHeading')}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {t('certificationDescription')}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-nila-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-nila-800"
                >
                  <span>{t('requestQuote')}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-sand-border bg-white px-5 py-3.5 text-sm font-semibold text-ink transition hover:border-nila-800 hover:text-nila-900"
                >
                  <FileText className="h-4 w-4 text-nila-800" aria-hidden="true" />
                  <span>{t('requestSample')}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specs Table */}
      <section className="border-b border-sand-border bg-canvas py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-nila-950 sm:text-3xl">
            {t('specsHeading')}
          </h2>

          <div className="mt-6 overflow-hidden rounded-2xl border border-sand-border">
            <dl className="divide-y divide-sand-border">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid gap-2 bg-white px-5 py-4 sm:grid-cols-3 sm:gap-6 odd:bg-canvas/60"
                >
                  <dt className="text-sm font-semibold text-ink">{spec.label}</dt>
                  <dd className="text-sm text-ink-muted sm:col-span-2">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Benefits, Applications & Formulation Guidance */}
      <section className="border-b border-sand-border bg-canvas py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-sand-border bg-white p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-nila-950">
                {t('benefitsHeading')}
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink">
                {p.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-nila-800"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-sand-border bg-white p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-nila-950">
                {t('applicationsHeading')}
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink">
                {p.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brass-600"
                      aria-hidden="true"
                    />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-nila-100 bg-nila-50/70 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-nila-900">
              <FlaskConical className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-semibold">{t('formulationHeading')}</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
              {p.formulationNotes}
            </p>
          </div>
        </div>
      </section>

      {/* Product FAQs */}
      <section className="border-b border-sand-border bg-canvas py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-nila-950 sm:text-3xl">
            {t('faqHeading')}
          </h2>
          <div className="mt-6 space-y-4">
            {p.faqs.map((faq) => (
              <details
                key={faq.question}
                open
                className="rounded-2xl border border-sand-border bg-canvas p-5"
              >
                <summary className="cursor-pointer list-none font-serif text-lg font-semibold text-ink">
                  {faq.question}
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-canvas py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-nila-950 sm:text-3xl">
            {t('relatedHeading')}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                locale={locale}
                ctaLabel={tProductsPage('viewDetails')}
                moqLabel={tProductsPage('moqLabel')}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
