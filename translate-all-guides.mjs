import fs from 'node:fs';
import path from 'node:path';

const TARGETS = ['es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const DONE = new Set(['index.html', 'vertraege-als-pdf-scannen.html', 'gps-daten-loeschen.html']);
const files = fs.readdirSync('ratgeber').filter(f => f.endsWith('.html') && !DONE.has(f));

async function tr(text, to) {
  const clean = text.trim();
  if (!clean || /^[\d\s.,:%€→›•·\-–+/()]+$/.test(clean)) return text;
  const url = 'https://googleapis.com' + to + '&dt=t&q=' + encodeURIComponent(clean);
  const res = await fetch(url);
  if (!res.ok) return text;
  const data = await res.json();
  return (data[0] || []).map(x => x[0]).join('');
}

for (const file of files) {
  const deHtml = fs.readFileSync(path.join('ratgeber', file), 'utf8');
  for (const lang of TARGETS) {
    const out = path.join(lang, 'ratgeber', file);
    const old = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
    const hreflangs = (old.match(/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi) || []).join('\n');
    let h = deHtml.replace(/<html[^>]*lang="[^"]*"/i, '<html lang="' + lang + '"');
    h = h.replace(/(href|src)="\.\.\/(Bilder-Fotos|impressum\.html|datenschutz\.html|nutzungsbedingungen\.html|ads\.txt|app-ads\.txt)/g, '$1="../../$2');
    if (hreflangs) h = h.replace(/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi, '').replace('</head>', hreflangs + '\n</head>');
    const parts = h.split(/(<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<[^>]+>)/g);
    for (let i = 0; i < parts.length; i += 2) {
      if (parts[i].trim()) parts[i] = await tr(parts[i], lang);
    }
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, parts.join(''), 'utf8');
  }
  console.log('FERTIG: ' + file + ' (10 Sprachen)');
}
console.log('ALLE RESTLICHEN RATGEBER UEBERSETZT: ' + files.length);
