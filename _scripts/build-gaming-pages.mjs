import fs from 'fs';
import path from 'path';

const games = JSON.parse(fs.readFileSync('gaming-data.json', 'utf8'));
const langs = JSON.parse(fs.readFileSync('langs.json', 'utf8'));
const allCodes = ['de', 'en', ...Object.keys(langs)];

function hreflangs(relPath) {
  return allCodes.map((c) => {
    const url = c === 'de'
      ? `https://aura-appworks.de{relPath}`
      : `https://aura-appworks.de{c}/${relPath}`;
    return `<link rel="alternate" hreflang="${c}" href="${url}"/>`;
  }).join('') + `<link rel="alternate" hreflang="x-default" href="https://aura-appworks.de{relPath}"/>`;
}

const css = `:root{--bg:#050505;--surface:#111;--border:rgba(212,175,55,.25);--gold:#d4af37;--gold-light:#f3e5ab;--text:#f4f4f5;--muted:#a1a1aa}*{box-sizing:border-box;margin:0;padding:0}body{background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.65}a{color:var(--gold);text-decoration:none}header{position:sticky;top:0;z-index:20;background:rgba(5,5,5,.92);border-bottom:1px solid var(--border);padding:14px 20px}.nav-wrap{max-width:1040px;margin:0 auto;display:flex;justify-content:space-between;align-items:center}.brand{font-weight:700;letter-spacing:.08em;color:var(--gold)}main{max-width:1040px;margin:0 auto;padding:34px 20px 68px}.hero{background:linear-gradient(145deg,#141414,#080808);border:1px solid var(--border);border-radius:22px;padding:30px;margin-bottom:34px}.hero-top{display:flex;gap:20px;align-items:center;flex-wrap:wrap;margin-bottom:16px}.hero-icon{width:88px;height:88px;border-radius:22px;border:1px solid var(--gold);object-fit:cover}.badge{font-size:.78rem;color:var(--gold);border:1px solid var(--border);padding:4px 10px;border-radius:999px;display:inline-block;margin-bottom:8px}h1{color:#fff;font-size:clamp(1.75rem,4vw,2.4rem)}.lead{color:#d4d4d8;margin-bottom:20px;max-width:820px}.btn-row{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:18px}.btn-soon{display:inline-block;padding:12px 20px;border-radius:12px;font-weight:600;background:rgba(212,175,55,.14);border:1px solid var(--gold);color:var(--gold-light)}.btn-o{display:inline-block;padding:12px 18px;border-radius:12px;border:1px solid var(--border);color:#fff}.checks{display:flex;gap:12px;flex-wrap:wrap;font-size:.86rem;color:var(--gold-light)}h2{color:var(--gold-light);margin:36px 0 16px;font-size:1.5rem}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:18px}.card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:20px}.card h3{color:#fff;margin:8px 0;font-size:1.08rem}.card p{color:var(--muted);font-size:.92rem}.specs{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:20px}.spec-row{padding:12px 0;border-bottom:1px solid rgba(255,255,255,.07);display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}.spec-row:last-child{border-bottom:none}.faq{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:18px;margin-bottom:12px}.faq h3{color:var(--gold-light);font-size:1.02rem;margin-bottom:6px}.faq p{color:var(--muted);font-size:.92rem}.guide-box{background:linear-gradient(145deg,#151515,#0b0b0b);border:1px solid var(--gold);border-radius:18px;padding:22px;margin-top:32px}footer{border-top:1px solid var(--border);padding:26px 20px;text-align:center;color:var(--muted);font-size:.88rem}`;

