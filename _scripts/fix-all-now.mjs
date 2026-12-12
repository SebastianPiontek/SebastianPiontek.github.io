import fs from 'node:fs';
import path from 'node:path';

const LANGS = ['en', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const SOON_LABEL = {
  de: 'Demnächst verfügbar',
  en: 'Coming soon',
  es: 'Muy pronto',
  fr: 'À venir',
  hi: 'जल्द उपलब्ध',
  it: 'Prossimamente',
  ja: '近日公開',
  ko: '출시 예정',
  pl: 'Wkrótce dostępne',
  pt: 'Disponível em breve',
  ru: 'Скоро будет доступно',
  tr: 'Yakında kullanıma sunulacak'
};

const HOVER_STYLE = `<style id="aura-hover-fix">
.web-platform,
.feedback-box {
  position: relative !important;
  overflow: hidden !important;
  transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease !important;
}
.web-platform::after,
.feedback-box::after {
  content: "" !important;
  display: block !important;
  position: absolute;
  top: -50%;
  left: -60%;
  width: 200%;
  height: 200%;
  background: linear-gradient(60deg, transparent 30%, rgba(255, 255, 255, 0.12) 50%, transparent 70%);
  transform: rotate(25deg) translateX(-100%);
  transition: transform 0.8s ease;
  pointer-events: none;
}
.web-platform:hover,
.feedback-box:hover {
  border-color: var(--border-gold-hover) !important;
  transform: translateY(-3px) !important;
  box-shadow: inset 0 1px 0 rgba(252, 246, 186, 0.5), 0 8px 25px rgba(212, 175, 55, 0.35) !important;
}
.web-platform:hover::after,
.feedback-box:hover::after {
  transform: rotate(25deg) translateX(100%);
}
</style>`;

const guideCount = fs.readdirSync('ratgeber').filter(f => f.endsWith('.html') && f !== 'index.html').length;

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

let updatedHome = 0;
let updatedLinks = 0;
let updatedGuides = 0;

for (const file of ['index.html', ...LANGS.map(l => path.join(l, 'index.html'))]) {
  if (!fs.existsSync(file)) continue;
  let html = fs.readFileSync(file, 'utf8');
  html = html.replace(/<style id="aura-hover-fix">[\s\S]*?<\/style>\s*/g, '');
  html = html.replace('</head>', `${HOVER_STYLE}\n</head>`);
  fs.writeFileSync(file, html, 'utf8');
  updatedHome++;
}

for (const file of walkHtml('.')) {
  const rel = file.replace(/\\/g, '/');
  const langMatch = rel.match(/^(en|es|fr|hi|it|ja|ko|pl|pt|ru|tr)\//);
  const lang = langMatch ? langMatch[1] : 'de';
  const soon = SOON_LABEL[lang];
  const orig = fs.readFileSync(file, 'utf8');
  let next = orig;

  next = next.replace(
    /<a([^>]*?)href="https:\/\/google\.com\/?"([^>]*)>([\s\S]*?)<\/a>/gi,
    (_m, pre, post) => {
      const clsMatch = (pre + ' ' + post).match(/class="([^"]*)"/i);
      const cls = clsMatch ? `${clsMatch[1]} btn-store-soon` : 'btn-store btn-store-soon';
      return `<span class="${cls}" data-i18n="new_soon">${soon}</span>`;
    }
  );

  if (rel === '404.html' || /(^|\/)ratgeber\/.+\.html$/.test(rel)) {
    next = next.replace(/\b17(\s+(?:Praxis-)?(?:Ratgeber|guides|guías|guide|guias|poradników|rehber|руководств))/gi, `${guideCount}$1`);
    if (next !== orig) updatedGuides++;
  }

  if (next !== orig) {
    fs.writeFileSync(file, next, 'utf8');
    updatedLinks++;
  }
}

console.log(`FERTIG! Startseiten (3D-Hover): ${updatedHome} | Dateien bereinigt: ${updatedLinks} | Ratgeber-Zähler auf ${guideCount} gesetzt: ${updatedGuides}`);
