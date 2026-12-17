import fs from 'node:fs';
import path from 'node:path';

const BTN_START = {
  de: 'Im Browser starten ➔', en: 'Launch in browser ➔', es: 'Iniciar en el navegador ➔',
  fr: 'Lancer dans le navigateur ➔', hi: 'ब्राउज़र में शुरू करें ➔', it: 'Avvia nel browser ➔',
  ja: 'ブラウザで起動 ➔', ko: '브라우저에서 시작 ➔', pl: 'Uruchom w przeglądarce ➔',
  pt: 'Iniciar no navegador ➔', ru: 'Запустить в браузере ➔', tr: 'Tarayıcıda başlat ➔'
};

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  const lang = f === 'index.html' ? 'de' : f.split(/[\\/]/)[0];
  let h = fs.readFileSync(f, 'utf8');

  // 1. USP + Entwicklerprofil aus der Mitte von #apps herausschneiden und direkt vor NoCloud PDF setzen
  const devIdx = h.indexOf('id="entwickler"');
  const ncIdx = h.indexOf('class="web-platform');
  if (devIdx !== -1 && ncIdx !== -1 && devIdx < ncIdx) {
    const uspStart = h.lastIndexOf('<section', h.lastIndexOf('<section', devIdx) - 1);
    const devEnd = h.indexOf('</section>', devIdx) + '</section>'.length;
    const ncStart = h.lastIndexOf('<', ncIdx);
    const block = h.slice(uspStart, devEnd);
    h = h.slice(0, uspStart) + h.slice(devEnd, ncStart) + block + '\n\n' + h.slice(ncStart);
  }

  // 2. Rechts bei NoCloud PDF & Studio das "Demnaechst verfuegbar"-Badge entfernen
  h = h.replace(/<span[^>]*class="[^"]*\bplatform-status\b[^"]*"[^>]*>[\s\S]*?<\/span>/gi, '');

  // 3. Button auf "Im Browser starten ->" umstellen
  h = h.replace(/(<span class="nc-cta">)[^<]*(<\/span>)/g, '$1' + BTN_START[lang] + '$2');

  fs.writeFileSync(f, h, 'utf8');
}
console.log('REIHENFOLGE & NOCLOUD-BUTTONS AUF ALLEN 12 STARTSEITEN KORRIGIERT');
