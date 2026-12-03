import fs from 'fs';

const games = JSON.parse(fs.readFileSync('gaming-data.json', 'utf8'));

// 1. Goldenen "App-Details →"-Button exakt nach der card-actions-row der 5 Gaming-Karten einsetzen
let indexHtml = fs.readFileSync('index.html', 'utf8');

for (const g of games) {
  if (!indexHtml.includes(`href="apps/${g.slug}.html"`)) {
    const marker = `openShots('${g.slug}'`;
    const pos = indexHtml.indexOf(marker);
    if (pos !== -1) {
      const endRow = indexHtml.indexOf('</div>', pos);
      const btn = `\n<a class="btn-detail-link" href="apps/${g.slug}.html"><span data-i18n="details_btn">App-Details</span> →</a>`;
      indexHtml = indexHtml.slice(0, endRow + 6) + btn + indexHtml.slice(endRow + 6);
    }
  }
}
fs.writeFileSync('index.html', indexHtml, 'utf8');

// 2. Badge "Alle 17 Ratgeber" in ratgeber/index.html auf "Alle 22 Ratgeber" ändern
let deGuides = fs.readFileSync('ratgeber/index.html', 'utf8');
deGuides = deGuides.replace(/Alle 17 Ratgeber/g, 'Alle 22 Ratgeber');
fs.writeFileSync('ratgeber/index.html', deGuides, 'utf8');

console.log('FERTIG! Alle 5 App-Details-Buttons und Badge 22 gesetzt!');
