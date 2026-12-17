import fs from 'node:fs';
import path from 'node:path';

const KOFI_URL = 'https://ko-fi.com';

const KOFI = {
  de: {
    badge: 'Freiwillige Unterstützung',
    title: 'Projektförderung &amp; Kaffeekasse',
    text: 'Aura Appworks steht für ehrliche Softwareentwicklung aus Deutschland – ohne Datenhunger, Tracking oder versteckte Abofallen. Sämtliche Applikationen und Web-Plattformen bieten frei nutzbare Basisversionen sowie faire, einmalige Pro-Optionen für erweiterte Funktionen. Wenn dir meine Werkzeuge den Alltag erleichtern und du meine kontinuierliche, unabhängige Arbeit unterstützen möchtest, freue ich mich sehr über einen freiwilligen Beitrag zur Kaffeekasse.',
    btn: 'Entwickler unterstützen auf Ko-fi ➔'
  },
  en: {
    badge: 'Voluntary Support',
    title: 'Project Funding &amp; Tip Jar',
    text: 'Aura Appworks stands for honest software engineering from Germany – with zero data hunger, tracking, or hidden subscription traps. All applications and web platforms offer free-to-use base versions alongside fair, one-time Pro options for advanced features. If my tools make your everyday life easier and you would like to support my continuous, independent work, I truly appreciate a voluntary contribution to the tip jar.',
    btn: 'Support the Developer on Ko-fi ➔'
  },
  es: {
    badge: 'Apoyo voluntario',
    title: 'Financiación del proyecto y bote de café',
    text: 'Aura Appworks apuesta por el desarrollo honesto de software desde Alemania, sin hambre de datos, rastreo ni suscripciones ocultas. Todas las aplicaciones y plataformas web ofrecen versiones básicas gratuitas y opciones Pro únicas y justas. Si mis herramientas te facilitan el día a día y deseas apoyar mi trabajo independiente, agradezco mucho una aportación voluntaria.',
    btn: 'Apoyar al desarrollador en Ko-fi ➔'
  },
  fr: {
    badge: 'Soutien volontaire',
    title: 'Soutien au projet &amp; Cagnotte café',
    text: 'Aura Appworks incarne un développement logiciel honnête depuis l’Allemagne – sans collecte de données, sans pistage ni abonnement caché. Toutes les applications et plateformes web proposent des versions de base gratuites et des options Pro uniques et équitables. Si mes outils vous simplifient le quotidien, toute contribution volontaire soutient directement ce travail indépendant.',
    btn: 'Soutenir le développeur sur Ko-fi ➔'
  },
  hi: {
    badge: 'स्वैच्छिक सहयोग',
    title: 'प्रोजेक्ट सहयोग और कॉफ़ी जार',
    text: 'Aura Appworks जर्मनी से ईमानदार सॉफ्टवेयर विकास का प्रतीक है – बिना डेटा संग्रह, ट्रैकिंग या छिपे सब्सक्रिप्शन के। सभी ऐप्स और वेब प्लेटफ़ॉर्म निःशुल्क बेसिक संस्करण और उचित वन-टाइम Pro विकल्प देते हैं। यदि मेरे टूल आपके रोज़मर्रा के काम को आसान बनाते हैं, तो मैं आपके स्वैच्छिक योगदान का हृदय से स्वागत करता हूँ।',
    btn: 'Ko-fi पर डेवलपर का समर्थन करें ➔'
  },
  it: {
    badge: 'Supporto volontario',
    title: 'Sostegno al progetto e Cassa caffè',
    text: 'Aura Appworks rappresenta uno sviluppo software onesto dalla Germania – senza fame di dati, tracciamento o abbonamenti nascosti. Tutte le app e le piattaforme web offrono versioni base gratuite e opzioni Pro una tantum eque. Se i miei strumenti ti semplificano la giornata, apprezzo molto un contributo volontario.',
    btn: 'Supporta lo sviluppatore su Ko-fi ➔'
  },
  ja: {
    badge: '任意サポート',
    title: 'プロジェクト支援・コーヒー基金',
    text: 'Aura Appworksはドイツ発の誠実なソフトウェア開発を掲げ、データ収集・追跡・隠れたサブスクを一切行いません。すべてのアプリとWebツールは無料の基本版と公正な買い切りPro版を提供しています。日々の作業に役立ちましたら、独立した開発への任意のご支援を心より歓迎いたします。',
    btn: 'Ko-fiで開発者を支援する ➔'
  },
  ko: {
    badge: '자발적 후원',
    title: '프로젝트 후원 &amp; 커피 팁 박스',
    text: 'Aura Appworks는 데이터 수집, 추적, 숨겨진 구독 함정 없는 정직한 독일 소프트웨어 개발을 지향합니다. 모든 앱과 웹 플랫폼은 무료 기본 버전과 공정한 일회성 Pro 옵션을 제공합니다. 제 도구들이 일상에 도움이 된다면 독립적인 개발을 위한 자발적인 후원에 깊이 감사드립니다.',
    btn: 'Ko-fi에서 개발자 후원하기 ➔'
  },
  pl: {
    badge: 'Dobrowolne wsparcie',
    title: 'Wsparcie projektu i Kasa na kawę',
    text: 'Aura Appworks to uczciwe tworzenie oprogramowania z Niemiec – bez zbierania danych, śledzenia i ukrytych subskrypcji. Wszystkie aplikacje i platformy webowe oferują darmowe wersje podstawowe oraz uczciwe, jednorazowe opcje Pro. Jeśli moje narzędzia ułatwiają Ci codzienność, będę wdzięczny za dobrowolne wsparcie.',
    btn: 'Wesprzyj twórcę na Ko-fi ➔'
  },
  pt: {
    badge: 'Apoio voluntário',
    title: 'Apoio ao projeto e Caixinha do café',
    text: 'A Aura Appworks representa o desenvolvimento honesto de software na Alemanha – sem coleta de dados, rastreamento ou assinaturas ocultas. Todos os aplicativos e plataformas web oferecem versões básicas gratuitas e opções Pro únicas e justas. Se minhas ferramentas facilitam seu dia a dia, agradeço muito uma contribuição voluntária.',
    btn: 'Apoiar o desenvolvedor no Ko-fi ➔'
  },
  ru: {
    badge: 'Добровольная поддержка',
    title: 'Поддержка проекта и копилка на кофе',
    text: 'Aura Appworks — это честная разработка программного обеспечения из Германии без сбора данных, слежки и скрытых подписок. Все приложения и веб-платформы предлагают бесплатные базовые версии и честные разовые Pro-опции. Если мои инструменты помогают вам в повседневных задачах, буду искренне рад добровольной поддержке.',
    btn: 'Поддержать разработчика на Ko-fi ➔'
  },
  tr: {
    badge: 'Gönüllü Destek',
    title: 'Proje Desteği ve Kahve Kumbarası',
    text: 'Aura Appworks, Almanya’dan veri açlığı, takip veya gizli abonelik tuzakları olmayan dürüst yazılım geliştirmeyi temsil eder. Tüm uygulamalar ve web platformları ücretsiz temel sürümler ve adil tek seferlik Pro seçenekleri sunar. Araçlarım günlük işlerinizi kolaylaştırıyorsa gönüllü katkınızdan büyük mutluluk duyarım.',
    btn: 'Ko-fi üzerinden geliştiriciyi destekle ➔'
  }
};

