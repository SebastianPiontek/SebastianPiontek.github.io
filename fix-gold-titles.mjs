import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

const EXTRA = `
html body header nav a:not(:last-child) {
  font-size: 0.96rem !important;
  font-weight: 500 !important;
  color: #e4e4e7 !important;
}
html body .web-platform h2,
html body .web-platform h3,
html body .web-platform strong {
  color: #f3e5ab !important;
  -webkit-text-fill-color: #f3e5ab !important;
}
`;

let count = 0;
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  h = h.replace(/html body header nav a:not\(:last-child\)[\s\S]*?-webkit-text-fill-color:\s*#f3e5ab\s*!important;\s*\}/g, '');
  h = h.replace('</style>', EXTRA + '\n</style>');
  fs.writeFileSync(f, h, 'utf8');
  count++;
}
console.log('GOLD-SCHRIFT GESETZT: ' + count + ' Startseiten');
