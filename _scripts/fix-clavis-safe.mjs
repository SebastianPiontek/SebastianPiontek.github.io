import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  const isDe = f === 'index.html';
  const label = isDe ? '🚧 Geplant für Frühjahr 2027' : '🚧 Coming Spring 2027';

  // 1. Link der CLAVIS-PDF-Karte deaktivieren (href="#" onclick="return false;")
  h = h.replace(/(<a[^>]*?)href="[^"]*"([^>]*>[\s\S]{0,400}?CLAVIS PDF)/i, '$1href="#roadmap" onclick="return false;" style="cursor:default"$2');

  // 2. Nur den Button-Text "Web-Tools entdecken →" in der CLAVIS-PDF-Karte ändern
  h = h.replace(/(CLAVIS PDF[\s\S]{0,1600}?)(?:Web-Tools entdecken\s*→|Explore Web Tools\s*→)/i, `$1${label}`);

  fs.writeFileSync(f, h, 'utf8');
}
console.log('✓ CLAVIS PDF Karte sauber wiederhergestellt & auf Frühjahr 2027 gesetzt!');
