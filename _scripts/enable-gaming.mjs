import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf8');

const games = [
  ['handheld-pocket-pro', 'Aura Handheld &amp; Pocket Pro', 'handheld pocket retro emulator', ['Klassische Handheld-Engines lokal im Browser &amp; als App', 'Virtuelles Touch-Gamepad, Save-States &amp; Turbo-Modus', '100 % Offline-Spielstand-Tresor ohne Cloud-Zwang']],
  ['retro-emulator', 'Aura Retro Emulator', 'retro emulator konsole', ['Heimkonsolen- &amp; Arcade-Klassiker flüssig emulieren', 'Unterstützt eigene Backup-ROMs &amp; Bluetooth-Controller', 'Schnellspeicher-Slots, CRT-Filter &amp; Offline-Modus']],
  ['cd-emulator-pro', 'Aura CD Emulator Pro', 'cd iso retro konsole emulator', ['32-Bit- &amp; CD-ROM-Klassiker direkt aus eigenen ISO/BIN-Backups', 'Präzise Memory-Card-Verwaltung &amp; Widescreen-Optionen', 'Volle Leistung lokal auf dem Gerät ohne Server']],
  ['dos-adventure-box', 'Aura DOS &amp; Adventure Box Pro', 'dos adventure box pc retro', ['Klassische PC-DOS-Spiele &amp; Point-and-Click-Adventures', 'Individuelle Touch-Maus, virtuelle Tastatur &amp; SoundBlaster-Audio', 'Eigene Spiele-Archive bequem per Dateiauswahl starten']],
  ['wissensquiz-pro', 'Aura Wissensquiz Pro', 'wissensquiz quiz spiel allgemeinwissen', ['Tausende Fragen aus Wissenschaft, Geschichte, Kultur &amp; Technik', 'Verschiedene Spielmodi, Highscores &amp; Serien-Challenge', 'Komplett offline spielbar – ideal für unterwegs']]
];

const cardsHtml = games.map(([id, title, search, bullets], idx) => `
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
  <details class="app-details">
    <summary data-i18n="details_toggle">Funktionen &amp; Details anzeigen</summary>
    <ul>${bullets.map(b => `<li>${b}</li>`).join('')}</ul>
  </details>
  <div class="card-actions-row">
    <button class="btn-shots" onclick="openShots('${id}',this.closest('.app-card').querySelector('h3').textContent)" type="button">📸 <span data-i18n="shots_btn">Screenshots ansehen</span></button>
    <span class="btn-store btn-store-soon" data-i18n="btn_soon">Demnächst</span>
  </div>
</div>`).join('\n');

html = html.replace(/<div id="gaming-cards-inserted"[\s\S]*?(?=<\/div>\s*<\/section>)/, cardsHtml + '\n');
fs.writeFileSync('index.html', html, 'utf8');
console.log('Alle 5 Gaming-Karten mit einheitlicher Kartenhöhe und Details-Menü aktualisiert!');
