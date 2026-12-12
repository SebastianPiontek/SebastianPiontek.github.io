import fs from 'fs';

const NOCLOUD_URL = 'https://lovable.app';
let html = fs.readFileSync('index.html', 'utf8');

// 1. Play-Store-Links für beide neuen Apps auf die funktionierende Aura-Appworks-Store-Suche setzen
html = html.replace(/https:\/\/play\.google\.com\/store\/apps\/details\?id=de\.auraappworks\.precisionaudio/g, 'https://google.com');
html = html.replace(/https:\/\/play\.google\.com\/store\/apps\/details\?id=de\.auraappworks\.jsonbase64/g, 'https://google.com');

// 2. Edle AMOLED-Gold-Werbekarte für NoCloud PDF direkt unter den Apps einfügen
const promoBox = `
<section class="dev-profile" style="margin: 36px auto; border: 1px solid var(--gold-primary); justify-content: space-between; flex-wrap: wrap;">
  <div class="dev-text" style="flex: 1; min-width: 260px;">
    <div class="badge-group">
      <span class="dev-badge" data-i18n="nc_badge">🌐 Web-Plattform · 100 % Lokal im Browser</span>
      <span class="dev-badge">🛡️ Zero-Cloud</span>
    </div>
    <h2 data-i18n="nc_title" style="margin-top: 6px;">PDFs direkt im Browser bearbeiten? Entdecke NoCloud PDF</h2>
    <p data-i18n="nc_desc">Du suchst eine starke, kostenlose Website für deine Dokumente? Mit <strong>NoCloud PDF</strong> kannst du PDFs zusammenfügen, teilen, verkleinern, schwärzen und unterschreiben – 100 % lokal im Arbeitsspeicher ohne Cloud-Upload.</p>
  </div>
  <div style="flex-shrink: 0; align-self: center;">
    <a class="btn-store" data-i18n="nc_btn" href="${NOCLOUD_URL}" rel="noopener noreferrer" target="_blank" style="padding: 14px 26px; font-size: 0.95rem;">NoCloud PDF öffnen ➔</a>
  </div>
</section>
`;

if (!html.includes('data-i18n="nc_title"')) {
  html = html.replace('<section class="feedback-box" id="feedback">', `${promoBox}\n<section class="feedback-box" id="feedback">`);
}

// 3. Übersetzungen für DE & EN ergänzen
html = html.replace(
  '"nav_guides": "Ratgeber",',
  '"nav_guides": "Ratgeber",\n    "nc_badge": "🌐 Web-Plattform · 100 % Lokal im Browser",\n    "nc_title": "PDFs direkt im Browser bearbeiten? Entdecke NoCloud PDF",\n    "nc_desc": "Du suchst eine starke, kostenlose Website für deine Dokumente? Mit NoCloud PDF kannst du PDFs zusammenfügen, teilen, verkleinern, schwärzen und unterschreiben – 100 % lokal im Arbeitsspeicher ohne Cloud-Upload.",\n    "nc_btn": "NoCloud PDF öffnen ➔",'
);

html = html.replace(
  '"nav_guides": "Guides",',
  '"nav_guides": "Guides",\n    "nc_badge": "🌐 Web Platform · 100% Local in Browser",\n    "nc_title": "Edit PDFs Directly in Your Browser? Discover NoCloud PDF",\n    "nc_desc": "Looking for a powerful, free website for your documents? With NoCloud PDF you can merge, split, compress, redact, and sign PDFs – 100% locally in your browser memory with zero cloud uploads.",\n    "nc_btn": "Open NoCloud PDF ➔",'
);

fs.writeFileSync('index.html', html, 'utf8');
console.log('Play-Store-Links repariert und NoCloud-PDF-Werbekarte eingebaut!');
