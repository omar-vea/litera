'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { site } from '@/content/site';
import { reviewMaps } from '@/content/reviews';
import { withBase } from '@/lib/base';
import { goal } from '@/lib/goal';
import '@/styles/shared/form.css';
import './ReviewForm.css';

const MAX_TEXT = 3000;
const MAX_PHOTOS = 5;
const PHOTO_LIMIT = 10 * 1024 * 1024;
const RATES = ['Плохо', 'Так себе', 'Нормально', 'Хорошо', 'Отлично'];
const STAR = 'M8 1.2l2.1 4.3 4.7.7-3.4 3.3.8 4.7L8 12l-4.2 2.2.8-4.7L1.2 6.2l4.7-.7z';

type Field = 'name' | 'email' | 'rating' | 'text' | 'photos' | 'agreement' | 'publish';
type Errors = Partial<Record<Field, string>>;

/**
 * Форма отзыва — на странице «Отзывы», якорь `#otzyv`, не всплывающим окном:
 * в окне с пятью полями, звёздами и фото тесно на телефоне, а ошибки и
 * «спасибо» прятались бы от того, кто окно закрыл.
 *
 * В прототипе отзыв проверяется и никуда не уходит (как заявка). На сайте —
 * в коллекцию `reviews` со статусом «на проверке» и письмом о новом отзыве.
 */
