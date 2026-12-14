const CACHE = 'faso-ai-v1';
const FILES = [
  './',
  './faso_ai.html',
  './manifest.json',
  './icon.svg'
];

// Quand on installe l'appli, on garde les fichiers
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES))
  );
  self.skipWaiting();
});

// Quand on ouvre l'appli, on montre les fichiers gardés même sans internet
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(reponse => reponse || fetch(event.request))
  );
});