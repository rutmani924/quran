// Macht die App ohne Internet nutzbar. Texte und Oberfläche werden vorab geladen, Aufnahmen nur auf Wunsch.
const FASSUNG="quran-app-c08dcc9f44",LAGER="quran-ton-1",KERN=["./", "app.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "schrift/inter-ext.woff2", "schrift/inter.woff2", "schrift/uthmanic-hafs.ttf"];
const TEXTE=Array.from({length:114},(_,i)=>`verse/${String(i+1).padStart(3,"0")}.json`);
addEventListener("install",e=>e.waitUntil(caches.open(FASSUNG).then(c=>c.addAll([...KERN,...TEXTE].map(u=>new Request(u,{cache:"reload"})))).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("quran-app-")&&n!==FASSUNG).map(n=>caches.delete(n)))).then(()=>clients.claim())));
const netz=(r,ms)=>new Promise((ok,no)=>{setTimeout(no,ms);fetch(r).then(a=>a.ok?ok(a):no(),no)});
addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;
 if(u.pathname.includes("/ton/"))return e.respondWith(caches.open(LAGER).then(c=>c.match(u.pathname)).then(a=>a||fetch(r)));
 if(r.mode==="navigate")return e.respondWith(netz(r,3500).catch(()=>caches.open(FASSUNG).then(c=>c.match("./")).then(a=>a||fetch(r))));
 e.respondWith(caches.open(FASSUNG).then(c=>c.match(u.pathname)).then(a=>a||fetch(r)))});
