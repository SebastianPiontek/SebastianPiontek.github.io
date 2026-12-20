import fs from 'node:fs';
let h = fs.readFileSync('en/presse.html', 'utf8');

// 1. Markenfarben-Block entfernen & Steckbrief verlängern
h = h.replace(/<div class="card" style="margin-bottom:20px">\s*<div class="head-row"><h2>🎨 Brand Colors[\s\S]*?<\/div>\s*<\/div>/, '');
h = h.replace(/<h2>1-Minute Profile \(Copy &amp; Paste\)<\/h2><p>[\s\S]*?<\/p>/, `<div class="head-row"><h2>Detailed Company Profile (Copy &amp; Paste)</h2><button type="button" class="copy-btn" onclick="navigator.clipboard.writeText(document.getElementById('en-pitch').innerText.trim());this.textContent='✓ Copied!';setTimeout(()=>this.textContent='📋 Copy Text',1500)">📋 Copy Text</button></div><div id="en-pitch"><p><strong>Aura Appworks</strong> is an independent German software and app studio founded by Sebastian Piontek, focused on data minimization, local processing, and fair one-time passes without subscriptions. Its growing ecosystem combines streamlined Android apps in AMOLED gold design with the browser-based platforms <strong>NoCloud PDF</strong> and <strong>NoCloud Studio</strong>.</p><p>Whether redacting, signing, and running local OCR on sensitive documents (NoCloud PDF) or editing images, EXIF metadata, audio, video, and archives in the browser (NoCloud Studio): all files stay strictly on the user’s device – zero cloud uploads, no account required, available in 12 languages.</p></div>`);

// 2. Kopier-Buttons zu den 4 Karten hinzufügen
for (const title of ['Product Overview', 'Review Copies &amp; Pro Passes for Editors', '🛡️ For Privacy Forums &amp; Security Reviewers', '🎬 Story Angles for Journalists &amp; Creators']) {
  h = h.replace(`<h2>${title}</h2>`, `<div class="head-row"><h2>${title}</h2><button type="button" class="copy-btn" onclick="navigator.clipboard.writeText(this.closest('article').innerText.replace('📋 Copy','').trim());this.textContent='✓ Copied!';setTimeout(()=>this.textContent='📋 Copy',1500)">📋 Copy</button></div>`);
}

// 3. Vorlagen-Box für YouTube, Foren & Social Media einfügen
const tpl = `<div class="card" style="margin-bottom:20px"><h2>📢 Ready-to-Use Templates for YouTube, Forums &amp; Social Media</h2>
<div style="margin-top:12px;padding:14px;border:1px solid var(--border);border-radius:14px"><div class="head-row"><strong style="color:var(--gold-light)">▶️ YouTube Video Description</strong><button type="button" class="copy-btn" onclick="navigator.clipboard.writeText(document.getElementById('en-yt').innerText.trim());this.textContent='✓ Copied!';setTimeout(()=>this.textContent='📋 Copy',1500)">📋 Copy</button></div><p id="en-yt" style="font-size:.9rem;margin:6px 0 0">🔧 Featured Tools (100% local, zero file uploads):<br>• Aura Appworks: https://github.io<br>• NoCloud PDF (Redact, Sign, OCR &amp; Compress PDFs)<br>• NoCloud Studio (Browser Image, EXIF, Audio &amp; Video Tools)</p></div>
<div style="margin-top:12px;padding:14px;border:1px solid var(--border);border-radius:14px"><div class="head-row"><strong style="color:var(--gold-light)">💬 Privacy Forum Recommendation</strong><button type="button" class="copy-btn" onclick="navigator.clipboard.writeText(document.getElementById('en-fm').innerText.trim());this.textContent='✓ Copied!';setTimeout(()=>this.textContent='📋 Copy',1500)">📋 Copy</button></div><p id="en-fm" style="font-size:.9rem;margin:6px 0 0">Privacy-first alternative to cloud converters: With “NoCloud PDF” and “NoCloud Studio” (Aura Appworks, Made in Germany), PDF redaction, OCR, EXIF stripping, and image/audio/video editing run client-side in your browser — no server upload and no sign-up.</p></div></div>`;

h = h.replace(/<div class="card"><h2>Download Logos/i, tpl + '<div class="card"><h2>Download Logos');
fs.writeFileSync('en/presse.html', h, 'utf8');
console.log('✓ en/presse.html aktualisiert');
