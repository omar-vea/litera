// Неразрывный пробел после коротких предлогов и союзов в текстах исходников,
// чтобы «в», «и», «со» не висели в конце строки. Правит только строки и
// JSX-текст: в строках пишет  , в JSX — &nbsp;, как принято в проекте.
// Атрибуты JSX, импорты, ключи объектов и регулярки не трогает.
//
//   node scripts/qa/nbsp.mjs [--check]   --check: только посчитать, код выхода 1, если есть что править
import ts from 'typescript';
import { readFileSync, writeFileSync } from 'node:fs';
import { globSync } from 'node:fs';

const SHORT = 'в|во|к|ко|с|со|у|о|об|от|до|на|по|за|из|и|а|но|не|ни|для|без|при|про|над|под';
// перед предлогом — начало, пробел или открывающий знак; после — буква, цифра или «
// просмотр назад, а не захват: иначе в «а в ноябре» пробел съедается первым совпадением
const RE = new RegExp(`(?<=^|[\\s(«„"]|&nbsp;|\\\\u00a0)(${SHORT}) (?=[\\p{L}\\d«(])`, 'giu');
// в JSX предлог может стоять в конце строки исходника: перенос там — тоже пробел
const RE_JSX = new RegExp(`(?<=^|[\\s(«„"]|&nbsp;)(${SHORT})[ \\t]*\\n[ \\t]*(?=[\\p{L}\\d«(])`, 'giu');
const check = process.argv.includes('--check');

const files = globSync('src/**/*.{ts,tsx}').filter((f) => !f.endsWith('src/lib/typo.ts') && !f.includes('/prod/'));
let total = 0;
for (const file of files) {
  const src = readFileSync(file, 'utf8');
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const edits = [];
  // метаданные и JSON-LD: поисковикам неразрывные пробелы не нужны
  const meta = (node) => {
    for (let n = node.parent; n; n = n.parent) {
      if (ts.isVariableDeclaration(n) && /^(metadata|description)$/.test(n.name.getText(sf))) return true;
      if (ts.isFunctionDeclaration(n) && n.name?.getText(sf) === 'generateMetadata') return true;
      if (ts.isJsxAttribute(n) && n.name.getText(sf) === 'data') return true;
      if (ts.isPropertyAssignment(n) && /^(metadata|seo|openGraph)$/.test(n.name.getText(sf))) return true;
    }
    return false;
  };
  const visit = (node) => {
    const p = node.parent;
    const isStr = ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node);
    const skip =
      p && (ts.isJsxAttribute(p) || ts.isImportDeclaration(p) || ts.isExportDeclaration(p) || ts.isPropertyAssignment(p) && p.name === node || ts.isLiteralTypeNode(p) || ts.isExternalModuleReference(p));
    if ((isStr && !skip && !meta(node)) || ts.isJsxText(node)) {
      const start = node.getStart(sf);
      const raw = src.slice(start, node.end);
      const nb = ts.isJsxText(node) ? '&nbsp;' : '\\u00a0';
      let next = raw.replace(RE, (_, w) => `${w}${nb}`);
      if (ts.isJsxText(node)) next = next.replace(RE_JSX, (_, w) => `${w}${nb}`);
      if (next !== raw) edits.push([start, node.end, next]);
      return;
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  if (!edits.length) continue;
  total += edits.length;
  if (check) {
    console.log(file, edits.length);
    continue;
  }
  let out = src;
  for (const [s, e, t] of edits.sort((a, b) => b[0] - a[0])) out = out.slice(0, s) + t + out.slice(e);
  writeFileSync(file, out);
}
console.log(check ? `надо поправить строк: ${total}` : `поправлено строк: ${total}`);
process.exit(check && total ? 1 : 0);
