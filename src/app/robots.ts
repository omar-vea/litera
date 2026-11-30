import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export const dynamic = 'force-static';

// Прототип на Pages закрыт от поиска мета-тегом в layout; здесь — правила для прода.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/ui-kit'] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
