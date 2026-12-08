'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { promo } from '@/content/site';
import { withBase } from '@/lib/base';
import './PromoBlock.css';

/**
 * Блок акции перед формой заявки. Показывается на страницах из `promo.pages`,
 * пустой список — везде, где шаблон его выводит.
 *
 * Картинки нет: графика рисуется CSS и одна на любую акцию (см. PromoBlock.css).
 */
export function PromoBlock() {
  const path = usePathname();
  // Сколько дней осталось — считаем в браузере: сборка статическая, а дата
  // на момент сборки устарела бы. До подсчёта строки нет.
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const end = Date.parse(`${promo.ends}T23:59:59+03:00`);
    setLeft(Math.ceil((end - Date.now()) / 86_400_000));
  }, []);
  if (!promo.on || (promo.pages.length > 0 && !promo.pages.includes(path))) return null;

  return (
    <section className="ls-promo-block" aria-labelledby="promo-title">
      <div className="ls-promo-art" aria-hidden="true">
        <div className="ls-promo-tone">
          <i />
          <i />
          <i />
        </div>
        <div className="ls-promo-ink" />
      </div>
      <div className="ls-promo-body">
        <p className="ls-promo-label">
          Акция {promo.until}
          {left !== null && left > 0 && left <= 60 && <span className="ls-promo-left">{daysLeft(left)}</span>}
        </p>
        <h2 id="promo-title">{promo.title}</h2>
        <p className="ls-promo-desc">{promo.text}</p>
        <a
          className="ls-btn ls-btn-light ls-promo-cta"
          href={promo.href.startsWith('#') ? promo.href : withBase(promo.href)}
        >
          {promo.cta}
        </a>
      </div>
    </section>
  );
}

const daysLeft = (n: number) => {
  const w =
    n % 10 === 1 && n % 100 !== 11
      ? 'день'
      : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)
        ? 'дня'
        : 'дней';
  return `${n === 1 ? 'остался' : 'осталось'} ${n}\u00a0${w}`;
};
