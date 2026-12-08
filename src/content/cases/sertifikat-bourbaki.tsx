import type { CaseData } from '@/components/templates/CaseTemplate';
import { caseBourbakiWorks } from '@/content/works';
import Link from 'next/link';

/**
 * Кейс «Подарочный сертификат для BOURBAKI». В Payload — запись коллекции
 * `cases`: кадры, факты, два текста (задача, что сделали), ссылка на услугу.
 */
export const sertifikatBourbaki: CaseData = {
  slug: 'sertifikat-bourbaki',
  dir: 'poligrafiya',
  title: 'Подарочный сертификат для\u00a0«BOURBAKI»',
  metaTitle: 'Сертификаты с\u00a0тиснением для\u00a0BOURBAKI',
  description:
    'Сертификат с\u00a0золотым тиснением и\u00a0сквозным номером, в\u00a0конверте и\u00a0папке из\u00a0той же бумаги.',
  hero: {
    src: '/img/case-bourbaki/1.jpg',
    alt: 'Сертификат BOURBAKI с\u00a0золотым тиснением и\u00a0номером 19066, рядом конверт и\u00a0раскрытая папка',
  },
  facts: [
    { label: 'Услуга', value: <Link href="/dizajn-sertifikata">Абонементы и&nbsp;сертификаты</Link> },
    {
      label: 'Технологии',
      value: (
        <>
          <Link href="/projects?tech=Тиснение фольгой">Тиснение фольгой</Link>, сквозная нумерация
        </>
      ),
    },
    { label: 'Направление', value: <Link href="/projects?dir=poligrafiya">Полиграфия</Link> },
    { label: 'Отрасль', value: <Link href="/projects?ind=Мода">Мода</Link> },
    { label: 'Стоимость', value: 'от 320\u00a0₽ за\u00a0штуку' },
  ],
  task: 'Ателье шьёт на\u00a0заказ, и\u00a0сертификат здесь не\u00a0бумажка с\u00a0кассы, а\u00a0часть подарка: его вручают в\u00a0руки вместе с\u00a0примеркой. Прежний печатали на\u00a0офисной бумаге\u00a0— он мялся в\u00a0конверте и\u00a0выглядел как рекламная листовка. Нужно было, чтобы сертификат читался вещью из\u00a0ателье и\u00a0не\u00a0требовал отдельной упаковки.',
  inline: {
    src: '/img/case-bourbaki/3.jpg',
    alt: 'Сертификат BOURBAKI поверх стопки конвертов',
    caption: 'Сертификат и\u00a0конверт под\u00a0его формат',
  },
  done: [
    'Собрали макет сертификата: шрифт, поля, рамка, место под\u00a0номер.',
    'Подобрали бумагу и\u00a0показали пробный оттиск с\u00a0тиснением до\u00a0тиража.',
    'Напечатали тираж со\u00a0сквозной нумерацией.',
    'Сделали конверт и\u00a0папку из\u00a0той же бумаги, под\u00a0формат.',
  ],
  gallery: [
    {
      src: '/img/case-bourbaki/2.jpg',
      alt: 'Крупный план: логотип BOURBAKI и\u00a0номер сертификата, вытисненные золотой фольгой',
      caption: 'Логотип и\u00a0номер вытиснены фольгой',
      wide: true,
    },
    {
      src: '/img/case-bourbaki/4.jpg',
      alt: 'Раскрытая папка с\u00a0текстом на\u00a0правой стороне',
      caption: 'Разворот: условия напечатаны внутри',
    },
    {
      src: '/img/case-bourbaki/5.jpg',
      alt: 'Корешок папки крупным планом',
      caption: 'Корешок держит форму, папка не\u00a0расходится',
    },
  ],
  service: { href: '/dizajn-sertifikata', label: 'Подарочные сертификаты' },
  works: caseBourbakiWorks,
};
