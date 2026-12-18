import { writeFileSync, mkdirSync } from 'node:fs';
mkdirSync('out',{recursive:true});
const r=await fetch('https://botiano.vercel.app/caroline/caroline.html'); const html=await r.text();
const info=[`status ${r.status} len ${html.length}`];
const re=/<script\b([^>]*)>([\s\S]*?)<\/script>/g; let m,i=0, skel=html;
const parts=[];
while((m=re.exec(html))){ const t=m[2]; info.push(`script ${i} attrs[${m[1]}] start ${m.index} len ${t.length}`);
  if(t.length<1_300_000) writeFileSync(`out/s${i}.txt`,t); else { writeFileSync(`out/s${i}_head.txt`,t.slice(0,20000)); writeFileSync(`out/s${i}_tail.txt`,t.slice(-20000)); }
  parts.push([m.index,m.index+m[0].length,i]); i++; }
let sk='',last=0; for(const [a,b,k] of parts){ sk+=html.slice(last,a)+`<!--SCRIPT ${k}-->`; last=b;} sk+=html.slice(last);
sk=sk.replace(/data:[a-z\/+]+;base64,[A-Za-z0-9+\/=]{200,}/g,m=>`DATAURI(${m.length})`);
writeFileSync('out/skeleton.html.txt',sk);
writeFileSync('out/info.txt',info.join('\n'));
writeFileSync('out/index.html','<pre>'+info.join('\n')+'</pre>');
