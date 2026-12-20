// Written by build.js. Do not edit.
const CACHE = 'imposter-5eee20507303';
const URLS = ["/","/favicon.svg","/fonts/archivo-800-italic-latin-ext.woff2","/fonts/archivo-800-italic-latin.woff2","/fonts/archivo-800-latin-ext.woff2","/fonts/archivo-800-latin.woff2","/fonts/archivo-900-italic-latin-ext.woff2","/fonts/archivo-900-italic-latin.woff2","/fonts/archivo-900-latin-ext.woff2","/fonts/archivo-900-latin.woff2","/fonts/plus-jakarta-sans-500-latin-ext.woff2","/fonts/plus-jakarta-sans-500-latin.woff2","/fonts/plus-jakarta-sans-600-latin-ext.woff2","/fonts/plus-jakarta-sans-600-latin.woff2","/fonts/plus-jakarta-sans-700-latin-ext.woff2","/fonts/plus-jakarta-sans-700-latin.woff2","/fonts/plus-jakarta-sans-800-latin-ext.woff2","/fonts/plus-jakarta-sans-800-latin.woff2"];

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
