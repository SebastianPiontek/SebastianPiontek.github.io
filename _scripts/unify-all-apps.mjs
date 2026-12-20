import fs from 'node:fs';
import path from 'node:path';

// 1. Paket-IDs für alle 23 Apps (hier bei Bedarf einzelne IDs anpassen!)
const PACKAGE_IDS = {
  'pdf-scanner': 'de.auraappworks.pdfscanner',
  'qr-scanner': 'de.auraappworks.qrscanner',
  'note-pro': 'de.auraappworks.notepro',
  'waehrungsrechner': 'de.auraappworks.waehrungsrechner',
  'image-converter': 'de.auraappworks.imageconverter',
  'ebook-pro': 'de.auraappworks.ebookpro',
  'rechner-pro': 'de.auraappworks.rechnerpro',
  'dezibel-pro': 'de.auraappworks.dezibelpro',
  'kompass-pro': 'de.auraappworks.kompasspro',
  'net-speed': 'de.auraappworks.netspeed',
  'device-info': 'de.auraappworks.deviceinfo',
  'clean-space': 'de.auraappworks.cleanspace',
  'zip-extractor': 'de.auraappworks.zipextractor',
  'precision-audio': 'de.auraappworks.precisionaudio',
  'json-base64': 'de.auraappworks.jsonbase64',
  'iq-test': 'de.auraappworks.iqtest',
  'einstellungstrainer': 'de.auraappworks.einstellungstrainer',
  'diktiergeraet': 'de.auraappworks.diktiergeraet',
  'textvorleser-ocr': 'de.auraappworks.textvorleserocr',
  'cd-emulator-pro': 'de.auraappworks.cdemulatorpro',
  'handheld-pocket-pro': 'de.auraappworks.handheldpocketpro',
  'retro-emulator': 'de.auraappworks.retroemulator',
  'wissensquiz-pro': 'de.auraappworks.wissensquizpro'
};

const PLAY_SVG = '<svg fill="currentColor" height="18" viewBox="0 0 24 24" width="18" style="vertical-align:-3px;margin-right:8px;"><path d="M3.609 1.814L13.792 12 3.61 22.186c-.328-.277-.523-.69-.523-1.157V2.971c0-.467.195-.88.522-1.157zM15.207 13.414l2.457 2.457-11.45 6.467 8.993-8.924zm0-2.828L6.214 1.662l11.45 6.467-2.457 2.457zm1.414 1.414l3.197 1.808c.783.443.783 1.168 0 1.611l-3.197 1.808-2.283-2.283 2.283-2.544z"></path></svg>';

// 2. Kompass-Pro als Design-Vorlage laden und PDF-Scanner auf exakt dieses Design umbauen
const kompassHtml = fs.readFileSync('apps/kompass-pro.html', 'utf8');
const pdfOld = fs.readFileSync('apps/pdf-scanner.html', 'utf8');

const kompassStyle = (kompassHtml.match(/<style>[\s\S]*?<\/style>/i) || [''])[0];
const pdfHreflangs = (pdfOld.match(/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi) || []).join('\n');

// Feature-Karten, Tabelle & FAQs aus dem alten PDF-Scanner übernehmen
const pdfCards = [...pdfOld.matchAll(/<div class="card">([\s\S]*?)<\/div>\s*(?=<!--|<\/div>\s*<\/section>)/gi)]
  .map(m => `<article class="feat-card">${m[1]}</article>`)
  .join('\n');

const pdfTable = (pdfOld.match(/<table class="specs-table">([\s\S]*?)<\/table>/i) || ['', ''])[1];

const pdfFaqs = [...pdfOld.matchAll(/<div class="faq-item">\s*<div class="faq-q">([\s\S]*?)<\/div>\s*<div class="faq-a">([\s\S]*?)<\/div>\s*<\/div>/gi)]
  .map(m => `<div class="faq-item"><h3>${m[1].trim()}</h3><p>${m[2].trim()}</p></div>`)
  .join('\n');

