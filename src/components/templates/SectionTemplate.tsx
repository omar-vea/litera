import type { Metadata } from 'next';
import type { SectionPage } from '@/content/sections/types';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { PageLead } from '@/components/blocks/PageLead';
import { Catalog } from '@/components/blocks/Catalog';
import { Faq } from '@/components/blocks/Faq';
import { Works } from '@/components/blocks/Works';
import { HowWeWork } from '@/components/blocks/HowWeWork';
import { Proof } from '@/components/blocks/Proof';
import { LeadForm } from '@/components/blocks/LeadForm';
import { PromoBlock } from '@/components/blocks/PromoBlock';
import { About } from '@/components/blocks/About';
import { Related } from '@/components/blocks/Related';
import { JsonLd } from '@/components/ui/JsonLd';
import { pageMetadata } from './metadata';

export const sectionMetadata = (page: SectionPage): Metadata => pageMetadata(page.meta);

/**
 * Раздел каталога: первый экран без кадра, услуги плитками по группам,
 * «Что выбрать под задачу», работы, шаги, форма, текст о разделе,
 * соседние разделы и довод перед футером. «О …» стоит после формы: это текст для поиска.
 */
export function SectionTemplate({ page }: { page: SectionPage }) {
  const thumbs = new Map(page.catalog.flat(2).flatMap((g) => g.items.map((t) => [t.href, t.img] as const)));
  return (
    <>
      {/* JSON-LD вне <main>: внутри он сбивал правила :first-child/:last-child
          (шапка съезжала на пиксель, низ страницы терял отступ). */}
      {page.jsonLd.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <main className="ls-card ls-no-hero" id="main" data-dir={page.dir}>
        <SiteHeader noHero />

        <PageLead back={page.back} title={page.title} desc={page.desc} solo />
        <i className="ls-chat-sentinel" aria-hidden="true" />

        <Catalog columns={page.catalog} />
        {page.choose && (
          <Faq
            title={page.choose.title}
            items={page.choose.items}
            variant="choose"
            id="vybor"
            thumbs={thumbs}
          />
        )}
        {page.works && <Works set={page.works} />}
        <HowWeWork steps={page.how?.steps} total={page.how?.total} />
        {page.about && <About {...page.about} />}
        <PromoBlock />
        <LeadForm />
        {page.related && <Related {...page.related} />}
        <Proof />
      </main>
    </>
  );
}
