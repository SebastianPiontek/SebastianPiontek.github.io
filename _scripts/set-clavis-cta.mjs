import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  const label = f === 'index.html' ? '🚧 Geplant für Frühjahr 2027' : '🚧 Coming Spring 2027';

  // Ersetzt NUR den ersten <a class="nc-cta" ...>...</a> direkt nach CLAVIS PDF
  h = h.replace(
    /(suite_pdf_title[\s\S]{0,1200}?)<a class="nc-cta"[^>]*>[\s\S]*?<\/a>/i,
    `$1<span class="nc-cta" style="opacity:0.9;cursor:default">${label}</span>`
  );
  fs.writeFileSync(f, h, 'utf8');
}
console.log('✓ CLAVIS PDF Button auf allen 12 Startseiten erfolgreich geändert!');
