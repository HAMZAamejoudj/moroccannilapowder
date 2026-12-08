import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/routing';
import { products } from '@/data/products';
import { blogArticles } from '@/data/blog';
import {
  getStaticLocalizedUrl,
  getProductLocalizedUrl,
  getBlogLocalizedUrl,
} from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const staticRoutes: {
    route:
      | '/'
      | '/products'
      | '/benefits'
      | '/private-label'
      | '/blog'
      | '/contact'
      | '/privacy-policy'
      | '/terms';
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  }[] = [
    { route: '/', priority: 1.0, changeFrequency: 'weekly' },
    { route: '/products', priority: 0.9, changeFrequency: 'weekly' },
    { route: '/benefits', priority: 0.85, changeFrequency: 'monthly' },
    { route: '/private-label', priority: 0.9, changeFrequency: 'monthly' },
    { route: '/blog', priority: 0.85, changeFrequency: 'weekly' },
    { route: '/contact', priority: 0.8, changeFrequency: 'monthly' },
    { route: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' },
    { route: '/terms', priority: 0.3, changeFrequency: 'yearly' },
  ];

  for (const item of staticRoutes) {
    const languages: Record<string, string> = {};
    for (const loc of locales) {
      languages[loc] = getStaticLocalizedUrl(loc, item.route);
    }
    languages['x-default'] = getStaticLocalizedUrl('en', item.route);

    for (const loc of locales) {
      entries.push({
        url: getStaticLocalizedUrl(loc, item.route),
        changeFrequency: item.changeFrequency,
        priority: item.priority,
        alternates: { languages },
      });
    }
  }

  for (const product of products) {
    const languages: Record<string, string> = {};
    for (const loc of locales) {
      languages[loc] = getProductLocalizedUrl(loc, product.slugs);
    }
    languages['x-default'] = getProductLocalizedUrl('en', product.slugs);

    for (const loc of locales) {
      entries.push({
        url: getProductLocalizedUrl(loc, product.slugs),
        changeFrequency: 'monthly',
        priority: 0.85,
        alternates: { languages },
      });
    }
  }

  for (const article of blogArticles) {
    const languages: Record<string, string> = {};
    for (const loc of locales) {
      languages[loc] = getBlogLocalizedUrl(loc, article.slugs);
    }
    languages['x-default'] = getBlogLocalizedUrl('en', article.slugs);

    for (const loc of locales) {
      entries.push({
        url: getBlogLocalizedUrl(loc, article.slugs),
        lastModified: new Date(article.updatedAt),
        changeFrequency: 'monthly',
        priority: 0.75,
        alternates: { languages },
      });
    }
  }

  return entries;
}
