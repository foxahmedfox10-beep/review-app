const CACHE_NAME = 'review-app-v11';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './importer.js',
  './cloud-sync.js',
  './app.js',
  './vendor/jszip.min.js',
  './vendor/fzstd.min.js',
  './vendor/sql-wasm.js',
  './vendor/sql-wasm.wasm',
  './vendor/supabase.min.js',
  './manifest.webmanifest',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = event.request.url;
  if (url.includes('/api/') || url.includes('supabase.co') || url.includes('dictionaryapi.dev')) return;
  const isImmutableVendor = url.includes('/vendor/') || /\.(png|wasm)$/i.test(url);

  if (isImmutableVendor) {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((resp) => {
          if (resp && resp.status === 200) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return resp;
        });
      })
    );
    return;
  }

  // Network-first with true offline fallback (ignoreSearch ensures ?v=10 hits cached asset in Airplane Mode)
  event.respondWith(
    fetch(event.request).then((resp) => {
      if (resp && resp.status === 200 && resp.type === 'basic') {
        const clone = resp.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
      }
      return resp;
    }).catch(() =>
      caches.match(event.request, { ignoreSearch: true }).then((c) => c || caches.match('./index.html'))
    )
  );
});