const CSS = `<style id="aura-kofi-box">
.kofi-box{background:var(--card-bg);border:1px solid var(--border-gold);border-radius:24px;padding:34px 30px;margin:28px 0 42px;text-align:center;box-shadow:inset 0 1px 0 rgba(252,246,186,.28),0 6px 24px rgba(0,0,0,.55);transition:transform .25s ease,border-color .25s ease,box-shadow .25s ease}
.kofi-box:hover{transform:translateY(-4px);border-color:rgba(212,175,55,.78);box-shadow:0 12px 30px rgba(212,175,55,.28)}
.kofi-box h3{font-family:var(--font-heading);font-size:1.55rem;color:var(--gold-champagne);margin:8px 0 12px}
.kofi-box p{max-width:740px;margin:0 auto 22px;color:var(--text-body);font-size:.95rem;line-height:1.65}
</style>`;

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  const lang = f === 'index.html' ? 'de' : f.split(/[\\/]/)[0];
  const k = KOFI[lang];
  let h = fs.readFileSync(f, 'utf8');

  // 1. "Web-Tools" aus der Text-Linkgruppe holen und als gleichwertigen Gold-Button links neben "Apps entdecken" in .nav-btn-group setzen
  const webLinkMatch = h.match(/<a data-i18n="nav_webtools" href="#web-suite">([\s\S]*?)<\/a>/);
  const webLabel = webLinkMatch ? webLinkMatch[1] : 'Web-Tools';
  h = h.replace(/<a data-i18n="nav_webtools" href="#web-suite">[\s\S]*?<\/a>\s*/g, '');
  if (!h.includes('class="btn-header-cta" data-i18n="nav_webtools"')) {
    h = h.replace(
      /(<div class="nav-btn-group">)/,
      '$1<a class="btn-header-cta" data-i18n="nav_webtools" href="#web-suite">' + webLabel + '</a>'
    );
  }

  // 2. Kaffeekassen-Kachel direkt unter der Entwicklerkarte (#entwickler) einbinden
  h = h.replace(/<style id="aura-kofi-box">[\s\S]*?<\/style>\s*/g, '');
  h = h.replace(/<section class="kofi-box"[\s\S]*?<\/section>\s*/g, '');
  h = h.replace('</head>', CSS + '\n</head>');

  const kofiHtml = `<section class="kofi-box" id="kaffeekasse">
  <span class="badge-hero" style="margin-bottom:8px">☕ ${k.badge}</span>
  <h3>${k.title}</h3>
  <p>${k.text}</p>
  <a class="btn-header-cta" href="${KOFI_URL}" rel="noopener noreferrer" target="_blank" style="padding:12px 26px;font-size:.95rem">${k.btn}</a>
</section>`;

  const devIdx = h.indexOf('id="entwickler"');
  if (devIdx !== -1) {
    const devEnd = h.indexOf('</section>', devIdx);
    if (devEnd !== -1) {
      const insertPos = devEnd + '</section>'.length;
      h = h.slice(0, insertPos) + '\n\n' + kofiHtml + h.slice(insertPos);
    }
  }

  fs.writeFileSync(f, h, 'utf8');
}
console.log('HEADER GOLD-BUTTONS & KAFFEEKASSEN-KACHEL AUF ALLEN 12 STARTSEITEN AKTIV');
