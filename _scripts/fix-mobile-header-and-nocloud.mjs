import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('.') && entry.name !== 'node_modules') {
        results = results.concat(walk(full));
      }
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const mobileCssFix = [
  '/* Mobile Header: Links unter dem CTA-Button sauber anzeigen */',
  '@media (max-width: 900px) {',
  '  .header-nav .nav-links { flex-direction: column; width: 100%; gap: 10px; }',
  '  .header-nav .nav-btn-group { width: 100%; }',
  '  .header-nav .nav-text-group {',
  '    display: flex !important;',
  '    flex-wrap: wrap !important;',
  '    justify-content: center !important;',
  '    gap: 8px 14px !important;',
  '    width: 100% !important;',
  '    padding-top: 8px !important;',
  '    border-top: 1px solid rgba(212, 175, 55, 0.22) !important;',
  '  }',
  '  .header-nav .nav-text-group a, .header-nav .nav-text-group span {',
  '    font-size: 0.80rem !important;',
  '  }',
  '}',
  '</style>'
].join('\n');

const files = walk('.');
let updated = 0;

for (const file of files) {
  let html = fs.readFileSync(file, 'utf8');
  const orig = html;

  // 1. Mobile Header CSS ergaenzen (falls header-nav vorhanden)
  if (html.includes('header-nav') && !html.includes('Mobile Header: Links unter dem CTA-Button')) {
    html = html.replace('</style>', mobileCssFix);
  }

  // 2. Top-Nav Link zu lovable.app durch serioeses "NoCloud PDF (Demnächst)" ersetzen
  html = html.replace(
    /<a[^>]*href="https:\/\/lovable\.app"[^>]*>NoCloud PDF<\/a>/g,
    '<span style="color: var(--text-muted, #94a3b8); font-size: 0.84rem; opacity: 0.85;" title="Demnächst unter eigener Domain">NoCloud PDF (Demnächst)</span>'
  );

  // 3. Banner-Button zu lovable.app durch serioesen "Demnächst"-Button ohne lovable.app ersetzen
  html = html.replace(
    /<a[^>]*href="https:\/\/lovable\.app"[^>]*>([^<]+)<\/a>/g,
    '<span class="btn-store" style="padding: 14px 26px; font-size: 0.95rem; opacity: 0.85; cursor: default; border-color: rgba(212,175,55,0.4);">NoCloud PDF · Demnächst verfügbar</span>'
  );

  if (html !== orig) {
    fs.writeFileSync(file, html, 'utf8');
    updated++;
  }
}

console.log('FERTIG! ' + updated + ' HTML-Dateien aktualisiert (mobiler Header & seriöser NoCloud-PDF-Status)!');
