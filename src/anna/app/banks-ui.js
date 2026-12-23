/* Facts, surveys and quotes: full-screen swipe feeds, daily cards and tiles on the home page. Data in banks.js. */
(function(){
var D=window.ANNA_BANKS,hp=document.getElementById('hpanel');if(!D||!hp)return;
/* deep colours and symbols from Joel's Anchor cards: wave, DNA, crown */
var TH={
facts:{n:'Facts',one:'Fact',c:['#071a2c','#0e3350','#1c5478'],a:'#8fd0ee',g:'M2 17c3.500 0 4.500-3 7-3s3 3 6 3 4-3 7-3M2 11c3.500 0 4.500-7 9.500-7 3.500 0 5.500 2.300 5.500 4.600 0 1.700-1.200 2.800-2.700 2.800-1.200 0-2-.8-2-1.800'},
surveys:{n:'Surveys',one:'Survey',c:['#1a1030','#33214f','#543b78'],a:'#cdb4f2',g:'M7 2c0 7 10 7 10 13 0 3-1 5-1 7M17 2c0 7-10 7-10 13 0 3 1 5 1 7M8 5h8M9.500 8h5M9 14h6M7.500 18h9'},
quotes:{n:'Quotes',one:'Quote',c:['#121112','#262123','#443a33'],a:'#e0bd6a',g:'M3 18h18M3.500 15L2 6l5.500 4L12 3l4.500 7L22 6l-1.500 9z'},
verses:{n:'Verses',one:'Verse',c:['#3d0f22','#5e1f38','#7d3450'],a:'#efcf8a',g:'M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500V19'}};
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
'.bk-c{display:flex;gap:8px;overflow-x:auto;padding:2px 14px 8px;scrollbar-width:none}.bk-c::-webkit-scrollbar{display:none}.bk-c button{flex:none;min-height:38px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.18);color:#fff;font:600 14px system-ui;cursor:pointer}.bk-c button.on{background:var(--a);border-color:var(--a);color:#17121a}'+
'.bk-f{flex:1;min-height:0;overflow-y:auto;scroll-snap-type:y mandatory;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}.bk-s{height:100%;scroll-snap-align:start;scroll-snap-stop:always;box-sizing:border-box;padding:6px 16px calc(env(safe-area-inset-bottom) + 12px);display:flex;flex-direction:column;max-width:520px;margin:0 auto}'+
'.bk-k{flex:1;min-height:0;overflow-y:auto;border-radius:20px;background:rgba(0,0,0,.36);border:1px solid rgba(255,255,255,.16);padding:22px 20px;display:flex;flex-direction:column}.bk-k>:first-child{margin-top:auto}.bk-k>:last-child{margin-bottom:auto}'+
'.bk-g{font:700 13px system-ui;color:var(--a)}.bk-t{font:700 26px/1.26 Georgia,serif;margin-top:10px;text-wrap:balance}.bk-w{font:17px/1.48 system-ui;color:#eee8ee;margin-top:14px}.bk-d{margin-top:16px;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.12);font:600 16px/1.42 system-ui}.bk-d span{display:block;font:700 13px system-ui;color:var(--a);margin-bottom:3px}.bk-r{margin-top:16px;font:13px/1.4 system-ui}.bk-r a,.bk-r{color:#d5cbd6}.bk-r a{display:inline-block;padding:4px 0}'+
'.bk-q{font:italic 26px/1.42 Georgia,serif;text-wrap:pretty}.bk-q.l{font-size:21px}.bk-by{font:700 17px Georgia,serif;color:var(--a);margin-top:18px}.bk-on{font:14px/1.4 system-ui;color:#d9d0d2;margin-top:3px}'+
'.bk-bar{margin-top:16px}.bk-bar div{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font:600 16px system-ui}.bk-bar div b{font:700 25px Georgia,serif;white-space:nowrap}.bk-bar i{display:block;height:14px;border-radius:7px;background:rgba(255,255,255,.14);margin-top:6px;overflow:hidden}.bk-bar i u{display:block;height:100%;border-radius:7px;background:var(--a)}.bk-bar.no i u{background:#8b8399}.bk-bar.no b{color:#cfc6da}'+
'.bk-a{display:flex;gap:10px;align-items:center;padding-top:10px}.bk-a button{min-height:50px;border-radius:14px;border:0;font:700 16px system-ui;cursor:pointer}.bk-sv{width:54px;background:rgba(255,255,255,.16);color:#fff;font-size:21px!important}.bk-sv.on{background:#c23b53}.bk-sh{flex:1;background:var(--a);color:#17121a}.bk-n{flex:1;text-align:center;font:600 13px system-ui;color:#e4dbe5}.bk-n2{text-align:center;font:600 13px system-ui;color:#e4dbe5;padding-top:8px}'+
'@media (max-height:700px){.bk-t{font-size:22px}.bk-w{font-size:16px;margin-top:10px}.bk-d{font-size:15px;margin-top:12px}.bk-k{padding:16px}.bk-r{margin-top:10px}.bk-q{font-size:22px}.bk-q.l{font-size:18px}}'+
'.dz{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -14px;padding:0 14px;scroll-padding:0 14px}.dz::-webkit-scrollbar{display:none}.dz>*{flex:0 0 calc(100% - 22px);scroll-snap-align:start;box-sizing:border-box}.dz .vwrap{margin:0;display:grid}.dz .vwrap .vcard{height:100%;box-sizing:border-box}.dc{border:0;border-radius:14px;padding:12px 14px;color:#fff;text-align:left;cursor:pointer;background-size:cover;background-position:top;display:flex;flex-direction:column;gap:6px}.dc span{display:flex;align-items:center;gap:7px;font:700 13px system-ui;color:var(--a)}.dc b{font:600 17px/1.34 Georgia,serif;flex:1;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.dc i{font:600 13px system-ui;color:#e9e0ea}'+
'.dd{display:flex;justify-content:center;gap:7px;margin:8px 0 10px}.dd i{width:7px;height:7px;border-radius:50%;background:#dccbb0}.dd i.on{background:#5e1f38;width:18px;border-radius:4px}'+
'.tl{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}.tl button{border:0;border-radius:14px;min-height:68px;padding:8px 2px;color:#fff;font:600 13.5px system-ui;background-size:cover;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;cursor:pointer}.tl svg{color:var(--a)}.tl button:active,.dc:active{filter:brightness(1.25)}';
document.head.appendChild(css);
/* "All" mixes the groups so the scroll stays fresh */
['facts','surveys','quotes'].forEach(function(k){var g={},o=[],n=D[k].length;D[k].forEach(function(v){(g[v[0]]=g[v[0]]||[]).push(v)});while(o.length<n)Object.keys(g).forEach(function(q){if(g[q].length)o.push(g[q].shift())});D[k]=o});
/* saved */
var SK='anna.banks.saved';function sv(){try{return JSON.parse(localStorage.getItem(SK)||'{}')||{}}catch(e){return{}}}function svs(o){try{localStorage.setItem(SK,JSON.stringify(o))}catch(e){}}
function key(k,v){return k==='facts'?v[1]:k==='surveys'?v[1]:v[1]}
function who(){try{return JSON.parse(localStorage.getItem('anna.wifeProfile.v2')||'{}')||{}}catch(e){return{}}}
function sign(){var w=who();return(w.manSign&&w.manSign!=='Your love')?w.manSign:(w.manPet||String(w.manFull||'').trim().split(/\s+/)[0]||'')}
/* picture card to share */
function card(k,v){var c=document.createElement('canvas');c.width=1080;c.height=1350;var x=c.getContext('2d'),T=TH[k];facets(x,1080,1350,k);x.fillStyle='rgba(0,0,0,.34)';x.fillRect(60,60,960,1230);x.strokeStyle=T.a;x.lineWidth=3;x.strokeRect(60,60,960,1230);
x.save();x.translate(486,110);x.scale(4.500,4.500);x.strokeStyle=T.a;x.lineWidth=1.5;x.lineCap=x.lineJoin='round';x.stroke(new Path2D(T.g));x.restore();x.textAlign='center';
function wr(t,f,w){x.font=f;var o=[],l='';t.split(' ').forEach(function(p){var n=l?l+' '+p:p;if(x.measureText(n).width>w&&l){o.push(l);l=p}else l=n});o.push(l);return o}
var B=[];if(k==='facts'){B.push(['Did you know?','600 34px system-ui',T.a,46,34]);var z=v[1].length>90?56:64;B.push([v[1],'700 '+z+'px Georgia,serif','#fff',z*1.28,44]);B.push([v[2],'36px system-ui','#eee6ee',52,44]);B.push([v[4],'26px system-ui','#cfc4d2',36,0])}
else{z=v[1].length>190?44:v[1].length>120?52:62;B.push(['\u201c'+v[1]+'\u201d','italic '+z+'px Georgia,serif','#fff',z*1.4,46]);B.push([v[2],'700 38px Georgia,serif',T.a,50,4]);B.push([v[3],'30px system-ui','#d8cfd2',42,0])}
var H=0;B.forEach(function(b){b.l=wr(b[0],b[1],820);H+=b.l.length*b[3]+b[4]});var y=690-H/2+30;B.forEach(function(b){x.font=b[1];x.fillStyle=b[2];b.l.forEach(function(l){x.fillText(l,540,y+b[3]*.5);y+=b[3]});y+=b[4]});
var s=sign();x.fillStyle=T.a;x.font='italic 44px Georgia,serif';x.fillText(s?'With love, '+s:'With all my love',540,1235);return c}
function share(k,v){var s=sign();var t=(k==='facts'?'Did you know? '+v[1]+' '+v[2]+'\n('+v[4]+')':'\u201c'+v[1]+'\u201d\n'+v[2]+', '+v[3])+'\n\nI love you.'+(s?'\n'+s:'');if(window.vcOpen)window.vcOpen(card(k,v),t)}
/* feed */
var bk=el('div','bk');bk.hidden=true;bk.innerHTML='<div class="bk-h"><span></span><b></b><button type="button" class="bk-x" aria-label="Close">\u00d7</button></div><div class="bk-c"></div><div class="bk-f"></div>';document.body.appendChild(bk);
var F=bk.querySelector('.bk-f'),C=bk.querySelector('.bk-c'),cur='facts',cat='All';
bk.querySelector('.bk-x').onclick=function(){bk.hidden=true;document.body.style.overflow=''};
function list(){var o=sv()[cur]||[];return D[cur].filter(function(v){return cat==='All'||(cat==='Saved'?o.indexOf(key(cur,v))>=0:v[0]===cat)})}
function chips(){C.innerHTML='';var g=['All'];if((sv()[cur]||[]).length)g.push('Saved');D[cur].forEach(function(v){if(g.indexOf(v[0])<0)g.push(v[0])});g.forEach(function(k){var b=el('button',k===cat?'on':'');b.textContent=(k==='Saved'?'\u2665 ':'')+k;b.onclick=function(){cat=k;chips();draw()};C.appendChild(b)})}
function slide(v,i,n){var s=el('div','bk-s'),k=el('div','bk-k');s.appendChild(k);
if(cur==='quotes'){tx(k,'bk-q'+(v[1].length>150?' l':''),'\u201c'+v[1]+'\u201d');tx(k,'bk-by',v[2]);tx(k,'bk-on',v[3])}
else{tx(k,'bk-g',v[0]);tx(k,'bk-t',v[1]);
if(cur==='facts'){tx(k,'bk-w',v[2]);var d=tx(k,'bk-d',v[3]);d.insertBefore(el('span','','Do this today'),d.firstChild)}
else{v[2].forEach(function(b,j){var e=el('div','bk-bar'+(j?' no':''),'<div><span></span><b></b></div><i><u></u></i>');e.querySelector('span').textContent=b[0];e.querySelector('b').textContent=b[2];e.querySelector('u').style.width=b[1]+'%';k.appendChild(e)});tx(k,'bk-w',v[3])}
var r=el('div','bk-r'),a=el('a');a.textContent='Source: '+v[4];a.href=v[5];a.target='_blank';a.rel='noopener';r.appendChild(a);k.appendChild(r)}
var b=el('div','bk-a'),h=el('button','bk-sv','\u2665');h.setAttribute('aria-label','Save');var id=key(cur,v),K=cur;function on(){return(sv()[K]||[]).indexOf(id)>=0}h.classList.toggle('on',on());h.onclick=function(){var o=sv(),l=o[K]||[],p=l.indexOf(id);if(p>=0)l.splice(p,1);else l.push(id);o[K]=l;svs(o);h.classList.toggle('on',on());chips()};b.appendChild(h);
var pos=(i+1)+' of '+n+(i<n-1?' \u00b7 swipe up':'');if(cur==='surveys')tx(b,'bk-n',pos);else{var q=el('button','bk-sh','Share with her');q.onclick=function(){share(K,v)};b.appendChild(q)}s.appendChild(b);if(cur!=='surveys')tx(s,'bk-n2',pos);return s}
function draw(id){F.innerHTML='';var L=list();if(!L.length){cat='All';chips();L=list()}L.forEach(function(v,i){F.appendChild(slide(v,i,L.length))});var j=0;if(id)L.forEach(function(v,i){if(key(cur,v)===id)j=i});F.scrollTop=0;if(j)F.scrollTop=F.children[j].offsetTop-F.children[0].offsetTop}
function open(k,id){cur=k;cat='All';var T=TH[k];bk.style.backgroundImage=T.bg;bk.style.setProperty('--a',T.a);bk.querySelector('.bk-h span').innerHTML=ico(k,26);bk.querySelector('.bk-h b').textContent=T.n;chips();bk.hidden=false;document.body.style.overflow='hidden';draw(id)}
window.AnnaBanks={open:open,card:card};
/* home: today's four cards, then four tiles */
var vw=hp.querySelector('.vwrap'),vo=document.getElementById('vbkOpen'),two=hp.querySelector('.two');if(!vw||!vo)return;
var dz=el('div','dz'),dd=el('div','dd'),day=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);vw.before(dz);dz.appendChild(vw);dz.after(dd);
['facts','surveys','quotes'].forEach(function(k){var L=D[k],v=L[(day*7)%L.length],T=TH[k],b=el('button','dc','<span>'+ico(k,18)+T.one+' of the day</span><b></b><i></i>');b.style.backgroundImage=T.bg;b.style.setProperty('--a',T.a);b.querySelector('b').textContent=k==='quotes'?'\u201c'+v[1]+'\u201d':v[1];b.querySelector('i').textContent=(k==='quotes'?v[2]:k==='surveys'?v[2][0][0]+': '+v[2][0][2]:'Why it matters')+' \u203a';b.onclick=function(){open(k,key(k,v))};dz.appendChild(b)});
for(var i=0;i<4;i++)dd.appendChild(el('i',i?'':'on'));dz.addEventListener('scroll',function(){var n=Math.round(dz.scrollLeft/(dz.children[1].offsetLeft-dz.children[0].offsetLeft));if(dz.scrollLeft+dz.clientWidth>=dz.scrollWidth-4)n=3;[].forEach.call(dd.children,function(e,j){e.className=j===n?'on':''})},{passive:true});
var tl=el('div','tl');['verses','facts','surveys','quotes'].forEach(function(k){var b=el('button','',ico(k,24)+'<span>'+TH[k].n+'</span>');b.style.backgroundImage=TH[k].bg;b.style.setProperty('--a',TH[k].a);b.onclick=k==='verses'?function(){vo.click()}:function(){open(k)};tl.appendChild(b)});dd.after(tl);
/* the old verse button gives way to its tile; help lines and Home Screen share one row */
var vb=document.getElementById('vbk');if(vb&&two){vb.style.display='none';hp.appendChild(vb);var ig=document.getElementById('igOpen');if(ig){var s=ig.closest('.vbk');s.style.marginTop='0';ig.querySelector('b').textContent='Add to phone';two.appendChild(s)}else two.style.gridTemplateColumns='1fr'}
})();
