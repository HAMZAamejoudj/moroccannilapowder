import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import NextLink from 'next/link';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { Link } from '@/i18n/navigation';
import { locales, localeLabels, type Locale } from '@/i18n/routing';
import { products } from '@/data/products';

const PAYMENT_LOGOS = [
  { src: '/images/own/tijaribank-CyQ7iWCF.png', alt: 'Attijariwafa Bank', darkBg: true },
  { src: '/images/own/western_union-afuj15mZ.png', alt: 'Western Union', darkBg: false },
  { src: '/images/own/moneygram-BN2soUzT.png', alt: 'MoneyGram', darkBg: false },
  { src: '/images/own/wise-CDRBIob1.png', alt: 'Wise', darkBg: false },
  { src: '/images/own/credit-D4yyv65K.webp', alt: 'Visa, Mastercard & Amex', darkBg: false },
  { src: '/images/own/strip.png', alt: 'Stripe', darkBg: false },
];

const SHIPPING_LOGOS = [
  { src: '/images/own/dhl-Bx-hn9IH.png', alt: 'DHL Express' },
  { src: '/images/own/fedex-BPDEtcD8.png', alt: 'FedEx' },
  { src: '/images/own/aramex-NPDjWJYT.webp', alt: 'Aramex' },
  { src: '/images/own/tnt-HB_yEt_-.png', alt: 'TNT' },
  { src: '/images/own/ems-CeMVeVVZ.png', alt: 'EMS' },
  { src: '/images/own/chronopost-CdHjiacQ.png', alt: 'Chronopost' },
];

export function Footer() {
  const locale = useLocale() as Locale;
  const tFooter = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tSite = useTranslations('site');

  return (
    <footer className="border-t border-sand-border bg-nila-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/own/brand-logo.svg"
                alt={tSite('brandName')}
                width={80}
                height={92}
                className="h-20 w-auto shrink-0 rounded-xl bg-white p-1.5 object-contain"
              />
              <span className="font-serif text-xl font-semibold text-white">
                {tSite('brandName')}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/75">{tFooter('description')}</p>
            <div className="space-y-2 pt-1 text-xs text-white/80">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-100" aria-hidden="true" />
                <span>{tSite('location')}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-brass-100" aria-hidden="true" />
                <a href={`mailto:${tSite('email')}`} className="hover:underline">
                  {tSite('email')}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-brass-100" aria-hidden="true" />
                <span dir="ltr">{tSite('phone')}</span>
              </p>
              <p className="flex items-center gap-2">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                <a
                  href="https://wa.me/212633760405"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {tSite('whatsappLabel')}
                </a>
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-brass-100">
              {tFooter('catalogHeading')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {products.map((product) => (
                <li key={product.id}>
                  <Link
                    href={{
                      pathname: '/products/[slug]',
                      params: { slug: product.slugs[locale] },
                    }}
                    className="transition hover:text-white hover:underline"
                  >
                    {product.translations[locale].shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-brass-100">
              {tFooter('companyHeading')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/" className="transition hover:text-white hover:underline">
                  {tNav('home')}
                </Link>
              </li>
              <li>
                <Link href="/products" className="transition hover:text-white hover:underline">
                  {tNav('products')}
                </Link>
              </li>
              <li>
                <Link href="/benefits" className="transition hover:text-white hover:underline">
                  {tNav('benefits')}
                </Link>
              </li>
              <li>
                <Link href="/private-label" className="transition hover:text-white hover:underline">
                  {tNav('privateLabel')}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition hover:text-white hover:underline">
                  {tNav('blog')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white hover:underline">
                  {tNav('contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-brass-100">
                {tFooter('legalHeading')}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <Link href="/privacy-policy" className="transition hover:text-white hover:underline">
                    {tFooter('privacy')}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="transition hover:text-white hover:underline">
                    {tFooter('terms')}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-brass-100">
                {tFooter('languagesHeading')}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {locales.map((loc) => (
                  <NextLink
                    key={loc}
                    href={`/${loc}`}
                    hrefLang={loc}
                    dir={localeLabels[loc].dir}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                      loc === locale
                        ? 'border-white bg-white text-nila-950'
                        : 'border-white/25 text-white/85 hover:border-white hover:text-white'
                    }`}
                  >
                    {localeLabels[loc].native}
                  </NextLink>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods & Logistics Partners from moroccannilapowder.com */}
        <div className="mt-10 grid gap-6 border-t border-white/15 pt-8 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brass-100">
              {tFooter('paymentMethodsHeading')}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              {PAYMENT_LOGOS.map((item) => (
                <div
                  key={item.alt}
                  className={`flex h-9 items-center justify-center overflow-hidden rounded-md shadow-xs ${
                    item.darkBg ? 'border border-white/20 bg-[#101828] px-2.5' : ''
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={130}
                    height={36}
                    className={item.darkBg ? 'h-7 w-auto object-contain' : 'h-9 w-auto object-contain'}
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brass-100">
              {tFooter('shippingPartnersHeading')}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              {SHIPPING_LOGOS.map((item) => (
                <div
                  key={item.alt}
                  className="overflow-hidden rounded-md shadow-xs"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={120}
                    height={36}
                    className="h-9 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row sm:items-center">
          <p className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-brass-100" aria-hidden="true" />
            <span>{tFooter('complianceBadge')}</span>
          </p>
          <p>
            &copy; {new Date().getFullYear()} {tFooter('copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
