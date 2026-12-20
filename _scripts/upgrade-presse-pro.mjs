import fs from 'node:fs';
let h = fs.readFileSync('presse.html', 'utf8');

// 1. Tabellen-CSS ergänzen
h = h.replace('</style>', `.cmp-table{width:100%;border-collapse:collapse;margin-top:14px;font-size:.92rem}.cmp-table th,.cmp-table td{padding:11px 14px;border-bottom:1px solid rgba(212,175,55,.22);text-align:left}.cmp-table th{color:var(--gold-light);background:rgba(212,175,55,.08)}.cmp-table td:last-child{color:var(--gold-light);font-weight:600}</style>`);

// 2. Kanzlei- & Whistleblower-Leuchttürme + Vergleichstabelle + Presse-FAQ einbauen
const highlightsBlock = `
<div class="grid">
  <article class="card">
    <div class="head-row"><h2>⚖️ Kanzlei- &amp; Behörden-Funktionen (NoCloud PDF)</h2><button type="button" class="copy-btn" onclick="navigator.clipboard.writeText(this.closest('article').innerText.replace('📋 Kopieren','').trim());this.textContent='✓ Kopiert!';setTimeout(()=>this.textContent='📋 Kopieren',1500)">📋 Kopieren</button></div>
    <ul>
      <li><strong>Bates-Nummerierung:</strong> Lückenlose, fortlaufende Akten-Stempelung für Gerichtsakten, Kanzleien und Prüfungen.</li>
      <li><strong>Echtes physisches Schwärzen:</strong> Sensible Inhalte werden unwiderruflich aus dem PDF-Datenstrom gelöscht, nicht nur übermalt.</li>
      <li><strong>Metadaten- &amp; Autoren-Cleaner:</strong> Entfernt versteckte Word-/Acrobat-Spuren vor dem Versand vertraulicher Verträge.</li>
      <li><strong>Heftrand &amp; Lochrand:</strong> Präziser Bundsteg für Druck, Bindung, Masterarbeiten und Behördenakten.</li>
    </ul>
  </article>
  <article class="card">
    <div class="head-row"><h2>🕵️ Datenschutz- &amp; Prüf-Tools (NoCloud Studio)</h2><button type="button" class="copy-btn" onclick="navigator.clipboard.writeText(this.closest('article').innerText.replace('📋 Kopieren','').trim());this.textContent='✓ Kopiert!';setTimeout(()=>this.textContent='📋 Kopieren',1500)">📋 Kopieren</button></div>
    <ul>
      <li><strong>EXIF- &amp; GPS-Metadaten-Entferner:</strong> Löscht Kameramodell, Aufnahmedatum und GPS-Koordinaten lokal aus Fotos.</li>
      <li><strong>Passwort-Studio &amp; Entropie-Check:</strong> Erzeugt kryptografisch sichere Passwörter und prüft die Bit-Entropie im Browser.</li>
      <li><strong>Datei-Hash &amp; Prüfsummen (SHA-256 / MD5):</strong> Verifiziert die Unversehrtheit von Downloads und Dokumenten lokal.</li>
      <li><strong>Vektorisierer, Screen- &amp; Voice-Recorder:</strong> SVG-Umwandlung sowie Bildschirm- und Sprachaufnahme ohne Installation.</li>
    </ul>
  </article>
</div>
<div class="card" style="margin-bottom:20px">
  <div class="head-row"><h2>📊 Vergleich: Klassische Cloud-Dienste vs. Aura NoCloud</h2><button type="button" class="copy-btn" onclick="navigator.clipboard.writeText(this.closest('.card').innerText.replace('📋 Kopieren','').trim());this.textContent='✓ Kopiert!';setTimeout(()=>this.textContent='📋 Kopieren',1500)">📋 Kopieren</button></div>
  <div style="overflow-x:auto"><table class="cmp-table">
    <thead><tr><th>Kriterium</th><th>Bekannte Cloud-Konverter</th><th>Aura NoCloud Suite</th></tr></thead>
    <tbody>
      <tr><td>Datei-Upload</td><td>100 % Upload auf fremde Server</td><td>0 Byte Upload – läuft lokal im Browser-RAM</td></tr>
      <tr><td>Datenschutz &amp; DSGVO</td><td>Risiko bei sensiblen Mandantendaten</td><td>Keine Weitergabe an Drittserver (On-Device)</td></tr>
      <tr><td>Dateigrößen-Limit</td><td>Oft strenge Paywall-Sperren (20–50 MB)</td><td>Keine künstliche Paywall (nur Gerätespeicher-Limit)</td></tr>
      <tr><td>Verarbeitungszeit</td><td>Upload + Warteschlange + Download</td><td>Sofortige Verarbeitung ohne Netzwerklatenz</td></tr>
      <tr><td>Preise</td><td>Teure Monatsabos (oft 120–240 €/Jahr)</td><td>Gratis-Basis + fairer, einmaliger Pro-Pass</td></tr>
      <tr><td>Offline-Fähigkeit</td><td>Ohne Internet unbrauchbar</td><td>Nach Zwischenspeicherung im Browser offline nutzbar</td></tr>
    </tbody>
  </table></div>
</div>
<div class="card" style="margin-bottom:20px">
  <h2>❓ Kompakt-FAQ für Redaktionen &amp; Tester</h2>
  <p><strong>Wie finanziert sich Aura Appworks ohne Datenverkauf und ohne Abos?</strong><br>Durch optionale, einmalige Pro-Pässe, dezente Bannerwerbung in der Basisversion sowie freiwillige Beiträge zur Kaffeekasse – ohne Investoren oder Werbetracker.</p>
  <p><strong>Dürfen Screenshots, Logos und Zitate frei verwendet werden?</strong><br>Ja. Sämtliche bereitgestellten Materialien dürfen für redaktionelle Berichterstattung, Tests, Videos und Rezensionen kostenfrei genutzt werden.</p>
  <p style="margin-bottom:0"><strong>Wie erhalten Tester Zugang zu den Pro-Funktionen?</strong><br>Redaktionen und Blogger schreiben einfach eine kurze Mail an <a href="mailto:aura-appworks@web.de" style="color:var(--gold-light);font-weight:700">aura-appworks@web.de</a> und erhalten zeitnah kostenlose Freischaltcodes.</p>
</div>`;

h = h.replace('<div class="card" style="margin-bottom:20px"><h2>📢 Fertige Vorlagen für YouTube, Foren &amp; Social Media</h2>', highlightsBlock + '<div class="card" style="margin-bottom:20px"><h2>📢 Fertige Vorlagen für YouTube, Foren &amp; Social Media</h2>');
fs.writeFileSync('presse.html', h, 'utf8');
console.log('✓ presse.html mit Kanzlei-Highlights, Vergleichstabelle & Presse-FAQ erweitert');
