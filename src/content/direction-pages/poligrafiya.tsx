import type { DirectionPage } from './types';
import { poligrafiyaWorks } from '@/content/works';

/** Сгенерировано из прототипа (_pages/poligrafiya.html), дальше правится здесь. */
export const poligrafiya: DirectionPage = {
  slug: 'poligrafiya',
  meta: {
    title: 'Полиграфия — дизайн и\u00a0печать в\u00a0Москве — Литера.Студия',
    description:
      'Полиграфия от\u00a0визитки до\u00a0каталога: 11 разделов, 87 услуг. Нарисуем макет или напечатаем ваш на\u00a0своём производстве.',
    canonical: '/poligrafiya',
    ogTitle: 'Полиграфия — дизайн и\u00a0печать',
    ogDescription:
      'Полиграфия от\u00a0визитки до\u00a0каталога: 11 разделов, 87 услуг. Нарисуем макет или напечатаем ваш на\u00a0своём производстве.',
    ogImage: '/img/works/luxe-1.jpg',
  },
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Главная',
          item: 'https://litera.studio/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Полиграфия',
          item: 'https://litera.studio/poligrafiya',
        },
      ],
    },
  ],
  back: {
    href: '/',
    label: 'Главная',
  },
  title: 'Полиграфия',
  desc: 'От визитки до\u00a0каталога в\u00a0твёрдом переплёте. Нарисуем макет или напечатаем ваш\u00a0— на\u00a0своём производстве, с\u00a0отделкой.',
  sections: [
    {
      title: 'Листовая полиграфия',
      note: 'Всё, что печатается на\u00a0одном листе',
      href: '/listovaya-poligrafiya',
      count: '17 услуг',
      img: {
        src: '/img/sections/listovaya.jpg',
        w: 800,
        h: 600,
        alt: 'Открытка с\u00a0золотым тиснением',
      },
    },
    {
      title: 'Многостраничные издания',
      note: 'Всё, что сшивается: каталоги, книги, брошюры',
      href: '/dizajn-mnogostranichnoj-produkcii',
      count: '11 услуг',
      img: {
        src: '/img/sections/mnogostr.jpg',
        w: 800,
        h: 600,
        alt: 'Книга в\u00a0красной обложке',
      },
    },
    {
      title: 'Вёрстка полиграфии',
      note: 'Ваш текст и\u00a0картинки\u00a0— в\u00a0макет под\u00a0печать',
      href: '/verstka-poligrafii',
      count: '16 услуг',
      img: {
        src: '/img/sections/verstka.jpg',
        w: 800,
        h: 600,
        alt: 'Открытка к\u00a023 февраля с\u00a0объёмной звездой',
      },
    },
    {
      title: 'Календари',
      note: 'Настенные, настольные, карманные и\u00a0адвент',
      href: '/dizajn-kalendarya',
      count: '6 услуг',
      img: {
        src: '/img/sections/kalendari.jpg',
        w: 800,
        h: 600,
        alt: 'Настольный календарь на\u00a0подставке',
      },
    },
    {
      title: 'Широкоформатная',
      note: 'Крупный формат: стены, витрины, мероприятия',
      href: '/dizajn-shirokoformatnoj-poligrafii',
      count: '6 услуг',
      img: {
        src: '/img/sections/shirokoformat.jpg',
        w: 800,
        h: 600,
        alt: 'Рекламный щит агентства',
      },
    },
    {
      title: 'Меню и\u00a0прайсы',
      note: 'Для кафе, баров и\u00a0салонов красоты',
      href: '/dizajn-dlya-bara',
      count: '6 услуг',
      img: {
        src: '/img/sections/menu.jpg',
        w: 800,
        h: 600,
        alt: 'Меню ресторана с\u00a0золотым тиснением',
      },
    },
    {
      title: 'Папки, печати, пластиковые карты',
      note: 'Офисная оснастка и\u00a0карты для\u00a0клиентов',
      href: '/pechati-papki-plastikovye-karty',
      count: '6 услуг',
      img: {
        src: '/img/sections/papki.jpg',
        w: 800,
        h: 600,
        alt: 'Папка с\u00a0узором из\u00a0овощей',
      },
    },
    {
      title: 'Свадебная полиграфия',
      note: 'Приглашения, рассадка, конверты\u00a0— в\u00a0одном стиле',
      href: '/svadebnaya-poligrafiya',
      count: '5 услуг',
      img: {
        src: '/img/sections/svadba.jpg',
        w: 800,
        h: 600,
        alt: 'Свадебное приглашение с\u00a0объёмной вырубкой',
      },
    },
    {
      title: 'Карты и\u00a0настольные игры',
      note: 'Колоды, Таро, игры с\u00a0полем и\u00a0фишками',
      href: '/karty-i-nastolnye-igry',
      count: '4 услуги',
      img: {
        src: '/img/sections/igry.jpg',
        w: 800,
        h: 600,
        alt: 'Колода карт в\u00a0коробке',
      },
    },
    {
      title: 'Иллюстрации',
      note: 'Рисунок под\u00a0печать и\u00a0упаковку',
      href: '/illyustracii',
      count: '4 услуги',
      img: {
        src: '/img/sections/illyustracii.jpg',
        w: 800,
        h: 600,
        alt: 'Иллюстрация — персонаж в\u00a0очках',
      },
    },
    {
      title: 'Подготовка к\u00a0печати',
      note: 'Проверка чужого макета перед тиражом',
      href: '/prepress',
      count: '3 услуги',
      img: {
        src: '/img/sections/prepress.jpg',
        w: 800,
        h: 600,
        alt: 'Визитки на\u00a0тёмном картоне',
      },
    },
  ],
  works: poligrafiyaWorks,
  about: {
    title: 'О полиграфии',
    lead: (
      <>
        <p>
          Полиграфия у&nbsp;нас&nbsp;— это дизайн и&nbsp;печать в&nbsp;одном месте. Макет рисует дизайнер
          студии, печатает своё производство в&nbsp;Москве, поэтому за&nbsp;результат отвечает одна команда:
          не&nbsp;бывает «дизайнер сделал, а&nbsp;типография испортила». Если макет уже есть, проверим его
          и&nbsp;напечатаем как есть.
        </p>
      </>
    ),
    more: (
      <>
        <p>
          Печатаем цифровым способом: это выгодно на&nbsp;тиражах от&nbsp;десятков до&nbsp;нескольких тысяч,
          а&nbsp;именно такие и&nbsp;заказывают чаще всего&nbsp;— половина заявок у&nbsp;нас до&nbsp;ста штук.
          Отделка своя: тиснение фольгой, объёмный лак, шёлковая и&nbsp;матовая ламинация, вырубка, скругление
          углов, нумерация. Она делает из&nbsp;обычной листовки или визитки вещь, которую хочется взять
          в&nbsp;руки, и&nbsp;добавляет день-два к&nbsp;сроку.
        </p>
        <p>
          Что выбрать, подскажем по&nbsp;задаче: под&nbsp;знакомство&nbsp;— визитки и&nbsp;папки,
          под&nbsp;событие&nbsp;— приглашения и&nbsp;сертификаты, под&nbsp;продажи&nbsp;— меню, прайсы
          и&nbsp;каталоги, под&nbsp;подарок&nbsp;— календари и&nbsp;открытки. Перед тиражом покажем
          распечатку, чтобы цвет на&nbsp;бумаге не&nbsp;оказался сюрпризом, а&nbsp;тираж доставим или отдадим
          в&nbsp;офисе на&nbsp;Тульской.
        </p>
      </>
    ),
  },
};
