/**
 * Цели Метрики. Номер счётчика — из NEXT_PUBLIC_YM_ID; без него (прототип
 * на Pages) счётчика нет и цели молчат, чтобы не мешать статистике прода.
 * В Метрике цели заводятся как «JavaScript-событие» с этими идентификаторами.
 */
declare global {
  interface Window {
    ym?: (id: number, method: string, ...args: unknown[]) => void;
  }
}

export const YM_ID = Number(process.env.NEXT_PUBLIC_YM_ID) || 0;

export type Goal = 'lead' | 'phone' | 'email' | 'messenger' | 'social' | 'review' | 'pdf';

export function goal(name: Goal) {
  if (YM_ID) window.ym?.(YM_ID, 'reachGoal', name);
}
