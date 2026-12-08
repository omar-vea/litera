import type { ReactNode } from 'react';
import { typo } from '@/lib/typo';
import './HowWeWork.css';

/** Текст шага — строка из данных или готовая разметка (срок жирным и т. п.). */
export type Step = { title: string; term?: ReactNode; text: ReactNode };

const defaultSteps: Step[] = [
  {
    title: 'Разбираемся в\u00a0задаче',
    text: 'В день обращения. Спросим, что нужно, сколько штук и\u00a0к\u00a0какому сроку. От\u00a0этого зависят материал, способ печати и\u00a0цена.',
  },
  {
    title: 'Считаем и\u00a0показываем первый вариант',
    text: 'Присылаем смету и\u00a0макет. Правки по\u00a0согласованному направлению входят в\u00a0стоимость.',
  },
  {
    title: 'Согласуем материал и\u00a0цвет',
    text: 'Покажем образцы и\u00a0распечатку или соберём пробный экземпляр — тираж вы увидите до\u00a0печати, а\u00a0не\u00a0после.',
  },
  {
    title: 'Печатаем и\u00a0отдаём',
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
    <section className="ls-how">
      <h2>Как мы работаем</h2>
      <ol>
        {steps.map((s) => (
          <li key={s.title}>
            <div>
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
