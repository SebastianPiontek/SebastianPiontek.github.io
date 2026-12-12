import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

const ARROW = '<span class="aura-corner-arrow" aria-hidden="true">↗</span>';

const STYLE = `<style id="aura-hover-fix">
.usp-card,
.web-platform,
.feedback-box {
  position: relative !important;
  transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease !important;
}
.aura-corner-arrow {
  position: absolute !important;
  top: 14px !important;
  right: 16px !important;
  font-size: 14px !important;
  line-height: 1 !important;
  font-weight: 600 !important;
  color: #d4af37 !important;
  opacity: .85 !important;
  pointer-events: none !important;
}
.web-platform {
  display: flex !important;
  flex-direction: column !important;
  justify-content: space-between !important;
  background: linear-gradient(145deg, #141414, #0b0b0b) !important;
  border: 1px solid rgba(212, 175, 55, .28) !important;
  border-radius: 18px !important;
  padding: 20px !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}
.web-platform img {
  width: 100% !important;
  max-width: 360px !important;
  height: auto !important;
  border-radius: 12px !important;
  display: block !important;
  margin-bottom: 14px !important;
}
.web-platforms,
.web-platform-grid {
  display: grid !important;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)) !important;
  gap: 20px !important;
  align-items: stretch !important;
}
.usp-card:hover,
.web-platform:hover,
.feedback-box:hover {
  transform: translateY(-3px) !important;
  border-color: rgba(212, 175, 55, .7) !important;
  box-shadow: 0 8px 25px rgba(212, 175, 55, .28) !important;
}
</style>`;

let count = 0;
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  h = h.replace(/<span class="aura-corner-arrow"[^>]*>↗<\/span>/g, '');
  h = h.replace(/<style id="aura-hover-fix">[\s\S]*?<\/style>/g, STYLE);
  if (!h.includes('id="aura-hover-fix"')) h = h.replace('</head>', STYLE + '\n</head>');
  h = h.replace(/<(article|div|a)([^>]*class="[^"]*\b(?:usp-card|web-platform)\b[^"]*"[^>]*)>/g, (m) => m + ARROW);
  fs.writeFileSync(f, h, 'utf8');
  count++;
}
console.log('FERTIG: ' + count + ' Startseiten aktualisiert');
