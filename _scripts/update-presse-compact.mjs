import fs from 'node:fs';
let h = fs.readFileSync('presse.html', 'utf8');

// 1. Markenfarben-Block entfernen
h = h.replace(/<div class="card" style="margin-bottom:20px">\s*<div class="head-row"><h2>🎨 Markenfarben[\s\S]*?<\/div>\s*<\/div>/, '');

// 2. Steckbrief verlängern & feste Zahlen entfernen
h = h.replace(/<p id="pitch-box">[\s\S]*?<\/p>/, `<div id="pitch-box"><p><strong>Aura Appworks</strong> ist eine unabhängige deutsche Software- und App-Manufaktur von Sebastian Piontek mit Fokus auf Datensparsamkeit, lokale Verarbeitung und faire Einmal-Modelle ohne Abonnementzwang. Das stetig wachsende Portfolio verbindet spezialisierte Android-Apps im AMOLED-Gold-Design mit den Browser-Plattformen <strong>NoCloud PDF</strong> und <strong>NoCloud Studio</strong>.</p><p>Ob Dokumente schwärzen, signieren und per lokaler OCR durchsuchbar machen (NoCloud PDF) oder Bilder, EXIF-Daten, Audio, Video und Archive im Browser bearbeiten (NoCloud Studio): Alle Dateien bleiben lokal auf dem Gerät – ohne Cloud-Upload, ohne Kontozwang und in 12 Sprachen.</p></div>`);

// 3. Kopier-Buttons zu den 4 Karten hinzufügen
for (const title of ['Produktübersicht', 'Teststellungen &amp; Pro-Pässe für Redakteure', '🛡️ Für Datenschutz-Foren &amp; Sicherheitsprüfer', '🎬 Themen-Ideen für Redaktionen &amp; YouTuber']) {
  h = h.replace(`<h2>${title}</h2>`, `<div class="head-row"><h2>${title}</h2><button type="button" class="copy-btn" onclick="navigator.clipboard.writeText(this.closest('article').innerText.replace('📋 Kopieren','').trim());this.textContent='✓ Kopiert!';setTimeout(()=>this.textContent='📋 Kopieren',1500)">📋 Kopieren</button></div>`);
}

// 4. Vorlagen-Box für YouTube, Foren & Social Media einfügen
const templates = `<div class="card" style="margin-bottom:20px"><h2>📢 Fertige Vorlagen für YouTube, Foren &amp; Social Media</h2>
<div style="margin-top:12px;padding:14px;border:1px solid var(--border);border-radius:14px"><div class="head-row"><strong style="color:var(--gold-light)">▶️ YouTube-Videobeschreibung</strong><button type="button" class="copy-btn" data-copy="tpl-yt">📋 Kopieren</button></div><p id="tpl-yt" style="font-size:.9rem;margin:6px 0 0">🔧 Vorgestellte Tools (100 % lokal ohne Datei-Upload):<br>• Aura Appworks: https://github.io<br>• NoCloud PDF (Schwärzen, Signieren, OCR &amp; Verkleinern)<br>• NoCloud Studio (Bilder, EXIF-Cleaner, Audio &amp; Video im Browser)</p></div>
<div style="margin-top:12px;padding:14px;border:1px solid var(--border);border-radius:14px"><div class="head-row"><strong style="color:var(--gold-light)">💬 Datenschutz-Forum Empfehlung</strong><button type="button" class="copy-btn" data-copy="tpl-forum">📋 Kopieren</button></div><p id="tpl-forum" style="font-size:.9rem;margin:6px 0 0">Datensparsame Alternative zu Cloud-Konvertern: Mit „NoCloud PDF“ und „NoCloud Studio“ (Aura Appworks, Made in Germany) laufen PDF-Schwärzen, OCR, EXIF-Entfernung sowie Bild-/Audio-/Video-Bearbeitung clientseitig im Browser – ohne Server-Upload und ohne Registrierung.</p></div>
<div style="margin-top:12px;padding:14px;border:1px solid var(--border);border-radius:14px"><div class="head-row"><strong style="color:var(--gold-light)">📱 WhatsApp / Social-Media Kurz-Teaser</strong><button type="button" class="copy-btn" data-copy="tpl-soc">📋 Kopieren</button></div><p id="tpl-soc" style="font-size:.9rem;margin:6px 0 0">Tipp für alle, die PDFs, Fotos oder Videos bearbeiten wollen, ohne vertrauliche Dateien in eine Cloud hochzuladen: Aura Appworks (NoCloud PDF &amp; NoCloud Studio) – 100 % lokal im Browser, ohne Login und ohne Abo!</p></div></div>`;

h = h.replace('<div class="card"><h2>Logos &amp; Presse-Screenshots herunterladen</h2>', templates + '<div class="card"><h2>Logos &amp; Presse-Screenshots herunterladen</h2>');
fs.writeFileSync('presse.html', h, 'utf8');
console.log('✓ presse.html kompakt aktualisiert');
