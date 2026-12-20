import fs from 'node:fs';
import path from 'node:path';

function clean(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', '_scripts'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { clean(p); continue; }
    if (!/\.(html|xml|txt|json)$/i.test(e.name)) continue;
    let c = fs.readFileSync(p, 'utf8');
    const u = c.replace(/aura-appworks\.de/gi, 'auraappworks.de').replace(/2027-01-01/g, '2026-12-20');
    if (u !== c) fs.writeFileSync(p, u, 'utf8');
  }
}
clean('.');
