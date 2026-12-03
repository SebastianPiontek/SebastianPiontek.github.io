import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf8');

const games = [
  ['handheld-pocket-pro', 'Aura Handheld &amp; Pocket Pro', 'handheld pocket retro emulator'],
  ['retro-emulator', 'Aura Retro Emulator', 'retro emulator konsole'],
  ['cd-emulator-pro', 'Aura CD Emulator Pro', 'cd iso retro konsole emulator'],
  ['dos-adventure-box', 'Aura DOS &amp; Adventure Box Pro', 'dos adventure box pc retro'],
  ['wissensquiz-pro', 'Aura Wissensquiz Pro', 'wissensquiz quiz spiel allgemeinwissen']
];

const cardsHtml = games.map(([id, title, search], idx) => `
<div ${idx === 0 ? 'id="gaming-cards-inserted" ' : ''}class="app-card" data-cat="gaming" data-search="${search}">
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

const gamingRegex = /(<section[^>]*data-category="gaming"[^>]*>[\s\S]*?)(<\/div>\s*<\/section>)/;

if (!html.includes('id="gaming-cards-inserted"') && gamingRegex.test(html)) {
  html = html.replace(gamingRegex, `$1\n${cardsHtml}\n$2`);
  fs.writeFileSync('index.html', html, 'utf8');
  console.log('JETZT DRIN! Alle 5 Gaming-Karten wurden in index.html geschrieben!');
} else {
  console.log('Fehler: Konnte Sektion nicht zuordnen.');
}
