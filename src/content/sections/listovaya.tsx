import type { SectionPage } from './types';
import { listovayaWorks } from '@/content/works';

/** Сгенерировано из прототипа (_pages/category.html), дальше правится здесь. */
export const listovaya: SectionPage = {
  slug: 'listovaya',
  dir: 'poligrafiya',
  meta: {
    title: 'Листовая полиграфия — Литера.Студия',
    description:
      'Дизайн и\u00a0печать листовой полиграфии: визитки, открытки, сертификаты, приглашения. 17 услуг.',
    canonical: '/listovaya-poligrafiya',
    ogTitle: 'Листовая полиграфия — дизайн и\u00a0печать',
    ogDescription:
      'Дизайн и\u00a0печать листовой полиграфии: визитки, открытки, сертификаты, приглашения. 17 услуг.',
    ogImage: '/img/p1.jpg',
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
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Листовая полиграфия',
          item: 'https://litera.studio/listovaya-poligrafiya',
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Листовая полиграфия',
      url: 'https://litera.studio/listovaya-poligrafiya',
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: 17,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Визитки',
            url: 'https://litera.studio/dizajn-vizitki',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Фирменные бланки',
            url: 'https://litera.studio/dizajn-blanka',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Конверты',
            url: 'https://litera.studio/dizajn-konverta',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Кубарики',
            url: 'https://litera.studio/dizajn-kubarika',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Приглашения',
            url: 'https://litera.studio/dizajn-priglasheniya',
          },
          {
            '@type': 'ListItem',
            position: 6,
            name: 'Билеты',
            url: 'https://litera.studio/dizajn-bileta',
          },
          {
            '@type': 'ListItem',
            position: 7,
            name: 'Бейджи',
            url: 'https://litera.studio/dizajn-bejdzha',
          },
          {
            '@type': 'ListItem',
            position: 8,
            name: 'Дипломы',
            url: 'https://litera.studio/dizajn-diploma',
          },
          {
            '@type': 'ListItem',
            position: 9,
            name: 'Грамоты',
            url: 'https://litera.studio/dizajn-gramoty',
          },
          {
            '@type': 'ListItem',
            position: 10,
            name: 'Листовки',
            url: 'https://litera.studio/dizajn-listovki',
          },
          {
            '@type': 'ListItem',
            position: 11,
            name: 'Флаеры',
            url: 'https://litera.studio/dizajn-flaera',
          },
          {
            '@type': 'ListItem',
            position: 12,
            name: 'Буклеты и\u00a0лифлеты',
            url: 'https://litera.studio/dizajn-bukleta-lifleta',
          },
          {
            '@type': 'ListItem',
            position: 13,
            name: 'Бирки',
            url: 'https://litera.studio/dizajn-birki',
          },
          {
            '@type': 'ListItem',
            position: 14,
            name: 'Подарочные сертификаты',
            url: 'https://litera.studio/dizajn-sertifikata',
          },
          {
            '@type': 'ListItem',
            position: 15,
            name: 'Сертификаты для\u00a0салонов',
            url: 'https://litera.studio/dizajn-sertifikata-dlya-salona-krasoty',
          },
          {
            '@type': 'ListItem',
            position: 16,
            name: 'Абонементы',
            url: 'https://litera.studio/dizajn-abonementov',
          },
          {
            '@type': 'ListItem',
            position: 17,
            name: 'Открытки',
            url: 'https://litera.studio/dizajn-otkrytki',
          },
        ],
      },
    },
  ],
  back: {
    href: '/poligrafiya',
    label: 'Полиграфия',
  },
  title: 'Листовая полиграфия',
  desc: 'Всё, что печатается на\u00a0одном листе: от\u00a0визитки до\u00a0наградного диплома. Нарисуем макет или напечатаем ваш.',
  catalog: [
    [
      {
        title: 'Офис и\u00a0знакомство',
        items: [
          {
            title: 'Визитки',
            note: 'Классика знакомства: плотный картон, тиснение, скругление углов',
            href: '/dizajn-vizitki',
            img: {
              src: '/img/services/vizitki.jpg',
              w: 416,
              h: 416,
              alt: 'Визитки с\u00a0блинтовым тиснением',
            },
            eager: true,
          },
          {
            title: 'Фирменные бланки',
            note: 'Для писем и\u00a0договоров, с\u00a0реквизитами и\u00a0логотипом',
            href: '/dizajn-blanka',
            img: {
              src: '/img/services/blanki.jpg',
              w: 416,
              h: 416,
              alt: 'Фирменный бланк с\u00a0логотипом',
            },
            eager: true,
          },
          {
            title: 'Конверты',
            note: 'Под сертификат, приглашение или документы',
            href: '/dizajn-konverta',
            img: {
              src: '/img/services/konverty.jpg',
              w: 416,
              h: 416,
              alt: 'Конверты с\u00a0фирменным дизайном',
            },
            eager: true,
          },
          {
            title: 'Кубарики',
            note: 'Блок для\u00a0записей с\u00a0логотипом, склеенный или в\u00a0подставке',
            href: '/dizajn-kubarika',
            img: {
              src: '/img/services/kubariki.jpg',
              w: 416,
              h: 416,
              alt: 'Кубарик в\u00a0прозрачной подставке',
            },
          },
        ],
      },
      {
        title: 'События',
        items: [
          {
            title: 'Приглашения',
            note: 'Свадьба, открытие, корпоратив\u00a0— от\u00a0простых до\u00a0конвертов с\u00a0вкладышами',
            href: '/dizajn-priglasheniya',
            img: {
              src: '/img/services/priglasheniya.jpg',
              w: 416,
              h: 416,
              alt: 'Приглашения на\u00a0плотной бумаге',
            },
          },
          {
            title: 'Билеты',
            note: 'С нумерацией, отрывным корешком и\u00a0защитой от\u00a0подделки',
            href: '/dizajn-bileta',
            img: {
              src: '/img/services/bilety.jpg',
              w: 416,
              h: 416,
              alt: 'Билеты с\u00a0отрывным корешком',
            },
          },
          {
            title: 'Бейджи',
            note: 'Для мероприятий и\u00a0персонала, с\u00a0держателем или лентой',
            href: '/dizajn-bejdzha',
            img: {
              src: '/img/services/bejdzhi.jpg',
              w: 416,
              h: 416,
              alt: 'Бейдж на\u00a0ленте',
            },
          },
          {
            title: 'Дипломы',
            note: 'Для курсов, конкурсов и\u00a0внутренних наград',
            href: '/dizajn-diploma',
            img: {
              src: '/img/services/diplomy.jpg',
              w: 416,
              h: 416,
              alt: 'Благодарность на\u00a0чёрной бумаге',
            },
          },
          {
            title: 'Грамоты',
            note: 'Наградные бланки на\u00a0плотной бумаге, с\u00a0фольгой или тиснением',
            href: '/dizajn-gramoty',
            img: {
              src: '/img/services/gramoty.jpg',
              w: 416,
              h: 416,
              alt: 'Грамота на\u00a0плотной бумаге',
            },
          },
        ],
      },
    ],
    [
      {
        title: 'Раздача и\u00a0торговля',
        items: [
          {
            title: 'Листовки',
            note: 'Раздаточный тираж: акция, открытие, распродажа',
            href: '/dizajn-listovki',
            img: {
              src: '/img/services/listovki.jpg',
              w: 416,
              h: 416,
              alt: 'Листовка ювелирного бренда',
            },
          },
          {
            title: 'Флаеры',
            note: 'Небольшой формат под\u00a0раздачу и\u00a0вложение',
            href: '/dizajn-flaera',
            img: {
              src: '/img/services/flaery.jpg',
              w: 416,
              h: 416,
              alt: 'Флаер с\u00a0акцией',
            },
          },
          {
            title: 'Буклеты и\u00a0лифлеты',
            note: 'Сложение в\u00a0два-три фальца, под\u00a0каталог услуг или инструкцию',
            href: '/dizajn-bukleta-lifleta',
            img: {
              src: '/img/services/buklety.jpg',
              w: 416,
              h: 416,
              alt: 'Буклеты с\u00a0фигурной вырубкой',
            },
          },
          {
            title: 'Бирки',
            note: 'На товар и\u00a0упаковку, с\u00a0отверстием под\u00a0шнур',
            href: '/dizajn-birki',
            img: {
              src: '/img/services/birki.jpg',
              w: 416,
              h: 416,
              alt: 'Бирка на\u00a0рубашке',
            },
          },
        ],
      },
      {
        title: 'Подарки',
        items: [
          {
            title: 'Подарочные сертификаты',
            note: 'Номинал, нумерация, срок действия\u00a0— деньги вперёд услуги',
            href: '/dizajn-sertifikata',
            img: {
              src: '/img/services/sertifikaty.jpg',
              w: 416,
              h: 416,
              alt: 'Подарочный сертификат BOURBAKI в\u00a0конверте',
            },
          },
          {
            title: 'Сертификаты для\u00a0салонов',
            note: 'Отраслевой вариант: под\u00a0процедуры и\u00a0абонементы',
            href: '/dizajn-sertifikata-dlya-salona-krasoty',
            img: {
              src: '/img/services/salon.jpg',
              w: 416,
              h: 416,
              alt: 'Сертификат салона красоты на\u00a0дизайнерской бумаге',
            },
          },
          {
            title: 'Абонементы',
            note: 'На занятия и\u00a0услуги, с\u00a0отрывными купонами',
            href: '/dizajn-abonementov',
            img: {
              src: '/img/services/abonementy.jpg',
              w: 416,
              h: 416,
              alt: 'Стопка абонементов',
            },
          },
          {
            title: 'Открытки',
            note: 'К празднику и\u00a0к\u00a0заказу\u00a0— с\u00a0конвертом или отдельно',
            href: '/dizajn-otkrytki',
            img: {
              src: '/img/services/otkrytki.jpg',
              w: 416,
              h: 416,
              alt: 'Открытка с\u00a0яркой печатью',
            },
          },
        ],
      },
    ],
  ],
  choose: {
    title: 'Что выбрать под\u00a0задачу',
    items: [
      {
        q: 'Бейдж или бирка',
        a: (
          <p>
            Бейдж носит человек&nbsp;— на&nbsp;ленте или клипсе, с&nbsp;именем и&nbsp;должностью. Бирка
            вешается на&nbsp;товар: состав, размер, цена, отверстие под&nbsp;шнур.
          </p>
        ),
        links: [
          { href: '/dizajn-bejdzha', label: 'Бейджи' },
          { href: '/dizajn-birki', label: 'Бирки' },
        ],
      },
      {
        q: 'Листовка или флаер',
        a: (
          <p>
            Листовка крупнее, обычно А5 или А6, и&nbsp;на&nbsp;ней помещается текст: условия акции, адреса,
            схема проезда. Флаер меньше и&nbsp;рассчитан на&nbsp;раздачу в&nbsp;руки&nbsp;— одна мысль, один
            призыв.
          </p>
        ),
        links: [
          { href: '/dizajn-listovki', label: 'Листовки' },
          { href: '/dizajn-flaera', label: 'Флаеры' },
        ],
      },
      {
        q: 'Буклет или лифлет',
        a: (
          <p>
            Разница в&nbsp;сложении: у&nbsp;буклета один сгиб, у&nbsp;лифлета два и&nbsp;больше. Чем больше
            сгибов, тем больше блоков текста помещается, но&nbsp;тем аккуратнее нужна вёрстка.
          </p>
        ),
        links: [{ href: '/dizajn-bukleta-lifleta', label: 'Буклеты и\u00a0лифлеты' }],
      },
      {
        q: 'Диплом или грамота',
        a: (
          <p>
            Диплом выдают за&nbsp;пройденный курс или занятое место, грамоту&nbsp;— за&nbsp;заслугу или
            достижение. На&nbsp;печати разницы нет, отличается только текст и&nbsp;вёрстка.
          </p>
        ),
        links: [
          { href: '/dizajn-diploma', label: 'Дипломы' },
          { href: '/dizajn-gramoty', label: 'Грамоты' },
        ],
      },
      {
        q: 'Сертификат или абонемент',
        a: (
          <p>
            Сертификат на&nbsp;сумму: человек тратит номинал, как хочет. Абонемент на&nbsp;количество: восемь
            занятий, пять процедур. Абонементу нужны отрывные купоны или поле для&nbsp;отметок.
          </p>
        ),
        links: [
          { href: '/dizajn-sertifikata', label: 'Сертификаты' },
          { href: '/dizajn-abonementov', label: 'Абонементы' },
        ],
      },
    ],
  },
  works: listovayaWorks,
  about: {
    title: 'О листовой полиграфии',
    lead: (
      <>
        <p>
          Листовая полиграфия&nbsp;— всё, что печатается на&nbsp;одном листе и&nbsp;не&nbsp;требует сшивки:
          визитки, листовки, открытки, сертификаты, бланки, дипломы. Тираж такой продукции делается быстро,
          поэтому её берут под&nbsp;срок: к&nbsp;открытию, к&nbsp;празднику, к&nbsp;выставке.
        </p>
      </>
    ),
    more: (
      <>
        <p>
          Цена зависит от&nbsp;трёх вещей. Первая&nbsp;— бумага: дизайнерская с&nbsp;фактурой стоит дороже
          мелованной, но&nbsp;и&nbsp;выглядит иначе. Вторая&nbsp;— тираж: подготовка стоит одинаково
          и&nbsp;на&nbsp;пятидесяти экземплярах, и&nbsp;на&nbsp;тысяче, поэтому за&nbsp;штуку большой тираж
          выходит заметно дешевле. Третья&nbsp;— отделка: тиснение фольгой, ламинация, скругление углов,
          нумерация. Отделка добавляет и&nbsp;стоимость, и&nbsp;день-два к&nbsp;сроку.
        </p>
        <p>
          Если макет уже есть, мы проверим его перед печатью и&nbsp;скажем, что поправить: вылеты, цветовой
          профиль, шрифты в&nbsp;кривых. Если макета нет&nbsp;— нарисуем с&nbsp;нуля и&nbsp;покажем распечатку
          до&nbsp;тиража, чтобы цвет не&nbsp;оказался сюрпризом.
        </p>
      </>
    ),
  },
  related: {
    title: 'Ещё в\u00a0полиграфии',
    all: {
      href: '/poligrafiya',
      label: 'Все разделы',
    },
    items: [
      {
        title: 'Карты и\u00a0настольные игры',
        note: 'Игры, колоды, поля, фишки и\u00a0правила',
        href: '/karty-i-nastolnye-igry',
        img: {
          src: '/img/igry/nastolka.jpg',
          alt: 'Коробка настольной игры',
        },
      },
      {
        title: 'Меню и\u00a0прайсы',
        note: 'Для кафе, баров и\u00a0салонов: обложки, вкладыши, планшеты',
        href: '/dizajn-dlya-bara',
        img: {
          src: '/img/menu/menu-tile.jpg',
          alt: 'Меню кофейни в\u00a0плотной обложке',
        },
      },
    ],
  },
};