for (const g of games) {
  const feats = g.features.map(([i, t, d]) => `<div class="card"><div style="font-size:1.5rem">${i}</div><h3>${t}</h3><p>${d}</p></div>`).join('');
  const sp = g.specs.map(([k, v]) => `<div class="spec-row"><strong style="color:#fff">${k}</strong><span style="color:var(--muted)">${v}</span></div>`).join('');
  const fq = g.faqs.map(([q, a]) => `<div class="faq"><h3>${q}</h3><p>${a}</p></div>`).join('');

  const appHtml = `<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>${g.name} – Gaming &amp; Retro | Aura Appworks</title><meta name="description" content="${g.lead}"/><link rel="canonical" href="https://aura-appworks.de{g.slug}.html"/>${hreflangs(`apps/${g.slug}.html`)}<style>${css}</style></head><body><header><div class="nav-wrap"><a href="../index.html#apps">← Zurück zur Übersicht</a><a href="../index.html" class="brand">AURA APPWORKS</a></div></header><main><section class="hero"><div class="hero-top"><img src="../Bilder-Fotos/${g.icon}" onerror="this.onerror=null;this.src='../Bilder-Fotos/Aura-Appworks.webp'" alt="${g.name}" class="hero-icon"/><div><span class="badge">${g.badge}</span><h1>${g.name}</h1></div></div><p class="lead">${g.lead}</p><div class="btn-row"><span class="btn-soon">⏳ Demnächst im Google Play Store</span><a href="../index.html#apps" class="btn-o">🌐 Auf Hauptseite ansehen</a></div><div class="checks">${g.checks.map(c => `<span>${c}</span>`).join('')}</div></section><h2>Funktionen &amp; Highlights</h2><div class="grid">${feats}</div><h2>Technische Exzellenz</h2><div class="specs">${sp}</div><h2>Häufig gestellte Fragen</h2>${fq}<div class="guide-box"><strong style="color:var(--gold)">📖 Passender Praxis-Ratgeber</strong><h3 style="color:#fff;margin:8px 0">${g.guideTitle}</h3><p style="color:var(--muted);margin-bottom:12px">${g.guideDesc}</p><a href="../ratgeber/${g.guideSlug}.html" style="font-weight:600">Ratgeber lesen →</a></div></main><footer>© 2026 Aura Appworks · Inhaber: Sebastian Piontek · <a href="../impressum.html">Impressum</a> · <a href="../datenschutz.html">Datenschutz</a></footer></body></html>`;
  fs.writeFileSync(path.join('apps', `${g.slug}.html`), appHtml, 'utf8');

  const guideHtml = `<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>${g.guideTitle} | Aura Appworks Ratgeber</title><link rel="canonical" href="https://aura-appworks.de{g.guideSlug}.html"/>${hreflangs(`ratgeber/${g.guideSlug}.html`)}<style>${css}</style></head><body><header><div class="nav-wrap"><a href="../index.html" class="brand">AURA APPWORKS</a><a href="index.html">Alle Ratgeber</a></div></header><main><span class="badge">Gaming &amp; Retro · Praxis-Ratgeber</span><h1>${g.guideTitle}</h1><p class="lead">${g.guideDesc}</p><p style="color:#d4d4d8;margin-bottom:20px">${g.lead}</p><div class="guide-box"><h3 style="color:var(--gold-light);margin-bottom:8px">${g.name}</h3><p style="color:var(--muted);margin-bottom:14px">${g.features[0][2]}</p><a href="../apps/${g.slug}.html" class="btn-soon">App-Details ansehen →</a></div></main><footer>© 2026 Aura Appworks · Inhaber: Sebastian Piontek</footer></body></html>`;
  fs.writeFileSync(path.join('ratgeber', `${g.guideSlug}.html`), guideHtml, 'utf8');
}
for (const code of allCodes.filter((c) => c !== 'de')) {
  fs.mkdirSync(`${code}/apps`, { recursive: true });
  fs.mkdirSync(`${code}/ratgeber`, { recursive: true });
  for (const g of games) {
    const subApp = `<!DOCTYPE html><html lang="${code}"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>${g.name} | Aura Appworks</title><link rel="canonical" href="https://aura-appworks.de{code}/apps/${g.slug}.html"/>${hreflangs(`apps/${g.slug}.html`)}<style>${css}</style></head><body><header><div class="nav-wrap"><a href="../index.html#apps">← Apps</a><a href="../index.html" class="brand">AURA APPWORKS</a></div></header><main><section class="hero"><div class="hero-top"><img src="../../Bilder-Fotos/${g.icon}" onerror="this.onerror=null;this.src='../../Bilder-Fotos/Aura-Appworks.webp'" alt="${g.name}" class="hero-icon"/><div><span class="badge">${g.badge}</span><h1>${g.name}</h1></div></div><p class="lead">${g.lead}</p><div class="btn-row"><span class="btn-soon">⏳ Coming Soon on Google Play</span><a href="../../apps/${g.slug}.html" class="btn-o">🌐 DE Details</a></div></section></main></body></html>`;
    fs.writeFileSync(`${code}/apps/${g.slug}.html`, subApp, 'utf8');

    const subGuide = `<!DOCTYPE html><html lang="${code}"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>${g.guideTitle} | Aura Appworks</title><link rel="canonical" href="https://aura-appworks.de{code}/ratgeber/${g.guideSlug}.html"/>${hreflangs(`ratgeber/${g.guideSlug}.html`)}<style>${css}</style></head><body><header><div class="nav-wrap"><a href="../index.html" class="brand">AURA APPWORKS</a><a href="index.html">Guides</a></div></header><main><h1>${g.guideTitle}</h1><p class="lead">${g.guideDesc}</p><a href="../apps/${g.slug}.html" class="btn-soon">${g.name} →</a></main></body></html>`;
    fs.writeFileSync(`${code}/ratgeber/${g.guideSlug}.html`, subGuide, 'utf8');
  }
}

let indexHtml = fs.readFileSync('index.html', 'utf8');
for (const g of games) {
  if (!indexHtml.includes(`href="apps/${g.slug}.html"`)) {
    const rx = new RegExp(`(<div class="card-actions-row">[\\s\\S]*?${g.slug}[\\s\\S]*?<\\/div>)`);
    indexHtml = indexHtml.replace(rx, `$1\n<a class="btn-detail-link" href="apps/${g.slug}.html"><span data-i18n="details_btn">App-Details</span> →</a>`);
  }
}
fs.writeFileSync('index.html', indexHtml, 'utf8');

let sitemap = fs.readFileSync('sitemap.xml', 'utf8').replace('</urlset>', '');
const extraUrls = [];
for (const c of allCodes) {
  const prefix = c === 'de' ? 'https://aura-appworks.de' : `https://aura-appworks.de{c}`;
  for (const g of games) {
    extraUrls.push(`  <url><loc>${prefix}/apps/${g.slug}.html</loc><lastmod>2026-12-03</lastmod></url>`);
    extraUrls.push(`  <url><loc>${prefix}/ratgeber/${g.guideSlug}.html</loc><lastmod>2026-12-03</lastmod></url>`);
  }
}
fs.writeFileSync('sitemap.xml', `${sitemap}${extraUrls.join('\n')}\n</urlset>`, 'utf8');
console.log('FERTIG! 120 Gaming-Detailseiten & Ratgeber + Startseiten-Buttons + Sitemap erstellt!');
