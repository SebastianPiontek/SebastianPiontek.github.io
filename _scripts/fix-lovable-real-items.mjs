import fs from 'node:fs';
import path from 'node:path';

const LANGS = ['en', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
let footerFixed = 0;

for (const lang of LANGS) {
  for (const sub of ['apps', 'ratgeber']) {
    const dir = path.join(lang, sub);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.html'))) {
      const full = path.join(dir, file);
      const orig = fs.readFileSync(full, 'utf8');
      const next = orig
        .replace(/href="\.\.\/(en|es|fr|hi|it|ja|ko|pl|pt|ru|tr)\//g, 'href="../../$1/')
        .replace(/href="\.\.\/index\.html"/g, (m, offset, str) => {
          const around = str.slice(Math.max(0, offset - 120), offset + 80);
          return /footer-links|>DE</i.test(around) ? 'href="../../index.html"' : m;
        });
      if (next !== orig) {
        fs.writeFileSync(full, next, 'utf8');
        footerFixed++;
      }
    }
  }
}

if (!fs.existsSync('favicon.ico') && fs.existsSync('Bilder-Fotos/Aura-Appworks.webp')) {
  fs.copyFileSync('Bilder-Fotos/Aura-Appworks.webp', 'favicon.ico');
}

const SEP = '\n[[AURA_SEP]]\n';
const enFiles = fs.readdirSync('ratgeber').filter(f => f.endsWith('.html') && f !== 'index.html');
let enUpdated = 0;

async function trBatch(items) {
  if (!items.length) return [];
  const host = ['translate', 'googleapis', 'com'].join('.');
  const url = 'https://' + host + '/translate_a/single?client=gtx&sl=de&tl=en&dt=t&q=' + encodeURIComponent(items.join(SEP));
  const res = await fetch(url);
  if (!res.ok) return items;
  const data = await res.json();
  const out = (data[0] || []).map(x => x[0]).join('').split(/\s*\[\[AURA_SEP\]\]\s*/);
  return out.length === items.length ? out : items;
}

for (const file of enFiles) {
  const enPath = path.join('en', 'ratgeber', file);
  const deHtml = fs.readFileSync(path.join('ratgeber', file), 'utf8');
  const enLen = fs.existsSync(enPath) ? fs.readFileSync(enPath, 'utf8').length : 0;
  if (enLen >= deHtml.length * 0.7) continue;

  const parts = deHtml.split(/(<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<[^>]+>)/g);
  const idxs = [];
  const texts = [];
  for (let i = 0; i < parts.length; i += 2) {
    const t = parts[i].trim();
    if (t && !/^[\d\s.,:%€→›•·\-–+/()]+$/.test(t) && !/^(AURA APPWORKS|DE|EN|ES|FR|HI|IT|JA|KO|PL|PT|RU|TR|ads\.txt|app-ads\.txt|aura-appworks@web\.de)$/.test(t)) {
      idxs.push(i);
      texts.push(t);
    }
  }
  for (let s = 0; s < texts.length; s += 35) {
    const chunk = await trBatch(texts.slice(s, s + 35));
    chunk.forEach((val, k) => { parts[idxs[s + k]] = val; });
  }
  let h = parts.join('').replace(/<html[^>]*lang="[^"]*"/i, '<html lang="en"');
  h = h.replace(/(href|src)="\.\.\/(Bilder-Fotos|impressum\.html|datenschutz\.html|nutzungsbedingungen\.html|ads\.txt|app-ads\.txt)/g, '$1="../../$2');
  h = h.replace(/href="\.\.\/(en|es|fr|hi|it|ja|ko|pl|pt|ru|tr)\//g, 'href="../../$1/');
  fs.writeFileSync(enPath, h, 'utf8');
  enUpdated++;
}

console.log('FERTIG! Footer-Links repariert: ' + footerFixed + ' | EN-Ratgeber erweitert: ' + enUpdated + ' | favicon.ico aktiv');
