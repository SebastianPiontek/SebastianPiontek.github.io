import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('.') && entry.name !== 'node_modules') {
        results = results.concat(walk(full));
      }
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const bannerTag = '<img src="https://github.io" alt="NoCloud PDF by Aura Appworks" loading="lazy" style="width: 100%; max-width: 460px; border-radius: 16px; border: 1px solid rgba(212, 175, 55, 0.35); margin: 0 auto 20px auto; display: block; box-shadow: 0 12px 30px rgba(0,0,0,0.6);">\n';

const files = walk('.');
let count = 0;

for (const file of files) {
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes('data-i18n="nc_title"') && !html.includes('NoCloud-PDF-Banner.png')) {
    html = html.replace(/(<h2[^>]*data-i18n="nc_title"[^>]*>)/, bannerTag + '$1');
    fs.writeFileSync(file, html, 'utf8');
    count++;
  }
}

console.log('FERTIG! NoCloud-PDF-Banner in ' + count + ' Seiten eingebaut!');
