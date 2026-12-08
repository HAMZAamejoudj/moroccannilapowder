import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ArrowRight, Package } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { ProductItem } from '@/data/products';

export function ProductCard({
  product,
  locale,
  ctaLabel,
  moqLabel,
}: {
  product: ProductItem;
  locale: Locale;
  ctaLabel: string;
  moqLabel: string;
}) {
  const t = product.translations[locale];
  const ui = useTranslations('productsPage');

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-sand-border bg-white transition hover:border-nila-700/40 hover:shadow-md">
      <div className="relative aspect-square w-full overflow-hidden bg-sand">
        <Image
          src={product.image}
          alt={t.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 top-0 bg-nila-950/75 px-3 py-3 text-center text-sm font-semibold leading-snug text-white sm:text-base">{t.shortTitle}</div>
      </div>
      <p className="px-4 pt-3 text-xs text-ink-muted">{ui(product.id !== 'fine-nila-powder' ? 'actualPhoto' : 'illustrative')}</p>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium tracking-wide text-brass-600">{product.sku}</p>
        <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-ink">
          <Link
            href={{ pathname: '/products/[slug]', params: { slug: product.slugs[locale] } }}
            className="hover:text-nila-800"
          >
            {t.shortTitle}
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-muted">{t.summary}</p>

        <div className="mt-5 flex items-center gap-2 rounded-lg bg-canvas px-3 py-2 text-xs text-ink">
          <Package className="h-3.5 w-3.5 shrink-0 text-nila-800" aria-hidden="true" />
          <span className="font-semibold">{moqLabel}:</span>
          <span className="truncate text-ink-muted">{t.moqPrivateLabel}</span>
        </div>

        <div className="mt-5 pt-4 border-t border-sand-border">
          <Link
            href={{ pathname: '/products/[slug]', params: { slug: product.slugs[locale] } }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-nila-900 transition hover:text-nila-700"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
