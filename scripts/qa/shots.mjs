// Снимки страниц во всю длину на реальных профилях устройств — для глазами.
//   node scripts/qa/shots.mjs [--paths=/,/contacts] [--devices=iphone-se,ipad-mini,...]
//   итог: qa-report/shots/<устройство>/<страница>.png
import { chromium, webkit, firefox, devices } from 'playwright';
import { mkdir } from 'node:fs/promises';

const arg = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1] ?? d;
const ORIGIN = arg('origin', 'http://localhost:3100');
const PROFILES = {
  'iphone-se': ['webkit', devices['iPhone SE']], // 320 CSS px у первого SE нет; SE 2/3 — 375
  'iphone-15': ['webkit', devices['iPhone 15 Pro']],
  'iphone-15-max': ['webkit', devices['iPhone 15 Pro Max']],
  'galaxy-s9': ['chromium', devices['Galaxy S9+']],
  'pixel-7': ['chromium', devices['Pixel 7']],
  'narrow-320': ['chromium', { viewport: { width: 320, height: 640 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }],
  'ipad-mini': ['webkit', devices['iPad Mini']],
  'ipad-mini-land': ['webkit', devices['iPad Mini landscape']],
  'ipad-pro-11': ['webkit', devices['iPad Pro 11']],
  'laptop-1280': ['chromium', { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 }],
  'mac-1440': ['webkit', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }],
  'win-1366-ff': ['firefox', { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 }],
  'fhd-1920': ['chromium', { viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 }],
  'qhd-2560': ['chromium', { viewport: { width: 2560, height: 1440 }, deviceScaleFactor: 1 }],
};
const paths = arg('paths', '/').split(',');
const names = arg('devices', Object.keys(PROFILES).join(',')).split(',');
const full = arg('full', '1') === '1';

const engines = { chromium, webkit, firefox };
const launched = {};
for (const n of names) {
  const [eng, prof] = PROFILES[n];
  launched[eng] ??= await engines[eng].launch(eng === 'chromium' ? { channel: 'chrome' } : {});
  const ctx = await launched[eng].newContext({ ...prof, ...(arg('dark', '') ? { colorScheme: 'dark' } : {}) });
  await mkdir(`qa-report/shots/${n}`, { recursive: true });
  for (const p of paths) {
    const page = await ctx.newPage();
    await page.goto(`${ORIGIN}/litera${p}`, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
    await page.waitForSelector('h1', { timeout: 15000 }).catch(() => {});
    // прокрутка — чтобы сработали ленивые картинки и появления
    await page.evaluate(async () => {
      document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager'));
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(500);
    const file = `qa-report/shots/${n}/${(p.replace(/\//g, '_') || '_').replace(/^_$/, 'home')}.png`;
    await page.screenshot({ path: file, fullPage: full, animations: 'disabled' }).catch((e) => console.error(n, p, String(e).slice(0, 100)));
    await page.close();
  }
  await ctx.close();
  console.log('готово', n);
}
for (const b of Object.values(launched)) await b.close();
