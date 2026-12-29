const CACHE='anna-e42c31e7';
const FILES=["./gate.js","./conversation.js","./install.js","./banks.js","./banks-ui.js","./memories.js","./assets/music/memories.mp3","./assets/cards/v0.jpg","./assets/cards/v1.jpg","./assets/cards/v2.jpg","./assets/cards/v3.jpg","./assets/cards/v4.jpg","./assets/cards/v5.jpg","./assets/cards/v6.jpg","./assets/fonts/dm-serif.woff2","./", "./apple-touch-icon.png", "./assets/voice/meaning/model_quantized.onnx.bin", "./assets/voice/meaning/vectors.json?v=4ba40fcb", "./assets/voice/meaning/vocab.json", "./assets/voice/ort-wasm-simd.wasm.bin", "./assets/voice/piper/en_US-amy-medium.onnx.bin", "./assets/voice/piper/en_US-amy-medium.onnx.json", "./assets/voice/piper_phonemize.data.bin", "./assets/voice/piper_phonemize.wasm.bin", "./icon-192.png", "./icon-512.png", "./index.html", "./manifest.webmanifest"];
// Big files under assets/ are copied from the old version on the phone instead of downloaded again.
// If you ever change one of them, give it a new name or a ?v= tag so phones fetch the new one.
const KEEP=f=>f.startsWith('./assets/')||/\.png$/.test(f);
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  const old=(await caches.keys()).filter(k=>k!==CACHE&&k.startsWith('anna-'));
  await Promise.all(FILES.map(async f=>{
    if(KEEP(f)){for(const k of old){const r=await (await caches.open(k)).match(f);if(r){await c.put(f,r);return}}}
    const res=await fetch(f,{cache:'reload'});if(!res.ok)throw new Error('sw fetch '+f);await c.put(f,res);
  }));
  await self.skipWaiting();
})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('anna-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}
    return res;}).catch(()=>caches.match('./index.html'))));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(cs=>cs.length?cs[0].focus():clients.openWindow('./')))});
