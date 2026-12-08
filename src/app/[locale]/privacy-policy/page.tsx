import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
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
  const t = await getTranslations({ locale, namespace: 'legal.privacy.seo' });
  return buildStaticMetadata({
    locale,
    route: '/privacy-policy',
    title: t('title'),
    description: t('description'),
  });
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'legal.privacy' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const sections = t.raw('sections') as { title: string; body: string }[];

  const breadcrumbs = buildBreadcrumbSchema([
    { name: tNav('home'), url: getStaticLocalizedUrl(locale, '/') },
    { name: t('h1'), url: getStaticLocalizedUrl(locale, '/privacy-policy') },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <section className="bg-canvas py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-brass-600">
            {t('eyebrow')}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-nila-950">{t('h1')}</h1>
          <p className="mt-2 text-xs text-ink-muted">{t('updated')}</p>

          <div className="mt-10 space-y-6">
            {sections.map((section) => (
              <div
                key={section.title}
                className="rounded-2xl border border-sand-border bg-white p-6"
              >
                <h2 className="font-serif text-xl font-semibold text-ink">{section.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
