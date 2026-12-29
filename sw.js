self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!=='sunny-app')await caches.delete(k);await self.registration.unregister();const cs=await clients.matchAll();cs.forEach(c=>c.navigate(c.url))})())});
