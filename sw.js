/* Arena: funciona sin conexión con lo último que se cargó.
   Cambia VERSION cada vez que subas un index.html nuevo. */
const VERSION = 'arena-2026-12-31-2130';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const keep = (req, res) => { if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(req, cp)); } return res; };

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    // La página y config.js: primero la red (para ver siempre lo último); si no hay conexión, la copia guardada.
    if (r.mode === 'navigate' || /\/(index\.html|config\.js)?$/.test(u.pathname)) {
      const key = r.mode === 'navigate' ? 'index.html' : r;
      e.respondWith(fetch(r).then(res => keep(key, res)).catch(() => caches.match(key).then(x => x || caches.match('./'))));
      return;
    }
    // Imágenes, iconos y demás: primero la copia guardada.
    e.respondWith(caches.match(r).then(x => x || fetch(r).then(res => keep(r, res))));
    return;
  }
  // Librería de Supabase y fotos públicas: se guardan para verlas sin conexión.
  if (u.hostname === 'cdn.jsdelivr.net' || (u.hostname.endsWith('.supabase.co') && u.pathname.includes('/storage/v1/object/public/'))) {
    e.respondWith(caches.match(r).then(x => x || fetch(r).then(res => keep(r, res))));
  }
  // Las consultas a la base de datos van siempre a la red.
});
