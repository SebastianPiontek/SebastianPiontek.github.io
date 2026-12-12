import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];
const FIX = '<style id="aura-final-hover">html body .web-platform,html body .feedback-box{transition:transform .25s ease,border-color .25s ease,box-shadow .25s ease!important}html body .web-platform:hover,html body .feedback-box:hover{transform:translateY(-4px)!important;border-color:rgba(212,175,55,.75)!important;box-shadow:0 12px 30px rgba(212,175,55,.28)!important}</style>';

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8').replace(/<style id="aura-final-hover">[\s\S]*?<\/style>\s*/g, '');
  fs.writeFileSync(f, h.replace('</head>', FIX + '\n</head>'), 'utf8');
}
console.log('3D-HOVER FINAL AKTIV AUF 12 STARTSEITEN');
