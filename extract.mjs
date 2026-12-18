import { writeFileSync, mkdirSync } from 'node:fs';
mkdirSync('out',{recursive:true});
const t=await (await fetch('https://botiano.vercel.app/caroline/index.html')).text();
writeFileSync('out/sales.txt', t+'\n<!--PADSTART'+'x'.repeat(400000)+'-->');
writeFileSync('out/index.html','ok '+t.length);
