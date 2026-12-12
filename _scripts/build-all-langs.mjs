import fs from 'fs';

const langs = JSON.parse(fs.readFileSync('langs.json', 'utf8'));
const enApps = JSON.parse(fs.readFileSync('apps-en.json', 'utf8'));
const enGuides = JSON.parse(fs.readFileSync('guides-en.json', 'utf8'));
const allCodes = ['de', 'en', ...Object.keys(langs)];

function hreflangs(relPath) {
  const tags = allCodes.map((c) => {
    const url = c === 'de'
      ? `https://aura-appworks.de{relPath}`
      : `https://aura-appworks.de{c}/${relPath}`;
    return `<link rel="alternate" hreflang="${c}" href="${url}"/>`;
  }).join('\n  ');
  return `${tags}\n  <link rel="alternate" hreflang="x-default" href="https://aura-appworks.de{relPath}"/>`;
}

const baseCss = `
  :root{--bg:#050505;--surface:#111;--border:rgba(212,175,55,.25);--gold:#d4af37;--gold-light:#f3e5ab;--text:#f4f4f5;--muted:#a1a1aa}
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.65}
  a{color:var(--gold);text-decoration:none} a:hover{text-decoration:underline}
  header{position:sticky;top:0;z-index:20;background:rgba(5,5,5,.92);border-bottom:1px solid var(--border);padding:14px 20px}
  .nav-wrap{max-width:1060px;margin:0 auto;display:flex;justify-content:space-between;align-items:center}
  .brand{font-weight:700;letter-spacing:.08em;color:var(--gold)}
  main{max-width:1060px;margin:0 auto;padding:36px 20px 68px}
  .hero{background:linear-gradient(145deg,#131313,#080808);border:1px solid var(--border);border-radius:22px;padding:32px;margin-bottom:40px}
  .badge{display:inline-block;font-size:.78rem;color:var(--gold);border:1px solid var(--border);padding:4px 12px;border-radius:999px;margin-bottom:12px}
  h1{font-size:clamp(1.8rem,4vw,2.5rem);color:#fff;margin-bottom:12px}
  p{color:#d4d4d8;margin-bottom:16px}
  .btn{display:inline-block;padding:12px 18px;border-radius:12px;font-weight:600;background:var(--gold);color:#111;margin-right:10px}
  .btn-o{display:inline-block;padding:12px 18px;border-radius:12px;border:1px solid var(--border);color:var(--gold-light)}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:18px;margin-top:20px}
  .card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:20px;display:flex;flex-direction:column;justify-content:space-between}
  .card img{width:64px;height:64px;border-radius:16px;object-fit:cover;margin-bottom:10px}
  .cat{font-size:.75rem;color:var(--gold);margin-bottom:4px}
  .card h3,.card h2{color:#fff;font-size:1.05rem;margin-bottom:6px}
  .card p{color:var(--muted);font-size:.88rem;margin-bottom:12px}
  footer{border-top:1px solid var(--border);padding:26px 20px;text-align:center;color:var(--muted);font-size:.88rem}
`;

