const CACHE = "hero-challenge-v7";
const CORE = ["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","icons/favicon-32.png","h/aamon.webp","h/akai.webp","h/aldous.webp","h/alice.webp","h/alpha.webp","h/alucard.webp","h/angela.webp","h/argus.webp","h/arlott.webp","h/atlas.webp","h/aulus.webp","h/aurora.webp","h/badang.webp","h/balmond.webp","h/bane.webp","h/barats.webp","h/baxia.webp","h/beatrix.webp","h/belerick.webp","h/benedetta.webp","h/brody.webp","h/bruno.webp","h/carmilla.webp","h/cecilion.webp","h/change.webp","h/chip.webp","h/chou.webp","h/cici.webp","h/claude.webp","h/clint.webp","h/cyclops.webp","h/diggie.webp","h/dori.webp","h/dyrroth.webp","h/edith.webp","h/esmeralda.webp","h/estes.webp","h/eudora.webp","h/fanny.webp","h/faramis.webp","h/floryn.webp","h/franco.webp","h/fredrinn.webp","h/freya.webp","h/gatotkaca.webp","h/gloo.webp","h/gord.webp","h/granger.webp","h/grock.webp","h/guinevere.webp","h/gusion.webp","h/hanabi.webp","h/hanzo.webp","h/harith.webp","h/harley.webp","h/hayabusa.webp","h/helcurt.webp","h/hilda.webp","h/hirara.webp","h/hylos.webp","h/irithel.webp","h/ixia.webp","h/jawhead.webp","h/johnson.webp","h/joy.webp","h/julian.webp","h/kadita.webp","h/kagura.webp","h/kaja.webp","h/kalea.webp","h/karina.webp","h/karrie.webp","h/khaleed.webp","h/khufra.webp","h/kimmy.webp","h/lancelot.webp","h/lapulapu.webp","h/layla.webp","h/leomord.webp","h/lesley.webp","h/ling.webp","h/lolita.webp","h/lukas.webp","h/lunox.webp","h/luoyi.webp","h/lylia.webp","h/marcel.webp","h/martis.webp","h/masha.webp","h/mathilda.webp","h/melissa.webp","h/minotaur.webp","h/minsitthar.webp","h/miya.webp","h/moskov.webp","h/nana.webp","h/natalia.webp","h/natan.webp","h/nolan.webp","h/novaria.webp","h/obsidia.webp","h/odette.webp","h/paquito.webp","h/pharsa.webp","h/phoveus.webp","h/popolandkupa.webp","h/rafaela.webp","h/roger.webp","h/ruby.webp","h/saber.webp","h/selena.webp","h/silvanna.webp","h/sora.webp","h/sun.webp","h/suyou.webp","h/terizla.webp","h/thamuz.webp","h/tigreal.webp","h/uranus.webp","h/vale.webp","h/valentina.webp","h/valir.webp","h/vexana.webp","h/wanwan.webp","h/xavier.webp","h/xborg.webp","h/yin.webp","h/yisunshin.webp","h/yuzhong.webp","h/yve.webp","h/zetian.webp","h/zhask.webp","h/zhuxin.webp","h/zilong.webp"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Page: try the network first so updates show, fall back to the saved copy offline
  if (req.mode === "navigate") {
    e.respondWith(fetch(req, { cache: "no-cache" }).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put("index.html", copy)); return res; }).catch(() => caches.match("index.html")));
    return;
  }
  // Fonts: use the saved copy and refresh it in the background
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { if (res.ok || res.type === "opaque") c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
    return;
  }
  // Own files (portraits, icons): saved copy first
  if (url.origin === self.location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
  }
});

self.addEventListener("message", e => { if (e.data === "skip") self.skipWaiting(); });
