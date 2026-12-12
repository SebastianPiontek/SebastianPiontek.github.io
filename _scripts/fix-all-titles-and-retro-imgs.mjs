import fs from 'node:fs';
import path from 'node:path';

const LANGS = ['es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const ALL_FOREIGN = ['en', ...LANGS];

const TITLES = {
  'pdf-scanner': {
    es: 'Aura Escáner PDF y Conversor Pro', fr: 'Aura Scanner PDF et Convertisseur Pro',
    hi: 'Aura PDF स्कैनर और कन्वर्टर Pro', it: 'Aura Scanner PDF e Convertitore Pro',
    ja: 'Aura PDFスキャナー＆変換 Pro', ko: 'Aura PDF 스캐너 및 변환기 Pro',
    pl: 'Aura Skaner PDF i Konwerter Pro', pt: 'Aura Scanner PDF e Conversor Pro',
    ru: 'Aura PDF-сканер и конвертер Pro', tr: 'Aura PDF Tarayıcı ve Dönüştürücü Pro'
  },
  'note-pro': {
    es: 'Aura Notas Pro – Seguro y Local', fr: 'Aura Notes Pro – Sûr et Local',
    hi: 'Aura नोट्स Pro – सुरक्षित और लोकल', it: 'Aura Note Pro – Sicuro e Locale',
    ja: 'Aura メモ帳 Pro – 安全・ローカル', ko: 'Aura 메모 Pro – 안전·로컬',
    pl: 'Aura Notatki Pro – Bezpieczne i Lokalne', pt: 'Aura Notas Pro – Seguro e Local',
    ru: 'Aura Заметки Pro – Локально и надёжно', tr: 'Aura Notlar Pro – Güvenli ve Yerel'
  },
  'currency': {
    es: 'Aura Conversor de Divisas Pro', fr: 'Aura Convertisseur de Devises Pro',
    hi: 'Aura मुद्रा परिवर्तक Pro', it: 'Aura Convertitore di Valuta Pro',
    ja: 'Aura 通貨換算 Pro', ko: 'Aura 환율 계산기 Pro',
    pl: 'Aura Przelicznik Walut Pro', pt: 'Aura Conversor de Moedas Pro',
    ru: 'Aura Конвертер валют Pro', tr: 'Aura Döviz Çevirici Pro'
  },
  'image-converter': {
    es: 'Aura Conversor de Imágenes Pro', fr: 'Aura Convertisseur d’Images Pro',
    hi: 'Aura इमेज कन्वर्टर Pro', it: 'Aura Convertitore Immagini Pro',
    ja: 'Aura 画像変換・圧縮 Pro', ko: 'Aura 이미지 변환·압축 Pro',
    pl: 'Aura Konwerter Obrazów Pro', pt: 'Aura Conversor de Imagens Pro',
    ru: 'Aura Конвертер изображений Pro', tr: 'Aura Görsel Dönüştürücü Pro'
  },
  'ebook-pro': {
    es: 'Aura Lector E-Book Pro', fr: 'Aura Lecteur E-Book Pro',
    hi: 'Aura ई-बुक रीडर Pro', it: 'Aura Lettore E-Book Pro',
    ja: 'Aura 電子書籍リーダー Pro', ko: 'Aura 전자책 리더 Pro',
    pl: 'Aura Czytnik E-Book Pro', pt: 'Aura Leitor de E-Book Pro',
    ru: 'Aura Читалка E-Book Pro', tr: 'Aura E-Kitap Okuyucu Pro'
  },
  'dictaphone': {
    es: 'Aura Grabadora de Voz y Notas', fr: 'Aura Dictaphone et Mémo Vocal',
    hi: 'Aura वॉइस रिकॉर्डर और मेमो', it: 'Aura Registratore Vocale e Memo',
    ja: 'Aura ボイスレコーダー＆メモ', ko: 'Aura 음성 녹음기 및 메모',
    pl: 'Aura Dyktafon i Notatki Głosowe', pt: 'Aura Gravador de Voz e Notas',
    ru: 'Aura Диктофон и голосовые заметки', tr: 'Aura Ses Kaydedici ve Notlar'
  },
  'tts-ocr': {
    es: 'Aura Lector de Texto y OCR Pro', fr: 'Aura Lecteur Vocal et OCR Pro',
    hi: 'Aura टेक्स्ट रीडर और OCR Pro', it: 'Aura Lettore Vocale e OCR Pro',
    ja: 'Aura テキスト読み上げ＆OCR Pro', ko: 'Aura 텍스트 읽어주기 및 OCR Pro',
    pl: 'Aura Lektor Tekstu i OCR Pro', pt: 'Aura Leitor de Texto e OCR Pro',
    ru: 'Aura Чтение текста и OCR Pro', tr: 'Aura Metin Okuyucu ve OCR Pro'
  },
  'calculator': {
    es: 'Aura Calculadora Pro', fr: 'Aura Calculatrice Pro',
    hi: 'Aura कैलकुलेटर Pro', it: 'Aura Calcolatrice Pro',
    ja: 'Aura 電卓 Pro', ko: 'Aura 계산기 Pro',
    pl: 'Aura Kalkulator Pro', pt: 'Aura Calculadora Pro',
    ru: 'Aura Калькулятор Pro', tr: 'Aura Hesap Makinesi Pro'
  },
  'qr-scanner': {
    es: 'Aura Escáner QR y Barras Pro', fr: 'Aura Scanner QR et Codes-Barres Pro',
    hi: 'Aura QR और बारकोड स्कैनर Pro', it: 'Aura Scanner QR e Codici Pro',
    ja: 'Aura QR・バーコードリーダー Pro', ko: 'Aura QR 및 바코드 스캐너 Pro',
    pl: 'Aura Skaner QR i Kodów Pro', pt: 'Aura Leitor QR e Código de Barras Pro',
    ru: 'Aura QR и штрих-код сканер Pro', tr: 'Aura QR ve Barkod Tarayıcı Pro'
  },
  'decibel': {
    es: 'Aura Sonómetro Decibelios Pro', fr: 'Aura Sonomètre Décibels Pro',
    hi: 'Aura डेसिबल ध्वनि मीटर Pro', it: 'Aura Fonometro Decibel Pro',
    ja: 'Aura デシベル騒音計 Pro', ko: 'Aura 데시벨 소음 측정기 Pro',
    pl: 'Aura Miernik Decybeli Pro', pt: 'Aura Decibelímetro Pro',
    ru: 'Aura Шумомер Децибел Pro', tr: 'Aura Desibel Ses Ölçer Pro'
  },
  'compass': {
    es: 'Aura Brújula Pro – GPS y Nivel', fr: 'Aura Boussole Pro – GPS et Niveau',
    hi: 'Aura कंपास Pro – GPS और नेविगेशन', it: 'Aura Bussola Pro – GPS e Livella',
    ja: 'Aura コンパス Pro – GPS・方位磁針', ko: 'Aura 나침반 Pro – GPS 및 수평계',
    pl: 'Aura Kompas Pro – GPS i Poziomica', pt: 'Aura Bússola Pro – GPS e Nível',
    ru: 'Aura Компас Pro – GPS и уровень', tr: 'Aura Pusula Pro – GPS ve Su Terazisi'
  },
  'netspeed': {
    es: 'Aura Test de Velocidad WiFi Pro', fr: 'Aura Test de Débit WiFi Pro',
    hi: 'Aura इंटरनेट स्पीड टेस्ट Pro', it: 'Aura Speed Test WiFi Pro',
    ja: 'Aura 通信速度テスト Pro', ko: 'Aura 인터넷 속도 측정 Pro',
    pl: 'Aura Test Prędkości Sieci Pro', pt: 'Aura Teste de Velocidade Pro',
    ru: 'Aura Тест скорости сети Pro', tr: 'Aura İnternet Hız Testi Pro'
  },
  'cleaner': {
    es: 'Aura Limpiador de Almacenamiento Pro', fr: 'Aura Nettoyeur de Stockage Pro',
    hi: 'Aura स्टोरेज और कैश क्लीनर Pro', it: 'Aura Pulizia Memoria Pro',
    ja: 'Aura ストレージ整理 Pro', ko: 'Aura 저장공간 정리 Pro',
    pl: 'Aura Analizator Pamięci Pro', pt: 'Aura Limpador de Armazenamento Pro',
    ru: 'Aura Очистка памяти Pro', tr: 'Aura Depolama Temizleyici Pro'
  },
  'device-info': {
    es: 'Aura Info del Dispositivo Pro', fr: 'Aura Infos Appareil et Matériel Pro',
    hi: 'Aura डिवाइस इन्फो और हार्डवेयर Pro', it: 'Aura Info Dispositivo Pro',
    ja: 'Aura 端末情報・診断 Pro', ko: 'Aura 기기 정보 및 진단 Pro',
    pl: 'Aura Diagnostyka Sprzętu Pro', pt: 'Aura Info do Dispositivo Pro',
    ru: 'Aura Диагностика устройства Pro', tr: 'Aura Cihaz Bilgisi ve Test Pro'
  },
  'zip': {
    es: 'Aura Extractor ZIP y Archivos Pro', fr: 'Aura Extracteur ZIP et Archives Pro',
    hi: 'Aura ZIP और आर्काइव एक्सट्रैक्टर Pro', it: 'Aura Gestore ZIP e Archivi Pro',
    ja: 'Aura ZIP・書庫解凍 Pro', ko: 'Aura ZIP 압축 해제 Pro',
    pl: 'Aura Archiwizator ZIP Pro', pt: 'Aura Extrator ZIP e Arquivos Pro',
    ru: 'Aura Архиватор ZIP Pro', tr: 'Aura ZIP ve Arşiv Açıcı Pro'
  },
  'precision-audio': {
    es: 'Aura Generador de Frecuencias Pro', fr: 'Aura Générateur de Fréquences Pro',
    hi: 'Aura ऑडियो और फ़्रीक्वेंसी जनरेटर Pro', it: 'Aura Generatore di Frequenze Pro',
    ja: 'Aura 周波数ジェネレーター Pro', ko: 'Aura 주파수 발생기 Pro',
    pl: 'Aura Generator Częstotliwości Pro', pt: 'Aura Gerador de Frequências Pro',
    ru: 'Aura Генератор частот Pro', tr: 'Aura Frekans Üreteci Pro'
  },
  'json-base64': {
    es: 'Aura Estudio JSON y Base64', fr: 'Aura Studio JSON et Base64',
    hi: 'Aura JSON और Base64 स्टूडियो', it: 'Aura Studio JSON e Base64',
    ja: 'Aura JSON・Base64 スタジオ', ko: 'Aura JSON 및 Base64 스튜디오',
    pl: 'Aura Studio JSON i Base64', pt: 'Aura Estúdio JSON e Base64',
    ru: 'Aura JSON и Base64 Студия', tr: 'Aura JSON ve Base64 Stüdyosu'
  },
  'iq-test': {
    es: 'Aura Test de CI y Lógica Pro', fr: 'Aura Test de QI et Logique Pro',
    hi: 'Aura IQ टेस्ट और लॉजिक ट्रेनर Pro', it: 'Aura Test QI e Logica Pro',
    ja: 'Aura IQテスト・論理トレーニング Pro', ko: 'Aura IQ 테스트 및 논리 훈련 Pro',
    pl: 'Aura Test IQ i Logiki Pro', pt: 'Aura Teste de QI e Lógica Pro',
    ru: 'Aura IQ-тест и логика Pro', tr: 'Aura IQ Testi ve Mantık Pro'
  },
  'aptitude': {
    es: 'Aura Entrenador de Oposiciones Pro', fr: 'Aura Prépa Tests de Sélection Pro',
    hi: 'Aura भर्ती परीक्षा ट्रेनर Pro', it: 'Aura Allenatore Test Selezione Pro',
    ja: 'Aura 適性検査トレーナー Pro', ko: 'Aura 적성검사 트레이너 Pro',
    pl: 'Aura Trener Testów Rekrutacyjnych Pro', pt: 'Aura Treinador de Concursos Pro',
    ru: 'Aura Тренажёр тестов приёма Pro', tr: 'Aura Mülakat ve Sınav Koçu Pro'
  },
  'handheld': {
    es: 'Aura Emulador Portátil Pocket Pro', fr: 'Aura Émulateur Console Portable Pro',
    hi: 'Aura हैंडहेल्ड और पॉकेट एमुलेटर Pro', it: 'Aura Emulatore Portatile Pocket Pro',
    ja: 'Aura 携帯ゲーム機エミュレーター Pro', ko: 'Aura 휴대용 에뮬레이터 Pro',
    pl: 'Aura Emulator Konsol Przenośnych Pro', pt: 'Aura Emulador Portátil Pocket Pro',
    ru: 'Aura Портативный эмулятор Pro', tr: 'Aura El Konsolu Emülatörü Pro'
  },
  'retro': {
    es: 'Aura Emulador Retro', fr: 'Aura Émulateur Rétro',
    hi: 'Aura रेट्रो एमुलेटर', it: 'Aura Emulatore Retro',
    ja: 'Aura レトロエミュレーター', ko: 'Aura 레트로 에뮬레이터',
    pl: 'Aura Emulator Retro', pt: 'Aura Emulador Retrô',
    ru: 'Aura Ретро-эмулятор', tr: 'Aura Retro Emülatör'
  },
  'cd-emu': {
    es: 'Aura Emulador CD Pro', fr: 'Aura Émulateur CD Pro',
    hi: 'Aura CD एमुलेटर Pro', it: 'Aura Emulatore CD Pro',
    ja: 'Aura CDエミュレーター Pro', ko: 'Aura CD 에뮬레이터 Pro',
    pl: 'Aura Emulator CD Pro', pt: 'Aura Emulador CD Pro',
    ru: 'Aura CD-эмулятор Pro', tr: 'Aura CD Emülatörü Pro'
  },
  'quiz': {
    es: 'Aura Quiz de Cultura General Pro', fr: 'Aura Quiz Culture Générale Pro',
    hi: 'Aura सामान्य ज्ञान क्विज़ Pro', it: 'Aura Quiz Cultura Generale Pro',
    ja: 'Aura 総合クイズ Pro', ko: 'Aura 상식 퀴즈 Pro',
    pl: 'Aura Quiz Wiedzy Pro', pt: 'Aura Quiz de Conhecimentos Pro',
    ru: 'Aura Викторина знаний Pro', tr: 'Aura Genel Kültür Bilgi Yarışması Pro'
  }
};

const MATCHERS = [
  ['pdf-scanner', /Aura PDF[- ]Scanner/i],
  ['note-pro', /Aura Not(?:e|izen)\s*Pro/i],
  ['currency', /Aura (?:Currency Converter|Währungsrechner)/i],
  ['image-converter', /Aura (?:Image Converter|Bild-Konverter)/i],
  ['ebook-pro', /Aura E-Book(?:\s+Reader)?\s*Pro/i],
  ['dictaphone', /Aura (?:Dictaphone|Diktiergerät|Voice Recorder)/i],
  ['tts-ocr', /Aura (?:Text[- ]Vorleser|Text[- ]to[- ]Speech|Speech Pro)/i],
  ['calculator', /Aura (?:Calculator|Rechner)\s*Pro/i],
  ['qr-scanner', /Aura QR/i],
  ['decibel', /Aura (?:Decibel|Dezibel)/i],
  ['compass', /Aura (?:Compass|Kompass)/i],
  ['netspeed', /Aura NetSpeed/i],
  ['cleaner', /Aura (?:Storage|Speicher|Clean)/i],
  ['device-info', /Aura (?:Device Info|Geräte-Info)/i],
  ['zip', /Aura ZIP/i],
  ['precision-audio', /Aura (?:Precision Audio|Audio- & Frequenz)/i],
  ['json-base64', /Aura JSON/i],
  ['iq-test', /Aura IQ/i],
['aptitude', /Aura (?:Aptitude|Einstellungstest)/i],
['handheld', /Aura Handheld/i],
['retro', /Aura Retro Emulator/i],
['cd-emu', /Aura CD Emulator/i],
['quiz', /Aura (?:Knowledge Quiz|Wissensquiz)/i]
];
let imgFixed = 0;
let titlesFixed = 0;
for (const lang of ALL_FOREIGN) {
const file = path.join(lang, 'index.html');
if (!fs.existsSync(file)) continue;
let html = fs.readFileSync(file, 'utf8');
const beforeImg = html;
  html = html.split('"Bilder-Fotos/').join('"../Bilder-Fotos/').split('"/Bilder-Fotos/').join('"../Bilder-Fotos/');
if (html !== beforeImg) imgFixed++;
if (LANGS.includes(lang)) {
    html = html.replace(new RegExp('<h3([^>]*)>([\\s\\S]*?)<\\x2fh3>', 'g'), (m, attrs, text) => {
const clean = text.replace(/<[^>]+>/g, '').trim();
for (const [key, rx] of MATCHERS) {
if (rx.test(clean) && TITLES[key]?.[lang]) {
titlesFixed++;
        return '<h3' + attrs + '>' + TITLES[key][lang] + '</h3>';
}
}
return m;
});
}
fs.writeFileSync(file, html, 'utf8');
}
console.log('FERTIG! Bildpfade repariert: ' + imgFixed + ' | Ueberschriften uebersetzt: ' + titlesFixed);
