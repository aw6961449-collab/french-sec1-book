const CACHE = 'de-book-v1';
const ASSETS = [
    './',
    './index.html',
    './main.js',
    './main.css',
    './manifest.webmanifest',
    './icon-192.png',
    './icon-512.png',
    './apple-touch-icon.png',
    './GT-America-Standard-Bold.woff2',
    './GT-America-Standard-Medium.woff2',
    './GT-America-Standard-Regular.woff2',
    './SeasonMix-Medium.woff2',
    './SeasonMix-Regular.woff2'
];

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;
    event.respondWith(
        caches.match(request).then((cached) => {
            if (cached) return cached;
            return fetch(request)
                .then((response) => {
                    if (response && response.status === 200 && response.type === 'basic') {
                        const copy = response.clone();
                        caches.open(CACHE).then((cache) => cache.put(request, copy));
                    }
                    return response;
                })
                .catch(() => (request.mode === 'navigate' ? caches.match('./index.html') : undefined));
        })
    );
});
