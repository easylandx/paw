const C="paw-v1";
const FILES=["./","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","favicon-32.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
/* only remove old Paw caches: other apps share this domain */
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("paw-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* newest version when online, saved copy when offline */
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||!(u.origin===location.origin||u.host.startsWith("fonts.")))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,copy)))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("./"):Response.error()))))});
