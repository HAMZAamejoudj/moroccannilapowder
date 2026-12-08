'use client';

import { useState, useRef, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname as useRawPathname } from 'next/navigation';
import Link from 'next/link';
import { ChevronDown, Check } from 'lucide-react';
import { locales, localeLabels, type Locale } from '@/i18n/routing';
import { products } from '@/data/products';
import { blogArticles } from '@/data/blog';

function FlagIcon({ locale }: { locale: Locale }) {
  switch (locale) {
    case 'en':
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] border border-black/10" aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" strokeWidth="2.8" />
          <path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" strokeWidth="1.4" />
          <path d="M12,0 V16 M0,8 H24" stroke="#FFFFFF" strokeWidth="4.4" />
          <path d="M12,0 V16 M0,8 H24" stroke="#C8102E" strokeWidth="2.6" />
        </svg>
      );
    case 'fr':
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] border border-black/10" aria-hidden="true">
          <rect width="8" height="16" x="0" fill="#002395" />
          <rect width="8" height="16" x="8" fill="#FFFFFF" />
          <rect width="8" height="16" x="16" fill="#ED2939" />
        </svg>
      );
    case 'ar':
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] border border-black/10" aria-hidden="true">
          <rect width="24" height="16" fill="#C1272D" />
          <polygon
            points="12,4 13.1,7.3 16.6,7.3 13.8,9.3 14.9,12.6 12,10.6 9.1,12.6 10.2,9.3 7.4,7.3 10.9,7.3"
            fill="none"
            stroke="#006233"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 'es':
      return (
        <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] border border-black/10" aria-hidden="true">
          <rect width="24" height="4" y="0" fill="#AA151B" />
          <rect width="24" height="8" y="4" fill="#F1BF00" />
          <rect width="24" height="4" y="12" fill="#AA151B" />
        </svg>
      );
  }
}

const STATIC_MAP: Record<string, Record<Locale, string>> = {
  '': { en: '/en', fr: '/fr', ar: '/ar', es: '/es' },
  products: { en: '/en/products', fr: '/fr/produits', ar: '/ar/products', es: '/es/productos' },
  produits: { en: '/en/products', fr: '/fr/produits', ar: '/ar/products', es: '/es/productos' },
  productos: { en: '/en/products', fr: '/fr/produits', ar: '/ar/products', es: '/es/productos' },
  benefits: { en: '/en/benefits', fr: '/fr/bienfaits', ar: '/ar/benefits', es: '/es/beneficios' },
  bienfaits: { en: '/en/benefits', fr: '/fr/bienfaits', ar: '/ar/benefits', es: '/es/beneficios' },
  beneficios: { en: '/en/benefits', fr: '/fr/bienfaits', ar: '/ar/benefits', es: '/es/beneficios' },
  'private-label': {
    en: '/en/private-label',
    fr: '/fr/marque-blanche',
    ar: '/ar/private-label',
    es: '/es/marca-blanca',
  },
  'marque-blanche': {
    en: '/en/private-label',
    fr: '/fr/marque-blanche',
    ar: '/ar/private-label',
    es: '/es/marca-blanca',
  },
  'marca-blanca': {
    en: '/en/private-label',
    fr: '/fr/marque-blanche',
    ar: '/ar/private-label',
    es: '/es/marca-blanca',
  },
  blog: { en: '/en/blog', fr: '/fr/blog', ar: '/ar/blog', es: '/es/blog' },
  contact: { en: '/en/contact', fr: '/fr/contact', ar: '/ar/contact', es: '/es/contacto' },
  contacto: { en: '/en/contact', fr: '/fr/contact', ar: '/ar/contact', es: '/es/contacto' },
  'privacy-policy': {
    en: '/en/privacy-policy',
    fr: '/fr/politique-de-confidentialite',
    ar: '/ar/privacy-policy',
    es: '/es/politica-de-privacidad',
  },
  'politique-de-confidentialite': {
    en: '/en/privacy-policy',
    fr: '/fr/politique-de-confidentialite',
    ar: '/ar/privacy-policy',
    es: '/es/politica-de-privacidad',
  },
  'politica-de-privacidad': {
    en: '/en/privacy-policy',
    fr: '/fr/politique-de-confidentialite',
    ar: '/ar/privacy-policy',
    es: '/es/politica-de-privacidad',
  },
  terms: {
    en: '/en/terms',
    fr: '/fr/conditions-generales',
    ar: '/ar/terms',
    es: '/es/terminos-y-condiciones',
  },
  'conditions-generales': {
    en: '/en/terms',
    fr: '/fr/conditions-generales',
    ar: '/ar/terms',
    es: '/es/terminos-y-condiciones',
  },
  'terminos-y-condiciones': {
    en: '/en/terms',
    fr: '/fr/conditions-generales',
    ar: '/ar/terms',
    es: '/es/terminos-y-condiciones',
  },
};

const PRODUCT_BASE: Record<Locale, string> = {
  en: 'products',
  fr: 'produits',
  ar: 'products',
  es: 'productos',
};

function resolveEquivalentPath(rawPathname: string, targetLocale: Locale): string {
  const clean = rawPathname.replace(/^\/+|\/+$/g, '');
  const parts = clean ? clean.split('/') : [];
  const segments = locales.includes(parts[0] as Locale) ? parts.slice(1) : parts;

  if (segments.length === 0) return `/${targetLocale}`;
  if (segments.length === 1) {
    const mapped = STATIC_MAP[segments[0]];
    if (mapped) return mapped[targetLocale];
  }
  if (segments.length === 2) {
    const [section, slug] = segments;
    if (section === 'products' || section === 'produits' || section === 'productos') {
      const matchedProduct = products.find((p) => Object.values(p.slugs).includes(slug));
      if (matchedProduct) {
        return `/${targetLocale}/${PRODUCT_BASE[targetLocale]}/${matchedProduct.slugs[targetLocale]}`;
      }
    }
    if (section === 'blog') {
      const matchedArticle = blogArticles.find((a) => Object.values(a.slugs).includes(slug));
      if (matchedArticle) {
        return `/${targetLocale}/blog/${matchedArticle.slugs[targetLocale]}`;
      }
    }
  }
  return `/${targetLocale}`;
}

export function LanguageSwitcher() {
  const currentLocale = useLocale() as Locale;
  const t = useTranslations('nav');
  const rawPathname = useRawPathname() || '/';
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={t('languageLabel')}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex items-center gap-2 rounded-lg border border-sand-border bg-white px-3 py-2 text-xs font-bold tracking-wide text-ink transition hover:border-nila-800 hover:text-nila-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nila-800"
      >
        <FlagIcon locale={currentLocale} />
        <span>{localeLabels[currentLocale].code}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-ink-muted transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute end-0 z-50 mt-2 w-48 rounded-xl border border-sand-border bg-white p-1.5 shadow-lg"
        >
          {locales.map((loc) => {
            const active = loc === currentLocale;
            const href = resolveEquivalentPath(rawPathname, loc);
            return (
              <Link
                key={loc}
                href={href}
                hrefLang={loc}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition ${
                  active
                    ? 'bg-nila-50 font-bold text-nila-900'
                    : 'font-medium text-ink hover:bg-canvas hover:text-nila-900'
                }`}
              >
                <span className="flex items-center gap-2.5" dir={localeLabels[loc].dir}>
                  <FlagIcon locale={loc} />
                  <span>{localeLabels[loc].native}</span>
                </span>
                <span className="flex items-center gap-1 text-xs text-ink-muted">
                  {active ? <Check className="h-3.5 w-3.5 text-nila-800" aria-hidden="true" /> : localeLabels[loc].code}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
