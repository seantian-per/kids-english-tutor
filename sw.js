const C='sunny-v2';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C&&k!=='sunny-app')await caches.delete(k);await clients.claim()})())});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{
    try{const r=await fetch(e.request);const c=r.clone();caches.open(C).then(k=>k.put(e.request,c)).catch(()=>{});return r}
    catch(err){const m=await caches.match(e.request);return m||new Response('',{status:504})}
  })());
});
