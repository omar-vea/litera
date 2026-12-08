import type { DirectionPage } from './types';

/** Сгенерировано из прототипа (_pages/brending.html), дальше правится здесь. */
export const brending: DirectionPage = {
  slug: 'brending',
  meta: {
    title: 'Корпоративный брендинг — Литера.Студия',
    description:
      'Мерч, брендирование сувениров и\u00a0подарочные наборы: придумаем, нанесём фирменный знак, соберём и\u00a0упакуем.',
    canonical: '/korporativnyj-brending-suveniry',
    ogTitle: 'Корпоративный брендинг',
    ogDescription: 'Мерч, сувениры и\u00a0подарочные наборы с\u00a0вашим знаком.',
    ogImage: '/img/dirs/brending-set.jpg',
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
          name: 'Корпоративный брендинг',
          item: 'https://litera.studio/korporativnyj-brending-suveniry',
        },
      ],
    },
  ],
  back: {
    href: '/',
    label: 'Главная',
  },
  title: 'Корпоративный брендинг',
  desc: 'Вещи, которые остаются у\u00a0людей после встречи: мерч, сувениры и\u00a0подарочные наборы с\u00a0вашим знаком.',
  sections: [
    {
      title: 'Подарочные наборы',
      note: 'Партнёрам и\u00a0сотрудникам: состав, коробка, сборка',
      href: '/korporativnye-podarochnye-nabory',
      count: '9 услуг',
      img: {
        src: '/img/sections/nabory.jpg',
        w: 800,
        h: 600,
        alt: 'Новогодние подарочные наборы',
      },
    },
    {
      title: 'Корпоративный мерч',
      note: 'Одежда и\u00a0текстиль: худи, футболки, шоперы, кепки',
      href: '/korporativnyj-merch',
      count: '10 услуг',
      img: {
        src: '/img/sections/merch.jpg',
        w: 800,
        h: 600,
        alt: 'Значки с\u00a0логотипом',
      },
    },
    {
      title: 'Брендирование сувениров',
      note: 'Кружки, ручки, блокноты, термосы, значки',
      href: '/dizajn-suvenirnoj-produkcii',
      count: '6 услуг',
      img: {
        src: '/img/sections/suveniry.jpg',
        w: 800,
        h: 600,
        alt: 'Свечи в\u00a0брендированных банках',
      },
    },
  ],
  works: undefined,
  about: {
    title: 'О корпоративном брендинге',
    lead: (
      <>
        <p>
          Всё, что здесь лежит, объединяет одно: это вещи, которые человек уносит с&nbsp;собой. Листовку
          выбрасывают в&nbsp;тот же день, а&nbsp;кружка стоит на&nbsp;столе год и&nbsp;напоминает о&nbsp;вас
          каждое утро. Поэтому к&nbsp;мерчу и&nbsp;наборам другие требования, чем к&nbsp;печати: важнее
          не&nbsp;тираж, а&nbsp;то, станут ли этим пользоваться.
        </p>
      </>
    ),
    more: (
      <>
        <p>
          Самая частая ошибка&nbsp;— крупный логотип на&nbsp;всю поверхность. Такую вещь не&nbsp;носят:
          человек не&nbsp;готов быть ходячей рекламой чужой компании. Работает обратное&nbsp;— маленький знак
          сбоку, фирменный цвет, необычный материал. Вещь остаётся вашей, но&nbsp;её не&nbsp;стыдно надеть.
        </p>
        <p>
          Сроки здесь длиннее, чем в&nbsp;полиграфии. Нанесение на&nbsp;текстиль&nbsp;— от&nbsp;недели,
          сувениры под&nbsp;заказ&nbsp;— от&nbsp;двух, коробка с&nbsp;вырубкой&nbsp;— от&nbsp;десяти дней.
          Если подарки нужны к&nbsp;дате, считайте срок назад от&nbsp;вручения и&nbsp;закладывайте запас
          на&nbsp;согласование образца.
        </p>
      </>
    ),
  },
};
