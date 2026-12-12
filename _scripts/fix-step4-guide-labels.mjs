import fs from 'node:fs';
import path from 'node:path';

const TARGETS = ['es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const LABELS = {
  'Aura Handheld & Pocket Pro': {
    es: 'Aura Emulador Portátil Pocket Pro', fr: 'Aura Émulateur Console Portable Pro',
    hi: 'Aura हैंडहेल्ड और पॉकेट एमुलेटर Pro', it: 'Aura Emulatore Portatile Pocket Pro',
    ja: 'Aura 携帯ゲーム機エミュレーター Pro', ko: 'Aura 휴대용 에뮬레이터 Pro',
    pl: 'Aura Emulator Konsol Przenośnych Pro', pt: 'Aura Emulador Portátil Pocket Pro',
    ru: 'Aura Портативный эмулятор Pro', tr: 'Aura El Konsolu Emülatörü Pro'
  },
  'Aura Retro Emulator': {
    es: 'Aura Emulador Retro', fr: 'Aura Émulateur Rétro',
    hi: 'Aura रेट्रो एमुलेटर', it: 'Aura Emulatore Retro',
    ja: 'Aura レトロエミュレーター', ko: 'Aura 레트로 에뮬레이터',
    pl: 'Aura Emulator Retro', pt: 'Aura Emulador Retrô',
    ru: 'Aura Ретро-эмулятор', tr: 'Aura Retro Emülatör'
  },
  'Aura CD Emulator Pro': {
    es: 'Aura Emulador CD Pro', fr: 'Aura Émulateur CD Pro',
    hi: 'Aura CD एमुलेटर Pro', it: 'Aura Emulatore CD Pro',
    ja: 'Aura CDエミュレーター Pro', ko: 'Aura CD 에뮬레이터 Pro',
    pl: 'Aura Emulator CD Pro', pt: 'Aura Emulador CD Pro',
    ru: 'Aura CD-эмулятор Pro', tr: 'Aura CD Emülatörü Pro'
  },
  'Aura Wissensquiz Pro': {
    es: 'Aura Quiz de Cultura General Pro', fr: 'Aura Quiz Culture Générale Pro',
    hi: 'Aura सामान्य ज्ञान क्विज़ Pro', it: 'Aura Quiz Cultura Generale Pro',
    ja: 'Aura 総合クイズ Pro', ko: 'Aura 상식 퀴즈 Pro',
    pl: 'Aura Quiz Wiedzy Pro', pt: 'Aura Quiz de Conhecimentos Pro',
    ru: 'Aura Викторина знаний Pro', tr: 'Aura Bilgi Yarışması Pro'
  },
  'Aura Precision Audio Pro': {
    es: 'Aura Generador de Frecuencias Pro', fr: 'Aura Générateur de Fréquences Pro',
    hi: 'Aura ऑडियो और फ़्रीक्वेंसी जनरेटर Pro', it: 'Aura Generatore di Frequenze Pro',
    ja: 'Aura 周波数ジェネレーター Pro', ko: 'Aura 주파수 발생기 Pro',
    pl: 'Aura Generator Częstotliwości Pro', pt: 'Aura Gerador de Frequências Pro',
    ru: 'Aura Генератор частот Pro', tr: 'Aura Frekans Üreteci Pro'
  },
  'Aura Clean & Space': {
    es: 'Aura Limpiador de Almacenamiento Pro', fr: 'Aura Nettoyeur de Stockage Pro',
    hi: 'Aura स्टोरेज और कैश क्लीनर Pro', it: 'Aura Pulizia Memoria Pro',
    ja: 'Aura ストレージ整理 Pro', ko: 'Aura 저장공간 정리 Pro',
    pl: 'Aura Analizator Pamięci Pro', pt: 'Aura Limpador de Armazenamento Pro',
    ru: 'Aura Очистка памяти Pro', tr: 'Aura Depolama Temizleyici Pro'
  }
};

let touched = 0;
let replaced = 0;
for (const lang of TARGETS) {
  const file = path.join(lang, 'ratgeber', 'index.html');
  if (!fs.existsSync(file)) continue;
  let h = fs.readFileSync(file, 'utf8');
  const orig = h;
  for (const [src, dict] of Object.entries(LABELS)) {
    if (h.includes(src)) {
      const count = h.split(src).length - 1;
      h = h.split(src).join(dict[lang]);
      replaced += count;
    }
  }
  if (h !== orig) {
    fs.writeFileSync(file, h, 'utf8');
    touched++;
  }
}
console.log('PUNKT 4 FERTIG: ' + replaced + ' App-Labels in ' + touched + ' Ratgeber-Uebersichten uebersetzt');
