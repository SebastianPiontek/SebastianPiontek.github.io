import fs from 'node:fs';
import path from 'node:path';

// 1. Datenschutz & Privacy aktualisieren (idempotent)
let de = fs.readFileSync('datenschutz.html', 'utf8');
if (!de.includes('Libretro')) {
  de = de
    .replace(
      '(wie tagesaktuelle EZB-Wechselkurse, NetSpeed-Messungen oder optionale freie OPDS-Buchkataloge)',
      '(wie tagesaktuelle EZB-Wechselkurse, NetSpeed-Messungen, optionale freie OPDS-Buchkataloge oder der explizit vom Nutzer angestoßene Abruf von Spiele-Covern aus freien Community-Archiven wie Libretro)'
    )
    .replace(
      'Mikrofon &amp; Audio (Dezibel Pro, Precision Audio, Einstellungstrainer)',
      'Mikrofon &amp; Echtzeit-Messung (Dezibel Pro, Precision Audio, Einstellungstrainer)'
    )
    .replace(
      /(Die Vorlesefunktion nutzt die lokale Text-to-Speech Engine von Android \(keine Cloud-Sprachausgabe\)\.<\/li>\s*<\/ul>)/,
      `Die Vorlesefunktion nutzt die lokale Text-to-Speech Engine von Android (keine Cloud-Sprachausgabe).</li>
<li><strong>Kamera &amp; Offline-Texterkennung (Aura Text Vorleser &amp; OCR Pro / Aura Speech Pro):</strong> Die Kamera-Berechtigung (<code>CAMERA</code>) wird ausschließlich auf aktiven Nutzerwunsch für das Abfotografieren von Buch- oder Dokumentenseiten angefordert. Sowohl die optische Texterkennung (OCR) als auch der Import von <code>.pdf</code>-, <code>.epub</code>- und <code>.txt</code>-Dateien sowie das Vorlesen über die System-Sprachausgabe (inkl. Hintergrund-Wiedergabe) erfolgen zu 100 % lokal auf dem Gerät. Über die Android-Teilen-Funktion (<code>ACTION_SEND</code>) empfangene Texte verlassen das Smartphone nicht.</li>
<li><strong>Mikrofon-Aufnahme &amp; lokales Audio-Studio (Aura Diktiergerät &amp; Sprachmemo):</strong> Die Mikrofon-Berechtigung (<code>RECORD_AUDIO</code>) sowie der Vordergrunddienst (<code>FOREGROUND_SERVICE_MICROPHONE</code>) werden ausschließlich auf aktiven Start-Befehl des Nutzers aktiviert, um Sprachmemos zuverlässig (auch bei ausgeschaltetem Bildschirm) aufzuzeichnen. Sämtliche Aufnahmen, Schnittdaten, Bookmarks und der PIN-geschützte Privatbereich (gesichert via Android App-Sandbox und lokalem SHA-256-Hash) verbleiben zu 100 % lokal auf dem Gerät ohne Cloud-Upload.</li>
<li><strong>CD-Systeme, Speicherzugriff &amp; Cover-Abruf (Aura CD Console Pro / Aura CD Konsolen Player):</strong> Zugriff über das Android Storage Access Framework (SAF) ausschließlich auf vom Nutzer selbst ausgewählte lokale Ordner für eigene CD-Images (<code>.chd</code>, <code>.cue</code>/<code>.bin</code>, <code>.m3u</code>) und System-Dateien. Spielstände, virtuelle Memory-Cards, lokale Cheat-Dateien (<code>.cht</code>), Screenshots und <code>.zip</code>-Backups verbleiben zu 100 % lokal auf dem Gerät. Beim expliziten Antippen der Cover-Ladefunktion verbindet sich die App zum Abrufen freier Vorschaubilder (Boxarts) mit dem öffentlichen Libretro-Thumbnail-Repository (<code>https://libretro.com</code>), wobei technisch bedingt Ihre IP-Adresse an den Server von GitHub/Libretro übermittelt wird.</li>
</ul>`
    )
    .replace(
      'Erwirbst du einen Lifetime-Pass, wird die Transaktion direkt über dein Google-Konto abgewickelt (Art. 6 Abs. 1 lit. b DSGVO).',
      'Erwirbst du einen Lifetime-Pass oder nutzt die optionale, freiwillige Unterstützungsfunktion („Kaffeekasse“), wird die Transaktion direkt über dein Google-Konto abgewickelt (Art. 6 Abs. 1 lit. b DSGVO).'
    )
    .replace(
      /(nicht für amtliche, gerichtsfeste oder arbeitsschutzrechtliche Lärmgutachten zugelassen\.<\/p>)/,
      `$1
<p><strong>Aura CD Console Pro (Aura CD Konsolen Player) &amp; Retro-Anwendungen:</strong> Die Anwendungen enthalten keinerlei vorinstallierte Spiele-Images (ROMs/ISOs/CHDs) oder urheberrechtlich geschützte System-BIOS-Dateien. Die Nutzung erfolgt ausschließlich mit eigenen, rechtmäßig erworbenen Sicherheitskopien und eigenen System-Dateien des Nutzers. Es besteht keinerlei Verbindung zu oder Billigung durch Hersteller klassischer Spielkonsolen.</p>
<p><strong>Aura Wissensquiz (ab 13 Jahren):</strong> Die App richtet sich ausschließlich an Jugendliche ab 13 Jahren sowie Erwachsene und erhebt keinerlei personenbezogene Daten von Kindern. Sämtliche Spielstände, Elo-Werte und gemerkten Fakten werden ausschließlich lokal auf dem Endgerät gespeichert.</p>`
    );
  fs.writeFileSync('datenschutz.html', de, 'utf8');
}

