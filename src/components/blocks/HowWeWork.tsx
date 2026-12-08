import type { ReactNode } from 'react';
import Image from 'next/image';
import { typo } from '@/lib/typo';
import './HowWeWork.css';

/** Текст шага — строка из данных или готовая разметка (срок жирным и т. п.). */
export type Step = { title: string; term?: ReactNode; text: ReactNode; img?: { src: string; alt: string } };

const defaultSteps: Step[] = [
  {
    title: 'Разбираемся в\u00a0задаче',
    img: {
      src: '/img/how/shag-1.jpg',
      alt: 'Двое за\u00a0столом обсуждают задачу: ноутбук, блокнот, облачка разговора',
    },
    text: 'В\u00a0день обращения, если написали в\u00a0рабочее время. Спросим, что нужно, сколько штук и\u00a0к\u00a0какому сроку. От\u00a0этого зависят материал, способ печати и\u00a0цена.',
  },
  {
    title: 'Считаем и\u00a0показываем первый вариант',
    img: { src: '/img/how/shag-2.jpg', alt: 'Калькулятор и\u00a0смета' },
    text: 'Присылаем смету и\u00a0макет. Правки по\u00a0согласованному направлению входят в\u00a0стоимость.',
  },
  {
    title: 'Согласуем материал и\u00a0цвет',
    img: {
      src: '/img/how/shag-3.jpg',
      alt: 'Развёртка коробки и\u00a0собранная коробка на\u00a0экране монитора',
    },
    text: 'Покажем образцы и\u00a0распечатку или соберём пробный экземпляр — тираж вы увидите до\u00a0печати, а\u00a0не\u00a0после.',
  },
  {
    title: 'Печатаем и\u00a0отдаём',
    img: {
      src: '/img/how/shag-4.jpg',
      alt: 'Печатная машина: из\u00a0неё выходит лента с\u00a0оттисками, готовые изделия едут по\u00a0конвейеру',
    },
    text: 'Своё производство в\u00a0Москве. Забираете сами или привозим по\u00a0адресу, в\u00a0другие города отправляем транспортной компанией.',
  },
];

type Props = {
  /** Свои шаги — у услуги, раздела или направления. Без них — общие шаги. */
  steps?: Step[];
  total?: ReactNode;
};

/** «Как мы работаем». Общие шаги по умолчанию; страница может задать свои. */
export function HowWeWork({ steps = defaultSteps, total }: Props) {
  return (
    // Иллюстрации есть только у общих шагов: свои шаги услуги идут без картинок.
    <section className={`ls-how${steps.some((s) => s.img) ? ' ls-how-pics' : ''}`}>
      <h2>Как мы работаем</h2>
      <ol>
        {steps.map((s) => (
          <li key={s.title}>
            <div>
              {/* заголовок с описанием одним куском: на широком описание идёт
                  сразу под своим заголовком, без дыры под короткими */}
              <div className="ls-how-txt">
                <b>{s.title}</b>
                <p>
                  {s.term && (
                    <>
                      <span className="ls-term">{s.term}</span>{' '}
                    </>
                  )}
                  {typeof s.text === 'string' ? typo(s.text) : s.text}
                </p>
              </div>
              {s.img && (
                <Image
                  className="ls-how-pic"
                  src={s.img.src}
                  width={900}
                  height={675}
                  alt={s.img.alt}
                  sizes="(min-width: 1024px) 25vw, 160px"
                />
              )}
            </div>
          </li>
        ))}
      </ol>
      <p className="ls-how-total">
        {total ??
          typo(
            'Срок зависит от\u00a0продукта: визитки — дни, кашированная коробка — недели. Назовём его вместе со\u00a0сметой.',
          )}
      </p>
    </section>
  );
}
