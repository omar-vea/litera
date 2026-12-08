/**
 * Отзывы. В Payload — коллекция `reviews` (поля те же: имя, оценка, дата,
 * текст; фото — новое). В прототипе — выгрузка с прода 08.12.2026, 44 отзыва,
 * новые сверху. На сайт попадает только проверенный в админке отзыв.
 */
import data from './reviews.json';

export type Review = {
  id: number;
  name: string;
  rating: number; // 1–5
  date: string; // ГГГГ-ММ-ДД
  text: string; // до 3000 знаков
  photos?: { src: string; alt: string }[]; // до 5
};

export const reviews: Review[] = data;

/**
 * Отзывы на картах: только ссылки, виджет SmartWidgets не используем.
 * Пустая ссылка — пункта нет.
 */
export const reviewMaps = [
  {
    label: 'Яндекс Карты',
    read: 'https://yandex.ru/maps/org/litera_studio/204191129397/reviews/',
    write: 'https://yandex.ru/maps/org/204191129397/?add-review=true',
  },
  {
    label: '2ГИС',
    read: 'https://2gis.ru/moscow/firm/70000001046388634',
    write: 'https://2gis.ru/moscow/firm/70000001046388634?writeReview',
  },
  {
    label: 'Google Карты',
    read: 'https://maps.app.goo.gl/uit4se6prPcFTGkJ8',
    write: 'https://maps.app.goo.gl/uit4se6prPcFTGkJ8',
  },
].filter((m) => m.write);
