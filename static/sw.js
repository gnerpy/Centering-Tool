/*
 * Cheppy service worker (PLAN-public.md phase 3). Served from /sw.js so it covers
 * the whole site.
 *
 *   the page (/)               network first; offline, the last copy, else an offline note
 *   /static/*.js               network first, so a deploy's new script is used at once
 *   other /static/*, manifest  from the cache straight away, refreshed in the background
 *   Google Fonts               cache first: they never change under the same URL
 *   /api/*, /owner, /healthz   never touched. Measurements, jobs and the owner cookie
 *                              must always come from the server, never a stale copy.
 */
const VERSION = 'cheppy-v5';   // bump on a deploy that should drop every old copy
const SHELL = `${VERSION}-shell`;
const RUNTIME = `${VERSION}-runtime`;

const PRECACHE = [
  '/', '/static/store.js', '/static/camera.js', '/manifest.webmanifest',
  '/static/brand/cheppy-icon.png',
  '/static/brand/cheppy-mascot.png', '/static/brand/favicon-64.png',
  '/static/brand/cheppy-library.png', '/static/brand/bg-winter.webp', '/static/brand/bg-winter-wide.webp',
  '/static/icons/icon-192.png', '/static/icons/icon-512.png',
  '/static/icons/maskable-512.png', '/static/icons/apple-touch-icon.png',
];

const OFFLINE_PAGE = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Cheppy · offline</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#2b1d28;
color:#f4e9ef;font:16px/1.5 system-ui,sans-serif;text-align:center;padding:24px;box-sizing:border-box}
h1{font-size:24px;margin:0 0 8px}p{margin:0 0 20px;max-width:34ch;color:#d9c3cf}
button{font:inherit;padding:10px 22px;border:0;border-radius:999px;background:#c76e94;color:#140a0e;cursor:pointer}</style>
</head><body><main><h1>You’re offline</h1>
<p>Cheppy needs a connection to measure a card. Your Library is safe on this device — reconnect and try again.</p>
<button onclick="location.reload()">Try again</button></main></body></html>`;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(SHELL).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((names) => Promise.all(names.filter((n) => !n.startsWith(VERSION)).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});

const keepable = (r) => r && (r.ok || r.type === 'opaque');

// Write a copy to a cache without ever letting a failed write break the answer.
function put(event, cacheName, key, response) {
  if (!keepable(response)) return;
  const copy = response.clone();
  event.waitUntil(caches.open(cacheName).then((c) => c.put(key, copy)).catch(() => {}));
}

async function networkFirst(event, cacheName, key, fallback) {
  try {
    const response = await fetch(event.request);
    put(event, cacheName, key, response);
    return response;
  } catch (err) {
    const cached = await caches.match(key);
    if (cached) return cached;
    if (fallback) return fallback();
    throw err;
  }
}

async function staleWhileRevalidate(event) {
  const cached = await caches.match(event.request);
  const fresh = fetch(event.request).then((response) => {
    put(event, SHELL, event.request, response);
    return response;
  });
  if (cached) {
    event.waitUntil(fresh.catch(() => {}));
    return cached;
  }
  return fresh;
}

async function cacheFirst(event) {
  const cached = await caches.match(event.request);
  if (cached) return cached;
  const response = await fetch(event.request);
  put(event, RUNTIME, event.request, response);
  return response;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    const p = url.pathname;
    if (p.startsWith('/api/') || p.startsWith('/owner') || p === '/healthz' || p === '/sw.js') return;
    if (req.mode === 'navigate') {
      event.respondWith(networkFirst(event, SHELL, '/', () =>
        new Response(OFFLINE_PAGE, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
    } else if (p.startsWith('/static/') && p.endsWith('.js')) {
      event.respondWith(networkFirst(event, SHELL, req));
    } else if (p.startsWith('/static/') || p === '/manifest.webmanifest') {
      event.respondWith(staleWhileRevalidate(event));
    }
    return;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(cacheFirst(event));
  }
});
