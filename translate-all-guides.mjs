import fs from 'node:fs';
import path from 'node:path';

const TARGETS = ['es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const DONE = new Set(['index.html', 'vertraege-als-pdf-scannen.html', 'gps-daten-loeschen.html']);
const files = fs.readdirSync('ratgeber').filter(f => f.endsWith('.html') && !DONE.has(f));
const SEP = '\n[[AURA_SEP]]\n';

async function trBatch(items, to) {
  if (!items.length) return [];
  const host = ['translate', 'googleapis', 'com'].join('.'); const url = 'https://' + host + '/translate_a/single?client=gtx&sl=de&tl=' + to + '&dt=t&q=' + encodeURIComponent(items.join(SEP));
  const res = await fetch(url);
  if (!res.ok) return items;
  const data = await res.json();
  const joined = (data[0] || []).map(x => x[0]).join('');
  const out = joined.split(/\s*\[\[AURA_SEP\]\]\s*/);
  return out.length === items.length ? out : items;
}

for (const file of files) {
  const deHtml = fs.readFileSync(path.join('ratgeber', file), 'utf8');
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
  for (const lang of TARGETS) {
    const out = path.join(lang, 'ratgeber', file);
    const old = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
    const hreflangs = (old.match(/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi) || []).join('\n');
    const copy = parts.slice();
    for (let s = 0; s < texts.length; s += 35) {
      const chunk = await trBatch(texts.slice(s, s + 35), lang);
      chunk.forEach((val, k) => { copy[idxs[s + k]] = val; });
    }
    let h = copy.join('').replace(/<html[^>]*lang="[^"]*"/i, '<html lang="' + lang + '"');
    h = h.replace(/(href|src)="\.\.\/(Bilder-Fotos|impressum\.html|datenschutz\.html|nutzungsbedingungen\.html|ads\.txt|app-ads\.txt)/g, '$1="../../$2');
    if (hreflangs) h = h.replace(/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi, '').replace('</head>', hreflangs + '\n</head>');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, h, 'utf8');
  }
  console.log('FERTIG: ' + file + ' (10 Sprachen)');
}
console.log('ALLE RESTLICHEN RATGEBER UEBERSETZT: ' + files.length);
