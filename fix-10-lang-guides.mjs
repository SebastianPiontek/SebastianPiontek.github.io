import fs from 'node:fs';
import path from 'node:path';

const TARGETS = ['es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const ALL_LANGS = ['de', 'en', ...TARGETS];
const GUIDE_COUNT = fs.readdirSync('ratgeber').filter(f => f.endsWith('.html') && f !== 'index.html').length;

const L = {
  es: { home: 'Inicio', guides: 'Guías prácticas', all: 'Las ' + GUIDE_COUNT + ' guías →', sum: 'Lo más importante', toc: 'Índice', appBtn: 'Ver app →', allApps: 'Todas las apps', faq: 'Preguntas frecuentes' },
  fr: { home: 'Accueil', guides: 'Guides pratiques', all: 'Les ' + GUIDE_COUNT + ' guides →', sum: 'L’essentiel', toc: 'Sommaire', appBtn: 'Voir l’app →', allApps: 'Toutes les apps', faq: 'Questions fréquentes' },
  hi: { home: 'होम', guides: 'व्यावहारिक गाइड', all: 'सभी ' + GUIDE_COUNT + ' गाइड →', sum: 'मुख्य बातें', toc: 'विषय सूची', appBtn: 'ऐप देखें →', allApps: 'सभी ऐप्स', faq: 'अक्सर पूछे जाने वाले प्रश्न' },
  it: { home: 'Home', guides: 'Guide pratiche', all: 'Tutte le ' + GUIDE_COUNT + ' guide →', sum: 'In breve', toc: 'Indice', appBtn: 'Vedi app →', allApps: 'Tutte le app', faq: 'Domande frequenti' },
  ja: { home: 'ホーム', guides: '実用ガイド', all: '全' + GUIDE_COUNT + '件のガイド →', sum: '重要ポイント', toc: '目次', appBtn: 'アプリを見る →', allApps: '全アプリ', faq: 'よくある質問' },
  ko: { home: '홈', guides: '실전 가이드', all: '전체 ' + GUIDE_COUNT + '개 가이드 →', sum: '핵심 요약', toc: '목차', appBtn: '앱 보기 →', allApps: '전체 앱', faq: '자주 묻는 질문' },
  pl: { home: 'Start', guides: 'Poradniki', all: 'Wszystkie ' + GUIDE_COUNT + ' poradników →', sum: 'W skrócie', toc: 'Spis treści', appBtn: 'Zobacz aplikację →', allApps: 'Wszystkie aplikacje', faq: 'Najczęściej zadawane pytania' },
  pt: { home: 'Início', guides: 'Guias práticos', all: 'Todos os ' + GUIDE_COUNT + ' guias →', sum: 'Resumo rápido', toc: 'Índice', appBtn: 'Ver app →', allApps: 'Todos os apps', faq: 'Perguntas frequentes' },
  ru: { home: 'Главная', guides: 'Руководства', all: 'Все ' + GUIDE_COUNT + ' руководств →', sum: 'Главное кратко', toc: 'Содержание', appBtn: 'Открыть приложение →', allApps: 'Все приложения', faq: 'Частые вопросы' },
  tr: { home: 'Ana sayfa', guides: 'Rehberler', all: GUIDE_COUNT + ' rehberin tamamı →', sum: 'Özet bilgiler', toc: 'İçindekiler', appBtn: 'Uygulamayı gör →', allApps: 'Tüm uygulamalar', faq: 'Sıkça sorulan sorular' }
};

const CSS = [
  '*{box-sizing:border-box;margin:0;padding:0}',
  'body{background:#050505;color:#e4e4e7;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.7}',
  'a,a:visited,a:hover{color:#f3e5ab;text-decoration:none}',
  'header{border-bottom:1px solid rgba(212,175,55,.22);background:#080808}',
  '.nav-wrap{max-width:960px;margin:0 auto;padding:16px 22px;display:flex;justify-content:space-between;align-items:center;gap:14px}',
  '.brand{color:#d4af37;font-weight:700;letter-spacing:.14em;font-size:.9rem}',
  'main{max-width:960px;margin:0 auto;padding:38px 22px 68px}',
  '.crumb{font-size:.86rem;color:#a1a1aa;margin-bottom:18px}',
  '.badge{display:inline-block;padding:5px 14px;border-radius:999px;border:1px solid rgba(212,175,55,.35);background:rgba(212,175,55,.08);color:#d4af37;font-size:.76rem;text-transform:uppercase;margin-bottom:12px}',
  'h1{color:#f3e5ab;font-size:clamp(1.65rem,3.4vw,2.25rem);line-height:1.25;margin-bottom:16px}',
  'h2{color:#f3e5ab;font-size:1.3rem;margin:30px 0 10px}',
  '.box{background:linear-gradient(155deg,#141414,#0b0b0b);border:1px solid rgba(212,175,55,.26);border-radius:18px;padding:22px 26px;margin:20px 0}',
  '.box h3{color:#d4af37;font-size:1rem;margin-bottom:10px}',
  '.box ul{padding-left:20px;color:#d4d4d8;display:flex;flex-direction:column;gap:6px}',
  '.box li::marker{color:#d4af37}',
  '.app-banner{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap}',
  '.app-banner img{width:74px;height:74px;border-radius:18px;object-fit:cover;border:1px solid rgba(212,175,55,.45);background:#111}',
  '.btn-row{display:flex;gap:10px;flex-wrap:wrap}',
  '.btn{display:inline-flex;align-items:center;padding:11px 20px;border-radius:999px;font-weight:600;font-size:.9rem;border:1px solid rgba(212,175,55,.35)}',
  '.btn-gold{background:linear-gradient(135deg,#f3e5ab,#d4af37);color:#141108!important;border-color:#f3e5ab}',
  '.btn-outline{background:#111;color:#f3e5ab!important}',
  'details{background:#111;border:1px solid rgba(212,175,55,.22);border-radius:14px;padding:15px 20px;margin-bottom:12px}',
  'summary{cursor:pointer;color:#f3e5ab;font-weight:600}',
  'details p{color:#d4d4d8;margin-top:8px;font-size:.93rem}',
  'footer{border-top:1px solid rgba(212,175,55,.2);padding:30px 22px;text-align:center;color:#a1a1aa;font-size:.88rem}',
  '.footer-links{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-top:10px}'
].join('');

const el = (t, a, c) => '<' + t + (a ? ' ' + a : '') + '>' + c + '</' + t + '>';
const strip = s => (s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const pick = (s, re, fb = '') => { const m = s.match(re); return m ? strip(m[1]) : fb; };
const pickRaw = (s, re, fb = '') => { const m = s.match(re); return m ? m[1] : fb; };
const esc = s => s.replace(/"/g, '&quot;');

let count = 0;
for (const lang of TARGETS) {
  const tr = L[lang];
  for (const file of fs.readdirSync(lang + '/ratgeber').filter(f => f.endsWith('.html') && f !== 'index.html')) {
    const full = path.join(lang, 'ratgeber', file);
    const old = fs.readFileSync(full, 'utf8');
    const hreflangs = (old.match(/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi) || []).join('\n');
    const appFile = pickRaw(old, /href="\.\.\/apps\/([^"]+\.html)"/i, '');
    const appPath = appFile ? path.join(lang, 'apps', appFile) : '';
    const appHtml = appPath && fs.existsSync(appPath) ? fs.readFileSync(appPath, 'utf8') : '';
    const title = pick(appHtml, /<h1[^>]*>([\s\S]*?)<\/h1>/i, pick(old, /<h1[^>]*>([\s\S]*?)<\/h1>/i, file.replace('.html', '')));
    const desc = pick(appHtml, /<p class="lead"[^>]*>([\s\S]*?)<\/p>/i, title);
    const icon = pickRaw(appHtml, /class="hero-icon"[^>]*src="([^"]*)"/i, pickRaw(appHtml, /<img[^>]*src="([^"]*)"/i, '../../Bilder-Fotos/Aura-Appworks.webp'));
    const langLinks = ALL_LANGS.map(c => el('a', 'href="' + (c === 'de' ? '../../ratgeber/' + file : '../../' + c + '/ratgeber/' + file) + '"', c.toUpperCase())).join(' ');

    const head = '<meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />' +
      el('title', '', title + ' — ' + tr.guides + ' | Aura Appworks') +
      '<meta name="description" content="' + esc(desc) + '" />' + hreflangs + el('style', '', CSS);
    const body =
      el('header', '', el('div', 'class="nav-wrap"', el('a', 'href="../index.html" class="brand"', 'AURA APPWORKS') + el('a', 'href="index.html"', tr.all))) +
      el('main', '',
        el('div', 'class="crumb"', el('a', 'href="../index.html"', tr.home) + ' › ' + el('a', 'href="index.html"', tr.guides) + ' › ' + title) +
        el('span', 'class="badge"', tr.guides + ' · 100% Offline') +
        el('h1', '', title) +
        el('div', 'class="box"', el('h3', '', tr.sum) + el('ul', '', el('li', '', desc) + el('li', '', '100% On-Device · Zero Cloud Upload') + el('li', '', 'Android · AMOLED Gold UI'))) +
        el('div', 'class="box"', el('h3', '', tr.toc) + el('ul', '', el('li', '', el('a', 'href="#s1"', '1. ' + tr.sum)) + el('li', '', el('a', 'href="#faq"', '2. ' + tr.faq)))) +
        el('h2', 'id="s1"', '1. ' + tr.sum) + el('p', '', desc) +
        el('div', 'class="box app-banner"',
          '<div style="display:flex;gap:14px;align-items:center"><img src="' + icon + '" alt="' + esc(title) + '" onerror="this.onerror=null;this.src=\'../../Bilder-Fotos/Aura-Appworks.webp\'" /><div><strong style="color:#f3e5ab">' + title + '</strong><p style="color:#a1a1aa;font-size:.9rem">' + desc + '</p></div></div>' +
          el('div', 'class="btn-row"', (appFile ? el('a', 'href="../apps/' + appFile + '" class="btn btn-gold"', tr.appBtn) : '') + el('a', 'href="../index.html#apps" class="btn btn-outline"', tr.allApps))
        ) +
        el('h2', 'id="faq"', '2. ' + tr.faq) +
        el('details', '', el('summary', '', '1. ' + title) + el('p', '', desc)) +
        el('details', '', el('summary', '', '2. ' + title) + el('p', '', desc))
      ) +
      el('footer', '', el('div', '', '© 2027 Aura Appworks · Sebastian Piontek') + el('div', 'class="footer-links"', langLinks) + el('div', '', 'NoCloud PDF · NoCloud Studio'));

    fs.writeFileSync(full, '<!DOCTYPE html>' + el('html', 'lang="' + lang + '"', el('head', '', head) + el('body', '', body)), 'utf8');
    count++;
  }
}
console.log('RATGEBER FERTIG: ' + count + ' Seiten in 10 Sprachen aktualisiert (DE & EN unberuehrt)');
