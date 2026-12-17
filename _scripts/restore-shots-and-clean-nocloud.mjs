import fs from 'node:fs';
import path from 'node:path';

const SLUGS = {
  'Diktiergerät': 'voice-recorder', 'Sprachmemo': 'voice-recorder', 'Dictaphone': 'voice-recorder', 'Grabadora': 'voice-recorder', 'Dictáfono': 'voice-recorder', 'Registrazione': 'voice-recorder', 'ボイスレコーダー': 'voice-recorder', '음성 녹음': 'voice-recorder', 'Dyktafon': 'voice-recorder', 'Gravador': 'voice-recorder', 'Диктофон': 'voice-recorder', 'Ses Kaydedici': 'voice-recorder',
  'Text Vorleser': 'text-reader', 'OCR Pro': 'text-reader', 'Text Reader': 'text-reader', 'Lector de texto': 'text-reader', 'Lecteur de texte': 'text-reader', 'Lettore di testi': 'text-reader', 'テキスト読み上げ': 'text-reader', '텍스트 읽어주기': 'text-reader', 'Czytnik tekstu': 'text-reader', 'Leitor de texto': 'text-reader', 'Чтение текста': 'text-reader', 'Metin Okuyucu': 'text-reader',
  'Frequenzgenerator': 'precision-audio', 'Frequency': 'precision-audio', 'Frecuencias': 'precision-audio', 'Fréquences': 'precision-audio', 'Frequenze': 'precision-audio', '周波数': 'precision-audio', '주파수': 'precision-audio', 'Częstotliwości': 'precision-audio', 'Frequências': 'precision-audio', 'частот': 'precision-audio', 'Frekans': 'precision-audio',
  'JSON': 'json-base64',
  'Handheld': 'handheld-pocket-pro', 'Pocket': 'handheld-pocket-pro', 'Portátil': 'handheld-pocket-pro', 'Portable': 'handheld-pocket-pro', 'Portatile': 'handheld-pocket-pro', '携帯': 'handheld-pocket-pro', '휴대용': 'handheld-pocket-pro', 'Przenośnych': 'handheld-pocket-pro', 'Портативный': 'handheld-pocket-pro', 'El Konsolu': 'handheld-pocket-pro',
  'Retro': 'retro-emulator', 'Rétro': 'retro-emulator', 'Retrô': 'retro-emulator', 'レトロ': 'retro-emulator', '레트로': 'retro-emulator', 'Ретро': 'retro-emulator',
  'CD': 'cd-emulator-pro',
  'Wissensquiz': 'wissensquiz-pro', 'Quiz': 'wissensquiz-pro', 'クイズ': 'wissensquiz-pro', '퀴즈': 'wissensquiz-pro', 'Викторина': 'wissensquiz-pro', 'Bilgi Yarışması': 'wissensquiz-pro'
};

function guessSlug(cardHtml) {
  const h3 = (cardHtml.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i) || [])[1] || '';
  for (const [key, slug] of Object.entries(SLUGS)) {
    if (h3.includes(key)) return slug;
  }
  return 'app-preview';
}

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');

  // Referenz-Markup fuer Screenshots-Button + Play-Store-Button aus E-Book / Rechner holen
  const refRow = (h.match(/<div class="card-actions-row">([\s\S]*?play\.google\.com[\s\S]*?)<\/div>/) || [])[1];
  const refShots = (refRow || '').match(/<button class="btn-shots"[\s\S]*?<\/button>/i)?.[0]
    || '<button class="btn-shots" onclick="openShots(\'SLUG\',this.closest(\'.app-card\').querySelector(\'h3\').textContent)" type="button"><span data-i18n="shots_btn">Screenshots ansehen</span></button>';
  const refStore = (refRow || '').match(/<a\s+class="[^"]*"\s+href="https:\/\/play\.google\.com\/store\/apps\/details\?id=[^"]*"[^>]*>[\s\S]*?<\/a>/i)?.[0]
    ?.replace(/href="https:\/\/play\.google\.com\/store\/apps\/details\?id=[^"]*"/, 'href="#playstore"')
    || '<a class="btn-store" href="#playstore">Play Store</a>';

  // 1. In allen App-Karten ohne btn-shots den Screenshots-Button links neben Play Store wiederherstellen
  h = h.replace(/<article class="app-card"[\s\S]*?<\/article>/g, card => {
    if (card.includes('class="btn-shots"')) return card;
    const slug = guessSlug(card);
    const shotsBtn = refShots.replace(/openShots\('[^']*'/i, "openShots('" + slug + "'");
    return card.replace(/<div class="card-actions-row">[\s\S]*?<\/div>/, '<div class="card-actions-row">' + shotsBtn + refStore + '</div>');
  });

  // 2. Rechts bei NoCloud PDF & Studio "Demnaechst verfuegbar" komplett entfernen
  h = h.replace(/(<[^>]*class="[^"]*\bweb-platform\b[^"]*"[^>]*>[\s\S]*?<\/(?:article|div|a)>)/g, block =>
    block.replace(/<[^>]+>\s*(?:Demnächst(?:\s|<br\s*\/?>)*verfügbar|Coming(?:\s|<br\s*\/?>)*soon|Próximamente|Bientôt(?:\s|<br\s*\/?>)*disponible|जल्द(?:\s|<br\s*\/?>)*उपलब्ध|Prossimamente|近日公開|출시(?:\s|<br\s*\/?>)*예정|Wkrótce(?:\s|<br\s*\/?>)*dostępne|Em(?:\s|<br\s*\/?>)*breve|Скоро(?:\s|<br\s*\/?>)*в(?:\s|<br\s*\/?>)*доступе|Çok(?:\s|<br\s*\/?>)*yakında)\s*<\/[^>]+>/gi, '')
  );

  fs.writeFileSync(f, h, 'utf8');
}
console.log('SCREENSHOTS-BUTTONS WIEDERHERGESTELLT & NOCLOUD DEMNAECHST ENTFERNT');
