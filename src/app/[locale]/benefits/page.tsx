import Image from 'next/image';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, Sun, ShieldCheck, Droplets, Feather, Palette, Leaf, Info } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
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
  const t = await getTranslations({ locale, namespace: 'benefitsPage.seo' });
  return buildStaticMetadata({
    locale,
    route: '/benefits',
    title: t('title'),
    description: t('description'),
    image: '/images/catalog/raw-saharan-nila.webp',
  });
}

export default async function BenefitsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'benefitsPage' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  const pillars = t.raw('pillars') as { title: string; description: string }[];
  const rows = t.raw('applications.rows') as {
    format: string;
    dosage: string;
    pairing: string;
    target: string;
  }[];

  const breadcrumbs = buildBreadcrumbSchema([
    { name: tNav('home'), url: getStaticLocalizedUrl(locale, '/') },
    { name: tNav('benefits'), url: getStaticLocalizedUrl(locale, '/benefits') },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} />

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
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-sand-border bg-sand">
                <Image
                  src="/images/catalog/raw-saharan-nila.webp"
                  alt={t('imageAlt')}
                  width={1200}
                  height={675}
                  priority
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 rounded-2xl border border-nila-100 bg-nila-50/70 p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-nila-950">
              {t('geoSummary.heading')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
              {t('geoSummary.body')}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-sand-border bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar, idx) => {
              const pillarIcons = [Sun, ShieldCheck, Droplets, Feather, Palette, Leaf];
              const Icon = pillarIcons[idx % pillarIcons.length];
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-sand-border bg-canvas p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-nila-50 text-nila-900">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-serif text-xl font-bold text-ink">{pillar.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-sand-border bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl font-semibold text-nila-950">
              {t('applications.heading')}
            </h2>
            <p className="mt-2.5 text-base text-ink-muted">{t('applications.subtitle')}</p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-sand-border bg-white">
            <table className="w-full border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-sand-border bg-canvas">
                  <th className="px-5 py-4 text-start font-semibold text-ink">
                    {t('applications.columns.format')}
                  </th>
                  <th className="px-5 py-4 text-start font-semibold text-nila-900">
                    {t('applications.columns.dosage')}
                  </th>
                  <th className="px-5 py-4 text-start font-semibold text-ink">
                    {t('applications.columns.pairing')}
                  </th>
                  <th className="px-5 py-4 text-start font-semibold text-ink">
                    {t('applications.columns.target')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-border">
                {rows.map((row) => (
                  <tr key={row.format}>
                    <td className="px-5 py-4 font-semibold text-ink">{row.format}</td>
                    <td className="px-5 py-4 font-medium text-nila-900">{row.dosage}</td>
                    <td className="px-5 py-4 text-ink-muted">{row.pairing}</td>
                    <td className="px-5 py-4 text-ink-muted">{row.target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-xl border border-sand-border bg-white p-5 text-xs leading-relaxed text-ink-muted sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brass-600" aria-hidden="true" />
            <p>{t('disclaimer')}</p>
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
