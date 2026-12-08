'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';
import { withBase } from '@/lib/base';
import { CONSENT_EVENT, readConsent, saveConsent } from '@/lib/consent';
import './CookieNotice.css';

const SHOW_DELAY = 6000; // если человек просто читает первый экран
const HIDE_DURATION = 350;

type Phase = 'hidden' | 'mounted' | 'shown';

/**
 * Согласие на cookies и Метрику, пока человек не ответил. Появляется
 * с первым действием (прокрутка, касание, клавиша) или через 6 секунд:
 * первый экран человек видит целиком, без плашки поверх. «Принять» включает счётчик, «Отказаться» — нет; обе кнопки
 * одного веса, отказ не прячем.
 */
export function CookieNotice() {
  const [phase, setPhase] = useState<Phase>('hidden');
  const fromBanner = useRef(false);

  useEffect(() => {
    if (readConsent()) return;
    setPhase('mounted');
    const show = () => setPhase('shown');
    const timer = setTimeout(show, SHOW_DELAY);
    const acts = ['scroll', 'pointerdown', 'keydown'] as const;
    const once = { once: true, passive: true };
    acts.forEach((e) => window.addEventListener(e, show, once));
    // ответили не в плашке, а на странице положения о куки (ConsentSwitch) — прячемся
    const answered = () => {
      if (!fromBanner.current) setPhase('hidden');
    };
    window.addEventListener(CONSENT_EVENT, answered);
    return () => {
      clearTimeout(timer);
      acts.forEach((e) => window.removeEventListener(e, show));
      window.removeEventListener(CONSENT_EVENT, answered);
    };
  }, []);

  const answer = (v: 'yes' | 'no') => {
    setPhase('mounted');
    fromBanner.current = true; // своё событие не прячет плашку рывком: пусть доиграет анимация
    saveConsent(v);
    setTimeout(() => setPhase('hidden'), HIDE_DURATION);
  };

  if (phase === 'hidden') return null;

  return (
    <div
      className={`ls-cookie${phase === 'shown' ? ' ls-is-shown' : ''}`}
      role="region"
      aria-label="Согласие на файлы куки"
    >
      <p>
        Сайт использует файлы куки (cookie) и&nbsp;Яндекс Метрику, чтобы понимать, что на&nbsp;нём помогает,
        а&nbsp;что мешает. Метрика включится, только если вы согласны. Подробнее в{' '}
        {site.legal[2].href ? (
          <a href={withBase(site.legal[2].href)} target="_blank" rel="noopener">
            положении о&nbsp;файлах куки
          </a>
        ) : (
          'положении о\u00a0файлах куки'
        )}
        .
      </p>
      <div className="ls-cookie-act">
        <button className="ls-btn ls-btn-light ls-btn-s" type="button" onClick={() => answer('yes')}>
          Принять
        </button>
        <button className="ls-btn ls-btn-s ls-cookie-no" type="button" onClick={() => answer('no')}>
          Отказаться
        </button>
      </div>
    </div>
  );
}
