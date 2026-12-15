// Обход всех адресов из sitemap собранного сайта (npm run build && npm run serve).
// Проверяет то, что ломается незаметно: ошибки JS, битые картинки и запросы,
// горизонтальную прокрутку, h1/title/description/canonical, alt, повторы id,
// target=_blank без noopener, мелкие зоны нажатия на телефоне.
//
//   node scripts/qa/smoke.mjs [--widths=390,1440] [--limit=50] [--browser=chromium|webkit|firefox]
//   итог: qa-report/smoke-<browser>.json и сводка в консоли; код выхода 1, если есть ошибки.
import { chromium, webkit, firefox } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';

const arg = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1] ?? d;
const ORIGIN = arg('origin', 'http://localhost:3100');
const BASE = '/litera';
const widths = arg('widths', '390,1440').split(',').map(Number);
const limit = +arg('limit', 0);
const only = arg('only', '');
const engine = arg('browser', 'chromium');
const PAR = +arg('par', 6);

const browser = await { chromium, webkit, firefox }[engine].launch(
  engine === 'chromium' ? { channel: 'chrome' } : {},
);
const xml = await (await fetch(`${ORIGIN}${BASE}/sitemap.xml`)).text();
let paths = [...xml.matchAll(/<loc>https:\/\/litera\.studio([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
paths.push('/ui-kit', '/net-takoj-stranicy');
const exact = arg('paths', '');
if (exact) paths = exact.split(',');
else if (only) paths = paths.filter((p) => only.split(',').some((o) => p.includes(o)));
if (limit) paths = paths.slice(0, limit);

const issues = [];
const add = (path, w, kind, detail) => issues.push({ path, w, kind, detail });

async function check(path, w) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: w < 600 ? 844 : 900 },
    ...(w < 1024 && engine !== 'firefox' ? { isMobile: true, hasTouch: true } : {}),
  });
  const page = await ctx.newPage();
  // 404 на данные соседних страниц (?_rsc): страниц прода в статике нет, Next
  // переходит на них обычной загрузкой. Это артефакт Pages, на сервере его нет.
  const rsc = (u) => /\.txt\?_rsc=/.test(u);
  page.on('console', (m) => {
    const at = m.location()?.url ?? '';
    // страницы прода Pages отдаёт как 404.html со статусом 404 — это сам документ
    if (m.type() !== 'error' || rsc(at) || at.replace(/\/$/, '').endsWith(path.replace(/\/$/, ''))) return;
    add(path, w, 'console', m.text().slice(0, 300));
  });
  page.on('pageerror', (e) => add(path, w, 'js', String(e).slice(0, 300)));
  page.on('response', (r) => {
    const u = r.url();
    if (r.status() >= 400 && !u.endsWith(path) && !u.includes('mc.yandex'))
      add(path, w, rsc(u) ? 'rsc-prefetch' : 'http', `${r.status()} ${u}`);
  });
  try {
    await page.goto(`${ORIGIN}${BASE}${path === '/' ? '/' : path}`, { waitUntil: 'load', timeout: 45000 });
    // страницы прода рисуются из 404.html скриптом: ждём заголовок
    await page.waitForSelector('h1', { timeout: 15000 }).catch(() => {});
    await page.evaluate(async () => {
      // докрутить вниз, чтобы ленивые картинки и наблюдатели отработали
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      scrollTo(0, 0);
    });
    await page.waitForTimeout(400);
    const r = await page.evaluate((w) => {
      const out = [];
      const de = document.documentElement;
      if (de.scrollWidth > de.clientWidth + 1) {
        const wide = [...document.querySelectorAll('body *')]
          .filter((e) => e.getBoundingClientRect().right > de.clientWidth + 1 && e.offsetParent)
          .slice(-3)
          .map((e) => e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : ''));
        out.push(['overflow-x', `${de.scrollWidth} > ${de.clientWidth}: ${wide.join(', ')}`]);
      }
      const h1 = document.querySelectorAll('h1').length;
      if (h1 !== 1) out.push(['h1', `h1: ${h1}`]);
      if (!document.title || document.title.length < 10) out.push(['title', document.title]);
      if (document.title.length > 70) out.push(['title-long', `${document.title.length}: ${document.title}`]);
      const d = document.querySelector('meta[name=description]')?.content ?? '';
      if (!d) out.push(['description', 'нет']);
      else if (d.length > 170) out.push(['description-long', `${d.length}`]);
      if (!document.querySelector('link[rel=canonical]')) out.push(['canonical', 'нет']);
      for (const img of document.images) {
        if (!img.hasAttribute('alt')) out.push(['alt', img.currentSrc || img.src]);
        if (img.complete && img.naturalWidth === 0 && img.loading !== 'lazy') out.push(['img-broken', img.currentSrc || img.src]);
      }
      const ids = {};
      document.querySelectorAll('[id]').forEach((e) => (ids[e.id] = (ids[e.id] || 0) + 1));
      Object.entries(ids).filter(([, n]) => n > 1).forEach(([id, n]) => out.push(['dup-id', `${id}×${n}`]));
      document.querySelectorAll('a[target=_blank]').forEach((a) => {
        if (!/noopener|noreferrer/.test(a.rel)) out.push(['blank-rel', a.href]);
      });
      document.querySelectorAll('a[href=""], a:not([href])').forEach((a) => out.push(['a-nohref', a.outerHTML.slice(0, 120)]));
      document.querySelectorAll('button, a[href], input, select, textarea, [tabindex]').forEach((e) => {
        if ((e.tabIndex < 0 && !e.matches('[tabindex]')) || e.closest('[aria-hidden=true]')) return;
        const name = e.getAttribute('aria-label') || e.textContent?.trim() || e.getAttribute('title') || e.getAttribute('placeholder') || e.querySelector('img[alt]:not([alt=""])') || e.labels?.length || e.getAttribute('aria-labelledby');
        if (!name && e.type !== 'hidden' && e.offsetParent) out.push(['no-name', e.outerHTML.slice(0, 140)]);
      });
      if (w < 1024) {
        const small = [];
        document.querySelectorAll('a[href], button, input:not([type=hidden]), select, summary').forEach((e) => {
          const b = e.getBoundingClientRect();
          if (!e.offsetParent || b.width === 0 || getComputedStyle(e).opacity === '0' || e.closest('.ls-sr-only')) return;
          // ссылки внутри текста абзаца — исключение WCAG 2.5.8
          if (e.tagName === 'A' && getComputedStyle(e).display === 'inline' && e.parentElement?.closest('p, li, dd, td, label')) return;
          if (e.tagName === 'INPUT' && /checkbox|radio/.test(e.type) && e.closest('label')) return;
          if (b.width < 24 || b.height < 24) small.push(`${e.tagName.toLowerCase()}「${(e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 30)}」${Math.round(b.width)}×${Math.round(b.height)}`);
        });
        if (small.length) out.push(['tap-small', small.slice(0, 8).join(' | ')]);
      }
      // текст, вылезший из своего бокса и обрезанный
      document.querySelectorAll('h1,h2,h3,h4,p,a,button,span,li,dt,dd,b').forEach((e) => {
        const cs = getComputedStyle(e);
        if (!e.closest('.ls-sr-only') && cs.overflow === 'hidden' && cs.textOverflow !== 'ellipsis' && !cs.webkitLineClamp?.match(/\d/) && e.scrollWidth > e.clientWidth + 2 && e.clientWidth > 0 && e.offsetParent)
          out.push(['clipped', `${e.tagName.toLowerCase()}.${typeof e.className === 'string' ? e.className.split(' ')[0] : ''}「${e.textContent.trim().slice(0, 40)}」`]);
      });
      return out;
    }, w);
    r.forEach(([k, d]) => add(path, w, k, d));
  } catch (e) {
    add(path, w, 'load', String(e).slice(0, 200));
  }
  await ctx.close();
}

const jobs = paths.flatMap((p) => widths.map((w) => [p, w]));
let done = 0;
async function worker() {
  while (jobs.length) {
    const [p, w] = jobs.shift();
    await check(p, w);
    if (++done % 100 === 0) console.error(`${done} готово, находок ${issues.length}`);
  }
}
await Promise.all(Array.from({ length: PAR }, worker));
await browser.close();

await mkdir('qa-report', { recursive: true });
await writeFile(`qa-report/smoke-${engine}${arg('tag', '')}.json`, JSON.stringify(issues, null, 1));
const by = {};
issues.forEach((i) => (by[i.kind] = (by[i.kind] || 0) + 1));
console.log(`${engine}: ${paths.length} адресов × ${widths.join('/')} — находки по видам:`, by);
const errors = issues.filter((i) => ['js', 'console', 'http', 'overflow-x', 'img-broken', 'load', 'h1'].includes(i.kind));
process.exit(errors.length ? 1 : 0);
