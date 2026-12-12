import fs from 'fs';
import path from 'path';

const DOMAIN = 'https://aura-appworks.de';
const subLangs = ['en', 'fr', 'es', 'it', 'pt', 'ja', 'pl', 'tr', 'ru', 'hi', 'ko'];
const allLangs = ['de', ...subLangs];

// 1. liveFolders in index.html auf alle 11 Sprachen setzen
let mainHtml = fs.readFileSync('index.html', 'utf8');
mainHtml = mainHtml.replace(
  /liveFolders:\s*\[[^\]]*\]/,
  "liveFolders: ['en', 'fr', 'es', 'it', 'pt', 'ja', 'pl', 'tr', 'ru', 'hi', 'ko']"
);
fs.writeFileSync('index.html', mainHtml, 'utf8');

// 2. Footer-Sprachlinks in allen 11 Sprach-Startseiten korrigieren + "Deutsch" ergaenzen
const langNames = [
  ['de', 'Deutsch'], ['en', 'English'], ['fr', 'Français'], ['es', 'Español'],
  ['it', 'Italiano'], ['pt', 'Português'], ['ja', '日本語'], ['pl', 'Polski'],
  ['tr', 'Türkçe'], ['ru', 'Русский'], ['hi', 'हिन्दी'], ['ko', '한국어']
];

for (const code of subLangs) {
  const subIndex = `${code}/index.html`;
  if (!fs.existsSync(subIndex)) continue;
  let sHtml = fs.readFileSync(subIndex, 'utf8');
  sHtml = sHtml.replace(
    /liveFolders:\s*\[[^\]]*\]/,
    "liveFolders: ['en', 'fr', 'es', 'it', 'pt', 'ja', 'pl', 'tr', 'ru', 'hi', 'ko']"
  );
  const fixedFooterBar = `<p class="footer-links" style="margin-top:8px;">${langNames.map(([c, label]) => {
    const href = c === 'de' ? '../index.html' : `../${c}/index.html`;
    return `<a href="${href}">${label}</a>`;
  }).join(' ')}</p>`;

  sHtml = sHtml.replace(/<p class="footer-links" style="margin-top:8px;">[\s\S]*?<\/p>/, fixedFooterBar);
  fs.writeFileSync(subIndex, sHtml, 'utf8');
}
// 3. Alle HTML-Dateien einsammeln und Canonical + Hreflang-Tags exakt reparieren
const htmlFiles = [];
function collectHtml(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectHtml(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full.replace(/\\/g, '/'));
  }
}
collectHtml('.');

const sitemapUrls = [];

for (const file of htmlFiles) {
  if (file === '404.html' || file.startsWith('google')) continue;

  const parts = file.split('/');
  const isSubLang = parts.length > 1 && subLangs.includes(parts[0]);
  const lang = isSubLang ? parts[0] : 'de';
  const relPath = isSubLang ? parts.slice(1).join('/') : file;
  const cleanRel = relPath === 'index.html' ? '' : relPath;

  const canonicalUrl = lang === 'de'
    ? `${DOMAIN}/${cleanRel}`
    : `${DOMAIN}/${lang}/${cleanRel}`;

  sitemapUrls.push(canonicalUrl);

  // Rechtstexte (impressum/datenschutz) behalten ihr eigenes Canonical ohne Hreflang-Zwang
  if (cleanRel === 'impressum.html' || cleanRel === 'datenschutz.html') continue;

  const hreflangTags = allLangs.map((c) => {
    const u = c === 'de' ? `${DOMAIN}/${cleanRel}` : `${DOMAIN}/${c}/${cleanRel}`;
    return `  <link rel="alternate" hreflang="${c}" href="${u}" />`;
  }).join('\n') + `\n  <link rel="alternate" hreflang="x-default" href="${DOMAIN}/${cleanRel}" />`;

  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/<link[^>]*rel=["']canonical["'][^>]*>\s*/gi, '');
  content = content.replace(/<link[^>]*rel=["']alternate["'][^>]*hreflang=[^>]*>\s*/gi, '');

  const seoBlock = `  <link rel="canonical" href="${canonicalUrl}" />\n${hreflangTags}\n</head>`;
  content = content.replace(/<\/head>/i, seoBlock);
  fs.writeFileSync(file, content, 'utf8');
}
// 4. Saubere, fehlerfreie sitemap.xml komplett neu schreiben
sitemapUrls.sort();
const uniqueUrls = [...new Set(sitemapUrls)];

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://sitemaps.org">',
  ...uniqueUrls.map((u) => `  <url><loc>${u}</loc><lastmod>2026-12-03</lastmod></url>`),
  '</urlset>'
].join('\n');

fs.writeFileSync('sitemap.xml', xml, 'utf8');
console.log(`ALLES REPARIERT! ${htmlFiles.length} HTML-Dateien geprueft und ${uniqueUrls.length} saubere URLs in sitemap.xml geschrieben!`);
