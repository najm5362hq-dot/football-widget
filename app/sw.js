/* My Clubs service worker: app shell offline, live data from the network first. */
const SHELL = 'mc-shell-v1';
const DATA = 'mc-data-v1';
const LOGOS = 'mc-logos-v1';
const FILES = ['./', 'index.html', 'app.css', 'data.js', 'app.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => ![SHELL, DATA, LOGOS].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'site.api.espn.com') {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(DATA).then(x => x.put(req, c)); } return r; }).catch(() => caches.match(req)));
    return;
  }
  if (url.hostname.endsWith('espncdn.com')) {
    e.respondWith(caches.open(LOGOS).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }))));
    return;
  }
  if (url.origin === location.origin) {
    // Shell: network first so updates show at once, cached copy when offline.
    e.respondWith(fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(SHELL).then(x => x.put(req, c)); } return r; }).catch(() => caches.match(req, { ignoreSearch: true }).then(h => h || caches.match('index.html'))));
  }
});
