import { defineRouting } from 'next-intl/routing';

export const locales = ['en', 'fr', 'ar', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeLabels: Record<
  Locale,
  { code: string; native: string; dir: 'ltr' | 'rtl'; ogLocale: string }
> = {
  en: { code: 'EN', native: 'English', dir: 'ltr', ogLocale: 'en_US' },
  fr: { code: 'FR', native: 'Français', dir: 'ltr', ogLocale: 'fr_FR' },
  ar: { code: 'AR', native: 'العربية', dir: 'rtl', ogLocale: 'ar_MA' },
  es: { code: 'ES', native: 'Español', dir: 'ltr', ogLocale: 'es_ES' },
};

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'always',
  localeDetection: false,
  pathnames: {
    '/': '/',
    '/products': {
      en: '/products',
      fr: '/produits',
      ar: '/products',
      es: '/productos',
    },
    '/products/[slug]': {
      en: '/products/[slug]',
      fr: '/produits/[slug]',
      ar: '/products/[slug]',
      es: '/productos/[slug]',
    },
    '/benefits': {
      en: '/benefits',
      fr: '/bienfaits',
      ar: '/benefits',
      es: '/beneficios',
    },
    '/private-label': {
      en: '/private-label',
      fr: '/marque-blanche',
      ar: '/private-label',
      es: '/marca-blanca',
    },
    '/blog': '/blog',
    '/blog/[slug]': '/blog/[slug]',
    '/contact': {
      en: '/contact',
      fr: '/contact',
      ar: '/contact',
      es: '/contacto',
    },
    '/privacy-policy': {
      en: '/privacy-policy',
      fr: '/politique-de-confidentialite',
      ar: '/privacy-policy',
      es: '/politica-de-privacidad',
    },
    '/terms': {
      en: '/terms',
      fr: '/conditions-generales',
      ar: '/terms',
      es: '/terminos-y-condiciones',
    },
  },
});

export function isRtlLocale(locale: string): boolean {
  return locale === 'ar';
}
