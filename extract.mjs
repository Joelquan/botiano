import { writeFileSync, mkdirSync } from 'node:fs';
const BASE = 'https://botiano.vercel.app';
const paths = ["caroline/index.html","caroline/caroline.html","caroline/assets/apple-touch-icon.png","caroline/assets/caroline-mockup.webp","caroline/assets/day-1.webp","caroline/assets/day-2.webp","caroline/assets/day-3.webp","caroline/assets/day-4.webp","caroline/assets/day-5.webp","caroline/assets/day-6.webp","caroline/assets/day-7.webp","caroline/assets/fonts/co3bmX5slCNuHLi8bLeY9MK7whWMhyjYqXtK.woff2","caroline/assets/fonts/co3smX5slCNuHLi8bLeY9MK7whWMhyjYrGFEsdtdc62E6zd5wDD-iNM8.woff2","caroline/assets/fonts/pe0AMImSLYBIv1o4X1M8ce2xCx3yop4tQpF_MeTm0lfUVwoNnq4CLz0_kJ3xzA.woff2","caroline/assets/icon-192.png","caroline/assets/icon-512.png","caroline/assets/manifest.webmanifest","caroline/assets/voice-chat-reply.mp3","caroline/assets/voice-greeting.mp3","caroline/assets/voice-verse.mp3"];
mkdirSync('out', { recursive: true });
const info = []; let chunk = {}, size = 0, n = 0;
const flush = () => { if (!Object.keys(chunk).length) return; writeFileSync(`out/b${n}.json`, JSON.stringify(chunk)); info.push(`b${n}.json ${Object.keys(chunk).length} files ${size}`); n++; chunk = {}; size = 0; };
for (const p of paths) {
  try {
    const r = await fetch(`${BASE}/${p}`); const buf = Buffer.from(await r.arrayBuffer());
    const b64 = buf.toString('base64');
    info.push(`${p} ${r.status} ${buf.length}`);
    if (size + b64.length > 2_000_000) flush();
    chunk[p] = b64; size += b64.length;
  } catch (e) { info.push(`${p} ERROR ${e}`); }
}
flush();
writeFileSync('out/info.txt', info.join('\n'));
writeFileSync('out/index.html', '<pre>' + info.join('\n') + '</pre>');
