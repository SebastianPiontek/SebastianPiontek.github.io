import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  const isDe = f === 'index.html';
  const badgeText = isDe ? '🚧 In Entwicklung · Geplant für Frühjahr 2027' : '🚧 In Development · Planned for Spring 2027';

  // Fügt direkt unter <h2>CLAVIS PDF</h2> das goldene Status-Badge ein, falls noch nicht vorhanden
  if (!h.includes('Frühjahr 2027') && !h.includes('Spring 2027')) {
    h = h.replace(
      /(<h2>CLAVIS PDF<\/h2>)/i,
      `$1<div style="display:inline-block;margin:6px 0 10px;padding:5px 13px;border-radius:999px;border:1px solid rgba(212,175,55,.45);background:rgba(212,175,55,.1);color:#f7e7b4;font-size:.82rem;font-weight:600;">${badgeText}</div>`
    );
    fs.writeFileSync(f, h, 'utf8');
  }
}
console.log('✓ Status-Badge "In Entwicklung · Frühjahr 2027" bei CLAVIS PDF auf allen 12 Startseiten eingebaut!');
