import fs from 'fs';

const langs = JSON.parse(fs.readFileSync('langs.json', 'utf8'));
const allCodes = ['de', 'en', ...Object.keys(langs)];

const enMeta = {
  name: 'English', guidesHeading: 'Practical Guides & Tips',
  btnAllGuides: 'View all 22 practical guides →', readGuide: 'Read guide →',
  viewApp: 'App details →', backOverview: '← Back to overview',
  legal: 'Legal Notice', privacy: 'Privacy Policy'
};

function hreflangs(relPath) {
  return allCodes.map((c) => {
    const url = c === 'de'
      ? `https://aura-appworks.de{relPath}`
      : `https://aura-appworks.de{c}/${relPath}`;
    return `<link rel="alternate" hreflang="${c}" href="${url}"/>`;
  }).join('') + `<link rel="alternate" hreflang="x-default" href="https://aura-appworks.de{relPath}"/>`;
}

const css = `:root{--bg:#050505;--surface:#111;--border:rgba(212,175,55,.25);--gold:#d4af37;--gold-light:#f3e5ab;--text:#f4f4f5;--muted:#a1a1aa}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.7}
a{color:var(--gold);text-decoration:none} a:hover{text-decoration:underline}
header{position:sticky;top:0;z-index:20;background:rgba(5,5,5,.92);border-bottom:1px solid var(--border);padding:14px 20px}
.nav-wrap{max-width:860px;margin:0 auto;display:flex;justify-content:space-between;align-items:center}
.brand{font-weight:700;letter-spacing:.08em;color:var(--gold)}
main{max-width:860px;margin:0 auto;padding:34px 20px 68px}
.badge{display:inline-block;font-size:.78rem;color:var(--gold);border:1px solid var(--border);padding:4px 12px;border-radius:999px;margin-bottom:10px}
h1{color:#fff;font-size:clamp(1.75rem,4vw,2.35rem);margin-bottom:14px}
h2{color:var(--gold-light);margin:30px 0 12px;font-size:1.38rem}
p{color:#d4d4d8;margin-bottom:16px}
.box{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:20px;margin:20px 0}
ul{padding-left:20px;color:#e4e4e7} li{margin-bottom:6px}
table{width:100%;border-collapse:collapse;margin:18px 0;background:var(--surface)}
th,td{padding:11px 13px;border-bottom:1px solid rgba(255,255,255,.08);text-align:left;font-size:.9rem}
th{color:var(--gold-light);background:rgba(212,175,55,.08)}
.app-card{background:linear-gradient(145deg,#151515,#0b0b0b);border:1px solid var(--gold);border-radius:18px;padding:22px;margin:26px 0;display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.app-card img{width:76px;height:76px;border-radius:18px;border:1px solid var(--gold);object-fit:cover}
.btn{display:inline-block;padding:10px 16px;border-radius:10px;font-weight:600;background:var(--gold);color:#111;margin-top:8px}
.btn-soon{display:inline-block;padding:11px 18px;border-radius:12px;background:rgba(212,175,55,.14);border:1px solid var(--gold);color:var(--gold-light)}
.faq{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:16px;margin-bottom:10px}
footer{border-top:1px solid var(--border);padding:24px;text-align:center;color:var(--muted);font-size:.86rem}`;
const enGames = [
  {
    slug: 'handheld-pocket-pro', icon: 'handheld-pocket-pro.webp', name: 'Aura Handheld & Pocket Pro',
    lead: 'Your portable retro handheld studio for Android. 10 license-safe system cores (8-bit, 16-bit & 32-bit Advance), portrait pocket shell & landscape mode, multi-save-states, live rewind, and 8x turbo – 100% offline with your own backups.',
    guideSlug: 'retro-handheld-spielstaende-sichern',
    guideTitle: 'Managing Retro Handheld Backups & Save States Safely on Android',
    guideDesc: 'How to organize your own ROM backups via Android SAF, protect .sav battery saves from loss, and use save states reliably.',
    bullets: ['Organize personal ROM backups cleanly via Android SAF', 'Combine in-game battery saves (.sav) with multi-save-states', 'Export timestamped ZIP backups before switching devices'],
    table: [['Save Type', 'Format', 'Best Practice'], ['In-Game Battery Save', '.sav / .srm', 'Created by the game itself – back up regularly via ZIP.'], ['Quick Save-State', '.state', 'Freezes the exact frame & audio – ideal before tough stages.'], ['Full ZIP Archive', '.zip', 'Bundles all saves with timestamps without overwriting.']],
    p1: 'Modern Android versions protect internal storage via Scoped Storage. Instead of scattering files across system folders, create a dedicated folder for your legal backups and grant access once via the Android SAF picker.',
    p2: 'Never rely solely on a single save state. Always combine regular in-game battery saves (.sav) with multi-slot save states and export a timestamped ZIP backup before major updates.',
    faqs: [['Are any games or BIOS files included?', 'No. Aura Handheld & Pocket Pro ships as an empty player without pre-installed ROMs or BIOS files. You load only your own legally owned backups.'], ['Is gameplay completely ad-free?', 'Yes. Active gameplay is 100% ad-free, and a one-time Lifetime Pass removes all menu banners permanently.']]
  },
  {
    slug: 'retro-emulator', icon: 'retro-emulator.webp', name: 'Aura Retro Emulator',
    lead: '24 classic home console, arcade, and home computer profiles in one sleek AMOLED app. Features a pop-up mini keyboard, 60 FPS WebAssembly multi-cores, Bluetooth controller support, CRT scanlines, and 100% ad-free gameplay.',
    guideSlug: 'retro-konsolen-controller-crt-guide',
    guideTitle: 'Retro Consoles on Android: Setting Up Controllers, CRT Shaders & Saves',
    guideDesc: 'Practical tips for zero-lag Bluetooth controllers, crisp CRT scanlines, and clean home-computer controls on smartphones.',
    bullets: ['Zero-lag Bluetooth & USB controller detection via Gamepad API', 'Authentic OLED CRT scanlines vs. xBRZ pixel smoothing', 'Pop-up mini keyboard for classic 8/16-bit home computers'],
    table: [['Input Method', 'Best For', 'Tip'], ['Touch Gamepad', 'RPGs & Platformers', 'Set opacity to 50–70% for an unobstructed view.'], ['Bluetooth / USB Pad', 'Action & Arcade', 'Detected automatically via native Gamepad API.'], ['Pop-Up Mini Keyboard', 'Home Computers', 'Provides RETURN, SPACE, F1–F8 & RUN/STOP on screen.']],
    p1: 'For fast-paced arcade and 16-bit action classics, connect a Bluetooth or USB-C gamepad before launching your session. The native Gamepad API maps D-pad, analog sticks, and shoulder buttons automatically.',
    p2: 'Classic CRT televisions blended hard pixel edges naturally. Enabling the subtle CRT scanline shader restores that warm retro look on modern OLED screens, while xBRZ smoothing refines hand-drawn sprites.',
    faqs: [['How do I control home computers without a physical keyboard?', 'Tap the keyboard icon during gameplay to open a compact gold-and-black mini keyboard with RETURN, SPACE, F1–F8, and number keys.'], ['Does it work completely offline?', 'Yes. All 24 cores, save states, and shader effects run 100% locally on your device without an internet connection.']]
  },
  {
    slug: 'cd-emulator-pro', icon: 'cd-emulator-pro.webp', name: 'Aura CD Emulator Pro',
    lead: 'Specialized for 90s CD console classics: 5 powerful 16-bit & 32-bit CD core profiles, lossless .chd block streaming without RAM crashes, built-in MD5 BIOS checker, multi-disc hot-swap (.m3u), and 2x/4x HD upscaling.',
    guideSlug: 'chd-cd-images-multi-disc-guide',
    guideTitle: 'Archiving CD Classics Efficiently: .chd Format, .m3u Playlists & BIOS Check',
    guideDesc: 'Save up to 50% storage space with .chd block streaming, swap multi-disc games seamlessly, and verify BIOS checksums locally.',
    bullets: ['Compress multi-track .cue/.bin images into single .chd files', 'Stream 700 MB discs block-by-block without RAM overload', 'Swap multi-disc RPGs seamlessly using .m3u playlists'],
    table: [['Disc Format', 'Size', 'Android Recommendation'], ['.cue + .bin tracks', '~650–700 MB', 'Bulky with many audio tracks; higher storage usage.'], ['.chd Archive', '~300–420 MB (-50%)', 'Best choice: single lossless file with direct block streaming.'], ['.m3u Playlist', 'Few bytes', 'Links Disc 1, 2, and 3 for instant in-game disc swaps.']],
    p1: 'Classic CD backups often consist of a .cue sheet and dozens of .bin audio tracks. Converting your own backups to the open .chd (Compressed Hunks of Data) format cuts file size nearly in half and enables direct block streaming via Android SAF.',
    p2: 'For multi-disc RPGs and adventures, create a plain .m3u playlist listing each disc filename line by line. You can then hot-swap to Disc 2 anytime from the quick menu.',
    faqs: [['How does the MD5 BIOS checker work?', 'Select your own legally dumped system BIOS file. The app calculates its MD5 hash locally in RAM to confirm integrity and compatibility.'], ['Are any BIOS files or disc images included?', 'No. You must supply your own legally obtained disc backups and system BIOS files.']]
  },
  {
    slug: 'dos-adventure-box', icon: 'dos-adventure-box.webp', name: 'Aura DOS & Adventure Box Pro',
    lead: 'Play classic PC DOS games and 2D point-and-click adventures on Android: Dual WebAssembly engines (Classic DOS x86 & Adventure VM), laptop trackpad mouse, pop-up DOS keyboard, CPU cycles tuner, and 100% offline storage.',
    guideSlug: 'dos-klassiker-adventures-android-guide',
    guideTitle: 'Playing Classic PC DOS Games & Point-and-Click Adventures on Android',
    guideDesc: 'Configure laptop trackpad mouse controls, tune CPU cycles (3,000–60,000), and enjoy FM/MIDI audio completely offline.',
    bullets: ['Relative laptop-trackpad mouse for pixel-accurate clicks', 'CPU cycles slider (3,000 to 60,000) for proper game speed', 'Pop-up DOS keyboard & full Bluetooth mouse/keyboard support'],
    table: [['Control Mode', 'How It Works', 'Ideal Genre'], ['Laptop Trackpad Mouse', 'Relative swipe + left/right click buttons', 'Point-and-click adventures, strategy & simulations.'], ['Action Gamepad', 'Virtual D-pad + fire/jump buttons', 'Platformers, space shooters & DOS arcade classics.'], ['DOS Quick Keyboard', 'ESC, ENTER, F1–F12, digits & arrows', 'Text commands, menus & adventure prompts.']],
    p1: 'Tapping directly on tiny adventure items often hides them beneath your finger. Switching to Laptop Trackpad Mode lets you glide the cursor smoothly with your thumb and trigger left, right, or double clicks accurately.',
    p2: 'Early DOS titles tied gameplay speed to CPU clock rates. Use the built-in CPU cycles tuner (3,000 to 60,000 cycles) to slow down 1980s classics or speed up demanding 1990s titles.',
    faqs: [['Can I connect a physical Bluetooth mouse and keyboard?', 'Yes. Pair any Bluetooth or USB mouse and keyboard to control classic PC games just like on a desktop computer.'], ['Are commercial DOS games pre-installed?', 'No. Load your own legal game archives (.zip, .dosz) or freeware/shareware titles via the folder picker.']]
  },
  {
    slug: 'wissensquiz-pro', icon: 'wissensquiz-pro.webp', name: 'Aura Wissensquiz Pro',
    lead: 'The luxury offline quiz studio with 12 timeless knowledge categories, 6 varied game modes including a 21-tile Quiz Labyrinth, 12-step TV-style ladder, 2-player couch duel, local Elo rating, and 500+ vector picture questions.',
    guideSlug: 'allgemeinwissen-gedaechtnis-quiz-tipps',
    guideTitle: 'Training General Knowledge & Memory Through Play: How Facts Stick Long-Term',
    guideDesc: 'Why concise "Why is this true?" explanations, visual cues, and active recall strengthen long-term memory without timers or energy locks.',
    bullets: ['Immediate "Why is this true?" context after every question', '500+ crisp vector flag, constellation & logic picture questions', '100% offline with zero energy locks or waiting timers'],
    table: [['Learning Principle', 'Memory Benefit', 'In-App Feature'], ['Instant Explanation', 'Connects facts with context instead of guessing', '1–3 sentence explanation + TTS voice readout after each answer.'], ['Active Recall', 'Strengthens long-term neural pathways', '12-Step Ladder, Daily Duel & Combo Fever streaks.'], ['Targeted Practice', 'Closes specific knowledge gaps', '12-category Elo radar with 1-tap weak-spot training.']],
    p1: 'Simply guessing A, B, C, or D rarely builds lasting knowledge. Reading a concise 2-sentence explanation immediately after answering creates an aha moment that links new facts to existing memory.',
    p2: 'Mixing text questions with visual vector challenges—such as world flags, constellations, periodic table tiles, and logic matrices—engages multiple cognitive pathways and keeps sessions fresh.',
    faqs: [['Does Aura Wissensquiz Pro work completely offline?', 'Yes. All question banks, vector graphics, game modes, and Elo stats run 100% offline on your smartphone.'], ['Can I listen to my own music while playing?', 'Yes. Short WebAudio sound effects respect Android audio focus so Spotify or podcasts keep playing smoothly.']]
  }
];
for (const code of allCodes.filter((c) => c !== 'de')) {
  const t = code === 'en' ? enMeta : langs[code];
  fs.mkdirSync(`${code}/apps`, { recursive: true });
  fs.mkdirSync(`${code}/ratgeber`, { recursive: true });

  for (const g of enGames) {
    const appHtml = `<!DOCTYPE html><html lang="${code}"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>${g.name} | Aura Appworks</title><meta name="description" content="${g.lead}"/><link rel="canonical" href="https://aura-appworks.de{code}/apps/${g.slug}.html"/>${hreflangs(`apps/${g.slug}.html`)}<style>${css}</style></head><body><header><div class="nav-wrap"><a href="../index.html#apps">${t.backOverview}</a><a href="../index.html" class="brand">AURA APPWORKS</a></div></header><main><div class="app-card" style="margin-top:0"><img src="../../Bilder-Fotos/${g.icon}" onerror="this.onerror=null;this.src='../../Bilder-Fotos/Aura-Appworks.webp'" alt="${g.name}"/><div style="flex:1;min-width:230px"><span class="badge">Gaming &amp; Retro</span><h1>${g.name}</h1><p>${g.lead}</p><span class="btn-soon">⏳ Coming Soon on Google Play</span> <a href="../../apps/${g.slug}.html" class="btn" style="background:transparent;border:1px solid var(--border);color:#fff;margin-left:8px">🌐 DE Details</a></div></div><div class="box"><ul>${g.bullets.map((b) => `<li><strong>${b}</strong></li>`).join('')}</ul></div><h2>FAQ</h2>${g.faqs.map(([q, a]) => `<div class="faq"><strong style="color:var(--gold-light)">${q}</strong><p style="margin:6px 0 0">${a}</p></div>`).join('')}<div class="box"><a href="../ratgeber/${g.guideSlug}.html" style="font-weight:600">📖 ${g.guideTitle} →</a></div></main><footer>© 2026 Aura Appworks · Sebastian Piontek · <a href="../../impressum.html">${t.legal}</a> · <a href="../../datenschutz.html">${t.privacy}</a></footer></body></html>`;
    fs.writeFileSync(`${code}/apps/${g.slug}.html`, appHtml, 'utf8');

    const guideHtml = `<!DOCTYPE html><html lang="${code}"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>${g.guideTitle} | Aura Appworks</title><meta name="description" content="${g.guideDesc}"/><link rel="canonical" href="https://aura-appworks.de{code}/ratgeber/${g.guideSlug}.html"/>${hreflangs(`ratgeber/${g.guideSlug}.html`)}<style>${css}</style></head><body><header><div class="nav-wrap"><a href="../index.html" class="brand">AURA APPWORKS</a><a href="index.html">${t.btnAllGuides}</a></div></header><main><span class="badge">Gaming &amp; Retro</span><h1>${g.guideTitle}</h1><p>${g.guideDesc}</p><div class="box"><ul>${g.bullets.map((b) => `<li><strong>${b}</strong></li>`).join('')}</ul></div><table><thead><tr>${g.table[0].map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${g.table.slice(1).map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table><p>${g.p1}</p><p>${g.p2}</p><div class="app-card"><img src="../../Bilder-Fotos/${g.icon}" onerror="this.onerror=null;this.src='../../Bilder-Fotos/Aura-Appworks.webp'" alt="${g.name}"/><div style="flex:1;min-width:220px"><h3 style="color:var(--gold-light)">${g.name}</h3><p style="margin:6px 0">${g.lead}</p><a href="../apps/${g.slug}.html" class="btn">${t.viewApp}</a></div></div><h2>FAQ</h2>${g.faqs.map(([q, a]) => `<div class="faq"><strong style="color:var(--gold-light)">${q}</strong><p style="margin:6px 0 0">${a}</p></div>`).join('')}</main><footer>© 2026 Aura Appworks · Sebastian Piontek · <a href="../../impressum.html">${t.legal}</a> · <a href="../../datenschutz.html">${t.privacy}</a></footer></body></html>`;
    fs.writeFileSync(`${code}/ratgeber/${g.guideSlug}.html`, guideHtml, 'utf8');
  }

  const gIndexPath = `${code}/ratgeber/index.html`;
  if (fs.existsSync(gIndexPath)) {
    let gIndex = fs.readFileSync(gIndexPath, 'utf8').replace(/\b17\b/g, '22');
    const extraCards = enGames.map((g) => `<article class="card"><div><div class="cat">${g.name}</div><h2>${g.guideTitle}</h2><p>${g.guideDesc}</p></div><a href="${g.guideSlug}.html" style="font-weight:600">${t.readGuide}</a></article>`).join('\n');
    if (!gIndex.includes(enGames[0].guideSlug)) {
      gIndex = gIndex.replace('</div></main>', `${extraCards}</div></main>`);
      fs.writeFileSync(gIndexPath, gIndex, 'utf8');
    }
  }
}
console.log('FERTIG! Alle 11 internationalen Sprachen fuer die 5 Gaming-Apps & 5 Ratgeber aktualisiert!');
