import fs from 'node:fs';
import path from 'node:path';

const PKG = {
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

for (const dir of ['apps', 'en/apps']) {
  for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.html'))) {
    const slug = file.replace('.html', '');
    const pkg = PKG[slug] || ('de.auraappworks.' + slug.replace(/-/g, ''));
    const cleanUrl = 'https://' + 'play.google.com/store/apps/details?id=' + pkg;

    let html = fs.readFileSync(path.join(dir, file), 'utf8');
    // Ersetzt jeden kaputten google.com / play.google.com Link sauber durch die exakte Play-Store-URL
    html = html.replace(/href="https?:\/\/(?:play\.)?google\.com[^"]*"/gi, 'href="' + cleanUrl + '"');
    fs.writeFileSync(path.join(dir, file), html, 'utf8');
  }
}
console.log('✓ Alle Play-Store-Links in DE & EN sauber repariert!');
