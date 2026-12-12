import fs from 'fs';

let html = fs.readFileSync('index.html', 'utf8');

// 1. Deutschen FAQ-2-Satzbau glaetten
html = html.replace(
  'Alle Apps sind 100 % werbefrei – oder die App mit einem einmaligen, fairen Lifetime-Pass dauerhaft komplett freischalten.',
  'Alle Apps lassen sich in der Basisversion dauerhaft kostenlos nutzen – oder mit einem einmaligen, fairen Lifetime-Pass dauerhaft komplett werbefrei freischalten.'
);

// 2. Englische FAQ 2 & 3 sauber an die deutsche Fassung angleichen
html = html.replace(
  'All apps are 100% ad-free – or permanently unlock the app with a fair one-time Lifetime Pass.',
  'All apps can be used permanently for free in their basic version – or permanently unlocked completely ad-free with a fair one-time Lifetime Pass.'
);

html = html.replace(
  'Your personal data remains 100% local on your device – without mandatory cloud or external servers. An internet connection is only needed to activate the one-time Lifetime Pass via Google Play or fetch optional online info like live currency rates and price comparisons.',
  'Core features and your personal data (such as notes, scans, or calculations) remain locally protected on your device. An internet connection is only required for ads (Google AdMob), in-app purchases via Google Play, and optional online features (such as live exchange rates or speed tests).'
);

fs.writeFileSync('index.html', html, 'utf8');
console.log('FAQ 2 und englische FAQ-Texte erfolgreich aktualisiert!');
