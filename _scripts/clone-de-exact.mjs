import fs from 'node:fs';
import path from 'node:path';

export function cloneDePage(relPath, dictByLang) {
  const deHtml = fs.readFileSync(relPath, 'utf8');
  let count = 0;

  for (const [lang, pairs] of Object.entries(dictByLang)) {
    const target = path.join(lang, relPath);
    let h = deHtml.replace(/<html[^>]*lang="[^"]*"/i, '<html lang="' + lang + '"');
    h = h.replace(/(href|src)="\.\.\/(Bilder-Fotos|impressum\.html|datenschutz\.html|nutzungsbedingungen\.html|ads\.txt|app-ads\.txt)/g, '$1="../../$2');

    const sorted = Object.entries(pairs).sort((a, b) => b[0].length - a[0].length);
    for (const [deText, trText] of sorted) {
      h = h.split(deText).join(trText);
    }

    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, h, 'utf8');
    count++;
  }
  console.log('1:1 KOPIERT (' + relPath + '): ' + count + ' Sprachen mit exaktem DE-Layout');
}
