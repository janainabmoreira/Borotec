import type { ReactNode } from 'react';

export interface SectorContent {
  /** Rota sem barra final, ex.: "/detector-de-gas/saneamento-e-ete". */
  path: string;
  seoTitle: string;
  seoDescription: string;
  /** Trilha sem o "Início"; o último item é a própria página. */
  breadcrumbs: { name: string; path: string }[];
  badge: string;
  h1Start: string;
  h1End: string;
  heroDescription: string;
  body: ReactNode;
  productGroups: { title: string; text: string; ids: string[] }[];
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
  ctaText: string;
}
