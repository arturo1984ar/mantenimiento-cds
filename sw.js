// Service worker mínimo: no guarda nada en caché (siempre la versión más nueva), solo habilita instalar la app.
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){ /* pasa directo a la red */ });
