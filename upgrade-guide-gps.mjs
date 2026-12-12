import fs from 'node:fs';
import path from 'node:path';

const ALL_LANGS = ['de', 'en', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const G = {
  es: {
    badge: 'Fotos y privacidad · Guía práctica',
    h1: 'Borrar datos GPS de fotos y comprimir imágenes por debajo de 200 KB',
    meta: 'Por Sebastian Piontek (Aura Appworks) • 29 nov 2026 • Lectura: 5 min',
    sumTitle: 'Lo más importante de un vistazo',
    sum: ['Cada foto del móvil guarda coordenadas GPS, fecha y modelo de cámara.', 'Elimina metadatos EXIF antes de publicar en portales o redes.', 'Reduce fotos de 5 MB a menos de 200 KB para formularios y empleo.', '100 % local en el dispositivo sin subir imágenes a servidores.'],
    tocTitle: 'Índice',
    h: ['1. Qué datos oculta una foto (EXIF y GPS)', '2. Formato y tamaño ideal según el uso', '3. Borrar metadatos sin perder nitidez', '4. Comprimir por debajo de 200 KB', '5. Conversor y compresor sin nube', '6. Preguntas frecuentes (FAQ)'],
    p1: 'Los archivos JPEG y HEIC almacenan latitud, longitud exacta, hora de captura, fabricante y ajustes de lente en la cabecera EXIF.',
    tbl: [['Uso', 'Formato', 'Peso ideal'], ['Portales de empleo', 'JPG (80 %)', '100 – 200 KB'], ['Web y tiendas', 'WebP (78 %)', '60 – 150 KB'], ['Anuncios clasificados', 'JPG sin EXIF', '150 – 300 KB'], ['Archivo personal', 'PNG / JPG', 'Original limpio']],
    p3: 'Al reescribir la imagen localmente se descartan las etiquetas GPS y de dispositivo mientras los píxeles visibles se mantienen nítidos.',
    p4: 'Ajusta el lado largo a 1200–1600 px y baja la calidad al 78–82 % para quedar fácilmente por debajo de 200 KB.',
    appName: 'Aura Conversor de Imágenes Pro',
    p5: 'Aura Conversor de Imágenes Pro elimina datos EXIF/GPS y comprime lotes completos a JPG, PNG o WebP 100 % offline.',
    faqs: [['¿WhatsApp borra siempre los metadatos?', 'En envío normal suele reducirlos, pero al enviar como documento se conservan intactos.'], ['¿Se nota bajar la calidad al 80 %?', 'En pantallas y formularios la diferencia visual es prácticamente invisible.'], ['¿Necesito conexión a internet?', 'No, todo ocurre en la memoria de tu teléfono Android.']],
    more: 'Más guías prácticas', relPdf: '→ Escanear, firmar y censurar contratos en PDF', appBtn: 'Ver detalles →', allApps: 'Todas las apps'
  },
  fr: {
    badge: 'Photos et vie privée · Guide',
    h1: 'Supprimer les données GPS des photos et compresser sous 200 Ko',
    meta: 'Par Sebastian Piontek (Aura Appworks) • 29 nov 2026 • Lecture : 5 min',
    sumTitle: 'L’essentiel en un coup d’œil',
    sum: ['Chaque photo smartphone enregistre coordonnées GPS, date et appareil.', 'Effacez les métadonnées EXIF avant toute mise en ligne.', 'Réduisez une photo de 5 Mo sous 200 Ko pour vos candidatures.', '100 % local sur l’appareil sans envoi vers le cloud.'],
    tocTitle: 'Sommaire',
    h: ['1. Données cachées dans une photo (EXIF et GPS)', '2. Format et poids idéal selon l’usage', '3. Effacer l’EXIF sans perte visible', '4. Passer sous la barre des 200 Ko', '5. Convertisseur d’images sans cloud', '6. Questions fréquentes (FAQ)'],
    p1: 'Les fichiers JPEG et HEIC conservent latitude, longitude précise, date exacte, modèle de téléphone et réglages optiques.',
    tbl: [['Usage', 'Format', 'Taille cible'], ['Candidatures', 'JPG (80 %)', '100 – 200 Ko'], ['Sites web', 'WebP (78 %)', '60 – 150 Ko'], ['Petites annonces', 'JPG sans EXIF', '150 – 300 Ko'], ['Archivage', 'PNG / JPG', 'Original nettoyé']],
    p3: 'La réécriture locale supprime les balises GPS et matérielles tout en préservant la netteté de l’image.',
    p4: 'Limitez le grand côté à 1200–1600 px avec une qualité de 78–82 % pour rester sous 200 Ko.',
    appName: 'Aura Convertisseur d’Images Pro',
    p5: 'Aura Convertisseur d’Images Pro retire les données EXIF/GPS et compresse vos lots en JPG, PNG ou WebP 100 % hors ligne.',
    faqs: [['Les messageries effacent-elles l’EXIF ?', 'Pas lorsqu’une photo est envoyée en tant que fichier ou document.'], ['Voit-on la compression à 80 % ?', 'Sur écran et dossier PDF, la perte reste imperceptible.'], ['Faut-il un accès internet ?', 'Non, tout est traité localement sur votre téléphone.']],
    more: 'Autres guides pratiques', relPdf: '→ Numériser, signer et masquer des contrats en PDF', appBtn: 'Voir la fiche →', allApps: 'Toutes les apps'
  },
  hi: {
    badge: 'फ़ोटो और गोपनीयता · गाइड',
    h1: 'फ़ोटो से GPS डेटा हटाएँ और इमेज को 200 KB से कम करें',
    meta: 'Sebastian Piontek (Aura Appworks) • 29 नवंबर 2026 • 5 मिनट',
    sumTitle: 'एक नज़र में मुख्य बातें',
    sum: ['हर फ़ोन फ़ोटो में GPS लोकेशन, तारीख़ और कैमरा मॉडल सेव होता है।', 'ऑनलाइन शेयर करने से पहले EXIF मेटाडेटा हटाएँ।', 'आवेदन फ़ॉर्म के लिए 5 MB फ़ोटो को 200 KB से छोटा करें।', 'बिना क्लाउड अपलोड के 100% डिवाइस पर प्रोसेसिंग।'],
    tocTitle: 'विषय सूची',
    h: ['1. फ़ोटो में छिपा EXIF और GPS डेटा', '2. उपयोग के अनुसार सही फ़ॉर्मेट और आकार', '3. गुणवत्ता खोए बिना मेटाडेटा हटाना', '4. फ़ोटो को 200 KB से कम करना', '5. बिना क्लाउड इमेज कन्वर्टर', '6. अक्सर पूछे जाने वाले प्रश्न'],
    p1: 'JPEG और HEIC फ़ोटो में सटीक अक्षांश, देशांतर, समय और फ़ोन मॉडल की जानकारी छिपी रहती है।',
    tbl: [['उपयोग', 'फ़ॉर्मेट', 'लक्ष्य आकार'], ['नौकरी आवेदन', 'JPG (80%)', '100 – 200 KB'], ['वेबसाइट', 'WebP (78%)', '60 – 150 KB'], ['ऑनलाइन विज्ञापन', 'JPG (बिना EXIF)', '150 – 300 KB'], ['संग्रह', 'PNG / JPG', 'साफ़ मूल कॉपी']],
    p3: 'लोकल री-सेव करने से GPS टैग हट जाते हैं और फ़ोटो की स्पष्टता बनी रहती है।',
    p4: 'लंबी भुजा 1200–1600 px और गुणवत्ता 78–82% रखने पर फ़ाइल आसानी से 200 KB से कम हो जाती है।',
    appName: 'Aura इमेज कन्वर्टर Pro',
    p5: 'Aura इमेज कन्वर्टर Pro ऑफ़लाइन रहते हुए EXIF/GPS हटाता है और JPG, PNG व WebP में बैच कम्प्रेशन करता है।',
    faqs: [['क्या दस्तावेज़ के रूप में भेजने पर GPS हटता है?', 'नहीं, फ़ाइल या डॉक्यूमेंट के रूप में भेजने पर GPS डेटा साथ जाता है।'], ['क्या 80% क्वालिटी में फ़र्क दिखता है?', 'स्क्रीन और फ़ॉर्म पर फ़ोटो बिल्कुल साफ़ दिखती है।'], ['क्या इंटरनेट ज़रूरी है?', 'नहीं, पूरी प्रक्रिया फ़ोन के अंदर होती है।']],
    more: 'अन्य उपयोगी गाइड', relPdf: '→ अनुबंध और पहचान पत्र को PDF में स्कैन व सुरक्षित करें', appBtn: 'ऐप विवरण →', allApps: 'सभी ऐप्स'
  },
  it: {
    badge: 'Foto e privacy · Guida',
    h1: 'Rimuovere i dati GPS dalle foto e comprimere sotto i 200 KB',
    meta: 'Di Sebastian Piontek (Aura Appworks) • 29 nov 2026 • 5 min',
    sumTitle: 'L’essenziale in breve',
    sum: ['Ogni foto salva coordinate GPS, data e modello di smartphone.', 'Rimuovi i metadati EXIF prima di pubblicare online.', 'Riduci foto da 5 MB sotto i 200 KB per portali e CV.', '100% locale sul dispositivo senza caricamenti cloud.'],
    tocTitle: 'Indice',
    h: ['1. Dati nascosti nelle foto (EXIF e GPS)', '2. Formato e peso ideale', '3. Rimuovere EXIF senza perdere nitidezza', '4. Comprimere sotto i 200 KB', '5. Convertitore immagini senza cloud', '6. Domande frequenti (FAQ)'],
    p1: 'I file JPEG e HEIC conservano latitudine, longitudine, orario esatto e modello di fotocamera nell’intestazione EXIF.',
    tbl: [['Utilizzo', 'Formato', 'Peso ideale'], ['Candidature', 'JPG (80%)', '100 – 200 KB'], ['Siti web', 'WebP (78%)', '60 – 150 KB'], ['Annunci online', 'JPG senza EXIF', '150 – 300 KB'], ['Archivio', 'PNG / JPG', 'Originale pulito']],
    p3: 'La riscrittura locale elimina i tag GPS e del dispositivo lasciando nitidi i pixel visibili.',
    p4: 'Imposta il lato lungo a 1200–1600 px e qualità 78–82% per scendere facilmente sotto i 200 KB.',
    appName: 'Aura Convertitore Immagini Pro',
    p5: 'Aura Convertitore Immagini Pro rimuove EXIF/GPS e comprime intere serie in JPG, PNG o WebP 100% offline.',
    faqs: [['L’invio come documento rimuove il GPS?', 'No, allegando la foto come file i metadati restano intatti.'], ['Si nota la qualità all’80%?', 'Su schermo e moduli online la differenza è quasi invisibile.'], ['Serve internet?', 'No, tutto avviene nella memoria dello smartphone.']],
    more: 'Altre guide pratiche', relPdf: '→ Scansionare, firmare e oscurare contratti in PDF', appBtn: 'Dettagli app →', allApps: 'Tutte le app'
  },
  ja: {
    badge: '写真・プライバシー · ガイド',
    h1: '写真のGPS情報を削除して200KB以下に圧縮する方法',
    meta: 'Sebastian Piontek (Aura Appworks) • 2026年11月29日 • 約5分',
    sumTitle: '重要ポイントまとめ',
    sum: ['スマホ写真には撮影場所のGPS座標・日時・機種名が記録されます。', 'SNSやフリマ投稿前にEXIFメタデータを確実に削除。', '申請フォーム向けに5MBの写真を200KB以下へ軽量化。', 'クラウド送信なしの100%端末内処理。'],
    tocTitle: '目次',
    h: ['1. 写真に残るEXIF・GPS情報とは', '2. 用途別の最適な形式と容量', '3. 画質を保ったまま位置情報を消す', '4. 200KB以下に圧縮する手順', '5. クラウド不要の画像変換ツール', '6. よくある質問 (FAQ)'],
    p1: 'JPEGやHEIC画像には緯度・経度・撮影時刻・端末モデルなどの情報がEXIF領域に保存されています。',
    tbl: [['用途', '形式', '目安サイズ'], ['応募・申請書類', 'JPG (80%)', '100 – 200 KB'], ['Webサイト掲載', 'WebP (78%)', '60 – 150 KB'], ['フリマ・掲示板', 'EXIF削除JPG', '150 – 300 KB'], ['ローカル保存', 'PNG / JPG', '位置情報なし原本']],
    p3: '端末内で画像を再書き出しすると、見た目の鮮明さを保ったままGPSや機種タグだけを取り除けます。',
    p4: '長辺を1200〜1600px、品質を78〜82%に設定すると自然に200KB以下へ収まります。',
    appName: 'Aura 画像変換・圧縮 Pro',
    p5: 'Aura 画像変換・圧縮 ProはEXIF/GPS削除とJPG・PNG・WebPの一括圧縮を完全オフラインで行います。',
    faqs: [['ファイル送信でもGPSは消えますか？', 'いいえ、書類・ファイル扱いで送ると位置情報がそのまま残ります。'], ['品質80%で画質は落ちますか？', '画面表示や申請フォームではほとんど見分けがつきません。'], ['ネット接続は必要ですか？', '不要です。すべてAndroid端末内で完結します。']],
    more: '関連する実用ガイド', relPdf: '→ 契約書・身分証・証明書をPDFでスキャン・署名・墨消し', appBtn: 'アプリ詳細 →', allApps: '全アプリ'
  }
};
Object.assign(G, {
  ko: {
    badge: '사진·개인정보 · 실전 가이드',
    h1: '사진 GPS 위치 정보 삭제 및 200KB 이하로 압축하기',
    meta: 'Sebastian Piontek (Aura Appworks) • 2026년 11월 29일 • 약 5분',
    sumTitle: '핵심 요약',
    sum: ['스마트폰 사진에는 GPS 좌표·촬영 시각·기기 모델이 저장됩니다.', 'SNS나 중고 거래에 올리기 전에 EXIF 메타데이터를 삭제하세요.', '지원서 양식에 맞춰 5MB 사진을 200KB 이하로 줄입니다.', '클라우드 업로드 없이 기기에서 100% 로컬 처리합니다.'],
    tocTitle: '목차',
    h: ['1. 사진 속에 숨은 EXIF·GPS 정보', '2. 용도별 권장 형식과 용량', '3. 화질 저하 없이 위치 정보 삭제', '4. 200KB 이하로 압축하는 방법', '5. 클라우드 없는 이미지 변환기', '6. 자주 묻는 질문 (FAQ)'],
    p1: 'JPEG와 HEIC 파일 헤더에는 정확한 위도·경도·촬영 시간·카메라 설정 정보가 EXIF로 기록됩니다.',
    tbl: [['용도', '형식', '권장 용량'], ['입사·신청 서류', 'JPG (80%)', '100 – 200 KB'], ['웹사이트', 'WebP (78%)', '60 – 150 KB'], ['중고·게시판', 'EXIF 삭제 JPG', '150 – 300 KB'], ['개인 보관', 'PNG / JPG', '위치 정보 제거 원본']],
    p3: '기기에서 이미지를 다시 저장하면 선명한 화질은 유지하면서 GPS와 기기 태그만 깔끔하게 제거됩니다.',
    p4: '긴 변을 1200–1600px, 품질을 78–82%로 맞추면 무리 없이 200KB 이하로 줄어듭니다.',
    appName: 'Aura 이미지 변환·압축 Pro',
    p5: 'Aura 이미지 변환·압축 Pro는 EXIF/GPS 삭제와 JPG·PNG·WebP 일괄 압축을 100% 오프라인으로 처리합니다.',
    faqs: [['파일로 전송해도 GPS가 지워지나요?', '아니요, 문서·파일로 보내면 위치 정보가 그대로 남습니다.'], ['품질 80%로 줄이면 티가 나나요?', '화면이나 제출 양식에서는 육안 차이가 거의 없습니다.'], ['인터넷 연결이 필요한가요?', '아니요, 모든 작업이 Android 기기 안에서 끝납니다.']],
    more: '관련 실전 가이드', relPdf: '→ 계약서·신분증·증명서를 PDF로 스캔·서명·가리기', appBtn: '앱 상세 보기 →', allApps: '전체 앱'
  },
  pl: {
    badge: 'Zdjęcia i prywatność · Poradnik',
    h1: 'Usuwanie danych GPS ze zdjęć i kompresja poniżej 200 KB',
    meta: 'Sebastian Piontek (Aura Appworks) • 29 lis 2026 • 5 min',
    sumTitle: 'Najważniejsze w skrócie',
    sum: ['Każde zdjęcie z telefonu zapisuje współrzędne GPS, datę i model.', 'Usuń metadane EXIF przed publikacją w sieci lub ogłoszeniach.', 'Zmniejsz zdjęcie 5 MB poniżej 200 KB do formularzy i CV.', '100% lokalnie na urządzeniu bez wysyłania do chmury.'],
    tocTitle: 'Spis treści',
    h: ['1. Jakie dane kryje zdjęcie (EXIF i GPS)', '2. Format i rozmiar według zastosowania', '3. Usuwanie EXIF bez utraty ostrości', '4. Kompresja poniżej 200 KB', '5. Konwerter obrazów bez chmury', '6. Najczęstsze pytania (FAQ)'],
    p1: 'Pliki JPEG i HEIC przechowują w nagłówku EXIF szerokość i długość geograficzną, czas wykonania oraz model aparatu.',
    tbl: [['Zastosowanie', 'Format', 'Rozmiar'], ['Rekrutacja i wnioski', 'JPG (80%)', '100 – 200 KB'], ['Strony WWW', 'WebP (78%)', '60 – 150 KB'], ['Ogłoszenia lokalne', 'JPG bez EXIF', '150 – 300 KB'], ['Archiwum', 'PNG / JPG', 'Czysty oryginał']],
    p3: 'Lokalne ponowne zapisanie obrazu usuwa tagi GPS i sprzętu, zachowując pełną ostrość zdjęcia.',
    p4: 'Ustaw dłuższy bok na 1200–1600 px i jakość 78–82%, aby łatwo zejść poniżej 200 KB.',
    appName: 'Aura Konwerter Obrazów Pro',
    p5: 'Aura Konwerter Obrazów Pro usuwa EXIF/GPS i kompresuje całe serie do JPG, PNG lub WebP w 100% offline.',
    faqs: [['Czy wysyłka jako plik usuwa GPS?', 'Nie, załącznik wysłany jako dokument zachowuje metadane.'], ['Czy widać jakość 80%?', 'Na ekranie i w formularzach różnica jest niemal niewidoczna.'], ['Czy potrzebny jest internet?', 'Nie, wszystko działa lokalnie w pamięci telefonu.']],
    more: 'Więcej poradników', relPdf: '→ Skanowanie, podpisywanie i cenzurowanie umów w PDF', appBtn: 'Szczegóły aplikacji →', allApps: 'Wszystkie aplikacje'
  },
  pt: {
    badge: 'Fotos e privacidade · Guia',
    h1: 'Remover dados GPS de fotos e comprimir abaixo de 200 KB',
    meta: 'Por Sebastian Piontek (Aura Appworks) • 29 nov 2026 • 5 min',
    sumTitle: 'Resumo rápido',
    sum: ['Cada foto do celular salva coordenadas GPS, data e aparelho.', 'Apague metadados EXIF antes de postar em anúncios ou redes.', 'Reduza fotos de 5 MB para menos de 200 KB em formulários.', '100% local no dispositivo sem envio para a nuvem.'],
    tocTitle: 'Índice',
    h: ['1. Dados ocultos na foto (EXIF e GPS)', '2. Formato e peso ideal', '3. Apagar EXIF sem perder nitidez', '4. Comprimir abaixo de 200 KB', '5. Conversor de imagens sem nuvem', '6. Perguntas frequentes (FAQ)'],
    p1: 'Arquivos JPEG e HEIC guardam latitude, longitude exata, horário e modelo da câmera no cabeçalho EXIF.',
    tbl: [['Uso', 'Formato', 'Tamanho ideal'], ['Currículos e portais', 'JPG (80%)', '100 – 200 KB'], ['Sites e lojas', 'WebP (78%)', '60 – 150 KB'], ['Classificados', 'JPG sem EXIF', '150 – 300 KB'], ['Arquivo pessoal', 'PNG / JPG', 'Original limpo']],
    p3: 'Regravar a imagem localmente descarta as tags de GPS e aparelho mantendo os pixels nítidos.',
    p4: 'Ajuste o lado maior para 1200–1600 px e qualidade de 78–82% para ficar abaixo de 200 KB.',
    appName: 'Aura Conversor de Imagens Pro',
    p5: 'Aura Conversor de Imagens Pro remove EXIF/GPS e comprime lotes para JPG, PNG ou WebP 100% offline.',
    faqs: [['Enviar como documento apaga o GPS?', 'Não, quando enviada como arquivo a foto mantém os metadados.'], ['Dá para notar qualidade em 80%?', 'Em telas e formulários a diferença visual é mínima.'], ['Precisa de internet?', 'Não, tudo ocorre na memória do celular Android.']],
    more: 'Mais guias práticos', relPdf: '→ Digitalizar, assinar e ocultar dados em contratos PDF', appBtn: 'Ver detalhes →', allApps: 'Todos os apps'
  },
  ru: {
    badge: 'Фото и приватность · Руководство',
    h1: 'Удаление GPS-данных с фото и сжатие изображений до 200 КБ',
    meta: 'Sebastian Piontek (Aura Appworks) • 29 нояб. 2026 • 5 мин',
    sumTitle: 'Главное кратко',
    sum: ['Каждое фото со смартфона хранит GPS-координаты, дату и модель.', 'Удаляйте EXIF-метаданные перед публикацией в объявлениях и соцсетях.', 'Сжимайте снимки с 5 МБ до 200 КБ для анкет и резюме.', '100% локально на устройстве без загрузки в облако.'],
    tocTitle: 'Содержание',
    h: ['1. Какие данные скрыты в фото (EXIF и GPS)', '2. Формат и размер под задачу', '3. Удаление EXIF без потери резкости', '4. Сжатие ниже 200 КБ', '5. Конвертер изображений без облака', '6. Частые вопросы (FAQ)'],
    p1: 'Файлы JPEG и HEIC сохраняют в заголовке EXIF широту, долготу, точное время съёмки и параметры камеры.',
    tbl: [['Задача', 'Формат', 'Размер'], ['Анкеты и резюме', 'JPG (80%)', '100 – 200 КБ'], ['Сайты', 'WebP (78%)', '60 – 150 КБ'], ['Объявления', 'JPG без EXIF', '150 – 300 КБ'], ['Архив', 'PNG / JPG', 'Чистый оригинал']],
    p3: 'Локальное пересохранение убирает метки GPS и устройства, оставляя изображение чётким.',
    p4: 'Задайте длинную сторону 1200–1600 px и качество 78–82%, чтобы легко уложиться в 200 КБ.',
    appName: 'Aura Конвертер изображений Pro',
    p5: 'Aura Конвертер изображений Pro удаляет EXIF/GPS и пакетно сжимает фото в JPG, PNG или WebP 100% офлайн.',
    faqs: [['Удаляется ли GPS при отправке файлом?', 'Нет, при отправке как документ метаданные сохраняются.'], ['Заметно ли снижение качества до 80%?', 'На экране и в анкетах разница почти не видна.'], ['Нужен ли интернет?', 'Нет, всё выполняется локально на телефоне.']],
    more: 'Другие руководства', relPdf: '→ Сканирование, подпись и скрытие данных в PDF', appBtn: 'Подробнее →', allApps: 'Все приложения'
  },
  tr: {
    badge: 'Fotoğraf ve gizlilik · Rehber',
    h1: 'Fotoğraflardan GPS verilerini silme ve 200 KB altına sıkıştırma',
    meta: 'Sebastian Piontek (Aura Appworks) • 29 Kas 2026 • 5 dk',
    sumTitle: 'Özet bilgiler',
    sum: ['Her telefon fotoğrafı GPS konumu, tarih ve cihaz modelini saklar.', 'İlan veya sosyal medyada paylaşmadan önce EXIF verilerini silin.', 'Başvuru formları için 5 MB fotoğrafı 200 KB altına düşürün.', 'Buluta yükleme olmadan cihazda %100 yerel işlem.'],
    tocTitle: 'İçindekiler',
    h: ['1. Fotoğrafta gizli EXIF ve GPS verileri', '2. Kullanıma göre ideal biçim ve boyut', '3. Netlik kaybetmeden EXIF silme', '4. 200 KB altına sıkıştırma', '5. Bulutsuz görsel dönüştürücü', '6. Sıkça sorulan sorular (SSS)'],
    p1: 'JPEG ve HEIC dosyaları EXIF başlığında enlem, boylam, çekim saati ve kamera modeli bilgisini tutar.',
    tbl: [['Kullanım', 'Biçim', 'Hedef boyut'], ['İş başvuruları', 'JPG (%80)', '100 – 200 KB'], ['Web siteleri', 'WebP (%78)', '60 – 150 KB'], ['İlan siteleri', 'EXIF’siz JPG', '150 – 300 KB'], ['Arşiv', 'PNG / JPG', 'Temiz orijinal']],
    p3: 'Görseli yerel olarak yeniden kaydetmek GPS ve cihaz etiketlerini silerken netliği korur.',
    p4: 'Uzun kenarı 1200–1600 px ve kaliteyi %78–82 ayarlayarak kolayca 200 KB altına inebilirsiniz.',
    appName: 'Aura Görsel Dönüştürücü Pro',
    p5: 'Aura Görsel Dönüştürücü Pro EXIF/GPS verilerini siler ve toplu olarak JPG, PNG veya WebP’ye %100 çevrimdışı sıkıştırır.',
    faqs: [['Dosya olarak gönderince GPS silinir mi?', 'Hayır, belge/dosya olarak gönderilen fotoğraflarda veriler kalır.'], ['%80 kalitede fark görünür mü?', 'Ekranda ve başvuru formlarında fark neredeyse görülmez.'], ['İnternet gerekir mi?', 'Hayır, tüm işlemler Android cihazda yerel yapılır.']],
    more: 'Diğer pratik rehberler', relPdf: '→ Sözleşme ve kimlikleri PDF olarak tarama ve gizleme', appBtn: 'Detayları gör →', allApps: 'Tüm uygulamalar'
  }
});
const el = (t, a, c) => '<' + t + (a ? ' ' + a : '') + '>' + c + '</' + t + '>';
const slug = 'gps-daten-loeschen.html';
const cssBlock = (fs.readFileSync('ja/ratgeber/vertraege-als-pdf-scannen.html', 'utf8').match(/<style>[\s\S]*?<\/style>/) || [''])[0];
let n = 0;

for (const [lang, d] of Object.entries(G)) {
  const full = path.join(lang, 'ratgeber', slug);
  const old = fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : '';
  const hreflangs = (old.match(/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi) || []).join('\n');
  const rows = d.tbl.map((r, i) => el('tr', '', r.map(c => el(i === 0 ? 'th' : 'td', '', c)).join(''))).join('');
  const langLinks = ALL_LANGS.map(c => el('a', 'href="' + (c === 'de' ? '../../ratgeber/' + slug : '../../' + c + '/ratgeber/' + slug) + '"', c.toUpperCase())).join(' ');
  const appInfo = el('div', 'style="display:flex;gap:14px;align-items:center"',
    '<img src="../../Bilder-Fotos/Aura-Appworks.webp" alt="' + d.appName + '" />' +
    el('div', '', el('strong', 'style="color:#f3e5ab;display:block;margin-bottom:4px"', d.appName) + el('p', 'style="margin:0;font-size:.9rem"', d.p5))
  );
  const legal = el('a', 'href="../../impressum.html"', 'Impressum') + el('a', 'href="../../datenschutz.html"', 'Datenschutz') +
    el('a', 'href="../../nutzungsbedingungen.html"', 'Nutzungsbedingungen') + el('a', 'href="mailto:aura-appworks@web.de"', 'aura-appworks@web.de') +
    el('a', 'href="../../ads.txt"', 'ads.txt') + el('a', 'href="../../app-ads.txt"', 'app-ads.txt');
  const head = '<meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />' + el('title', '', d.h1 + ' | Aura Appworks') + hreflangs + cssBlock;
  const body =
    el('header', '', el('div', 'class="nav-wrap"', el('a', 'href="../index.html" class="brand"', 'AURA APPWORKS') + el('a', 'href="index.html"', d.allApps))) +
    el('main', '',
      el('div', 'class="crumb"', 'Aura Appworks › ' + d.badge) + el('span', 'class="badge"', d.badge) +
      el('h1', '', d.h1) + el('div', 'class="meta"', d.meta) +
      el('div', 'class="box"', el('h3', '', d.sumTitle) + el('ul', '', d.sum.map(x => el('li', '', x)).join(''))) +
      el('div', 'class="box"', el('h3', '', d.tocTitle) + el('ol', '', d.h.map((x, i) => el('li', '', el('a', 'href="#s' + (i + 1) + '"', x))).join(''))) +
      el('h2', 'id="s1"', d.h[0]) + el('p', '', d.p1) + el('h2', 'id="s2"', d.h[1]) + el('table', '', rows) +
      el('h2', 'id="s3"', d.h[2]) + el('p', '', d.p3) + el('h2', 'id="s4"', d.h[3]) + el('p', '', d.p4) +
      el('h2', 'id="s5"', d.h[4]) + el('p', '', d.p5) +
      el('div', 'class="box app-banner"', appInfo + el('div', 'class="btn-row"', el('a', 'href="../apps/image-converter.html" class="btn btn-gold"', d.appBtn) + el('a', 'href="../index.html#apps" class="btn btn-outline"', d.allApps))) +
      el('h2', 'id="s6"', d.h[5]) + d.faqs.map(([q, a]) => el('details', 'open', el('summary', '', q) + el('p', '', a))).join('') +
      el('div', 'class="box"', el('h3', '', d.more) + el('ul', '', el('li', '', el('a', 'href="vertraege-als-pdf-scannen.html"', d.relPdf)) + el('li', '', el('a', 'href="index.html"', '→ ' + d.allApps))))
    ) +
    el('footer', '', el('div', '', '© 2027 Aura Appworks · Sebastian Piontek') + el('div', 'class="footer-links"', legal) + el('div', 'class="footer-links"', langLinks) + el('div', 'style="margin-top:10px"', 'NoCloud PDF · NoCloud Studio'));
  fs.writeFileSync(full, '<!DOCTYPE html>' + el('html', 'lang="' + lang + '"', el('head', '', head) + el('body', '', body)), 'utf8');
  n++;
}
console.log('GPS-RATGEBER FERTIG: ' + n + ' Sprachen vollstaendig uebersetzt');
