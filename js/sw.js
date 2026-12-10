/* Service worker — Trener szachowy.
   Zmieniasz LISTĘ plików aplikacji (nowy plik, usunięty plik)? Dopisz/usuń go w SHELL i podbij VERSION.
   Sama zmiana treści plików nie wymaga podbijania: pliki aplikacji ładują się „sieć najpierw”, offline z cache. */
const VERSION='v6',CACHE='chess-'+VERSION,NET_TIMEOUT=3500;
const SHELL=[
 './','./index.html','./manifest.webmanifest',
 './css/theme.css','./css/base.css','./css/board.css','./css/controls.css','./css/home.css','./css/a11y.css',
 './js/core.js','./js/engine.js','./js/board.js','./js/ui.js','./js/coach.js','./js/game.js','./js/settings.js','./js/home.js','./js/analysis.js','./js/start.js',
 './icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png',
 /* './assets/sounds/…' — dźwięki dopisuj tutaj */
 'https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const keep=(req,r)=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c))}return r};
const cached=req=>caches.match(req,{ignoreSearch:true}).then(h=>h||(req.mode==='navigate'?caches.match('./index.html'):undefined));
/* pliki własne: sieć najpierw (z rewalidacją, żeby iOS nie trzymał starej wersji), po timeoucie lub offline — cache */
const networkFirst=req=>new Promise(res=>{
 let done=false;const fin=r=>{if(!done&&r){done=true;clearTimeout(t);res(r)}};
 const t=setTimeout(()=>cached(req).then(fin),NET_TIMEOUT);
 fetch(req,{cache:'no-cache'}).then(r=>fin(keep(req,r))).catch(()=>cached(req).then(h=>fin(h||Response.error())));
});
self.addEventListener('fetch',e=>{const r=e.request;
 if(r.method!=='GET'||r.url.includes('api.anthropic.com'))return;
 if(new URL(r.url).origin===location.origin)e.respondWith(networkFirst(r));
 else e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>keep(r,x)).catch(()=>undefined)));
});
