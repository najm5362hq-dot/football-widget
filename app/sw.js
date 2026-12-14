/* My Clubs service worker: app shell offline, live data from the network first. */
const SHELL = 'mc-shell-v10';
const DATA = 'mc-data-v2';
const LOGOS = 'mc-logos-v1';
const FILES = ['./', 'index.html', 'app.css', 'data.js', 'app.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => ![SHELL, DATA, LOGOS].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Team lists go straight to ESPN (the app keeps its own copy); passing them through here fails in some browsers.
  if (url.hostname === 'site.api.espn.com' && url.pathname.endsWith('/teams')) return;
  if (url.hostname === 'site.api.espn.com') {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(DATA).then(x => x.put(req, c)); } return r; }).catch(() => caches.match(req)));
    return;
  }
  if (url.hostname.endsWith('espncdn.com')) {
    e.respondWith(caches.open(LOGOS).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }))));
    return;
  }
  if (url.origin === location.origin) {
    // Shell: saved copy at once (fast open), fresh copy fetched in the background for next time.
    const net = fetch(req.url, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(SHELL).then(x => x.put(req, c)); } return r; });
    e.waitUntil(net.catch(() => null));
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || net).catch(() => caches.match('index.html')));
  }
});
