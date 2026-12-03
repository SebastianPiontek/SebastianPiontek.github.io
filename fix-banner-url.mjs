import fs from 'fs';

const fullImgUrl = ['https:', '', 'sebastianpiontek.github.io', 'Bilder-Fotos', 'NoCloud-PDF-Banner.webp'].join('/');

const files = [
  'index.html', 'en/index.html', 'fr/index.html', 'es/index.html',
  'it/index.html', 'pt/index.html', 'ja/index.html', 'pl/index.html',
  'tr/index.html', 'ru/index.html', 'hi/index.html', 'ko/index.html'
];

let fixed = 0;
for (const f of files) {
  if (fs.existsSync(f)) {
    let html = fs.readFileSync(f, 'utf8');
    html = html.replace(/<img[^>]*alt="NoCloud PDF by Aura Appworks"[^>]*>/g,
      '<img src="' + fullImgUrl + '" alt="NoCloud PDF by Aura Appworks" loading="lazy" style="width: 100%; max-width: 460px; border-radius: 16px; border: 1px solid rgba(212, 175, 55, 0.35); margin: 0 auto 20px auto; display: block; box-shadow: 0 12px 30px rgba(0,0,0,0.6);">'
    );
    fs.writeFileSync(f, html, 'utf8');
    fixed++;
  }
}

console.log('FERTIG! Bild-URL in ' + fixed + ' Startseiten repariert!');
