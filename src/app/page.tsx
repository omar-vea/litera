import { og } from '@/lib/og';
import Image from 'next/image';
import type { Metadata } from 'next';
import { site } from '@/content/site';
import { homeWorks } from '@/content/works';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { Directions } from '@/components/blocks/Directions';
import { Messengers } from '@/components/blocks/Messengers';
import { Works } from '@/components/blocks/Works';
import { HowWeWork } from '@/components/blocks/HowWeWork';
import { ReviewsStrip } from '@/components/blocks/Reviews';
import { Clients, Proof } from '@/components/blocks/Proof';
import { LeadForm } from '@/components/blocks/LeadForm';
import { PromoBlock } from '@/components/blocks/PromoBlock';
import { JsonLd } from '@/components/ui/JsonLd';
import './home.css';

export const metadata: Metadata = {
  title: { absolute: `${site.name} — дизайн и печать в Москве` },
  description:
    'Дизайн-студия со своей типографией в Москве: полиграфия, упаковка, логотипы и фирменный стиль, корпоративный брендинг. Нарисуем макет и напечатаем тираж.',
  alternates: { canonical: '/' },
  openGraph: og({
    title: `${site.name} — дизайн и печать в Москве`,
    description:
      'Дизайн-студия со своей типографией: полиграфия, упаковка, логотипы, корпоративный брендинг.',
    url: '/',
    images: ['/img/home-hero.jpg'],
  }),
};

export default function HomePage() {
  return (
    <>
      {/* JSON-LD вне <main>: внутри он сбивает правила :first-child/:last-child */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: site.name,
          url: `${site.url}/`,
          telephone: site.phone.display,
          email: site.email,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Москва',
            addressCountry: 'RU',
            streetAddress: 'Холодильный пер., 3к1с3',
          },
        }}
      />
      <main className="ls-card" id="main">
        <SiteHeader />

        <div className="ls-home-lead">
          <figure className="ls-hero ls-home-hero">
            <Image
              src="/img/home-hero.jpg"
              width={1430}
              height={830}
              priority
              sizes="100vw"
              alt="Белая полиграфия и упаковка на чёрном: знак студии золотым тиснением на коробке, визитках и наклейке, буклет и открытки с золотыми линиями"
            />
          </figure>
          <section className="ls-home-head">
            <h1 className="ls-title">Дизайн-студия со&nbsp;своей типографией</h1>
            <p className="ls-desc">
              Рисуем макет и&nbsp;печатаем тираж в&nbsp;Москве, без&nbsp;посредников. Посчитаем под&nbsp;ваш
              тираж и&nbsp;срок.
            </p>
            <div className="ls-cta">
              <a className="ls-btn ls-btn-main" href="#zayavka">
                Обсудить задачу
              </a>
            </div>
            <Messengers />
          </section>
          <Clients />
        </div>

        <div className="ls-rest">
          <i className="ls-rest-sentinel" aria-hidden="true" />
          <i className="ls-body-sentinel ls-chat-sentinel" aria-hidden="true" />

          <Directions>
            <p className="ls-dirs-else">
              <span>
                Не&nbsp;нашли своё? К&nbsp;нам приходят и&nbsp;с&nbsp;колодой Таро,
                и&nbsp;с&nbsp;суперобложкой для&nbsp;книги, и&nbsp;с&nbsp;настольной игрой.
              </span>{' '}
              <a href="#zayavka">Опишите задачу</a>
            </p>
          </Directions>

          <Works set={homeWorks} />
          <ReviewsStrip />
          <HowWeWork />
          <PromoBlock />
          <LeadForm />
          <Proof clients={false} />
        </div>
      </main>
    </>
  );
}
