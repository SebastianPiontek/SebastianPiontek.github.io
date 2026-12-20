import fs from 'node:fs';
import path from 'node:path';

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === '_scripts') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(full); continue; }
    if (!/\.(html|xml|txt|json|webmanifest)$/i.test(entry.name)) continue;

    let c = fs.readFileSync(full, 'utf8');
    const updated = c
      .replace(/Clavis PDF/g, 'CLAVIS PDF')
      .replace(/Aura NoCloud Suite/g, 'CLAVIS PDF & NoCloud Studio')
      .replace(/vs\. Aura NoCloud/g, 'vs. CLAVIS PDF & NoCloud Studio');

    if (updated !== c) fs.writeFileSync(full, updated, 'utf8');
  }
}

walk('.');
console.log('✓ CLAVIS PDF & NoCloud Studio überall sauber aktualisiert!');
