import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

const NAV_GOLD = `<style id="aura-nav-gold">
html body header nav a:not(.btn-gold):not(.cta-btn):not([href="#apps"]),
html body header nav button:not(.btn-gold):not(.cta-btn) {
  font-size: 0.96rem !important;
  font-weight: 500 !important;
  color: #f3e5ab !important;
  -webkit-text-fill-color: #f3e5ab !important;
  letter-spacing: 0.01em !important;
}
html body header nav a:not(.btn-gold):not(.cta-btn):not([href="#apps"]):hover,
html body header nav button:not(.btn-gold):not(.cta-btn):hover {
  color: #d4af37 !important;
  -webkit-text-fill-color: #d4af37 !important;
}
</style>`;

let count = 0;
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  h = h.replace(/<style id="aura-nav-gold">[\s\S]*?<\/style>\s*/g, '');
  h = h.replace('</head>', NAV_GOLD + '\n</head>');
  fs.writeFileSync(f, h, 'utf8');
  count++;
}
console.log('HEADER-LINKS EINHEITLICH GOLD & GLEICH GROSS: ' + count + ' Startseiten');
