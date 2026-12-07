/* Offline application shell. ES5 syntax, modern service worker APIs. */
var CACHE='six-strike-v1.1';
var ASSETS=['./','./index.html','./style.css','./game.js','./words.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(names){return Promise.all(names.map(function(n){if(n.indexOf('six-strike-')===0&&n!==CACHE){return caches.delete(n);}}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin){return;}e.respondWith(caches.match(e.request).then(function(hit){if(hit){return hit;}return fetch(e.request).catch(function(err){if(e.request.mode==='navigate'){return caches.match('./index.html');}throw err;});}));});
