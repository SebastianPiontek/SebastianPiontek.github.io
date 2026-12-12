import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf8');

// 1. Header-Kapsel verbreitern & Umbrueche in RU, ES, FR verhindern
const headerFixCss = `
<style id="header-space-fix">
  header, .navbar, .nav-container { max-width: 1240px !important; }
  .nav-text-group { display: flex !important; align-items: center !important; gap: 11px !important; flex-wrap: nowrap !important; }
  .nav-text-group a { white-space: nowrap !important; font-size: 0.79rem !important; letter-spacing: 0 !important; }
  @media (max-width: 1024px) { .nav-text-group { display: none !important; } }
</style>
</head>`;

if (!html.includes('id="header-space-fix"')) {
  html = html.replace('</head>', headerFixCss);
}

// 2. Jede "17" innerhalb von Text-Strings in index.html auf "22" aendern
html = html.replace(/("[^"\n]*?)\b17\b([^"\n]*?")/g, '$122$2');
fs.writeFileSync('index.html', html, 'utf8');

// 3. Auch in langs.json jede "17" auf "22" aendern
const langsRaw = fs.readFileSync('langs.json', 'utf8').replace(/\b17\b/g, '22');
fs.writeFileSync('langs.json', langsRaw, 'utf8');
const langs = JSON.parse(langsRaw);
const enGames = [
  ['Aura Handheld & Pocket Pro', 'retro-handheld-spielstaende-sichern', 'Managing Retro Handheld Backups & Save States Safely on Android', 'How to organize your own ROM backups via Android SAF, protect .sav battery saves from loss, and use save states reliably.'],
  ['Aura Retro Emulator', 'retro-konsolen-controller-crt-guide', 'Retro Consoles on Android: Setting Up Controllers, CRT Shaders & Saves', 'Practical tips for zero-lag Bluetooth controllers, crisp CRT scanlines, and clean home-computer controls on smartphones.'],
  ['Aura CD Emulator Pro', 'chd-cd-images-multi-disc-guide', 'Archiving CD Classics Efficiently: .chd Format, .m3u Playlists & BIOS Check', 'Save up to 50% storage space with .chd block streaming, swap multi-disc games seamlessly, and verify BIOS checksums locally.'],
  ['Aura DOS & Adventure Box Pro', 'dos-klassiker-adventures-android-guide', 'Playing Classic PC DOS Games & Point-and-Click Adventures on Android', 'Configure laptop trackpad mouse controls, tune CPU cycles (3,000–60,000), and enjoy FM/MIDI audio completely offline.'],
  ['Aura Wissensquiz Pro', 'allgemeinwissen-gedaechtnis-quiz-tipps', 'Training General Knowledge & Memory Through Play: How Facts Stick Long-Term', 'Why concise explanations, visual cues, and active recall strengthen long-term memory without energy locks.']
];

const targetCodes = ['en', ...Object.keys(langs)];

for (const code of targetCodes) {
  const readText = code === 'en' ? 'Read guide →' : langs[code].readGuide;

  // A) Uebersichtsseite <lang>/ratgeber/index.html bereinigen
  const idxFile = `${code}/ratgeber/index.html`;
  if (fs.existsSync(idxFile)) {
    let gHtml = fs.readFileSync(idxFile, 'utf8').replace(/\b17\b/g, '22');
    // Alle bisherigen 5 Gaming-Karten (egal ob deutsch oder englisch) sauber entfernen
    gHtml = gHtml.replace(/<article class="card"><div><div class="cat">Aura (?:Handheld|Retro|CD|DOS|Wissensquiz)[\s\S]*?<\/article>\s*/g, '');

    const fixedCards = enGames.map(([app, slug, title, desc]) =>
      `<article class="card"><div><div class="cat">${app}</div><h2>${title}</h2><p>${desc}</p></div><a href="${slug}.html" style="font-weight:600">${readText}</a></article>`
    ).join('\n');

    gHtml = gHtml.replace('</div></main>', `${fixedCards}</div></main>`);
    fs.writeFileSync(idxFile, gHtml, 'utf8');
  }

  // B) Auch in den 5 einzelnen Gaming-Ratgeber-Seiten "17" -> "22" ersetzen
  for (const [, slug] of enGames) {
    const subFile = `${code}/ratgeber/${slug}.html`;
    if (fs.existsSync(subFile)) {
      const subHtml = fs.readFileSync(subFile, 'utf8').replace(/\b17\b/g, '22');
      fs.writeFileSync(subFile, subHtml, 'utf8');
    }
  }
}

console.log('ALLE 3 FEHLER BEHOBEN: Header-Platz, Zahl 22 und alle Sprach-Pfeile korrigiert!');
