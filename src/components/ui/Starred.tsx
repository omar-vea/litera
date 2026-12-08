import { Fragment } from 'react';

/** Текст сноски — тот же, что в футере. */
export const META_NOTE =
  'принадлежит Meta Platforms Inc., деятельность которой признана экстремистской и запрещена в России';

/**
 * Название со звёздочкой («WhatsApp*», «Instagram*») с подсказкой при наведении.
 * Сноска в футере остаётся: подсказку на телефоне не увидеть, а по закону
 * пояснение должно быть на странице. Остальной текст выводится как есть.
 */
export function Starred({ text }: { text: string }) {
  const parts = text.split(/([\p{L}]+\*)/u);
  if (parts.length === 1) return <>{text}</>;
  return (
    <>
      {parts.map((p, i) =>
        p.endsWith('*') ? (
          <span key={i} className="ls-meta" data-tip={`${p.slice(0, -1)} ${META_NOTE}`}>
            {p}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}
