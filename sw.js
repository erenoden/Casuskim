// Android Chrome WebAPK kurulum gereksinimini karşılayan hafif Service Worker
// Çevrimiçi veritabanı güncellemelerini engellememek için önbellekleme yapmaz.
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // İstekleri doğrudan ağa yönlendir
});
