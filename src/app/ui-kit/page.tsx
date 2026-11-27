import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { PageLead } from '@/components/blocks/PageLead';
import { BackLink } from '@/components/blocks/BackLink';
import { Messengers } from '@/components/blocks/Messengers';
import { Catalog, SectionList } from '@/components/blocks/Catalog';
import { Related } from '@/components/blocks/Related';
import { Directions } from '@/components/blocks/Directions';
import { Works } from '@/components/blocks/Works';
import { Can } from '@/components/blocks/Can';
import { Value } from '@/components/blocks/Value';
import { BeforeAfter } from '@/components/blocks/BeforeAfter';
import { Specs } from '@/components/blocks/Specs';
import { HowWeWork } from '@/components/blocks/HowWeWork';
import { Faq } from '@/components/blocks/Faq';
import { About } from '@/components/blocks/About';
import { PostRows } from '@/components/blocks/BlogList';
import { LeadForm } from '@/components/blocks/LeadForm';
import { Proof } from '@/components/blocks/Proof';
import { Icon, type IconName } from '@/components/ui/Icon';
import { listovaya } from '@/content/sections/listovaya';
import { sertifikat } from '@/content/services/dizajn-sertifikata';
import { homeWorks } from '@/content/works';
import type { Tile } from '@/content/sections/types';
import { Sizes, Swatches, TypeScale } from './Tokens';
import '@/styles/shared/form.css';
import { withBase } from '@/lib/base';
import './ui-kit.css';

/**
 * UI-кит: все компоненты сайта живьём, в обычных и крайних состояниях.
 * Собран из тех же компонентов и данных, что и страницы, поэтому всегда
 * совпадает с вёрсткой. Служебная: в поиск не пускаем, в меню её нет.
 */
export const metadata: Metadata = {
  title: 'UI-кит',
  robots: { index: false, follow: false },
};

const COLORS = [
  '--ink',
  '--ink-2',
  '--muted',
  '--glyph',
  '--line-strong',
  '--line',
  '--line-check',
  '--surface-2',
  '--surface',
  '--placeholder',
  '--paper',
  '--pop-bg',
  '--on-dark-2',
  '--on-dark-3',
  '--err',
] as const;
const DIR_COLORS = ['--dir', '--dir-ink'] as const;
const TYPE = [
  '--t-display',
  '--t-h2',
  '--t-lead',
  '--t-sub',
  '--t-h3',
  '--t-base',
  '--t-ui',
  '--t-cap',
  '--t-micro',
] as const;
const SPACE = ['--pad', '--gap-item', '--gap-group', '--gap-block', '--side'] as const;
const ICONS: IconName[] = ['mark', 'back', 'prev', 'next', 'chevron', 'play', 'close', 'search', 'talk'];

/** Шапка раздела кита: что это, где лежит, какие состояния и пределы смотреть. */
function Kit({
  id,
  title,
  file,
  notes,
  children,
}: {
  id: string;
  title: string;
  file: string;
  notes?: ReactNode[];
  children?: ReactNode;
}) {
  return (
    <section className="ls-kit" id={id} aria-labelledby={`${id}-h`}>
      <header className="ls-kit-head">
        <h2 id={`${id}-h`}>{title}</h2>
        <code>{file}</code>
        {notes && (
          <ul>
            {notes.map((n, i) => (
              <li key={i}>{n}</li>
            ))}
          </ul>
        )}
      </header>
      {children && <div className="ls-kit-body">{children}</div>}
    </section>
  );
}

// ── Данные крайних случаев: настоящие плитки раздела плюс то, что редактор может ввести ──
const realTiles = listovaya.catalog[0][0].items.slice(0, 2);
const edgeTiles: Tile[] = [
  ...realTiles,
  { title: 'Без фото', note: 'Кадра нет — серая подложка того же размера', href: '#kit-catalog' },
  {
    title: 'Разработка логобука / брендбука / гайдлайна',
    note: 'Самое длинное название на проде — 43 знака, лимит плитки 34: третья строка',
    href: '#kit-catalog',
    img: realTiles[0].img,
  },
  {
    title: 'Термотрансферные этикетки',
    note: 'Пояснение длиннее разумного: плитки не обрезают текст, ряд вытягивается по самой высокой — поэтому лимит 80 знаков',
    href: '#kit-catalog',
    img: realTiles[1].img,
  },
];

const longWork = {
  ...homeWorks.works[1],
  title: 'Коробка для премиального подарка с ложементом и магнитным клапаном',
  shots: homeWorks.works[1].shots.slice(0, 1),
};

