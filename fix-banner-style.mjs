import fs from 'node:fs';
import path from 'node:path';

const files = ['index.html', ...['en','es','fr','hi','it','ja','ko','pl','pt','ru','tr'].map(l => path.join(l, 'index.html'))];

const STYLE = `<style id="aura-hover-fix">
a,
a:visited,
a:hover,
a:focus,
.usp-card,
.usp-card *,
.web-platform,
.web-platform *,
.feedback-box,
.feedback-box * {
  text-decoration: none !important;
  text-decoration-line: none !important;
}
.usp-card,
.web-platform,
.feedback-box {
  position: relative !important;
  color: #f4f4f5 !important;
  transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease !important;
}
.usp-card p,
.web-platform p {
  color: #a1a1aa !important;
  font-size: 0.92rem !important;
  line-height: 1.5 !important;
  margin: 0 !important;
}
.aura-corner-arrow {
  position: absolute !important;
  top: 14px !important;
  right: 16px !important;
  font-size: 13px !important;
  line-height: 1 !important;
  font-weight: 600 !important;
  color: #d4af37 !important;
  opacity: .85 !important;
  pointer-events: none !important;
}
.web-platforms,
.web-platform-grid {
  display: flex !important;
  flex-direction: column !important;
  gap: 16px !important;
}
.web-platform {
  display: flex !important;
  flex-direction: row !important;
  align-items: center !important;
  justify-content: flex-start !important;
  gap: 24px !important;
  background: linear-gradient(145deg, #141414, #0d0d0d) !important;
  border: 1px solid rgba(212, 175, 55, .24) !important;
  border-radius: 16px !important;
  padding: 18px 24px !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}
.web-platform img {
  width: 190px !important;
  min-width: 190px !important;
  max-width: 190px !important;
  height: 106px !important;
  object-fit: cover !important;
  border-radius: 10px !important;
  display: block !important;
  margin: 0 !important;
  flex-shrink: 0 !important;
}
.web-platform h2,
.web-platform h3 {
  color: #f4f4f5 !important;
  font-size: 1.15rem !important;
  font-weight: 700 !important;
  margin: 0 0 6px 0 !important;
}
@media (max-width: 680px) {
  .web-platform {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 14px !important;
  }
  .web-platform img {
    width: 100% !important;
    max-width: 100% !important;
    height: auto !important;
  }
}
.usp-card:hover,
.web-platform:hover,
.feedback-box:hover {
  transform: translateY(-3px) !important;
  border-color: rgba(212, 175, 55, .65) !important;
  box-shadow: 0 8px 24px rgba(212, 175, 55, .25) !important;
}
</style>`;

let count = 0;
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let h = fs.readFileSync(f, 'utf8');
  h = h.replace(/<style id="aura-hover-fix">[\s\S]*?<\/style>/g, STYLE);
  if (!h.includes('id="aura-hover-fix"')) h = h.replace('</head>', STYLE + '\n</head>');
  fs.writeFileSync(f, h, 'utf8');
  count++;
}
console.log('FERTIG: ' + count + ' Startseiten im schlanken Banner-Stil aktualisiert');
