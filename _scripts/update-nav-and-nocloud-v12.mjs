import fs from 'node:fs';
import path from 'node:path';

const NAV = {
  de: { dev: 'Entwickler', web: 'Web-Tools', cta: 'Web-Tools entdecken ➔' },
  en: { dev: 'Developer', web: 'Web Tools', cta: 'Explore Web Tools ➔' },
  es: { dev: 'Desarrollador', web: 'Herramientas Web', cta: 'Explorar herramientas web ➔' },
  fr: { dev: 'Développeur', web: 'Outils Web', cta: 'Découvrir les outils web ➔' },
  hi: { dev: 'डेवलपर', web: 'वेब टूल', cta: 'वेब टूल देखें ➔' },
  it: { dev: 'Sviluppatore', web: 'Strumenti Web', cta: 'Scopri gli strumenti web ➔' },
  ja: { dev: '開発者', web: 'Webツール', cta: 'Webツールを見る ➔' },
  ko: { dev: '개발자', web: '웹 도구', cta: '웹 도구 둘러보기 ➔' },
  pl: { dev: 'Twórca', web: 'Narzędzia Web', cta: 'Odkryj narzędzia webowe ➔' },
  pt: { dev: 'Criador', web: 'Ferramentas Web', cta: 'Explorar ferramentas web ➔' },
  ru: { dev: 'Разработчик', web: 'Веб-инструменты', cta: 'Открыть веб-инструменты ➔' },
  tr: { dev: 'Geliştirici', web: 'Web Araçları', cta: 'Web araçlarını keşfet ➔' }
};

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  const lang = f === 'index.html' ? 'de' : f.split(/[\\/]/)[0];
  const cfg = NAV[lang];
  let h = fs.readFileSync(f, 'utf8');

  // 1. FAQ-Link aus dem oberen Header-Menue streichen
  h = h.replace(/<a[^>]*data-i18n="nav_faq"[^>]*>[\s\S]*?<\/a>\s*/g, '');

  // 2. "Ueber den Entwickler" zu "Entwickler" kuerzen & "Web-Tools" (-> #web-suite) direkt daneben einbinden
  h = h.replace(
    /(<a[^>]*data-i18n="nav_dev"[^>]*>)[\s\S]*?(<\/a>)/,
    '$1' + cfg.dev + '$2<a data-i18n="nav_webtools" href="#web-suite">' + cfg.web + '</a>'
  );

  // 3. Inline-translations-Objekt synchron halten (nav_dev + nav_webtools)
  for (const [k, v] of Object.entries(NAV)) {
    const rx = new RegExp('("' + k + '"\\s*:\\s*\\{[\\s\\S]*?"nav_dev"\\s*:\\s*)"[^"]*"');
    h = h.replace(rx, '$1"' + v.dev + '",\n    "nav_webtools": "' + v.web + '"');
  }

  // 4. Auf den beiden NoCloud-Karten den Knopf als Link auf #feedback setzen ("Web-Tools entdecken ->")
  h = h.replace(
    /<(?:span|a) class="nc-cta"[^>]*>[\s\S]*?<\/(?:span|a)>/g,
    '<a class="nc-cta" href="#feedback" style="text-decoration:none">' + cfg.cta + '</a>'
  );

  fs.writeFileSync(f, h, 'utf8');
}
console.log('HEADER-MENUE & NOCLOUD-BUTTONS AUF ALLEN 12 STARTSEITEN AKTUALISIERT');
