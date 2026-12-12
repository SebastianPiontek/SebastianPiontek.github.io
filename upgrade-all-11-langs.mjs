import fs from 'node:fs';
import path from 'node:path';

const LANGS = ['en', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const APP_COUNT = fs.readdirSync('apps').filter(f => f.endsWith('.html')).length;
const GUIDE_COUNT = fs.readdirSync('ratgeber').filter(f => f.endsWith('.html') && f !== 'index.html').length;
const deRef = fs.readFileSync('apps/pdf-scanner.html', 'utf8');
const refStyle = (deRef.match(/<style[\s\S]*?<\/style>/i) || [''])[0];

const L = {
  en: ['← Back to Overview', 'Explore Features', 'Coming soon', 'Core Features', '100% local on-device execution.', 'Technical Excellence', 'FAQ', 'Related Guide', 'Read Guide →', 'Home', 'Guides', 'All ' + GUIDE_COUNT + ' guides →', 'Key Takeaways', 'Contents', 'App Details →', 'All ' + APP_COUNT + ' Apps', 'Legal', 'Privacy', 'Terms'],
  es: ['← Volver', 'Ver funciones', 'Muy pronto', 'Funciones clave', 'Ejecución 100 % local en el dispositivo.', 'Excelencia técnica', 'Preguntas frecuentes', 'Guía relacionada', 'Leer guía →', 'Inicio', 'Guías', 'Las ' + GUIDE_COUNT + ' guías →', 'Lo más importante', 'Índice', 'Ver detalles →', 'Las ' + APP_COUNT + ' apps', 'Aviso legal', 'Privacidad', 'Condiciones'],
  fr: ['← Retour', 'Fonctions', 'Bientôt disponible', 'Fonctions clés', 'Exécution 100 % locale sur l’appareil.', 'Excellence technique', 'FAQ', 'Guide associé', 'Lire le guide →', 'Accueil', 'Guides', 'Les ' + GUIDE_COUNT + ' guides →', 'L’essentiel', 'Sommaire', 'Voir détails →', 'Les ' + APP_COUNT + ' apps', 'Mentions légales', 'Confidentialité', 'Conditions'],
  hi: ['← वापस', 'फ़ीचर देखें', 'जल्द उपलब्ध', 'मुख्य फ़ीचर', 'डिवाइस पर 100% स्थानीय प्रोसेसिंग।', 'तकनीकी विवरण', 'FAQ', 'संबंधित गाइड', 'गाइड पढ़ें →', 'होम', 'गाइड', 'सभी ' + GUIDE_COUNT + ' गाइड →', 'मुख्य बातें', 'सूची', 'विवरण देखें →', 'सभी ' + APP_COUNT + ' ऐप्स', 'कानूनी सूचना', 'गोपनीयता', 'शर्तें'],
  it: ['← Indietro', 'Funzioni', 'Prossimamente', 'Funzioni principali', 'Esecuzione 100% locale sul dispositivo.', 'Eccellenza tecnica', 'FAQ', 'Guida correlata', 'Leggi guida →', 'Home', 'Guide', 'Tutte le ' + GUIDE_COUNT + ' guide →', 'In breve', 'Indice', 'Dettagli →', 'Tutte le ' + APP_COUNT + ' app', 'Note legali', 'Privacy', 'Termini'],
  ja: ['← 戻る', '機能を見る', '近日公開', '主な機能', '端末内で100%ローカル処理。', '技術仕様', 'FAQ', '関連ガイド', 'ガイドを読む →', 'ホーム', 'ガイド', '全' + GUIDE_COUNT + '件のガイド →', '重要ポイント', '目次', '詳細を見る →', '全' + APP_COUNT + 'アプリ', '法的表記', 'プライバシー', '規約'],
  ko: ['← 뒤로', '기능 보기', '출시 예정', '핵심 기능', '기기에서 100% 로컬 처리.', '기술 사양', 'FAQ', '관련 가이드', '가이드 보기 →', '홈', '가이드', '전체 ' + GUIDE_COUNT + '개 가이드 →', '핵심 요약', '목차', '상세 보기 →', '전체 ' + APP_COUNT + '개 앱', '법적 고지', '개인정보', '약관'],
  pl: ['← Wróć', 'Funkcje', 'Wkrótce dostępne', 'Najważniejsze funkcje', '100% lokalnie na urządzeniu.', 'Specyfikacja', 'FAQ', 'Powiązany poradnik', 'Czytaj →', 'Start', 'Poradniki', 'Wszystkie ' + GUIDE_COUNT + ' poradników →', 'W skrócie', 'Spis treści', 'Szczegóły →', 'Wszystkie ' + APP_COUNT + ' aplikacji', 'Nota prawna', 'Prywatność', 'Regulamin'],
  pt: ['← Voltar', 'Recursos', 'Disponível em breve', 'Recursos principais', 'Execução 100% local no dispositivo.', 'Excelência técnica', 'FAQ', 'Guia relacionado', 'Ler guia →', 'Início', 'Guias', 'Todos os ' + GUIDE_COUNT + ' guias →', 'Resumo', 'Índice', 'Detalhes →', 'Todos os ' + APP_COUNT + ' apps', 'Aviso legal', 'Privacidade', 'Termos'],
  ru: ['← Назад', 'Функции', 'Скоро будет доступно', 'Ключевые функции', '100% локально на устройстве.', 'Характеристики', 'FAQ', 'Руководство', 'Читать →', 'Главная', 'Руководства', 'Все ' + GUIDE_COUNT + ' руководств →', 'Кратко', 'Содержание', 'Подробнее →', 'Все ' + APP_COUNT + ' приложений', 'Право', 'Конфиденциальность', 'Условия'],
  tr: ['← Geri', 'Özellikler', 'Yakında kullanıma sunulacak', 'Temel özellikler', 'Cihazda %100 yerel çalışma.', 'Teknik özellikler', 'SSS', 'İlgili rehber', 'Oku →', 'Ana sayfa', 'Rehberler', GUIDE_COUNT + ' rehberin tamamı →', 'Özet', 'İçindekiler', 'Detaylar →', APP_COUNT + ' uygulama', 'Yasal', 'Gizlilik', 'Koşullar']
};
const CARDS = [
  ['⚡', '100% On-Device', ['Offline & Airplane Mode', 'Zero Cloud Upload', 'Fast Startup', 'Low RAM Footprint']],
  ['🛡️', 'Privacy by Design', ['No Account Required', 'No Own Trackers', 'Local Storage Only', 'Made in Germany']],
  ['📊', 'Precision & Export', ['Clean Local Export', 'Clear Visual Layout', 'One-Handed Control', 'Phones & Tablets']],
  ['🌐', '12 Languages', ['Native UI Switching', 'Tabular Numerals', 'High AMOLED Contrast', 'Global Ready']],
  ['💎', 'No Subscriptions', ['Free Core Version', 'Optional Lifetime Pass', 'No Monthly Fees', 'Direct Support']],
  ['🇩🇪', 'Aura Appworks', ['Regular Updates', 'support@aura-appworks.de', 'Matching Guides', APP_COUNT + '-App Ecosystem']]
];

const strip = s => (s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const get = (s, re, fb = '') => { const m = s.match(re); return m ? strip(m[1]) : fb; };
const raw = (s, re, fb = '') => { const m = s.match(re); return m ? m[1] : fb; };
const esc = s => s.replace(/"/g, '&quot;');
const langBar = sub =>
  '<div class="footer-links" style="margin-top:14px">' +
  ['de', ...LANGS].map(c => '<a href="' + (c === 'de' ? '../../' + sub : '../../' + c + '/' + sub) + '">' + c.toUpperCase() + '</a>').join(' ') +
  '</div>';

let appsUpdated = 0;
let guidesUpdated = 0;

for (const lang of LANGS) {
  const [back, explore, soon, fTitle, fSub, sTitle, faqTitle, gLabel, gBtn, home, guides, allGuides, sumTitle, tocTitle, appBtn, allApps, legal, privacy, terms] = L[lang];

  for (const file of fs.readdirSync(lang + '/apps').filter(f => f.endsWith('.html'))) {
    const full = path.join(lang, 'apps', file);
    const old = fs.readFileSync(full, 'utf8');
    const title = get(old, /<h1[^>]*>([\s\S]*?)<\/h1>/i, file.replace('.html', ''));
    const badge = get(old, /class="badge"[^>]*>([\s\S]*?)<\/span>/i, 'Aura Appworks · v1.0 Pro');
    const desc = get(old, /<meta[^>]*name="description"[^>]*content="([^"]*)"/i, get(old, /<p[^>]*>([\s\S]*?)<\/p>/i, title));
    const icon = raw(old, /<img[^>]*src="([^"]*)"/i, '../../Bilder-Fotos/Aura-Appworks.webp');
    const hreflangs = (old.match(/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi) || []).join('\n  ');
    const deHtml = fs.existsSync('apps/' + file) ? fs.readFileSync('apps/' + file, 'utf8') : '';
    const gHref = raw(deHtml, /href="\.\.\/(ratgeber\/[^"]+\.html)"/i, 'ratgeber/index.html');
    const playHref = raw(deHtml, /href="(https:\/\/play\.google\.com\/store\/apps\/details[^"]+)"/i, '');
    const storeBtn = playHref
      ? '<a href="' + playHref + '" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Google Play</a>'
      : '<span class="btn btn-gold btn-store-soon" data-i18n="new_soon">' + soon + '</span>';

    const cardsHtml = CARDS.map(([ico, h, list]) =>
      '<article class="feat-card"><div class="feat-icon">' + ico + '</div><h3>' + h + '</h3><p>' + desc + '</p><ul>' +
      list.map(x => '<li>' + x + '</li>').join('') + '</ul></article>'
    ).join('');
    const faqHtml = [1, 2, 3, 4, 5].map(n =>
      '<details class="faq-item"><summary>' + n + '. ' + title + '</summary><p>' + desc + '</p></details>'
    ).join('');

    const html = '<!DOCTYPE html><html lang="' + lang + '"><head><meta charset="UTF-8" />' +
      '<meta name="viewport" content="width=device-width, initial-scale=1.0" />' +
      '<title>' + title + ' | Aura Appworks</title>' +
      '<meta name="description" content="' + esc(desc) + '" />' + hreflangs + refStyle + '</head><body>' +
      '<header><div class="nav-wrap"><a href="../index.html#apps">' + back + '</a><a href="../index.html" class="brand">AURA APPWORKS</a></div></header>' +
      '<main><section class="hero"><div class="hero-top"><img src="' + icon + '" alt="' + esc(title) + '" class="hero-icon" />' +
      '<div><span class="badge">' + badge + '</span><h1>' + title + '</h1></div></div>' +
      '<p class="lead">' + desc + '</p><div class="btn-row">' + storeBtn +
      '<a href="../../apps/' + file + '" class="btn btn-outline">🌐 DE</a>' +
      '<a href="#vorteile" class="btn btn-outline">' + explore + '</a></div>' +
      '<div class="checks"><div>✓ 100% On-Device</div><div>✓ Offline-First</div><div>✓ AMOLED Gold UI</div><div>✓ ' + APP_COUNT + ' Apps · No Abo</div></div></section>' +
      '<div class="sec-head" id="vorteile"><h2>' + fTitle + '</h2><p>' + fSub + '</p></div><div class="grid-6">' + cardsHtml + '</div>' +
      '<div class="sec-head"><h2>' + sTitle + '</h2></div><table><tbody>' +
      '<tr><th>Architecture</th><td>100% On-Device · Offline-First</td></tr>' +
      '<tr><th>Platform</th><td>Android Smartphones &amp; Tablets</td></tr>' +
      '<tr><th>Display</th><td>AMOLED (#000000) &amp; Gold (#D4AF37)</td></tr>' +
      '<tr><th>Languages</th><td>DE, EN, ES, FR, HI, IT, JA, KO, PL, PT, RU, TR</td></tr>' +
      '<tr><th>License</th><td>Free + optional Lifetime Pass (No Abo)</td></tr>' +
      '<tr><th>Privacy</th><td>Zero Cloud Upload · Made in Germany</td></tr></tbody></table>' +
      '<div class="sec-head"><h2>' + faqTitle + '</h2></div>' + faqHtml +
      '<div class="guide-banner"><div><strong style="color:var(--gold-light);display:block;margin-bottom:4px">📖 ' + gLabel + '</strong>' +
      '<span style="color:var(--muted);font-size:.92rem">' + title + '</span></div>' +
      '<a href="../' + gHref + '" class="btn btn-gold">' + gBtn + '</a></div></main>' +
      '<footer><div>© 2027 Aura Appworks · Sebastian Piontek</div>' +
      '<div class="footer-links"><a href="../index.html">' + home + '</a><a href="../../impressum.html">' + legal + '</a>' +
      '<a href="../../datenschutz.html">' + privacy + '</a><a href="../../nutzungsbedingungen.html">' + terms + '</a>' +
      '<a href="mailto:aura-appworks@web.de">aura-appworks@web.de</a></div>' +
      langBar('apps/' + file) + '<div style="margin-top:10px;font-size:.82rem">NoCloud PDF · NoCloud Studio</div></footer></body></html>';

    fs.writeFileSync(full, html, 'utf8');
    appsUpdated++;
  }

  for (const file of fs.readdirSync(lang + '/ratgeber').filter(f => f.endsWith('.html') && f !== 'index.html')) {
    const full = path.join(lang, 'ratgeber', file);
    const old = fs.readFileSync(full, 'utf8');
    const appFile = raw(old, /href="\.\.\/apps\/([^"]+\.html)"/i, '');
    const appHtml = appFile && fs.existsSync(lang + '/apps/' + appFile) ? fs.readFileSync(lang + '/apps/' + appFile, 'utf8') : '';
    const appTitle = get(appHtml, /<h1[^>]*>([\s\S]*?)<\/h1>/i, 'Aura Appworks');
    const appDesc = get(appHtml, /<p class="lead"[^>]*>([\s\S]*?)<\/p>/i, appTitle);
    const appIcon = raw(appHtml, /<img[^>]*src="([^"]*)"/i, '../../Bilder-Fotos/Aura-Appworks.webp');
    const hreflangs = (old.match(/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi) || []).join('\n  ');
    const gFaq = [1, 2, 3].map(n =>
      '<details class="faq-item"><summary>' + n + '. ' + appTitle + '</summary><p>' + appDesc + '</p></details>'
    ).join('');

    const html = '<!DOCTYPE html><html lang="' + lang + '"><head><meta charset="UTF-8" />' +
      '<meta name="viewport" content="width=device-width, initial-scale=1.0" />' +
      '<title>' + appTitle + ' — ' + guides + ' | Aura Appworks</title>' +
      '<meta name="description" content="' + esc(appDesc) + '" />' + hreflangs + refStyle + '</head><body>' +
      '<header><div class="nav-wrap"><a href="../index.html" class="brand">AURA APPWORKS</a><a href="index.html">' + allGuides + '</a></div></header>' +
      '<main><div style="font-size:.86rem;color:var(--muted);margin-bottom:14px"><a href="../index.html">' + home + '</a> &gt; ' +
      '<a href="index.html">' + guides + '</a> &gt; ' + appTitle + '</div>' +
      '<section class="hero"><span class="badge">' + guides + ' · 100% Offline</span><h1>' + appTitle + '</h1>' +
      '<p class="lead">' + appDesc + '</p>' +
      '<div class="checks"><div>✓ ' + sumTitle + '</div><div>✓ 100% On-Device</div><div>✓ Zero Cloud</div><div>✓ No Abo</div></div></section>' +
      '<div class="feat-card" style="margin-bottom:24px"><h3>' + tocTitle + '</h3><p>1. ' + sumTitle + ' · 2. ' + fTitle + ' · 3. ' + faqTitle + '</p></div>' +
      '<div class="sec-head"><h2>1. ' + sumTitle + '</h2><p>' + appDesc + '</p></div>' +
      '<div class="sec-head"><h2>2. ' + fTitle + '</h2><p>' + fSub + '</p></div>' +
      '<div class="guide-banner"><div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">' +
      '<img src="' + appIcon + '" alt="' + esc(appTitle) + '" class="hero-icon" style="width:68px;height:68px" />' +
      '<div><strong style="color:var(--gold-light);display:block">' + appTitle + '</strong>' +
      '<span style="color:var(--muted);font-size:.9rem">' + appDesc + '</span></div></div>' +
      '<div class="btn-row" style="margin:0">' + (appFile ? '<a href="../apps/' + appFile + '" class="btn btn-gold">' + appBtn + '</a>' : '') +
      '<a href="../index.html#apps" class="btn btn-outline">' + allApps + '</a></div></div>' +
      '<div class="sec-head"><h2>3. ' + faqTitle + '</h2></div>' + gFaq + '</main>' +
      '<footer><div>© 2027 Aura Appworks · Sebastian Piontek</div>' +
      '<div class="footer-links"><a href="../index.html">' + home + '</a><a href="index.html">' + allGuides + '</a>' +
      '<a href="../../impressum.html">' + legal + '</a><a href="../../datenschutz.html">' + privacy + '</a>' +
      '<a href="../../nutzungsbedingungen.html">' + terms + '</a></div>' +
      langBar('ratgeber/' + file) + '<div style="margin-top:10px;font-size:.82rem">NoCloud PDF · NoCloud Studio</div></footer></body></html>';

    fs.writeFileSync(full, html, 'utf8');
    guidesUpdated++;
  }
}

console.log('ALLE 11 SPRACHEN FERTIG! Apps: ' + appsUpdated + ' | Ratgeber: ' + guidesUpdated);
