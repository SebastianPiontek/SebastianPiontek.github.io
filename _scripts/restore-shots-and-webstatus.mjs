import fs from 'node:fs';
import path from 'node:path';

const SLUG_MAP = [
  ['new_diktiergeraet_title', 'diktiergeraet'],
  ['new_textvorleser-ocr_title', 'textvorleser-ocr'],
  ['card_16_title', 'precision-audio'],
  ['card_17_title', 'json-base64'],
  ['card_18_title', 'handheld-pocket-pro'],
  ['card_19_title', 'retro-emulator'],
  ['card_20_title', 'cd-emulator-pro'],
  ['card_27_title', 'wissensquiz-pro']
];

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');

  // Referenz-Buttons aus einer bestehenden Karte (z.B. E-Book Reader Pro) holen
  const refShots = (h.match(/<button class="btn-shots"[\s\S]*?<\/button>/) || [])[0]
    || '<button class="btn-shots" onclick="openShots(\'ebook-pro\',this.closest(\'.app-card\').querySelector(\'h3\').textContent)" type="button">📸 <span data-i18n="shots_btn">Screenshots ansehen</span></button>';
  const refStore = (h.match(/<a class="btn-store"[^>]*href="https:\/\/play\.google\.com\/store\/apps\/details\?id=[^"]*"[^>]*>[\s\S]*?<\/a>/) || [])[0]
    ?.replace(/href="https:\/\/play\.google\.com\/store\/apps\/details\?id=[^"]*"/, 'href="#playstore"')
    || '<a class="btn-store" data-i18n="btn_store" href="#playstore">Play Store</a>';

  // 1. Auf allen 8 Karten den Screenshots-Button links neben Play Store wiederherstellen
  for (const [i18nKey, slug] of SLUG_MAP) {
    const keyPos = h.indexOf('data-i18n="' + i18nKey + '"');
    if (keyPos === -1) continue;
    const rowStart = h.indexOf('<div class="card-actions-row">', keyPos);
    const rowEnd = h.indexOf('</div>', rowStart);
    if (rowStart === -1 || rowEnd === -1) continue;
    const currentRow = h.slice(rowStart, rowEnd + 6);
    if (currentRow.includes('class="btn-shots"')) continue;
    const shotsBtn = refShots.replace(/openShots\('[^']*'/, "openShots('" + slug + "'");
    const newRow = '<div class="card-actions-row">' + shotsBtn + refStore + '</div>';
    h = h.slice(0, rowStart) + newRow + h.slice(rowEnd + 6);
  }

  // 2. Rechts bei NoCloud PDF & NoCloud Studio <span class="web-status" ...> entfernen
  h = h.replace(/<span class="web-status"[^>]*>[\s\S]*?<\/span>/g, '');

  fs.writeFileSync(f, h, 'utf8');
}
console.log('ALLE 8 SCREENSHOTS-BUTTONS WIEDERHERGESTELLT & WEB-STATUS ENTFERNT');
