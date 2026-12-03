import fs from 'fs';

const games = JSON.parse(fs.readFileSync('gaming-data.json', 'utf8'));
const langs = JSON.parse(fs.readFileSync('langs.json', 'utf8'));
const allCodes = ['de', 'en', ...Object.keys(langs)];

// 1. Goldenen "App-Details →"-Button exakt in alle 5 Gaming-Karten einbauen
let indexHtml = fs.readFileSync('index.html', 'utf8');

for (const g of games) {
  if (!indexHtml.includes(`href="apps/${g.slug}.html"`)) {
    const marker = `openShots('${g.slug}'`;
    const pos = indexHtml.indexOf(marker);
    if (pos !== -1) {
      const endDiv = indexHtml.indexOf('</div>', pos);
      if (endDiv !== -1) {
        const insertPoint = endDiv + 6;
        const btn = `\n  <a class="btn-detail-link" href="apps/${g.slug}.html"><span data-i18n="details_btn">App-Details</span> →</a>`;
        indexHtml = indexHtml.slice(0, insertPoint) + btn + indexHtml.slice(insertPoint);
      }
    }
  }
}

// 2. "17" -> "22" bei den Ratgebern auf der Startseite anpassen
indexHtml = indexHtml
  .replace(/Alle 17 Praxis-Ratgeber/g, 'Alle 22 Praxis-Ratgeber')
  .replace(/All 17 Practical Guides/g, 'All 22 Practical Guides')
  .replace(/17 Praxis-Ratgeber/g, '22 Praxis-Ratgeber')
  .replace(/17 Practical Guides/g, '22 Practical Guides');

fs.writeFileSync('index.html', indexHtml, 'utf8');
// 3. Deutsche ratgeber/index.html auf 22 aktualisieren + 5 Gaming-Ratgeber-Karten einfügen
let deGuides = fs.readFileSync('ratgeber/index.html', 'utf8');
deGuides = deGuides
  .replace(/Alle 17 Praxis-Ratgeber/g, 'Alle 22 Praxis-Ratgeber')
  .replace(/17 Android-Applikationen/g, '22 Android-Applikationen');

const newDeCards = games.map((g) => `
<article class="guide-card">
  <div>
    <div class="guide-meta">GAMING &amp; RETRO · ${g.name.toUpperCase()}</div>
    <h2>${g.guideTitle}</h2>
    <p>${g.guideDesc}</p>
  </div>
  <div class="guide-footer">
    <a href="${g.guideSlug}.html" class="guide-link">Ratgeber lesen →</a>
    <span class="read-time">5 Min.</span>
  </div>
</article>`).join('\n');

if (!deGuides.includes(games[0].guideSlug)) {
  deGuides = deGuides.replace('</div>\n</main>', `${newDeCards}\n</div>\n</main>`);
  if (!deGuides.includes(games[0].guideSlug)) {
    deGuides = deGuides.replace(/<\/article>\s*<\/div>/, `</article>${newDeCards}\n</div>`);
  }
}
fs.writeFileSync('ratgeber/index.html', deGuides, 'utf8');

// 4. Alle 11 weiteren Sprachen (en, fr, es, ...) in ratgeber/index.html aktualisieren
for (const code of allCodes.filter((c) => c !== 'de')) {
  const file = `${code}/ratgeber/index.html`;
  if (!fs.existsSync(file)) continue;
  let sub = fs.readFileSync(file, 'utf8').replace(/\b17\b/g, '22');
  const subCards = games.map((g) => `<article class="card"><div><div class="cat">${g.name}</div><h2>${g.guideTitle}</h2><p>${g.guideDesc}</p></div><a href="${g.guideSlug}.html" style="font-weight:600">→</a></article>`).join('');
  if (!sub.includes(games[0].guideSlug)) {
    sub = sub.replace('</div></main>', `${subCards}</div></main>`);
  }
  fs.writeFileSync(file, sub, 'utf8');
}

console.log('FERTIG! Alle 5 App-Details-Buttons und alle 22 Praxis-Ratgeber aktualisiert!');