if (fs.existsSync('privacy.html')) {
  let en = fs.readFileSync('privacy.html', 'utf8');
  if (!en.includes('Libretro')) {
    en = en
      .replace(
        /\(such as daily ECB exchange rates, NetSpeed tests,? or optional free OPDS book catalogs\)/i,
        '(such as daily ECB exchange rates, NetSpeed tests, optional free OPDS book catalogs, or user-initiated retrieval of game covers from free community archives such as Libretro)'
      )
      .replace(
        /Microphone &amp; Audio \(Dezibel Pro, Precision Audio, Einstellungstrainer\)/i,
        'Microphone &amp; Real-Time Measurement (Dezibel Pro, Precision Audio, Einstellungstrainer)'
      )
      .replace(
        /(Text-to-Speech engine \(no cloud speech synthesis\)\.<\/li>\s*<\/ul>)/i,
        `Text-to-Speech engine (no cloud speech synthesis).</li>
<li><strong>Camera &amp; Offline Text Recognition (Aura Text Vorleser &amp; OCR Pro / Aura Speech Pro):</strong> Camera permission (<code>CAMERA</code>) is requested solely upon explicit user action to photograph book or document pages. Optical character recognition (OCR), importing <code>.pdf</code>, <code>.epub</code>, and <code>.txt</code> files, and text-to-speech playback via the system speech engine (including background playback) run 100% locally on the device. Texts received via Android's share feature (<code>ACTION_SEND</code>) never leave the smartphone.</li>
<li><strong>Microphone Recording &amp; Local Audio Studio (Aura Diktiergerät &amp; Sprachmemo):</strong> Microphone permission (<code>RECORD_AUDIO</code>) and the foreground service (<code>FOREGROUND_SERVICE_MICROPHONE</code>) are activated solely upon an explicit user start command to record voice memos reliably (even with the screen turned off). All recordings, trim edits, bookmarks, and the PIN-protected private vault (secured via Android App Sandbox and local SHA-256 hash) remain 100% locally on the device with no cloud upload.</li>
<li><strong>CD Systems, Storage Access &amp; Cover Retrieval (Aura CD Console Pro / Aura CD Konsolen Player):</strong> Access via the Android Storage Access Framework (SAF) is restricted exclusively to local folders selected by the user for their own CD images (<code>.chd</code>, <code>.cue</code>/<code>.bin</code>, <code>.m3u</code>) and system files. Save states, virtual memory cards, local cheat files (<code>.cht</code>), screenshots, and <code>.zip</code> backups remain 100% locally on the device. When explicitly tapping the cover-fetch button, the app connects to the public Libretro thumbnail repository (<code>https://libretro.com</code>) to download free box art previews, which technically transmits your IP address to GitHub/Libretro servers.</li>
</ul>`
      )
      .replace(
        /If you purchase a Lifetime Pass, the transaction is processed directly via your Google account/i,
        'If you purchase a Lifetime Pass or use the optional voluntary tip feature ("Coffee Jar" / "Kaffeekasse"), the transaction is processed directly via your Google account'
      )
      .replace(
        /(noise assessments\.<\/p>)/i,
        `$1
<p><strong>Aura CD Console Pro (Aura CD Konsolen Player) &amp; Retro Applications:</strong> These applications contain no pre-installed game images (ROMs/ISOs/CHDs) or copyrighted system BIOS files. Use is exclusively permitted with the user's own lawfully obtained backup copies and system files. There is no affiliation with or endorsement by manufacturers of classic game consoles.</p>
<p><strong>Aura Wissensquiz (Ages 13+):</strong> This app is intended exclusively for adolescents aged 13 and older and adults, and does not collect any personal data from children. All game progress, Elo ratings, and saved facts are stored exclusively locally on the end device.</p>`
      );
    fs.writeFileSync('privacy.html', en, 'utf8');
  }
}

// 2. Startseiten-Reihenfolge: #apps direkt nach Hero, USP + Entwicklerprofil unter #apps
const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];
let moved = 0;

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  const h = fs.readFileSync(f, 'utf8');
  const devIdx = h.indexOf('id="entwickler"');
  const appsIdx = h.indexOf('id="apps"');
  if (devIdx === -1 || appsIdx === -1 || devIdx > appsIdx) continue;

  const uspStart = h.lastIndexOf('<section', h.lastIndexOf('<section', devIdx) - 1);
  const appsStart = h.lastIndexOf('<section', appsIdx);
  const appsEndTag = h.indexOf('</section>', appsStart);
  if (uspStart === -1 || appsStart === -1 || appsEndTag === -1) continue;
  const appsEnd = appsEndTag + '</section>'.length;

  const before = h.slice(0, uspStart);
  const uspAndDev = h.slice(uspStart, appsStart);
  const appsBlock = h.slice(appsStart, appsEnd);
  const after = h.slice(appsEnd);

  fs.writeFileSync(f, before + appsBlock + '\n\n' + uspAndDev.trim() + '\n' + after, 'utf8');
  moved++;
}
console.log('FERTIG: Startseiten neu sortiert: ' + moved + ' | datenschutz.html & privacy.html aktualisiert');
