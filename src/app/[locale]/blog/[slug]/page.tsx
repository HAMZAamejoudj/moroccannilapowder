import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  ListTree,
  UserCheck,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { locales, type Locale } from '@/i18n/routing';
import { blogArticles, getBlogBySlug, getRetiredBlogArticle } from '@/data/blog';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { JsonLd } from '@/components/JsonLd';
import {
  buildDynamicMetadata,
  buildArticleSchema,
  buildFaqSchema,
  buildBreadcrumbSchema,
  getStaticLocalizedUrl,
  getBlogLocalizedUrl,
} from '@/lib/seo';

export function generateStaticParams() {
  const params: { locale: Locale; slug: string }[] = [];
  for (const locale of locales) {
    for (const article of blogArticles) {
      params.push({ locale, slug: article.slugs[locale] });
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
  const article = getBlogBySlug(locale, slug);
  if (!article) return {};

  const a = article.translations[locale];
  const urls = {
    en: getBlogLocalizedUrl('en', article.slugs),
    fr: getBlogLocalizedUrl('fr', article.slugs),
    ar: getBlogLocalizedUrl('ar', article.slugs),
    es: getBlogLocalizedUrl('es', article.slugs),
  };

  return buildDynamicMetadata({
    locale,
    urls,
    title: a.seoTitle,
    description: a.seoDescription,
    image: article.image,
    type: 'article',
    publishedTime: article.publishedAt,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const article = getBlogBySlug(locale, slug);
  if (!article) {
    const replacement = getRetiredBlogArticle(slug);
    if (replacement) permanentRedirect(`/${locale}/blog/${replacement.slugs[locale]}`);
    notFound();
  }

  const a = article.translations[locale];
  const t = await getTranslations({ locale, namespace: 'blogPage' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const tProducts = await getTranslations({ locale, namespace: 'productsPage' });

  const relatedArticles = article.relatedIds
    .map((id) => blogArticles.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 3);

  const recommendedProducts = article.recommendedProductIds
    .map((id) => products.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 3);

  const tocItems = a.sections.map((section) => ({
    id: section.id,
    heading: section.heading,
  }));

  const breadcrumbs = buildBreadcrumbSchema([
    { name: tNav('home'), url: getStaticLocalizedUrl(locale, '/') },
    { name: tNav('blog'), url: getStaticLocalizedUrl(locale, '/blog') },
    { name: a.title, url: getBlogLocalizedUrl(locale, article.slugs) },
  ]);

  return (
    <>
      <JsonLd
        data={[
          buildArticleSchema(locale, article),
          buildFaqSchema(a.faqs),
          breadcrumbs,
        ]}
      />

      <article className="bg-canvas py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-ink-muted"
          >
            <Link href="/" className="hover:text-nila-900">
              {tNav('home')}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            <Link href="/blog" className="hover:text-nila-900">
              {tNav('blog')}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            <span className="line-clamp-1 font-medium text-ink">{a.title}</span>
          </nav>

          {/* Article Header */}
          <header className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
              <span className="rounded-full bg-nila-50 px-3 py-1 font-bold text-nila-900">
                {a.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <UserCheck className="h-3.5 w-3.5 text-brass-600" aria-hidden="true" />
                <span>{a.author}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('publishedLabel')}:</span>
                <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              </span>
              <span className="inline-flex items-center gap-1">
                <span>{t('updatedLabel')}:</span>
                <time dateTime={article.updatedAt}>{article.updatedAt}</time>
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {a.readMinutes} {t('minRead')}
                </span>
              </span>
            </div>

            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-nila-950 sm:text-5xl">
              {a.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">{a.excerpt}</p>
          </header>

          {/* Large 16:9 Featured Photograph */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-sand-border bg-sand">
            <div className="relative aspect-video w-full">
              <Image
                src={article.image}
                alt={a.imageAlt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover"
              />
            </div>
          </div>

          {(article.image.includes('concept') || article.image.endsWith('.jpg')) && <p className="mt-2 text-xs text-ink-muted">{t('illustrative')}</p>}
          {/* Mobile Collapsible TOC */}
          <details className="mt-8 rounded-2xl border border-sand-border bg-white p-5 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center gap-2 font-serif text-base font-bold text-nila-950">
              <ListTree className="h-4 w-4 text-nila-800" aria-hidden="true" />
              <span>{t('tocTitle')}</span>
            </summary>
            <ol className="mt-3 space-y-2 border-t border-sand-border pt-3 text-sm">
              {tocItems.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-ink-muted transition hover:text-nila-900"
                  >
                    {idx + 1}. {item.heading}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          {/* Main Grid: Sticky TOC (Desktop) + Readable Article Column */}
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-28 space-y-6">
                <div className="rounded-2xl border border-sand-border bg-white p-6">
                  <div className="flex items-center gap-2 font-serif text-base font-bold text-nila-950">
                    <ListTree className="h-4 w-4 text-nila-800" aria-hidden="true" />
                    <h2>{t('tocTitle')}</h2>
                  </div>
                  <ol className="mt-4 space-y-2.5 border-t border-sand-border pt-4 text-sm">
                    {tocItems.map((item, idx) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block leading-snug text-ink-muted transition hover:text-nila-900"
                        >
                          {idx + 1}. {item.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-2xl bg-nila-900 p-6 text-white">
                  <h2 className="font-serif text-xl font-bold">{t('articleCta.heading')}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                    {t('articleCta.description')}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-nila-950 transition hover:bg-canvas"
                  >
                    <span>{t('articleCta.button')}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8">
              {/* GEO Direct-Answer Summary */}
              <div className="rounded-2xl border border-nila-100 bg-nila-50/75 p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-nila-800">
                  {t('keyTakeawayTitle')}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink sm:text-base">
                  {a.keyTakeaway}
                </p>
              </div>

              {/* Article Sections */}
              <div className="mt-10 space-y-10">
                {a.sections.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-28">
                    <h2 className="font-serif text-2xl font-bold text-nila-950 sm:text-3xl">
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4 text-base leading-relaxed text-ink">
                      {section.paragraphs.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>

                    {section.subsections && (
                      <div className="mt-6 space-y-6">
                        {section.subsections.map((sub) => (
                          <div key={sub.id} id={sub.id} className="scroll-mt-28">
                            <h3 className="font-serif text-xl font-bold text-ink">{sub.heading}</h3>
                            <div className="mt-2 space-y-3 text-base leading-relaxed text-ink-muted">
                              {sub.paragraphs.map((para) => (
                                <p key={para}>{para}</p>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {section.bullets && (
                      <ul className="mt-5 space-y-3 rounded-2xl border border-sand-border bg-white p-6 text-sm leading-relaxed text-ink">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-nila-800"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {/* Optional Comparison Table */}
              {a.comparisonTable && (
                <section className="mt-12">
                  <h2 className="font-serif text-2xl font-bold text-nila-950">
                    {a.comparisonTable.caption}
                  </h2>
                  <div className="mt-4 overflow-x-auto rounded-2xl border border-sand-border bg-white">
                    <table className="w-full border-collapse text-start text-sm">
                      <thead>
                        <tr className="border-b border-sand-border bg-sand/50">
                          {a.comparisonTable.headers.map((h) => (
                            <th key={h} className="px-4 py-3.5 text-start font-bold text-ink">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-sand-border">
                        {a.comparisonTable.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, idx) => (
                              <td
                                key={cell}
                                className={`px-4 py-3.5 ${
                                  idx === 0 ? 'font-semibold text-ink' : 'text-ink-muted'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* Credible References */}
              {a.references.length > 0 && (
                <section className="mt-12 rounded-2xl border border-sand-border bg-canvas p-6">
                  <h2 className="font-serif text-lg font-bold text-nila-950">
                    {t('referencesTitle')}
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {a.references.map((ref) => (
                      <li key={ref.label}>
                        <span className="font-semibold text-ink">{ref.label}</span> — {ref.source}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* FAQs */}
              {a.faqs.length > 0 && (
                <section className="mt-12 space-y-4 border-t border-sand-border pt-10">
                  <h2 className="font-serif text-2xl font-bold text-nila-950">{t('faqTitle')}</h2>
                  {a.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      open
                      className="rounded-2xl border border-sand-border bg-white p-5"
                    >
                      <summary className="cursor-pointer list-none font-serif text-lg font-bold text-ink">
                        {faq.question}
                      </summary>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{faq.answer}</p>
                    </details>
                  ))}
                </section>
              )}

              {/* Mobile Wholesale CTA */}
              <div className="mt-12 rounded-2xl bg-nila-900 p-8 text-white lg:hidden">
                <h2 className="font-serif text-2xl font-bold">{t('articleCta.heading')}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {t('articleCta.description')}
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-nila-950"
                >
                  <span>{t('articleCta.button')}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Recommended Nila Products */}
          {recommendedProducts.length > 0 && (
            <section className="mt-16 border-t border-sand-border pt-12">
              <h2 className="font-serif text-2xl font-bold text-nila-950 sm:text-3xl">
                {t('recommendedProductsTitle')}
              </h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {recommendedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    locale={locale}
                    ctaLabel={tProducts('viewDetails')}
                    moqLabel={tProducts('moqLabel')}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Related Articles */}
          <section className="mt-16 border-t border-sand-border pt-12">
            <h2 className="font-serif text-2xl font-bold text-nila-950 sm:text-3xl">
              {t('relatedTitle')}
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((rel) => {
                const r = rel.translations[locale];
                return (
                  <Link
                    key={rel.id}
                    href={{ pathname: '/blog/[slug]', params: { slug: rel.slugs[locale] } }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-sand-border bg-white transition hover:border-nila-700/50"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-sand">
                      <Image
                        src={rel.image}
                        alt={r.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-semibold text-brass-600">{r.category}</p>
                      <h3 className="mt-2 font-serif text-lg font-bold leading-snug text-ink group-hover:text-nila-800">
                        {r.title}
                      </h3>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-nila-900">
                        <span>{t('readMore')}</span>
                        <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
