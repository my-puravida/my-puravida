/* Service worker - Mon agenda
   Pour publier une mise à jour : change le numéro de VERSION ci-dessous. */
const VERSION = 'v116';
const CACHE = 'agenda-' + VERSION;
const FONTS = 'agenda-fonts';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './style.css',
  './style-late.css',
  './app-core1.js',
  './app-core2.js',
  './app-day.js',
  './app-icons.js',
  './app-week-home.js',
  './app-day2.js',
  './app-extras.js',
  './app-vault.js',
  './app-photos.js',
  './app-photos-tab.js',
  './app-day3.js',
  './app-cover.js',
  './app-mylife.js',
  './app-day4.js',
  './app-week2.js',
  './app-cal2.js',
  './app-bucket.js',
  './app-dream.js',
  './app-crystals0.js',
  './app-crystals.js',
  './app-crystals2.js',
  './app-act60.js',
  './app-home2.js',
  './app-memlock.js',
  './app-cover2.js',
  './app-act2.js',
  './img-cover.webp',
  './img-code.webp',
  './img-photos-banner.webp',
  './img-dream-banner.webp',
  './img-day-default.webp',
  './img-act-aq.webp',
  './img-act-et.webp',
  './img-act-fx.webp',
  './img-act-mx.webp',
  './img-act-px.webp',
  './img-act-sx.webp',
  './img-act-tm.webp',
  './img-act-tp.webp',
  './img-act-wx.webp',
  './img-act-yx.webp',
  './img-act-60.webp',
  './img-act-pr.webp',
  './img-bl.webp',
  './img-crystal.webp',
  './img-crystal-medal.webp',
  './img-dt-arr.webp',
  './img-dt-cat.webp',
  './img-dt-dep.webp',
  './img-dt-family.webp',
  './img-dt-other.webp',
  './img-el.webp',
  './img-header.webp',
  './img-hero.webp',
  './img-mk.png',
  './img-mood-an.webp',
  './img-mood-ca.webp',
  './img-mood-ex.webp',
  './img-mood-fa.webp',
  './img-mood-he.webp',
  './img-mood-mo.webp',
  './img-mood-no.webp',
  './img-mood-pe.webp',
  './img-mood-ra.webp',
  './img-mood-sp.webp',
  './img-mood-tr.webp',
  './img-mood-im.webp',
  './img-mood-re.webp',
  './img-plage.webp',
  './img-plank.webp',
  './img-singe.webp',
  './img-tb-bitcoin.webp',
  './img-tb-calc.webp',
  './img-tb-devises.webp',
  './img-tb-loupe.webp',
  './img-tb-lune.webp',
  './img-tb-marees.webp',
  './img-tb-notes.webp',
  './img-tb-panier.webp',
  './img-tb-sablier.webp',
  './img-tb-stats.webp',
  './img-tramp.webp',
  './img-wa.webp',
  './img-wx0.webp',
  './img-wx1.webp',
  './img-wx2.webp',
  './img-wx3.webp',
  './img-wx4.webp',
  './img-wx5.webp',
  './img-wx6.webp'
];

/* Indispensables : page, styles, scripts, manifest. Si l'un manque, la mise à jour est refusée.
   Les images et icônes sont facultatives : une image absente ne bloque plus l'installation. */
function isCore(u) {
  return !/\.(webp|png)$/.test(u);
}

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.all(SHELL.map((u) =>
        fetch(new Request(u, { cache: 'reload' }))
          .then((res) => {
            if (!res.ok) throw new Error(u + ' ' + res.status);
            return cache.put(u, res);
          })
          .then(() => null)
          .catch((err) => ({ u: u, err: err }))
      )).then((results) => {
        const failed = results.filter(Boolean);
        const core = failed.filter((f) => isCore(f.u));
        if (core.length) throw new Error('Fichiers indispensables manquants : ' + core.map((f) => f.u).join(', '));
        if (failed.length) console.warn('Images manquantes (ignorées) :', failed.map((f) => f.u).join(', '));
      })
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== FONTS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Polices Google : on garde en cache pour le hors ligne
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(FONTS).then((cache) =>
        cache.match(req).then((hit) => {
          const net = fetch(req).then((res) => { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res; }).catch(() => hit);
          return hit || net;
        })
      )
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Page : réseau d'abord (pour voir les mises à jour), cache si hors ligne
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put('./index.html', copy));
        return res;
      }).catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  // Le reste : cache d'abord
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});
