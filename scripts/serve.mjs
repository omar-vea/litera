// Раздаёт собранный сайт из out/ так, как его отдаёт GitHub Pages:
// под /litera, с 404.html на неизвестный адрес (по нему ProdPage рисует
// страницы из снимка прода) и без кэша, чтобы после сборки не видеть старое.
//
//   npm run build && npm run serve      → http://localhost:3100/litera/
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

// OUT_DIR — отдать другую копию сборки (например, снимок для ревью, пока out/ пересобирается)
const OUT = process.env.OUT_DIR || new URL('../out', import.meta.url).pathname;
const BASE = '/litera';
const PORT = +(process.env.PORT || 3100);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon',
};

const file = async (p) => ((await stat(p).catch(() => null))?.isFile() ? p : null);

createServer(async (req, res) => {
  // битый адрес («%E0%A4%A») не должен ронять сервер: отвечаем 400
  let path;
  try {
    path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  if (!path.startsWith(BASE)) {
    res.writeHead(302, { location: BASE + '/' }).end();
    return;
  }
  const rel = normalize(path.slice(BASE.length)).replace(/^(\.\.[/\\])+/, '');
  const hit =
    (await file(join(OUT, rel))) ||
    (await file(join(OUT, rel, 'index.html'))) ||
    (await file(join(OUT, rel + '.html')));
  const send = hit || join(OUT, '404.html');
  res.writeHead(hit ? 200 : 404, {
    'content-type': TYPES[extname(send)] || 'application/octet-stream',
    'cache-control': 'no-store',
  });
  res.end(await readFile(send));
}).listen(PORT, () => console.log(`http://localhost:${PORT}${BASE}/`));
