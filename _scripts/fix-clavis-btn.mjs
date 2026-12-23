import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  const isDe = f === 'index.html';
  const txt = isDe ? '🚧 Bald verfügbar (Frühjahr 2027)' : '🚧 Coming Spring 2027';

  // Entfernt data-i18n beim Button in der CLAVIS-PDF-Karte und setzt den neuen Text
  h = h.replace(
    /(CLAVIS PDF[\s\S]{0,1800}?)(<span[^>]*?)\s*data-i18n="[^"]*"([^>]*>)[\s\S]*?(<\/span>)/i,
    `$1$2$3${txt}$4`
  );
  // Falls der Text ohne data-i18n-Match noch da ist, direkt ersetzen
  h = h.replace(
    /(CLAVIS PDF[\s\S]{0,1800}?)(?:Web-Tools entdecken\s*(?:→|&rarr;|&#8594;)|Explore Web Tools\s*(?:→|&rarr;|&#8594;))/i,
    `$1${txt}`
  );

  fs.writeFileSync(f, h, 'utf8');
}
console.log('✓ CLAVIS PDF Button-Text sauber auf "Bald verfügbar (Frühjahr 2027)" geändert!');
