import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];
const RULE = `<style id="aura-grid-align">
.apps-grid,.app-grid,.cards-grid,[class*="app-grid"]{align-items:start!important}
.app-card{align-self:start!important;height:auto!important;overflow:visible!important}
.app-card::after,.app-card::before{display:none!important;content:none!important}
.app-card > div:first-child,.app-card header,.app-card .app-head{min-height:98px!important;display:flex!important;align-items:center!important}
.app-card:has(details[open]){z-index:50!important}
.app-card details{position:relative!important;border:none!important;padding:0!important;background:transparent!important}
.app-card details[open] > :not(summary){
  position:absolute!important;
  top:calc(100% + 6px)!important;
  left:0!important;
  right:0!important;
  margin:0!important;
  z-index:80!important;
  background:#0d0d0d!important;
  border:1px solid rgba(212,175,55,.6)!important;
  border-radius:12px!important;
  padding:14px 18px 14px 28px!important;
  box-shadow:0 18px 40px rgba(0,0,0,.96),0 0 18px rgba(212,175,55,.16)!important;
}
</style>`;

let count = 0;
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  h = h.replace(/<style id="aura-grid-align">[\s\S]*?<\/style>\s*/g, '');
  h = h.replace('</head>', RULE + '\n</head>');
  fs.writeFileSync(f, h, 'utf8');
  count++;
}
console.log('FINALER KARTEN-FEINSCHLIFF: ' + count + ' Startseiten');
