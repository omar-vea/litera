'use client';

import { useState } from 'react';
import { promo } from '@/content/site';
import { withBase } from '@/lib/base';
import { Icon } from '@/components/ui/Icon';
import './PromoBar.css';

const KEY = 'litera-promo-closed';

// Закрытую полосу прячем до отрисовки: иначе при переходе по страницам
// она мелькала бы и сдвигала шапку, пока React не прочитал sessionStorage.
// Там же — конец акции: после `promo.ends` прячутся и полоса, и блок, даже если
// сайт давно не пересобирали. Рендер их не убирает, чтобы не спорить с гидрацией.
const ENDS = Date.parse(`${promo.ends}T23:59:59+03:00`);
const HIDE_IF_CLOSED = `try{Date.now()>${ENDS}&&document.documentElement.classList.add('ls-promo-over');sessionStorage.getItem('${KEY}')===${JSON.stringify(promo.title).replace(/</g, '\\u003c')}&&document.documentElement.classList.add('ls-promo-off')}catch(e){}`;

/** Полоса акции над шапкой. Уезжает при прокрутке, шапка остаётся. */
export function PromoBar() {
  const [closed, setClosed] = useState(false);
  if (!promo.on || closed) return null;

  const close = () => {
    setClosed(true);
    try {
      sessionStorage.setItem(KEY, promo.title);
    } catch {
      /* приватный режим: закроется до перезагрузки */
    }
  };

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: HIDE_IF_CLOSED }} />
      <aside className="ls-promo" aria-label="Акция">
        <a
          className="ls-promo-link"
          href={withBase(promo.href)}
          onClick={(e) => {
            // якорь формы на странице без формы (документы) — к форме главной
            if (promo.href.startsWith('#') && !document.querySelector(promo.href)) {
              e.preventDefault();
              window.location.href = withBase('/' + promo.href);
            }
          }}
        >
          <b>{promo.title}</b>
          <span className="ls-promo-until">{promo.until}</span>
          <span className="ls-promo-text">{promo.text}</span>
          <span className="ls-promo-more">{promo.cta}</span>
        </a>
        <button className="ls-promo-close" type="button" aria-label="Закрыть акцию" onClick={close}>
          <Icon name="close" width={18} height={18} />
        </button>
      </aside>
    </>
  );
}
