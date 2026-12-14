// La versión anterior de la página no usa este archivo.
// Si un navegador había guardado la versión nueva para usarla sin conexión,
// esto borra esa copia y se desactiva solo, así siempre se ve la página actual.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then(clients => clients.forEach(c => c.navigate(c.url)))
  );
});
