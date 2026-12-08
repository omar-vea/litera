'use client';

import { useEffect } from 'react';
import { site } from '@/content/site';
import { withBase } from '@/lib/base';

/**
 * Ошибка при отрисовке страницы. Вместо «Application error» на белом —
 * та же карточка сайта с выходом: повторить, на главную или позвонить.
 * Шапки нет намеренно: упасть могла и она.
 */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="ls-card" id="main">
      <div className="ls-body">
        <h1 className="ls-title">Страница не&nbsp;открылась</h1>
        <p className="ls-desc">
          У&nbsp;нас что-то сломалось, вы ни&nbsp;при&nbsp;чём. Попробуйте ещё раз или позвоните{' '}
          <a href={site.phone.href}>{site.phone.display}</a>, примем заказ по&nbsp;телефону.
        </p>
        <p className="ls-error-act">
          <button className="ls-btn ls-btn-main" type="button" onClick={reset}>
            Попробовать ещё раз
          </button>
          <a className="ls-btn ls-btn-line" href={withBase('/')}>
            На&nbsp;главную
          </a>
        </p>
      </div>
    </main>
  );
}
