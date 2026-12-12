import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];
const safeStyle = '<style id="aura-hover-fix">.web-platform,.feedback-box{transition:transform .25s ease,border-color .25s ease,box-shadow .25s ease}.web-platform:hover,.feedback-box:hover{transform:translateY(-3px)!important;border-color:rgba(212,175,55,.65)!important;box-shadow:0 8px 25px rgba(212,175,55,.28)!important}</style>';

let fixed = 0;
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  h = h.replace(/<svg aria-hidden="true" class="usp-arrow"[^>]*><path d="M7 17 17 7"><\/path><path d="M8 7h9v9"><\/path><\/svg>/g, '');
  h = h.replace(/<style id="aura-hover-fix">[\s\S]*?<\/style>/g, safeStyle);
  fs.writeFileSync(f, h, 'utf8');
  fixed++;
}
console.log('REPARIERT: ' + fixed + ' Startseiten');
