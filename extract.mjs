import { writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
mkdirSync('out',{recursive:true});
const html=await (await fetch('https://botiano.vercel.app/caroline/caroline.html')).text();
const info=[];
const re=/<script\b([^>]*)>([\s\S]*?)<\/script>/g; let m, lite='', last=0, i=0, s14='';
while((m=re.exec(html))){ const id=(m[1].match(/id="(pk\d+)"/)||[])[1];
  if(!/pk\d/.test(m[1])) s14+=`\n/*SCRIPT ${i}*/\n`+m[2];
  if(id){ const j=JSON.parse(m[2].trim()); const t=j.b; let raw=Buffer.from(t,'base64'); let gz=raw[0]===0x1f&&raw[1]===0x8b; let dec=gz?gunzipSync(raw):raw;
    info.push(`${id} g ${j.g} textlen ${t.length} head ${JSON.stringify(t.slice(0,12))} b64bytes ${raw.length} gz ${gz} dec ${dec.length} sha1 ${createHash('sha1').update(dec).digest('hex')}`);
    if(id==='pk8') writeFileSync('out/vectors.json',dec);
    if(id==='pk5') writeFileSync('out/piper.json',dec);
    lite+=html.slice(last,m.index)+`<script${m[1]}></script>`; last=m.index+m[0].length; }
  i++; }
lite+=html.slice(last);
info.push('lite '+lite.length);
const P=3_500_000; for(let k=0;k*P<lite.length;k++){ writeFileSync(`out/lite${k}.txt`,lite.slice(k*P,(k+1)*P)); info.push(`lite${k}.txt`); }
for(const k of ['__ANNA_PACK_TEXT','loadBytes','DecompressionStream','LUMITINA','Lumitina']){ let j=-1,c=0; while((j=s14.indexOf(k,j+1))>=0&&c<3){ writeFileSync(`out/s14_${k.replace(/\W/g,'')}_${c}.txt`, s14.slice(Math.max(0,j-1500),j+2500)); info.push(`s14 ${k} at ${j}`); c++; } }
writeFileSync('out/info.txt',info.join('\n')); writeFileSync('out/index.html','<pre>'+info.join('\n')+'</pre>');
