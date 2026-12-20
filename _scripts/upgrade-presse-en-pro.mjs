import fs from 'node:fs';
let h = fs.readFileSync('en/presse.html', 'utf8');

h = h.replace('</style>', `.cmp-table{width:100%;border-collapse:collapse;margin-top:14px;font-size:.92rem}.cmp-table th,.cmp-table td{padding:11px 14px;border-bottom:1px solid rgba(212,175,55,.22);text-align:left}.cmp-table th{color:var(--gold-light);background:rgba(212,175,55,.08)}.cmp-table td:last-child{color:var(--gold-light);font-weight:600}</style>`);

const enProBlock = `
<div class="grid">
  <article class="card">
    <div class="head-row"><h2>⚖️ Legal &amp; Compliance Tools (NoCloud PDF)</h2><button type="button" class="copy-btn" onclick="navigator.clipboard.writeText(this.closest('article').innerText.replace('📋 Copy','').trim());this.textContent='✓ Copied!';setTimeout(()=>this.textContent='📋 Copy',1500)">📋 Copy</button></div>
    <ul>
      <li><strong>Bates Numbering:</strong> Continuous sequential legal stamping for court files, law firms, and audits.</li>
      <li><strong>True Physical Redaction:</strong> Permanently removes sensitive text from the PDF data stream rather than merely covering it.</li>
      <li><strong>Metadata &amp; Author Cleaner:</strong> Strips hidden Word/Acrobat revision traces before sharing confidential contracts.</li>
      <li><strong>Binding &amp; Hole-Punch Margins:</strong> Precision layout margins for printed contracts, theses, and official filings.</li>
    </ul>
  </article>
  <article class="card">
    <div class="head-row"><h2>🕵️ Privacy &amp; Verification Tools (NoCloud Studio)</h2><button type="button" class="copy-btn" onclick="navigator.clipboard.writeText(this.closest('article').innerText.replace('📋 Copy','').trim());this.textContent='✓ Copied!';setTimeout(()=>this.textContent='📋 Copy',1500)">📋 Copy</button></div>
    <ul>
      <li><strong>EXIF &amp; GPS Metadata Stripper:</strong> Removes camera model, timestamps, and GPS coordinates locally from photos.</li>
      <li><strong>Password Studio &amp; Entropy Check:</strong> Generates cryptographically strong passwords and calculates bit entropy in-browser.</li>
      <li><strong>File Hash &amp; Checksum Calculator (SHA-256 / MD5):</strong> Verifies file integrity locally without uploading.</li>
      <li><strong>Raster-to-SVG Vectorizer, Screen &amp; Voice Recorder:</strong> Instant browser utilities with zero software installation.</li>
    </ul>
  </article>
</div>
<div class="card" style="margin-bottom:20px">
  <div class="head-row"><h2>📊 Comparison: Traditional Cloud Converters vs. Aura NoCloud</h2><button type="button" class="copy-btn" onclick="navigator.clipboard.writeText(this.closest('.card').innerText.replace('📋 Copy','').trim());this.textContent='✓ Copied!';setTimeout(()=>this.textContent='📋 Copy',1500)">📋 Copy</button></div>
  <div style="overflow-x:auto"><table class="cmp-table">
    <thead><tr><th>Criteria</th><th>Traditional Cloud Converters</th><th>Aura NoCloud Suite</th></tr></thead>
    <tbody>
      <tr><td>File Upload</td><td>100% uploaded to third-party servers</td><td>0 bytes uploaded – runs locally in browser RAM</td></tr>
      <tr><td>Privacy &amp; GDPR</td><td>Compliance risk for sensitive client files</td><td>Zero third-party transfer (strictly on-device)</td></tr>
      <tr><td>File Size Limits</td><td>Strict paywalls (often 20–50 MB free)</td><td>No artificial paywall (limited only by device RAM)</td></tr>
      <tr><td>Processing Speed</td><td>Upload + queue wait time + download</td><td>Instant local execution with zero network latency</td></tr>
      <tr><td>Pricing</td><td>Expensive recurring subscriptions ($120–$240/yr)</td><td>Free base tools + fair one-time Pro pass</td></tr>
      <tr><td>Offline Capability</td><td>Unusable without internet</td><td>Works offline once cached in the browser</td></tr>
    </tbody>
  </table></div>
</div>
<div class="card" style="margin-bottom:20px">
  <h2>❓ Quick FAQ for Editors &amp; Reviewers</h2>
  <p><strong>How is Aura Appworks funded without selling user data or subscriptions?</strong><br>Through optional one-time Pro passes, non-intrusive ads in the free base tier, and voluntary tips — with zero investors or ad trackers.</p>
  <p><strong>May screenshots, logos, and quotes be used freely?</strong><br>Yes. All provided media assets may be used free of charge for editorial coverage, reviews, and videos.</p>
  <p style="margin-bottom:0"><strong>How can reviewers request Pro access?</strong><br>Editors and creators can email <a href="mailto:aura-appworks@web.de" style="color:var(--gold-light);font-weight:700">aura-appworks@web.de</a> to receive complimentary review keys promptly.</p>
</div>`;

h = h.replace('<div class="card" style="margin-bottom:20px"><h2>📢 Ready-to-Use Templates for YouTube, Forums &amp; Social Media</h2>', enProBlock + '<div class="card" style="margin-bottom:20px"><h2>📢 Ready-to-Use Templates for YouTube, Forums &amp; Social Media</h2>');
fs.writeFileSync('en/presse.html', h, 'utf8');
console.log('✓ en/presse.html auf volles Pro-Niveau erweitert');
