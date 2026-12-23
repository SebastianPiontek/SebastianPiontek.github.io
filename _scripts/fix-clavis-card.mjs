import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  const isDe = f === 'index.html';
  const badge = isDe ? '🚧 In Entwicklung · Geplant für Frühjahr 2027' : '🚧 In Development · Planned for Spring 2027';
  const btnLabel = isDe ? '🚧 Geplant für Frühjahr 2027' : '🚧 Coming Spring 2027';

  // 1. Badge direkt nach <h2 ...>CLAVIS PDF</h2> einfügen (auch mit Attributen!)
  if (!h.includes('Frühjahr 2027') && !h.includes('Spring 2027')) {
    h = h.replace(
      /(<h2[^>]*>CLAVIS PDF<\/h2>)/i,
      `$1<div style="display:inline-block;margin:6px 0 10px;padding:5px 13px;border-radius:999px;border:1px solid rgba(212,175,55,.45);background:rgba(212,175,55,.1);color:#f7e7b4;font-size:.82rem;font-weight:600;">${badge}</div>`
    );
  }

  // 2. Den Button "Web-Tools entdecken →" in der CLAVIS-PDF-Karte durch ein nicht-klickbares Roadmap-Badge ersetzen
  h = h.replace(
    /(CLAVIS PDF[\s\S]{0,1600}?)<a[^>]*>([\s\S]*?(?:Web-Tools entdecken|Explore Web Tools)[\s\S]*?)<\/a>/i,
    `$1<span style="display:inline-block;padding:10px 20px;border-radius:999px;border:1px solid rgba(212,175,55,.45);background:rgba(212,175,55,.08);color:#f7e7b4;font-weight:600;font-size:.92rem;cursor:default;">${btnLabel}</span>`
  );

  fs.writeFileSync(f, h, 'utf8');
}
console.log('✓ CLAVIS PDF Karte sauber auf Roadmap Frühjahr 2027 umgestellt!');
