import fs from 'node:fs';
let de = fs.readFileSync('datenschutz.html', 'utf8');
if (!de.includes('Ko-fi Labs Ltd.')) {
  de = de.replace(
    /Kaufbestätigung von Google\.<\/p>/,
    'Kaufbestätigung von Google.</p>\n<p><strong>c) Freiwillige Projektförderung via Ko-fi (Website):</strong><br/>Wenn du auf unserer Website den Unterstützen-Button („Kaffeekasse“) anklickst, wirst du zur externen Plattform Ko-fi (Ko-fi Labs Ltd.) weitergeleitet. Die Zahlungsabwicklung erfolgt dort nach deren Datenschutzbestimmungen über PayPal oder Stripe.</p>'
  );
  fs.writeFileSync('datenschutz.html', de, 'utf8');
}