for (const [code, t] of Object.entries(langs)) {
  fs.mkdirSync(`${code}/apps`, { recursive: true });
  fs.mkdirSync(`${code}/ratgeber`, { recursive: true });

  const cards = enApps.map((a) => {
    const [cat, title, desc] = t.apps[a.slug];
    return `<article class="card"><div><img src="../Bilder-Fotos/${a.icon}" alt="${title}"/><div class="cat">${cat}</div><h3>${title}</h3><p>${desc}</p></div><a href="apps/${a.slug}.html" style="font-weight:600">${t.viewApp}</a></article>`;
  }).join('\n');

  const indexHtml = `<!DOCTYPE html>
<html lang="${code}">
<head>
  <meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>Aura Appworks (${t.name}) – Android Apps</title>
  <meta name="description" content="${t.heroLead}"/>
  <link rel="canonical" href="https://aura-appworks.de{code}/"/>
  ${hreflangs('')}
  <style>${baseCss}</style>
</head>
<body>
  <header><div class="nav-wrap"><a href="index.html" class="brand">AURA APPWORKS</a><div><a href="ratgeber/index.html" style="margin-right:14px">${t.guidesHeading}</a><a href="../index.html">🌐 DE</a></div></div></header>
  <main>
    <section class="hero" style="text-align:center"><span class="badge">${t.heroBadge}</span><h1>${t.heroTitle}</h1><p style="max-width:720px;margin:0 auto 22px">${t.heroLead}</p><a href="#apps" class="btn">${t.btnExplore}</a></section>
    <h2 id="apps" style="color:var(--gold-light)">${t.appsHeading}</h2>
    <div class="grid">${cards}</div>
  </main>
  <footer>© 2027 Aura Appworks · Sebastian Piontek · <a href="../impressum.html">${t.legal}</a> · <a href="../datenschutz.html">${t.privacy}</a></footer>
</body>
</html>`;
  fs.writeFileSync(`${code}/index.html`, indexHtml, 'utf8');
  for (const a of enApps) {
    const [cat, title, desc] = t.apps[a.slug];
    const appHtml = `<!DOCTYPE html>
<html lang="${code}">
<head>
  <meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>${title} | Aura Appworks</title>
  <meta name="description" content="${desc}"/>
  <link rel="canonical" href="https://aura-appworks.de{code}/apps/${a.slug}.html"/>
  ${hreflangs(`apps/${a.slug}.html`)}
  <style>${baseCss}</style>
</head>
<body>
  <header><div class="nav-wrap"><a href="../index.html#apps">${t.backOverview}</a><a href="../index.html" class="brand">AURA APPWORKS</a></div></header>
  <main>
    <section class="hero">
      <div style="display:flex;gap:20px;align-items:center;flex-wrap:wrap;margin-bottom:16px">
        <img src="../../Bilder-Fotos/${a.icon}" alt="${title}" style="width:84px;height:84px;border-radius:20px;border:1px solid var(--gold)"/>
        <div><div style="color:var(--gold);font-size:.82rem">${cat}</div><h1>${title}</h1></div>
      </div>
      <p>${desc}</p>
      <a href="https://google.com" target="_blank" rel="noopener" class="btn">${t.getPlay}</a>
      <a href="../../apps/${a.slug}.html" class="btn-o">🌐 DE</a>
    </section>
  </main>
  <footer>© 2027 Aura Appworks · Sebastian Piontek · <a href="../../impressum.html">${t.legal}</a> · <a href="../../datenschutz.html">${t.privacy}</a></footer>
</body>
</html>`;
    fs.writeFileSync(`${code}/apps/${a.slug}.html`, appHtml, 'utf8');
  }

  const gCards = enGuides.map((g) => {
    const [, appTitle, appDesc] = t.apps[g.appSlug];
    return `<article class="card"><div><div class="cat">${appTitle}</div><h2>${g.title}</h2><p>${appDesc}</p></div><a href="${g.slug}.html" style="font-weight:600">${t.readGuide}</a></article>`;
  }).join('\n');

  const gIndexHtml = `<!DOCTYPE html>
<html lang="${code}">
<head>
  <meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>${t.guidesHeading} | Aura Appworks</title>
  <link rel="canonical" href="https://aura-appworks.de{code}/ratgeber/index.html"/>
  ${hreflangs('ratgeber/index.html')}
  <style>${baseCss}</style>
</head>
<body>
  <header><div class="nav-wrap"><a href="../index.html" class="brand">AURA APPWORKS</a><a href="../index.html">${t.backOverview}</a></div></header>
  <main><h1>${t.guidesHeading}</h1><p style="color:var(--muted)">${t.guidesSub}</p><div class="grid">${gCards}</div></main>
  <footer>© 2027 Aura Appworks · Sebastian Piontek</footer>
</body>
</html>`;
  fs.writeFileSync(`${code}/ratgeber/index.html`, gIndexHtml, 'utf8');
  for (const g of enGuides) {
    const [, appTitle, appDesc] = t.apps[g.appSlug];
    const gHtml = `<!DOCTYPE html>
<html lang="${code}">
<head>
  <meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>${g.title} | Aura Appworks</title>
  <link rel="canonical" href="https://aura-appworks.de{code}/ratgeber/${g.slug}.html"/>
  ${hreflangs(`ratgeber/${g.slug}.html`)}
  <style>${baseCss}</style>
</head>
<body>
  <header><div class="nav-wrap"><a href="../index.html" style="font-weight:700">AURA APPWORKS</a><a href="index.html">${t.btnAllGuides}</a></div></header>
  <main>
    <h1>${g.title}</h1><p>${g.p1}</p><p>${g.p2}</p>
    <div style="background:var(--surface);border:1px solid var(--gold);border-radius:18px;padding:22px;margin-top:28px;display:flex;gap:18px;align-items:center;flex-wrap:wrap">
      <img src="../../Bilder-Fotos/${g.icon}" alt="${appTitle}" style="width:72px;height:72px;border-radius:16px"/>
      <div style="flex:1;min-width:220px"><h3 style="color:var(--gold-light)">${appTitle}</h3><p style="margin:6px 0">${appDesc}</p><a href="../apps/${g.appSlug}.html" class="btn">${t.viewApp}</a></div>
    </div>
  </main>
  <footer>© 2027 Aura Appworks · Sebastian Piontek</footer>
</body>
</html>`;
    fs.writeFileSync(`${code}/ratgeber/${g.slug}.html`, gHtml, 'utf8');
  }
}

const urls = [
  'https://aura-appworks.de',
  'https://aura-appworks.deimpressum.html',
  'https://aura-appworks.dedatenschutz.html'
];
for (const c of allCodes) {
  const prefix = c === 'de' ? 'https://aura-appworks.de' : `https://aura-appworks.de{c}`;
  if (c !== 'de') urls.push(`${prefix}/`);
  urls.push(`${prefix}/ratgeber/index.html`);
  for (const a of enApps) urls.push(`${prefix}/apps/${a.slug}.html`);
  for (const g of enGuides) urls.push(`${prefix}/ratgeber/${g.slug}.html`);
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://sitemaps.org">\n${urls.map(u => `  <url><loc>${u}</loc><lastmod>2026-11-30</lastmod></url>`).join('\n')}\n</urlset>`;
fs.writeFileSync('sitemap.xml', sitemap, 'utf8');
console.log('FERTIG! Alle 12 Sprachen und ' + urls.length + ' URLs in sitemap.xml erzeugt!');
