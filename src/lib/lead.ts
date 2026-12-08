/**
 * Проверка заявки: общая для серверного `submitLead` (actions.ts) и заглушки
 * прототипа (actions.static.ts). Тексты ошибок — те, что видит человек.
 */

export type LeadState =
  | { status: 'idle' }
  | { status: 'sent' }
  | { status: 'error'; field?: 'phone' | 'agreement' | 'files'; message: string };

export const PHONE = /^[\d\s()+\-]{7,}$/;
export const FILE_LIMIT = 25 * 1024 * 1024; // отраслевая норма для макетов

export const leadFiles = (form: FormData) =>
  form.getAll('fileattached[]').filter((f): f is File => f instanceof File && f.size > 0);

/** Ошибка или null, если заявку можно принимать. */
export function checkLead(form: FormData): Extract<LeadState, { status: 'error' }> | null {
  if (!PHONE.test(String(form.get('phone') ?? '').trim())) {
    return {
      status: 'error',
      field: 'phone',
      message: 'Укажите номер телефона — по\u00a0нему мы напишем в\u00a0мессенджер или позвоним',
    };
  }
  if (!form.get('agreement')) {
    return {
      status: 'error',
      field: 'agreement',
      message: 'Без согласия на\u00a0обработку данных заявку принять не\u00a0можем',
    };
  }
  if (leadFiles(form).some((f) => f.size > FILE_LIMIT)) {
    return {
      status: 'error',
      field: 'files',
      message: 'Файлы тяжелее 25 МБ пришлите ссылкой на\u00a0облако',
    };
  }
  return null;
}
