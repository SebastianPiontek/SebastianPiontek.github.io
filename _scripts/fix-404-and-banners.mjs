import fs from 'node:fs';
import path from 'node:path';

if (fs.existsSync('404.html')) {
  const old404 = fs.readFileSync('404.html', 'utf8');
  const new404 = old404
    .replaceAll('Alle 17 Apps entdecken', 'Alle 23 Apps entdecken')
    .replaceAll('Zu den 17 Ratgebern', 'Zu den 27 Ratgebern');
  fs.writeFileSync('404.html', new404, 'utf8');
}

const PAIRS = [
  ['pdf-scanner.html', 'vertraege-als-pdf-scannen.html'],
  ['handheld-pocket-pro.html', 'retro-handheld-spielstaende-sichern.html'],
  ['retro-emulator.html', 'retro-konsolen-controller-crt-guide.html'],
  ['cd-emulator-pro.html', 'retro-konsolen-controller-crt-guide.html'],
  ['wissensquiz-pro.html', 'allgemeinwissen-gedaechtnis-quiz-tipps.html']
];

const DIRS = ['apps', ...['es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'apps'))];
let added = 0;

for (const dir of DIRS) {
  for (const [appFile, guideFile] of PAIRS) {
    const full = path.join(dir, appFile);
    if (!fs.existsSync(full)) continue;
    let h = fs.readFileSync(full, 'utf8');
    if (h.includes(guideFile)) continue;
    const banner = '<div class="guide-banner" style="margin:28px auto;max-width:960px;padding:18px 22px;border:1px solid rgba(212,175,55,.35);border-radius:16px;background:#111;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap"><strong style="color:#f3e5ab">📖 Praxis-Ratgeber</strong><a href="../ratgeber/' + guideFile + '" style="color:#d4af37;font-weight:600;text-decoration:none">→ ' + guideFile.replace('.html', '').replaceAll('-', ' ') + '</a></div>';
    h = h.replace('</main>', banner + '\n</main>');
    fs.writeFileSync(full, h, 'utf8');
    added++;
  }
}
console.log('FERTIG: 404.html auf 23/27 gesetzt | Ratgeber-Banner ergaenzt: ' + added);
