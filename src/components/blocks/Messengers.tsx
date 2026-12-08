import { Fragment } from 'react';
import { Starred } from '@/components/ui/Starred';
import Image from 'next/image';
import { site } from '@/content/site';

// WhatsApp последним: с февраля 2026 в России работает только через VPN
// (тот же порядок, что в «Как удобнее ответить» формы заявки)
const items = [
  { label: 'Telegram', href: site.messengers.telegram, icon: '/img/brand/telegram.svg' },
  { label: 'Max', href: site.messengers.max, icon: '/img/max-logo.png' },
  { label: 'WhatsApp*', href: site.messengers.whatsapp, icon: '/img/brand/whatsapp.svg' },
].filter((m) => m.href);

/**
 * «Написать в Telegram, Max или WhatsApp» под главной кнопкой. Мессенджер
 * без ссылки в site-settings не выводится, фраза собирается из оставшихся;
 * нет ни одного — строки нет. Ссылки держатся одним куском и переносятся
 * только целиком после «Написать в»: иначе на телефоне запятая висела
 * в конце строки, а «Max» уезжал один на вторую.
 */
export function Messengers() {
  if (!items.length) return null;
  const links = items.map((m) => (
    <a key={m.label} href={m.href}>
      <span>
        <Starred text={m.label} />
      </span>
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
      Написать в{' '}
      <span className="ls-nowrap">
        {links.map((l, i) => (
          <Fragment key={l.key}>
            {l}
            {i < n - 2 ? ', ' : i === n - 2 ? ' или ' : ''}
          </Fragment>
        ))}
      </span>
    </p>
  );
}
