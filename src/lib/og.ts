import type { Metadata } from 'next';
import { site } from '@/content/site';

type OpenGraph = NonNullable<Metadata['openGraph']>;

/**
 * Open Graph страницы с общими полями сайта. Next не сливает `openGraph`
 * страницы с layout, а заменяет целиком — без этой обёртки у страниц
 * пропадали og:site_name, og:locale и og:type.
 */
export const og = (page: OpenGraph): OpenGraph =>
  ({ type: 'website', siteName: site.name, locale: 'ru_RU', ...page }) as OpenGraph;
