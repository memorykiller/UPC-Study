const cache='upc-shell-math21-v2'
const shell=['./','index.html','data.js','app.js','reader-fast.js','style.css','manifest.webmanifest','192.png','512.png','coast.svg']
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(cache)
 await c.addAll(shell.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('upc-shell-')&&k!==cache)await caches.delete(k)
 await self.clients.claim()
})())
self.onfetch=e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET')return
 u.search=''
 if(shell.some(path=>new URL(path,self.registration.scope).href===u.href))
 e.respondWith(caches.open(cache).then(c=>c.match(u.href)).then(r=>r||fetch(e.request)))
}