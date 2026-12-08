const CACHE = 'everyone-review-plan-v8';
const ASSETS = ['./','index.html','styles.css?v=7','app.js','manifest.json','icon-180.png','icon-192.png','icon-512.png','icon-1024.png',
  'navigation-glass.css?v=7','navigation-glass.js?v=7','nav-rail.js?v=7','nav-physics.js?v=7','navigation-optics.js?v=7','nav-gpu.js?v=7'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('everyone-review-plan-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => { if (event.request.method !== 'GET') return; event.respondWith(fetch(event.request).then(response => { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy)); return response; }).catch(() => caches.match(event.request).then(hit => hit || caches.match('./')))); });
