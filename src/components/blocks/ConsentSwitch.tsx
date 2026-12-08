'use client';

import { useEffect, useState } from 'react';
import { CONSENT_EVENT, readConsent, saveConsent, type Consent } from '@/lib/consent';

/**
 * Изменить решение о Метрике со страницы положения о файлах куки.
 * Отказ после согласия: стираем куки Метрики и перезагружаем страницу,
 * иначе уже загруженный счётчик продолжит работать до перехода.
 */
export function ConsentSwitch() {
  const [state, setState] = useState<Consent | undefined>(undefined);

  useEffect(() => {
    setState(readConsent());
    const on = () => setState(readConsent());
    window.addEventListener(CONSENT_EVENT, on);
    return () => window.removeEventListener(CONSENT_EVENT, on);
  }, []);

  const refuse = () => {
    const wasOn = readConsent() === 'yes';
    saveConsent('no');
    if (!wasOn) return;
    const host = location.hostname.split('.').slice(-2).join('.');
    for (const c of document.cookie.split(';')) {
      const name = c.split('=')[0].trim();
      if (!name.startsWith('_ym')) continue;
      for (const domain of ['', `; domain=.${host}`])
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
    location.reload();
  };

  if (state === undefined) return null;
  return (
    <div className="ls-consent-switch" role="group" aria-label="Статистика сайта">
      <p aria-live="polite">
        Сейчас:{' '}
        <b>
          {state === 'yes'
            ? 'Метрика включена'
            : state === 'no'
              ? 'Метрика выключена'
              : 'вы ещё не\u00a0выбрали'}
        </b>
      </p>
      <div>
        <button
          className="ls-btn ls-btn-main"
          type="button"
          disabled={state === 'yes'}
          onClick={() => saveConsent('yes')}
        >
          Включить
        </button>
        <button className="ls-btn ls-btn-line" type="button" disabled={state === 'no'} onClick={refuse}>
          Выключить
        </button>
      </div>
    </div>
  );
}
