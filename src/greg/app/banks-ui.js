/* Verses, facts, surveys and quotes: full-screen swipe feeds, daily cards and tiles on the home page. Data in banks.js. Same layout as Anna's banks. */
(function(){
var D=window.GREG_BANKS,home=document.getElementById('s-home'),urge=document.getElementById('urgeBtn');if(!D||!home||!urge)return;
/* verses come grouped; flatten to [group, text, reference] */
var V=[];Object.keys(D.verses).forEach(function(g){D.verses[g].forEach(function(v){V.push([g,v[0],v[1]])})});D.verses=V;
/* deep, quiet colours: steel, forest, charcoal and Greg's amber */
var TH={
verses:{n:'Verses',one:'Verse',c:['#17191d','#2a2620','#4a3a22'],a:'#d9a441',g:'M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500V19'},
facts:{n:'Facts',one:'Fact',c:['#17191d','#2e3a46','#3c4c5c'],a:'#d9a441',g:'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.200 1 2.100h5c0-.9.4-1.600 1-2.100A6 6 0 0 0 12 3z'},
surveys:{n:'Surveys',one:'Survey',c:['#1b1e22','#283039','#3a4450'],a:'#e3b45a',g:'M4 20V11M10 20V5M16 20v-6M2 20h20'},
quotes:{n:'Quotes',one:'Quote',c:['#111215','#1f2226','#30343a'],a:'#d9a441',g:'M6 7h5v5c0 3-2 5.500-5 6.500M14 7h5v5c0 3-2 5.500-5 6.500'}};
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;if(t==='button')e.type='button';return e}
function tx(p,c,t){var e=el('div',c);e.textContent=t;p.appendChild(e);return e}
function ico(k,s){return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+TH[k].g+'"/></svg>'}
/* faceted background */
function mix(a,b,t){function h(x,i){return parseInt(x.substr(i,2),16)}var o='rgb(';for(var i=1;i<7;i+=2)o+=(i>1?',':'')+Math.round(h(a,i)*(1-t)+h(b,i)*t);return o+')'}
function facets(x,w,h,k){var c=TH[k].c,s=k.length*97+13,N=6,M=Math.round(N*h/w);function r(){s=(s*16807)%2147483647;return s/2147483647}var P=[];for(var j=0;j<=M;j++){P[j]=[];for(var i=0;i<=N;i++)P[j][i]=[(i+(i&&i<N?(r()-.5)*.8:0))*w/N,(j+(j&&j<M?(r()-.5)*.8:0))*h/M]}
function tri(a,b,d){var cx=(a[0]+b[0]+d[0])/3/w,cy=(a[1]+b[1]+d[1])/3/h,l=Math.max(0,Math.min(1,.62-cy*.6+(cx-.5)*.35+(r()-.5)*.42));x.fillStyle=x.strokeStyle=l<.5?mix(c[0],c[1],l*2):mix(c[1],c[2],(l-.5)*1.5);x.lineWidth=1;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(d[0],d[1]);x.closePath();x.fill();x.stroke()}
for(j=0;j<M;j++)for(i=0;i<N;i++){var a=P[j][i],b=P[j][i+1],d=P[j+1][i],e=P[j+1][i+1];if((i+j)%2){tri(a,b,d);tri(b,e,d)}else{tri(a,b,e);tri(a,e,d)}}}
Object.keys(TH).forEach(function(k){var c=document.createElement('canvas');c.width=300;c.height=520;facets(c.getContext('2d'),300,520,k);TH[k].bg='url('+c.toDataURL('image/jpeg',.86)+')'});
var css=el('style');css.textContent='.bk{position:fixed;inset:0;z-index:9990;display:flex;flex-direction:column;background-size:100% 100%;color:#fff}.bk[hidden]{display:none}.bk-h{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top) + 10px) 14px 8px}.bk-h b{font:700 21px Georgia,serif;flex:1}.bk-h svg{color:var(--a)}.bk-x{width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font:26px system-ui;cursor:pointer}'+
'.bk-c{display:flex;gap:8px;overflow-x:auto;padding:2px 14px 8px;scrollbar-width:none}.bk-c::-webkit-scrollbar{display:none}.bk-c button{flex:none;min-height:38px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.18);color:#fff;font:600 14px system-ui;cursor:pointer}.bk-c button.on{background:var(--a);border-color:var(--a);color:#15120c}'+
'.bk-f{flex:1;min-height:0;overflow-y:auto;scroll-snap-type:y mandatory;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}.bk-s{height:100%;scroll-snap-align:start;scroll-snap-stop:always;box-sizing:border-box;padding:6px 16px calc(env(safe-area-inset-bottom) + 12px);display:flex;flex-direction:column;max-width:520px;margin:0 auto}'+
'.bk-k{flex:1;min-height:0;overflow-y:auto;border-radius:20px;background:rgba(0,0,0,.36);border:1px solid rgba(255,255,255,.16);padding:22px 20px;display:flex;flex-direction:column}.bk-k>:first-child{margin-top:auto}.bk-k>:last-child{margin-bottom:auto}'+
'.bk-g{font:700 13px system-ui;color:var(--a)}.bk-t{font:700 26px/1.26 Georgia,serif;margin-top:10px;text-wrap:balance}.bk-w{font:17px/1.48 system-ui;color:#ece8e2;margin-top:14px}.bk-d{margin-top:16px;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.12);font:600 16px/1.42 system-ui}.bk-d span{display:block;font:700 13px system-ui;color:var(--a);margin-bottom:3px}.bk-r{margin-top:16px;font:13px/1.4 system-ui;color:#d2ccc4}'+
'@font-face{font-family:GregSerif;src:url(./assets/fonts/dm-serif.woff2) format("woff2");font-display:swap}.bk-k.an{text-align:center;align-items:center;background:rgba(0,0,0,.28)}.bk-ln{flex:none;width:52px;height:3px;border-radius:2px;background:var(--a);margin-top:22px;margin-bottom:22px}.bk-k.an>.bk-ln:first-child{margin-top:auto}.bk-q{font:30px/1.26 GregSerif,Georgia,serif;text-wrap:balance}.bk-q.l{font-size:24px}.bk-q.x{font-size:21px}.bk-by{font:700 17px Georgia,serif;color:var(--a)}.bk-on{font:14px/1.4 system-ui;color:#d6cfc8;margin-top:3px}'+
'.bk-bar{margin-top:16px}.bk-bar div{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font:600 16px system-ui}.bk-bar div b{font:700 25px Georgia,serif;white-space:nowrap}.bk-bar i{display:block;height:14px;border-radius:7px;background:rgba(255,255,255,.14);margin-top:6px;overflow:hidden}.bk-bar i u{display:block;height:100%;border-radius:7px;background:var(--a)}.bk-bar.no i u{background:#8a8f8c}.bk-bar.no b{color:#cfd3cf}'+
'.bk-a{display:flex;gap:10px;align-items:center;padding-top:10px}.bk-a button{min-height:50px;border-radius:14px;border:0;font:700 16px system-ui;cursor:pointer}.bk-sv{width:54px;background:rgba(255,255,255,.16);color:#fff;font-size:21px!important}.bk-sv.on{background:#b9862f}.bk-sh{flex:1;background:var(--a);color:#15120c}.bk-n{flex:1;text-align:center;font:600 13px system-ui;color:#e2ddd6}.bk-n2{text-align:center;font:600 13px system-ui;color:#e2ddd6;padding-top:8px}'+
'@media (max-height:700px){.bk-t{font-size:22px}.bk-w{font-size:16px;margin-top:10px}.bk-d{font-size:15px;margin-top:12px}.bk-k{padding:16px}.bk-r{margin-top:10px}.bk-q{font-size:25px}.bk-q.l{font-size:20px}.bk-q.x{font-size:17.5px}}'+
'.gbk{margin:12px 0 4px}.dz{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -14px;padding:0 14px;scroll-padding:0 14px}.dz::-webkit-scrollbar{display:none}.dz>*{flex:0 0 calc(100% - 22px);scroll-snap-align:start;box-sizing:border-box}.dc{border:0;border-radius:14px;padding:12px 14px;min-height:118px;color:#fff;text-align:left;cursor:pointer;background-size:cover;background-position:top;display:flex;flex-direction:column;gap:6px}.dc span{display:flex;align-items:center;gap:7px;font:700 13px system-ui;color:var(--a)}.dc b{font:600 17px/1.34 Georgia,serif;flex:1;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.dc i{font:600 13px system-ui;font-style:normal;color:#e6e0d8}'+
'.dd{display:flex;justify-content:center;gap:7px;margin:8px 0 10px}.dd i{width:7px;height:7px;border-radius:50%;background:#d6ccb8}.dd i.on{background:var(--amber2);width:18px;border-radius:4px}'+
'.tl{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:6px}.tl button{border:0;border-radius:14px;min-height:68px;padding:8px 2px;color:#fff;font:600 13.5px system-ui;background-size:cover;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;cursor:pointer}.tl svg{color:var(--a)}.tl button:active,.dc:active{filter:brightness(1.25)}';
document.head.appendChild(css);
/* "All" mixes the groups so the scroll stays fresh */
Object.keys(TH).forEach(function(k){var g={},o=[],n=D[k].length;D[k].forEach(function(v){(g[v[0]]=g[v[0]]||[]).push(v)});while(o.length<n)Object.keys(g).forEach(function(q){if(g[q].length)o.push(g[q].shift())});D[k]=o});
/* saved */
var SK='greg.banks.saved';function sv(){try{return JSON.parse(localStorage.getItem(SK)||'{}')||{}}catch(e){return{}}}function svs(o){try{localStorage.setItem(SK,JSON.stringify(o))}catch(e){}}
function key(k,v){return k==='verses'?v[2]:v[1]}
/* picture card to share */
function card(k,v){var c=document.createElement('canvas');c.width=1080;c.height=1350;var x=c.getContext('2d'),T=TH[k];facets(x,1080,1350,k);x.fillStyle='rgba(0,0,0,.34)';x.fillRect(60,60,960,1230);x.strokeStyle=T.a;x.lineWidth=3;x.strokeRect(60,60,960,1230);
x.save();x.translate(486,110);x.scale(4.5,4.5);x.strokeStyle=T.a;x.lineWidth=1.5;x.lineCap=x.lineJoin='round';x.stroke(new Path2D(T.g));x.restore();x.textAlign='center';
function wr(t,f,w){x.font=f;var o=[],l='';t.split(' ').forEach(function(p){var n=l?l+' '+p:p;if(x.measureText(n).width>w&&l){o.push(l);l=p}else l=n});o.push(l);return o}
var B=[],z;if(k==='facts'){B.push(['Did you know?','600 34px system-ui',T.a,46,34]);z=v[1].length>90?56:64;B.push([v[1],'700 '+z+'px Georgia,serif','#fff',z*1.28,44]);B.push([v[2],'36px system-ui','#ece6de',52,44]);B.push([v[4],'26px system-ui','#cfc8c0',36,0])}
else{var q=k==='verses'?v[1]:'\u201c'+v[1]+'\u201d';z=q.length>190?44:q.length>120?52:62;z+=8;B.push([q,z+'px GregSerif,Georgia,serif','#fff',z*1.24,58,1]);if(k==='verses')B.push([v[2]+' (KJV)','700 38px Georgia,serif',T.a,50,0]);else{B.push([v[2],'700 38px Georgia,serif',T.a,50,4]);B.push([v[3],'30px system-ui','#d6cfc8',42,0])}}
var H=0;B.forEach(function(b){b.l=wr(b[0],b[1],820);H+=b.l.length*b[3]+b[4]});var y=700-H/2;B.forEach(function(b){if(b[5]){x.fillStyle=T.a;x.fillRect(495,y-34,90,4);y+=34}x.font=b[1];x.fillStyle=b[2];b.l.forEach(function(l){x.fillText(l,540,y+b[3]*.5);y+=b[3]});if(b[5]){x.fillStyle=T.a;x.fillRect(495,y+18,90,4);y+=34}y+=b[4]});return c}
function words(k,v){return k==='facts'?'Did you know? '+v[1]+' '+v[2]+'\n('+v[4]+')':k==='verses'?v[1]+'\n'+v[2]+' (KJV)':'\u201c'+v[1]+'\u201d\n'+v[2]+', '+v[3]}
function share(k,v){var t=words(k,v),c=card(k,v);
function save(b){var u=URL.createObjectURL(b),a=el('a');a.href=u;a.download='greg-'+k+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}
c.toBlob(function(b){if(!b)return;var f;try{f=new File([b],'greg-'+k+'.png',{type:'image/png'})}catch(e){}
if(f&&navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],text:t}).catch(function(){});
else if(navigator.share)navigator.share({text:t}).catch(function(){});
else save(b)},'image/png')}
/* feed */
var bk=el('div','bk');bk.hidden=true;bk.innerHTML='<div class="bk-h"><span></span><b></b><button type="button" class="bk-x" aria-label="Close">\u00d7</button></div><div class="bk-c"></div><div class="bk-f"></div>';document.body.appendChild(bk);
var F=bk.querySelector('.bk-f'),C=bk.querySelector('.bk-c'),cur='facts',cat='All';
bk.querySelector('.bk-x').onclick=function(){bk.hidden=true;document.body.style.overflow=''};
function list(){var o=sv()[cur]||[];return D[cur].filter(function(v){return cat==='All'||(cat==='Saved'?o.indexOf(key(cur,v))>=0:v[0]===cat)})}
function chips(){C.innerHTML='';var g=['All'];if((sv()[cur]||[]).length)g.push('Saved');D[cur].forEach(function(v){if(g.indexOf(v[0])<0)g.push(v[0])});g.forEach(function(k){var b=el('button',k===cat?'on':'');b.textContent=(k==='Saved'?'\u2665 ':'')+k;b.onclick=function(){cat=k;chips();draw()};C.appendChild(b)})}
function slide(v,i,n){var s=el('div','bk-s'),k=el('div','bk-k');s.appendChild(k);
if(cur==='quotes'||cur==='verses'){k.className+=' an';var q=cur==='verses'?v[1]:'\u201c'+v[1]+'\u201d';k.appendChild(el('i','bk-ln'));tx(k,'bk-q'+(q.length>230?' l x':q.length>150?' l':''),q);k.appendChild(el('i','bk-ln'));if(cur==='verses'){tx(k,'bk-by',v[2]);tx(k,'bk-on','King James Version')}else{tx(k,'bk-by',v[2]);tx(k,'bk-on',v[3])}}
else{tx(k,'bk-g',v[0]);tx(k,'bk-t',v[1]);
if(cur==='facts'){tx(k,'bk-w',v[2]);var d=tx(k,'bk-d',v[3]);d.insertBefore(el('span','','Do this today'),d.firstChild)}
else{v[2].forEach(function(b,j){var e=el('div','bk-bar'+(j?' no':''),'<div><span></span><b></b></div><i><u></u></i>');e.querySelector('span').textContent=b[0];e.querySelector('b').textContent=b[2];e.querySelector('u').style.width=b[1]+'%';k.appendChild(e)});tx(k,'bk-w',v[3])}
tx(k,'bk-r','Source: '+v[4])}
var b=el('div','bk-a'),h=el('button','bk-sv','\u2665');h.setAttribute('aria-label','Save');var id=key(cur,v),K=cur;function on(){return(sv()[K]||[]).indexOf(id)>=0}h.classList.toggle('on',on());h.onclick=function(){var o=sv(),l=o[K]||[],p=l.indexOf(id);if(p>=0)l.splice(p,1);else l.push(id);o[K]=l;svs(o);h.classList.toggle('on',on());chips()};b.appendChild(h);
var pos=(i+1)+' of '+n+(i<n-1?' \u00b7 swipe up':'');if(cur==='surveys')tx(b,'bk-n',pos);else{var sh=el('button','bk-sh','Share');sh.onclick=function(){share(K,v)};b.appendChild(sh)}s.appendChild(b);if(cur!=='surveys')tx(s,'bk-n2',pos);return s}
function draw(id){F.innerHTML='';var L=list();if(!L.length){cat='All';chips();L=list()}L.forEach(function(v,i){F.appendChild(slide(v,i,L.length))});var j=0;if(id)L.forEach(function(v,i){if(key(cur,v)===id)j=i});F.scrollTop=0;if(j)F.scrollTop=F.children[j].offsetTop-F.children[0].offsetTop}
function open(k,id){cur=k;cat='All';var T=TH[k];bk.style.backgroundImage=T.bg;bk.style.setProperty('--a',T.a);bk.querySelector('.bk-h span').innerHTML=ico(k,26);bk.querySelector('.bk-h b').textContent=T.n;chips();bk.hidden=false;document.body.style.overflow='hidden';draw(id)}
if(document.fonts&&document.fonts.load)document.fonts.load('30px GregSerif');
window.GregBanks={open:open,card:card};
/* home: today's four cards, then four tiles, just under Urge Help */
var wrap=el('div','gbk'),dz=el('div','dz'),dd=el('div','dd'),day=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);wrap.appendChild(dz);wrap.appendChild(dd);urge.after(wrap);
var K4=['verses','facts','surveys','quotes'];
K4.forEach(function(k){var L=D[k],v=L[(day*7)%L.length],T=TH[k],b=el('button','dc','<span>'+ico(k,18)+T.one+' of the day</span><b></b><i></i>');b.style.backgroundImage=T.bg;b.style.setProperty('--a',T.a);
b.querySelector('b').textContent=k==='quotes'?'\u201c'+v[1]+'\u201d':v[1];b.querySelector('i').textContent=(k==='quotes'?v[2]:k==='verses'?v[2]:k==='surveys'?v[2][0][0]+': '+v[2][0][2]:'Why it matters')+' \u203a';b.onclick=function(){open(k,key(k,v))};dz.appendChild(b)});
for(var i=0;i<4;i++)dd.appendChild(el('i',i?'':'on'));dz.addEventListener('scroll',function(){var n=Math.round(dz.scrollLeft/(dz.children[1].offsetLeft-dz.children[0].offsetLeft));if(dz.scrollLeft+dz.clientWidth>=dz.scrollWidth-4)n=3;[].forEach.call(dd.children,function(e,j){e.className=j===n?'on':''})},{passive:true});
var tl=el('div','tl');K4.forEach(function(k){var b=el('button','',ico(k,24)+'<span>'+TH[k].n+'</span>');b.style.backgroundImage=TH[k].bg;b.style.setProperty('--a',TH[k].a);b.onclick=function(){open(k)};tl.appendChild(b)});wrap.appendChild(tl);
/* the old fixed verse card gives way to Verse of the day */
[].forEach.call(home.querySelectorAll('.card h3'),function(h){if(/A verse to carry/.test(h.textContent))h.parentNode.style.display='none'});
})();
