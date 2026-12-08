import type { Locale } from '@/i18n/routing';
import type { BlogArticle, BlogCategoryId } from './blog-types';
import { blogArticlesBatch1 } from './blog-batch-1';
import { blogArticlesBatch2 } from './blog-batch-2';

export type {
  BlogCategoryId,
  BlogSubsection,
  BlogSection,
  BlogTable,
  BlogReference,
  BlogFaq,
  BlogTranslation,
  BlogArticle,
} from './blog-types';

export const blogArticles: BlogArticle[] = [...blogArticlesBatch1, ...blogArticlesBatch2];
const retiredBlogSlugs: Record<string,string> = {
  "moroccan-nila-powder-vs-indigofera-tinctoria-cosmetic-brands-guide": "mineral-vs-botanical-nila",
  "polvo-nila-marroqui-vs-indigofera-tinctoria-guia-marcas": "mineral-vs-botanical-nila",
  "poudre-nila-maroc-vs-indigofera-tinctoria-guide-marques": "mineral-vs-botanical-nila",
  "poudre-nila-vs-rhassoul-vs-aker-fassi-ingredients-marocains": "nila-stone-vs-powder",
  "polvo-nila-vs-arcilla-ghassoul-vs-aker-fassi-ingredientes-marroquies": "nila-stone-vs-powder",
  "nila-powder-vs-ghassoul-clay-vs-aker-fassi-moroccan-ingredients": "nila-stone-vs-powder",
  "nila-powder-vs-ghassoul-vs-aker-fassi-moroccan-ingredients": "nila-stone-vs-powder"
};
export function getRetiredBlogArticle(slug: string): BlogArticle | undefined { return blogArticles.find(a => a.id === retiredBlogSlugs[slug]); }

export const blogCategories: { id: BlogCategoryId; labels: Record<Locale, string> }[] = [
  {
    id: 'benefits',
    labels: {
      en: 'Nila Powder Benefits',
      fr: 'Bienfaits du Nila',
      ar: 'فوائد النيلة',
      es: 'Beneficios del Nila',
    },
  },
  {
    id: 'rituals',
    labels: {
      en: 'Moroccan Beauty Rituals',
      fr: 'Rituels Beauté Marocains',
      ar: 'طقوس الجمال المغربية',
      es: 'Rituales de Belleza Marroquíes',
    },
  },
  {
    id: 'quality',
    labels: {
      en: 'Quality & Authentication',
      fr: 'Qualité & Authenticité',
      ar: 'الجودة والأصالة',
      es: 'Calidad y Autenticidad',
    },
  },
  {
    id: 'formulation',
    labels: {
      en: 'Cosmetic Formulation',
      fr: 'Formulation Cosmétique',
      ar: 'التركيب التجميلي',
      es: 'Formulación Cosmética',
    },
  },
  {
    id: 'wholesale',
    labels: {
      en: 'Wholesale & Sourcing',
      fr: 'Vrac & Sourcing',
      ar: 'الجملة والتوريد',
      es: 'Mayorista y Abastecimiento',
    },
  },
  {
    id: 'private-label',
    labels: {
      en: 'Private Label',
      fr: 'Marque Blanche',
      ar: 'العلامة الخاصة',
      es: 'Marca Blanca',
    },
  },
];

export function getBlogBySlug(locale: Locale, slug: string): BlogArticle | undefined {
  return blogArticles.find(
    (a) => a.slugs[locale] === slug || Object.values(a.slugs).includes(slug),
  );
}
