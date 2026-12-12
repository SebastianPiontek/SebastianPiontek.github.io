import fs from 'node:fs';
import path from 'node:path';

const LANGS = ['en', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const FILES = ['handheld-pocket-pro.html', 'retro-emulator.html', 'cd-emulator-pro.html', 'wissensquiz-pro.html'];
let touched = 0;

for (const lang of LANGS) {
  for (const file of FILES) {
    const full = path.join(lang, 'apps', file);
    if (!fs.existsSync(full)) continue;
    let h = fs.readFileSync(full, 'utf8');
    const orig = h;
    h = h.replace(/<img([^>]*?)>/gi, (m, attrs) => {
      if (!/handheld|retro|cd|quiz|Aura|hero-icon/i.test(attrs)) return m;
      const clean = attrs.replace(/\s+onerror="[^"]*"/gi, '');
      return '<img' + clean + ' onerror="this.onerror=null;this.src=\'../../Bilder-Fotos/Aura-Appworks.webp\'">';
    });
    if (lang === 'tr' && file === 'cd-emulator-pro.html') {
      h = h.replaceAll('Aura CD Emulator Pro', 'Aura CD Emülatörü Pro');
    }
    if (h !== orig) {
      fs.writeFileSync(full, h, 'utf8');
      touched++;
    }
  }
}
console.log('PUNKT 1 FERTIG: ' + touched + ' Gaming-Detailseiten aktualisiert');
