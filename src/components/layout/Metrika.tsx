'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { site } from '@/content/site';
import { YM_ID, goal } from '@/lib/goal';
import { CONSENT_EVENT, readConsent } from '@/lib/consent';

const messengers = Object.values(site.messengers).filter(Boolean);
const socials = site.socials.map((s) => s.href).filter(Boolean);

/**
 * Счётчик Метрики и цели по кликам. Клики ловим одним слушателем на документе:
 * телефон, почта, мессенджеры и соцсети стоят в шапке, меню, форме, виджете,
 * футере и контактах — размечать каждую ссылку не нужно. Заявку отмечает LeadForm.
 * Счётчик грузится только после «Принять» в плашке cookies (lib/consent.ts).
 */
export function Metrika() {
  const pathname = usePathname();
  const first = useRef(true);
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(readConsent() === 'yes');
    const onAnswer = (e: Event) => setOn((e as CustomEvent).detail === 'yes');
    window.addEventListener(CONSENT_EVENT, onAnswer);
    return () => window.removeEventListener(CONSENT_EVENT, onAnswer);
  }, []);

  useEffect(() => {
    if (!YM_ID) return;
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.('a')?.getAttribute('href') ?? '';
      if (href.startsWith('tel:')) goal('phone');
      else if (href.startsWith('mailto:')) goal('email');
      else if (messengers.some((m) => href.startsWith(m))) goal('messenger');
      else if (socials.some((m) => href.startsWith(m))) goal('social');
      else if (/\.pdf($|\?)/i.test(href)) goal('pdf');
    };
    // в фазе захвата: на компьютере телефон и почта копируются, и клик дальше не идёт
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // переход внутри сайта без перезагрузки — отдельный просмотр
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (YM_ID) window.ym?.(YM_ID, 'hit', window.location.href);
  }, [pathname]);

  if (!YM_ID || !on) return null;
  return (
    <Script id="metrika" strategy="afterInteractive">
      {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${YM_ID},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});`}
    </Script>
  );
}
