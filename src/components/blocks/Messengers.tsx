import { Fragment } from 'react';
import Image from 'next/image';
import { site } from '@/content/site';

const items = [
  { label: 'WhatsApp', href: site.messengers.whatsapp, icon: '/img/brand/whatsapp.svg' },
  { label: 'Telegram', href: site.messengers.telegram, icon: '/img/brand/telegram.svg' },
  { label: 'Max', href: site.messengers.max, icon: '/img/max-logo.png' },
].filter((m) => m.href);

/**
 * «Написать в WhatsApp, Telegram или Max» под главной кнопкой. Мессенджер
 * без ссылки в site-settings не выводится, фраза собирается из оставшихся;
 * нет ни одного — строки нет. Два последних пункта держатся одним куском:
 * иначе на 390 «Max» с иконкой падал один на вторую строку.
 */
export function Messengers() {
  if (!items.length) return null;
  const links = items.map((m, i) => (
    <a key={m.label} href={m.href}>
      <span>{i === 0 ? `Написать в ${m.label}` : m.label}</span>
      <Image
        className={m.label === 'Max' ? 'ls-max' : undefined}
        src={m.icon}
        width={16}
        height={16}
        alt=""
      />
    </a>
  ));
  const n = links.length;
  return (
    <p className="ls-cta-alt">
      {links.slice(0, -2).map((l) => (
        <Fragment key={l.key}>{l}, </Fragment>
      ))}
      {n === 1 ? (
        links[0]
      ) : (
        <span className="ls-nowrap">
          {links[n - 2]} или {links[n - 1]}
        </span>
      )}
    </p>
  );
}
