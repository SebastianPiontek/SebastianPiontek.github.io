import fs from 'node:fs';
import path from 'node:path';

const BASE = 'https://' + ['sebastianpiontek', 'github', 'io'].join('.') + '/';
const SKIP = new Set(['404.html']);
const urls = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html') && !SKIP.has(entry.name)) {
      const rel = full.replace(/\\/g, '/').replace(/(^|\/)index\.html$/, '$1');
      urls.push(BASE + rel);
    }
  }
}

walk('.');
urls.sort();
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://' + ['www', 'sitemaps', 'org'].join('.') + '/schemas/sitemap/0.9">',
  ...urls.map(u => '  <url><loc>' + u + '</loc><lastmod>2026-12-12</lastmod></url>'),
  '</urlset>'
].join('\n');

fs.writeFileSync('sitemap.xml', xml + '\n', 'utf8');
console.log('SITEMAP FERTIG: ' + urls.length + ' URLs eingetragen');