export function ReviewForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [photos, setPhotos] = useState<{ file: File; url: string }[]>([]);
  const [photoNote, setPhotoNote] = useState('');
  const [state, setState] = useState<'idle' | 'pending' | 'sent'>('idle');
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  // Превью живут, пока фото в форме: ссылку освобождаем, когда фото убрали
  // или ушли со страницы. Раньше она освобождалась при каждом добавлении,
  // и превью уже выбранных фото ломалось.
  const urls = useRef<string[]>([]);
  useEffect(() => {
    urls.current = photos.map((p) => p.url);
  }, [photos]);
  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (state === 'sent') done.current?.focus();
  }, [state]);

  const addPhotos = (picked: File[]) => {
    const wrong = picked.filter((f) => !/^image\/(jpeg|png)$/.test(f.type));
    const heavy = picked.filter((f) => f.size > PHOTO_LIMIT);
    const fit = picked.filter((f) => !wrong.includes(f) && !heavy.includes(f));
    const room = MAX_PHOTOS - photos.length;
    const notes = [
      wrong.length && 'Подойдут только JPG и\u00a0PNG',
      heavy.length && 'Фото больше 10\u00a0МБ не\u00a0прикрепится, уменьшите его',
      fit.length > room && `Не больше ${MAX_PHOTOS} фото`,
    ].filter(Boolean);
    setPhotoNote(notes.join('. '));
    setPhotos((all) => [
      ...all,
      ...fit.slice(0, room).map((file) => ({ file, url: URL.createObjectURL(file) })),
    ]);
    setErrors((e) => ({ ...e, photos: undefined }));
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: Errors = {};
    if (!String(f.get('name') ?? '').trim()) next.name = 'Напишите имя: им\u00a0подпишем отзыв';
    if (!/^\S+@\S+\.\S+$/.test(String(f.get('email') ?? '').trim()))
      next.email = 'Проверьте почту: без\u00a0неё не\u00a0сможем уточнить детали заказа';
    if (!rating) next.rating = 'Поставьте оценку';
    if (text.trim().length < 10) next.text = 'Напишите отзыв чуть подробнее, хотя бы одно предложение';
    if (!f.get('agreement'))
      next.agreement =
        'Отметьте согласие на\u00a0обработку данных: без\u00a0него не\u00a0сможем принять отзыв';
    if (!f.get('publish'))
      next.publish = 'Отметьте согласие на\u00a0публикацию: без\u00a0него не\u00a0сможем показать отзыв';
    setErrors(next);
    const first = (Object.keys(next) as Field[])[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    setState('pending');
    goal('review');
    timer.current = setTimeout(() => setState('sent'), 700);
  };

  const err = (k: Field) =>
    errors[k] && (
      <p className="ls-file-note ls-err" id={`rv-${k}-err`} role="alert">
        {errors[k]}
      </p>
    );
  const invalid = (k: Field) => ({
    'aria-invalid': Boolean(errors[k]),
    'aria-describedby': errors[k] ? `rv-${k}-err` : undefined,
    'data-field': k,
  });

  return (
    <section className="ls-lead-form ls-review-form" id="otzyv">
      <h2>{state === 'sent' ? 'Спасибо за\u00a0отзыв' : 'Оставить отзыв'}</h2>
      {state === 'sent' ? (
        <div className="ls-sent" role="status" tabIndex={-1} ref={done}>
          <p className="ls-sub">Он появится на&nbsp;странице после проверки.</p>
        </div>
      ) : (
        <>
          <p className="ls-sub">Расскажите, что заказывали и&nbsp;как всё прошло. Почту не&nbsp;публикуем.</p>
          <form
            ref={form}
            onSubmit={submit}
            noValidate
            onChange={(e) => {
              // ошибка поля снимается, как только его начали исправлять
              const k = (e.target as HTMLElement).dataset.field as Field | undefined;
              if (k && errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
            }}
          >
            <div className="ls-pair">
              <label className="ls-sr-only" htmlFor="rv-name">
                Имя
              </label>
              <input
                id="rv-name"
                className="ym-disable-keys"
                name="name"
                placeholder="Имя — так подпишем отзыв"
                autoComplete="name"
                maxLength={60}
                {...invalid('name')}
              />
              <label className="ls-sr-only" htmlFor="rv-email">
                Почта
              </label>
              <input
                id="rv-email"
                className="ym-disable-keys"
                name="email"
                type="email"
                placeholder="Почта"
                autoComplete="email"
                {...invalid('email')}
              />
            </div>
            {err('name')}
            {err('email')}

            <fieldset className="ls-rate" aria-describedby={errors.rating ? 'rv-rating-err' : undefined}>
              <legend>Оценка</legend>
              <div className="ls-rate-row" data-invalid={Boolean(errors.rating)}>
                {RATES.map((label, i) => (
                  <label key={label} className={i < rating ? 'ls-on' : undefined}>
                    <input
                      type="radio"
                      name="rating"
                      value={i + 1}
                      checked={rating === i + 1}
                      onChange={() => {
                        setRating(i + 1);
                        setErrors((e) => ({ ...e, rating: undefined }));
                      }}
                      {...(i === 0 ? { 'data-field': 'rating' } : {})}
                    />
                    <svg width="32" height="32" viewBox="0 0 16 16" aria-hidden="true">
                      <path d={STAR} />
                    </svg>
                    <span className="ls-sr-only">{label}</span>
                  </label>
                ))}
                <span className="ls-rate-word" aria-hidden="true">
                  {rating ? RATES[rating - 1] : ''}
                </span>
              </div>
            </fieldset>
            {err('rating')}

            <label className="ls-sr-only" htmlFor="rv-text">
              Отзыв
            </label>
            <textarea
              id="rv-text"
              className="ym-disable-keys"
              name="text"
              rows={5}
              maxLength={MAX_TEXT}
              placeholder="Что заказывали, как прошло, что понравилось и что нет"
              value={text}
              onChange={(e) => {
                setText(e.currentTarget.value);
                setErrors((x) => ({ ...x, text: undefined }));
              }}
              {...invalid('text')}
            />
            <p className="ls-file-note ls-rv-count">
              {text.length > MAX_TEXT - 300 ? `${text.length} из ${MAX_TEXT}` : `До ${MAX_TEXT} знаков`}
            </p>
            {err('text')}

            {photos.length > 0 && (
              <ul className="ls-rv-photos">
                {photos.map((p) => (
                  <li key={p.url}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- превью выбранного файла */}
                    <img src={p.url} alt="" width={72} height={72} />
                    <button
                      type="button"
                      aria-label={`Убрать ${p.file.name}`}
                      onClick={() => {
                        URL.revokeObjectURL(p.url);
                        setPhotos((all) => all.filter((x) => x !== p));
                        setPhotoNote('');
                      }}
                    >
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 12 12"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <path d="M1 1l10 10M11 1L1 11" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {photos.length < MAX_PHOTOS && (
              <label className="ls-file">
                <input
                  type="file"
                  accept="image/jpeg,image/png"
                  multiple
                  onChange={(e) => {
                    addPhotos(Array.from(e.currentTarget.files ?? []));
                    e.currentTarget.value = '';
                  }}
                />
                <span>{photos.length ? 'Добавить ещё фото' : 'Прикрепить фото'}</span>
              </label>
            )}
            <p className={`ls-file-note${photoNote ? ' ls-err' : ''}`}>
              {photoNote || `До ${MAX_PHOTOS} фото, JPG или PNG до\u00a010 МБ`}
            </p>

            <label className="ls-agree">
              <input type="checkbox" name="agreement" {...invalid('agreement')} />
              <span>
                Даю{' '}
                {site.legal[1].href ? (
                  <a href={withBase(site.legal[1].href)} target="_blank" rel="noopener">
                    согласие
                  </a>
                ) : (
                  'согласие'
                )}{' '}
                {site.company.name} на&nbsp;обработку имени и&nbsp;почты, чтобы проверить отзыв
                и&nbsp;связаться со&nbsp;мной по&nbsp;нему
              </span>
            </label>
            {err('agreement')}
            {/* Публикация имени — это распространение данных: по ст. 10.1 152-ФЗ
                на него нужно отдельное согласие, не в одной галочке с обработкой. */}
            <label className="ls-agree">
              <input type="checkbox" name="publish" {...invalid('publish')} />
              <span>
                Даю{' '}
                <a href={withBase(site.legal[3].href)} target="_blank" rel="noopener">
                  согласие на&nbsp;публикацию
                </a>{' '}
                отзыва и&nbsp;моего имени на&nbsp;сайте. Почту не&nbsp;публикуем
              </span>
            </label>
            {err('publish')}

            <button className="ls-btn ls-btn-main" type="submit" disabled={state === 'pending'}>
              {state === 'pending' ? 'Отправляем…' : 'Отправить отзыв'}
            </button>
          </form>
        </>
      )}

      <div className="ls-lead-side">
        <h3>Как публикуем</h3>
        <ol className="ls-lead-next">
          <li>Проверяем отзыв: так на&nbsp;сайт не&nbsp;попадает спам</li>
          <li>Публикуем на&nbsp;этой странице, новые сверху</li>
          <li>Если есть вопросы по&nbsp;заказу, напишем на&nbsp;почту</li>
        </ol>
        {reviewMaps.length > 0 && (
          <p className="ls-or">
            Удобнее на&nbsp;картах&nbsp;— оставьте отзыв в{' '}
            {reviewMaps.map((m, i) => (
              <span key={m.label}>
                {i > 0 && (i === reviewMaps.length - 1 ? ' или ' : ', ')}
                <a href={m.write} target="_blank" rel="noopener">
                  {m.label.replace(' Карты', ' Картах')}
                </a>
              </span>
            ))}
            .
          </p>
        )}
      </div>
    </section>
  );
}
