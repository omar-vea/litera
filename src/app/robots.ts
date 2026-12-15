import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export const dynamic = 'force-static';

// Прототип на Pages закрыт от поиска мета-тегом в layout; здесь — правила для прода.
export default function robots(): MetadataRoute.Robots {
  return {
    // /ui-kit не закрываем здесь: у неё noindex в мета-теге, а запрет в robots
    // не дал бы роботу его прочитать, и адрес мог попасть в выдачу по ссылкам.
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
