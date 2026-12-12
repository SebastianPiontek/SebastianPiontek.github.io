import fs from 'node:fs';
import path from 'node:path';

const LANGS = ['en', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const SLUGS = ['handheld-pocket-pro', 'retro-emulator', 'cd-emulator-pro', 'wissensquiz-pro'];
const SEP = '\n[[AURA_SEP]]\n';

const deHtml = fs.readFileSync('index.html', 'utf8');
const deBullets = [];
for (const slug of SLUGS) {
  const rx = new RegExp(slug + '[\\s\\S]{0,1800}?<ul[^>]*>([\\s\\S]*?)<\\/ul>', 'i');
  const m = deHtml.match(rx);
  if (!m) continue;
  for (const li of m[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)) {
    const txt = li[1].replace(/<[^>]+>/g, '').trim();
    if (txt && !deBullets.includes(txt)) deBullets.push(txt);
  }
}

async function trBatch(items, to) {
  if (!items.length) return [];
  const host = ['translate', 'googleapis', 'com'].join('.');
  const url = 'https://' + host + '/translate_a/single?client=gtx&sl=de&tl=' + to + '&dt=t&q=' + encodeURIComponent(items.join(SEP));
  const res = await fetch(url);
  if (!res.ok) return items;
  const data = await res.json();
  const out = (data[0] || []).map(x => x[0]).join('').split(/\s*\[\[AURA_SEP\]\]\s*/);
  return out.length === items.length ? out : items;
}

let touched = 0;
for (const lang of LANGS) {
  const file = path.join(lang, 'index.html');
  if (!fs.existsSync(file) || !deBullets.length) continue;
  const translated = await trBatch(deBullets, lang);
  let h = fs.readFileSync(file, 'utf8');
  const orig = h;
  deBullets.forEach((deTxt, i) => {
    h = h.split(deTxt).join(translated[i]);
  });
  if (h !== orig) {
    fs.writeFileSync(file, h, 'utf8');
    touched++;
  }
}
console.log('PUNKT 2 FERTIG: ' + deBullets.length + ' Bulletpoints in ' + touched + ' Startseiten uebersetzt');
