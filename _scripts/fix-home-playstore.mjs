import fs from 'node:fs';
import path from 'node:path';

const MAP = {
  'Aura-Diktierger': 'de.auraappworks.voicerecorderpro',
  'Aura-Text-vorleser': 'de.auraappworks.textvorleserocr',
  'Aura%20Precision%20Audio': 'de.auraappworks.precisionaudio',
  'Aura%20JSON%20Base64': 'de.auraappworks.jsonbase64',
  'handheld-pocket-pro': 'de.auraappworks.handheldpocketpro',
  'retro-emulator': 'de.auraappworks.retroemulator',
  'cd-emulator-pro': 'de.auraappworks.cdemulatorpro',
  'wissensquiz-pro': 'de.auraappworks.wissensquizpro'
};

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  for (const [key, pkg] of Object.entries(MAP)) {
    const url = 'https://' + 'play.google.com/store/apps/details?id=' + pkg;
    const re = new RegExp(`(${key}[\\s\\S]{0,1800}?)href="#playstore"`, 'g');
    h = h.replace(re, `$1href="${url}" target="_blank" rel="noopener noreferrer"`);
  }
  fs.writeFileSync(f, h, 'utf8');
}
console.log('✓ Alle #playstore-Links auf allen 12 Startseiten durch echte Play-Store-URLs ersetzt!');
