/* Contrata izzi — service worker.
   Debe estar junto al index.html (misma carpeta) para controlar la página.
   Red primero: los cambios de precios/paquetes llegan solos al recargar;
   sin internet se usa la última copia guardada. */
var CACHE='contrata-izzi-v1';
var PRECACHE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(CACHE).then(function(c){
  return Promise.all(PRECACHE.map(function(u){return c.add(u).catch(function(){});}));
 }).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(keys){
  return Promise.all(keys.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
 }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
 var req=e.request;
 if(req.method!=='GET')return;
 var url;
 try{url=new URL(req.url);}catch(err){return;}
 /* Solo mismo origen: Firebase/WhatsApp/etc. siempre van a la red. */
 if(url.origin!==self.location.origin)return;
 e.respondWith(fetch(req).then(function(res){
  if(res&&res.ok){
   var copy=res.clone();
   caches.open(CACHE).then(function(c){c.put(req,copy);}).catch(function(){});
  }
  return res;
 }).catch(function(){
  return caches.match(req).then(function(hit){
   return hit||caches.match('index.html');
  });
 }));
});
