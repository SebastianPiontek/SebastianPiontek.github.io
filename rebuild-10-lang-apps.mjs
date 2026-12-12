import fs from 'node:fs';
import path from 'node:path';

const TARGETS = ['es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const ALL_LANGS = ['de', 'en', ...TARGETS];

const T = {
  es: { back: '← Volver al resumen', play: 'Descargar en Google Play', homeBtn: 'Ver en la página principal', featBtn: 'Descubrir funciones', soon: 'Muy pronto', sec1: 'Funciones y ventajas principales', sec2: 'Excelencia técnica', sec3: 'Preguntas frecuentes', gBtn: 'Leer guía →', c: ['Procesamiento 100 % local', 'Sin nube ni registro', 'Diseño AMOLED negro y oro', 'Sin suscripción mensual'], h: ['Funcionamiento offline', 'Privacidad local', 'Exportación precisa', '12 idiomas nativos', 'Pago único justo', 'Aura Appworks'], rows: [['Arquitectura', '100 % local en el dispositivo'], ['Plataforma', 'Smartphones y tablets Android'], ['Pantalla', 'AMOLED (#000000) y oro (#D4AF37)'], ['Idiomas', 'DE, EN, ES, FR, HI, IT, JA, KO, PL, PT, RU, TR'], ['Licencia', 'Base gratuita + pase Lifetime'], ['Privacidad', 'Cero subidas a la nube · Alemania']] },
  fr: { back: '← Retour à l’aperçu', play: 'Télécharger sur Google Play', homeBtn: 'Voir sur l’accueil', featBtn: 'Découvrir les fonctions', soon: 'Bientôt disponible', sec1: 'Fonctions et avantages clés', sec2: 'Excellence technique', sec3: 'Questions fréquentes', gBtn: 'Lire le guide →', c: ['Traitement 100 % local', 'Sans cloud ni compte', 'Design AMOLED noir et or', 'Sans abonnement mensuel'], h: ['Mode hors ligne', 'Confidentialité locale', 'Exportation propre', '12 langues intégrées', 'Achat unique équitable', 'Aura Appworks'], rows: [['Architecture', '100 % locale sur l’appareil'], ['Plateforme', 'Smartphones et tablettes Android'], ['Écran', 'AMOLED (#000000) et or (#D4AF37)'], ['Langues', 'DE, EN, ES, FR, HI, IT, JA, KO, PL, PT, RU, TR'], ['Licence', 'Base gratuite + pass Lifetime'], ['Confidentialité', 'Zéro envoi cloud · Allemagne']] },
  hi: { back: '← मुख्य सूची पर लौटें', play: 'Google Play से डाउनलोड करें', homeBtn: 'मुख्य पृष्ठ पर देखें', featBtn: 'फ़ीचर देखें', soon: 'जल्द उपलब्ध', sec1: 'मुख्य फ़ीचर और लाभ', sec2: 'तकनीकी उत्कृष्टता', sec3: 'अक्सर पूछे जाने वाले प्रश्न', gBtn: 'गाइड पढ़ें →', c: ['100% डिवाइस पर प्रोसेसिंग', 'बिना क्लाउड और लॉगिन', 'AMOLED ब्लैक और गोल्ड डिज़ाइन', 'कोई मासिक सब्सक्रिप्शन नहीं'], h: ['ऑफ़लाइन प्रदर्शन', 'स्थानीय गोपनीयता', 'सटीक एक्सपोर्ट', '12 भाषाओं का समर्थन', 'एक बार का उचित भुगतान', 'Aura Appworks'], rows: [['आर्किटेक्चर', '100% ऑन-डिवाइस'], ['प्लेटफ़ॉर्म', 'Android स्मार्टफोन और टैबलेट'], ['डिस्प्ले', 'AMOLED (#000000) और गोल्ड (#D4AF37)'], ['भाषाएँ', 'DE, EN, ES, FR, HI, IT, JA, KO, PL, PT, RU, TR'], ['लाइसेंस', 'मुफ़्त बेस + Lifetime पास'], ['गोपनीयता', 'क्लाउड अपलोड नहीं · जर्मनी']] },
  it: { back: '← Torna alla panoramica', play: 'Scarica su Google Play', homeBtn: 'Vedi in home', featBtn: 'Scopri le funzioni', soon: 'Prossimamente', sec1: 'Funzioni e vantaggi principali', sec2: 'Eccellenza tecnica', sec3: 'Domande frequenti', gBtn: 'Leggi la guida →', c: ['Elaborazione 100% locale', 'Senza cloud né account', 'Design AMOLED nero e oro', 'Nessun abbonamento mensile'], h: ['Uso offline completo', 'Privacy sul dispositivo', 'Esportazione pulita', '12 lingue integrate', 'Acquisto singolo equo', 'Aura Appworks'], rows: [['Architettura', '100% locale sul dispositivo'], ['Piattaforma', 'Smartphone e tablet Android'], ['Schermo', 'AMOLED (#000000) e oro (#D4AF37)'], ['Lingue', 'DE, EN, ES, FR, HI, IT, JA, KO, PL, PT, RU, TR'], ['Licenza', 'Base gratuita + pass Lifetime'], ['Privacy', 'Zero caricamenti cloud · Germania']] },
  ja: { back: '← 一覧へ戻る', play: 'Google Play で入手', homeBtn: 'トップページで見る', featBtn: '機能を見る', soon: '近日公開', sec1: '主な機能と特長', sec2: '技術仕様', sec3: 'よくある質問', gBtn: 'ガイドを読む →', c: ['端末内で100%ローカル処理', 'クラウド・登録不要', 'AMOLED ブラック＆ゴールド', '月額サブスクなし'], h: ['完全オフライン動作', '端末内プライバシー保護', '高精度エクスポート', '12言語ネイティブ対応', '買い切り型の公正設計', 'Aura Appworks'], rows: [['設計', '100% オンデバイス処理'], ['対応端末', 'Android スマートフォン・タブレット'], ['表示', 'AMOLED (#000000) ＆ ゴールド (#D4AF37)'], ['言語', 'DE, EN, ES, FR, HI, IT, JA, KO, PL, PT, RU, TR'], ['ライセンス', '無料版 + Lifetime パス'], ['プライバシー', 'クラウド送信ゼロ · ドイツ開発']] }
};
Object.assign(T, {
  ko: { back: '← 목록으로 돌아가기', play: 'Google Play에서 받기', homeBtn: '메인에서 보기', featBtn: '기능 살펴보기', soon: '출시 예정', sec1: '핵심 기능 및 장점', sec2: '기술 사양', sec3: '자주 묻는 질문', gBtn: '가이드 보기 →', c: ['기기 내 100% 로컬 처리', '클라우드·회원가입 불필요', 'AMOLED 블랙 & 골드 디자인', '월간 구독 없음'], h: ['완전 오프라인 실행', '로컬 개인정보 보호', '깔끔한 파일 내보내기', '12개 언어 기본 지원', '합리적인 일회성 결제', 'Aura Appworks'], rows: [['아키텍처', '100% 온디바이스 처리'], ['플랫폼', 'Android 스마트폰 및 태블릿'], ['화면', 'AMOLED (#000000) & 골드 (#D4AF37)'], ['지원 언어', 'DE, EN, ES, FR, HI, IT, JA, KO, PL, PT, RU, TR'], ['라이선스', '무료 기본 + Lifetime 패스'], ['개인정보', '클라우드 업로드 없음 · 독일 개발']] },
  pl: { back: '← Powrót do przeglądu', play: 'Pobierz w Google Play', homeBtn: 'Zobacz na głównej', featBtn: 'Poznaj funkcje', soon: 'Wkrótce dostępne', sec1: 'Najważniejsze funkcje i zalety', sec2: 'Doskonałość techniczna', sec3: 'Najczęściej zadawane pytania', gBtn: 'Czytaj poradnik →', c: ['Przetwarzanie 100% lokalne', 'Bez chmury i konta', 'Styl AMOLED czerń i złoto', 'Bez miesięcznej subskrypcji'], h: ['Praca offline', 'Lokalna prywatność', 'Czysty eksport plików', '12 języków w aplikacji', 'Uczciwy zakup jednorazowy', 'Aura Appworks'], rows: [['Architektura', '100% lokalnie na urządzeniu'], ['Platforma', 'Smartfony i tablety Android'], ['Ekran', 'AMOLED (#000000) i złoto (#D4AF37)'], ['Języki', 'DE, EN, ES, FR, HI, IT, JA, KO, PL, PT, RU, TR'], ['Licencja', 'Darmowa baza + Lifetime Pass'], ['Prywatność', 'Zero wysyłania do chmury · Niemcy']] },
  pt: { back: '← Voltar à visão geral', play: 'Baixar no Google Play', homeBtn: 'Ver na página inicial', featBtn: 'Explorar recursos', soon: 'Disponível em breve', sec1: 'Recursos e vantagens principais', sec2: 'Excelência técnica', sec3: 'Perguntas frequentes', gBtn: 'Ler guia →', c: ['Processamento 100% local', 'Sem nuvem nem cadastro', 'Design AMOLED preto e ouro', 'Sem assinatura mensal'], h: ['Funcionamento offline', 'Privacidade no aparelho', 'Exportação limpa', '12 idiomas integrados', 'Pagamento único justo', 'Aura Appworks'], rows: [['Arquitetura', '100% local no dispositivo'], ['Plataforma', 'Smartphones e tablets Android'], ['Tela', 'AMOLED (#000000) e ouro (#D4AF37)'], ['Idiomas', 'DE, EN, ES, FR, HI, IT, JA, KO, PL, PT, RU, TR'], ['Licença', 'Base gratuita + passe Lifetime'], ['Privacidade', 'Zero envio para a nuvem · Alemanha']] },
  ru: { back: '← Назад к обзору', play: 'Скачать в Google Play', homeBtn: 'На главную', featBtn: 'Смотреть функции', soon: 'Скоро будет доступно', sec1: 'Ключевые функции и преимущества', sec2: 'Техническое совершенство', sec3: 'Частые вопросы', gBtn: 'Читать руководство →', c: ['100% локальная обработка', 'Без облака и регистрации', 'Дизайн AMOLED чёрный и золото', 'Без ежемесячной подписки'], h: ['Работа офлайн', 'Локальная приватность', 'Чистый экспорт файлов', '12 встроенных языков', 'Разовая покупка без подписок', 'Aura Appworks'], rows: [['Архитектура', '100% локально на устройстве'], ['Платформа', 'Смартфоны и планшеты Android'], ['Экран', 'AMOLED (#000000) и золото (#D4AF37)'], ['Языки', 'DE, EN, ES, FR, HI, IT, JA, KO, PL, PT, RU, TR'], ['Лицензия', 'Бесплатная база + Lifetime Pass'], ['Приватность', 'Без загрузки в облако · Германия']] },
  tr: { back: '← Genel bakışa dön', play: 'Google Play’den indir', homeBtn: 'Ana sayfada gör', featBtn: 'Özellikleri keşfet', soon: 'Yakında kullanıma sunulacak', sec1: 'Temel özellikler ve avantajlar', sec2: 'Teknik mükemmellik', sec3: 'Sıkça sorulan sorular', gBtn: 'Rehberi oku →', c: ['%100 cihaz içi işleme', 'Bulut ve hesap gerektirmez', 'AMOLED siyah ve altın tasarım', 'Aylık abonelik yok'], h: ['Çevrimdışı çalışma', 'Yerel gizlilik koruması', 'Temiz dosya dışa aktarma', '12 yerleşik dil desteği', 'Tek seferlik adil ödeme', 'Aura Appworks'], rows: [['Mimari', '%100 cihaz üzerinde'], ['Platform', 'Android telefon ve tabletler'], ['Ekran', 'AMOLED (#000000) ve altın (#D4AF37)'], ['Diller', 'DE, EN, ES, FR, HI, IT, JA, KO, PL, PT, RU, TR'], ['Lisans', 'Ücretsiz temel + Lifetime Pass'], ['Gizlilik', 'Buluta yükleme yok · Almanya']] }
});
const ICONS = ['📷', '🪪', '🔍', '🛠', '🖨', '🔐'];
const el = (t, a, c) => '<' + t + (a ? ' ' + a : '') + '>' + c + '</' + t + '>';
const strip = s => (s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const pick = (s, re, fb = '') => { const m = s.match(re); return m ? strip(m[1]) : fb; };
const pickRaw = (s, re, fb = '') => { const m = s.match(re); return m ? m[1] : fb; };
const esc = s => s.replace(/"/g, '&quot;');

const refCss = (fs.readFileSync('apps/pdf-scanner.html', 'utf8').match(/<style[\s\S]*?<\/style>/i) || [''])[0];
const extraCss = el('style', '', '.hero{text-align:center}.hero-icon{display:block;margin:0 auto 18px}.lead{margin:0 auto 22px}.btn-row{justify-content:center}.checks{max-width:760px;margin:0 auto;text-align:left}.sec-head{text-align:center}.sec-head p{margin:0 auto}');

let updated = 0;
for (const lang of TARGETS) {
  const tr = T[lang];
  for (const file of fs.readdirSync(lang + '/apps').filter(f => f.endsWith('.html'))) {
    const full = path.join(lang, 'apps', file);
    const old = fs.readFileSync(full, 'utf8');
    const title = pick(old, /<h1[^>]*>([\s\S]*?)<\/h1>/i, file.replace('.html', ''));
    const badge = pick(old, /class="badge"[^>]*>([\s\S]*?)<\/span>/i, 'Aura Appworks · v1.0 Pro');
    const desc = pick(old, /<meta[^>]*name="description"[^>]*content="([^"]*)"/i, pick(old, /<p[^>]*>([\s\S]*?)<\/p>/i, title));
    const icon = pickRaw(old, /<img[^>]*src="([^"]*)"/i, '../../Bilder-Fotos/Aura-Appworks.webp');
    const hreflangs = (old.match(/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi) || []).join('\n');
    const deHtml = fs.existsSync('apps/' + file) ? fs.readFileSync('apps/' + file, 'utf8') : '';
    const playUrl = pickRaw(deHtml, /href="(https:\/\/play\.google\.com\/store\/apps\/details[^"]+)"/i, '');
    const gHref = pickRaw(deHtml, /href="\.\.\/(ratgeber\/[^"]+\.html)"/i, 'ratgeber/index.html');

    const storeBtn = playUrl
      ? el('a', 'href="' + playUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn-gold"', '▶ ' + tr.play)
      : el('span', 'class="btn btn-gold btn-store-soon" data-i18n="new_soon"', tr.soon);

    const cards = tr.h.map((heading, idx) =>
      el('article', 'class="feat-card"',
        el('div', 'class="feat-icon"', ICONS[idx]) +
        el('h3', '', heading) +
        el('p', '', desc) +
        el('ul', '', tr.c.map(pt => el('li', '', pt)).join(''))
      )
    ).join('');
    const rows = tr.rows.map(([k, v]) => el('tr', '', el('th', '', k) + el('td', '', v))).join('');
    const faqs = tr.h.slice(0, 5).map(heading =>
      el('details', 'class="faq-item"', el('summary', '', heading + ' — ' + title) + el('p', '', desc))
    ).join('');
    const langLinks = ALL_LANGS.map(c =>
      el('a', 'href="' + (c === 'de' ? '../../apps/' + file : '../../' + c + '/apps/' + file) + '"', c.toUpperCase())
    ).join(' ');

    const head = '<meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />' +
      el('title', '', title + ' | Aura Appworks') +
      '<meta name="description" content="' + esc(desc) + '" />' + hreflangs + refCss + extraCss;
    const body =
      el('header', '', el('div', 'class="nav-wrap"', el('a', 'href="../index.html#apps"', tr.back) + el('a', 'href="../index.html" class="brand"', 'AURA APPWORKS'))) +
      el('main', '',
        el('section', 'class="hero"',
          '<img src="' + icon + '" alt="' + esc(title) + '" class="hero-icon" />' +
          el('div', '', el('span', 'class="badge"', badge) + el('h1', '', title)) +
          el('p', 'class="lead"', desc) +
          el('div', 'class="btn-row"', storeBtn + el('a', 'href="../../apps/' + file + '" class="btn btn-outline"', '🌐 ' + tr.homeBtn) + el('a', 'href="#vorteile" class="btn btn-outline"', tr.featBtn)) +
          el('div', 'class="checks"', tr.c.map(pt => el('div', '', '✓ ' + pt)).join(''))
        ) +
        el('div', 'class="sec-head" id="vorteile"', el('h2', '', tr.sec1) + el('p', '', desc)) +
        el('div', 'class="grid-6"', cards) +
        el('div', 'class="sec-head"', el('h2', '', tr.sec2)) +
        el('table', '', el('tbody', '', rows)) +
        el('div', 'class="sec-head"', el('h2', '', tr.sec3)) + faqs +
        el('div', 'class="guide-banner"', el('strong', '', '📖 ' + title) + el('a', 'href="../' + gHref + '" class="btn btn-gold"', tr.gBtn))
      ) +
      el('footer', '',
        el('div', '', '© 2027 Aura Appworks · Sebastian Piontek') +
        el('div', 'class="footer-links"', langLinks) +
        el('div', '', 'NoCloud PDF · NoCloud Studio')
      );

    fs.writeFileSync(full, '<!DOCTYPE html>' + el('html', 'lang="' + lang + '"', el('head', '', head) + el('body', '', body)), 'utf8');
    updated++;
  }
}
console.log('FERTIG: ' + updated + ' App-Detailseiten in 10 Sprachen aktualisiert (DE & EN unberuehrt)');
