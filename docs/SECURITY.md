# Безопасность на проде

На GitHub Pages заголовки не поставить, поэтому в прототипе их нет. На проде это нужно
сделать при переносе, ниже готовый набор. Всё проверено по коду прототипа: какие внешние
домены он грузит и что рисует инлайном.

## Заголовки

В `next.config.ts`:

```ts
poweredByHeader: false, // уже стоит в прототипе
async headers() {
  return [{
    source: '/:path*',
    headers: [
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    ],
  }];
},
```

CSP через middleware с nonce. Сначала выкатить как `Content-Security-Policy-Report-Only`,
неделю смотреть отчёты, потом включать:

```
default-src 'self';
script-src 'self' 'nonce-{nonce}' 'strict-dynamic' https://mc.yandex.ru https://yastatic.net;
style-src 'self' 'unsafe-inline';
img-src 'self' data: blob: https://litera.studio https://mc.yandex.ru https://mc.yandex.com;
connect-src 'self' https://mc.yandex.ru https://mc.yandex.com wss://mc.yandex.ru;
frame-src https://vk.com https://vkvideo.ru blob: https://mc.yandex.ru https://mc.yandex.com;
font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'
```

`'unsafe-inline'` в стилях нужен из-за `style=""` от React (PicModal, Can, CopyContact).
Два инлайн-скрипта, которым нужен nonce: тема/полоса акции в `PromoBar.tsx` и счётчик
в `Metrika.tsx`.

## Формы

- Server Action по умолчанию принимает тело до 1 МБ, а форма разрешает файлы до 25 МБ
  и до 100 МБ вместе. В `next.config.ts` уже стоит
  `experimental.serverActions.bodySizeLimit: '110mb'`; если nginx стоит впереди, там тоже
  `client_max_body_size 110m`. Иначе макет тяжелее мегабайта молча потеряется.
- Проверка заявки на сервере общая с браузером: `lib/lead.ts` (`checkLead`, `isBot`).
  Телефон 7–15 цифр, почта, длины полей, канал из списка, до 20 файлов разрешённых типов.
  Поле `website` — ловушка для ботов, такой заявке отвечаем «отправлено» и не шлём.
- Тип файла сервер проверяет по расширению. По сигнатуре проверять стоит там, где файлы
  принимает Битрикс24 или хранилище.
- Отзывы: фото до одобрения закрыты (сделано у вас в LIT-173), EXIF снимается там же.
- `deliver` в `actions.ts` пишет в лог только страницу, канал и число файлов: телефон
  и комментарий — персональные данные, им в логах не место.

## Данные из CMS

- Всё, что из Payload попадает в `<script>` (JSON-LD, полоса акции), экранируется
  `replace(/</g, '\\u003c')`, как в `JsonLd`.
- Ссылки из текстов CMS (`prod/Rich.tsx`): пропускать только `http(s):`, `mailto:`, `tel:`
  и относительные.
