import fs from 'node:fs';
import path from 'node:path';

const LANGS = ['es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const ALL_FOREIGN = ['en', ...LANGS];

const MAP = [
  [/Aura PDF[- ]Scanner/i, {
    es: 'Aura Escáner PDF y Conversor Pro', fr: 'Aura Scanner PDF et Convertisseur Pro',
    hi: 'Aura PDF स्कैनर और कन्वर्टर Pro', it: 'Aura Scanner PDF e Convertitore Pro',
    ja: 'Aura PDFスキャナー＆変換 Pro', ko: 'Aura PDF 스캐너 및 변환기 Pro',
    pl: 'Aura Skaner PDF i Konwerter Pro', pt: 'Aura Scanner PDF e Conversor Pro',
    ru: 'Aura PDF-сканер и конвертер Pro', tr: 'Aura PDF Tarayıcı ve Dönüştürücü Pro'
  }],
  [/Aura Not(?:e|izen)\s*Pro/i, {
    es: 'Aura Notas Pro', fr: 'Aura Notes Pro',
    hi: 'Aura नोट्स Pro', it: 'Aura Note Pro',
    ja: 'Aura メモ帳 Pro', ko: 'Aura 메모 Pro',
    pl: 'Aura Notatki Pro', pt: 'Aura Notas Pro',
    ru: 'Aura Заметки Pro', tr: 'Aura Notlar Pro'
  }],
  [/Aura (?:Currency Converter|Währungsrechner)/i, {
    es: 'Aura Conversor de Divisas Pro', fr: 'Aura Convertisseur de Devises Pro',
    hi: 'Aura मुद्रा परिवर्तक Pro', it: 'Aura Convertitore di Valuta Pro',
    ja: 'Aura 通貨換算 Pro', ko: 'Aura 환율 계산기 Pro',
    pl: 'Aura Przelicznik Walut Pro', pt: 'Aura Conversor de Moedas Pro',
    ru: 'Aura Конвертер валют Pro', tr: 'Aura Döviz Çevirici Pro'
  }],
  [/Aura (?:Image Converter|Bild-Konverter)/i, {
    es: 'Aura Conversor de Imágenes Pro', fr: 'Aura Convertisseur d’Images Pro',
    hi: 'Aura इमेज कन्वर्टर Pro', it: 'Aura Convertitore Immagini Pro',
    ja: 'Aura 画像変換・圧縮 Pro', ko: 'Aura 이미지 변환·압축 Pro',
    pl: 'Aura Konwerter Obrazów Pro', pt: 'Aura Conversor de Imagens Pro',
    ru: 'Aura Конвертер изображений Pro', tr: 'Aura Görsel Dönüştürücü Pro'
  }],
  [/Aura E-Book(?:\s+Reader)?\s*Pro/i, {
    es: 'Aura Lector E-Book Pro', fr: 'Aura Lecteur E-Book Pro',
    hi: 'Aura ई-बुक रीडर Pro', it: 'Aura Lettore E-Book Pro',
    ja: 'Aura 電子書籍リーダー Pro', ko: 'Aura 전자책 리더 Pro',
    pl: 'Aura Czytnik E-Book Pro', pt: 'Aura Leitor de E-Book Pro',
    ru: 'Aura Читалка E-Book Pro', tr: 'Aura E-Kitap Okuyucu Pro'
  }],
  [/Aura (?:Calculator|Rechner)\s*Pro/i, {
    es: 'Aura Calculadora Pro', fr: 'Aura Calculatrice Pro',
    hi: 'Aura कैलकुलेटर Pro', it: 'Aura Calcolatrice Pro',
    ja: 'Aura 電卓 Pro', ko: 'Aura 계산기 Pro',
    pl: 'Aura Kalkulator Pro', pt: 'Aura Calculadora Pro',
    ru: 'Aura Калькулятор Pro', tr: 'Aura Hesap Makinesi Pro'
  }],
  [/Aura QR/i, {
    es: 'Aura Escáner QR y Barras Pro', fr: 'Aura Scanner QR et Codes-Barres Pro',
    hi: 'Aura QR और बारकोड स्कैनर Pro', it: 'Aura Scanner QR e Codici Pro',
    ja: 'Aura QR・バーコードリーダー Pro', ko: 'Aura QR 및 바코드 스캐너 Pro',
    pl: 'Aura Skaner QR i Kodów Pro', pt: 'Aura Leitor QR e Código de Barras Pro',
    ru: 'Aura QR и штрих-код сканер Pro', tr: 'Aura QR ve Barkod Tarayıcı Pro'
  }],
  [/Aura (?:Decibel|Dezibel)/i, {
    es: 'Aura Sonómetro Decibelios Pro', fr: 'Aura Sonomètre Décibels Pro',
    hi: 'Aura डेसिबल ध्वनि मीटर Pro', it: 'Aura Fonometro Decibel Pro',
    ja: 'Aura デシベル騒音計 Pro', ko: 'Aura 데시벨 소음 측정기 Pro',
    pl: 'Aura Miernik Decybeli Pro', pt: 'Aura Decibelímetro Pro',
    ru: 'Aura Шумомер Децибел Pro', tr: 'Aura Desibel Ses Ölçer Pro'
  }],
  [/Aura (?:Compass|Kompass)/i, {
    es: 'Aura Brújula Pro', fr: 'Aura Boussole Pro',
    hi: 'Aura कंपास Pro', it: 'Aura Bussola Pro',
    ja: 'Aura コンパス Pro', ko: 'Aura 나침반 Pro',
    pl: 'Aura Kompas Pro', pt: 'Aura Bússola Pro',
    ru: 'Aura Компас Pro', tr: 'Aura Pusula Pro'
  }],
  [/Aura NetSpeed/i, {
    es: 'Aura Test de Velocidad Pro', fr: 'Aura Test de Débit Pro',
    hi: 'Aura इंटरनेट स्पीड टेस्ट Pro', it: 'Aura Speed Test Pro',
    ja: 'Aura 通信速度テスト Pro', ko: 'Aura 인터넷 속도 측정 Pro',
    pl: 'Aura Test Prędkości Pro', pt: 'Aura Teste de Velocidade Pro',
    ru: 'Aura Тест скорости Pro', tr: 'Aura Hız Testi Pro'
  }],
  [/Aura (?:Storage|Speicher|Clean)/i, {
    es: 'Aura Limpiador de Memoria Pro', fr: 'Aura Nettoyeur de Stockage Pro',
    hi: 'Aura स्टोरेज क्लीनर Pro', it: 'Aura Pulizia Memoria Pro',
    ja: 'Aura ストレージ整理 Pro', ko: 'Aura 저장공간 정리 Pro',
    pl: 'Aura Analizator Pamięci Pro', pt: 'Aura Limpador de Memória Pro',
    ru: 'Aura Очистка памяти Pro', tr: 'Aura Depolama Temizleyici Pro'
  }],
  [/Aura (?:Device Info|Geräte-Info)/i, {
    es: 'Aura Info del Dispositivo Pro', fr: 'Aura Infos Appareil Pro',
    hi: 'Aura डिवाइस इन्फो Pro', it: 'Aura Info Dispositivo Pro',
    ja: 'Aura 端末情報・診断 Pro', ko: 'Aura 기기 정보 Pro',
    pl: 'Aura Diagnostyka Sprzętu Pro', pt: 'Aura Info do Dispositivo Pro',
    ru: 'Aura Диагностика устройства Pro', tr: 'Aura Cihaz Bilgisi Pro'
  }],
  [/Aura ZIP/i, {
    es: 'Aura Extractor ZIP Pro', fr: 'Aura Extracteur ZIP Pro',
    hi: 'Aura ZIP एक्सट्रैक्टर Pro', it: 'Aura Gestore ZIP Pro',
    ja: 'Aura ZIP・書庫解凍 Pro', ko: 'Aura ZIP 압축 해제 Pro',
    pl: 'Aura Archiwizator ZIP Pro', pt: 'Aura Extrator ZIP Pro',
    ru: 'Aura Архиватор ZIP Pro', tr: 'Aura ZIP Açıcı Pro'
  }],
  [/Aura IQ/i, {
    es: 'Aura Test de CI y Lógica Pro', fr: 'Aura Test de QI et Logique Pro',
    hi: 'Aura IQ टेस्ट और लॉजिक Pro', it: 'Aura Test QI e Logica Pro',
    ja: 'Aura IQテスト・論理 Pro', ko: 'Aura IQ 테스트 및 논리 Pro',
    pl: 'Aura Test IQ i Logiki Pro', pt: 'Aura Teste de QI Pro',
    ru: 'Aura IQ-тест и логика Pro', tr: 'Aura IQ Testi Pro'
  }],
  [/Aura (?:Aptitude|Einstellungstest)/i, {
    es: 'Aura Entrenador de Oposiciones Pro', fr: 'Aura Prépa Tests de Sélection Pro',
    hi: 'Aura भर्ती परीक्षा ट्रेनर Pro', it: 'Aura Test Selezione Pro',
    ja: 'Aura 適性検査トレーナー Pro', ko: 'Aura 적성검사 트레이너 Pro',
    pl: 'Aura Trener Testów Pro', pt: 'Aura Treinador de Concursos Pro',
    ru: 'Aura Тренажёр тестов Pro', tr: 'Aura Sınav Koçu Pro'
  }]
];

const cardTitleRx = new RegExp('"(card_\\d+_title)"\\s*:\\s*"([^"]+)"', 'g');
let fallbackCount = 0;
let jsonTitleCount = 0;

for (const lang of ALL_FOREIGN) {
  const file = path.join(lang, 'index.html');
  if (!fs.existsSync(file)) continue;
  let html = fs.readFileSync(file, 'utf8');

  const beforeFb = html;
  html = html.split("this.src='Bilder-Fotos/").join("this.src='../Bilder-Fotos/");
  if (html !== beforeFb) fallbackCount++;

  if (LANGS.includes(lang)) {
    html = html.replace(cardTitleRx, (m, key, val) => {
      for (const [rx, dict] of MAP) {
        if (rx.test(val) && dict[lang]) {
          jsonTitleCount++;
          return '"' + key + '": "' + dict[lang] + '"';
        }
      }
      return m;
    });
  }

  fs.writeFileSync(file, html, 'utf8');
}

console.log('FERTIG! Fallback-Icons repariert: ' + fallbackCount + ' | JS-Kartentitel uebersetzt: ' + jsonTitleCount);
