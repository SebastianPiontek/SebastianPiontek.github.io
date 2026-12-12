import fs from 'node:fs';
import path from 'node:path';

const ALL_LANGS = ['de', 'en', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'tr'];
const G = {
  es: {
    badge: 'Oficina y documentos · Guía práctica',
    h1: 'Escanear, firmar y censurar contratos, DNI y certificados en PDF',
    meta: 'Por Sebastian Piontek (Aura Appworks) • 29 nov 2026 • Lectura: 6 min',
    sumTitle: 'Lo más importante de un vistazo',
    sum: ['Nitidez sin escáner de mesa: nivel digital y corrección A4.', 'PDF buscables con OCR offline para hallar facturas al instante.', 'Censura irreversible de datos sensibles antes de enviar copias.', '100 % local en bóveda biométrica sin subir nada a la nube.'],
    tocTitle: 'Índice',
    h: ['1. Las 4 reglas de oro para escaneos perfectos', '2. Filtros y OCR offline', '3. Censurar DNI y extractos (RGPD)', '4. Firmar, sellar y comprimir PDF', '5. Estudio PDF y bóveda sin nube', '6. Preguntas frecuentes (FAQ)'],
    p1: 'Coloca el papel blanco sobre una mesa oscura, mantén el móvil paralelo con el nivel digital, usa luz lateral sin flash y agrupa páginas en un solo PDF.',
    tbl: [['Documento', 'Modo recomendado', 'Ventaja'], ['Contratos y cartas', 'Blanco y negro + OCR', 'Sin sombras y texto buscable.'], ['Certificados', 'Color optimizado', 'Conserva sellos y firmas.'], ['DNI / Permiso', '2 en 1 + censura', 'Anverso y reverso en A4.'], ['Tickets', 'Escala de grises', 'Recibos térmicos legibles.']],
    p3: 'Oculta los datos innecesarios directamente en la capa de imagen del PDF para que nadie pueda retirar el recuadro negro.',
    p4: 'Firma en pantalla, añade sellos o numeración y comprime el archivo sin imprimir.',
    p5: 'Aura Escáner y Convertidor PDF Pro reúne OCR local, censura RGPD, firma táctil y bóveda biométrica 100 % offline.',
    faqs: [['¿Qué aporta un PDF con OCR?', 'Permite buscar nombres, fechas o importes y copiar texto.'], ['¿Lo aceptan bancos y organismos?', 'Sí, con los cuatro bordes recortados y texto nítido en A4.'], ['¿Por qué usar bóveda biométrica?', 'Protege contratos con huella o PIN aunque prestes el móvil.']],
    more: 'Más guías prácticas', appBtn: 'Ver detalles →', allApps: 'Todas las apps'
  },
  fr: {
    badge: 'Bureau et documents · Guide pratique',
    h1: 'Numériser, signer et masquer contrats, cartes et diplômes en PDF',
    meta: 'Par Sebastian Piontek (Aura Appworks) • 29 nov 2026 • Lecture : 6 min',
    sumTitle: 'L’essentiel en un coup d’œil',
    sum: ['Netteté sans scanner : niveau numérique et redressement A4.', 'PDF interrogeables via OCR hors ligne.', 'Masquage irréversible des données sensibles.', '100 % local dans un coffre biométrique sans cloud.'],
    tocTitle: 'Sommaire',
    h: ['1. Les 4 règles d’or pour des scans nets', '2. Filtres et OCR hors ligne', '3. Masquer pièces et relevés (RGPD)', '4. Signer, tamponner et compresser', '5. Studio PDF et coffre sans cloud', '6. Questions fréquentes (FAQ)'],
    p1: 'Posez la feuille sur une table sombre, gardez le téléphone parallèle, préférez la lumière latérale sans flash et regroupez les pages.',
    tbl: [['Document', 'Mode conseillé', 'Atout'], ['Contrats', 'Noir et blanc + OCR', 'Texte cherchable sans ombres.'], ['Diplômes', 'Couleur optimisée', 'Tampons et signatures fidèles.'], ['Carte d’identité', '2-en-1 + masquage', 'Recto-verso sur une page A4.'], ['Tickets', 'Niveaux de gris', 'Reçus thermiques lisibles.']],
    p3: 'Masquez définitivement les mentions inutiles dans la couche image du PDF avant envoi.',
    p4: 'Signez au doigt, ajoutez un tampon ou la pagination et compressez sans imprimer.',
    p5: 'Aura Scanner et Convertisseur PDF Pro réunit OCR local, masquage RGPD, signature et coffre biométrique hors ligne.',
    faqs: [['À quoi sert l’OCR ?', 'Il permet de rechercher un mot et copier le texte du scan.'], ['Accepté par les administrations ?', 'Oui, si les bords sont nets au format A4.'], ['Pourquoi un coffre biométrique ?', 'Protège vos contrats par empreinte ou code PIN.']],
    more: 'Autres guides pratiques', appBtn: 'Voir la fiche →', allApps: 'Toutes les apps'
  },
  hi: {
    badge: 'ऑफ़िस और दस्तावेज़ · गाइड',
    h1: 'अनुबंध, पहचान पत्र और प्रमाणपत्र को PDF में स्कैन, साइन और सुरक्षित करें',
    meta: 'Sebastian Piontek (Aura Appworks) • 29 नवंबर 2026 • 6 मिनट',
    sumTitle: 'एक नज़र में मुख्य बातें',
    sum: ['डिजिटल लेवल से स्पष्ट A4 PDF।', 'ऑफ़लाइन OCR से खोजने योग्य दस्तावेज़।', 'भेजने से पहले निजी डेटा स्थायी रूप से छुपाएं।', 'बायोमेट्रिक वॉल्ट में 100% लोकल स्टोरेज।'],
    tocTitle: 'विषय सूची',
    h: ['1. साफ़ स्कैन के 4 नियम', '2. फ़िल्टर और ऑफ़लाइन OCR', '3. पहचान पत्र डेटा छुपाना', '4. हस्ताक्षर, स्टैम्प और कम्प्रेशन', '5. बिना क्लाउड PDF स्टूडियो', '6. अक्सर पूछे जाने वाले प्रश्न'],
    p1: 'सफ़ेद कागज़ गहरे रंग की मेज़ पर रखें, फ़ोन सीधा रखें, फ़्लैश बंद रखें और सभी पन्ने एक PDF में जोड़ें।',
    tbl: [['दस्तावेज़', 'मोड', 'लाभ'], ['अनुबंध', 'ब्लैक एंड व्हाइट + OCR', 'टेक्स्ट खोजने योग्य।'], ['प्रमाणपत्र', 'मूल रंग', 'मुहर और हस्ताक्षर साफ़।'], ['पहचान पत्र', '2-इन-1 + ब्लॉकिंग', 'दोनों तरफ़ एक A4 पर।'], ['रसीदें', 'ग्रेस्केल', 'लंबे समय तक पठनीय।']],
    p3: 'निजी जानकारी को सीधे PDF की इमेज लेयर में स्थायी रूप से काला करें।',
    p4: 'स्क्रीन पर हस्ताक्षर करें, स्टैम्प जोड़ें और फ़ाइल का आकार छोटा करें।',
    p5: 'Aura PDF स्कैनर और कन्वर्टर Pro लोकल OCR, हस्ताक्षर और बायोमेट्रिक वॉल्ट 100% ऑफ़लाइन देता है।',
    faqs: [['OCR का क्या लाभ है?', 'नाम, तारीख़ या बिल नंबर तुरंत खोजें और कॉपी करें।'], ['क्या कार्यालय इसे मानते हैं?', 'हाँ, साफ़ कटे A4 PDF स्वीकार किए जाते हैं।'], ['वॉल्ट क्यों ज़रूरी है?', 'फ़िंगरप्रिंट या PIN से संवेदनशील फ़ाइलें सुरक्षित रहती हैं।']],
    more: 'अन्य उपयोगी गाइड', appBtn: 'ऐप विवरण →', allApps: 'सभी ऐप्स'
  },
  it: {
    badge: 'Ufficio e documenti · Guida',
    h1: 'Scansionare, firmare e oscurare contratti e documenti in PDF',
    meta: 'Di Sebastian Piontek (Aura Appworks) • 29 nov 2026 • 6 min',
    sumTitle: 'L’essenziale in breve',
    sum: ['Scansioni A4 nitide con livella digitale.', 'PDF ricercabili grazie all’OCR offline.', 'Oscuramento definitivo dei dati sensibili.', '100% locale nel caveau biometrico senza cloud.'],
    tocTitle: 'Indice',
    h: ['1. Le 4 regole per scansioni nitide', '2. Filtri e OCR offline', '3. Oscurare documenti (GDPR)', '4. Firmare, timbrare e comprimere', '5. Studio PDF senza cloud', '6. Domande frequenti (FAQ)'],
    p1: 'Poggia il foglio su un tavolo scuro, tieni il telefono parallelo, usa luce laterale senza flash e unisci le pagine.',
    tbl: [['Documento', 'Modalità', 'Vantaggio'], ['Contratti', 'Bianco e nero + OCR', 'Testo cercabile senza ombre.'], ['Attestati', 'Colore ottimizzato', 'Timbri e firme fedeli.'], ['Carta d’identità', '2-in-1 + oscuramento', 'Fronte e retro su A4.'], ['Scontrini', 'Scala di grigi', 'Carta termica leggibile.']],
    p3: 'Oscura i dati superflui direttamente nel livello immagine del PDF prima dell’invio.',
    p4: 'Firma sullo schermo, aggiungi timbri o numeri di pagina e comprimi senza stampare.',
    p5: 'Aura Scanner e Convertitore PDF Pro offre OCR locale, oscuramento GDPR, firma e caveau biometrico offline.',
    faqs: [['A cosa serve l’OCR?', 'Consente di cercare parole e copiare il testo dal PDF.'], ['Accettato dagli enti?', 'Sì, con bordi puliti in formato A4.'], ['Perché il caveau biometrico?', 'Protegge contratti con impronta o PIN.']],
    more: 'Altre guide pratiche', appBtn: 'Dettagli app →', allApps: 'Tutte le app'
  },
  ja: {
    badge: 'ビジネス・書類 · ガイド',
    h1: '契約書・身分証・証明書をPDFでスキャン・署名・墨消し',
    meta: 'Sebastian Piontek (Aura Appworks) • 2026年11月29日 • 約6分',
    sumTitle: '重要ポイントまとめ',
    sum: ['水平器と自動補正で鮮明なA4 PDFを作成。', 'オフラインOCRで文字検索可能なPDFに変換。', '不可逆の墨消しで不要な個人情報を保護。', '生体認証ボルトで100%端末内に保存。'],
    tocTitle: '目次',
    h: ['1. 綺麗にスキャンする4つの基本', '2. フィルターとオフラインOCR', '3. 身分証や明細の墨消し', '4. 署名・スタンプ・圧縮', '5. クラウド不要のPDFスタジオ', '6. よくある質問 (FAQ)'],
    p1: '濃い色の机に白い紙を置き、スマホを平行に保ち、フラッシュなしで撮影して複数ページを1つのPDFにまとめます。',
    tbl: [['書類', 'モード', 'メリット'], ['契約書', '白黒 + OCR', '影を消し文字検索が可能。'], ['証明書', 'カラー最適化', '印鑑や署名をそのまま保持。'], ['身分証', '2-in-1 + 墨消し', '表裏を1枚のA4に配置。'], ['レシート', 'グレースケール', '感熱紙を長く保存。']],
    p3: '提出前に不要な番号をPDFの画像レイヤー上で不可逆的に黒塗りします。',
    p4: '画面上で手書き署名やスタンプを追加し、容量を圧縮できます。',
    p5: 'Aura PDFスキャナー＆コンバーター Proは端末内OCR・墨消し・署名・生体認証ボルトを完全オフラインで提供します。',
    faqs: [['OCRの利点は？', '名前や日付で全文検索し、文字をコピーできます。'], ['公的機関で使えますか？', '四隅が整った鮮明なA4 PDFなら受理されます。'], ['ボルトを使う理由は？', '指紋やPINで重要な書類を端末内で守れます。']],
    more: '関連する実用ガイド', appBtn: 'アプリ詳細 →', allApps: '全アプリ'
  }
};
Object.assign(G, {
  ko: {
    badge: '비즈니스·문서 · 실전 가이드',
    h1: '계약서·신분증·증명서를 PDF로 스캔·서명·가리기',
    meta: 'Sebastian Piontek (Aura Appworks) • 2026년 11월 29일 • 약 6분',
    sumTitle: '핵심 요약',
    sum: ['수평계와 자동 보정으로 선명한 A4 PDF 생성.', '오프라인 OCR로 텍스트 검색 가능한 PDF 변환.', '복구 불가능한 가리기로 민감한 개인정보 보호.', '생체 인증 금고에 100% 기기 내 로컬 저장.'],
    tocTitle: '목차',
    h: ['1. 깔끔한 스캔을 위한 4가지 원칙', '2. 필터와 오프라인 OCR 선택', '3. 신분증·명세서 안전하게 가리기', '4. 화면 서명·스탬프·PDF 압축', '5. 클라우드 없는 PDF 스튜디오', '6. 자주 묻는 질문 (FAQ)'],
    p1: '어두운 책상 위에 흰 종이를 놓고 수평계로 평행을 맞춘 뒤 플래시 없이 촬영해 여러 페이지를 하나의 PDF로 묶으세요.',
    tbl: [['문서 종류', '권장 모드', '장점'], ['계약서·공문', '흑백 + OCR', '그림자 제거 및 문자 검색.'], ['증명서·상장', '원본 컬러 최적화', '도장과 컬러 서명 유지.'], ['신분증·면허증', '2-in-1 + 가리기', '앞뒤를 A4 한 장에 배치.'], ['영수증', '그레이스케일', '감열지 문자를 오래 보존.']],
    p3: '제출 전 불필요한 번호를 PDF 이미지 레이어에서 영구적으로 검게 가려 해제할 수 없게 만듭니다.',
    p4: '인쇄 없이 화면에서 바로 서명·도장·페이지 번호를 넣고 파일 용량을 줄일 수 있습니다.',
    p5: 'Aura PDF 스캐너 및 변환기 Pro는 로컬 OCR·가리기·서명·생체 인증 금고를 100% 오프라인으로 제공합니다.',
    faqs: [['OCR PDF의 장점은?', '이름이나 날짜로 검색하고 문장을 복사할 수 있습니다.'], ['관공서에서도 인정되나요?', '네 모서리가 깔끔한 선명한 A4 PDF면 인정됩니다.'], ['생체 인증 금고가 왜 필요한가요?', '지문이나 PIN으로 급여명세서와 계약서를 보호합니다.']],
    more: '관련 실전 가이드', appBtn: '앱 상세 보기 →', allApps: '전체 앱'
  },
  pl: {
    badge: 'Biuro i dokumenty · Poradnik',
    h1: 'Skanowanie, podpisywanie i cenzurowanie umów oraz dokumentów w PDF',
    meta: 'Sebastian Piontek (Aura Appworks) • 29 lis 2026 • 6 min',
    sumTitle: 'Najważniejsze w skrócie',
    sum: ['Ostre skany A4 dzięki cyfrowej poziomicy.', 'Przeszukiwalne pliki PDF z lokalnym OCR offline.', 'Trwałe zamazywanie danych wrażliwych przed wysyłką.', '100% lokalnie w sejfie biometrycznym bez chmury.'],
    tocTitle: 'Spis treści',
    h: ['1. 4 złote zasady wyraźnych skanów', '2. Filtry i OCR offline', '3. Zamazywanie dowodów i wyciągów', '4. Podpis, pieczątka i kompresja PDF', '5. Studio PDF i sejf bez chmury', '6. Najczęstsze pytania (FAQ)'],
    p1: 'Połóż białą kartkę na ciemnym stole, wypoziomuj telefon, korzystaj ze światła bocznego bez lampy i łącz strony w jeden PDF.',
    tbl: [['Dokument', 'Zalecany tryb', 'Korzyść'], ['Umowy i pisma', 'Czerń i biel + OCR', 'Brak cieni i wyszukiwanie tekstu.'], ['Świadectwa', 'Kolor zoptymalizowany', 'Zachowuje pieczątki i podpisy.'], ['Dowód / Prawo jazdy', '2 w 1 + cenzura', 'Przód i tył na jednej stronie A4.'], ['Paragony', 'Skala szarości', 'Czytelne wydruki termiczne.']],
    p3: 'Trwale zamazuj zbędne dane bezpośrednio w warstwie obrazu PDF, aby nikt nie mógł usunąć czarnego paska.',
    p4: 'Podpisuj palcem na ekranie, dodawaj pieczątki lub numerację i zmniejszaj rozmiar pliku bez drukowania.',
    p5: 'Aura Skaner PDF i Konwerter Pro łączy lokalny OCR, cenzurę RODO, podpis i sejf biometryczny w 100% offline.',
    faqs: [['Co daje PDF z OCR?', 'Pozwala wyszukiwać nazwy i daty oraz kopiować tekst.'], ['Czy urzędy akceptują takie skany?', 'Tak, jeśli krawędzie są równe, a format to czytelne A4.'], ['Po co sejf biometryczny?', 'Chroni umowy odciskiem palca lub kodem PIN.']],
    more: 'Więcej poradników', appBtn: 'Szczegóły aplikacji →', allApps: 'Wszystkie aplikacje'
  },
  pt: {
    badge: 'Escritório e documentos · Guia',
    h1: 'Digitalizar, assinar e ocultar dados em contratos e documentos PDF',
    meta: 'Por Sebastian Piontek (Aura Appworks) • 29 nov 2026 • 6 min',
    sumTitle: 'Resumo rápido',
    sum: ['Nitidez A4 sem scanner de mesa com nível digital.', 'PDFs pesquisáveis via OCR offline.', 'Tarja irreversível para dados sensíveis antes do envio.', '100% local no cofre biométrico sem nuvem.'],
    tocTitle: 'Índice',
    h: ['1. As 4 regras para digitalizações nítidas', '2. Filtros e OCR offline', '3. Ocultar dados em RG e extratos', '4. Assinar, carimbar e comprimir PDF', '5. Estúdio PDF e cofre sem nuvem', '6. Perguntas frequentes (FAQ)'],
    p1: 'Coloque o papel branco sobre uma mesa escura, alinhe o celular com o nível digital, use luz lateral sem flash e junte as páginas.',
    tbl: [['Documento', 'Modo indicado', 'Vantagem'], ['Contratos e cartas', 'Preto e branco + OCR', 'Sem sombras e texto pesquisável.'], ['Certificados', 'Cor otimizada', 'Preserva carimbos e assinaturas.'], ['Documento 2 lados', '2 em 1 + tarja', 'Frente e verso em uma folha A4.'], ['Recibos', 'Tons de cinza', 'Cupom térmico legível por mais tempo.']],
    p3: 'Oculte dados desnecessários diretamente na camada de imagem do PDF antes de enviar.',
    p4: 'Assine na tela, adicione carimbos ou numeração e comprima o arquivo sem imprimir.',
    p5: 'Aura Scanner PDF e Conversor Pro reúne OCR local, tarja definitiva, assinatura e cofre biométrico offline.',
    faqs: [['Para que serve o OCR?', 'Permite buscar nomes e datas e copiar o texto do PDF.'], ['Órgãos públicos aceitam?', 'Sim, com bordas limpas e boa nitidez em A4.'], ['Por que usar cofre biométrico?', 'Protege contratos com digital ou PIN no aparelho.']],
    more: 'Mais guias práticos', appBtn: 'Ver detalhes →', allApps: 'Todos os apps'
  },
  ru: {
    badge: 'Офис и документы · Руководство',
    h1: 'Сканирование, подпись и скрытие данных в договорах и документах PDF',
    meta: 'Sebastian Piontek (Aura Appworks) • 29 нояб. 2026 • 6 мин',
    sumTitle: 'Главное кратко',
    sum: ['Чёткие сканы A4 благодаря цифровому уровню.', 'PDF с поиском по тексту через офлайн-OCR.', 'Необратимое скрытие личных данных перед отправкой.', '100% локально в биометрическом сейфе без облака.'],
    tocTitle: 'Содержание',
    h: ['1. 4 правила чёткого сканирования', '2. Фильтры и офлайн-OCR', '3. Скрытие данных в документах и выписках', '4. Подпись, штампы и сжатие PDF', '5. PDF-студия и сейф без облака', '6. Частые вопросы (FAQ)'],
    p1: 'Положите белый лист на тёмный стол, выровняйте телефон по уровню, снимайте при боковом свете без вспышки и объединяйте страницы.',
    tbl: [['Документ', 'Режим', 'Преимущество'], ['Договоры и письма', 'Ч/Б + OCR', 'Без теней и с поиском текста.'], ['Сертификаты', 'Оптимизация цвета', 'Сохраняет печати и подписи.'], ['Удостоверение', '2 в 1 + скрытие', 'Обе стороны на одном листе A4.'], ['Чеки', 'Оттенки серого', 'Термочеки остаются читаемыми.']],
    p3: 'Закрывайте лишние сведения прямо в слое изображения PDF, чтобы чёрную полосу нельзя было снять.',
    p4: 'Ставьте подпись на экране, добавляйте штампы или нумерацию и сжимайте файл без печати.',
    p5: 'Aura PDF-сканер и конвертер Pro объединяет локальный OCR, скрытие данных, подпись и сейф 100% офлайн.',
    faqs: [['Зачем нужен OCR в PDF?', 'Позволяет искать слова и даты и копировать текст.'], ['Принимают ли такие сканы ведомства?', 'Да, при ровных краях и чётком формате A4.'], ['Зачем биометрический сейф?', 'Защищает договоры отпечатком пальца или PIN-кодом.']],
    more: 'Другие руководства', appBtn: 'Подробнее →', allApps: 'Все приложения'
  },
  tr: {
    badge: 'Ofis ve belgeler · Rehber',
    h1: 'Sözleşme, kimlik ve belgeleri PDF olarak tarama, imzalama ve gizleme',
    meta: 'Sebastian Piontek (Aura Appworks) • 29 Kas 2026 • 6 dk',
    sumTitle: 'Özet bilgiler',
    sum: ['Dijital su terazisiyle net A4 PDF taramalar.', 'Çevrimdışı OCR ile metni aranabilir PDF dosyaları.', 'Gönderim öncesi hassas verileri kalıcı gizleme.', 'Bulut olmadan biyometrik kasada %100 yerel saklama.'],
    tocTitle: 'İçindekiler',
    h: ['1. Net tarama için 4 altın kural', '2. Filtreler ve çevrimdışı OCR', '3. Kimlik ve ekstre verilerini gizleme', '4. İmza, kaşe ve PDF sıkıştırma', '5. Bulutsuz PDF stüdyosu ve kasa', '6. Sıkça sorulan sorular (SSS)'],
    p1: 'Beyaz kâğıdı koyu masaya koyun, telefonu paralel tutun, flaşsız yan ışık kullanın ve sayfaları tek PDF dosyasında birleştirin.',
    tbl: [['Belge', 'Önerilen mod', 'Avantaj'], ['Sözleşmeler', 'Siyah-beyaz + OCR', 'Gölgesiz ve aranabilir metin.'], ['Sertifikalar', 'İyileştirilmiş renk', 'Mühür ve renkli imzalar korunur.'], ['Kimlik / Ehliyet', '2’si 1 arada + gizleme', 'Ön ve arka yüz tek A4 sayfada.'], ['Fişler', 'Gri tonlama', 'Termal fişler uzun süre okunur.']],
    p3: 'Gereksiz bilgileri gönderimden önce doğrudan PDF görüntü katmanında kalıcı olarak kapatın.',
    p4: 'Yazdırmadan ekranda imzalayın, kaşe veya sayfa numarası ekleyin ve dosya boyutunu küçültün.',
    p5: 'Aura PDF Tarayıcı ve Dönüştürücü Pro yerel OCR, veri gizleme, imza ve biyometrik kasayı %100 çevrimdışı sunar.',
    faqs: [['OCR PDF ne işe yarar?', 'İsim ve tarih araması yapıp metni kopyalamanızı sağlar.'], ['Kurumlar kabul eder mi?', 'Kenarları düzgün ve net A4 PDF belgeler kabul edilir.'], ['Neden biyometrik kasa?', 'Sözleşmeleri parmak izi veya PIN ile cihazda korur.']],
    more: 'Diğer pratik rehberler', appBtn: 'Detayları gör →', allApps: 'Tüm uygulamalar'
  }
});
const CSS = [
  '*{box-sizing:border-box;margin:0;padding:0}',
  'body{background:#050505;color:#e4e4e7;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.7}',
  'a,a:visited,a:hover{color:#f3e5ab;text-decoration:none}',
  'header{border-bottom:1px solid rgba(212,175,55,.22);background:#080808}',
  '.nav-wrap{max-width:920px;margin:0 auto;padding:16px 22px;display:flex;justify-content:space-between;align-items:center;gap:14px}',
  '.brand{color:#d4af37;font-weight:700;letter-spacing:.14em;font-size:.9rem}',
  'main{max-width:920px;margin:0 auto;padding:38px 22px 68px}',
  '.crumb{font-size:.86rem;color:#a1a1aa;margin-bottom:16px}',
  '.badge{display:inline-block;padding:5px 14px;border-radius:999px;border:1px solid rgba(212,175,55,.35);background:rgba(212,175,55,.08);color:#d4af37;font-size:.76rem;text-transform:uppercase;margin-bottom:12px}',
  'h1{color:#f3e5ab;font-size:clamp(1.65rem,3.4vw,2.25rem);line-height:1.25;margin-bottom:10px}',
  '.meta{color:#a1a1aa;font-size:.88rem;margin-bottom:22px}',
  'h2{color:#f3e5ab;font-size:1.32rem;margin:32px 0 12px}',
  'p{color:#d4d4d8;margin-bottom:14px}',
  '.box{background:linear-gradient(155deg,#141414,#0b0b0b);border:1px solid rgba(212,175,55,.26);border-radius:18px;padding:22px 26px;margin:20px 0}',
  '.box h3{color:#d4af37;font-size:1rem;margin-bottom:10px}',
  '.box ul,.box ol{padding-left:20px;color:#d4d4d8;display:flex;flex-direction:column;gap:6px}',
  '.box li::marker{color:#d4af37}',
  'table{width:100%;border-collapse:collapse;background:#101010;border:1px solid rgba(212,175,55,.24);border-radius:14px;overflow:hidden;margin:16px 0}',
  'th,td{padding:12px 16px;text-align:left;border-bottom:1px solid rgba(255,255,255,.08);font-size:.92rem}',
  'th{color:#f3e5ab;background:rgba(212,175,55,.08)}',
  '.app-banner{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap}',
  '.app-banner img{width:74px;height:74px;border-radius:18px;object-fit:cover;border:1px solid rgba(212,175,55,.45)}',
  '.btn-row{display:flex;gap:10px;flex-wrap:wrap}',
  '.btn{display:inline-flex;align-items:center;padding:11px 20px;border-radius:999px;font-weight:600;font-size:.9rem;border:1px solid rgba(212,175,55,.35)}',
  '.btn-gold{background:linear-gradient(135deg,#f3e5ab,#d4af37);color:#141108!important;border-color:#f3e5ab}',
  '.btn-outline{background:#111;color:#f3e5ab!important}',
  'details{background:#111;border:1px solid rgba(212,175,55,.22);border-radius:14px;padding:15px 20px;margin-bottom:12px}',
  'summary{cursor:pointer;color:#f3e5ab;font-weight:600}',
  'details p{margin-top:8px;margin-bottom:0;font-size:.93rem}',
  'footer{border-top:1px solid rgba(212,175,55,.2);padding:32px 22px;text-align:center;color:#a1a1aa;font-size:.86rem}',
  '.footer-links{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-top:10px}'
].join('');

