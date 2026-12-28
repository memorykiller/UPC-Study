const cache='upc-shell-448ca174ecb3'
const shell=['./','index.html','data.js','app.js','reader.js','style.css','manifest.webmanifest','192.png','512.png','coast.svg']
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(shell)))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('upc-shell-')&&k!==cache).map(k=>caches.delete(k)))))
self.onfetch=e=>{
 if(shell.some(path=>new URL(path,self.registration.scope).href===e.request.url))
 e.respondWith(caches.open(cache).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))
}
