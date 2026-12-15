/**
 * Работы и ролики по страницам. В Payload — коллекция `works` с тегами
 * услуги и направления; блок на странице выбирает по тегу: минимум три
 * работы (меньше — блок скрыт), максимум по месту.
 */

export type Shot = { src: string; w: number; h: number; alt: string };
export type Work = { title: string; tags: string; href: string; shots: Shot[] };
export type Short = { href: string; video: string; poster: string; alt: string };
export type WorksSet = {
  title: string;
  works: Work[];
  shorts: Short[];
  more: { href: string; label: string };
};

export const adventWorks: WorksSet = {
  title: 'Работы',
  works: [
    {
      title: 'Календарь с\u00a0дверцами на\u00a031 день',
      tags: 'Корпоративный подарок · кашировка, вырубка дверец',
      href: '/projects/697',
      shots: [
        {
          src: '/img/advent/w-ny-1.jpg',
          w: 900,
          h: 600,
          alt: 'Закрытый зелёный адвент-календарь с\u00a0гирляндой и\u00a0шарами на\u00a0створках',
        },
        {
          src: '/img/advent/w-ny-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/advent/w-ny-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Шкатулка с\u00a0ящичками FIRDAWS',
      tags: 'Мода · тиснение, лента, ящички под\u00a0размер',
      href: '/projects/782',
      shots: [
        {
          src: '/img/advent/w-firdaws.jpg',
          w: 900,
          h: 600,
          alt: 'Шкатулка FIRDAWS с\u00a0выдвижными ящичками двух оттенков коричневого',
        },
      ],
    },
    {
      title: 'Коробка с\u00a0окошком CHOCOhunter',
      tags: 'Шоколад · картон, окошко-шкала',
      href: '/projects/571',
      shots: [
        {
          src: '/img/advent/w-choco.jpg',
          w: 900,
          h: 600,
          alt: 'Картонные коробки CHOCOhunter с\u00a0окошком и\u00a0стопкой шоколадок рядом',
        },
      ],
    },
  ],
  shorts: [],
  more: {
    href: '/projects',
    label: 'В портфолио',
  },
};

export const caseBourbakiWorks: WorksSet = {
  title: 'Ещё работы',
  works: [
    {
      title: 'Подарочный сертификат для\u00a0«Complex Smile»',
      tags: 'Медицина · конверт, тиснение фольгой',
      href: '/projects/780',
      shots: [
        {
          src: 'https://litera.studio/api/media/file/podarochnyj-sertifikat-v-konverte-s-tisneniem-folgoj-1.jpg?prefix=2026%2F03',
          w: 1200,
          h: 800,
          alt: 'Подарочный сертификат для\u00a0«Complex Smile» в\u00a0конверте',
        },
      ],
    },
    {
      title: 'Подарочный сертификат для\u00a0«AG-Smile»',
      tags: 'Медицина · объёмный лак',
      href: '/projects/750',
      shots: [
        {
          src: 'https://litera.studio/api/media/file/dizajn-i-izgotovlenie-podarochnyh-sertifikatov-v-konverte-1.jpg?prefix=2025%2F10',
          w: 1200,
          h: 800,
          alt: 'Подарочный сертификат для\u00a0«AG-Smile» в\u00a0конверте',
        },
      ],
    },
  ],
  shorts: [],
  more: {
    href: '/projects?dir=poligrafiya&prod=Абонементы и\u00a0сертификаты',
    label: 'Все сертификаты',
  },
};

export const listovayaWorks: WorksSet = {
  title: 'Работы',
  works: [
    {
      title: 'Визитки Woodberry Beauty',
      tags: 'Салон красоты · плотный картон, узор на\u00a0обороте',
      href: '/projects/695',
      shots: [
        {
          src: '/img/works/woodberry-1.jpg',
          w: 900,
          h: 600,
          alt: 'Визитки Woodberry Beauty: белая лицевая сторона и\u00a0оборот с\u00a0узором',
        },
        {
          src: '/img/works/woodberry-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/woodberry-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Приглашение на\u00a0премию в\u00a0туризме',
      tags: 'Событие · фольга, конверт, объёмная вклейка',
      href: '/projects/642',
      shots: [
        {
          src: '/img/works/premia-1.jpg',
          w: 900,
          h: 600,
          alt: 'Чёрное приглашение с\u00a0золотой фольгой и\u00a0раскладным силуэтом Москвы',
        },
        {
          src: '/img/works/premia-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/premia-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Буклеты Intourist',
      tags: 'Туризм · фигурная вырубка, лифлет',
      href: '/projects/639',
      shots: [
        {
          src: '/img/works/intourist-1.jpg',
          w: 900,
          h: 600,
          alt: 'Буклеты Intourist с\u00a0фигурной вырубкой по\u00a0верхнему краю',
        },
        {
          src: '/img/works/intourist-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/intourist-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Сертификат BOURBAKI',
      tags: 'Мода · тиснение фольгой, конверт',
      href: '/projects/sertifikat-bourbaki',
      shots: [
        {
          src: '/img/works/bourbaki-1.jpg',
          w: 900,
          h: 600,
          alt: 'Подарочный сертификат BOURBAKI в\u00a0конверте с\u00a0золотой рамкой',
        },
        {
          src: '/img/works/bourbaki-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/bourbaki-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
  ],
  shorts: [
    {
      href: 'https://vk.com/video191195025_456239176',
      video: '191195025_456239176',
      poster: '/img/shorts/v1.jpg',
      alt: 'Печать подарочных сертификатов',
    },
    {
      href: 'https://vk.com/video191195025_456239214',
      video: '191195025_456239214',
      poster: '/img/shorts/v2.jpg',
      alt: 'Сертификаты с\u00a0тиснением, крупный план',
    },
    {
      href: 'https://vk.com/video191195025_456239129',
      video: '191195025_456239129',
      poster: '/img/shorts/v3.jpg',
      alt: 'Готовый тираж сертификатов',
    },
  ],
  more: {
    href: '/projects',
    label: 'В портфолио',
  },
};

export const igryWorks: WorksSet = {
  title: 'Работы',
  works: [
    {
      title: 'Настольная игра LifeSync',
      tags: 'Ритейл · кашировка, коробка-пенал',
      href: '/projects/565',
      shots: [
        {
          src: '/img/works/lifesync-igra-1.jpg',
          w: 900,
          h: 600,
          alt: 'Белая коробка настольной игры LifeSync с\u00a0карточками',
        },
        {
          src: '/img/works/lifesync-igra-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/lifesync-igra-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Колода по\u00a0вселенной «Дюны»',
      tags: 'Премиальная колода · окрашенный торец, акрил',
      href: '/projects/694',
      shots: [
        {
          src: '/img/works/duna-1.jpg',
          w: 900,
          h: 600,
          alt: 'Колода по\u00a0вселенной «Дюны» с\u00a0коробкой и\u00a0акриловой картой',
        },
        {
          src: '/img/works/duna-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/duna-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Колода Таро Уэйта',
      tags: '78 арканов · объёмная фольга',
      href: '/projects/699',
      shots: [
        {
          src: '/img/works/taro-ueyta-1.jpg',
          w: 900,
          h: 600,
          alt: 'Колода Таро Уэйта с\u00a0голографической фольгой на\u00a0чёрном',
        },
        {
          src: '/img/works/taro-ueyta-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/taro-ueyta-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Настольная игра «Газполия»',
      tags: 'Корпоративный подарок · поле, коробка, карты',
      href: '/projects/643',
      shots: [
        {
          src: '/img/works/gazpolia-1.jpg',
          w: 900,
          h: 600,
          alt: 'Игровое поле «Газполия» с\u00a0карточками и\u00a0коробкой',
        },
        {
          src: '/img/works/gazpolia-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/gazpolia-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
  ],
  shorts: [],
  more: {
    href: '/projects',
    label: 'В портфолио',
  },
};

export const homeWorks: WorksSet = {
  title: 'Работы',
  works: [
    {
      title: 'Каталог LUXE CITY',
      tags: 'Полиграфия · твёрдый переплёт, выборочный лак',
      href: '/projects/800',
      shots: [
        {
          src: '/img/works/luxe-1.jpg',
          w: 900,
          h: 600,
          alt: 'Каталог LUXE CITY: чёрная обложка с\u00a0выборочным лаком и\u00a0разворот с\u00a0интерьерами',
        },
        {
          src: '/img/works/luxe-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/luxe-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Коробка для\u00a0премиального подарка',
      tags: 'Упаковка · кашировка, объёмная фольга',
      href: '/projects/747',
      shots: [
        {
          src: '/img/works/gift-1.jpg',
          w: 900,
          h: 600,
          alt: 'Кашированная коробка с\u00a0золотой фольгой на\u00a0синем фоне',
        },
        {
          src: '/img/works/gift-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/gift-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Фирменный стиль «Любимая кружка»',
      tags: 'Логотип и\u00a0фирменный стиль · маскот, гайдлайн',
      href: '/projects/786',
      shots: [
        {
          src: '/img/works/kruzhka-1.jpg',
          w: 900,
          h: 600,
          alt: 'Разворот гайдлайна кофейни «Любимая кружка» с\u00a0маскотом',
        },
        {
          src: '/img/works/kruzhka-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/kruzhka-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Бизнес-набор «Амбар»',
      tags: 'Корпоративный брендинг · шоппер, блокнот, паттерн',
      href: '/projects/775',
      shots: [
        {
          src: '/img/works/ambar-1.jpg',
          w: 900,
          h: 600,
          alt: 'Холщовый шоппер и\u00a0блокнот с\u00a0паттерном из\u00a0логотипов «Амбар»',
        },
        {
          src: '/img/works/ambar-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/ambar-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
  ],
  shorts: [
    {
      href: 'https://vk.com/video191195025_456239176',
      video: '191195025_456239176',
      poster: '/img/shorts/v1.jpg',
      alt: 'Печать подарочных сертификатов',
    },
    {
      href: 'https://vk.com/video191195025_456239214',
      video: '191195025_456239214',
      poster: '/img/shorts/v2.jpg',
      alt: 'Сертификаты с\u00a0тиснением, крупный план',
    },
    {
      href: 'https://vk.com/video191195025_456239129',
      video: '191195025_456239129',
      poster: '/img/shorts/v3.jpg',
      alt: 'Готовый тираж сертификатов',
    },
  ],
  more: {
    href: '/projects',
    label: 'В портфолио',
  },
};

export const menuPraysWorks: WorksSet = {
  title: 'Работы',
  works: [
    {
      title: 'Премиальное меню для\u00a0ресторана',
      tags: 'Рестораны · твёрдый переплёт, фольга',
      href: '/projects/805',
      shots: [
        {
          src: '/img/works/opera-menu-1.jpg',
          w: 900,
          h: 600,
          alt: 'Чёрное меню ресторана с\u00a0золотой фольгой',
        },
        {
          src: '/img/works/opera-menu-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/opera-menu-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Меню для\u00a0ресторана «Ohana»',
      tags: 'Рестораны · сменные листы на\u00a0болтах',
      href: '/projects/778',
      shots: [
        {
          src: '/img/works/ohana-1.jpg',
          w: 900,
          h: 600,
          alt: 'Фиолетовое меню Ohana на\u00a0столе',
        },
        {
          src: '/img/works/ohana-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/ohana-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Прайс для\u00a0салона «SalvaDali»',
      tags: 'Салон красоты · кашировка, ламинация',
      href: '/projects/617',
      shots: [
        {
          src: '/img/works/salvadali-1.jpg',
          w: 900,
          h: 600,
          alt: 'Прайс салона SalvaDali в\u00a0твёрдой обложке',
        },
        {
          src: '/img/works/salvadali-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/salvadali-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Меню с\u00a0блинтовым тиснением',
      tags: 'Рестораны · блинт, кашировка',
      href: '/projects/799',
      shots: [
        {
          src: '/img/works/blint-menu-1.jpg',
          w: 900,
          h: 600,
          alt: 'Оранжевое меню с\u00a0блинтовым тиснением знака',
        },
        {
          src: '/img/works/blint-menu-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/blint-menu-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
  ],
  shorts: [],
  more: {
    href: '/projects',
    label: 'В портфолио',
  },
};

export const naboryWorks: WorksSet = {
  title: 'Работы',
  works: [
    {
      title: 'Коробка к\u00a030-летию «Аресбанка»',
      tags: 'Банк · объёмная фольга, ложемент',
      href: '/projects/705',
      shots: [
        {
          src: '/img/works/aresbank-1.jpg',
          w: 900,
          h: 600,
          alt: 'Чёрная коробка к\u00a030-летию Аресбанка с\u00a0золотой фольгой',
        },
        {
          src: '/img/works/aresbank-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/aresbank-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Набор к\u00a023 Февраля',
      tags: 'Корпоративный подарок · кашировка, фольга',
      href: '/projects',
      shots: [
        {
          src: '/img/works/23-fevralya-1.jpg',
          w: 900,
          h: 600,
          alt: 'Коричневая коробка набора к\u00a023 Февраля',
        },
        {
          src: '/img/works/23-fevralya-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/23-fevralya-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Набор к\u00a08 Марта',
      tags: 'Корпоративный подарок · фольга, открытка',
      href: '/projects',
      shots: [
        {
          src: '/img/works/8-marta-1.jpg',
          w: 900,
          h: 600,
          alt: 'Коробка набора к\u00a08 Марта с\u00a0открыткой',
        },
        {
          src: '/img/works/8-marta-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/8-marta-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Набор к\u00a08 Марта для\u00a0«Модум-Транс»',
      tags: 'Логистика · коробка с\u00a0ручкой, текстиль',
      href: '/projects',
      shots: [
        {
          src: '/img/works/modum-8-marta-1.jpg',
          w: 900,
          h: 600,
          alt: 'Голубая коробка с\u00a0текстилем и\u00a0открыткой к\u00a08 Марта',
        },
        {
          src: '/img/works/modum-8-marta-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/modum-8-marta-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
  ],
  shorts: [],
  more: {
    href: '/projects',
    label: 'В портфолио',
  },
};

export const poligrafiyaWorks: WorksSet = {
  title: 'Работы',
  works: [
    {
      title: 'Каталог LUXE CITY',
      tags: 'Полиграфия · твёрдый переплёт, выборочный лак',
      href: '/projects/800',
      shots: [
        {
          src: '/img/works/luxe-1.jpg',
          w: 900,
          h: 600,
          alt: 'Каталог LUXE CITY: чёрная обложка с\u00a0выборочным лаком и\u00a0разворот с\u00a0интерьерами',
        },
        {
          src: '/img/works/luxe-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/luxe-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Сертификат BOURBAKI',
      tags: 'Мода · тиснение фольгой, конверт',
      href: '/projects/sertifikat-bourbaki',
      shots: [
        {
          src: '/img/works/bourbaki-1.jpg',
          w: 900,
          h: 600,
          alt: 'Подарочный сертификат BOURBAKI в\u00a0конверте с\u00a0золотой рамкой',
        },
        {
          src: '/img/works/bourbaki-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/bourbaki-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Календарь с\u00a0дверцами на\u00a031 день',
      tags: 'Корпоративный подарок · кашировка, вырубка дверец',
      href: '/projects/697',
      shots: [
        {
          src: '/img/advent/w-ny-1.jpg',
          w: 900,
          h: 600,
          alt: 'Закрытый зелёный адвент-календарь с\u00a0гирляндой и\u00a0шарами на\u00a0створках',
        },
        {
          src: '/img/advent/w-ny-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/advent/w-ny-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Приглашение на\u00a0премию в\u00a0туризме',
      tags: 'Событие · фольга, конверт, объёмная вклейка',
      href: '/projects/642',
      shots: [
        {
          src: '/img/works/premia-1.jpg',
          w: 900,
          h: 600,
          alt: 'Чёрное приглашение с\u00a0золотой фольгой и\u00a0раскладным силуэтом Москвы',
        },
        {
          src: '/img/works/premia-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/premia-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
  ],
  shorts: [
    {
      href: 'https://vk.com/video191195025_456239176',
      video: '191195025_456239176',
      poster: '/img/shorts/v1.jpg',
      alt: 'Печать подарочных сертификатов',
    },
    {
      href: 'https://vk.com/video191195025_456239214',
      video: '191195025_456239214',
      poster: '/img/shorts/v2.jpg',
      alt: 'Сертификаты с\u00a0тиснением, крупный план',
    },
    {
      href: 'https://vk.com/video191195025_456239129',
      video: '191195025_456239129',
      poster: '/img/shorts/v3.jpg',
      alt: 'Готовый тираж сертификатов',
    },
  ],
  more: {
    href: '/projects',
    label: 'В портфолио',
  },
};

export const sertifikatWorks: WorksSet = {
  title: 'Работы',
  works: [
    {
      title: 'Подарочный сертификат для\u00a0«BOURBAKI»',
      tags: 'Мода · тиснение фольгой',
      href: '/projects/sertifikat-bourbaki',
      shots: [
        {
          src: '/img/works/bourbaki-1.jpg',
          w: 900,
          h: 600,
          alt: 'Подарочный сертификат BOURBAKI в\u00a0упаковке, тиснение фольгой',
        },
        {
          src: '/img/works/bourbaki-2.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
        {
          src: '/img/works/bourbaki-3.jpg',
          w: 900,
          h: 600,
          alt: '',
        },
      ],
    },
    {
      title: 'Подарочный сертификат для\u00a0«Complex Smile»',
      tags: 'Медицина',
      href: '/projects/780',
      shots: [
        {
          src: '/img/works/cert-complexsmile.jpg',
          w: 900,
          h: 600,
          alt: 'Сертификат Complex Smile на\u00a0зелёном конверте',
        },
      ],
    },
    {
      title: 'Сертификат с\u00a0тиснением фольгой',
      tags: 'Производство',
      href: '/projects/776',
      shots: [
        {
          src: '/img/works/cert-tisnenie.jpg',
          w: 900,
          h: 600,
          alt: 'Сертификат с\u00a0тиснением в\u00a0обложке, перевязанной лентой',
        },
      ],
    },
    {
      title: 'Подарочный сертификат для\u00a0«AG-Smile»',
      tags: 'Медицина · объёмный лак',
      href: '/projects/750',
      shots: [
        {
          src: '/img/works/cert-agsmile.jpg',
          w: 900,
          h: 600,
          alt: 'Сертификат AG Smile на\u00a05000 рублей с\u00a0конвертом и\u00a0сургучом',
        },
      ],
    },
    {
      title: 'Подарочный сертификат для\u00a0«IZGIB»',
      tags: 'Спорт · цифровая печать',
      href: '/projects/717',
      shots: [
        {
          src: '/img/works/cert-izgib.jpg',
          w: 900,
          h: 600,
          alt: 'Сертификат IZGIB на\u00a0бокале',
        },
      ],
    },
    {
      title: 'Абонементы для\u00a0«Woodberry beauty»',
      tags: 'Салон красоты · объёмный лак',
      href: '/projects/301',
      shots: [
        {
          src: '/img/works/cert-woodberry.jpg',
          w: 900,
          h: 600,
          alt: 'Абонементы Woodberry beauty с\u00a0объёмным лаком',
        },
      ],
    },
  ],
  shorts: [
    {
      href: 'https://vk.com/video191195025_456239176',
      video: '191195025_456239176',
      poster: '/img/shorts/v1.jpg',
      alt: 'Печать подарочных сертификатов',
    },
    {
      href: 'https://vk.com/video191195025_456239214',
      video: '191195025_456239214',
      poster: '/img/shorts/v2.jpg',
      alt: 'Сертификаты с\u00a0тиснением, крупный план',
    },
    {
      href: 'https://vk.com/video191195025_456239129',
      video: '191195025_456239129',
      poster: '/img/shorts/v3.jpg',
      alt: 'Готовый тираж сертификатов',
    },
  ],
  more: {
    href: '/projects',
    label: 'В портфолио',
  },
};
