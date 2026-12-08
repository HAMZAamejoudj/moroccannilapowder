import type { Metadata } from 'next';
import { locales, localeLabels, type Locale } from '@/i18n/routing';
import type { ProductItem } from '@/data/products';
import type { BlogArticle } from '@/data/blog';

export const SITE_URL = 'https://moroccannilapowder.com';

type StaticRouteKey =
  | '/'
  | '/products'
  | '/benefits'
  | '/private-label'
  | '/blog'
  | '/contact'
  | '/privacy-policy'
  | '/terms';

const routePaths: Record<StaticRouteKey, Record<Locale, string>> = {
  '/': { en: '', fr: '', ar: '', es: '' },
  '/products': { en: '/products', fr: '/produits', ar: '/products', es: '/productos' },
  '/benefits': { en: '/benefits', fr: '/bienfaits', ar: '/benefits', es: '/beneficios' },
  '/private-label': {
    en: '/private-label',
    fr: '/marque-blanche',
    ar: '/private-label',
    es: '/marca-blanca',
  },
  '/blog': { en: '/blog', fr: '/blog', ar: '/blog', es: '/blog' },
  '/contact': { en: '/contact', fr: '/contact', ar: '/contact', es: '/contacto' },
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
};

export function getStaticLocalizedUrl(locale: Locale, route: StaticRouteKey): string {
  return `${SITE_URL}/${locale}${routePaths[route][locale]}`;
}

export function getProductLocalizedUrl(locale: Locale, slugs: Record<Locale, string>): string {
  const base = routePaths['/products'][locale];
  return `${SITE_URL}/${locale}${base}/${slugs[locale]}`;
}

export function getBlogLocalizedUrl(locale: Locale, slugs: Record<Locale, string>): string {
  return `${SITE_URL}/${locale}/blog/${slugs[locale]}`;
}

export function buildStaticMetadata({
  locale,
  route,
  title,
  description,
  image = '/images/catalog/raw-saharan-nila.webp',
}: {
  locale: Locale;
  route: StaticRouteKey;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const canonical = getStaticLocalizedUrl(locale, route);
  const languages: Record<string, string> = {};
  for (const loc of locales) {
    languages[loc] = getStaticLocalizedUrl(loc, route);
  }
  languages['x-default'] = getStaticLocalizedUrl('en', route);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: 'website',
      url: canonical,
      title,
      description,
      siteName: 'MoroccanNilaPowder.com',
      locale: (localeLabels[locale] ?? localeLabels.en).ogLocale,
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => localeLabels[l].ogLocale),
      images: [
        {
          url: `${SITE_URL}${image}`,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${SITE_URL}${image}`],
    },
  };
}

export function buildDynamicMetadata({
  locale,
  urls,
  title,
  description,
  image,
  type = 'website',
  publishedTime,
}: {
  locale: Locale;
  urls: Record<Locale, string>;
  title: string;
  description: string;
  image: string;
  type?: 'website' | 'article';
  publishedTime?: string;
}): Metadata {
  const canonical = urls[locale];
  const languages: Record<string, string> = {
    en: urls.en,
    fr: urls.fr,
    ar: urls.ar,
    es: urls.es,
    'x-default': urls.en,
  };

  return {
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type,
      url: canonical,
      title,
      description,
      siteName: 'MoroccanNilaPowder.com',
      locale: (localeLabels[locale] ?? localeLabels.en).ogLocale,
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => localeLabels[l].ogLocale),
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: `${SITE_URL}${image}`,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${SITE_URL}${image}`],
    },
  };
}

export function buildOrganizationSchema(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'MoroccanNilaPowder.com',
    url: `${SITE_URL}/${locale}`,
    logo: `${SITE_URL}/images/own/logo.svg`,
    email: 'contact@moroccannilapowder.com',
    telephone: '+212-633-760405',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'JW8W+XC8, Rue El Bayrouni',
      addressLocality: 'Marrakech',
      postalCode: '40150',
      addressCountry: 'MA',
    },
    knowsLanguage: ['en', 'fr', 'ar', 'es'],
  };
}

export function buildWebSiteSchema(locale: Locale, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'MoroccanNilaPowder.com',
    url: `${SITE_URL}/${locale}`,
    inLanguage: locale,
    description,
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildFaqSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildProductSchema(locale: Locale, product: ProductItem) {
  const t = product.translations[locale];
  const url = getProductLocalizedUrl(locale, product.slugs);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: t.name,
    sku: product.sku,
    description: t.description,
    ...(product.id !== 'fine-nila-powder' ? { image: `${SITE_URL}${product.image}` } : {}),
    url,
    inLanguage: locale,
    brand: {
      '@type': 'Brand',
      name: 'MoroccanNilaPowder.com',
    },
  };
}

export function buildArticleSchema(locale: Locale, article: BlogArticle) {
  const t = article.translations[locale];
  const url = getBlogLocalizedUrl(locale, article.slugs);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: t.title,
    description: t.excerpt,
    articleSection: t.category,
    image: `${SITE_URL}${article.image}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: locale,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    author: {
      '@type': 'Organization',
      name: t.author,
      url: `${SITE_URL}/${locale}`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Moroccan Nila Powder',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/own/logo.svg`,
      },
    },
  };
}

export function buildPrivateLabelServiceSchema(locale: Locale, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType: 'Private Label Cosmetics',
    url: getStaticLocalizedUrl(locale, '/private-label'),
    inLanguage: locale,
    provider: {
      '@type': 'Organization',
      name: 'MoroccanNilaPowder.com',
      url: `${SITE_URL}/${locale}`,
    },
  };
}
