const CACHE='anna-230cf61e';
const FILES=["./gate.js","./conversation.js","./install.js","./banks.js","./banks-ui.js","./memories.js","./assets/music/memories.mp3","./assets/cards/v0.jpg","./assets/cards/v1.jpg","./assets/cards/v2.jpg","./assets/cards/v3.jpg","./assets/cards/v4.jpg","./assets/cards/v5.jpg","./assets/cards/v6.jpg","./assets/fonts/dm-serif.woff2","./", "./apple-touch-icon.png", "./assets/voice/meaning/model_quantized.onnx.bin", "./assets/voice/meaning/vectors.json?v=4ba40fcb", "./assets/voice/meaning/vocab.json", "./assets/voice/ort-wasm-simd.wasm.bin", "./assets/voice/piper/en_US-amy-medium.onnx.bin", "./assets/voice/piper/en_US-amy-medium.onnx.json", "./assets/voice/piper_phonemize.data.bin", "./assets/voice/piper_phonemize.wasm.bin", "./icon-192.png", "./icon-512.png", "./index.html", "./manifest.webmanifest"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('anna-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}
    return res;}).catch(()=>caches.match('./index.html'))));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(cs=>cs.length?cs[0].focus():clients.openWindow('./')))});
