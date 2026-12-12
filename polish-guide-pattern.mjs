import fs from 'node:fs';
import path from 'node:path';

const TARGETS = ['es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const APP_TITLE = {
  es: 'Aura Escáner PDF y Conversor Pro',
  fr: 'Aura Scanner PDF et Convertisseur Pro',
  hi: 'Aura PDF स्कैनर और कन्वर्टर Pro',
  it: 'Aura Scanner PDF e Convertitore Pro',
  ja: 'Aura PDFスキャナー＆コンバーター Pro',
  ko: 'Aura PDF 스캐너 및 변환기 Pro',
  pl: 'Aura Skaner PDF i Konwerter Pro',
  pt: 'Aura Scanner PDF e Conversor Pro',
  ru: 'Aura PDF-сканер и конвертер Pro',
  tr: 'Aura PDF Tarayıcı ve Dönüştürücü Pro'
};
const RELATED_GPS = {
  es: '→ Borrar datos GPS de fotos y comprimir imágenes',
  fr: '→ Supprimer les données GPS des photos et compresser',
  hi: '→ फ़ोटो से GPS डेटा हटाएँ और इमेज छोटी करें',
  it: '→ Rimuovere i dati GPS dalle foto e comprimere',
  ja: '→ 写真のGPS情報を削除して画像を圧縮する方法',
  ko: '→ 사진 GPS 위치 정보 삭제 및 이미지 압축 방법',
  pl: '→ Usuwanie danych GPS ze zdjęć i kompresja obrazów',
  pt: '→ Remover dados GPS de fotos e comprimir imagens',
  ru: '→ Удаление GPS-данных с фото и сжатие изображений',
  tr: '→ Fotoğraflardan GPS verilerini silme ve sıkıştırma'
};

let n = 0;
for (const lang of TARGETS) {
  const full = path.join(lang, 'ratgeber', 'vertraege-als-pdf-scannen.html');
  if (!fs.existsSync(full)) continue;
  let h = fs.readFileSync(full, 'utf8');
  h = h.replace('.box ol{padding-left:20px;', '.box ol{list-style:none;padding-left:0;');
  h = h.replaceAll('<details>', '<details open>');
  h = h.replace('Aura PDF Scanner & Converter Pro', APP_TITLE[lang]);
  h = h.replace('→ GPS & EXIF Offline', RELATED_GPS[lang]);
  h = h.replace(
    'aura-appworks@web.de</a></div>',
    'aura-appworks@web.de</a><a href="../../ads.txt">ads.txt</a><a href="../../app-ads.txt">app-ads.txt</a></div>'
  );
  fs.writeFileSync(full, h, 'utf8');
  n++;
}
console.log('ANGEGLICHEN: ' + n + ' Sprachen auf offenen DE-Stil');
