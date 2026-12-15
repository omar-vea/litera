import { og } from '@/lib/og';
import type { Metadata } from 'next';
import { nastolka as data } from '@/content/services/pechat-nastolnyh-igr';
import { ServiceTemplate } from '@/components/templates/ServiceTemplate';
import { works } from '@/components/prod/build';
import { projects } from '@/lib/prod';

export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
  alternates: { canonical: '/pechat-nastolnyh-igr' },
  openGraph: og({
    title: data.meta.ogTitle,
    description: data.meta.ogDescription,
    url: '/pechat-nastolnyh-igr',
    images: data.meta.ogImage ? [data.meta.ogImage] : undefined,
  }),
};

// Работы — из портфолио по тегу, как у страниц из CMS: новые работы появятся сами.
export default async function Page() {
  return (
    <ServiceTemplate
      data={{ ...data, works: data.works ?? works(await projects(), ['Настольные игры', 'Колоды карт']) }}
    />
  );
}
