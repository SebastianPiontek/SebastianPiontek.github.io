import fs from 'node:fs';
import path from 'node:path';

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === '_scripts') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(full); continue; }
    if (!/\.(html|xml|txt|json|webmanifest)$/i.test(entry.name)) continue;

    let c = fs.readFileSync(full, 'utf8');
    // Text "NoCloud PDF" zu "Clavis PDF" ändern (Bild-Dateinamen NoCloud-PDF-Banner.webp & nocloud-pdf-1.webp bleiben intakt!)
    const updated = c.replace(/NoCloud PDF/g, 'Clavis PDF');
    if (updated !== c) fs.writeFileSync(full, updated, 'utf8');
  }
}

walk('.');
console.log('✓ Überall NoCloud PDF zu Clavis PDF umbenannt!');
