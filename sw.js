/* Hoare Lab service worker: offline support. The page itself is network-first (updates arrive at once),
   fonts and icons are cached. Version is set by build.py. */
const VERSION = 'hoarelab-20261229092303';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  ...['technische-informatik', 'einfuehrung-informatik'].flatMap(d => ['', 'ti.css', 'site.js', 'core.js', 'draw.js', 'gen.js', 'mark.js', 'tools.js', 'app.js'].map(f => `./${d}/${f}`)),
  ...['quiz.js', 'lessons.js'].map(f => './technische-informatik/' + f), ...['theme.css', 'eidi.js', 'content.js'].map(f => './einfuehrung-informatik/' + f)];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  /* TI Lab and EIDI Lab (own sites in subfolders): network first, own cache entries, never mixed up with index.html above */
  const lab = same && url.pathname.match(/\/(technische-informatik|einfuehrung-informatik)\//);
  if (lab) {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(url.pathname, copy)); } return r; })
      .catch(() => caches.match(url.pathname).then(r => r || caches.match('./' + lab[1] + '/'))));
    return;
  }
  if (same && (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html'))) {
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return r; })
      .catch(() => caches.match('./index.html').then(r => r || caches.match('./'))));
    return;
  }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(VERSION).then(c => c.match(req).then(hit => { const net = fetch(req).then(r => { c.put(req, r.clone()); return r; }).catch(() => hit); return hit || net; })));
    return;
  }
  if (same) e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return r; })));
});
