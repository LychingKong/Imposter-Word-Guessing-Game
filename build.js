// Builds index.html and sw.js from src/template.html and src/packs.json.
// Run: node build.js
const fs = require('fs');
const crypto = require('crypto');
const packs = JSON.parse(fs.readFileSync('src/packs.json', 'utf8'));
const html = fs.readFileSync('src/template.html', 'utf8').replace('/*PACKS*/[]', JSON.stringify(packs));
fs.writeFileSync('index.html', html);

// Everything the game needs to open with no internet.
const fonts = fs.readdirSync('fonts').filter(f => f.endsWith('.woff2')).sort().map(f => 'fonts/' + f);
const files = ['favicon.svg', ...fonts];
// The cache name changes whenever a cached file changes, so players get updates.
const hash = crypto.createHash('sha256').update(html);
files.forEach(f => hash.update(fs.readFileSync(f)));
const cache = 'imposter-' + hash.digest('hex').slice(0, 12);
const urls = ['/', ...files.map(f => '/' + f)];

fs.writeFileSync('sw.js', `// Written by build.js. Do not edit.
const CACHE = '${cache}';
const URLS = ${JSON.stringify(urls)};

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(URLS.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('imposter-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Saved copy first, network for anything not saved.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  const key = url.pathname === '/index.html' ? '/' : url.pathname;
  e.respondWith(caches.open(CACHE)
    .then(c => c.match(key))
    .then(hit => hit || fetch(e.request)));
});
`);
console.log(`Built index.html and sw.js with ${packs.length} packs, ${packs.reduce((n, p) => n + p.words.length, 0)} words.`);
