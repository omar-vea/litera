'use client';

/**
 * Упал сам layout — стилей сайта может не быть, поэтому всё нужное здесь же.
 * Телефон вписан строкой: импорт контента тоже мог стать причиной.
 */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="ru">
      <body
        style={{ margin: 0, padding: '64px 20px', font: '16px/1.5 system-ui, sans-serif', color: '#111' }}
      >
        <h1 style={{ margin: '0 0 12px', fontSize: 28 }}>Сайт не&nbsp;открылся</h1>
        <p style={{ margin: '0 0 24px', maxWidth: 520 }}>
          У&nbsp;нас что-то сломалось. Обновите страницу или позвоните{' '}
          <a href="tel:+74950213577">+7 495 021-35-77</a>, примем заказ по&nbsp;телефону.
        </p>
        <button
          type="button"
          onClick={reset}
          style={{ padding: '12px 20px', font: 'inherit', cursor: 'pointer' }}
        >
          Обновить
        </button>
      </body>
    </html>
  );
}
