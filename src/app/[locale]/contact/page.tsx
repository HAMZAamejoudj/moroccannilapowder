import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import type { Locale } from '@/i18n/routing';
import { ContactForm } from '@/components/ContactForm';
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
  const t = await getTranslations({ locale, namespace: 'contactPage.seo' });
  return buildStaticMetadata({
    locale,
    route: '/contact',
    title: t('title'),
    description: t('description'),
    image: '/images/catalog/raw-saharan-nila.webp',
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'contactPage' });
  const tSite = await getTranslations({ locale, namespace: 'site' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  const breadcrumbs = buildBreadcrumbSchema([
    { name: tNav('home'), url: getStaticLocalizedUrl(locale, '/') },
    { name: tNav('contact'), url: getStaticLocalizedUrl(locale, '/contact') },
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
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-sand-border bg-white p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-semibold text-nila-950">
                  {t('directInfo.heading')}
                </h2>
                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-nila-800" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-ink">{t('directInfo.addressLabel')}</dt>
                      <dd className="mt-0.5 text-ink-muted">{t('directInfo.addressValue')}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-nila-800" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-ink">{t('directInfo.emailLabel')}</dt>
                      <dd className="mt-0.5 text-ink-muted">
                        <a href={`mailto:${tSite('email')}`} className="hover:text-nila-900 hover:underline">
                          {tSite('email')}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-nila-800" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-ink">{t('directInfo.phoneLabel')}</dt>
                      <dd className="mt-0.5 text-ink-muted" dir="ltr">
                        {tSite('phone')}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-nila-800" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-ink">{t('directInfo.hoursLabel')}</dt>
                      <dd className="mt-0.5 text-ink-muted">{t('directInfo.hoursValue')}</dd>
                    </div>
                  </div>
                  <div className="pt-2">
                    <a
                      href="https://wa.me/212648273228"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1FB858]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>{tSite('whatsappLabel')}</span>
                    </a>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
