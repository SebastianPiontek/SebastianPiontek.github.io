import fs from 'node:fs';
import path from 'node:path';

const TABS = {
  de: [
    ['technik-sicherheit.html', '🛡️ Technik &amp; Sicherheit ➔'],
    ['manifest.html', '📜 100 % Lokal &amp; Ohne Abo ➔'],
    ['presse.html', '📰 Presse &amp; Media Kit ➔']
  ],
  en: [
    ['en/technik-sicherheit.html', '🛡️ Tech &amp; Security ➔'],
    ['en/manifest.html', '📜 100% Local &amp; No Subscription ➔'],
    ['en/presse.html', '📰 Press &amp; Media Kit ➔']
  ],
  es: [
    ['en/technik-sicherheit.html', '🛡️ Tecnología y Seguridad ➔'],
    ['en/manifest.html', '📜 100 % Local y Sin Suscripción ➔'],
    ['en/presse.html', '📰 Prensa y Kit de Medios ➔']
  ],
  fr: [
    ['en/technik-sicherheit.html', '🛡️ Technique &amp; Sécurité ➔'],
    ['en/manifest.html', '📜 100 % Local &amp; Sans Abonnement ➔'],
    ['en/presse.html', '📰 Presse &amp; Kit Média ➔']
  ],
  hi: [
    ['en/technik-sicherheit.html', '🛡️ तकनीक और सुरक्षा ➔'],
    ['en/manifest.html', '📜 100% लोकल और बिना सब्सक्रिप्शन ➔'],
    ['en/presse.html', '📰 प्रेस और मीडिया किट ➔']
  ],
  it: [
    ['en/technik-sicherheit.html', '🛡️ Tecnica &amp; Sicurezza ➔'],
    ['en/manifest.html', '📜 100% Locale &amp; Senza Abbonamento ➔'],
    ['en/presse.html', '📰 Stampa &amp; Media Kit ➔']
  ],
  ja: [
    ['en/technik-sicherheit.html', '🛡️ 技術とセキュリティ ➔'],
    ['en/manifest.html', '📜 100%ローカル＆サブスクなし ➔'],
    ['en/presse.html', '📰 プレス＆メディアキット ➔']
  ],
  ko: [
    ['en/technik-sicherheit.html', '🛡️ 기술 및 보안 ➔'],
    ['en/manifest.html', '📜 100% 로컬 &amp; 구독 없음 ➔'],
    ['en/presse.html', '📰 보도자료 &amp; 미디어 키트 ➔']
  ],
  pl: [
    ['en/technik-sicherheit.html', '🛡️ Technologia i Bezpieczeństwo ➔'],
    ['en/manifest.html', '📜 100% Lokalnie i Bez Subskrypcji ➔'],
    ['en/presse.html', '📰 Prasa i Media Kit ➔']
  ],
  pt: [
    ['en/technik-sicherheit.html', '🛡️ Tecnologia e Segurança ➔'],
    ['en/manifest.html', '📜 100% Local e Sem Assinatura ➔'],
    ['en/presse.html', '📰 Imprensa e Media Kit ➔']
  ],
  ru: [
    ['en/technik-sicherheit.html', '🛡️ Технологии и безопасность ➔'],
    ['en/manifest.html', '📜 100% локально и без подписок ➔'],
    ['en/presse.html', '📰 Пресса и медиа-кит ➔']
  ],
  tr: [
    ['en/technik-sicherheit.html', '🛡️ Teknoloji ve Güvenlik ➔'],
    ['en/manifest.html', '📜 %100 Yerel ve Aboneliksiz ➔'],
    ['en/presse.html', '📰 Basın ve Medya Kiti ➔']
  ]
};

const PILL_CSS = `<style id="aura-hero-pills">
.hero-pills{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:22px auto 6px;max-width:880px}
.hero-pill{display:inline-flex;align-items:center;gap:8px;padding:11px 20px;border-radius:999px;background:rgba(18,16,12,.86);border:1px solid rgba(212,175,55,.58);color:#f7e7b4!important;-webkit-text-fill-color:#f7e7b4!important;text-decoration:none!important;font-size:.92rem;font-weight:600;box-shadow:inset 0 1px 0 rgba(252,246,186,.22),0 6px 18px rgba(0,0,0,.45);transition:transform .22s ease,border-color .22s ease,box-shadow .22s ease,background .22s ease}
.hero-pill:hover{transform:translateY(-3px);border-color:#f5d576;background:rgba(34,28,16,.95);box-shadow:0 10px 24px rgba(212,175,55,.28)}
</style>`;

