import fs from 'node:fs';

let html = fs.readFileSync('presse.html', 'utf8');

// 1. Starre Zahlen durch zeitlose Formulierungen ersetzen
html = html.replace(/20\+ Android-Apps/g, 'Wachsende Android-Suite');
html = html.replace(/NoCloud PDF \(64 Tools\)/g, 'NoCloud PDF');
html = html.replace(/NoCloud Studio \(38 Tools\)/g, 'NoCloud Studio');
html = html.replace(/über 20 schlanke Android-Applikationen/g, 'ein stetig wachsendes Portfolio schlanker Android-Applikationen');
html = html.replace(/\(64 Werkzeuge\)/g, '');
html = html.replace(/\(38 Werkzeuge\)/g, '');
html = html.replace(/Gründung: 2027/g, 'Standort: Deutschland');

// 2. Zusätzliches CSS für Kopier-Buttons & Farbkarten einfügen
const extraCss = `
.copy-btn{padding:6px 13px;border-radius:999px;border:1px solid var(--border);background:rgba(212,175,55,.1);color:var(--gold-light);font-size:.82rem;font-weight:600;cursor:pointer}
.copy-btn:hover{background:rgba(212,175,55,.22)}
.head-row{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px}
.swatch-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-top:12px}
.swatch{border:1px solid var(--border);border-radius:14px;padding:12px;background:rgba(255,255,255,.02);cursor:pointer;text-align:left;color:var(--text)}
.swatch:hover{border-color:#f5d576}
.swatch-box{height:40px;border-radius:8px;border:1px solid rgba(255,255,255,.15);margin-bottom:8px}
`;
html = html.replace('</style>', extraCss + '</style>');

// 3. Copy-Buttons am Steckbrief & Zitat ergänzen
html = html.replace(
  '<h2>1-Minuten-Steckbrief (Copy &amp; Paste)</h2><p>',
  '<div class="head-row"><h2>1-Minuten-Steckbrief (Copy &amp; Paste)</h2><button type="button" class="copy-btn" data-copy="pitch-box">📋 Text kopieren</button></div><p id="pitch-box">'
);
html = html.replace(
  '<h2>Druckfähige Gründer-Zitate</h2><blockquote>',
  '<div class="head-row" style="margin-top:18px"><h2>Druckfähiges Gründer-Zitat</h2><button type="button" class="copy-btn" data-copy="quote-box">📋 Zitat kopieren</button></div><blockquote id="quote-box">'
);

// 4. Neue Sektionen für Datenschutz-Prüfer, Story-Ideen & Markenfarben vor dem Download-Block einfügen
const newSections = `
<div class="grid">
  <article class="card">
    <h2>🛡️ Für Datenschutz-Foren &amp; Sicherheitsprüfer</h2>
    <ul>
      <li><strong>0 Bytes Datei-Upload:</strong> Dokumente, Bilder und Texte werden lokal im RAM verarbeitet. Im Browser-Netzwerk-Tab (<code>F12 → Netzwerk</code>) ist jederzeit prüfbar, dass keine Nutzerdaten an Server gesendet werden.</li>
      <li><strong>Ehrliche Trennung:</strong> Die Dateiverarbeitung läuft offline; eine Internetverbindung wird nur für den Pro-Kauf (Google Play / Lizenzprüfung) sowie Werbung in der Gratis-Basis benötigt.</li>
      <li><strong>Architektur &amp; Werte:</strong> Alle Details unter <a href="technik-sicherheit.html" style="color:var(--gold-light);font-weight:700">Technik &amp; Sicherheit</a> sowie im <a href="manifest.html" style="color:var(--gold-light);font-weight:700">Manifest</a>.</li>
    </ul>
  </article>
  <article class="card">
    <h2>🎬 Themen-Ideen für Redaktionen &amp; YouTuber</h2>
    <ul>
      <li><strong>Datenschutz-Fokus:</strong> „Schluss mit Cloud-Zwang: Wie ein deutscher Entwickler PDF- &amp; Bild-Tools baut, bei denen keine Datei den Browser verlässt.“</li>
      <li><strong>Anti-Abo-Fokus:</strong> „Nie wieder monatliche Gebühren für PDF- &amp; Büro-Tools: Lokale Alternativen mit fairem Einmalkauf.“</li>
      <li><strong>Technik-Fokus:</strong> „WebAssembly statt Rechenzentrum: Warum moderne Browser heute komplexe Aufgaben direkt auf dem Gerät lösen.“</li>
    </ul>
  </article>
</div>
<div class="card" style="margin-bottom:20px">
  <div class="head-row"><h2>🎨 Markenfarben (Klick zum Kopieren)</h2><span style="color:var(--muted);font-size:.85rem">Für Artikel, Thumbnails &amp; Grafiken</span></div>
  <div class="swatch-grid">
    <button type="button" class="swatch" data-hex="#050505"><div class="swatch-box" style="background:#050505"></div><strong style="display:block;color:var(--gold-light)">AMOLED Schwarz</strong><span style="font-family:monospace;font-size:.84rem;color:var(--muted)">#050505</span></button>
    <button type="button" class="swatch" data-hex="#D4AF37"><div class="swatch-box" style="background:#D4AF37"></div><strong style="display:block;color:var(--gold-light)">Metallic Gold</strong><span style="font-family:monospace;font-size:.84rem;color:var(--muted)">#D4AF37</span></button>
    <button type="button" class="swatch" data-hex="#F7E7B4"><div class="swatch-box" style="background:#F7E7B4"></div><strong style="display:block;color:var(--gold-light)">Champagner</strong><span style="font-family:monospace;font-size:.84rem;color:var(--muted)">#F7E7B4</span></button>
    <button type="button" class="swatch" data-hex="#0E0D0A"><div class="swatch-box" style="background:#0E0D0A"></div><strong style="display:block;color:var(--gold-light)">Karten-Anthrazit</strong><span style="font-family:monospace;font-size:.84rem;color:var(--muted)">#0E0D0A</span></button>
  </div>
</div>
`;

html = html.replace('<div class="card"><h2>Logos &amp; Presse-Screenshots herunterladen</h2>', newSections + '<div class="card"><h2>Logos &amp; Presse-Screenshots herunterladen</h2>');

// 5. Kleines Browser-Skript für die Kopier-Buttons anhängen
const copyScript = `
<script>
document.querySelectorAll('[data-copy]').forEach(b=>{b.onclick=()=>{const t=document.getElementById(b.dataset.copy);if(t){navigator.clipboard.writeText(t.innerText.trim());const o=b.textContent;b.textContent='✓ Kopiert!';setTimeout(()=>b.textContent=o,1600)}}});
document.querySelectorAll('.swatch[data-hex]').forEach(s=>{s.onclick=()=>{const h=s.dataset.hex;navigator.clipboard.writeText(h);const l=s.querySelector('span');l.textContent=h+' ✓';setTimeout(()=>l.textContent=h,1600)}});
</script>
`;
html = html.replace('</body>', copyScript + '</body>');

fs.writeFileSync('presse.html', html, 'utf8');
console.log('✓ presse.html erfolgreich aktualisiert!');
