import fs from 'node:fs';

// 1. datenschutz.html: einheitliche "du/deine"-Ansprache unter Punkt 4
let de = fs.readFileSync('datenschutz.html', 'utf8');
de = de.replace('technisch bedingt Ihre IP-Adresse an den Server', 'technisch bedingt deine IP-Adresse an den Server');
fs.writeFileSync('datenschutz.html', de, 'utf8');

// 2. privacy.html: Punkt 4, Punkt 5b & englische App-Namen glattziehen
let en = fs.readFileSync('privacy.html', 'utf8');

en = en
  .replace('NetSpeed measurements optional free OPDS book catalogues', 'NetSpeed measurements, optional free OPDS book catalogues')
  .replace('(Dezibel Pro, Precision Audio, Einstellungstrainer)', '(Decibel Pro, Precision Audio, Aptitude Test Trainer)')
  .replace('(Device Info &amp; Phone Check, Kompass Pro)', '(Device Info &amp; Phone Check, Compass Pro)')
  .replace('(Device Info & Phone Check, Kompass Pro)', '(Device Info & Phone Check, Compass Pro)')
  .replace('<strong>Aura Academy (IQ-Test &amp; Einstellungstrainer):</strong>', '<strong>Aura Academy (IQ Test &amp; Aptitude Test Trainer):</strong>')
  .replace('<strong>Aura Academy (IQ-Test & Einstellungstrainer):</strong>', '<strong>Aura Academy (IQ Test & Aptitude Test Trainer):</strong>')
  .replace('<strong>Aura Dezibel Pro &amp; Precision Audio:</strong>', '<strong>Aura Decibel Pro &amp; Precision Audio:</strong>')
  .replace('<strong>Aura Dezibel Pro & Precision Audio:</strong>', '<strong>Aura Decibel Pro & Precision Audio:</strong>');

if (!en.includes('ACTION_SEND')) {
  en = en.replace(
    'text-to-speech engine (no cloud-based speech output).</li>',
    `text-to-speech engine (no cloud-based speech output).</li>
<li><strong>Camera &amp; Offline Text Recognition (Aura Text Reader &amp; OCR Pro / Aura Speech Pro):</strong> Camera permission (<code>CAMERA</code>) is requested solely upon explicit user action to photograph book or document pages. Optical character recognition (OCR), importing <code>.pdf</code>, <code>.epub</code>, and <code>.txt</code> files, and text-to-speech playback via the system speech engine (including background playback) run 100% locally on the device. Texts received via Android's share feature (<code>ACTION_SEND</code>) never leave the smartphone.</li>
<li><strong>Microphone Recording &amp; Local Audio Studio (Aura Voice Recorder &amp; Voice Memo):</strong> Microphone permission (<code>RECORD_AUDIO</code>) and the foreground service (<code>FOREGROUND_SERVICE_MICROPHONE</code>) are activated solely upon an explicit user start command to record voice memos reliably (even with the screen turned off). All recordings, trim edits, bookmarks, and the PIN-protected private vault (secured via Android App Sandbox and local SHA-256 hash) remain 100% locally on the device with no cloud upload.</li>
<li><strong>CD Systems, Storage Access &amp; Cover Retrieval (Aura CD Console Pro):</strong> Access via the Android Storage Access Framework (SAF) is restricted exclusively to local folders selected by the user for their own CD images (<code>.chd</code>, <code>.cue</code>/<code>.bin</code>, <code>.m3u</code>) and system files. Save states, virtual memory cards, local cheat files (<code>.cht</code>), screenshots, and <code>.zip</code> backups remain 100% locally on the device. When explicitly tapping the cover-fetch button, the app connects to the public Libretro thumbnail repository (<code>https://libretro.com</code>) to download free box art previews, which technically transmits your IP address to GitHub/Libretro servers.</li>`
  );
}

if (!en.includes('Coffee Jar')) {
  en = en.replace(
    'If you purchase a Lifetime-Pass, the transaction is processed directly via your Google account',
    'If you purchase a Lifetime Pass or use the optional voluntary support feature ("Coffee Jar" / tip jar), the transaction is processed directly via your Google account'
  );
}

fs.writeFileSync('privacy.html', en, 'utf8');
console.log('PRIVACY.HTML & DATENSCHUTZ.HTML KOMPLETT BEREINIGT');