const newPdfScanner = `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Aura PDF Scanner &amp; Konverter Pro – Mobiles Dokumenten-Studio für Android | Aura Appworks</title>
<meta content="Das mobile Dokumenten-Studio für Android: 5 Scan-Modi, 2-in-1 Ausweis-Scan, lokale OCR-Texterkennung, durchsuchbare PDFs, Mergen, Splitten, Tintensparer, Passwortschutz und biometrischer Tresor. 100% lokal." name="description"/>
${kompassStyle}
${pdfHreflangs}
</head>
<body>
<header>
<div class="nav-wrap">
<a href="../index.html#apps">← Zurück zur Übersicht</a>
<a class="brand" href="../index.html">AURA APPWORKS</a>
</div>
</header>
<main>
<section class="hero">
<div class="hero-top">
<img alt="Aura PDF Scanner &amp; Konverter Pro App Icon" class="hero-icon" src="../Bilder-Fotos/Aura%20PDF%20Scanner.webp"/>
<div>
<span class="badge">Büro &amp; Dokumente · v1.0 Pro</span>
<h1>Aura PDF Scanner &amp; Konverter Pro</h1>
</div>
</div>
<p class="lead">
Dein mobiles Büro für die Hosentasche. 5 Scan-Modi mit automatischer Kantenkorrektur, 2-in-1 Ausweis-Scan, lokale OCR-Texterkennung, durchsuchbare PDFs, Mergen, Splitten, Tintensparer und biometrischer Tresor. 100 % lokal ohne Cloud-Zwang.
</p>
<div class="btn-row">
<a href="https://google.com" target="_blank" rel="noopener noreferrer" class="btn btn-gold">${PLAY_SVG}Im Google Play Store laden</a>
<a href="../index.html#apps" class="btn btn-outline">🌐 Auf Hauptseite ansehen</a>
<a href="#funktionen" class="btn btn-outline">Funktionen entdecken</a>
</div>
<div class="checks">
<div>✓ 5 Scan-Modi &amp; Kantenkorrektur</div>
<div>✓ 2-in-1 Ausweis-Scan &amp; Schwärzen</div>
<div>✓ Lokale OCR ohne Cloud-Upload</div>
<div>✓ Biometrischer Dokumenten-Tresor</div>
</div>
</section>

<div class="sec-head" id="funktionen">
<h2>Dokumenten-Management in Perfektion</h2>
<p>Entwickelt für Selbstständige, Studenten, Geschäftsreisende und alle, die Verträge, Belege und Ausweise vertraulich digitalisieren wollen.</p>
</div>
<div class="grid-6">
${pdfCards}
</div>

<div class="sec-head">
<h2>Technische Exzellenz</h2>
<p>Entwickelt für maximale OCR-Präzision, akkuschonenden AMOLED-Betrieb und 100 % Offline-Zuverlässigkeit.</p>
</div>
<table>
${pdfTable}
</table>

<div class="sec-head">
<h2>Häufig gestellte Fragen</h2>
<p>Alles, was du über Aura PDF Scanner &amp; Konverter Pro wissen musst.</p>
</div>
${pdfFaqs}

<div class="guide-banner">
<div>
<strong style="color: var(--gold-light); display: block; margin-bottom: 4px;">📖 Passender Praxis-Ratgeber</strong>
<span style="color: var(--muted); font-size: 0.92rem;">Verträge, Ausweise &amp; Zeugnisse offline als durchsuchbares PDF scannen</span>
</div>
<a href="../ratgeber/vertraege-als-pdf-scannen.html" class="btn btn-gold">Ratgeber lesen →</a>
</div>
</main>
<footer>
<div>© 2027 Aura Appworks · Inhaber: Sebastian Piontek</div>
<div class="footer-links">
<a href="../index.html">Startseite</a>
<a href="../impressum.html">Impressum</a>
<a href="../datenschutz.html">Datenschutz</a>
<a href="mailto:support@aura-appworks.de">Kontakt</a>
</div>
</footer>
</body>
</html>`;

fs.writeFileSync('apps/pdf-scanner.html', newPdfScanner, 'utf8');
console.log('✓ apps/pdf-scanner.html auf Kompass-Design & Ratgeber-Banner aktualisiert');

// 3. Alle 23 deutschen App-Seiten mit dem echten Google-Play-Button ausstatten
let deCount = 0;
for (const file of fs.readdirSync('apps').filter(f => f.endsWith('.html'))) {
  const slug = file.replace('.html', '');
  const pkg = PACKAGE_IDS[slug] || `de.auraappworks.${slug.replace(/-/g, '')}`;
  const playUrl = `https://google.com{pkg}`;
  const playBtn = `<a href="${playUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold">${PLAY_SVG}Im Google Play Store laden</a>`;

  let html = fs.readFileSync(path.join('apps', file), 'utf8');
  html = html.replace(/<span[^>]*class="[^"]*btn-store-soon[^"]*"[^>]*>[\s\S]*?<\/span>/gi, playBtn);
  html = html.replace(/<span[^>]*>\s*⏳?\s*Demnächst[^<]*<\/span>/gi, playBtn);
  fs.writeFileSync(path.join('apps', file), html, 'utf8');
  deCount++;
}
console.log(`✓ ${deCount} deutsche App-Seiten mit echten Play-Store-Links ausgestattet`);

// 4. Englische App-Seiten (en/apps/*.html) ebenfalls mit echten Paket-IDs verknüpfen
let enCount = 0;
for (const file of fs.readdirSync('en/apps').filter(f => f.endsWith('.html'))) {
  const slug = file.replace('.html', '');
  const pkg = PACKAGE_IDS[slug] || `de.auraappworks.${slug.replace(/-/g, '')}`;
  const playUrl = `https://google.com{pkg}`;
  const playBtn = `<a href="${playUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold">${PLAY_SVG}Get it on Google Play</a>`;

  let html = fs.readFileSync(path.join('en/apps', file), 'utf8');
  html = html.replace(/<a[^>]*href="https:\/\/play\.google\.com[^"]*"[^>]*>[\s\S]*?<\/a>/gi, playBtn);
  html = html.replace(/<span[^>]*class="[^"]*btn-store-soon[^"]*"[^>]*>[\s\S]*?<\/span>/gi, playBtn);
  fs.writeFileSync(path.join('en/apps', file), html, 'utf8');
  enCount++;
}
console.log(`✓ ${enCount} englische App-Seiten mit echten Play-Store-Links ausgestattet`);
