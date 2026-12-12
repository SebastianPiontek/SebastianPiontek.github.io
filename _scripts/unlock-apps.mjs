import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf8');

// 1. "Demnächst"-Badges oben auf beiden Karten entfernen
html = html.replace(/\s*<span class="badge-status status-welle2" data-i18n="btn_soon">Demnächst<\/span>/g, '');

// 2. Aura Audio- & Frequenzgenerator Pro auf Play Store umstellen
html = html.replace(
  /(openShots\('precision-audio'[\s\S]*?)<span class="btn-store btn-store-soon" data-i18n="btn_soon">Demnächst<\/span>/,
  '$1<a class="btn-store" data-i18n="btn_store" href="https://google.com" rel="noopener noreferrer" target="_blank">Play Store</a>'
);

// 3. Aura JSON- & Base64-Studio auf Play Store umstellen
html = html.replace(
  /(openShots\('json-base64'[\s\S]*?)<span class="btn-store btn-store-soon" data-i18n="btn_soon">Demnächst<\/span>/,
  '$1<a class="btn-store" data-i18n="btn_store" href="https://google.com" rel="noopener noreferrer" target="_blank">Play Store</a>'
);

fs.writeFileSync('index.html', html, 'utf8');
console.log('Beide Apps erfolgreich auf Play Store freigeschaltet!');
