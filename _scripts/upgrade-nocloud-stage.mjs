import fs from 'node:fs';
import path from 'node:path';

const I18N = {
  de: {
    pdfBadge: '34 Web-Tools für vertrauliche Dokumente',
    studioBadge: '33 Web-Tools für Bild, Video & Audio',
    pdfHl: 'Highlights: Schwärzen, Signieren, OCR, Bates-Nummerierung & Komprimieren',
    studioHl: 'Highlights: Hintergrund entfernen, Vektorisierung, Audio- & Video-Schnitt',
    btn: 'Demnächst im Browser starten ➔',
    usps: ['100 % Client-Side – keine Datei verlässt den Browser', 'Keine Upload-Grenzen, keine Dateigrößen-Limits', 'Keine Registrierung, keine Cookies, keine Cloud', 'Volle Offline-Verarbeitung nach dem ersten Laden']
  },
  en: {
    pdfBadge: '34 web tools for confidential documents',
    studioBadge: '33 web tools for image, video & audio',
    pdfHl: 'Highlights: Redact, Sign, OCR, Bates numbering & Compress',
    studioHl: 'Highlights: Background removal, Vectorize, Audio & Video editing',
    btn: 'Launching soon in browser ➔',
    usps: ['100% client-side – no file ever leaves your browser', 'No upload caps, no file-size limits', 'No sign-up, no cookies, no cloud', 'Full offline processing after initial load']
  },
  es: {
    pdfBadge: '34 herramientas web para documentos',
    studioBadge: '33 herramientas web de imagen, vídeo y audio',
    pdfHl: 'Destacados: Censurar, Firmar, OCR, numeración Bates y Comprimir',
    studioHl: 'Destacados: Quitar fondo, Vectorizar, edición de audio y vídeo',
    btn: 'Próximamente en el navegador ➔',
    usps: ['100 % en el navegador: ningún archivo sale del equipo', 'Sin límites de subida ni de tamaño de archivo', 'Sin registro, sin cookies y sin nube', 'Funciona offline tras la primera carga']
  },
  fr: {
    pdfBadge: '34 outils web pour documents confidentiels',
    studioBadge: '33 outils web image, vidéo et audio',
    pdfHl: 'Points forts : Masquage, Signature, OCR, Bates et Compression',
    studioHl: 'Points forts : Suppression de fond, Vectorisation, Audio et Vidéo',
    btn: 'Bientôt dans le navigateur ➔',
    usps: ['100 % côté client : aucun fichier ne quitte le navigateur', 'Aucune limite d’envoi ni de taille de fichier', 'Sans inscription, sans cookies et sans cloud', 'Traitement hors ligne après le premier chargement']
  },
  hi: {
    pdfBadge: 'गोपनीय दस्तावेज़ों के लिए 34 वेब टूल',
    studioBadge: 'इमेज, वीडियो और ऑडियो के लिए 33 वेब टूल',
    pdfHl: 'प्रमुख: रेडैक्ट, हस्ताक्षर, OCR, बेट्स नंबरिंग और कम्प्रेशन',
    studioHl: 'प्रमुख: बैकग्राउंड रिमूव, वेक्टराइज़, ऑडियो और वीडियो एडिटिंग',
    btn: 'ब्राउज़र में जल्द शुरू ➔',
    usps: ['100% क्लाइंट-साइड – कोई फ़ाइल ब्राउज़र से बाहर नहीं जाती', 'कोई अपलोड या फ़ाइल आकार सीमा नहीं', 'बिना लॉगिन, बिना कुकीज़ और बिना क्लाउड', 'पहली बार लोड होने के बाद पूरा ऑफ़लाइन उपयोग']
  },
  it: {
    pdfBadge: '34 strumenti web per documenti riservati',
    studioBadge: '33 strumenti web per foto, video e audio',
    pdfHl: 'In evidenza: Oscura, Firma, OCR, numerazione Bates e Comprimi',
    studioHl: 'In evidenza: Rimuovi sfondo, Vettorizza, Audio e Video',
    btn: 'Presto nel browser ➔',
    usps: ['100% lato client: nessun file lascia il browser', 'Nessun limite di upload o dimensione file', 'Nessuna registrazione, cookie o cloud', 'Elaborazione offline dopo il primo caricamento']
  },
  ja: {
    pdfBadge: '機密書類向け 34のWebツール',
    studioBadge: '画像・動画・音声向け 33のWebツール',
    pdfHl: '注目: 墨消し・署名・OCR・ベイツ番号・PDF圧縮',
    studioHl: '注目: 背景透過・ベクター化・音声＆動画編集',
    btn: 'ブラウザ版を近日公開 ➔',
    usps: ['100%クライアント処理・ファイルは外部送信ゼロ', 'アップロード上限・ファイルサイズ制限なし', '登録不要・Cookie不要・クラウド不要', '初回読み込み後は完全オフライン動作']
  },
  ko: {
    pdfBadge: '기밀 문서용 웹 도구 34종',
    studioBadge: '이미지·영상·오디오 웹 도구 33종',
    pdfHl: '주요 기능: 가리기, 서명, OCR, 베이츠 번호, 압축',
    studioHl: '주요 기능: 배경 제거, 벡터화, 오디오·영상 편집',
    btn: '브라우저에서 곧 시작 ➔',
    usps: ['100% 클라이언트 처리 – 파일 외부 전송 없음', '업로드 및 파일 크기 제한 없음', '회원가입·쿠키·클라우드 없음', '최초 로드 후 완전 오프라인 처리']
  },
  pl: {
    pdfBadge: '34 narzędzia webowe do dokumentów',
    studioBadge: '33 narzędzia webowe: obraz, wideo i audio',
    pdfHl: 'Hity: Cenzura, Podpis, OCR, numeracja Bates i Kompresja',
    studioHl: 'Hity: Usuwanie tła, Wektoryzacja, montaż audio i wideo',
    btn: 'Wkrótce w przeglądarce ➔',
    usps: ['100% po stronie klienta – plik nie opuszcza przeglądarki', 'Brak limitów wysyłania i rozmiaru plików', 'Bez rejestracji, plików cookie i chmury', 'Pełna praca offline po pierwszym wczytaniu']
  },
  pt: {
    pdfBadge: '34 ferramentas web para documentos',
    studioBadge: '33 ferramentas web de imagem, vídeo e áudio',
    pdfHl: 'Destaques: Tarjar, Assinar, OCR, numeração Bates e Comprimir',
    studioHl: 'Destaques: Remover fundo, Vetorizar, áudio e vídeo',
    btn: 'Em breve no navegador ➔',
    usps: ['100% no navegador: nenhum arquivo sai do aparelho', 'Sem limites de envio nem de tamanho', 'Sem cadastro, sem cookies e sem nuvem', 'Processamento offline após o primeiro carregamento']
  },
  ru: {
    pdfBadge: '34 веб-инструмента для документов',
    studioBadge: '33 веб-инструмента: фото, видео и аудио',
    pdfHl: 'Хиты: Скрытие данных, Подпись, OCR, нумерация Бейтса и Сжатие',
    studioHl: 'Хиты: Удаление фона, Векторизация, аудио и видео',
    btn: 'Скоро в браузере ➔',
    usps: ['100% на стороне клиента — файлы не покидают браузер', 'Без ограничений на загрузку и размер файлов', 'Без регистрации, cookies и облака', 'Полная работа офлайн после первой загрузки']
  },
  tr: {
    pdfBadge: 'Gizli belgeler için 34 web aracı',
    studioBadge: 'Görsel, video ve ses için 33 web aracı',
    pdfHl: 'Öne çıkanlar: Gizleme, İmza, OCR, Bates numaralama ve Sıkıştırma',
    studioHl: 'Öne çıkanlar: Arka plan silme, Vektörleştirme, ses ve video',
    btn: 'Yakında tarayıcıda ➔',
    usps: ['%100 istemci taraflı – hiçbir dosya tarayıcıdan çıkmaz', 'Yükleme ve dosya boyutu sınırı yok', 'Kayıt yok, çerez yok, bulut yok', 'İlk yüklemeden sonra tam çevrimdışı kullanım']
  }
};

