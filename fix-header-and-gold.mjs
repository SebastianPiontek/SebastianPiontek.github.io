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
header nav a {
  font-size: 0.96rem !important;
  font-weight: 500 !important;
  color: #e4e4e7 !important;
  letter-spacing: 0.01em !important;
  padding: 6px 4px !important;
}
header nav {
  gap: 20px !important;
}
header nav a:hover {
  color: #f3e5ab !important;
}
.usp-card,
.web-platform,
.feedback-box {
  position: relative !important;
  color: #f4f4f5 !important;
  transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease !important;
}
.usp-card p {
  color: #d4d4d8 !important;
  font-size: 0.94rem !important;
  line-height: 1.55 !important;
  margin: 0 !important;
}
.aura-corner-arrow {
  position: absolute !important;
  top: 16px !important;
  right: 18px !important;
  font-size: 14px !important;
  line-height: 1 !important;
  font-weight: 600 !important;
  color: #d4af37 !important;
  opacity: .9 !important;
  pointer-events: none !important;
}
.web-platforms,
.web-platform-grid {
  display: flex !important;
  flex-direction: column !important;
  gap: 22px !important;
}
.web-platform {
  display: flex !important;
  flex-direction: row !important;
  align-items: center !important;
  justify-content: flex-start !important;
  gap: 28px !important;
  background: linear-gradient(145deg, #151515, #0c0c0c) !important;
  border: 1px solid rgba(212, 175, 55, .32) !important;
  border-radius: 18px !important;
  padding: 24px 30px !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}
.web-platform img {
  width: 210px !important;
  min-width: 210px !important;
  max-width: 210px !important;
  height: 118px !important;
  object-fit: cover !important;
  border-radius: 12px !important;
  display: block !important;
  margin: 0 !important;
  flex-shrink: 0 !important;
}
.web-platform h2,
.web-platform h3 {
  color: #f3e5ab !important;
  font-size: 1.32rem !important;
  font-weight: 700 !important;
  letter-spacing: 0.01em !important;
  margin: 0 0 8px 0 !important;
}
.web-platform p {
  color: #e4e4e7 !important;
  font-size: 0.98rem !important;
  line-height: 1.6 !important;
  margin: 0 !important;
}
@media (max-width: 680px) {
  .web-platform {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 16px !important;
    padding: 20px !important;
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
  border-color: rgba(212, 175, 55, .72) !important;
  box-shadow: 0 8px 25px rgba(212, 175, 55, .28) !important;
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
console.log('FEINSCHLIFF FERTIG: ' + count + ' Startseiten aktualisiert');
