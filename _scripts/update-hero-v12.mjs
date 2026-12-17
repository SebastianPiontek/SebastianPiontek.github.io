import fs from 'node:fs';
import path from 'node:path';

const HERO = {
  de: {
    t1: 'Erstklassige Apps &amp; Web-Tools',
    t2: 'für deinen Alltag.',
    sub: 'Entdecke schlanke, hochpräzise Android-Applikationen und datenschutzsichere Web-Tools. Zu 100 % lokal und ohne lästige Abofallen.'
  },
  en: {
    t1: 'Premium Apps &amp; Web Tools',
    t2: 'for your everyday life.',
    sub: 'Discover lean, high-precision Android applications and privacy-first web tools. 100% local and free from annoying subscription traps.'
  },
  es: {
    t1: 'Apps y herramientas web de primera',
    t2: 'para tu día a día.',
    sub: 'Descubre aplicaciones Android ligeras y de alta precisión junto con herramientas web privadas. 100 % locales y sin trampas de suscripción.'
  },
  fr: {
    t1: 'Applications &amp; outils web d’exception',
    t2: 'pour votre quotidien.',
    sub: 'Découvrez des applications Android légères et précises ainsi que des outils web respectueux de votre vie privée. 100 % locaux et sans abonnement caché.'
  },
  hi: {
    t1: 'उत्कृष्ट ऐप्स और वेब टूल',
    t2: 'आपके दैनिक जीवन के लिए।',
    sub: 'हल्के, सटीक Android ऐप्स और गोपनीयता-सुरक्षित वेब टूल खोजें। 100% लोकल और बिना किसी झंझट भरे सब्सक्रिप्शन के।'
  },
  it: {
    t1: 'App e strumenti web di prima classe',
    t2: 'per la tua vita quotidiana.',
    sub: 'Scopri applicazioni Android leggere e precise e strumenti web sicuri per la privacy. 100% locali e senza trappole di abbonamento.'
  },
  ja: {
    t1: '毎日を彩る一流のアプリ＆Webツール',
    t2: 'あなたの日常のために。',
    sub: '軽量で高精度なAndroidアプリとプライバシー重視のWebツールを体験してください。100%ローカル処理で面倒なサブスクもありません。'
  },
  ko: {
    t1: '최고 품질의 앱 &amp; 웹 도구',
    t2: '당신의 일상을 위해.',
    sub: '가볍고 정밀한 Android 앱과 개인정보를 지키는 웹 도구를 만나보세요. 100% 로컬 처리로 번거로운 구독이 없습니다.'
  },
  pl: {
    t1: 'Najwyższej klasy aplikacje i narzędzia webowe',
    t2: 'na każdy dzień.',
    sub: 'Odkryj lekkie, precyzyjne aplikacje na Androida i bezpieczne narzędzia przeglądarkowe. W 100% lokalnie i bez uciążliwych subskrypcji.'
  },
  pt: {
    t1: 'Apps e ferramentas web de primeira classe',
    t2: 'para o seu dia a dia.',
    sub: 'Descubra aplicações Android leves e precisas e ferramentas web seguras para a privacidade. 100% locais e sem armadilhas de assinatura.'
  },
  ru: {
    t1: 'Первоклассные приложения и веб-инструменты',
    t2: 'для вашей повседневной жизни.',
    sub: 'Откройте для себя лёгкие, точные Android-приложения и безопасные веб-инструменты. На 100% локально и без навязчивых подписок.'
  },
  tr: {
    t1: 'Birinci sınıf uygulamalar ve web araçları',
    t2: 'günlük yaşamınız için.',
    sub: 'Hafif, hassas Android uygulamalarını ve gizlilik odaklı web araçlarını keşfedin. %100 yerel ve abonelik tuzakları olmadan.'
  }
};

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  const lang = f === 'index.html' ? 'de' : f.split(/[\\/]/)[0];
  const cfg = HERO[lang];
  let h = fs.readFileSync(f, 'utf8');

  // HTML-Hero-Elemente aktualisieren
  h = h.replace(/(<[^>]*data-i18n="hero_title_1"[^>]*>)[\s\S]*?(<\/[^>]+>)/, '$1' + cfg.t1 + '$2');
  h = h.replace(/(<[^>]*data-i18n="hero_title_2"[^>]*>)[\s\S]*?(<\/[^>]+>)/, '$1' + cfg.t2 + '$2');
  h = h.replace(/(<[^>]*data-i18n="hero_sub"[^>]*>)[\s\S]*?(<\/[^>]+>)/, '$1' + cfg.sub + '$2');

  // Inline-translations-Objekt in der Datei synchron halten
  for (const [k, v] of Object.entries(HERO)) {
    const rx = new RegExp('("' + k + '"\\s*:\\s*\\{[\\s\\S]*?"hero_title_1"\\s*:\\s*)"[^"]*"([\\s\\S]*?"hero_title_2"\\s*:\\s*)"[^"]*"([\\s\\S]*?"hero_sub"\\s*:\\s*)"[^"]*"');
    h = h.replace(rx, '$1"' + v.t1.replaceAll('&amp;', '&') + '"$2"' + v.t2 + '"$3"' + v.sub + '"');
  }

  fs.writeFileSync(f, h, 'utf8');
}
console.log('HERO-BEREICH AUF ALLEN 12 STARTSEITEN AKTUALISIERT');
