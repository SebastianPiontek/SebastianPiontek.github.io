import fs from 'fs';

let mainHtml = fs.readFileSync('index.html', 'utf8');
const langs = ['en', 'fr', 'es', 'it', 'pt', 'ja', 'pl', 'tr', 'ru', 'hi', 'ko'];

// 1. Fehlerhafte hreflang-Links (.deen/ -> .de/en/) in der Hauptseite korrigieren
mainHtml = mainHtml.replace(/https:\/\/aura-appworks\.de(en|fr|es|it|pt|ja|pl|tr|ru|hi|ko)\//g, 'https://aura-appworks.de');
mainHtml = mainHtml.replace('href="https://aura-appworks.de"', 'href="https://aura-appworks.de"');
fs.writeFileSync('index.html', mainHtml, 'utf8');

// 2. Originale Hauptseite 1:1 in alle 11 Sprachordner uebertragen
for (const code of langs) {
  fs.mkdirSync(code, { recursive: true });
  let subHtml = mainHtml;

  // Sprache & Canonical setzen
  subHtml = subHtml.replace('<html class="notranslate" lang="de" translate="no">', `<html class="notranslate" lang="${code}" translate="no">`);
  subHtml = subHtml.replace(/<link href="https:\/\/sebastianpiontek\.github\.io\/" rel="canonical"\/>/, `<link href="https://aura-appworks.de${code}/" rel="canonical"/>`);
  subHtml = subHtml.replace(/<link rel="canonical" href="https:\/\/aura-appworks\.de\/" \/>/, `<link rel="canonical" href="https://aura-appworks.de${code}/" />`);

  // Bild- & Rechtstext-Pfade eine Ebene hochsetzen (../)
  subHtml = subHtml.replace(/src="Bilder-Fotos\//g, 'src="../Bilder-Fotos/');
  subHtml = subHtml.replace(/href="Bilder-Fotos\//g, 'href="../Bilder-Fotos/');
  subHtml = subHtml.replace(/this\.src='Bilder-Fotos\//g, "this.src='../Bilder-Fotos/");
  subHtml = subHtml.replace(/'Bilder-Fotos\/screens\/'/g, "'../Bilder-Fotos/screens/'");
  subHtml = subHtml.replace(/href="impressum\.html"/g, 'href="../impressum.html"');
  subHtml = subHtml.replace(/href="datenschutz\.html"/g, 'href="../datenschutz.html"');
  subHtml = subHtml.replace(/href="ads\.txt"/g, 'href="../ads.txt"');
  subHtml = subHtml.replace(/href="app-ads\.txt"/g, 'href="../app-ads.txt"');
  subHtml = subHtml.replace(/location\.replace\('impressum\.html'\)/g, "location.replace('../impressum.html')");
  subHtml = subHtml.replace(/location\.replace\('datenschutz\.html'/g, "location.replace('../datenschutz.html'");

  // Sprachwechsel-Logik im Unterordner anpassen (DE -> ../index.html, andere -> ../<lang>/index.html)
  subHtml = subHtml.replace(
    "const targetFolder = location.protocol.startsWith('http') ? AuraWebsiteRules.folderUrl(lang, location.href) : null;",
    "const targetFolder = location.protocol.startsWith('http') ? (lang === 'de' ? new URL('../index.html', location.href).href : new URL('../' + lang + '/index.html', location.href).href) : null;"
  );
  subHtml = subHtml.replace("if (AuraWebsiteRules.liveFolders.includes(lang))", "if (true)");
  subHtml = subHtml.replace(
    "const lang = AuraWebsiteRules.resolveLanguage(new URLSearchParams(location.search).get('lang'), saved, navigator.language);",
    `const lang = '${code}';`
  );

  fs.writeFileSync(`${code}/index.html`, subHtml, 'utf8');
}

console.log('Erfolg! Originale Hauptseite 1:1 in alle 11 Sprachordner uebertragen!');
