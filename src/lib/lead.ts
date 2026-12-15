/**
 * Проверка заявки: общая для серверного `submitLead` (actions.ts) и заглушки
 * прототипа (actions.static.ts). Тексты ошибок — те, что видит человек.
 */

export type LeadState =
  | { status: 'idle' }
  | { status: 'sent' }
  | { status: 'error'; field?: 'phone' | 'agreement' | 'files'; message: string };

export const PHONE = /^[\d\s()+\-]{7,}$/;
/** Телефон: разрешённые знаки и от 7 до 15 цифр — «+++++++» не пройдёт. */
export const phoneOk = (v: string) => PHONE.test(v) && /^(?:\D*\d){7,15}\D*$/.test(v);
export const FILE_LIMIT = 25 * 1024 * 1024; // отраслевая норма для макетов
export const FILES_TOTAL = 100 * 1024 * 1024; // больше — ссылкой на облако
export const FILES_MAX = 20;
// те же расширения, что в accept поля файлов (LeadForm)
export const FILE_TYPES = /\.(pdf|ai|cdr|eps|psd|tiff?|jpe?g|png|heic|heif|webp|zip|rar)$/i;
const CHANNELS = ['max', 'telegram', 'whatsapp', 'звонок', 'почта'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (form: FormData, k: string) => String(form.get(k) ?? '').trim();

/**
 * Ловушка для ботов: поле `website` спрятано от людей (LeadForm), боты его
 * заполняют. Такой заявке отвечаем «отправлено», но никуда её не шлём.
 */
export const isBot = (form: FormData) => text(form, 'website') !== '';

export const leadFiles = (form: FormData) =>
  form.getAll('fileattached[]').filter((f): f is File => f instanceof File && f.size > 0);

/** Ошибка или null, если заявку можно принимать. */
export function checkLead(form: FormData): Extract<LeadState, { status: 'error' }> | null {
  if (!phoneOk(text(form, 'phone'))) {
    return {
      status: 'error',
      field: 'phone',
      message: String(form.get('phone') ?? '').trim()
        ? 'Проверьте номер: нужны цифры, можно с\u00a0пробелами, скобками и\u00a0+'
        : 'Укажите телефон: по\u00a0нему напишем или позвоним',
    };
  }
  if (!form.get('agreement')) {
    return {
      status: 'error',
      field: 'agreement',
      message: 'Отметьте согласие на\u00a0обработку данных: без\u00a0него не\u00a0сможем принять заявку',
    };
  }
  const files = leadFiles(form);
  if (files.some((f) => f.size > FILE_LIMIT) || files.reduce((s, f) => s + f.size, 0) > FILES_TOTAL) {
    return {
      status: 'error',
      field: 'files',
      message: 'Файлы тяжелее 25\u00a0МБ или больше 100\u00a0МБ вместе пришлите ссылкой на\u00a0облако',
    };
  }
  if (files.length > FILES_MAX || files.some((f) => !FILE_TYPES.test(f.name))) {
    return {
      status: 'error',
      field: 'files',
      message: 'Подойдут до\u00a020 файлов: PDF, AI, CDR, EPS, PSD, TIFF, JPG, PNG, HEIC, WebP или архив',
    };
  }
  // Ниже — то, что браузер не даст сделать человеку: сюда попадает только
  // отправка в обход формы, поэтому текст общий.
  const email = text(form, 'email');
  const bad =
    (email && (!EMAIL.test(email) || email.length > 254)) ||
    text(form, 'first-name').length > 100 ||
    text(form, 'comment').length > 2000 ||
    text(form, 'page').length > 300 ||
    !CHANNELS.includes(text(form, 'methodofcommunication'));
  if (bad) return { status: 'error', message: 'Проверьте поля формы и\u00a0отправьте ещё раз' };
  return null;
}
