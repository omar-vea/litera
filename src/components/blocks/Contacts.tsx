import Image from 'next/image';
import { Starred } from '@/components/ui/Starred';
import {
  contactChannels,
  contactHours,
  contactMessengers,
  delivery,
  office,
  payment,
  requisites,
  store,
  type Pair,
} from '@/content/contacts';
import { RequisitesCopy } from './ContactsRequisitesCopy';
import './Contacts.css';

/**
 * Каналы связи — одна строка ячеек одного устройства: подпись, значение
 * крупно, пояснение. Мессенджеры — четвёртой ячейкой, а не отдельной строкой.
 */
export function ContactChannels() {
  return (
    <section className="ls-contacts" aria-labelledby="contacts-reach">
      <h2 id="contacts-reach" className="ls-sr-only">
        Связаться
      </h2>
      <ul className="ls-contacts-cells">
        {contactChannels.map((c) => (
          <li key={c.href}>
            <span className="ls-contacts-term">
              <Starred text={c.term} />
            </span>
            <a className="ls-contacts-value" href={c.href}>
              {c.label}
            </a>
            {c.note && <span className="ls-contacts-note">{c.note}</span>}
          </li>
        ))}
        <li>
          <span className="ls-contacts-term">Мессенджеры</span>
          <span className="ls-contacts-im">
            {contactMessengers.map((m) => (
              <a key={m.href} href={m.href}>
                <Starred text={m.label} />
              </a>
            ))}
          </span>
        </li>
      </ul>
      <p className="ls-contacts-hours">{contactHours}</p>
    </section>
  );
}

function Pairs({ pairs, className }: { pairs: Pair[]; className?: string }) {
  return (
    <dl className={className}>
      {pairs.map((p) => (
        <div key={p.term}>
          <dt>{p.term}</dt>
          <dd>{p.text}</dd>
        </div>
      ))}
    </dl>
  );
}

type Place = {
  title: string;
  metro: string;
  address: string;
  detail: string;
  hours: string;
  action: { label: string; href: string; external: boolean };
  pairs: Pair[];
};

/** Карточка места: офис и склад устроены одинаково, чтобы их было легко сравнить. */
function PlaceCard({ id, place }: { id: string; place: Place }) {
  const { action } = place;
  return (
    <article className="ls-place" id={id}>
      <p className="ls-place-kicker">
        {place.title} · {place.metro}
      </p>
      <h3>{place.address}</h3>
      <p className="ls-place-detail">{place.detail}</p>
      <p className="ls-place-hours">{place.hours}</p>
      <a
        className="ls-btn ls-btn-line ls-btn-s"
        href={action.href}
        {...(action.external ? { target: '_blank', rel: 'noopener' } : {})}
      >
        {action.label}
      </a>
      <Pairs pairs={place.pairs} className="ls-place-pairs" />
    </article>
  );
}

/**
 * Практические разделы: где забрать (две одинаковые карточки), как найти
 * офис (снимок входа и схема двора), доставка и оплата строкой из трёх
 * ячеек, реквизиты — одной строкой с кнопкой, полный список по раскрытию.
 */
export function ContactPlaces() {
  return (
    <>
      <section className="ls-contacts-sec" aria-labelledby="contacts-pickup">
        <h2 id="contacts-pickup">Где забрать заказ</h2>
        <div className="ls-places">
          <PlaceCard id="office" place={{ ...office, pairs: office.steps.map((s) => s.pair) }} />
          <PlaceCard id="store" place={store} />
        </div>
        <div className="ls-place-pics">
          {office.steps.map(({ pair, photo }) => (
            <figure key={pair.term}>
              <Image
                src={photo.src}
                width={photo.w}
                height={photo.h}
                alt={photo.alt}
                sizes="(min-width: 1024px) 600px, 100vw"
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="ls-contacts-sec" aria-labelledby="contacts-pay">
        <h2 id="contacts-pay">
          {delivery.title} и&nbsp;{payment.title.toLowerCase()}
        </h2>
        <Pairs
          className="ls-contacts-facts"
          pairs={[{ term: delivery.title, text: delivery.text }, ...payment.pairs]}
        />
      </section>

      <section className="ls-contacts-sec ls-contacts-req" aria-labelledby="contacts-req">
        <div className="ls-req-head">
          <div>
            <h2 id="contacts-req">Реквизиты</h2>
            <p className="ls-req-name">
              {requisites.company} · ИНН {requisites.rows[1][1].split(' / ')[0]}
            </p>
          </div>
          <RequisitesCopy />
        </div>
        <details className="ls-req-all">
          <summary>Все реквизиты</summary>
          <dl>
            {requisites.rows.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </details>
      </section>
    </>
  );
}
