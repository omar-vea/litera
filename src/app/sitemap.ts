import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { catalog, projects, texts } from '@/lib/prod';

export const dynamic = 'force-static';

// Адреса из снимка прода плюс свои страницы. С CMS — те же коллекции из Payload.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cat, works, t] = await Promise.all([catalog(), projects(), texts()]);
  const paths = [
    '',
    '/projects',
    '/blog',
    '/cases',
    '/contacts',
    '/reviews',
    '/trebovaniya-k-maketam',
    // ручные страницы, которых нет в снимке прода: без них поиск узнал бы о них только по ссылкам
    '/dizajn-menyu',
    '/novogodnie-nabory',
    '/pechat-nastolnyh-igr',
    '/projects/sertifikat-bourbaki',
    // юридические документы (src/content/legal)
    ...site.legal.map((l) => l.href).filter(Boolean),
    ...cat.cats.map((c) => `/${c.slug}`),
    ...cat.services.map((s) => `/${s.slug}`),
    ...works.filter((p) => p.slides.length).map((p) => `/projects/${p.id}`),
    ...t.blog.map((x) => `/blog/${x.slug}`),
    ...t.cases.map((x) => `/case/${x.slug}`),
    ...t.pages.map((x) => `/${x.slug}`),
  ];
  return [...new Set(paths)].map((p) => ({ url: site.url + p }));
}
