import fs from 'node:fs';
import path from 'node:path';

const TARGETS = ['es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const CSS = [
  '*{box-sizing:border-box;margin:0;padding:0}',
  'body{background:#050505;color:#e4e4e7;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.65}',
  'a,a:visited,a:hover{color:#f3e5ab;text-decoration:none}',
  'header{border-bottom:1px solid rgba(212,175,55,.22);background:#080808}',
  '.nav-wrap{max-width:1080px;margin:0 auto;padding:16px 22px;display:flex;justify-content:space-between;align-items:center;gap:16px}',
  '.brand{color:#d4af37;font-weight:700;letter-spacing:.14em;font-size:.9rem}',
  'main{max-width:1080px;margin:0 auto;padding:44px 22px 72px}',
  '.hero{text-align:center;padding:24px 0 42px;border-bottom:1px solid rgba(212,175,55,.16);margin-bottom:44px}',
  '.hero-icon{width:96px;height:96px;object-fit:cover;border-radius:22px;border:1px solid rgba(212,175,55,.45);display:block;margin:0 auto 18px;background:#111;box-shadow:0 10px 30px rgba(212,175,55,.18)}',
  '.badge{display:inline-block;padding:5px 14px;border-radius:999px;border:1px solid rgba(212,175,55,.35);background:rgba(212,175,55,.08);color:#d4af37;font-size:.76rem;letter-spacing:.08em;text-transform:uppercase;margin-bottom:12px}',
  'h1{color:#f3e5ab;font-size:clamp(1.7rem,3.6vw,2.5rem);letter-spacing:.03em;margin-bottom:14px;line-height:1.22}',
  'h2{color:#f3e5ab;font-size:clamp(1.3rem,2.6vw,1.8rem);letter-spacing:.04em;margin-bottom:10px}',
  '.lead{max-width:700px;margin:0 auto 24px;color:#d4d4d8;font-size:1rem}',
  '.btn-row{display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:26px}',
  '.btn{display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border-radius:999px;font-weight:600;font-size:.92rem;border:1px solid rgba(212,175,55,.35);transition:transform .2s ease,box-shadow .2s ease}',
  '.btn-gold{background:linear-gradient(135deg,#f3e5ab,#d4af37);color:#141108!important;border-color:#f3e5ab}',
  '.btn-outline{background:#111;color:#f3e5ab!important}',
  '.btn:hover{transform:translateY(-2px);box-shadow:0 8px 22px rgba(212,175,55,.25)}',
  '.checks{max-width:680px;margin:0 auto;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 24px;text-align:left;color:#6ee7b7;font-size:.92rem}',
  '.sec-head{text-align:center;margin:48px 0 24px}',
  '.sec-head p{max-width:660px;margin:0 auto;color:#a1a1aa;font-size:.96rem}',
  '.grid-6{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-bottom:44px}',
  '@media(max-width:860px){.grid-6{grid-template-columns:repeat(2,minmax(0,1fr))}}',
  '@media(max-width:580px){.grid-6,.checks{grid-template-columns:1fr}}',
  '.feat-card{background:linear-gradient(160deg,#141414,#0b0b0b);border:1px solid rgba(212,175,55,.24);border-radius:18px;padding:24px;display:flex;flex-direction:column;gap:10px}',
  '.feat-icon{font-size:1.5rem;line-height:1}',
  '.feat-card h3{color:#f3e5ab;font-size:1.05rem;letter-spacing:.02em}',
  '.feat-card p{color:#d4d4d8;font-size:.9rem}',
  '.feat-card ul{padding-left:18px;color:#a1a1aa;font-size:.86rem;display:flex;flex-direction:column;gap:5px;margin-top:4px}',
  '.feat-card li::marker{color:#d4af37}',
  'table{width:100%;border-collapse:collapse;background:#101010;border:1px solid rgba(212,175,55,.24);border-radius:16px;overflow:hidden;margin-bottom:40px}',
  'th,td{padding:14px 18px;text-align:left;border-bottom:1px solid rgba(255,255,255,.08);font-size:.93rem}',
  'th{width:34%;color:#f3e5ab;background:rgba(212,175,55,.07)}',
  'details.faq-item{background:#111;border:1px solid rgba(212,175,55,.22);border-radius:14px;padding:16px 20px;margin-bottom:12px}',
  'details.faq-item summary{cursor:pointer;color:#f3e5ab;font-weight:600;font-size:.96rem}',
  'details.faq-item p{color:#d4d4d8;font-size:.92rem;margin-top:10px}',
  '.guide-banner{background:linear-gradient(145deg,#151515,#0c0c0c);border:1px solid rgba(212,175,55,.32);border-radius:18px;padding:22px 26px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-top:36px}',
  'footer{border-top:1px solid rgba(212,175,55,.2);padding:32px 22px;text-align:center;color:#a1a1aa;font-size:.88rem}',
  '.footer-links{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-top:12px}'
].join('');

let fixed = 0;
for (const lang of TARGETS) {
  for (const file of fs.readdirSync(lang + '/apps').filter(f => f.endsWith('.html'))) {
    const full = path.join(lang, 'apps', file);
    let h = fs.readFileSync(full, 'utf8');
    h = h.replace(/<style[\s\S]*?<\/style>/gi, '');
    h = h.replace('</head>', '<style>' + CSS + '</style></head>');
    h = h.replace(/class="hero-icon"(?!\s+onerror)/g, 'class="hero-icon" onerror="this.onerror=null;this.src=\'../../Bilder-Fotos/Aura-Appworks.webp\'"');
    fs.writeFileSync(full, h, 'utf8');
    fixed++;
  }
}
console.log('DESIGN REPARIERT: ' + fixed + ' App-Detailseiten in 10 Sprachen');
