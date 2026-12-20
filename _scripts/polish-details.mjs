import fs from 'node:fs';
import path from 'node:path';

// 1. Fehlenden Button "Funktionen entdecken" auf den 4 Gaming-Unterseiten (DE & EN) ergänzen
for (const base of ['apps', 'en/apps']) {
  const label = base.startsWith('en/') ? 'Explore Features' : 'Funktionen entdecken';
  for (const slug of ['handheld-pocket-pro', 'retro-emulator', 'cd-emulator-pro', 'wissensquiz-pro']) {
    const f = path.join(base, slug + '.html');
    if (!fs.existsSync(f)) continue;
    let h = fs.readFileSync(f, 'utf8');
    if (!h.includes('#funktionen')) {
      h = h.replace(
        /(<a[^>]*#apps"[^>]*>[\s\S]*?<\/a>)\s*<\/div>/i,
        `$1<a href="#funktionen" class="btn btn-outline">${label}</a></div>`
      );
      fs.writeFileSync(f, h, 'utf8');
    }
  }
}

// 2. Auf allen 12 Startseiten bei "Aura Wissensquiz Pro" den fehlenden "App-Details →" Button nachrüsten
const pages = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];
for (const p of pages) {
  if (!fs.existsSync(p)) continue;
  let h = fs.readFileSync(p, 'utf8');
  if (!h.includes('wissensquiz-pro.html')) {
    h = h.replace(
      /(Aura Wissensquiz Pro[\s\S]*?Play Store[\s\S]*?<\/a>\s*<\/div>)/i,
      '$1<div style="text-align:center;margin-top:12px;"><a href="apps/wissensquiz-pro.html" class="btn btn-gold" style="padding:8px 18px;font-size:0.88rem;border-radius:999px;">App-Details →</a></div>'
    );
    fs.writeFileSync(p, h, 'utf8');
  }
}

// 3. In presse.html & en/presse.html "Klicken zum Kopieren" in die Farbkarten schreiben
for (const pf of ['presse.html', 'en/presse.html']) {
  if (!fs.existsSync(pf)) continue;
  let ph = fs.readFileSync(pf, 'utf8');
  ph = ph.replace(/#050505<\/span>/g, '#050505 · Kopieren</span>');
  ph = ph.replace(/#D4AF37<\/span>/g, '#D4AF37 · Kopieren</span>');
  ph = ph.replace(/#F7E7B4<\/span>/g, '#F7E7B4 · Kopieren</span>');
  ph = ph.replace(/#0E0D0A<\/span>/g, '#0E0D0A · Kopieren</span>');
  fs.writeFileSync(pf, ph, 'utf8');
}
console.log('✓ Gaming-Buttons, Wissensquiz-Link & Presse-Karten perfektioniert');
