// Builds index.html from src/template.html and src/packs.json.
// Run: node build.js
const fs = require('fs');
const packs = JSON.parse(fs.readFileSync('src/packs.json', 'utf8'));
const html = fs.readFileSync('src/template.html', 'utf8').replace('/*PACKS*/[]', JSON.stringify(packs));
fs.writeFileSync('index.html', html);
console.log(`Built index.html with ${packs.length} packs, ${packs.reduce((n, p) => n + p.words.length, 0)} words.`);
