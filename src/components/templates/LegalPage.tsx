import type { Metadata } from 'next';
import { site } from '@/content/site';
import type { LegalDoc } from '@/content/legal/types';
import { og } from '@/lib/og';
import { TextTemplate } from './TextTemplate';

// в мета-тегах неразрывные пробелы не нужны
const plain = (t: string) => t.replace(/ /g, ' ');

/** Мета юридического документа: заголовок по шаблону сайта, canonical, превью. */
export function legalMetadata(doc: LegalDoc): Metadata {
  const url = `${site.url}/${doc.slug}`;
  const title = plain(doc.title);
  const description = plain(doc.description);
  return { title, description, alternates: { canonical: url }, openGraph: og({ title, description, url }) };
}

/** Документ — текстовая страница без формы: дата редакции под заголовком. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <TextTemplate
      data={{
        back: { href: '/', label: 'Главная' },
        title: doc.title,
        meta: `Редакция от ${doc.updated}`,
        body: doc.body,
      }}
    />
  );
}
