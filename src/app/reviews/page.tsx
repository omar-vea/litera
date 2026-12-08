import { og } from '@/lib/og';
import type { Metadata } from 'next';
import { site } from '@/content/site';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { BackLink } from '@/components/blocks/BackLink';
import { ReviewsList } from '@/components/blocks/Reviews';
import { ReviewForm } from '@/components/blocks/ReviewForm';
import { Proof } from '@/components/blocks/Proof';
import { JsonLd } from '@/components/ui/JsonLd';

export const metadata: Metadata = {
  title: 'Отзывы',
  description:
    'Отзывы клиентов Литера.Студии о дизайне и печати: визитки, упаковка, календари, книги, фирменный стиль.',
  alternates: { canonical: '/reviews' },
  openGraph: og({ title: `Отзывы — ${site.name}`, url: '/reviews' }),
};

export default function ReviewsPage() {
  return (
    <main className="ls-card" id="main">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Главная', item: `${site.url}/` },
            { '@type': 'ListItem', position: 2, name: 'Отзывы', item: `${site.url}/reviews` },
          ],
        }}
      />
      <SiteHeader noHero />
      <div className="ls-body">
        <BackLink href="/" label="Главная" />
        <h1 className="ls-title">Отзывы</h1>
        <p className="ls-desc">Что пишут те, кому мы рисовали и&nbsp;печатали.</p>
      </div>
      <i className="ls-chat-sentinel" aria-hidden="true" />
      <div className="ls-rest">
        <i className="ls-rest-sentinel" aria-hidden="true" />
        <ReviewsList />
        <ReviewForm />
        <Proof />
      </div>
    </main>
  );
}
