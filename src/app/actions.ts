'use server';

/**
 * Приём заявки с формы. Проверка на сервере повторяет браузерную: форму
 * можно отправить и в обход неё.
 *
 * Куда уходит заявка — не решено (на живом сайте это Битрикс24).
 * Пока адресата нет, `deliver` пишет заявку в лог сервера; до выкатки
 * на прод его обязательно заменить.
 */
import { checkLead, leadFiles, type LeadState } from '@/lib/lead';

async function deliver(lead: Record<string, unknown>) {
  console.info('[lead]', JSON.stringify(lead));
}

export async function submitLead(_prev: LeadState, form: FormData): Promise<LeadState> {
  const error = checkLead(form);
  if (error) return error;
  try {
    await deliver({
      phone: String(form.get('phone')).trim(),
      email: form.get('email'),
      name: form.get('first-name'),
      comment: form.get('comment'),
      channel: form.get('methodofcommunication'),
      files: leadFiles(form).map((f) => ({ name: f.name, size: f.size })),
      page: form.get('page'),
    });
  } catch {
    // адресат не ответил — человек не должен терять заявку молча
    return {
      status: 'error',
      message: 'Не получилось отправить. Попробуйте ещё раз или напишите нам в\u00a0мессенджер',
    };
  }
  return { status: 'sent' };
}
