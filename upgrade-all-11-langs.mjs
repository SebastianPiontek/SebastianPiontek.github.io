import fs from 'node:fs';
import path from 'node:path';

const LANGS = ['en', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const APP_COUNT = fs.readdirSync('apps').filter(f => f.endsWith('.html')).length;
const GUIDE_COUNT = fs.readdirSync('ratgeber').filter(f => f.endsWith('.html') && f !== 'index.html').length;

const deRef = fs.readFileSync('apps/pdf-scanner.html', 'utf8');
const refStyle = (deRef.match(/<style[\s\S]*?<\/style>/i) || [''])[0];

const L = {
  en: ['← Back to Overview', 'Explore Features', 'Coming soon', 'Core Features & Architecture', '100% local on-device execution without cloud servers.', 'Technical Excellence', 'Frequently Asked Questions', 'Related Practical Guide', 'Read Guide →', 'Home', 'Practical Guides', `View all ${GUIDE_COUNT} practical guides →`, 'Key Takeaways', 'Table of Contents', 'View App Details →', `All ${APP_COUNT} Apps`, 'Legal Notice', 'Privacy Policy', 'Terms'],
  es: ['← Volver al resumen', 'Ver funciones', 'Muy pronto', 'Funciones clave y arquitectura', 'Ejecución 100 % local en el dispositivo sin servidores en la nube.', 'Excelencia técnica', 'Preguntas frecuentes', 'Guía práctica relacionada', 'Leer guía →', 'Inicio', 'Guías prácticas', `Ver las ${GUIDE_COUNT} guías prácticas →`, 'Lo más importante', 'Índice', 'Ver detalles →', `Las ${APP_COUNT} apps`, 'Aviso legal', 'Privacidad', 'Condiciones'],
  fr: ['← Retour à l’aperçu', 'Découvrir les fonctions', 'Bientôt disponible', 'Fonctions clés et architecture', 'Exécution 100 % locale sur l’appareil sans serveur cloud.', 'Excellence technique', 'Questions fréquentes', 'Guide pratique associé', 'Lire le guide →', 'Accueil', 'Guides pratiques', `Voir les ${GUIDE_COUNT} guides pratiques →`, 'L’essentiel en bref', 'Sommaire', 'Voir les détails →', `Les ${APP_COUNT} apps`, 'Mentions légales', 'Confidentialité', 'Conditions'],
  hi: ['← मुख्य सूची पर लौटें', 'फ़ीचर देखें', 'जल्द उपलब्ध', 'मुख्य फ़ीचर और आर्किटेक्चर', 'बिना क्लाउड सर्वर के 100% डिवाइस पर स्थानीय प्रोसेसिंग।', 'तकनीकी उत्कृष्टता', 'अक्सर पूछे जाने वाले प्रश्न', 'संबंधित व्यावहारिक गाइड', 'गाइड पढ़ें →', 'होम', 'व्यावहारिक गाइड', `सभी ${GUIDE_COUNT} गाइड देखें →`, 'मुख्य बातें', 'विषय सूची', 'ऐप विवरण देखें →', `सभी ${APP_COUNT} ऐप्स`, 'कानूनी सूचना', 'गोपनीयता', 'शर्तें'],
  it: ['← Torna alla panoramica', 'Scopri le funzioni', 'Prossimamente', 'Funzioni principali e architettura', 'Esecuzione 100% locale sul dispositivo senza server cloud.', 'Eccellenza tecnica', 'Domande frequenti', 'Guida pratica correlata', 'Leggi la guida →', 'Home', 'Guide pratiche', `Vedi tutte le ${GUIDE_COUNT} guide →`, 'In breve', 'Indice', 'Vedi dettagli →', `Tutte le ${APP_COUNT} app`, 'Note legali', 'Privacy', 'Termini'],
  ja: ['← 一覧へ戻る', '機能を見る', '近日公開', '主な機能と設計', 'クラウド不要・端末内で100%ローカル処理。', '技術仕様', 'よくある質問', '関連ガイド', 'ガイドを読む →', 'ホーム', '実用ガイド', `全${GUIDE_COUNT}件のガイドを見る →`, '重要ポイント', '目次', 'アプリ詳細を見る →', `全${APP_COUNT}アプリ`, '法的表記', 'プライバシー', '利用規約'],
  ko: ['← 목록으로 돌아가기', '기능 살펴보기', '출시 예정', '핵심 기능 및 설계', '클라우드 서버 없이 기기에서 100% 로컬 처리.', '기술 사양', '자주 묻는 질문', '관련 실전 가이드', '가이드 보기 →', '홈', '실전 가이드', `전체 ${GUIDE_COUNT}개 가이드 보기 →`, '핵심 요약', '목차', '앱 상세 보기 →', `전체 ${APP_COUNT}개 앱`, '법적 고지', '개인정보처리방침', '이용약관'],
  pl: ['← Powrót do przeglądu', 'Poznaj funkcje', 'Wkrótce dostępne', 'Najważniejsze funkcje i architektura', '100% lokalnego działania na urządzeniu bez chmury.', 'Doskonałość techniczna', 'Najczęściej zadawane pytania', 'Powiązany poradnik', 'Czytaj poradnik →', 'Start', 'Poradniki', `Zobacz wszystkie ${GUIDE_COUNT} poradników →`, 'Najważniejsze w skrócie', 'Spis treści', 'Szczegóły aplikacji →', `Wszystkie ${APP_COUNT} aplikacji`, 'Nota prawna', 'Prywatność', 'Regulamin'],
  pt: ['← Voltar à visão geral', 'Explorar recursos', 'Disponível em breve', 'Recursos principais e arquitetura', 'Execução 100% local no dispositivo sem servidores na nuvem.', 'Excelência técnica', 'Perguntas frequentes', 'Guia prático relacionado', 'Ler guia →', 'Início', 'Guias práticos', `Ver todos os ${GUIDE_COUNT} guias →`, 'Resumo rápido', 'Índice', 'Ver detalhes →', `Todos os ${APP_COUNT} apps`, 'Aviso legal', 'Privacidade', 'Termos'],
  ru: ['← Назад к обзору', 'Смотреть функции', 'Скоро будет доступно', 'Ключевые функции и архитектура', '100% локальная обработка на устройстве без облака.', 'Техническое совершенство', 'Частые вопросы', 'Связанное руководство', 'Читать руководство →', 'Главная', 'Руководства', `Все ${GUIDE_COUNT} руководств →`, 'Главное кратко', 'Содержание', 'Подробнее о приложении →', `Все ${APP_COUNT} приложений`, 'Правовая информация', 'Конфиденциальность', 'Условия'],
  tr: ['← Genel bakışa dön', 'Özellikleri keşfet', 'Yakında kullanıma sunulacak', 'Temel özellikler ve mimari', 'Bulut sunucusu olmadan cihazda %100 yerel çalışma.', 'Teknik mükemmellik', 'Sıkça sorulan sorular', 'İlgili uygulama rehberi', 'Rehberi oku →', 'Ana sayfa', 'Rehberler', `${GUIDE_COUNT} rehberin tamamını gör →`, 'Özet bilgiler', 'İçindekiler', 'Uygulama detayları →', `${APP_COUNT} uygulamanın tamamı`, 'Yasal uyarı', 'Gizlilik', 'Koşullar']
};

const CARDS = [
  ['⚡', '100% On-Device', ['Offline & Airplane Mode', 'Zero Cloud Upload', 'Fast Startup', 'Low RAM Footprint']],
  ['🛡️', 'Privacy by Design', ['No Account Required', 'No Own Trackers', 'Local Storage Only', 'Made in Germany']],
  ['📊', 'Precision & Export', ['Clean Local Export', 'Clear Visual Layout', 'One-Handed Control', 'Phones & Tablets']],
  ['🌐', '12 Languages', ['Native UI Switching', 'Tabular Numerals', 'High AMOLED Contrast', 'Global Ready']],
  ['💎', 'No Subscriptions', ['Free Core Version', 'Optional Lifetime Pass', 'No Monthly Fees', 'Direct Support']],
  ['🇩🇪', 'Aura Appworks', ['Regular Updates', 'support@aura-appworks.de', 'Matching Guides', `${APP_COUNT}-App Ecosystem`]]
];

const strip = s => (s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const get = (s, re, fb = '') => { const m = s.match(re); return m ? strip(m[1]) : fb; };
const raw = (s, re, fb = '') => { const m = s.match(re); return m ? m[1] : fb; };
const esc = s => s.replace(/"/g, '&quot;');
const langBar = sub => `<div class="footer-links" style="margin-top:14px">${['de', ...LANGS].map(c => `<a href="${c === 'de' ? '../../' + sub : '../../' + c + '/' + sub}">${c.toUpperCase()}</a>`).join(' ')}</div>`;

let appsUpdated = 0;
let guidesUpdated = 0;

for (const lang of LANGS) {
  const [back, explore, soon, fTitle, fSub, sTitle, faqTitle, gLabel, gBtn, home, guides, allGuides, sumTitle, tocTitle, appBtn, allApps, legal, privacy, terms] = L[lang];

  for (const file of fs.readdirSync(`${lang}/apps`).filter(f => f.endsWith('.html'))) {
    const full = path.join(lang, 'apps', file);
    const old = fs.readFileSync(full, 'utf8');
    const title = get(old, /<h1[^>]*>([\s\S]*?)<\/h1>/i, file.replace('.html', ''));
    const badge = get(old, /class="badge"[^>]*>([\s\S]*?)<\/span>/i, 'Aura Appworks · v1.0 Pro');
    const desc = get(old, /<meta[^>]*name="description"[^>]*content="([^"]*)"/i, get(old, /<p[^>]*>([\s\S]*?)<\/p>/i, title));
    const icon = raw(old, /<img[^>]*src="([^"]*)"/i, '../../Bilder-Fotos/Aura-Appworks.webp');
    const hreflangs = (old.match(/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi) || []).join('\n  ');
    const deHtml = fs.existsSync(`apps/${file}`) ? fs.readFileSync(`apps/${file}`, 'utf8') : '';
    const gHref = raw(deHtml, /href="\.\.\/(ratgeber\/[^"]+\.html)"/i, 'ratgeber/index.html');
    const playHref = raw(deHtml, /href="(https:\/\/play\.google\.com\/store\/apps\/details[^"]+)"/i, '');
    const storeBtn = playHref
      ? `<a href="${playHref}" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Google Play</a>`
      : `<span class="btn btn-gold btn-store-soon" data-i18n="new_soon">${soon}</span>`;

    const cardsHtml = CARDS.map(([ico, h, list]) =>
      `<article class="feat-card"><div class="feat-icon">${ico}</div><h3>${h}</h3><p>${desc}</p><ul>${list.map(x => `<li>${x}</li>`).join('')}</ul></article>`
    ).join('\n      ');
    const faqHtml = [1, 2, 3, 4, 5].map(n =>
      `<details class="faq-item"><summary>${n}. ${title}</summary><p>${desc}</p></details>`
    ).join('\n    ');

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | Aura Appworks</title>
  <meta name="description" content="${esc(desc)}" />
  ${hreflangs}
  ${refStyle}
</head>
<body>
  <header><div class="nav-wrap"><a href="../index.html#apps">${back}</a><a href="../index.html" class="brand">AURA APPWORKS</a></div></header>
  <main>
    <section class="hero">
      <div class="hero-top">
        <img src="${icon}" alt="${esc(title)}" class="hero-icon" />
        <div><span class="badge">${badge}</span><h1>${title}</h1></div>
      </div>
      <p class="lead">${desc}</p>
      <div class="btn-row">${storeBtn}<a href="../../apps/${file}" class="btn btn-outline">🌐 DE</a><a href="#vorteile" class="btn btn-outline">${explore}</a></div>
      <div class="checks"><div>✓ 100% On-Device</div><div>✓ Offline-First</div><div>✓ AMOLED Gold UI</div><div>✓ ${APP_COUNT} Apps · No Abo</div></div>
    </section>
    <div class="sec-head" id="vorteile"><h2>${fTitle}</h2><p>${fSub}</p></div>
    <div class="grid-6">
      ${cardsHtml}
    </div>
    <div class="sec-head"><h2>${sTitle}</h2></div>
    <table><tbody>
      <tr><th>Architecture</th><td>100% On-Device · Offline-First</td></tr>
      <tr><th>Platform</th><td>Android Smartphones &amp; Tablets</td></tr>
      <tr><th>Display</th><td>AMOLED (#000000) &amp; Gold (#D4AF37)</td></tr>
      <tr><th>Languages</th><td>DE, EN, ES, FR, HI, IT, JA, KO, PL, PT, RU, TR</td></tr>
      <tr><th>License</th><td>Free + optional Lifetime Pass (No Abo)</td></tr>
      <tr><th>Privacy</th><td>Zero Cloud Upload · Made in Germany</td></tr>
    </tbody></table>
    <div class="sec-head"><h2>${faqTitle}</h2></div>
    ${faqHtml}
📖 ${gLabel}${title}${gBtn}

© 2027 Aura Appworks · Sebastian Piontek
${home}${legal}${privacy}${terms}aura-appworks@web.de
${langBar(apps/${file})}
NoCloud PDF · NoCloud Studio
`;
fs.writeFileSync(full, html, 'utf8');
appsUpdated++;
}
for (const file of fs.readdirSync(${lang}/ratgeber).filter(f => f.endsWith('.html') && f !== 'index.html')) {
const full = path.join(lang, 'ratgeber', file);
const old = fs.readFileSync(full, 'utf8');
const appFile = raw(old, /href="../apps/([^"]+.html)"/i, '');
const appHtml = appFile && fs.existsSync(${lang}/apps/${appFile}) ? fs.readFileSync(${lang}/apps/${appFile}, 'utf8') : '';
const appTitle = get(appHtml, /<h1[^>]>([\s\S]?)</h1>/i, 'Aura Appworks');
const appDesc = get(appHtml, /<p class="lead"[^>]>([\s\S]?)</p>/i, appTitle);
const appIcon = raw(appHtml, /<img[^>]src="([^"])"/i, '../../Bilder-Fotos/Aura-Appworks.webp');
const hreflangs = (old.match(/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi) || []).join('\n  ');
const gFaq = [1, 2, 3].map(n =>
<details class="faq-item"><summary>${n}. ${appTitle}</summary><p>${appDesc}</p></details>
).join('\n    ');
const html = `




${appTitle} — ${guides} | Aura Appworks

${hreflangs}
${refStyle}

AURA APPWORKS${allGuides}
\({home}</a> &gt; <a href="index.html">\){guides} > ${appTitle}
${guides} · 100% Offline
${appTitle}
${appDesc}
✓ ${sumTitle}✓ 100% On-Device✓ Zero Cloud✓ No Abo
${tocTitle}1. ${sumTitle} · 2. ${fTitle} · 3. ${faqTitle}
1. ${sumTitle}${appDesc}
2. ${fTitle}${fSub}

${appTitle}${appDesc}
${appBtn}${allApps}

3. ${faqTitle}
${gFaq}

© 2027 Aura Appworks · Sebastian Piontek
${home}${allGuides}${legal}${privacy}${terms}
${langBar(ratgeber/${file})}
NoCloud PDF · NoCloud Studio
`;
fs.writeFileSync(full, html, 'utf8');
guidesUpdated++;
}
}
console.log(ALLE 11 SPRACHEN FERTIG! Apps: ${appsUpdated} | Ratgeber: ${guidesUpdated});
