/**
 * Заглушка для статического прототипа (GitHub Pages): сервера в статическом
 * экспорте нет, поэтому заявка проверяется и никуда не уходит. На реальном
 * сайте форма должна вызывать серверный `submitLead` из `actions.ts`
 * (см. README, «План переноса»).
 */
import { checkLead, isBot, type LeadState } from '@/lib/lead';

export async function submitLead(_prev: LeadState, form: FormData): Promise<LeadState> {
  if (isBot(form)) return { status: 'sent' };
  return checkLead(form) ?? { status: 'sent' };
}
