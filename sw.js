
const CACHE_NAME = 'simple-notes-cache-v1';
const FILES_TO_CACHE = ['.','/index.html','/manifest.json','/icon-192.png','/icon-512.png'];

self.addEventListener('install', (evt) => {
  self.skipWaiting();
  evt.waitUntil(
    caches.open(CACHE_NAME).then((cache)=>cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener('activate', (evt)=>{
  evt.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (evt)=>{
  if(evt.request.method !== 'GET') return;
  evt.respondWith(
    caches.match(evt.request).then((resp)=> resp || fetch(evt.request))
  );
});
