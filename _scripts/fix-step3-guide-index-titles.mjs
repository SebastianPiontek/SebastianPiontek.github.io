import fs from 'node:fs';
import path from 'node:path';

const TARGETS = ['es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
let touched = 0;
let cardsFixed = 0;

for (const lang of TARGETS) {
  const idxPath = path.join(lang, 'ratgeber', 'index.html');
  if (!fs.existsSync(idxPath)) continue;
  let h = fs.readFileSync(idxPath, 'utf8');
  const orig = h;

  h = h.replace(/(<a[^>]*href="([^"#?]+\.html)"[^>]*>[\s\S]*?<h[23][^>]*>)([\s\S]*?)(<\/h[23]>)/gi, (m, pre, slug, _oldTitle, post) => {
    if (slug === 'index.html' || slug.includes('/')) return m;
    const artPath = path.join(lang, 'ratgeber', slug);
    if (!fs.existsSync(artPath)) return m;
    const art = fs.readFileSync(artPath, 'utf8');
    const h1 = art.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    if (!h1) return m;
    const cleanH1 = h1[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!cleanH1) return m;
    cardsFixed++;
    return pre + cleanH1 + post;
  });

  if (h !== orig) {
    fs.writeFileSync(idxPath, h, 'utf8');
    touched++;
  }
}
console.log('PUNKT 3 FERTIG: ' + cardsFixed + ' Karten-Titel in ' + touched + ' Ratgeber-Uebersichten aktualisiert');
