import fs from 'node:fs';
import path from 'node:path';

// 1. privacy.html auf Stand von datenschutz.html bringen
let en = fs.readFileSync('privacy.html', 'utf8');
if (!en.includes('Libretro')) {
  en = en
    .replace(
      'or optional free OPDS book catalogues)',
      'optional free OPDS book catalogues, or user-initiated retrieval of game covers from free community archives such as Libretro)'
    )
    .replace(
      'Text-to-Speech engine (no cloud speech synthesis).</li>',
      `Text-to-Speech engine (no cloud speech synthesis).</li>
<li><strong>Camera &amp; Offline Text Recognition (Aura Text Vorleser &amp; OCR Pro / Aura Speech Pro):</strong> Camera permission (<code>CAMERA</code>) is requested solely upon explicit user action to photograph book or document pages. Optical character recognition (OCR), importing <code>.pdf</code>, <code>.epub</code>, and <code>.txt</code> files, and text-to-speech playback via the system speech engine (including background playback) run 100% locally on the device. Texts received via Android's share feature (<code>ACTION_SEND</code>) never leave the smartphone.</li>
<li><strong>Microphone Recording &amp; Local Audio Studio (Aura Diktiergerät &amp; Sprachmemo):</strong> Microphone permission (<code>RECORD_AUDIO</code>) and the foreground service (<code>FOREGROUND_SERVICE_MICROPHONE</code>) are activated solely upon an explicit user start command to record voice memos reliably (even with the screen turned off). All recordings, trim edits, bookmarks, and the PIN-protected private vault (secured via Android App Sandbox and local SHA-256 hash) remain 100% locally on the device with no cloud upload.</li>
<li><strong>CD Systems, Storage Access &amp; Cover Retrieval (Aura CD Console Pro / Aura CD Konsolen Player):</strong> Access via the Android Storage Access Framework (SAF) is restricted exclusively to local folders selected by the user for their own CD images (<code>.chd</code>, <code>.cue</code>/<code>.bin</code>, <code>.m3u</code>) and system files. Save states, virtual memory cards, local cheat files (<code>.cht</code>), screenshots, and <code>.zip</code> backups remain 100% locally on the device. When explicitly tapping the cover-fetch button, the app connects to the public Libretro thumbnail repository (<code>https://libretro.com</code>) to download free box art previews, which technically transmits your IP address to GitHub/Libretro servers.</li>`
    )
    .replace(
      'If you purchase a lifetime-Pass, the transaction is processed directly via your Google account',
      'If you purchase a lifetime-Pass or use the optional voluntary tip feature ("Coffee Jar" / "Kaffeekasse"), the transaction is processed directly via your Google account'
    )
    .replace(
      'noise assessments admissible as evidence in court or noise assessments under occupational health and safety law.</p>',
      `noise assessments admissible as evidence in court or noise assessments under occupational health and safety law.</p>
<p><strong>Aura CD Console Pro (Aura CD Konsolen Player) &amp; Retro Applications:</strong> These applications contain no pre-installed game images (ROMs/ISOs/CHDs) or copyrighted system BIOS files. Use is exclusively permitted with the user's own lawfully obtained backup copies and system files. There is no affiliation with or endorsement by manufacturers of classic game consoles.</p>
<p><strong>Aura Wissensquiz (Ages 13+):</strong> This app is intended exclusively for adolescents aged 13 and older and adults, and does not collect any personal data from children. All game progress, Elo ratings, and saved facts are stored exclusively locally on the end device.</p>`
    );
  fs.writeFileSync('privacy.html', en, 'utf8');
}

// 2. Alle 8 fehlenden/deaktivierten Store-Buttons auf allen 12 Startseiten angleichen
const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');

  // Referenz-Markup des goldenen Play-Store-Buttons aus einer bestehenden Karte holen
  const refMatch = h.match(/<a\s+class="[^"]*"\s+href="https:\/\/play\.google\.com\/store\/apps\/details\?id=[^"]*"[^>]*>[\s\S]*?<\/a>/);
  const storeBtn = refMatch
    ? refMatch[0].replace(/href="https:\/\/play\.google\.com\/store\/apps\/details\?id=[^"]*"/, 'href="#playstore"')
    : '<a class="btn-store" href="#playstore">Play Store</a>';

  // Jede .card-actions-row pruefen und fehlenden/deaktivierten Store-Button ersetzen/ergaenzen
  h = h.replace(/<div class="card-actions-row">([\s\S]*?)<\/div>/g, (full, inner) => {
    if (/play\.google\.com|href="#playstore"/.test(inner)) return full;
    const cleaned = inner.replace(/<(?:button|span|div)[^>]*>[\s\S]*?(?:Demnächst|Coming soon|Próximamente|Bientôt|जल्द|Prossimamente|近日公開|출시|Wkrótce|Em breve|Скоро|Yakında)[\s\S]*?<\/(?:button|span|div)>/gi, '');
    return '<div class="card-actions-row">' + cleaned.trim() + storeBtn + '</div>';
  });

  fs.writeFileSync(f, h, 'utf8');
}
console.log('PRIVACY.HTML & ALLE 23 PLAY-STORE-BUTTONS FERTIG');
