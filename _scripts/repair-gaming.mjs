import fs from 'node:fs';
import path from 'node:path';

const GAMING = ['handheld-pocket-pro', 'retro-emulator', 'cd-emulator-pro', 'wissensquiz-pro'];

const PLAY_SVG = '<svg fill="currentColor" height="18" viewBox="0 0 24 24" width="18" style="vertical-align:-3px;margin-right:8px;"><path d="M3.609 1.814L13.792 12 3.61 22.186c-.328-.277-.523-.69-.523-1.157V2.971c0-.467.195-.88.522-1.157zM15.207 13.414l2.457 2.457-11.45 6.467 8.993-8.924zm0-2.828L6.214 1.662l11.45 6.467-2.457 2.457zm1.414 1.414l3.197 1.808c.783.443.783 1.168 0 1.611l-3.197 1.808-2.283-2.283 2.283-2.544z"></path></svg>';

const PKG = {
  'handheld-pocket-pro': 'de.auraappworks.handheldpocketpro',
  'retro-emulator': 'de.auraappworks.retroemulator',
  'cd-emulator-pro': 'de.auraappworks.cdemulatorpro',
  'wissensquiz-pro': 'de.auraappworks.wissensquizpro'
};

for (const base of ['apps', 'en/apps']) {
  const isEn = base.startsWith('en/');
  const tpl = fs.readFileSync(path.join(base, 'kompass-pro.html'), 'utf8');
  const styleBlock = (tpl.match(/<style>[\s\S]*?<\/style>/i) || [''])[0];

  for (const slug of GAMING) {
    const file = path.join(base, slug + '.html');
    if (!fs.existsSync(file)) continue;
    const old = fs.readFileSync(file, 'utf8');

    const title = (old.match(/<title>([\s\S]*?)<\/title>/i) || ['', slug])[1];
    const desc = (old.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i) || ['', ''])[1];
    const hreflangs = (old.match(/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi) || []).join('\n');
    const icon = (old.match(/<img[^>]+class="hero-icon"[^>]+src="([^"]*)"/i) || ['', `../Bilder-Fotos/${slug}.webp`])[1];
    const badge = (old.match(/<span class="badge">([\s\S]*?)<\/span>/i) || ['', 'Gaming'])[1];
    const h1 = (old.match(/<h1>([\s\S]*?)<\/h1>/i) || ['', slug])[1];
    const lead = (old.match(/<p class="lead">([\s\S]*?)<\/p>/i) || ['', ''])[1];

    // 4 Checks sauber extrahieren
    const checksRaw = (old.match(/<div class="checks">([\s\S]*?)<\/div>/i) || ['', ''])[1];
    const checks = [...checksRaw.matchAll(/<(?:span|div)>([\s\S]*?)<\/(?:span|div)>/gi)]
      .map(m => `<div>${m[1].trim()}</div>`).join('\n');

    // 6 Feature-Karten sauber mit schließendem </article> extrahieren
    const featParts = old.split(/<(?:article class="feat-card"|div class="card")>/i).slice(1);
    const cardsHtml = featParts.slice(0, 6).map(part => {
      const iconMatch = part.match(/<div[^>]*>([\s\S]*?)<\/div>/i);
      const h3Match = part.match(/<h3>([\s\S]*?)<\/h3>/i);
      const pMatch = part.match(/<p>([\s\S]*?)<\/p>/i);
      const fIcon = iconMatch ? iconMatch[1].trim() : '🎮';
      const fH3 = h3Match ? h3Match[1].trim() : '';
      const fP = pMatch ? pMatch[1].trim() : '';
      return `<article class="feat-card"><div class="feat-icon">${fIcon}</div><h3>${fH3}</h3><p>${fP}</p></article>`;
    }).join('\n');

    // Technische Daten in echte <table> Zeilen umwandeln
    const specMatches = [...old.matchAll(/<div class="spec-row">\s*<strong[^>]*>([\s\S]*?)<\/strong>\s*<span[^>]*>([\s\S]*?)<\/span>\s*<\/div>/gi)];
    const tableRows = specMatches.length > 0
      ? specMatches.map(m => `<tr><th>${m[1].trim()}</th><td>${m[2].trim()}</td></tr>`).join('\n')
      : (old.match(/<tbody>([\s\S]*?)<\/tbody>/i) || ['', ''])[1];

    // FAQs sauber extrahieren
    const faqMatches = [...old.matchAll(/<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/gi)]
      .filter(m => m[1].includes('?'));
    const faqsHtml = faqMatches.map(m => `<div class="faq-item"><h3>${m[1].trim()}</h3><p>${m[2].trim()}</p></div>`).join('\n');

    // Ratgeber-Box sauber extrahieren
    const guideLinkMatch = old.match(/<div class="guide-box">[\s\S]*?<h3[^>]*>([\s\S]*?)<\/h3>[\s\S]*?<a href="([^"]*)"/i);
    const guideBanner = guideLinkMatch ? `
<div class="guide-banner">
<div>
<strong style="color: var(--gold-light); display: block; margin-bottom: 4px;">📖 ${isEn ? 'Related Guide' : 'Passender Praxis-Ratgeber'}</strong>
<span style="color: var(--muted); font-size: 0.92rem;">${guideLinkMatch[1].trim()}</span>
</div>
<a href="${guideLinkMatch[2]}" class="btn btn-gold">${isEn ? 'Read Guide →' : 'Ratgeber lesen →'}</a>
</div>` : '';

    const playUrl = `https://google.com{PKG[slug]}`;

    const cleanPage = `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'de'}">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>${title}</title>
<meta content="${desc}" name="description"/>
${styleBlock}
${hreflangs}
</head>
<body>
<header>
<div class="nav-wrap">
<a href="../index.html#apps">← ${isEn ? 'Back to Overview' : 'Zurück zur Übersicht'}</a>
<a class="brand" href="../index.html">AURA APPWORKS</a>
</div>
</header>
<main>
<section class="hero">
<div class="hero-top">
<img alt="${h1}" class="hero-icon" onerror="this.onerror=null;this.src='../Bilder-Fotos/Aura-Appworks.webp'" src="${icon}"/>
<div>
<span class="badge">${badge}</span>
<h1>${h1}</h1>
</div>
</div>
<p class="lead">${lead}</p>
<div class="btn-row">
<a href="${playUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold">${PLAY_SVG}${isEn ? 'Get it on Google Play' : 'Im Google Play Store laden'}</a>
<a href="../index.html#apps" class="btn btn-outline">🌐 ${isEn ? 'View on Main Page' : 'Auf Hauptseite ansehen'}</a>
<a href="#funktionen" class="btn btn-outline">${isEn ? 'Explore Features' : 'Funktionen entdecken'}</a>
</div>
<div class="checks">
${checks}
</div>
</section>

<div class="sec-head" id="funktionen">
<h2>${isEn ? 'Features & Highlights' : 'Funktionen & Highlights'}</h2>
<p>${isEn ? 'Built for smooth 60 FPS gameplay, local offline saves and zero ads.' : 'Entwickelt für flüssiges 60-FPS-Gameplay, lokale Offline-Spielstände und 100 % werbefreies Spielen.'}</p>
</div>
<div class="grid-6">
${cardsHtml}
</div>

<div class="sec-head">
<h2>${isEn ? 'Technical Excellence' : 'Technische Exzellenz'}</h2>
<p>${isEn ? 'Engineered for battery-friendly AMOLED displays and 100% offline reliability.' : 'Optimiert für akkuschonende AMOLED-Displays und 100 % Offline-Zuverlässigkeit.'}</p>
</div>
<table>
<tbody>
${tableRows}
</tbody>
</table>

<div class="sec-head">
<h2>${isEn ? 'Frequently Asked Questions' : 'Häufig gestellte Fragen'}</h2>
<p>${isEn ? 'Everything you need to know before playing.' : 'Alles, was du vor dem Start wissen solltest.'}</p>
</div>
${faqsHtml}
${guideBanner}
</main>
<footer>
<div>© 2027 Aura Appworks · ${isEn ? 'Founder' : 'Inhaber'}: Sebastian Piontek</div>
<div class="footer-links">
<a href="../index.html">${isEn ? 'Home' : 'Startseite'}</a>
<a href="../impressum.html">${isEn ? 'Imprint' : 'Impressum'}</a>
<a href="../datenschutz.html">${isEn ? 'Privacy' : 'Datenschutz'}</a>
<a href="mailto:aura-appworks@web.de">${isEn ? 'Contact' : 'Kontakt'}</a>
</div>
</footer>
</body>
</html>`;

    fs.writeFileSync(file, cleanPage, 'utf8');
  }
}

// 2. Auf den Startseiten bei "Aura Wissensquiz Pro" den fehlenden "App-Details →" Button exakt wie bei Retro Emulator einfügen
for (const sp of ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))]) {
  if (!fs.existsSync(sp)) continue;
  let h = fs.readFileSync(sp, 'utf8');
  if (!h.includes('apps/wissensquiz-pro.html')) {
    // Sucht den Block nach Wissensquiz Pro bis zum Ende seiner App-Card
    h = h.replace(
      /(Aura Wissensquiz Pro[\s\S]*?<\/div>\s*<\/div>)(\s*<\/article>)/i,
      '$1<div style="text-align:center;margin-top:12px;"><a href="apps/wissensquiz-pro.html" class="btn btn-gold" style="padding:8px 18px;font-size:0.88rem;border-radius:999px;">App-Details →</a></div>$2'
    );
    fs.writeFileSync(sp, h, 'utf8');
  }
}
console.log('✓ Alle 4 Gaming-Seiten & Wissensquiz-Button sauber repariert!');
