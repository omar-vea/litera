import type { ReactNode } from 'react';

/** Юридический документ сайта: страница `/<slug>`, ссылка в футере (`site.legal`). */
export type LegalDoc = {
  slug: string;
  title: string;
  /** description страницы */
  description: string;
  /** дата редакции, показывается под заголовком */
  updated: string;
  body: ReactNode;
};

/** Дата редакции всех документов. Меняется вместе с текстом. */
export const EDITION = '8 декабря 2026';
