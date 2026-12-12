import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf8');
const langs = [
  ['en', 'English'], ['fr', 'Français'], ['es', 'Español'], ['it', 'Italiano'],
  ['pt', 'Português'], ['ja', '日本語'], ['pl', 'Polski'], ['tr', 'Türkçe'],
  ['ru', 'Русский'], ['hi', 'हिन्दी'], ['ko', '한국어']
];

const bar = `<p class="footer-links" style="margin-top:8px;">${langs.map(([c, label]) => `<a href="${c}/index.html">${label}</a>`).join(' ')}</p>`;

if (!html.includes('href="en/index.html"')) {
  html = html.replace('ads.txt</a>', `ads.txt</a></p>${bar}<p class="footer-links" style="display:none">`);
  html = html.replace('<p class="footer-links" style="display:none"><a href="app-ads.txt"', '<p class="footer-links" style="margin-top:8px;"><a href="app-ads.txt"');
  fs.writeFileSync('index.html', html, 'utf8');
  console.log('Klickbare Sprach-Links im Footer ergänzt!');
}