const CSS = `<style id="aura-nocloud-stage">
.nc-stage-block{margin-top:12px}
.nc-badge{display:inline-block;margin-bottom:8px;padding:4px 12px;border-radius:999px;font-size:.75rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#f3e5ab;background:rgba(212,175,55,.14);border:1px solid rgba(212,175,55,.48)}
.nc-hl{font-size:.86rem;color:#f3e5ab!important;margin:0 0 8px!important;opacity:.92}
.nc-list{list-style:none!important;padding:0!important;margin:8px 0 14px!important;display:flex;flex-direction:column;gap:4px}
.nc-list li{color:#e4e4e7;font-size:.88rem;line-height:1.45}
.nc-list li span{color:#d4af37;font-weight:700;margin-right:7px}
.nc-cta{display:inline-flex;align-items:center;padding:9px 18px;border-radius:999px;font-size:.86rem;font-weight:700;color:#141108!important;background:linear-gradient(135deg,#f3e5ab,#d4af37);border:1px solid #f3e5ab}
</style>`;

let updated = 0;
for (const [lang, t] of Object.entries(I18N)) {
  const file = lang === 'de' ? 'index.html' : path.join(lang, 'index.html');
  if (!fs.existsSync(file)) continue;
  let h = fs.readFileSync(file, 'utf8');
  h = h.replace(/<style id="aura-nocloud-stage">[\s\S]*?<\/style>\s*/g, '');
  h = h.replace(/<div class="nc-stage-block">[\s\S]*?<\/div>\s*/g, '');
  h = h.replace('</head>', CSS + '\n</head>');

  h = h.replace(/(<[^>]*class="[^"]*\bweb-platform\b[^"]*"[^>]*>[\s\S]*?)(<\/(?:article|div|a)>)/g, (m, inner, close) => {
    const isStudio = /NoCloud Studio/i.test(inner);
    const badge = isStudio ? t.studioBadge : t.pdfBadge;
    const hl = isStudio ? t.studioHl : t.pdfHl;
    const block = '<div class="nc-stage-block"><span class="nc-badge">' + badge + '</span>' +
      '<p class="nc-hl">' + hl + '</p>' +
      '<ul class="nc-list">' + t.usps.map(p => '<li><span>✓</span>' + p + '</li>').join('') + '</ul>' +
      '<span class="nc-cta">' + t.btn + '</span></div>';
    return inner + block + close;
  });

  fs.writeFileSync(file, h, 'utf8');
  updated++;
}
console.log('NOCLOUD SUITE AKTIV (34 + 33 TOOLS): ' + updated + ' Startseiten');
