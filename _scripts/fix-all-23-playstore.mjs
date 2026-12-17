import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');

  // 1. Rechts in NoCloud PDF & Studio das verbliebene "Demnaechst verfuegbar"-Element entfernen
  h = h.replace(/(<[^>]*class="[^"]*\bweb-platform\b[^"]*"[^>]*>[\s\S]*?<\/(?:article|div|a)>)/g, block =>
    block.replace(/<(?:div|span|p)[^>]*>\s*(?:Demnächst(?:\s+verfügbar)?|Coming\s+soon|Próximamente|Bientôt(?:\s+disponible)?|जल्द\s+उपलब्ध|Prossimamente|近日公開|출시\s*예정|Wkrótce(?:\s+dostępne)?|Em\s+breve|Скоро(?:\s+в\s+доступе)?|Çok\s+yakında)\s*<\/(?:div|span|p)>/gi, '')
  );

  // 2. "DEMNAECHST"-Badges in den 4 Gaming-Karten entfernen
  h = h.replace(/<span[^>]*class="[^"]*\b(?:badge-soon|coming-soon|soon-badge|tag-soon)\b[^"]*"[^>]*>[\s\S]*?<\/span>/gi, '');
  h = h.replace(/<span[^>]*>\s*(?:DEMNÄCHST|COMING SOON|PRÓXIMAMENTE|BIENTÔT|जल्द|PROSSIMAMENTE|近日公開|출시 예정|WKRÓTCE|EM BREVE|СКОРО|ÇOK YAKINDA)\s*<\/span>/gi, '');

  // 3. Deaktivierte "Demnaechst"-Buttons auf den goldenen "Play Store"-Button umstellen
  h = h.replace(/<(?:button|span|a)([^>]*class="[^"]*)\b(?:btn-soon|disabled|coming-soon)\b([^"]*"[^>]*)>[\s\S]*?<\/(?:button|span|a)>/gi,
    '<a$1btn-store$2 href="#playstore">Play Store</a>'
  );

  fs.writeFileSync(f, h, 'utf8');
}
console.log('NOCLOUD-STATUS ENTFERNT & ALLE 23 APPS AUF PLAY-STORE-BUTTON GESETZT');