const el = (t, a, c) => '<' + t + (a ? ' ' + a : '') + '>' + c + '</' + t + '>';
const slug = 'vertraege-als-pdf-scannen.html';
let n = 0;

for (const [lang, d] of Object.entries(G)) {
  const full = path.join(lang, 'ratgeber', slug);
  const old = fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : '';
  const hreflangs = (old.match(/<link[^>]+rel="(?:canonical|alternate)"[^>]*>/gi) || []).join('\n');
  const rows = d.tbl.map((r, i) => el('tr', '', r.map(c => el(i === 0 ? 'th' : 'td', '', c)).join(''))).join('');
  const langLinks = ALL_LANGS.map(c => el('a', 'href="' + (c === 'de' ? '../../ratgeber/' + slug : '../../' + c + '/ratgeber/' + slug) + '"', c.toUpperCase())).join(' ');
  const appInfo = el('div', 'style="display:flex;gap:14px;align-items:center"',
    '<img src="../../Bilder-Fotos/Aura%20PDF%20Scanner.webp" alt="Aura PDF Scanner" />' +
    el('div', '', el('strong', 'style="color:#f3e5ab;display:block;margin-bottom:4px"', 'Aura PDF Scanner & Converter Pro') + el('p', 'style="margin:0;font-size:.9rem"', d.p5))
  );
  const legalLinks = el('a', 'href="../../impressum.html"', 'Impressum') +
    el('a', 'href="../../datenschutz.html"', 'Datenschutz') +
    el('a', 'href="../../nutzungsbedingungen.html"', 'Nutzungsbedingungen') +
    el('a', 'href="mailto:aura-appworks@web.de"', 'aura-appworks@web.de');
  const head = '<meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />' +
    el('title', '', d.h1 + ' | Aura Appworks') + hreflangs + el('style', '', CSS);
  const body =
    el('header', '', el('div', 'class="nav-wrap"', el('a', 'href="../index.html" class="brand"', 'AURA APPWORKS') + el('a', 'href="index.html"', d.allApps))) +
    el('main', '',
      el('div', 'class="crumb"', 'Aura Appworks › ' + d.badge) +
      el('span', 'class="badge"', d.badge) +
      el('h1', '', d.h1) +
      el('div', 'class="meta"', d.meta) +
      el('div', 'class="box"', el('h3', '', d.sumTitle) + el('ul', '', d.sum.map(x => el('li', '', x)).join(''))) +
      el('div', 'class="box"', el('h3', '', d.tocTitle) + el('ol', '', d.h.map((x, i) => el('li', '', el('a', 'href="#s' + (i + 1) + '"', x))).join(''))) +
      el('h2', 'id="s1"', d.h[0]) + el('p', '', d.p1) +
      el('h2', 'id="s2"', d.h[1]) + el('table', '', rows) +
      el('h2', 'id="s3"', d.h[2]) + el('p', '', d.p3) +
      el('h2', 'id="s4"', d.h[3]) + el('p', '', d.p4) +
      el('h2', 'id="s5"', d.h[4]) + el('p', '', d.p5) +
      el('div', 'class="box app-banner"', appInfo + el('div', 'class="btn-row"', el('a', 'href="../apps/pdf-scanner.html" class="btn btn-gold"', d.appBtn) + el('a', 'href="../index.html#apps" class="btn btn-outline"', d.allApps))) +
      el('h2', 'id="s6"', d.h[5]) +
      d.faqs.map(([q, a]) => el('details', '', el('summary', '', q) + el('p', '', a))).join('') +
      el('div', 'class="box"', el('h3', '', d.more) + el('ul', '', el('li', '', el('a', 'href="gps-daten-loeschen.html"', '→ GPS & EXIF Offline')) + el('li', '', el('a', 'href="index.html"', '→ ' + d.allApps))))
    ) +
    el('footer', '',
      el('div', '', '© 2027 Aura Appworks · Sebastian Piontek') +
      el('div', 'class="footer-links"', legalLinks) +
      el('div', 'class="footer-links"', langLinks) +
      el('div', 'style="margin-top:10px"', 'NoCloud PDF · NoCloud Studio')
    );

  fs.writeFileSync(full, '<!DOCTYPE html>' + el('html', 'lang="' + lang + '"', el('head', '', head) + el('body', '', body)), 'utf8');
  n++;
}
console.log('MUSTER-RATGEBER FERTIG: ' + n + ' Sprachen vollstaendig uebersetzt');
