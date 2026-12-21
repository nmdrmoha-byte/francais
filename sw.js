const CACHE='francais-v4';
const FILES=['./','./index.html','./units-a1.js','./vocab.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./fonts/fonts.css','./fonts/fraunces-latin-600-normal.woff2','./fonts/fraunces-latin-700-normal.woff2','./fonts/inter-latin-400-normal.woff2','./fonts/inter-latin-600-normal.woff2','./fonts/inter-latin-700-normal.woff2','./fonts/inter-latin-ext-400-normal.woff2','./fonts/inter-latin-ext-600-normal.woff2','./fonts/inter-latin-ext-700-normal.woff2','./fonts/vazirmatn-arabic-400-normal.woff2','./fonts/vazirmatn-arabic-600-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Network first for the page (so updates arrive), cache first for everything else.
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const isPage=r.mode==='navigate';
  e.respondWith(isPage
    ? fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put('./index.html','./units-a1.js','./vocab.js',c));return res}).catch(()=>caches.match('./index.html'))
    : caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res})));
});
