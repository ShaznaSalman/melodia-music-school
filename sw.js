/* Melodia service worker: the app works offline once it has been opened.
   - the app's own files: always the newest from the network, saved as they arrive; the saved copy
     is only used when there is no connection (so a page never mixes old and new files)
   - Google fonts: cached the first time they are used
*/
const VERSION = 'mel-2026-12-22b';
const FONTS = 'mel-fonts';
const SHELL = [
  './',
  'index.html',
  'css/style.css',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'js/core.js',
  'js/data-theory.js',
  'js/data-instruments.js',
  'js/dock-art.js',
  'js/dock.js',
  'js/data-songs.js',
  'js/data-exams.js',
  'js/views-learn.js',
  'js/views-practice.js',
  'js/views-app.js',
  'js/views-exams.js',
  'js/pwa.js',
  'js/main.js'
];

self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('mel-') && k !== VERSION && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (url.origin === location.origin) {
    e.respondWith(caches.open(VERSION).then(async c => {
      const key = req.mode === 'navigate' ? './' : req;
      try { const r = await fetch(req, { cache: 'no-cache' }); if (r.ok && r.type === 'basic') c.put(key, r.clone()); return r }
      catch (err) { return (await c.match(key, { ignoreSearch: true })) || Response.error() }
    }));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(FONTS).then(async c => (await c.match(req)) || fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r })));
  }
});
