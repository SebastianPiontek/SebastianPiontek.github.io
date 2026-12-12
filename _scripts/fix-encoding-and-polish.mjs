import fs from 'node:fs';
import path from 'node:path';

const LANGS = ['en', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const appCount = fs.readdirSync('apps').filter(f => f.endsWith('.html')).length;

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const CP1252 = new Map([
  [0x20AC, 0x80], [0x201A, 0x82], [0x0192, 0x83], [0x201E, 0x84], [0x2026, 0x85],
  [0x2020, 0x86], [0x2021, 0x87], [0x02C6, 0x88], [0x2030, 0x89], [0x0160, 0x8A],
  [0x2039, 0x8B], [0x0152, 0x8C], [0x017D, 0x8E], [0x2018, 0x91], [0x2019, 0x92],
  [0x201C, 0x93], [0x201D, 0x94], [0x2022, 0x95], [0x2013, 0x96], [0x2014, 0x97],
  [0x02DC, 0x98], [0x2122, 0x99], [0x0161, 0x9A], [0x203A, 0x9B], [0x0153, 0x9C],
  [0x017E, 0x9E], [0x0178, 0x9F]
]);

function fixMojibake(str) {
  if (!/(?:Ã.|Â.|â€|â†|âœ|âš|ðŸ)/.test(str)) return str;
  const bytes = [];
  for (const ch of str) {
    const cp = ch.codePointAt(0);
    if (cp <= 0xFF) bytes.push(cp);
    else if (CP1252.has(cp)) bytes.push(CP1252.get(cp));
    else return str;
  }
  const decoded = Buffer.from(bytes).toString('utf8');
  return decoded.includes('\uFFFD') ? str : decoded;
}

const ARROW_SVG = '<svg aria-hidden="true" class="usp-arrow" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4" viewBox="0 0 24 24"><path d="M7 17 17 7"></path><path d="M8 7h9v9"></path></svg>';

let fixedEncoding = 0;
let fixedAppCount = 0;
let fixedArrows = 0;

for (const file of walkHtml('.')) {
  const rel = file.replace(/\\/g, '/');
  const orig = fs.readFileSync(file, 'utf8');
  let next = fixMojibake(orig);
  if (next !== orig) fixedEncoding++;

  const beforeCount = next;
  next = next
    .replace(/\b17-app\b/g, `${appCount}-app`)
    .replace(/\bAll 17 Apps\b/g, `All ${appCount} Apps`);
  if (next !== beforeCount) fixedAppCount++;

  if (rel === 'index.html' || LANGS.some(l => rel === `${l}/index.html`)) {
    const beforeArrow = next;
    next = next.replace(/<article class="web-platform">([\s\S]*?)<\/article>/g, (m, inner) =>
      inner.includes('class="usp-arrow"') ? m : `<article class="web-platform">${inner}${ARROW_SVG}</article>`
    );
    if (next !== beforeArrow) fixedArrows++;
  }

  if (next !== orig) fs.writeFileSync(file, next, 'utf8');
}

console.log(`FERTIG! Sonderzeichen repariert: ${fixedEncoding} | App-Zähler auf ${appCount}: ${fixedAppCount} | NoCloud-Pfeile: ${fixedArrows}`);
