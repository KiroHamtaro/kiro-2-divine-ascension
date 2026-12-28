// Kiro 2 offline cache. Bump VERSION when dist/ changes.
const VERSION='kiro2-v118v';
const FILES=['./','./index.html','./anime-score.js','./manifest.webmanifest','./icon-192.png?v=kiro2','./icon-512.png?v=kiro2','./icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('kiro2-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:r.mode==='navigate'}).then(m=>m||caches.match('./index.html'))))});