const startFiles = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of startFiles) {
  if (!fs.existsSync(f)) continue;
  const isSub = f !== 'index.html';
  const lang = isSub ? f.split(/[\\/]/)[0] : 'de';
  const prefix = isSub ? '../' : '';
  let h = fs.readFileSync(f, 'utf8').replace(/<style id="aura-hero-pills">[\s\S]*?<\/style>\s*/g, '');
  h = h.replace('</head>', PILL_CSS + '\n</head>');

  const pillsHtml = '<div class="hero-pills" role="navigation" aria-label="Aura Pillars">' +
    TABS[lang].map(([href, label]) => `<a class="hero-pill" href="${prefix}${href}">${label}</a>`).join('') +
    '</div>';

  if (h.includes('<div class="hero-pills"')) {
    h = h.replace(/<div class="hero-pills"[\s\S]*?<\/div>/, pillsHtml);
  } else {
    h = h.replace(/<p data-i18n="hero_sub">[\s\S]*?<\/p>/, pillsHtml);
  }
  fs.writeFileSync(f, h, 'utf8');
}

function pageShell({ lang, title, desc, badge, h1, lead, body, homeHref, otherHref, otherLabel, privacyHref, privacyLabel, imprintHref, imprintLabel, termsHref, termsLabel, prefix }) {
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>${title} | Aura Appworks</title>
<meta name="description" content="${desc}"/>
<link rel="icon" href="${prefix}favicon.ico"/>
<style>
:root{--bg:#050505;--card:#0e0d0a;--gold:#d4af37;--gold-light:#f7e7b4;--text:#e6e1d6;--muted:#a9a192;--border:rgba(212,175,55,.42)}
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(circle at top,#191409 0%,#050505 55%);color:var(--text);font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.68}
.wrap{max-width:960px;margin:0 auto;padding:28px 20px 64px}
.topbar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 18px;border:1px solid var(--border);border-radius:18px;background:rgba(12,11,8,.88);margin-bottom:36px}
.brand{display:inline-flex;align-items:center;gap:10px;color:var(--gold-light);text-decoration:none;font-weight:700}
.brand img{width:34px;height:34px;border-radius:10px}
.top-actions{display:flex;gap:10px;flex-wrap:wrap}
.pill-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:999px;border:1px solid var(--border);color:var(--gold-light);text-decoration:none;font-size:.88rem;font-weight:600;transition:all .2s ease}
.pill-btn:hover{border-color:#f5d576;transform:translateY(-2px)}
.pill-gold{background:linear-gradient(135deg,#f6e299,#d4af37);color:#000!important;border:none;font-weight:700}
.hero{text-align:center;padding:18px 10px 30px}
.badge{display:inline-block;padding:6px 14px;border-radius:999px;border:1px solid var(--border);color:var(--gold-light);font-size:.82rem;margin-bottom:14px}
h1{font-size:clamp(1.9rem,4vw,2.8rem);line-height:1.18;margin:0 0 14px;background:linear-gradient(135deg,#fff3c4,#d4af37);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.lead{max-width:740px;margin:0 auto;color:var(--muted);font-size:1.05rem}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:18px;margin:28px 0}
.card{background:var(--card);border:1px solid var(--border);border-radius:20px;padding:24px;box-shadow:inset 0 1px 0 rgba(252,246,186,.18),0 8px 24px rgba(0,0,0,.5)}
.card h2,.card h3{margin:0 0 10px;color:var(--gold-light);font-size:1.2rem}
.card p,.card li{color:var(--text);font-size:.95rem}
.card ul{padding-left:18px;margin:8px 0 0}
.tag-row{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
.tag{padding:5px 12px;border-radius:999px;border:1px solid var(--border);font-size:.82rem;color:var(--gold-light);background:rgba(212,175,55,.08)}
blockquote{margin:14px 0;padding:14px 18px;border-left:3px solid var(--gold);background:rgba(212,175,55,.06);border-radius:0 12px 12px 0;color:var(--gold-light);font-style:italic}
.dl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-top:14px}
.dl-item{display:flex;flex-direction:column;justify-content:space-between;gap:10px;padding:14px;border:1px solid var(--border);border-radius:14px;background:rgba(255,255,255,.02)}
.dl-item img{width:100%;height:120px;object-fit:contain;border-radius:8px;background:#000}
footer{margin-top:48px;padding-top:22px;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;color:var(--muted);font-size:.86rem}
footer a{color:var(--gold-light);text-decoration:none}
</style>
</head>
<body>
<div class="wrap">
  <header class="topbar">
    <a class="brand" href="${homeHref}"><img src="${prefix}Bilder-Fotos/Aura-Appworks.webp" alt="Aura Appworks"/><span>Aura Appworks</span></a>
    <nav class="top-actions">
      <a class="pill-btn" href="${otherHref}">${otherLabel}</a>
      <a class="pill-btn pill-gold" href="${homeHref}">← ${lang === 'de' ? 'Zur Startseite' : 'Back to Home'}</a>
    </nav>
  </header>
  <section class="hero">
    <span class="badge">${badge}</span>
    <h1>${h1}</h1>
    <p class="lead">${lead}</p>
  </section>
  ${body}
  <footer>
    <span>© 2027 Aura Appworks · Sebastian Piontek</span>
    <div style="display:flex;gap:14px;flex-wrap:wrap">
      <a href="${prefix}technik-sicherheit.html">${lang === 'de' ? 'Technik & Sicherheit' : 'Tech & Security'}</a>
      <a href="${prefix}manifest.html">${lang === 'de' ? 'Manifest' : 'Manifesto'}</a>
      <a href="${prefix}presse.html">${lang === 'de' ? 'Presse & Media Kit' : 'Press & Media Kit'}</a>
      <a href="${privacyHref}">${privacyLabel}</a>
      <a href="${termsHref}">${termsLabel}</a>
      <a href="${imprintHref}">${imprintLabel}</a>
    </div>
  </footer>
</div>
</body>
</html>`;
}

// 1. Technik & Sicherheit (DE + EN)
fs.writeFileSync('technik-sicherheit.html', pageShell({
  lang: 'de',
  title: 'Technik & Sicherheit – Lokale Verarbeitung ohne Datei-Upload',
  desc: 'Wie Aura Appworks, NoCloud PDF und NoCloud Studio Dokumente, Bilder und Sprachaufnahmen direkt auf deinem Gerät verarbeiten – ohne Benutzerkonto und ohne Cloud-Upload.',
  badge: '🛡️ Technik & Sicherheitsarchitektur',
  h1: 'Deine Dateien gehören dir – nicht einem fremden Server.',
  lead: 'Ob PDF-Vertrag, Ausweisfoto, Sprachmemo oder Messwert: Unterstützte Werkzeuge von Aura Appworks verarbeiten deine Inhalte direkt auf deinem Smartphone oder lokal im Arbeitsspeicher deines Browsers.',
  prefix: '',
  homeHref: 'index.html',
  otherHref: 'en/technik-sicherheit.html',
  otherLabel: '🌐 English',
  privacyHref: 'datenschutz.html',
  privacyLabel: 'Datenschutz',
  termsHref: 'nutzungsbedingungen.html',
  termsLabel: 'Nutzungsbedingungen',
  imprintHref: 'impressum.html',
  imprintLabel: 'Impressum',
body: `
0 Bytes Datei-Upload an Verarbeitungsserver
Kein Benutzerkonto
WebAssembly & On-Device-Engines
DSGVO-orientierte Architektur
1. Wie lokale Verarbeitung funktioniert
Bei klassischen Online-Konvertern lädst du deine Datei zunächst auf einen fremden Server hoch. Bei NoCloud PDF und NoCloud Studio läuft die eigentliche Rechenarbeit über moderne Browser-Technologien (JavaScript, WebAssembly, lokale Worker) direkt auf deinem eigenen Endgerät – selbst im Flugmodus, sobald die Seite geladen ist.
2. Was Aura bewusst nicht verlangt
• Kein Benutzerkonto und keine Zwangsregistrierung
• Kein Cloud-Speicher für deine PDFs, Bilder oder Audio-Dateien
• Keine Weitergabe von Dokumenteninhalten an externe KI- oder Konvertierungsserver
3. Transparenz bei Berechtigungen & Netzverbindungen
Berechtigungen wie Kamera (für Scanner/OCR) oder Mikrofon (für Dezibel-Messung und Diktiergerät) werden ausschließlich auf deine aktive Aktion hin genutzt. Einzelne Komfortfunktionen wie EZB-Wechselkurse, NetSpeed-Tests, optionale OPDS-Kataloge, der manuelle Cover-Abruf (Libretro) oder Werbeanzeigen auf den Web-Plattformen bauen nur dann gezielt eine Netzverbindung auf, wenn du sie nutzt bzw. zustimmst.
4. Praxisbeispiele aus dem Alltag
• Bewerbungsmappe & Verträge: PDFs zusammenfügen, schwärzen oder signieren, ohne vertrauliche Unterlagen aus der Hand zu geben.
• Ausweiskopien & Belege: Bilder lokal zuschneiden, komprimieren oder Metadaten (EXIF) entfernen.
• Vertrauliche Sprachnotizen: Lokale Aufnahme mit PIN-geschütztem Privatbereich direkt in der Android-Sandbox.
Alle technischen Details nach App & Plattform
In unserer ausführlichen Datenschutzerklärung findest du jede Berechtigung und jede optionale Netzverbindung einzeln aufgeschlüsselt.
Zur ausführlichen Datenschutzerklärung ➔
`
}), 'utf8');
fs.writeFileSync('en/technik-sicherheit.html', pageShell({
lang: 'en',
title: 'Tech & Security – Local Processing Without File Uploads',
desc: 'How Aura Appworks, NoCloud PDF, and NoCloud Studio process documents, images, and voice recordings directly on your device without accounts or cloud uploads.',
badge: '🛡️ Engineering & Security Architecture',
h1: 'Your files belong to you – not to a remote server.',
lead: 'Whether PDF contracts, ID scans, voice memos, or acoustic measurements: Aura Appworks tools process your files directly on your smartphone or locally inside your browser memory.',
prefix: '../',
homeHref: '../index.html',
otherHref: '../technik-sicherheit.html',
otherLabel: '🇩🇪 Deutsch',
privacyHref: '../privacy.html',
privacyLabel: 'Privacy Policy',
termsHref: 'nutzungsbedingungen.html',
termsLabel: 'Terms of Use',
imprintHref: '../imprint.html',
imprintLabel: 'Imprint',
body: `
0 Bytes Uploaded to Processing Servers
No Account Required
WebAssembly & On-Device Engines
Privacy-by-Design



1. How Local Processing Works
Traditional online converters require uploading your files to external servers first. In NoCloud PDF and NoCloud Studio, processing happens directly on your device using modern browser technologies (JavaScript, WebAssembly, local workers) – even offline once loaded.
2. What Aura Deliberately Never Requires
• No user accounts or forced sign-ups
• No cloud storage of your PDFs, photos, or audio recordings
• No forwarding of document contents to external conversion servers
3. Full Transparency on Permissions & Connections
Permissions such as Camera (scanner/OCR) or Microphone (decibel meter and voice recorder) are triggered solely by your explicit action. Specific optional features like daily ECB exchange rates, NetSpeed tests, optional OPDS catalogs, manual cover retrieval (Libretro), or consented web ads only connect when explicitly used.
4. Real-World Everyday Scenarios
• Job Applications & Contracts: Merge, redact, or sign PDFs without handing sensitive records to third parties.
• ID Scans & Receipts: Crop, compress, or strip EXIF metadata locally.
• Confidential Voice Notes: Local recording with a PIN-protected private vault inside the Android sandbox.
Every App & Permission Documented in Detail
Our full Privacy Policy lists every single permission and optional network connection transparently.
Read Full Privacy Policy ➔
`
}), 'utf8');
// 2. Das Aura-Manifest (DE + EN)
fs.writeFileSync('manifest.html', pageShell({
lang: 'de',
title: 'Das Aura-Manifest – 100 % Lokal & Ohne Abofallen',
desc: 'Warum Aura Appworks auf ehrliche Softwareentwicklung aus Deutschland, faire Einmalkäufe und lokale Verarbeitung statt Abo-Zwang setzt.',
badge: '📜 Haltung & Grundsätze',
h1: 'Software für die Ewigkeit – statt Abofallen für jeden Handgriff.',
lead: 'Warum sollte ein PDF-Werkzeug, ein Scanner oder ein Taschenrechner jeden Monat 4,99 € kosten und deine Dateien in die Cloud schicken? Aura Appworks geht bewusst den entgegengesetzten Weg.',
prefix: '',
homeHref: 'index.html',
otherHref: 'en/manifest.html',
otherLabel: '🌐 English',
privacyHref: 'datenschutz.html',
privacyLabel: 'Datenschutz',
termsHref: 'nutzungsbedingungen.html',
termsLabel: 'Nutzungsbedingungen',
imprintHref: 'impressum.html',
imprintLabel: 'Impressum',
body: `
Apps ohne Abo
Einmalkauf (Lifetime)
Unabhängige Manufaktur
Transparente Preise



1. Alltag erleichtern statt Nutzer überwachen
Gute Werkzeuge erledigen ihre Aufgabe schnell, zuverlässig und leise im Hintergrund – ohne Nutzerprofile anzulegen oder Verhalten über Dutzende Tracker auszuwerten.
2. Kostenfreie Basis & fairer Einmalkauf
Jede App und jede Web-Plattform bietet eine voll nutzbare Basisversion. Wer erweiterte Profi-Funktionen oder komplette Werbefreiheit wünscht, schaltet sie einmalig frei – ohne versteckte Verlängerungen.
3. Schlanke Oberflächen ohne Ballast
Kein künstlicher Account-Zwang, keine überladenen Menüs und kein unnötiger Datenmüll. Du öffnest das Werkzeug, erledigst deine Aufgabe in Sekunden und bist fertig.
4. Ehrliche Kommunikation
Wir versprechen nur das, was technisch belegbar ist. Wo lokale Verarbeitung möglich ist, läuft sie zu 100 % auf deinem Gerät – und wo eine Funktion das Internet nutzt, steht es offen und verständlich dabei.
Überzeugt von ehrlicher Software?
Entdecke alle 23 Android-Applikationen sowie NoCloud PDF (64 Tools) und NoCloud Studio (38 Tools) direkt auf der Startseite.
Zu allen Apps & Web-Tools ➔
`
}), 'utf8');
fs.writeFileSync('en/manifest.html', pageShell({
lang: 'en',
title: 'The Aura Manifesto – 100% Local & Subscription-Free',
desc: 'Why Aura Appworks builds honest software from Germany with fair one-time purchases and local processing instead of subscription traps.',
badge: '📜 Principles & Philosophy',
h1: 'Software built to last – instead of subscriptions for everyday tasks.',
lead: 'Why should a PDF editor, document scanner, or calculator cost $4.99 every single month while uploading your private files to the cloud? Aura Appworks takes the opposite approach.',
prefix: '../',
homeHref: '../index.html',
otherHref: '../manifest.html',
otherLabel: '🇩🇪 Deutsch',
privacyHref: '../privacy.html',
privacyLabel: 'Privacy Policy',
termsHref: 'nutzungsbedingungen.html',
termsLabel: 'Terms of Use',
imprintHref: '../imprint.html',
imprintLabel: 'Imprint',
body: `
No Subscription Traps
One-Time Lifetime Pass
Independent Studio
Transparent Pricing



1. Assist Users, Never Surveil Them
Great tools do their job quickly, accurately, and quietly – without building behavioral profiles or embedding invasive ad trackers.
2. Free Base Versions & Fair One-Time Upgrades
Every app and web suite includes a genuinely useful free tier. If you want advanced pro features or an ad-free experience, you unlock it once – with zero recurring billing.
3. Lean Interfaces Without Bloat
No forced account creation, no cluttered menus, and no unnecessary background bloat. Open the tool, finish your task in seconds, and move on.
4. Honest Communication
We only claim what is technically verifiable. Wherever local processing is possible, it runs 100% on your device – and whenever an optional feature uses the network, it is clearly documented.
Ready to Try Honest Software?
Explore all 23 Android apps alongside NoCloud PDF (64 tools) and NoCloud Studio (38 tools) on our main page.
Explore All Apps & Web Tools ➔
`
}), 'utf8');
// 3. Presse & Media Kit (DE + EN)
const pressAssetsDe = [
['Bilder-Fotos/Aura-Appworks.webp', 'Offizielles Marken-Logo (AMOLED Gold)'],
['Bilder-Fotos/screens/qr-scanner-1.webp', 'Screenshot: Aura QR & Barcode Scanner'],
['Bilder-Fotos/screens/kompass-1.webp', 'Screenshot: Aura Kompass Pro'],
['Bilder-Fotos/screens/dezibel-1.webp', 'Screenshot: Aura Dezibel Pro']
].filter(([rel]) => fs.existsSync(rel));
fs.writeFileSync('presse.html', pageShell({
lang: 'de',
title: 'Presse & Media Kit – Fakten, Zitate, Logos & Screenshots',
desc: 'Offizielles Pressematerial von Aura Appworks: 1-Minuten-Steckbrief, Gründer-Zitate, Logos, App-Screenshots und Pressekontakt.',
badge: '📰 Presse & Media Kit',
h1: 'Presse & Media Kit für Redaktionen, Blogger & Tester.',
lead: 'Alle Kernaussagen, Zahlen, druckfähigen Zitate sowie Logos und Screenshots von Aura Appworks, NoCloud PDF und NoCloud Studio auf einen Blick.',
prefix: '',
homeHref: 'index.html',
otherHref: 'en/presse.html',
otherLabel: '🌐 English',
privacyHref: 'datenschutz.html',
privacyLabel: 'Datenschutz',
termsHref: 'nutzungsbedingungen.html',
termsLabel: 'Nutzungsbedingungen',
imprintHref: 'impressum.html',
imprintLabel: 'Impressum',
body: `
Gründung: 2027
Standort: Deutschland
23 Android-Apps
NoCloud PDF (64 Tools)
NoCloud Studio (38 Tools)



1-Minuten-Steckbrief (Copy & Paste)
Aura Appworks ist eine unabhängige deutsche Software- und App-Manufaktur von Sebastian Piontek (Start 2027). Das Portfolio umfasst 23 schlanke Android-Applikationen sowie die beiden browserbasierten Plattformen NoCloud PDF (64 Werkzeuge) und NoCloud Studio (38 Werkzeuge). Alle Produkte setzen auf lokale On-Device-Verarbeitung ohne Datei-Upload, frei nutzbare Basisversionen und faire Einmalkäufe statt Abofallen.
Druckfähige Gründer-Zitate
„Warum soll ein Nutzer für alltägliche PDF- oder Bild-Aufgaben ein monatliches Abo abschließen und seine privaten Dokumente auf fremde Server hochladen? Moderne Smartphones und Browser sind stark genug, das zu 100 % lokal zu erledigen.“
— Sebastian Piontek, Gründer von Aura Appworks
Produktübersicht
• 23 Android-Apps: Von E-Book Reader, Diktiergerät & OCR-Vorleser bis zu Dezibel-Messer, Kompass Pro und Retro-Konsolen-Tools.
• NoCloud PDF (64 Tools): PDFs zusammenfügen, teilen, komprimieren, schwärzen, signieren und per OCR durchsuchbar machen – direkt im Browser.
• NoCloud Studio (38 Tools): Bilder, Audio, Video, Archive und Entwickler-Formate lokal im Browser bearbeiten.
Nutzungsrechte & Pressekontakt
Markennamen, Logos und Screenshots von Aura Appworks dürfen im Rahmen redaktioneller Berichterstattung, App-Reviews und Tests kostenfrei und unverändert verwendet werden.
Pressekontakt:
aura-appworks@web.de
Logos & Presse-Screenshots herunterladen

${pressAssetsDe.map(([rel, label]) => <div class="dl-item"><img src="${rel}" alt="${label}"/><strong style="font-size:.86rem;color:var(--gold-light)">${label}</strong><a class="pill-btn" href="${rel}" download>⬇ Herunterladen</a></div>).join('')}

`
}), 'utf8');
fs.writeFileSync('en/presse.html', pageShell({
lang: 'en',
title: 'Press & Media Kit – Fact Sheet, Quotes, Logos & Screenshots',
desc: 'Official Aura Appworks press resources: 1-minute fact sheet, founder quotes, brand logos, app screenshots, and media contact.',
badge: '📰 Press & Media Kit',
h1: 'Press & Media Kit for Journalists, Bloggers & Reviewers.',
lead: 'Key facts, numbers, ready-to-quote founder statements, logos, and screenshots for Aura Appworks, NoCloud PDF, and NoCloud Studio.',
prefix: '../',
homeHref: '../index.html',
otherHref: '../presse.html',
otherLabel: '🇩🇪 Deutsch',
privacyHref: '../privacy.html',
privacyLabel: 'Privacy Policy',
termsHref: 'nutzungsbedingungen.html',
termsLabel: 'Terms of Use',
imprintHref: '../imprint.html',
imprintLabel: 'Imprint',
body: `
Founded: 2027
Based in Germany
23 Android Apps
NoCloud PDF (64 Tools)
NoCloud Studio (38 Tools)



1-Minute Fact Sheet (Ready to Use)
Aura Appworks is an independent German software and app studio founded by Sebastian Piontek (launching 2027). Its portfolio spans 23 lean Android applications alongside two browser-based suites: NoCloud PDF (64 tools) and NoCloud Studio (38 tools). Every product focuses on local on-device processing without file uploads, free base tiers, and fair one-time purchases instead of subscriptions.
Ready-to-Publish Founder Quote
“Why should anyone pay a monthly subscription and upload private documents to remote servers just to edit a PDF or convert an image? Modern smartphones and browsers are fast enough to handle all of this 100% locally.”
— Sebastian Piontek, Founder of Aura Appworks
Product Overview
• 23 Android Apps: Ranging from E-Book Reader, Voice Recorder & OCR Reader to Decibel Meter, Compass Pro, and Retro Console utilities.
• NoCloud PDF (64 Tools): Merge, split, compress, redact, sign, and OCR PDFs directly inside the browser.
• NoCloud Studio (38 Tools): Process images, audio, video, archives, and developer formats locally in the browser.
Media Usage Rights & Contact
Aura Appworks brand names, logos, and screenshots may be used free of charge and unaltered for editorial coverage, app reviews, and product comparisons.
Media Contact:
aura-appworks@web.de
Download Logos & Press Screenshots

${pressAssetsDe.map(([rel, label]) => <div class="dl-item"><img src="../${rel}" alt="${label}"/><strong style="font-size:.86rem;color:var(--gold-light)">${label}</strong><a class="pill-btn" href="../${rel}" download>⬇ Download</a></div>).join('')}

`
}), 'utf8');
// 4. Neue 6 Seiten in sitemap.xml aufnehmen
if (fs.existsSync('sitemap.xml')) {
let sm = fs.readFileSync('sitemap.xml', 'utf8');
const newUrls = [
'technik-sicherheit.html', 'manifest.html', 'presse.html',
'en/technik-sicherheit.html', 'en/manifest.html', 'en/presse.html'
].map(u =>   <url><loc>https://github.io{u}</loc><lastmod>2027-01-01</lastmod></url>)
.filter(tag => !sm.includes(tag));
if (newUrls.length) {
sm = sm.replace('', newUrls.join('\n') + '\n');
fs.writeFileSync('sitemap.xml', sm, 'utf8');
}
}
console.log('FERTIG: 3 neue Seiten (DE + EN), Hero-Tabs auf allen 12 Startseiten & sitemap.xml aktualisiert');
