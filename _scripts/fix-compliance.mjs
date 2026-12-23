import fs from 'node:fs';
import path from 'node:path';

const RULES = [
  [/100 % werbefrei auch in der Basisversion/gi, 'Lokaler AES-256-Tresor mit Fingerabdruck-Sperre &amp; ohne Cloud-Zwang'],
  [/100 % werbefreien AES-256-Tresor/gi, 'lokalen AES-256-Tresor (komplett werbefrei mit Lifetime-Pass)'],
  [/100 % werbefreier AES-256-Tresor/gi, 'lokaler AES-256-Tresor (komplett werbefrei mit Lifetime-Pass)'],
  [/100% ad-free AES-256 vault/gi, 'local AES-256 vault (100% ad-free with Lifetime Pass)'],
  [/100 % werbefreie Leseansicht ohne Störungen/gi, 'Ruhige Leseansicht ohne störende Vollbild-Popups (komplett werbefrei mit Pro)'],
  [/100 % Lokal &amp; Werbefreies Gameplay/gi, '100 % Lokal &amp; ohne Vollbild-Werbeunterbrechungen'],
  [/100 % werbefreies Spielen/gi, 'unterbrechungsfreies Spielen ohne Vollbild-Popups (werbefrei mit Lifetime-Pass)'],
  [/100 % werbefreiem Gameplay/gi, 'unterbrechungsfreiem Gameplay ohne Vollbild-Popups'],
  [/Nein, das laufende Gameplay ist zu 100 % werbefrei\. Im kostenlosen Modus erscheint lediglich im Hauptmenü ein dezenter Banner – mit dem einmaligen Lifetime-Pass wird die gesamte App dauerhaft werbefrei\./gi, 'In der kostenlosen Basisversion erscheint ein dezentes Banner am Bildschirmrand, aber keinerlei störende Vollbild-Videos oder Zwangspausen – mit dem einmaligen Lifetime-Pass wird die gesamte App dauerhaft komplett werbefrei.'],
  [/10 Tragbare Handheld-Cores/gi, '16 Tragbare Handheld-Cores'],
  [/10 tragbare Handheld-Cores/gi, '16 tragbare Handheld-Cores'],
  [/10 tragbaren Handheld-Cores/gi, '16 tragbaren Handheld-Cores'],
  [/sicheren, werbefreien Entwickler-Alltag/gi, 'sicheren, lokalen Entwickler-Alltag'],
  [/Für schnelles, werbefreies Packen und Entpacken/gi, 'Für schnelles, lokales Packen und Entpacken']
];

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', '_scripts'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!e.name.endsWith('.html')) continue;
    let c = fs.readFileSync(p, 'utf8'), u = c;
    for (const [re, rep] of RULES) u = u.replace(re, rep);
    if (u !== c) fs.writeFileSync(p, u, 'utf8');
  }
}
walk('.');
console.log('✓ Alle Werbe-Aussagen & 16 Handheld-Cores rechtssicher aktualisiert!');
