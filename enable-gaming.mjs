import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf8');

html = html.replace(
  /<!-- GAMING & RETRO FILTER \(für später aktivieren\):\s*(<button class="cat-btn" data-filter="gaming"[\s\S]*?<\/button>)\s*-->/,
  '$1'
);

html = html.replace(
  /<!-- GAMING & RETRO KATEGORIE \(für später aktivieren\):\s*(<section class="app-category" data-category="gaming"[\s\S]*?<\/section>)\s*-->/,
  '$1'
);

const games = [
  ['handheld-pocket-pro', 'Aura Handheld &amp; Pocket Pro', 'handheld pocket retro emulator'],
  ['retro-emulator', 'Aura Retro Emulator', 'retro emulator konsole'],
  ['cd-emulator-pro', 'Aura CD Emulator Pro', 'cd iso retro konsole emulator'],
  ['dos-adventure-box', 'Aura DOS &amp; Adventure Box Pro', 'dos adventure box pc retro'],
  ['wissensquiz-pro', 'Aura Wissensquiz Pro', 'wissensquiz quiz spiel allgemeinwissen']
];

const cardsHtml = games.map(([id, title, search]) => `
<div class="app-card" data-cat="gaming" data-search="${search}">
  <div class="app-header">
    <img alt="${title}" height="65" loading="lazy" onerror="this.onerror=null;this.src='Bilder-Fotos/Aura-Appworks.webp'" src="Bilder-Fotos/${id}.webp" width="65"/>
    <div>
      <h3>${title}</h3>
      <div class="app-meta-badges">
        <span class="badge-cat-pill" data-i18n="cat_gaming">Gaming &amp; Retro</span>
        <span class="badge-status status-welle2" data-i18n="btn_soon">Demnächst</span>
      </div>
    </div>
  </div>
  <div class="card-actions-row">
    <button class="btn-shots" onclick="openShots('${id}',this.closest('.app-card').querySelector('h3').textContent)" type="button">📸 <span data-i18n="shots_btn">Screenshots ansehen</span></button>
    <span class="btn-store btn-store-soon" data-i18n="btn_soon">Demnächst</span>
  </div>
</div>`).join('\n');

if (!html.includes('data-cat="gaming"')) {
  html = html.replace('<!-- GEPLANTE APP 1:', `${cardsHtml}\n<!-- GEPLANTE APP 1:`);
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('5. Kategorie Gaming & Retro mit allen 5 Titeln aktiviert!');
