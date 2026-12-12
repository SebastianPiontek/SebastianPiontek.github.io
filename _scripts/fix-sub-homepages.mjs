import fs from 'fs';

const mainHtml = fs.readFileSync('index.html', 'utf8');

// 1. Fertiges 12-Sprachen-Wörterbuch direkt aus index.html auslesen
const dictMatch = mainHtml.match(/const translations\s*=\s*(\{[\s\S]*?\n\s*\});/);
if (!dictMatch) {
  console.log('Fehler: translations-Objekt nicht gefunden.');
  process.exit(1);
}
const translations = new Function(`return ${dictMatch[1]}`)();

const subLangs = ['en', 'fr', 'es', 'it', 'pt', 'ja', 'pl', 'tr', 'ru', 'hi', 'ko'];
for (const code of subLangs) {
  const file = `${code}/index.html`;
  if (!fs.existsSync(file)) continue;
  const dict = translations[code] || translations.en;
  let html = fs.readFileSync(file, 'utf8');

  // A) Doppelten zweiten Footer-Sprachblock (ohne ../) komplett entfernen
  html = html.replace(/<p class="footer-links"[^>]*>\s*<a href="en\/index\.html"[\s\S]*?<\/p>\s*/g, '');

  // B) Seitentitel & Meta-Description fest in der jeweiligen Sprache setzen
  const pageTitle = dict.hero_title
    ? `${dict.hero_title} | Aura Appworks`
    : 'Aura Appworks | Android Apps';
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${pageTitle}</title>`);
  if (dict.hero_sub) {
    html = html.replace(
      /<meta content="[^"]*" name="description"\/>|<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${dict.hero_sub.replace(/"/g, '&quot;')}"/>`
    );
  }

  // C) Alle sichtbaren HTML-Texte (H1, H2, H3, Absätze, Buttons) statisch in die Zielsprache schreiben
  html = html.replace(
    /(<(?:h1|h2|h3|p|span|button|a|summary|li)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([\s\S]*?)(<\/(?:h1|h2|h3|p|span|button|a|summary|li)>)/g,
    (full, openTag, key, inner, closeTag) => {
      if (!dict[key] || inner.includes('<')) return full;
      return `${openTag}${dict[key]}${closeTag}`;
    }
  );

  fs.writeFileSync(file, html, 'utf8');
}

console.log('FERTIG! Doppelte Footer-Links geloescht und alle 11 Sprach-Startseiten statisch uebersetzt!');
