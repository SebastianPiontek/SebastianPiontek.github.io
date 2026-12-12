import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

let count = 0;
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  h = h.replace(
    /header nav a\s*\{[\s\S]*?\}/,
    `header nav a:not(:last-child) {
  font-size: 0.96rem !important;
  font-weight: 500 !important;
  color: #e4e4e7 !important;
  letter-spacing: 0.01em !important;
  padding: 6px 4px !important;
}`
  );
  h = h.replace(
    /header nav a:hover\s*\{[\s\S]*?\}/,
    `header nav a:not(:last-child):hover {
  color: #f3e5ab !important;
}`
  );
  fs.writeFileSync(f, h, 'utf8');
  count++;
}
console.log('HEADER-BUTTON REPARIERT: ' + count + ' Startseiten');
