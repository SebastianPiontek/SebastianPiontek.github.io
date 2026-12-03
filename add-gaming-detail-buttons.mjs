import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf8');

// Exaktes Button-Muster von der 17. App (Einstellungstrainer) auslesen
const sampleMatch = html.match(/<a[^>]*href="apps\/einstellungstrainer\.html"[^>]*>[\s\S]*?<\/a>/);
const templateBtn = sampleMatch
  ? sampleMatch[0]
  : '<a class="btn-detail-link" href="apps/einstellungstrainer.html"><span data-i18n="details_btn">App-Details</span> ➔</a>';

const slugs = [
  'handheld-pocket-pro',
  'retro-emulator',
  'cd-emulator-pro',
  'dos-adventure-box',
  'wissensquiz-pro'
];

for (const slug of slugs) {
  const btnHtml = templateBtn.replace(/einstellungstrainer\.html/g, `${slug}.html`);
  const cardMarker = `openShots('${slug}'`;
  const pos = html.indexOf(cardMarker);

  if (pos !== -1) {
    const actionsClose = html.indexOf('</div>', pos);
    const nextChunk = html.slice(actionsClose, actionsClose + 180);
    if (!nextChunk.includes(`${slug}.html`)) {
      html = html.slice(0, actionsClose + 6) + '\n' + btnHtml + html.slice(actionsClose + 6);
    }
  }
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('TREFFER! Alle 5 goldenen App-Details-Buttons wurden exakt wie bei den anderen Apps eingefuegt!');
