import fs from 'node:fs';
import path from 'node:path';

const LANGS = ['en', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
let fixed = 0;

for (const lang of LANGS) {
  const file = path.join(lang, 'index.html');
  if (!fs.existsSync(file)) continue;
  const orig = fs.readFileSync(file, 'utf8');
  const next = orig
    .replace(/src="(?!\.\.\/|\/|https?:)Bilder-Fotos\//g, 'src="../Bilder-Fotos/')
    .replace(/data-screenshots="([^"]*)"/g, (_m, val) => {
      const fixedVal = val
        .split(',')
        .map(p => p.trim().replace(/^(?!\.\.\/|\/|https?:)Bilder-Fotos\//, '../Bilder-Fotos/'))
        .join(',');
      return 'data-screenshots="' + fixedVal + '"';
    });
  if (next !== orig) {
    fs.writeFileSync(file, next, 'utf8');
    fixed++;
  }
}
console.log('BILDPFADE KORRIGIERT: ' + fixed + ' Sprach-Startseiten');
