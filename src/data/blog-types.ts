import type { Locale } from '@/i18n/routing';

export type BlogCategoryId =
  | 'quality'
  | 'formulation'
  | 'private-label'
  | 'wholesale'
  | 'benefits'
  | 'rituals';

export interface BlogSubsection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subsections?: BlogSubsection[];
}

export interface BlogTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface BlogReference {
  label: string;
  source: string;
  url?: string;
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogTranslation {
  title: string;
  category: string;
  excerpt: string;
  keyTakeaway: string;
  imageAlt: string;
  author: string;
  readMinutes: number;
  sections: BlogSection[];
  comparisonTable?: BlogTable;
  references: BlogReference[];
  faqs: BlogFaq[];
  seoTitle: string;
  seoDescription: string;
}

export interface BlogArticle {
  id: string;
  categoryId: BlogCategoryId;
  featured?: boolean;
  publishedAt: string;
  updatedAt: string;
  image: string;
  recommendedProductIds: string[];
  relatedIds: string[];
  slugs: Record<Locale, string>;
  translations: Record<Locale, BlogTranslation>;
}
