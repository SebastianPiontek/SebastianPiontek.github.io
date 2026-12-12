import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf8');

const langs = ['en', 'fr', 'es', 'it', 'pt', 'ja', 'pl', 'tr', 'ru', 'hi', 'ko'];
const headTags = [
  '  <link rel="canonical" href="https://aura-appworks.de" />',
  '  <link rel="alternate" hreflang="de" href="https://aura-appworks.de" />',
  ...langs.map(c => `  <link rel="alternate" hreflang="${c}" href="https://aura-appworks.de${c}/" />`),
  '  <link rel="alternate" hreflang="x-default" href="https://aura-appworks.de" />'
].join('\n');

if (!html.includes('hreflang="en"')) {
  html = html.replace('</head>', `${headTags}\n</head>`);
}

for (const c of langs) {
  html = html.replace(new RegExp(`onclick="setLanguage\\('${c}'\\)"`, 'g'), `href="${c}/index.html"`);
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('Startseite erfolgreich mit hreflang & Direkt-Links aktualisiert!');
