import fs from 'node:fs';
import path from 'node:path';

const PACKAGE_IDS = {
  'pdf-scanner': 'de.auraappworks.pdfscanner',
  'qr-scanner': 'de.auraappworks.qrscanner',
  'note-pro': 'de.auraappworks.notepro',
  'waehrungsrechner': 'de.auraappworks.waehrungsrechner',
  'image-converter': 'de.auraappworks.imageconverter',
  'ebook-pro': 'de.auraappworks.ebookpro',
  'rechner-pro': 'de.auraappworks.rechnerpro',
  'dezibel-pro': 'de.auraappworks.dezibelpro',
  'kompass-pro': 'de.auraappworks.kompasspro',
  'net-speed': 'de.auraappworks.netspeed',
  'device-info': 'de.auraappworks.deviceinfo',
  'clean-space': 'de.auraappworks.cleanspace',
  'zip-extractor': 'de.auraappworks.zipextractor',
  'precision-audio': 'de.auraappworks.precisionaudio',
  'json-base64': 'de.auraappworks.jsonbase64',
  'iq-test': 'de.auraappworks.iqtest',
  'einstellungstrainer': 'de.auraappworks.einstellungstrainer',
  'diktiergeraet': 'de.auraappworks.voicerecorderpro',
  'textvorleser-ocr': 'de.auraappworks.textvorleserocr',
  'cd-emulator-pro': 'de.auraappworks.cdemulatorpro',
  'handheld-pocket-pro': 'de.auraappworks.handheldpocketpro',
  'retro-emulator': 'de.auraappworks.retroemulator',
  'wissensquiz-pro': 'de.auraappworks.wissensquizpro'
};

// 1. Echte Play-Store-URLs in allen DE & EN App-Seiten eintragen
for (const dir of ['apps', 'en/apps']) {
  for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.html'))) {
    const slug = file.replace('.html', '');
    const pkg = PACKAGE_IDS[slug] || ('de.auraappworks.' + slug.replace(/-/g, ''));
    const realUrl = 'https://google.com' + pkg;

    let html = fs.readFileSync(path.join(dir, file), 'utf8');
    html = html.split('https://google.com{pkg}').join(realUrl);
    html = html.split('https://google.com').join(realUrl);
    html = html.split('?? Auf Hauptseite').join('🌐 Auf Hauptseite');
    html = html.split('?? Passender Praxis-Ratgeber').join('📖 Passender Praxis-Ratgeber');
    html = html.split('Ratgeber lesen </a>').join('Ratgeber lesen →</a>');
    fs.writeFileSync(path.join(dir, file), html, 'utf8');
  }
}
console.log('✓ Alle DE & EN App-Seiten mit echten Google-Play-Store-URLs aktualisiert');
