import fs from 'node:fs';
import path from 'node:path';

const FIXES = [
  // 1. Handheld Pocket Pro (DE)
  [/Keine Cloud, kein Konto, 0 % Werbung im Spiel/gi, 'Keine Cloud, keine Vollbild-Popups · dauerhaft werbefrei mit Lifetime-Pass'],
  [/10 lizenzsichere System-Cores/gi, '16 lizenzsichere System-Cores'],
  [/10 Tragbare Core-Profile/gi, '16 Tragbare Core-Profile'],
  [/10 GPLv2-konforme Handheld-Cores/gi, '16 GPLv2-konforme Handheld-Cores'],
  // 2. Retro Emulator (DE)
  [/Kein Benutzerkonto, keine Cloud-Pflicht und 0 % Werbung im laufenden Spiel – komplett offline nutzbar\./gi, 'Kein Benutzerkonto, keine Cloud-Pflicht und unterbrechungsfreies Spielen ohne Vollbild-Popups – komplett werbefrei mit dem Lifetime-Pass.'],
  // 3. Rechner Pro (DE)
  [/ganz ohne Werbung beim Tippen\./gi, 'ohne störende Werbeunterbrechungen oder Zwangspausen.'],
  // 4. Englische Gaming-Seiten
  [/and zero ads\./gi, 'and no full-screen interruptions (100% ad-free with Lifetime Pass).'],
  // 5. Startseite: "garantiert fehlerfrei" abmahnsicher ersetzen
  [/Rechnet garantiert fehlerfrei/gi, 'Rechnet hochpräzise und zuverlässig']
];

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', '_scripts'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!e.name.endsWith('.html')) continue;
    let c = fs.readFileSync(p, 'utf8'), u = c;
    for (const [re, rep] of FIXES) u = u.replace(re, rep);
    if (u !== c) fs.writeFileSync(p, u, 'utf8');
  }
}
walk('.');
console.log('✓ Alle 6 Rest-Stellen & Rechner-Garantie sauber bereinigt!');
