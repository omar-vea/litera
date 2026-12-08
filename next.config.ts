import type { NextConfig } from 'next';

const basePath = '/litera';

const nextConfig: NextConfig = {
  // Индикатор режима разработки перекрывал угол страницы на снимках сверки.
  devIndicators: false,
  // не раскрываем стек в заголовке ответа; остальные заголовки — docs/SECURITY.md
  poweredByHeader: false,
  // Server Action по умолчанию берёт тело до 1 МБ, а форма шлёт до 100 МБ файлов.
  // В статике прототипа не действует, на проде без этого макет теряется молча.
  experimental: { serverActions: { bodySizeLimit: '110mb' } },
  // Статический прототип для согласования с заказчиком на GitHub Pages.
  output: 'export',
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    formats: ['image/avif', 'image/webp'],
    // Статический экспорт не умеет в серверную оптимизацию картинок,
    // а unoptimized не подставляет basePath сам — грузим свой loader.
    loader: 'custom',
    loaderFile: './src/lib/image-loader.ts',
    // Обложки блога и миниатюры портфолио пока лежат на живом сайте.
    // Когда статьи и работы переедут в CMS, файлы станут своими и строка уйдёт.
    remotePatterns: [
      { protocol: 'https', hostname: 'litera.studio', pathname: '/wp-content/uploads/**' },
      // Страницы из снимка прода (ProdPage): файлы Payload.
      { protocol: 'https', hostname: 'litera.studio', pathname: '/api/media/**' },
    ],
  },
};

export default nextConfig;
