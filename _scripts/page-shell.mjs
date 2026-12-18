export function pageShell({ lang, title, desc, badge, h1, lead, body, homeHref, otherHref, otherLabel, privacyHref, privacyLabel, imprintHref, imprintLabel, termsHref, termsLabel, prefix }) {
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>${title} | Aura Appworks</title>
<meta name="description" content="${desc}"/>
<link rel="icon" href="${prefix}favicon.ico"/>
<style>
:root{--bg:#050505;--card:#0e0d0a;--gold:#d4af37;--gold-light:#f7e7b4;--text:#e6e1d6;--muted:#a9a192;--border:rgba(212,175,55,.42)}
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(circle at top,#191409 0%,#050505 55%);color:var(--text);font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.68}
.wrap{max-width:960px;margin:0 auto;padding:28px 20px 64px}
.topbar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 18px;border:1px solid var(--border);border-radius:18px;background:rgba(12,11,8,.88);margin-bottom:36px}
.brand{display:inline-flex;align-items:center;gap:10px;color:var(--gold-light);text-decoration:none;font-weight:700}
.brand img{width:48px;height:48px;border-radius:12px;border:1px solid rgba(212,175,55,.45);box-shadow:0 2px 12px rgba(212,175,55,.25);object-fit:cover}
.top-actions{display:flex;gap:10px;flex-wrap:wrap}
.pill-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:999px;border:1px solid var(--border);color:var(--gold-light);text-decoration:none;font-size:.88rem;font-weight:600;transition:all .2s ease}
.pill-btn:hover{border-color:#f5d576;transform:translateY(-2px)}
.pill-gold{background:linear-gradient(135deg,#f6e299,#d4af37);color:#000!important;border:none;font-weight:700}
.hero{text-align:center;padding:18px 10px 30px}
.badge{display:inline-block;padding:6px 14px;border-radius:999px;border:1px solid var(--border);color:var(--gold-light);font-size:.82rem;margin-bottom:14px}
h1{font-size:clamp(1.9rem,4vw,2.8rem);line-height:1.18;margin:0 0 14px;background:linear-gradient(135deg,#fff3c4,#d4af37);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.lead{max-width:740px;margin:0 auto;color:var(--muted);font-size:1.05rem}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:18px;margin:28px 0}
.card{background:var(--card);border:1px solid var(--border);border-radius:20px;padding:24px;box-shadow:inset 0 1px 0 rgba(252,246,186,.18),0 8px 24px rgba(0,0,0,.5)}
.card h2,.card h3{margin:0 0 10px;color:var(--gold-light);font-size:1.2rem}
.card p,.card li{color:var(--text);font-size:.95rem}
.card ul{padding-left:18px;margin:8px 0 0}
.tag-row{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
.tag{padding:5px 12px;border-radius:999px;border:1px solid var(--border);font-size:.82rem;color:var(--gold-light);background:rgba(212,175,55,.08)}
blockquote{margin:14px 0;padding:14px 18px;border-left:3px solid var(--gold);background:rgba(212,175,55,.06);border-radius:0 12px 12px 0;color:var(--gold-light);font-style:italic}
.dl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-top:14px}
.dl-item{display:flex;flex-direction:column;justify-content:space-between;gap:10px;padding:14px;border:1px solid var(--border);border-radius:14px;background:rgba(255,255,255,.02)}
.dl-item img{width:100%;height:120px;object-fit:contain;border-radius:8px;background:#000}
footer{margin-top:48px;padding-top:22px;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;color:var(--muted);font-size:.86rem}
footer a{color:var(--gold-light);text-decoration:none}
</style>
</head>
<body>
<div class="wrap">
  <header class="topbar">
    <a class="brand" href="${homeHref}"><img src="${prefix}Bilder-Fotos/Aura-Appworks.webp" alt="Aura Appworks"/><span>Aura Appworks</span></a>
    <nav class="top-actions">
      <a class="pill-btn" href="${otherHref}">${otherLabel}</a>
      <a class="pill-btn pill-gold" href="${homeHref}">? ${lang === 'de' ? 'Zur Startseite' : 'Back to Home'}</a>
    </nav>
  </header>
  <section class="hero">
    <span class="badge">${badge}</span>
    <h1>${h1}</h1>
    <p class="lead">${lead}</p>
  </section>
  ${body}
  <footer>
    <span>&copy; 2027 Aura Appworks &middot; Sebastian Piontek</span>
    <div style="display:flex;gap:14px;flex-wrap:wrap">
      <a href="${prefix}technik-sicherheit.html">${lang === 'de' ? 'Technik & Sicherheit' : 'Tech & Security'}</a>
      <a href="${prefix}manifest.html">${lang === 'de' ? 'Manifest' : 'Manifesto'}</a>
      <a href="${prefix}presse.html">${lang === 'de' ? 'Presse & Media Kit' : 'Press & Media Kit'}</a>
      <a href="${privacyHref}">${privacyLabel}</a>
      <a href="${termsHref}">${termsLabel}</a>
      <a href="${imprintHref}">${imprintLabel}</a>
    </div>
  </footer>
</div>
</body>
</html>`;
}