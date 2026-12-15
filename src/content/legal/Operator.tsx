import { site } from '@/content/site';
import { requisites } from '@/content/contacts';

/** Кто оператор и как с ним связаться: одинаково во всех документах. */
export function Operator() {
  const row = (name: string) => requisites.rows.find(([k]) => k.startsWith(name))?.[1];
  return (
    <ul>
      <li>
        {requisites.company}, ИНН&nbsp;/&nbsp;КПП {row('ИНН')}, ОГРН {row('ОГРН')}
      </li>
      <li>Адрес: {row('Юридический')}</li>
      <li>
        Почта: <a href={`mailto:${site.email}`}>{site.email}</a>
      </li>
      <li>
        Телефон: <a href={site.phone.href}>{site.phone.display}</a>
      </li>
    </ul>
  );
}
