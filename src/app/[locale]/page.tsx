import Image from 'next/image';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  FileCheck2,
  Globe2,
  ShieldCheck,
  XCircle,
  BookOpen,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { products } from '@/data/products';
import { blogArticles } from '@/data/blog';
import { ProductCard } from '@/components/ProductCard';
import { HeroSlider, type HeroSlide } from '@/components/HeroSlider';
import { JsonLd } from '@/components/JsonLd';
import { buildStaticMetadata, buildFaqSchema, SITE_URL } from '@/lib/seo';
import { ShareButtons } from '@/components/ShareButtons';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home.seo' });
  return buildStaticMetadata({
    locale,
    route: '/',
    title: t('title'),
    description: t('description'),
    image: '/images/catalog/raw-saharan-nila.webp',
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'home' });
  const tProductsPage = await getTranslations({ locale, namespace: 'productsPage' });

  const slides = t.raw('hero.slides') as HeroSlide[];
  const trustItems = t.raw('trust.items') as { title: string; description: string }[];
  const comparisonRows = t.raw('comparison.rows') as {
    criterion: string;
    authentic: string;
    counterfeit: string;
  }[];
  const plPoints = t.raw('privateLabelTeaser.points') as string[];
  const faqItems = t.raw('faq.items') as { question: string; answer: string }[];

  const trustIcons = [ShieldCheck, FlaskConical, FileCheck2, Globe2];

  return (
    <>
      <JsonLd data={buildFaqSchema(faqItems)} />

      {/* Editorial hero slider */}
      <HeroSlider
        slides={slides}
        primaryCta={t('hero.primaryCta')}
        secondaryCta={t('hero.secondaryCta')}
        labels={{ pause: t('hero.pause'), play: t('hero.play'), previous: t('hero.previous'), next: t('hero.next'), slide: t('hero.slide') }}
      />

      {/* GEO Direct-Answer Summary Block */}
      <section className="border-b border-sand-border bg-canvas">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-nila-100 bg-nila-50/70 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-nila-800">
              {t('geoAnswer.eyebrow')}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-nila-950 sm:text-3xl">
              {t('geoAnswer.heading')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
              {t('geoAnswer.body')}
            </p>
          </div>
        </div>
      </section>

      {/* Trust & Specialist Authority Pillars */}
      <section className="border-b border-sand-border bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl font-semibold text-nila-950 sm:text-4xl">
              {t('trust.heading')}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">{t('trust.subtitle')}</p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustItems.map((item, idx) => {
              const Icon = trustIcons[idx % trustIcons.length];
              return (
                <div
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-sand-border bg-white p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-nila-50 text-nila-900">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Focused Moroccan Nila collection */}
      <section className="border-b border-sand-border bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-brass-600">
                {t('productsSection.eyebrow')}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-nila-950 sm:text-4xl">
                {t('productsSection.heading')}
              </h2>
              <p className="mt-3 text-base text-ink-muted">{t('productsSection.subtitle')}</p>
            </div>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-nila-900 hover:text-nila-700"
            >
              <span>{t('productsSection.viewAll')}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                locale={locale}
                ctaLabel={t('productsSection.viewSpecs')}
                moqLabel={tProductsPage('moqLabel')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Authentic vs Counterfeit Verification Table */}
      <section className="border-b border-sand-border bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-brass-600">
              {t('comparison.eyebrow')}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-nila-950 sm:text-4xl">
              {t('comparison.heading')}
            </h2>
            <p className="mt-3 text-base text-ink-muted">{t('comparison.subtitle')}</p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-sand-border">
            <table className="w-full border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-sand-border bg-canvas">
                  <th className="px-5 py-4 text-start font-semibold text-ink">
                    {t('comparison.columns.criterion')}
                  </th>
                  <th className="px-5 py-4 text-start font-semibold text-nila-900">
                    {t('comparison.columns.authentic')}
                  </th>
                  <th className="px-5 py-4 text-start font-semibold text-ink-muted">
                    {t('comparison.columns.counterfeit')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-border bg-white">
                {comparisonRows.map((row) => (
                  <tr key={row.criterion}>
                    <td className="px-5 py-4 font-semibold text-ink">{row.criterion}</td>
                    <td className="px-5 py-4 text-ink">
                      <span className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-nila-800"
                          aria-hidden="true"
                        />
                        <span>{row.authentic}</span>
                      </span>
                    </td>
                    <td className="px-5 py-4 text-ink-muted">
                      <span className="flex items-start gap-2">
                        <XCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted/70"
                          aria-hidden="true"
                        />
                        <span>{row.counterfeit}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Private Label Showcase */}
      <section className="border-b border-sand-border bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-sand-border bg-sand">
                <Image
                  src="/images/private-label-nila-split-labeled.webp"
                  alt={t('privateLabelTeaser.imageAlt')}
                  width={1200}
                  height={675}
                  className="h-auto w-full object-cover"
                />
                <p className="bg-white px-4 py-2 text-xs text-ink-muted">{t('privateLabelTeaser.imageAlt')}</p>
              </div>
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-brass-600">
                {t('privateLabelTeaser.eyebrow')}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-nila-950 sm:text-4xl">
                {t('privateLabelTeaser.heading')}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {t('privateLabelTeaser.description')}
              </p>
              <ul className="mt-6 space-y-3 text-sm text-ink">
                {plPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-nila-800"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/private-label"
                  className="inline-flex items-center gap-2 rounded-lg bg-nila-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-nila-800"
                >
                  <span>{t('privateLabelTeaser.cta')}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Showcase Sections */}
      <section className="border-b border-sand-border bg-white">
        <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="overflow-hidden rounded-2xl border border-sand-border bg-nila-950 shadow-sm">
              <video
                src="/video/nila-powder-stone.mp4"
                autoPlay
                playsInline
                muted
                loop
                preload="metadata"
                className="aspect-video w-full object-cover"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brass-600">
                Authentic Raw Material
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-nila-950 sm:text-4xl">
                Moroccan Blue Nila Powder &amp; Solid Stones
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                See our authentic Saharan Blue Nila in both its raw solid stone form and finely milled powder. Sourced directly for cosmetic brands, laboratories, and hammam professionals seeking consistent color intensity and batch-level traceability.
              </p>
            </div>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="order-2 lg:order-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-brass-600">
                Fine Cosmetic Grade
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-nila-950 sm:text-4xl">
                Pure Blue Nila Powder Texture
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                Inspect the rich indigo pigment and smooth, uniform texture of our Moroccan Blue Nila powder—ready for bulk formulation, private-label jar filling, or custom spa treatments.
              </p>
            </div>
            <div className="order-1 overflow-hidden rounded-2xl border border-sand-border bg-nila-950 shadow-sm lg:order-2">
              <video
                src="/video/nila-powder.mp4"
                autoPlay
                playsInline
                muted
                loop
                preload="metadata"
                className="aspect-video w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Guides Preview */}
      <section className="border-b border-sand-border bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-brass-600">
                {t('blogSection.eyebrow')}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-nila-950 sm:text-4xl">
                {t('blogSection.heading')}
              </h2>
              <p className="mt-3 text-base text-ink-muted">{t('blogSection.subtitle')}</p>
            </div>
            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-nila-900 hover:text-nila-700"
            >
              <span>{t('blogSection.viewAll')}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogArticles.slice(0, 3).map((article) => {
              const a = article.translations[locale];
              return (
                <article
                  key={article.id}
                  className="flex flex-col rounded-2xl border border-sand-border bg-canvas p-6 transition hover:border-nila-700/40"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brass-600">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{a.category}</span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-xl font-semibold leading-snug text-ink">
                    <Link
                      href={{ pathname: '/blog/[slug]', params: { slug: article.slugs[locale] } }}
                      className="hover:text-nila-800"
                    >
                      {a.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                    {a.excerpt}
                  </p>
                  <div className="mt-5">
                    <Link
                      href={{ pathname: '/blog/[slug]', params: { slug: article.slugs[locale] } }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-nila-900 hover:text-nila-700"
                    >
                      <span>{t('blogSection.readMore')}<span className="sr-only">: {a.title}</span></span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-b border-sand-border bg-canvas">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-brass-600">
              {t('faq.eyebrow')}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-nila-950 sm:text-4xl">
              {t('faq.heading')}
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-sand-border bg-white p-6"
              >
                <summary className="cursor-pointer list-none font-serif text-lg font-semibold text-ink">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-sand-border bg-white py-8">
        <ShareButtons url={`${SITE_URL}/${locale}`} title={t('hero.h1')} label="Share:" />
      </section>

      {/* Final B2B CTA */}
      <section className="bg-nila-900 text-white">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
            {t('finalCta.heading')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            {t('finalCta.description')}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-nila-950 transition hover:bg-canvas"
            >
              <span>{t('finalCta.primaryCta')}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
            <Link
              href="/private-label"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              <span>{t('finalCta.secondaryCta')}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
