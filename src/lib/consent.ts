/**
 * Согласие на аналитику (Метрика ставит cookies и записывает визиты).
 * Пока человек не нажал «Принять», счётчик не загружается: так требует
 * 152-ФЗ, а плашка даёт и отказаться. Ответ хранится в localStorage.
 * Ключ новый, не прежний `litera-cookie-ok`: тот ставился по тексту
 * про «обезличенные данные» без выбора, его считать согласием нельзя.
 */
export const CONSENT_KEY = 'litera-consent';
export const CONSENT_EVENT = 'litera-consent';
export type Consent = 'yes' | 'no' | null;

export function readConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'yes' || v === 'no' ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(v: 'yes' | 'no') {
  try {
    localStorage.setItem(CONSENT_KEY, v);
  } catch {
    /* приватный режим: ответ живёт до перезагрузки */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: v }));
}
