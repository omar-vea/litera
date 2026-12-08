import { og } from '@/lib/og';
import type { Metadata } from 'next';
import { naborNg as data } from '@/content/services/novogodnie-nabory';
import { ServiceTemplate } from '@/components/templates/ServiceTemplate';
import { works } from '@/components/prod/build';
import { projects } from '@/lib/prod';

export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
  alternates: { canonical: '/novogodnie-nabory' },
  openGraph: og({
    title: data.meta.ogTitle,
    description: data.meta.ogDescription,
    url: '/novogodnie-nabory',
    images: data.meta.ogImage ? [data.meta.ogImage] : undefined,
  }),
};

// Работы — из портфолио по тегу, как у страниц из CMS: новые работы появятся сами.
export default async function Page() {
  return (
    <ServiceTemplate
      data={{ ...data, works: data.works ?? works(await projects(), [], undefined, 'Корпоративный набор') }}
    />
  );
}
