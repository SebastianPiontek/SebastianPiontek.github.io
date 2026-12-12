import fs from 'fs';

const games = JSON.parse(fs.readFileSync('gaming-data.json', 'utf8'));
let deGuides = fs.readFileSync('ratgeber/index.html', 'utf8');

const anchor = 'einstellungstest-polizei-zoll-verwaltung-d2-test.html';
const idx = deGuides.indexOf(anchor);

if (idx !== -1 && !deGuides.includes(games[0].guideSlug)) {
  const afterAnchor = deGuides.slice(idx);
  const closeArticle = afterAnchor.indexOf('</article>');
  const closeA = afterAnchor.indexOf('</a>');
  const isArticle = closeArticle !== -1 && (closeA === -1 || closeArticle < closeA + 80);

  const insertPos = idx + (isArticle ? closeArticle + 10 : closeA + 4);

  const cards = games.map((g) => isArticle ? `
      <article class="card">
        <div>
          <div class="cat">Gaming &amp; Retro · ${g.name}</div>
          <h2>${g.guideTitle}</h2>
          <p>${g.guideDesc}</p>
        </div>
        <div class="card-foot">
          <a href="${g.guideSlug}.html" class="read-more">Ratgeber lesen →</a>
          <span class="read-time">5 Min.</span>
        </div>
      </article>` : `
      <a class="card" href="${g.guideSlug}.html">
        <div>
          <div class="cat">Gaming &amp; Retro · ${g.name}</div>
          <h2>${g.guideTitle}</h2>
          <p>${g.guideDesc}</p>
        </div>
        <div class="card-foot">
          <span class="read-more">Ratgeber lesen →</span>
          <span class="read-time">5 Min.</span>
        </div>
      </a>`).join('\n');

  deGuides = deGuides.slice(0, insertPos) + '\n' + cards + deGuides.slice(insertPos);
  fs.writeFileSync('ratgeber/index.html', deGuides, 'utf8');
  console.log('TREFFER! Alle 5 Gaming-Ratgeber im exakten Karten-Design eingefuegt!');
}
