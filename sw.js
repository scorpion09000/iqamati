/* =========================================================================
   Service Worker لمنصة إقامتي — مسح الذاكرة المؤقتة القديمة وجلب أحدث نسخة فوراً
   ========================================================================= */
self.addEventListener('install', () => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    event.respondWith(
        fetch(event.request, { cache: 'no-store' }).catch(() => fetch(event.request))
    );
});
