/**
 * Четыре направления каталога. Одни и те же пункты на главной («Что делаем»),
 * в «Других направлениях» на странице направления, в футере и в меню.
 * В Payload — коллекция `directions`; счёт услуг считается по опубликованным
 * услугам, здесь он вписан до подключения CMS — по снимку прода 07.10.2026, без рекламы и POS.
 */

export type Direction = {
  slug: 'poligrafiya' | 'upakovka' | 'logotip' | 'brending';
  num: string;
  title: string;
  note: string;
  count: string;
  href: string;
  shot: { src: string; alt: string };
};

export const directions: Direction[] = [
  {
    slug: 'poligrafiya',
    num: '01',
    title: 'Полиграфия',
    count: '87 услуг',
    note: 'Визитки, открытки, сертификаты, каталоги, бланки',
    href: '/poligrafiya',
    shot: {
      src: '/img/dirs/poligrafiya-set.jpg',
      alt: 'Фирменный набор на\u00a0хлопковой бумаге: бланк с\u00a0номером, конверт, визитки и\u00a0папка с\u00a0синим корешком, знак вытиснен вслепую',
    },
  },
  {
    slug: 'upakovka',
    num: '02',
    title: 'Упаковка и\u00a0этикетки',
    count: '49 услуг',
    note: 'Коробки, пакеты, этикетки, подарочные наборы',
    href: '/upakovka-i-etiketki',
    shot: {
      src: '/img/dirs/upakovka-set.jpg',
      alt: 'Упаковка: пакет, коробка с\u00a0наклейкой и\u00a0бейдж, знак вытиснен вслепую, розовый акцент',
    },
  },
  {
    slug: 'logotip',
    num: '03',
    title: 'Логотип и\u00a0фирменный стиль',
    count: '4 услуги',
    note: 'Знак, гайдлайн, носители, макеты под\u00a0печать',
    href: '/razrabotka-dizajna-logotipa-kompanii',
    shot: {
      src: '/img/dirs/logotip-set.jpg',
      alt: 'Разворот гайдлайна с\u00a0построением знака, эскизы, визитки, бирка и\u00a0значок, лаймовый акцент',
    },
  },
  {
    slug: 'brending',
    num: '04',
    title: 'Корпоративный брендинг',
    count: '24 услуги',
    note: 'Мерч, обвесы, оформление событий и\u00a0офисов',
    href: '/korporativnyj-brending-suveniry',
    shot: {
      src: '/img/dirs/brending-set.jpg',
      alt: 'Корпоративный набор: коробка, блокнот, кружка, значок, бирки и\u00a0обвесы на\u00a0шнурке, жёлтый акцент',
    },
  },
];

export const directionsTotal = '164 услуги';