export default function UiKitPage() {
  return (
    <main className="ls-card ls-no-hero" id="main" data-dir="poligrafiya">
      <SiteHeader noHero />
      <PageLead
        back={{ href: '/', label: 'Главная' }}
        title="UI-кит"
        desc="Все компоненты сайта живьём: токены, состояния, пустые данные и самые длинные тексты. Наведение и фокус — мышью и Tab."
        solo
      />
      <i className="ls-chat-sentinel" aria-hidden="true" />

      <nav className="ls-kit-toc" aria-label="Разделы кита">
        {[
          ['kit-colors', 'Цвет'],
          ['kit-type', 'Текст'],
          ['kit-space', 'Отступы'],
          ['kit-icons', 'Иконки'],
          ['kit-buttons', 'Кнопки'],
          ['kit-links', 'Ссылки'],
          ['kit-fields', 'Поля и форма'],
          ['kit-lead', 'Первый экран'],
          ['kit-catalog', 'Каталог'],
          ['kit-rows', 'Строки'],
          ['kit-dirs', 'Направления'],
          ['kit-works', 'Работы'],
          ['kit-service', 'Блоки услуги'],
          ['kit-faq', 'Аккордеоны'],
          ['kit-proof', 'Доверие'],
        ].map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>

      <Kit
        id="kit-colors"
        title="Цвет"
        file="src/styles/tokens.css"
        notes={[
          'Интерфейс чёрно-белый; цвет несут фото и акцент направления. Значения читаются из живого CSS.',
          'Ошибка формы — единственный «сигнальный» цвет (--err).',
        ]}
      >
        <Swatches names={COLORS} />
        <p className="ls-kit-cap">
          Акцент направления: [data-dir] на &lt;main&gt; переопределяет --dir и --dir-ink
        </p>
        <div className="ls-kit-dirs">
          {(['poligrafiya', 'upakovka', 'logotip', 'brending'] as const).map((d) => (
            <div key={d} data-dir={d}>
              <p className="ls-kit-cap">{d}</p>
              <Swatches names={DIR_COLORS} />
            </div>
          ))}
        </div>
      </Kit>

      <Kit
        id="kit-type"
        title="Текст"
        file="src/styles/tokens.css · text.css"
        notes={[
          'Шкала меняется на 600 и 1024 — сузьте окно, значения пересчитаются.',
          'Заголовки — Raptor (--font-display), текст — Inter (--font-text).',
          'Неразрывные пробелы перед тире и между числом и единицей ставит typo() при выводе.',
        ]}
      >
        <TypeScale names={TYPE} />
      </Kit>

      <Kit
        id="kit-space"
        title="Отступы и сетка"
        file="src/styles/tokens.css"
        notes={[
          '--side — поле страницы: на телефоне --pad, на 600–1023 колонка 680, с 1024 колонка 1240 (--shell).',
          'Радиусов нет: углы везде прямые. Тень одна — --pop-shadow у всплывающего.',
        ]}
      >
        <Sizes names={SPACE} />
      </Kit>

      <Kit
        id="kit-icons"
        title="Иконки"
        file="public/icons.svg · components/ui/Icon.tsx"
        notes={['Цвет — currentColor, размер задаёт внешний svg.']}
      >
        <ul className="ls-kit-icons">
          {ICONS.map((n) => (
            <li key={n}>
              <Icon name={n} width={n === 'mark' ? 20 : 24} height={24} />
              <code>{n}</code>
            </li>
          ))}
        </ul>
      </Kit>

      <Kit
        id="kit-buttons"
        title="Кнопки"
        file="src/styles/button.css"
        notes={[
          'Размеры: 52 (основная), 44 (-s, тап-цель пальца), 36 (-xs, мышь в шапке). Компактные не переносятся.',
          'Наведение — только на устройствах с мышью; нажатие — scale 0.985; фокус — рамка 2\u00a0px со смещением 3.',
          'Недоступна или занята (disabled / aria-disabled): прозрачность 0.55, без реакции.',
        ]}
      >
        <table className="ls-kit-table">
          <thead>
            <tr>
              <th scope="col" />
              <th scope="col">52</th>
              <th scope="col">-s 44</th>
              <th scope="col">-xs 36</th>
              <th scope="col">disabled</th>
            </tr>
          </thead>
          <tbody>
            {(['main', 'line'] as const).map((c) => (
              <tr key={c}>
                <th scope="row">
                  <code>-{c}</code>
                </th>
                {['', ' ls-btn-s', ' ls-btn-xs'].map((s) => (
                  <td key={s}>
                    <button type="button" className={`ls-btn ls-btn-${c}${s}`}>
                      Обсудить задачу
                    </button>
                  </td>
                ))}
                <td>
                  <button type="button" className={`ls-btn ls-btn-${c}`} disabled>
                    Отправляем…
                  </button>
                </td>
              </tr>
            ))}
            <tr className="ls-kit-dark">
              <th scope="row">
                <code>-light</code>
              </th>
              {['', ' ls-btn-s', ' ls-btn-xs'].map((s) => (
                <td key={s}>
                  <button type="button" className={`ls-btn ls-btn-light${s}`}>
                    Хорошо
                  </button>
                </td>
              ))}
              <td>
                <button type="button" className="ls-btn ls-btn-light" disabled>
                  Хорошо
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </Kit>

      <Kit
        id="kit-links"
        title="Ссылки"
        file="components/blocks/BackLink.tsx · Messengers.tsx"
        notes={[
          'Крошка «назад» — один уровень вверх, не цепочка.',
          'Мессенджеры: пустая ссылка в site-settings убирает пункт, фраза собирается из оставшихся; нет ни одного — строки нет.',
        ]}
      >
        <BackLink href="/" label="Главная" />
        <p className="ls-kit-text">
          Ссылка в тексте: <a href="/trebovaniya-k-maketam">требования к макетам</a> — подчёркивание светлое,
          при наведении темнеет.
        </p>
        <Messengers />
      </Kit>

      <Kit
        id="kit-fields"
        title="Поля и форма заявки"
        file="components/blocks/LeadForm.tsx · styles/shared/form.css · lib/lead.ts"
        notes={[
          'Подписи у полей скрыты визуально (для скринридера есть), роль подписи играет подсказка.',
          'Телефон обязателен: цифры, пробелы, скобки, + и −, от 7 знаков. Проверяет браузер и сервер одним текстом.',
          'Файлы: до 25 МБ каждый, число не ограничено; тяжёлый не прикрепляется, подпись становится ошибкой.',
          'После отправки форма сменяется знаком, заголовок — «Заявка у нас».',
        ]}
      >
        <div className="ls-kit-states">
          <div className="ls-lead-form">
            <p className="ls-kit-cap">Пустое</p>
            <input type="tel" placeholder="Телефон" aria-label="Телефон, пустое" />
          </div>
          <div className="ls-lead-form">
            <p className="ls-kit-cap">Заполнено</p>
            <input type="tel" defaultValue="+7 999 123-45-67" aria-label="Телефон, заполнено" />
          </div>
          <div className="ls-lead-form">
            <p className="ls-kit-cap">Ошибка с сервера</p>
            <input type="tel" defaultValue="12" aria-invalid aria-label="Телефон, ошибка" />
            <p className="ls-file-note ls-err">
              Укажите номер телефона — по нему мы напишем в мессенджер или позвоним
            </p>
          </div>
          <div className="ls-lead-form">
            <p className="ls-kit-cap">Канал ответа (радио)</p>
            <fieldset className="ls-way">
              <legend className="ls-sr-only">Как удобнее ответить</legend>
              <div className="ls-way-row">
                {['Telegram', 'WhatsApp', 'Звонок'].map((c, i) => (
                  <label key={c}>
                    <input type="radio" name="kit-way" defaultChecked={i === 0} />
                    <span>{c}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="ls-lead-form">
            <p className="ls-kit-cap">Файлы: список и ошибка лимита</p>
            <ul className="ls-file-list">
              <li>
                <span className="ls-n">maket-vizitki-final-final-2-pechat-cmyk.pdf</span>
                <span className="ls-s">4,2 МБ</span>
                <button type="button" aria-label="Убрать maket-vizitki-final-final-2-pechat-cmyk.pdf">
                  <Icon name="close" width={11} height={11} />
                </button>
              </li>
            </ul>
            <p className="ls-file-note ls-err">
              Файл korobka-3d.psd тяжелее 25 МБ — пришлите ссылкой на облако
            </p>
          </div>
          <div className="ls-lead-form">
            <p className="ls-kit-cap">Согласие</p>
            <label className="ls-agree">
              <input type="checkbox" defaultChecked />
              <span>Даю согласие на обработку персональных данных</span>
            </label>
          </div>
          <div className="ls-lead-form">
            <p className="ls-kit-cap">Отправка</p>
            <button className="ls-btn ls-btn-main" type="button" disabled>
              Отправляем…
            </button>
          </div>
        </div>
        <p className="ls-kit-cap">
          Живая форма — та же, что на страницах (в прототипе заявка никуда не уходит):
        </p>
      </Kit>
      <LeadForm />

      <Kit
        id="kit-lead"
        title="Первый экран"
        file="components/blocks/PageLead.tsx · templates/ServiceTemplate.tsx · styles/intro.css"
        notes={[
          'H1 — до 44 знаков: дальше четвёртая строка на телефоне. Описание — мягкий лимит 110 (растёт только высота).',
          'Блок держится раскладкой страницы (липкий кадр, наезд слоя), поэтому крайние случаи — на живых страницах:',
        ]}
      >
        <ul className="ls-kit-links">
          <li>
            <a href={withBase('/razrabotka-brendbuka')}>Самый длинный H1 услуги — 43 знака</a>
          </li>
          <li>
            <a href={withBase('/blog/cvetoproba-pechati-naznachenie-osobennosti-pravilo-3-dnej')}>
              Длинный H1 статьи и описание в три строки
            </a>
          </li>
          <li>
            <a href={withBase('/listovaya-poligrafiya')}>Раздел: описание на сером поле</a>
          </li>
          <li>
            <a href={withBase('/poligrafiya')}>Направление: описание под полем</a>
          </li>
        </ul>
      </Kit>

      <Kit
        id="kit-catalog"
        title="Плитки каталога"
        file="components/blocks/Catalog.tsx · Catalog.css"
        notes={[
          'Название до 34 знаков, пояснение до 80. Текст не обрезается — ряд тянется по самой высокой плитке.',
          'Без фото — серая подложка. Группа без услуг не выводится.',
        ]}
      />
      <Catalog columns={[[{ title: 'Обычные и крайние', items: edgeTiles }]]} />

      <Kit
        id="kit-rows"
        title="Строки: разделы, соседние услуги, статьи"
        file="Catalog.tsx (SectionList) · Related.tsx · BlogList.tsx (PostRows) · styles/shared/rows.css"
        notes={['Миниатюра 1:1; нет кадра — подложка. В «Ещё в разделе» до 6 строк.']}
      >
        <PostRows
          posts={[
            {
              title: 'Статья с обложкой',
              href: '#kit-rows-post',
              cover: listovaya.related!.items[0].img?.src ?? '',
            },
            {
              title: 'Статья без обложки — серая подложка того же размера',
              href: '#kit-rows-post-empty',
              cover: '',
            },
          ]}
        />
      </Kit>
      <SectionList
        items={[
          { ...realTiles[0], count: '12 услуг' },
          {
            title: 'Раздел без фото',
            note: 'Пояснение до 80 знаков',
            href: '#kit-rows-section',
            count: '1 услуга',
          },
        ]}
      />
      <Related
        title="Ещё в разделе «Листовая полиграфия»"
        all={{ href: '#kit-rows', label: 'Весь раздел' }}
        items={[
          ...sertifikat.related!.items.slice(0, 2),
          { title: 'Соседняя услуга без фото', note: '', href: '#kit-rows-related' },
        ]}
      />

      <Kit
        id="kit-dirs"
        title="Направления"
        file="components/blocks/Directions.tsx"
        notes={['Всегда четыре; на странице направления своё убирается («Другие направления», три).']}
      />
      <Directions />

      <Kit
        id="kit-works"
        title="Работы"
        file="components/blocks/Works.tsx"
        notes={[
          'Карточка 3:2. Несколько кадров — сменяются при наведении. Работа без кадров не выводится; нет работ и роликов — блока нет.',
          'Вкладки «Фото · Видео» — только у блока с заголовком «Работы» и с роликами.',
          'Ниже: настоящие работы и одна с длинным названием и одним кадром.',
        ]}
      />
      <Works set={{ ...homeWorks, works: [homeWorks.works[0], longWork] }} />

      <Kit
        id="kit-service"
        title="Блоки услуги"
        file="components/blocks: Can · Value · BeforeAfter · Specs · HowWeWork · About"
        notes={['Данные — с настоящей услуги «Сертификаты». Необязательный блок без данных не выводится.']}
      />
      {sertifikat.can && <Can {...sertifikat.can} />}
      {sertifikat.value && <Value {...sertifikat.value} />}
      {sertifikat.beforeAfter && <BeforeAfter {...sertifikat.beforeAfter} />}
      {sertifikat.specs && <Specs {...sertifikat.specs} />}
      <HowWeWork />
      {sertifikat.about && <About {...sertifikat.about} />}

      <Kit
        id="kit-faq"
        title="Аккордеоны"
        file="components/blocks/Faq.tsx · styles/shared/faq.css"
        notes={[
          'Открыт один ответ за раз (details name). «Что выбрать» — тот же компонент, вариант choose, с карточками услуг.',
        ]}
      />
      {sertifikat.faq && <Faq title={sertifikat.faq.title} items={sertifikat.faq.items.slice(0, 3)} />}
      {listovaya.choose && (
        <Faq
          title={listovaya.choose.title}
          items={listovaya.choose.items.slice(0, 2)}
          variant="choose"
          thumbs={
            new Map(listovaya.catalog.flat(2).flatMap((g) => g.items.map((t) => [t.href, t.img] as const)))
          }
        />
      )}

      <Kit
        id="kit-proof"
        title="Доверие"
        file="components/blocks/Proof.tsx"
        notes={['Тёмная полоса перед футером на всех страницах: цифры и лента клиентов.']}
      />
      <Proof />
    </main>
  );
}
