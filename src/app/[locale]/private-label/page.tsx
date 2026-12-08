import Image from 'next/image';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, PackageCheck } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { JsonLd } from '@/components/JsonLd';
import {
  buildStaticMetadata,
  buildBreadcrumbSchema,
  buildPrivateLabelServiceSchema,
  getStaticLocalizedUrl,
} from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'privateLabelPage.seo' });
  return buildStaticMetadata({
    locale,
    route: '/private-label',
    title: t('title'),
    description: t('description'),
    image: '/images/private-label-nila-split-labeled.webp',
  });
}

export default async function PrivateLabelPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'privateLabelPage' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  const highlights = t.raw('highlights') as { value: string; label: string }[];
  const steps = t.raw('steps') as { step: string; title: string; description: string }[];
  const tiers = t.raw('packagingTiers') as {
    name: string;
    sizes: string;
    materials: string;
    moq: string;
    bestFor: string;
  }[];

  const breadcrumbs = buildBreadcrumbSchema([
    { name: tNav('home'), url: getStaticLocalizedUrl(locale, '/') },
    { name: tNav('privateLabel'), url: getStaticLocalizedUrl(locale, '/private-label') },
  ]);

  const serviceSchema = buildPrivateLabelServiceSchema(locale, t('h1'), t('subtitle'));

  return (
    <>
      <JsonLd data={[breadcrumbs, serviceSchema]} />

      <section className="border-b border-sand-border bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-brass-600">
                {t('eyebrow')}
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold leading-tight text-nila-950 sm:text-5xl">
                {t('h1')}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                {t('subtitle')}
              </p>
              <div className="mt-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-nila-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-nila-800"
                >
                  <span>{t('cta.button')}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-sand-border bg-sand">
                <Image
                  src="/images/private-label-nila-split-labeled.webp"
                  alt={t('imageAlt')}
                  width={1200}
                  height={675}
                  priority
                  className="h-auto w-full object-cover"
                />
                <p className="bg-white px-4 py-2 text-xs text-ink-muted">{t('imageAlt')}</p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {highlights.map((item) => (
              <div key={item.label} className="rounded-xl border border-sand-border bg-white p-4">
                <p className="font-serif text-2xl font-semibold text-nila-900 sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs font-medium text-ink-muted sm:text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-sand-border bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-nila-950 sm:text-4xl">
            {t('stepsHeading')}
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {steps.map((item) => (
              <div
                key={item.step}
                className="flex flex-col rounded-2xl border border-sand-border bg-canvas p-6"
              >
                <span className="font-serif text-2xl font-semibold text-brass-600">
                  {item.step}
                </span>
                <h3 className="mt-3 font-serif text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-sand-border bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-nila-950 sm:text-4xl">
            {t('packagingHeading')}
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className="rounded-2xl border border-sand-border bg-white p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <PackageCheck className="h-5 w-5 shrink-0 text-nila-800" aria-hidden="true" />
                    <h3 className="font-serif text-2xl font-semibold text-ink">{tier.name}</h3>
                  </div>
                  <span className="shrink-0 rounded-full bg-nila-50 px-3 py-1 text-xs font-semibold text-nila-900">
                    {tier.moq}
                  </span>
                </div>
                <p className="mt-3 text-sm font-medium text-brass-600">{tier.sizes}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{tier.materials}</p>
                <p className="mt-4 border-t border-sand-border pt-3 text-xs font-medium text-ink">
                  {tier.bestFor}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-nila-900 text-white">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold">{t('cta.heading')}</h2>
          <p className="mt-3 text-base text-white/80">{t('cta.description')}</p>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-nila-950 transition hover:bg-canvas"
          >
            <span>{t('cta.button')}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
