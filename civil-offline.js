// Opt-in only. Limit storage and fetch handling to the Civil project.
const shell='pe-rrb-core-v9-3',books='pe-rrb-books-v1',base=self.registration.scope;
const files=['assets/portraits0.webp','assets/portraits1.webp','assets/portraits2.webp','assets/portraits3.webp','assets/portraits4.webp','assets/portraits5.webp','assets/inspiration.js','assets/authors.webp','assets/watermark.js','assets/library9.js','assets/dashboard8.js','assets/savePDF.js','./','assets/vendor.js','assets/app.js','assets/reader.css?v=1','assets/edutech.css?v=20261228','assets/portal-switch.js?v=20261228-3','assets/edutech.js?v=20261229-9','assets/reader.js?v=7','assets/study4.js?v=4','assets/studyPlan.js?v=2','assets/flashcards.js?v=2','assets/readerPlus.js?v=3'];
const core=new Set(files.map(f=>new URL(f,base).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(shell).then(c=>c.addAll(files))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('pe-rrb-core-')&&k!==shell)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.cache==='no-store'||r.method!=='GET'||!r.url.startsWith(base)||r.headers.has('range'))return;
 const url=new URL(r.url);
 if(r.mode==='navigate'&&(url.pathname===new URL(base).pathname||url.pathname===new URL('index.html',base).pathname)){
  e.respondWith((async()=>await (await caches.open(shell)).match(base)||fetch(r))());
 }else if(core.has(r.url)||/^assets\/book-\d+\.pdf$/.test(r.url.slice(base.length))){
  e.respondWith((async()=>{const c=await caches.open(core.has(r.url)?shell:books);return await c.match(r)||fetch(r)})())
 }
});
