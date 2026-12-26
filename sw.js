/* Tool Finder v2 offline support: keeps the pages and data on the device.
   AI models are cached separately by the AI library itself. */
const V = 'tf2-launchpad-v4-horizon';
const CORE = ['./', 'index.html', 'learn.html', 'goal.html', 'app.css', 'data.js', 'ai.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/launcher-192.png', 'icons/launcher-512.png', 'icons/launcher-touch.png', 'icons/launcher-favicon.png', 'icons/launcher.svg', 'original-home.html', 'launchpad/index.html', 'launchpad/style.css', 'launchpad/catalog.js', 'launchpad/app.js', 'launchpad/explore-data.js', 'launchpad/explore.js', 'launchpad/filters.js', 'launchpad/files.css', 'launchpad/file-sources.js', 'launchpad/file-art.js', 'launchpad/files.js', 'launchpad/horizon.css', 'launchpad/horizon.js', 'launchpad/sky.js', 'launchpad/instruments.js', 'horizon-pages.css'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tf2-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const scope = new URL(self.registration.scope).pathname, rel = u.pathname.slice(scope.length);
  // only the new pages and their files; the big classic catalog files are left alone
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(scope) || !(rel === '' || CORE.includes(rel) || rel.startsWith('icons/') || rel.startsWith('img/') || rel.startsWith('launchpad/'))) return;
  // pages: network first so updates show up, fall back to the saved copy offline
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
