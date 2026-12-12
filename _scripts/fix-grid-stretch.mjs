import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];
const RULE = '<style id="aura-grid-align">.apps-grid,.app-grid,.cards-grid,[class*="app-grid"]{align-items:start!important}.app-card{align-self:start!important;height:auto!important}</style>';

let count = 0;
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  h = h.replace(/<style id="aura-grid-align">[\s\S]*?<\/style>\s*/g, '');
  h = h.replace('</head>', RULE + '\n</head>');
  fs.writeFileSync(f, h, 'utf8');
  count++;
}
console.log('GRID-HOEHE KORRIGIERT: ' + count + ' Startseiten');
