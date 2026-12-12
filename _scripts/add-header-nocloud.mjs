import fs from 'fs';

// Hier aktuell deine Vorschau-URL – in 14 Tagen einfach auf deine echte Domain ändern:
const NOCLOUD_URL = 'https://lovable.app';

let html = fs.readFileSync('index.html', 'utf8');

if (!html.includes('>NoCloud PDF</a>')) {
  html = html.replace(
    '<a data-i18n="nav_faq" href="#faq">FAQ</a>',
    `<a data-i18n="nav_faq" href="#faq">FAQ</a>\n<a href="${NOCLOUD_URL}" rel="noopener noreferrer" target="_blank">NoCloud PDF</a>`
  );
  fs.writeFileSync('index.html', html, 'utf8');
  console.log('NoCloud PDF erfolgreich oben im Header neben FAQ eingebaut!');
}
