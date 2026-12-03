import fs from 'fs';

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

const css = `:root{--bg:#050505;--surface:#111;--border:rgba(212,175,55,.25);--gold:#d4af37;--gold-light:#f3e5ab;--text:#f4f4f5;--muted:#a1a1aa}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.72}
a{color:var(--gold);text-decoration:none} a:hover{text-decoration:underline}
header{position:sticky;top:0;z-index:20;background:rgba(5,5,5,.92);border-bottom:1px solid var(--border);padding:14px 20px}
.nav-wrap{max-width:860px;margin:0 auto;display:flex;justify-content:space-between;align-items:center}
.brand{font-weight:700;letter-spacing:.08em;color:var(--gold)}
main{max-width:860px;margin:0 auto;padding:34px 20px 68px}
.crumb{font-size:.82rem;color:var(--muted);margin-bottom:12px}
.badge{display:inline-block;font-size:.78rem;color:var(--gold);border:1px solid var(--border);padding:4px 12px;border-radius:999px;margin-bottom:10px}
h1{color:#fff;font-size:clamp(1.75rem,4vw,2.35rem);line-height:1.25;margin-bottom:12px}
.meta{font-size:.86rem;color:var(--muted);margin-bottom:24px}
.box{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:22px;margin:22px 0}
.box h3{color:var(--gold-light);margin-bottom:10px;font-size:1.1rem}
ul,ol{padding-left:22px;color:#e4e4e7} li{margin-bottom:8px}
h2{color:var(--gold-light);margin:34px 0 14px;font-size:1.42rem}
p{color:#d4d4d8;margin-bottom:16px}
table{width:100%;border-collapse:collapse;margin:18px 0;background:var(--surface);border-radius:12px;overflow:hidden}
th,td{padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.08);text-align:left;font-size:.92rem}
th{color:var(--gold-light);background:rgba(212,175,55,.08)}
.app-card{background:linear-gradient(145deg,#151515,#0b0b0b);border:1px solid var(--gold);border-radius:18px;padding:24px;margin:28px 0;display:flex;gap:20px;align-items:center;flex-wrap:wrap}
.app-card img{width:80px;height:80px;border-radius:18px;border:1px solid var(--gold);object-fit:cover}
.btn{display:inline-block;padding:11px 18px;border-radius:11px;font-weight:600;background:var(--gold);color:#111;margin-top:8px;margin-right:10px}
.btn-o{display:inline-block;padding:11px 18px;border-radius:11px;border:1px solid var(--border);color:#fff;margin-top:8px}
.faq{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:18px;margin-bottom:12px}
.faq h4{color:var(--gold-light);margin-bottom:6px;font-size:1.02rem}
footer{border-top:1px solid var(--border);padding:26px 20px;text-align:center;color:var(--muted);font-size:.88rem}`;
const deepGuides = {
  "handheld-pocket-pro": {
    table: [
      ["Speicherart", "Dateiformat", "Besonderheit & Sicherung"],
      ["Batteriespeicher (In-Game)", ".sav / .srm", "Wird vom Spiel selbst angelegt – regelmäßig per ZIP sichern."],
      ["Schnellspeicher (Save-State)", ".state", "Friert den exakten Bildmoment ein – ideal vor Bosskämpfen."],
      ["ZIP-Komplett-Backup", ".zip (Zeitstempel)", "Bündelt alle Spielstände ohne Überschreiben für Gerätewechsel."]
    ],
    sec1: ["1. Eigene ROM-Backups sauber über Android SAF organisieren", "Moderne Android-Versionen schützen den internen Speicher durch Scoped Storage. Statt Dateien unübersichtlich in Systemordner zu kopieren, empfiehlt sich ein eigener Hauptordner mit klaren Unterordnern pro System-Generation. Über den Android SAF Ordner-Picker behält die App dauerhaften Lesezugriff, ohne unnötige Berechtigungen anzufordern."],
    sec2: ["2. Batteriespeicher (.sav) vs. Save-States richtig kombinieren", "Viele Klassiker nutzen einen internen Modul-Batteriespeicher (.sav), während Emulatoren zusätzlich Schnellspeicher (Save-States) anbieten. Verlasse dich niemals ausschließlich auf einen einzigen Save-State, sondern speichere regelmäßig zusätzlich im Spiel selbst ab und exportiere deine Spielstände als ZIP-Archiv."],
    sec3: ["3. Hochformat-Pocket-Bedienung & Display-Darstellung optimieren", "Tragbare Klassiker wurden ursprünglich für kleine LCD-Bildschirme im Hochformat entwickelt. Im vertikalen Pocket-Modus liegt dein Smartphone ergonomisch in der Hand – inklusive Vibrations-Feedback, anpassbarer Tasten-Transparenz und zuschaltbarem Dot-Matrix-LCD-Shader."]
  },
  "retro-emulator": {
    table: [
      ["Eingabe-Methode", "Ideal für", "Praxis-Tipp"],
      ["On-Screen Touch-Gamepad", "RPGs & Jump'n'Runs", "Opazität auf 50–70 % stellen, damit das Spielfeld frei sichtbar bleibt."],
      ["Bluetooth / USB-Controller", "Action & Arcade", "Über die native Gamepad-API sofort ohne Mapping-Apps nutzbar."],
      ["Ausklappbare Mini-Tastatur", "8/16-Bit Computer", "Bietet RETURN, SPACE, F1–F8 und RUN/STOP direkt über dem Spielfeld."]
    ],
    sec1: ["1. Verzögerungsfreie Steuerung mit Bluetooth- & USB-Controllern", "Gerade bei schnellen Arcade- und 16-Bit-Action-Klassikern entscheidet jede Millisekunde. Verbinde deinen Bluetooth- oder USB-C-Controller vor dem Start: Über die native Gamepad-API erkennt die Oberfläche Steuerkreuz, Analogsticks und Schultertasten automatisch."],
    sec2: ["2. CRT-Scanlines vs. xBRZ Pixel Smoothing: Welche Darstellung passt?", "Röhrenfernseher der 80er- und 90er-Jahre verschmolzen harte Pixelkanten zu einem weichen Gesamtbild. Auf modernen OLED-Displays wirken ungefilterte Pixel oft kantig. Mit dem CRT-Scanline-Shader holst du dir den Röhren-Look zurück – während xBRZ-Smoothing gezeichnete Sprites glättet."],
    sec3: ["3. Klassische Heimcomputer bequem ohne physische Tastatur starten", "Viele Heimcomputer-Klassiker erwarten beim Start Befehle wie RETURN, SPACE oder Funktionstasten (F1–F8), um Disketten-Menüs zu laden. Dank der ausklappbaren Mini-Tastatur bedienst du selbst komplexe Heimcomputer-Titel mühelos auf dem Touchscreen."]
  },
  "cd-emulator-pro": {
    table: [
      ["CD-Image-Format", "Speicherbedarf", "Empfehlung für Android"],
      [".cue + .bin-Tracks", "ca. 650–700 MB", "Unübersichtlich bei vielen Audio-Tracks; höherer Platzbedarf."],
      [".chd (Compressed Hunks)", "ca. 300–420 MB (-50 %)", "Optimal: Eine einzige Datei, verlustfrei komprimiert & streambar."],
      [".m3u Playlist-Datei", "Wenige Bytes", "Verbindet Disc 1, 2 und 3 für nahtlosen CD-Wechsel im Spiel."]
    ],
    sec1: ["1. Warum das .chd-Format für CD-Klassiker unschlagbar ist", "Klassische CD-ROM-Spiele bestehen oft aus einer .cue-Steuerdatei und Dutzenden .bin-Audiospuren – das belegt schnell 700 MB pro Spiel. Mit dem offenen .chd-Standard packst du alle Tracks verlustfrei in eine kompakte Datei, die blockweise gestreamt wird."],
    sec2: ["2. Mehr-CD-Spiele mit .m3u-Playlists nahtlos wechseln", "Umfangreiche Rollenspiele und Adventures erstrecken sich häufig über zwei bis vier CDs. Lege für diese Spiele eine einfache Textdatei mit der Endung .m3u an, in der jede CD-Datei untereinander steht, und wechsle im In-Game-Menü per Hot-Swap auf Disc 2."],
    sec3: ["3. System-BIOS-Dateien lokal per MD5-Prüfsumme verifizieren", "Damit 32-Bit-CD-Systeme zuverlässig starten, muss die eigene, rechtmäßig ausgelesene BIOS-Datei exakt zum Systemprofil passen. Ein lokaler MD5-Hash-Prüfer berechnet die Prüfsumme direkt im RAM und bestätigt die Kompatibilität."]
  },
  "dos-adventure-box": {
    table: [
      ["Steuerungs-Modus", "Funktionsweise", "Bestes Genre"],
      ["Laptop-Touchpad-Maus", "Relatives Wischen + Klicktasten", "Point-and-Click-Adventures, Strategie & Simulationen."],
      ["Action-Gamepad-Modus", "Steuerkreuz + Feuer-/Sprungtaste", "Jump'n'Runs, Weltraum-Shooter & Arcade-PC-Klassiker."],
      ["DOS-Schnelltastatur", "ESC, ENTER, F1–F12 & Ziffern", "Kopierschutz-Abfragen, Menüs & Text-Adventures."]
    ],
    sec1: ["1. Präzise Maussteuerung auf dem Touchscreen dank Laptop-Touchpad-Modus", "Bei klassischen PC-Adventures verdeckt ein direkter Fingertipp oft winzige Gegenstände. Im Laptop-Touchpad-Modus verhält sich dein Display wie ein Trackpad: Du schiebst den Mauszeiger millimetergenau über den Bildschirm und löst Links-, Rechts- und Doppelklicks aus."],
    sec2: ["2. CPU-Zyklen (Cycles) richtig einstellen: Nie wieder zu schnelle Spiele", "Frühe DOS-Spiele koppelten ihre Spielgeschwindigkeit an den Takt damaliger x86-Prozessoren. Läuft ein Klassiker zu schnell oder ruckelt ein 3D-Titel, regelst du die CPU-Zyklen einfach zwischen 3.000 Cycles und 60.000 Cycles ein."],
    sec3: ["3. FM- & MIDI-Audio sowie eigene Spiele-Archive sauber einbinden", "Packe deine eigenen Spiele-Ordner oder legalen Shareware-Klassiker als kompaktes .zip- oder .dosz-Archiv zusammen und starte die passende .exe-, .com- oder .bat-Datei direkt mit authentischem FM- und MIDI-Sound."]
  },
  "wissensquiz-pro": {
    table: [
      ["Lern- & Spielprinzip", "Wirkung auf das Gedächtnis", "Umsetzung in der App"],
      ["Sofortiges „Warum stimmt das?“", "Verknüpft Fakten mit Zusammenhängen", "1–3 verständliche Erklärungssätze + Vorlesefunktion nach jeder Frage."],
      ["Aktives Abrufen unter Leichtdruck", "Stärkt langfristige Erinnerungsbahnen", "12-Stufen-Leiter, Tägliches Duell & Combo-Fever-Serien."],
      ["Gezieltes Schwachstellen-Training", "Schließt Wissenslücken gezielt", "12-Kategorien-Elo-Radar mit 1-Tap-Training der schwächsten Disziplin."]
    ],
    sec1: ["1. Warum kurze Erklärungen („Warum stimmt das?“) besser wirken als Auswendiglernen", "Wer bei einer Quizfrage nur auf A, B, C oder D tippt, hat die Antwort oft schnell wieder vergessen. Entscheidend für das Langzeitgedächtnis ist das direkte Aha-Erlebnis nach der Auflösung: Ein einprägsamer Hintergrundfakt verknüpft die neue Information mit vorhandenem Wissen."],
    sec2: ["2. Abwechslung statt Monotonie: Visuelle Reize & abwechslungsreiche Formate", "Unser Gehirn verarbeitet Bilder, Formen und Muster über andere Bahnen als reinen Text. Deshalb hilft der Wechsel zwischen Wissensfragen, Weltflaggen, Sternbildern, Periodensystem-Kacheln und Logik-Matrizen dabei, die Motivation hochzuhalten."],
    sec3: ["3. Ohne künstliche Herz-Sperren im eigenen Rhythmus lernen", "Viele Quiz-Apps bremsen neugierige Spieler durch Energie-Balken oder Wartezeiten aus. Ein ruhiges, ablenkungsfreies Umfeld mit Tages-Challenge, Fakten-Lesezeichen und lokaler Fortschrittskurve macht aus kurzem Zeitvertreib echte Allgemeinbildung."]
  }
};
for (const g of games) {
  const d = deepGuides[g.slug];
  const otherGuides = games.filter((x) => x.slug !== g.slug).slice(0, 2);

  const fullGuideHtml = `<!DOCTYPE html><html lang="de"><head>
<meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>${g.guideTitle} | Aura Appworks Ratgeber</title>
<meta name="description" content="${g.guideDesc}"/>
<link rel="canonical" href="https://aura-appworks.de{g.guideSlug}.html"/>
${hreflangs(`ratgeber/${g.guideSlug}.html`)}
<style>${css}</style></head><body>
<header><div class="nav-wrap"><a href="../index.html" class="brand">AURA APPWORKS</a><div><a href="../index.html#apps" style="margin-right:16px">Apps</a><a href="index.html">← Alle 22 Ratgeber</a></div></div></header>
<main>
  <div class="crumb">Startseite &gt; Ratgeber &gt; ${g.guideTitle}</div>
  <span class="badge">Gaming &amp; Retro · Praxis-Ratgeber</span>
  <h1>${g.guideTitle}</h1>
  <div class="meta">Von <strong>Sebastian Piontek</strong> (Aura Appworks) • Stand: 3. Dezember 2026 • Lesezeit: ca. 5 Minuten</div>
  <div class="box"><h3>Das Wichtigste auf einen Blick:</h3><ul>${g.checks.map((c) => `<li><strong>${c.replace('✓ ', '')}</strong></li>`).join('')}</ul></div>
  <div class="box"><h3>Inhaltsverzeichnis</h3><ol>
    <li><a href="#sec1">${d.sec1[0]}</a></li>
    <li><a href="#sec2">${d.sec2[0]}</a></li>
    <li><a href="#sec3">${d.sec3[0]}</a></li>
    <li><a href="#sec4">4. Die Lösung: ${g.name} im Überblick</a></li>
    <li><a href="#faq">5. Häufige Fragen (FAQ)</a></li>
  </ol></div>
  <h2 id="sec1">${d.sec1[0]}</h2><p>${d.sec1[1]}</p>
  <table><thead><tr>${d.table[0].map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${d.table.slice(1).map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>
  <h2 id="sec2">${d.sec2[0]}</h2><p>${d.sec2[1]}</p>
  <h2 id="sec3">${d.sec3[0]}</h2><p>${d.sec3[1]}</p>
  <h2 id="sec4">4. Die Lösung: ${g.name} im Überblick</h2><p>${g.lead}</p>
  <div class="app-card"><img src="../Bilder-Fotos/${g.icon}" onerror="this.onerror=null;this.src='../Bilder-Fotos/Aura-Appworks.webp'" alt="${g.name}"/><div style="flex:1;min-width:230px"><h3 style="color:var(--gold-light);margin-bottom:6px">${g.name}</h3><p style="margin-bottom:10px;font-size:.93rem">${g.features[0][2]} ${g.features[1][2]}</p><a href="../apps/${g.slug}.html" class="btn">App-Details ansehen →</a><a href="../index.html#apps" class="btn-o">Alle Apps ansehen</a></div></div>
  <h2 id="faq">5. Häufige Fragen (FAQ)</h2>
  ${g.faqs.map(([q, a]) => `<div class="faq"><h4>${q}</h4><p style="margin:0">${a}</p></div>`).join('')}
  <div class="box"><h3>Weitere passende Praxis-Ratgeber</h3><p style="margin-bottom:6px"><a href="${otherGuides[0].guideSlug}.html">→ ${otherGuides[0].guideTitle}</a></p><p style="margin:0"><a href="${otherGuides[1].guideSlug}.html">→ ${otherGuides[1].guideTitle}</a></p></div>
</main>
<footer>© 2026 Aura Appworks · Inhaber: Sebastian Piontek · <a href="../index.html">Startseite</a> · <a href="index.html">Alle Ratgeber</a> · <a href="../impressum.html">Impressum</a> · <a href="../datenschutz.html">Datenschutz</a></footer>
</body></html>`;

  fs.writeFileSync(`ratgeber/${g.guideSlug}.html`, fullGuideHtml, 'utf8');
}
console.log('Alle 5 Gaming-Ratgeber erfolgreich zu ausfuehrlichen Fachartikeln ausgebaut!');
