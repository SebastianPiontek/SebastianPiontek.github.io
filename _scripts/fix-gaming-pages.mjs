import fs from 'node:fs';
import path from 'node:path';

const GAMING = ['handheld-pocket-pro', 'retro-emulator', 'cd-emulator-pro', 'wissensquiz-pro'];
const kompassHtml = fs.readFileSync('apps/kompass-pro.html', 'utf8');
const kompassStyle = (kompassHtml.match(/<style>[\s\S]*?<\/style>/i) || [''])[0];

// 1. Die 4 Gaming-Seiten in DE & EN auf das exakt gleiche CSS & Button-Layout wie PDF-Scanner/Kompass bringen
for (const base of ['apps', 'en/apps']) {
  const isEn = base.startsWith('en/');
  const featLabel = isEn ? 'Explore Features' : 'Funktionen entdecken';

  for (const slug of GAMING) {
    const file = path.join(base, slug + '.html');
    if (!fs.existsSync(file)) continue;
    let html = fs.readFileSync(file, 'utf8');

    // Fehlendes Kompass/PDF-CSS ergänzen, damit .btn-gold, .btn-outline, .grid-6, table & .faq-item perfekt gestylt sind
    if (!html.includes('.btn-gold')) {
      html = html.replace('</head>', kompassStyle + '\n</head>');
    }

    // Dritten Button "Funktionen entdecken" ergänzen und Klassennamen angleichen
    html = html.replace('class="btn-o"', 'class="btn btn-outline"');
    if (!html.includes('#funktionen')) {
      html = html.replace(
        /(<a[^>]*href="[^"]*#apps"[^>]*>[\s\S]*?<\/a>)\s*<\/div>/i,
        `$1<a href="#funktionen" class="btn btn-outline">${featLabel}</a></div>`
      );
    }

    // Anker id="funktionen" auf die erste <h2> setzen und alte Klassen (.grid / .card / .faq) angleichen
    html = html.replace(/<h2>(Funktionen|Key Features)/i, '<h2 id="funktionen">$1');
    html = html.replace(/<div class="grid">/g, '<div class="grid-6">');
    html = html.replace(/<div class="card">/g, '<article class="feat-card">');
    html = html.replace(/<div class="faq">/g, '<div class="faq-item">');

    // Doppeltes unfertiges zweites Guide-Banner entfernen
    html = html.replace(/<div class="guide-banner" style="margin:28px auto[\s\S]*?<\/div>/gi, '');

    fs.writeFileSync(file, html, 'utf8');
  }
}

// 2. Auf den Startseiten bei "Aura Wissensquiz Pro" den fehlenden "App-Details →" Button ergänzen
const startPages = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];
for (const sp of startPages) {
  if (!fs.existsSync(sp)) continue;
  let h = fs.readFileSync(sp, 'utf8');
  const prefix = sp.includes(path.sep) ? '' : '';
  if (!h.includes('apps/wissensquiz-pro.html')) {
    h = h.replace(
      /(wissensquiz-pro[\s\S]*?play\.google\.com\/store\/apps\/details\?id=de\.auraappworks\.wissensquizpro"[^>]*>[\s\S]*?<\/a>\s*<\/div>)/i,
      '$1<div style="text-align:center;margin-top:12px;"><a href="apps/wissensquiz-pro.html" class="btn btn-gold" style="padding:8px 18px;font-size:0.88rem;border-radius:999px;">App-Details →</a></div>'
    );
    fs.writeFileSync(sp, h, 'utf8');
  }
}
console.log('✓ Alle 4 Gaming-Unterseiten & Wissensquiz-Button vereinheitlicht');
