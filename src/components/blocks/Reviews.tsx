'use client';

import Link from 'next/link';
import { useLayoutEffect, useRef, useState } from 'react';
import { reviewMaps, reviews as all, type Review } from '@/content/reviews';
import { PicModal } from './PicModal';
import './Reviews.css';

const PAGE = 12; // делится на три и на две колонки: последний ряд полный
const MONTHS = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря',
];

const dateLabel = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};
/** «1 отзыв», «3 отзыва», «44 отзыва», «11 отзывов». */
export const reviewsWord = (n: number) => {
  const a = n % 10;
  const b = n % 100;
  if (a === 1 && b !== 11) return 'отзыв';
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'отзыва';
  return 'отзывов';
};

const STAR = 'M8 1.2l2.1 4.3 4.7.7-3.4 3.3.8 4.7L8 12l-4.2 2.2.8-4.7L1.2 6.2l4.7-.7z';

export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="ls-stars" role="img" aria-label={`Оценка ${value} из\u00a05`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
          <path d={STAR} className={i <= Math.round(value) ? 'ls-on' : undefined} />
        </svg>
      ))}
    </span>
  );
}

/**
 * Карточка отзыва. Длинный текст сворачивается до восьми строк с кнопкой
 * «Читать полностью»; кнопка появляется, только если текст правда не влез.
 * Фото — превью 72×72, по нажатию открываются во весь экран.
 */
export function ReviewCard({ r }: { r: Review }) {
  const text = useRef<HTMLParagraphElement>(null);
  const [long, setLong] = useState(false);
  const [open, setOpen] = useState(false);
  const [pic, setPic] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = text.current;
    if (el) setLong(el.scrollHeight > el.clientHeight + 1);
  }, []);

  return (
    <article className="ls-review">
      <Stars value={r.rating} />
      <p ref={text} className={`ls-review-text${open ? ' ls-is-open' : ''}`}>
        {r.text}
      </p>
      {long && (
        <button type="button" className="ls-review-more" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Свернуть' : 'Читать полностью'}
        </button>
      )}
      {r.photos && r.photos.length > 0 && (
        <>
          <ul className="ls-review-pics">
            {r.photos.slice(0, 5).map((p, i) => (
              <li key={p.src}>
                <button
                  type="button"
                  aria-label={`Фото ${i + 1} из ${r.photos!.length}`}
                  onClick={() => setPic(i)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- превью 72 px, загрузки от людей */}
                  <img src={p.src} alt={p.alt} width={72} height={72} loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
          <PicModal pics={r.photos} index={pic} onIndex={setPic} />
        </>
      )}
      <footer>
        <b>{r.name}</b>
        <time dateTime={r.date}>{dateLabel(r.date)}</time>
      </footer>
    </article>
  );
}

const average = (list: Review[]) => (list.length ? list.reduce((s, r) => s + r.rating, 0) / list.length : 0);

/** Средняя оценка, число отзывов и где ещё почитать. */
export function ReviewsSummary({ formHref }: { formHref: string }) {
  const avg = average(all);
  return (
    <div className="ls-reviews-sum">
      {all.length > 0 && (
        <div className="ls-reviews-score">
          <b>{avg.toFixed(1).replace('.', ',')}</b>
          <div>
            <Stars value={avg} size={20} />
            <span>
              {all.length}&nbsp;{reviewsWord(all.length)} на&nbsp;сайте
            </span>
          </div>
        </div>
      )}
      <a className="ls-btn ls-btn-main ls-reviews-write" href={formHref}>
        Оставить отзыв
      </a>
      {reviewMaps.length > 0 && (
        <p className="ls-reviews-maps">
          Отзывы на&nbsp;картах:{' '}
          {reviewMaps.map((m, i) => (
            <span key={m.label}>
              {i > 0 && ', '}
              <a href={m.read || m.write} target="_blank" rel="noopener">
                {m.label}
              </a>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

/** Страница «Отзывы»: сводка и все отзывы по десять. */
export function ReviewsList() {
  const [shown, setShown] = useState(PAGE);
  const rest = all.length - shown;
  return (
    <section className="ls-reviews" aria-labelledby="reviews-title">
      <h2 id="reviews-title" className="ls-sr-only">
        Отзывы на&nbsp;сайте
      </h2>
      <ReviewsSummary formHref="#otzyv" />
      {all.length === 0 ? (
        <p className="ls-reviews-empty">Отзывов пока нет. Ваш может стать первым.</p>
      ) : (
        <div className="ls-reviews-grid">
          {all.slice(0, shown).map((r) => (
            <ReviewCard key={r.id} r={r} />
          ))}
        </div>
      )}
      {rest > 0 && (
        <button
          type="button"
          className="ls-btn ls-btn-line ls-reviews-next"
          onClick={() => setShown(shown + PAGE)}
        >
          Показать ещё {Math.min(PAGE, rest)}
        </button>
      )}
    </section>
  );
}

/** Главная и контакты: оценка, три последних отзыва и ссылка на все. */
export function ReviewsStrip() {
  if (!all.length) return null;
  const avg = average(all);
  return (
    <section className="ls-reviews ls-reviews-strip" aria-labelledby="reviews-strip-title">
      <div className="ls-reviews-head">
        <h2 id="reviews-strip-title">Отзывы</h2>
        <p className="ls-reviews-mini">
          <b>{avg.toFixed(1).replace('.', ',')}</b>
          <Stars value={avg} />
          <span>
            {all.length}&nbsp;{reviewsWord(all.length)}
          </span>
          {/* как «Все работы» и «Весь раздел»: справа в строке заголовка */}
          <Link className="ls-reviews-all" href="/reviews">
            Все отзывы
          </Link>
        </p>
      </div>
      <div className="ls-reviews-grid">
        {all.slice(0, 3).map((r) => (
          <ReviewCard key={r.id} r={r} />
        ))}
      </div>
    </section>
  );
}
