import fs from 'node:fs';

let en = fs.readFileSync('en/presse.html', 'utf8');
en = en.replace(/20\+ Android apps/gi, 'Growing Android suite');
en = en.replace(/NoCloud PDF \(64 tools\)/gi, 'NoCloud PDF');
en = en.replace(/NoCloud Studio \(38 tools\)/gi, 'NoCloud Studio');
en = en.replace(/over 20 streamlined Android applications/gi, 'a steadily growing portfolio of streamlined Android applications');
en = en.replace(/\(64 tools\)/gi, '').replace(/\(38 tools\)/gi, '');

const extraCss = `.copy-btn{padding:6px 13px;border-radius:999px;border:1px solid var(--border);background:rgba(212,175,55,.1);color:var(--gold-light);font-size:.82rem;font-weight:600;cursor:pointer}.copy-btn:hover{background:rgba(212,175,55,.22)}.head-row{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px}.swatch-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-top:12px}.swatch{border:1px solid var(--border);border-radius:14px;padding:12px;background:rgba(255,255,255,.02);cursor:pointer;text-align:left;color:var(--text)}.swatch:hover{border-color:#f5d576}.swatch-box{height:40px;border-radius:8px;border:1px solid rgba(255,255,255,.15);margin-bottom:8px}`;
en = en.replace('</style>', extraCss + '</style>');

const enBlocks = `
<div class="grid">
  <article class="card">
    <h2>🛡️ For Privacy Forums &amp; Security Reviewers</h2>
    <ul>
      <li><strong>0 Bytes File Upload:</strong> Documents, images, and text are processed locally in RAM. Open your browser DevTools (<code>F12 → Network</code>) at any time to verify zero user files leave your device.</li>
      <li><strong>Honest Separation:</strong> Core file processing works offline; an internet connection is only required for Pro purchases (Google Play / license check) and ads in the free base tier.</li>
      <li><strong>Architecture &amp; Values:</strong> Full technical details on <a href="technik-sicherheit.html" style="color:var(--gold-light);font-weight:700">Tech &amp; Security</a> and our <a href="manifest.html" style="color:var(--gold-light);font-weight:700">Manifesto</a>.</li>
    </ul>
  </article>
  <article class="card">
    <h2>🎬 Story Angles for Journalists &amp; Creators</h2>
    <ul>
      <li><strong>Privacy Angle:</strong> “No More Cloud Lock-In: How an indie German developer builds PDF &amp; image tools that never upload your files.”</li>
      <li><strong>Anti-Subscription Angle:</strong> “Ditching monthly fees for everyday PDF and office utilities with fair one-time passes.”</li>
      <li><strong>Tech Angle:</strong> “WebAssembly instead of data centers: Why modern browsers handle heavy media tasks right on your device.”</li>
    </ul>
  </article>
</div>
<div class="card" style="margin-bottom:20px">
  <div class="head-row"><h2>🎨 Brand Colors (Click to Copy)</h2><span style="color:var(--muted);font-size:.85rem">For articles, thumbnails &amp; graphics</span></div>
  <div class="swatch-grid">
    <button type="button" class="swatch" data-hex="#050505"><div class="swatch-box" style="background:#050505"></div><strong style="display:block;color:var(--gold-light)">AMOLED Black</strong><span style="font-family:monospace;font-size:.84rem;color:var(--muted)">#050505</span></button>
    <button type="button" class="swatch" data-hex="#D4AF37"><div class="swatch-box" style="background:#D4AF37"></div><strong style="display:block;color:var(--gold-light)">Metallic Gold</strong><span style="font-family:monospace;font-size:.84rem;color:var(--muted)">#D4AF37</span></button>
    <button type="button" class="swatch" data-hex="#F7E7B4"><div class="swatch-box" style="background:#F7E7B4"></div><strong style="display:block;color:var(--gold-light)">Champagne</strong><span style="font-family:monospace;font-size:.84rem;color:var(--muted)">#F7E7B4</span></button>
    <button type="button" class="swatch" data-hex="#0E0D0A"><div class="swatch-box" style="background:#0E0D0A"></div><strong style="display:block;color:var(--gold-light)">Card Charcoal</strong><span style="font-family:monospace;font-size:.84rem;color:var(--muted)">#0E0D0A</span></button>
  </div>
</div>`;

en = en.replace(/<div class="card"><h2>Download Logos/i, enBlocks + '<div class="card"><h2>Download Logos');
en = en.replace('</body>', `<script>document.querySelectorAll('.swatch[data-hex]').forEach(s=>{s.onclick=()=>{const h=s.dataset.hex;navigator.clipboard.writeText(h);const l=s.querySelector('span');l.textContent=h+' ✓';setTimeout(()=>l.textContent=h,1600)}});</script></body>`);
fs.writeFileSync('en/presse.html', en, 'utf8');
console.log('✓ en/presse.html aktualisiert');
