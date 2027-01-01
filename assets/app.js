'use strict';
const $=i=>document.getElementById(i),D=window.TRAVEL,G=window.WORLD;
const CC={GB:'United Kingdom',IN:'India',ES:'Spain',PT:'Portugal',BG:'Bulgaria',HR:'Croatia',IT:'Italy',CH:'Switzerland',FR:'France',MY:'Malaysia'};
const MD={flight:['Flight','var(--flight)',[]],train:['Train','var(--train)',[]],coach:['Coach','var(--coach)',[7,4]],car:['Car','var(--car)',[1,5]],road:['Car and bus','var(--unknown)',[2,4]],unknown:['Not known','var(--unknown)',[2,4]]};
const MN='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),nf=new Intl.NumberFormat('en-GB'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const C={};D.cities.forEach(c=>C[c.n]=c);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,S={y:0,t:-1,play:false};
const abroad=D.cities.filter(c=>c.k===1&&c.c!=='IN').length,countries=new Set(D.cities.map(c=>c.c)).size;

/* text */
$('stats').innerHTML=[['Cities abroad',abroad],['Countries<span class="s1">, with India</span>',countries],['Trips',D.trips_n],['Flights',D.flights],['<span class="s1">Kilometres, 2024–2026</span><span class="s2">km, 2024–26</span>',nf.format(Math.round(D.km/1000)*1000)]].map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('');
const when=t=>{const m=[...new Set(t.m)];return m.length===1?MN[m[0]-1]:MN[m[0]-1]+'–'+MN[m[m.length-1]-1]};
const MF='January February March April May June July August September October November December'.split(' ');
const by=t=>{const l=[...new Set(t.l.map(l=>l[2]))].filter(m=>m!=='unknown').flatMap(m=>m==='road'?['car','bus']:[MD[m][0].toLowerCase()]);return l.length>1?l.slice(0,-1).join(', ')+' and '+l[l.length-1]:l[0]||''};
const meta=t=>{const a=t.k>1?t.k+' visits':t.n>0?t.n+(t.n>1?' nights':' night'):t.n===0?'Day trip':'',b=by(t);return a?b?a+', by '+b:a:b?'By '+b:'Transport not recorded'};
const small=()=>innerWidth<=900;
const shown=()=>D.trips.map((t,i)=>i).filter(i=>!S.y||D.trips[i].y===S.y);
function board(){let y=0,o='';for(const i of shown().reverse()){const t=D.trips[i];if(t.y!==y){y=t.y;o+=`<h2 class="yr">${y}</h2>`}
 o+=`<button class="trip" data-i="${i}" aria-pressed="false"><span class="w">${when(t)}</span><strong>${esc(t.t)}</strong><span class="d">${t.km?nf.format(t.km)+' km':''}</span><small>${meta(t)}</small></button>`}
 $('board').innerHTML=o;$('board').scrollTop=0;mark()}
function mark(){document.querySelectorAll('.trip').forEach(b=>{const on=+b.dataset.i===S.t;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(on&&!small()){const B=$('board'),y=b.offsetTop,h=B.clientHeight;if(y<B.scrollTop+36||y+b.offsetHeight>B.scrollTop+h)B.scrollTo({top:y-h/2+b.offsetHeight/2,behavior:calm?'auto':'smooth'})}});$('zx').hidden=S.t<0}
function years(){$('years').replaceChildren(...[0,2026,2025,2024,2023,2022,2021].map(y=>chip(y||'All',S.y===y,()=>{stop();S.y=y;S.t=-1;years();board();home()})))}
function chip(t,p,f){const b=document.createElement('button');b.className='chip';b.textContent=t;if(p!=null)b.setAttribute('aria-pressed',p);b.onclick=f;return b}
$('board').onclick=e=>{const b=e.target.closest('.trip');if(!b)return;stop();+b.dataset.i===S.t?clear():pick(+b.dataset.i)};
const key=(m,w)=>`<svg viewBox="0 0 26 10" aria-hidden="true"><path d="${m==='flight'?'M1 9Q13-3 25 9':'M1 5H25'}" fill="none" style="stroke:${MD[m][1]}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="${MD[m][2].join(' ')}"/></svg>${MD[m][0]}`;
$('leg').innerHTML=['flight','train','coach','car'].map(m=>`<li>${key(m)}</li>`).join('');
const PK=[['Zagreb, Milan, Zürich and Paris','Four countries in six nights','I flew to Zagreb, then took coaches all the way home, sleeping on some of them.'],['Sofia and Varna','Two Bulgarian cities in one night','I took the night train from Sofia to Varna on the Black Sea, then flew home the next evening.'],['Munnar, Thekkady and Kochi','Across Kerala by road','I flew down, drove through the hills, then took the train back up the coast to Mumbai.']];
$('picks').innerHTML=PK.map(p=>{const i=D.trips.findIndex(t=>t.t===p[0]),t=D.trips[i];return`<div class="pick"><h3>${p[1]}</h3><p>${p[2]} ${MF[t.m[0]-1]} ${t.y}.</p><button data-i="${i}">Show this trip on the map</button></div>`}).join('');
$('picks').onclick=e=>{const b=e.target.closest('button');if(!b)return;stop();if(S.y){S.y=0;years();board()}pick(+b.dataset.i);small()?$('mapcol').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'}):scrollTo({top:0,behavior:calm?'auto':'smooth'})};
/* tables and chart */
{const M={};D.cities.filter(c=>c.k===1).forEach(c=>(M[c.c]=M[c.c]||[]).push(c));const R=Object.entries(M).sort((a,b)=>b[1].length-a[1].length||CC[a[0]].localeCompare(CC[b[0]]));
 $('csub').textContent=`${D.cities.filter(c=>c.k===1).length} cities in ${countries} countries, ${abroad} of them outside India.`;
 $('countries').innerHTML='<thead><tr><th>Country</th><th>Cities</th><th class="n">Count</th></tr></thead><tbody>'+R.map(([k,l])=>`<tr><td>${CC[k]}</td><td class="c">${l.map(c=>esc(c.n)).join(', ')}</td><td class="n">${l.length}</td></tr>`).join('')+'</tbody>';
 const MO=['flight','train','coach','car'],col=i=>i<4?MD[MO[i]][1]:'var(--other)',nm=i=>i===2?'Coach and bus':i<4?MD[MO[i]][0]:'Everything else',mx=Math.max(...D.years.map(y=>y.s||y.g));
 $('dist').innerHTML=D.years.map(y=>{const v=y.v||[y.g],s=y.s||y.g;return`<div class="bar"><b>${y.y}</b><div class="t"><span class="s" style="width:${s/mx*76}%" role="img" aria-label="${y.y}: ${nf.format(s)} kilometres">${v.map((k,i)=>`<i style="flex:${k};background:${y.v?col(i):'var(--flat)'}" title="${y.v?nm(i)+': '+nf.format(k)+' km':'Google’s total'}"></i>`).join('')}</span><span class="v">${nf.format(s)}</span></div></div>`}).join('')+'<ul class="leg dleg" style="display:flex">'+[0,1,2,3,4].map(i=>`<li><i class="sw" style="background:${col(i)}"></i>${nm(i)}</li>`).join('')+'<li><i class="sw" style="background:var(--flat)"></i>Not split</li></ul>';
 $('dtable').innerHTML='<thead><tr><th>Year</th>'+[0,1,2,3,4].map(i=>`<th class="n">${nm(i)}</th>`).join('')+'<th class="n">Total</th></tr></thead><tbody>'+D.years.map(y=>`<tr><td>${y.y}</td>${[0,1,2,3,4].map(i=>`<td class="n">${y.v?nf.format(y.v[i]):'–'}</td>`).join('')}<td class="n">${nf.format(y.s||y.g)}</td></tr>`).join('')+'</tbody>'}

/* map */
const cv=$('cv'),cx=cv.getContext('2d'),X=l=>(l+180)/360,Y=l=>{const s=Math.sin(l*Math.PI/180);return .5-Math.log((1+s)/(1-s))/(4*Math.PI)};
let W=0,H=0,dpr=1,V={x:.6,y:.4,s:900},raf=0,an=0,hit=[];
const mk=(rs,k)=>{const p=new Path2D();for(const r of rs){let a=r[0],b=r[1];p.moveTo(X(b/k),Y(a/k));for(let i=2;i<r.length;i+=2){a+=r[i];b+=r[i+1];p.lineTo(X(b/k),Y(a/k))}p.closePath()}return p};
const gW=mk(G.w,100),gD=mk(G.d,1000),box=G.box.map(b=>[X(b[1]),Y(b[2]),X(b[3]),Y(b[0])]);
D.cities.forEach(c=>{c.X=X(c.x);c.Y=Y(c.y)});
const LG=D.trips.map(t=>t.l.map(l=>{const a=C[l[0]],b=C[l[1]],w=b.X<a.X,k=l[2]==='flight'?.17:.06,dx=b.X-a.X,dy=b.Y-a.Y;return{m:l[2],a,b,q:[(a.X+b.X)/2+(w?-1:1)*dy*k,(a.Y+b.Y)/2-Math.abs(dx)*k-(Math.abs(dx)<Math.abs(dy)?Math.abs(dy)*k*.2:0)]}}));
const sx=x=>(x-V.x)*V.s+W/2,sy=y=>(y-V.y)*V.s+H/2,draw=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;paint()})};
let off=0,fit=null;/* off: how much of the map is scrolled out of view; fit: redraws the current view after a resize or scroll */
function size(){const r=$('map').getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr}
/* theme: follows the device until the visitor picks one */
let K={};const dk=matchMedia('(prefers-color-scheme:dark)'),root=document.documentElement;
function ink(){const s=getComputedStyle(root);'sea land edge halo ink dot dot2 dotoff pick flight train coach car unknown'.split(' ').forEach(k=>K[k]=s.getPropertyValue('--'+k).trim());K.road=K.unknown;K.dark=(root.dataset.theme||(dk.matches?'dark':'light'))==='dark';document.querySelector('meta[name=theme-color]').content=s.getPropertyValue('--bg').trim();
 $('theme').replaceChildren(...['Light','Dark'].map(n=>{const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-pressed',(n==='Dark')===K.dark);b.onclick=()=>{root.dataset.theme=n.toLowerCase();try{localStorage.setItem('travel-theme',n.toLowerCase())}catch(e){}ink();draw();$('theme').children[n==='Dark'?1:0].focus({preventScroll:true})};return b}))}
dk.addEventListener('change',()=>{ink();draw()});
const hub=c=>c.n==='London'||c.n==='Mumbai';
let prog=1; /* how much of the picked trip is drawn */
function paint(){const T=()=>cx.setTransform(V.s*dpr,0,0,V.s*dpr,(W/2-V.x*V.s)*dpr,(H/2-V.y*V.s)*dpr),I=()=>cx.setTransform(dpr,0,0,dpr,0,0),px=1/V.s;
 I();cx.globalAlpha=1;cx.setLineDash([]);cx.fillStyle=K.sea;cx.fillRect(0,0,W,H);T();cx.lineJoin=cx.lineCap='round';cx.fillStyle=K.land;cx.strokeStyle=K.edge;cx.lineWidth=.8*px;
 if(V.s>3000){cx.save();const o=new Path2D();o.rect(0,0,1,1);box.forEach(b=>o.rect(b[0],b[1],b[2]-b[0],b[3]-b[1]));cx.clip(o,'evenodd');cx.fill(gW,'evenodd');cx.stroke(gW);cx.restore();cx.save();cx.beginPath();box.forEach(b=>cx.rect(b[0],b[1],b[2]-b[0],b[3]-b[1]));cx.clip();cx.fill(gD,'evenodd');cx.restore();cx.save();cx.beginPath();box.forEach(b=>cx.rect(b[0]+px,b[1]+px,b[2]-b[0]-2*px,b[3]-b[1]-2*px));cx.clip();cx.stroke(gD);cx.restore()}else{cx.fill(gW,'evenodd');cx.stroke(gW)}
 const ids=shown(),lit=new Set(),leg=(l,al,w,u=1)=>{cx.globalAlpha=al;cx.strokeStyle=K[l.m];cx.lineWidth=w*px;cx.setLineDash(MD[l.m][2].map(v=>v*px*w/2));cx.beginPath();cx.moveTo(l.a.X,l.a.Y);if(u>=1)cx.quadraticCurveTo(l.q[0],l.q[1],l.b.X,l.b.Y);else{const q0=[l.a.X+(l.q[0]-l.a.X)*u,l.a.Y+(l.q[1]-l.a.Y)*u],q1=[l.q[0]+(l.b.X-l.q[0])*u,l.q[1]+(l.b.Y-l.q[1])*u];cx.quadraticCurveTo(q0[0],q0[1],q0[0]+(q1[0]-q0[0])*u,q0[1]+(q1[1]-q0[1])*u)}cx.stroke()};
 if(S.t<0)for(const i of ids)for(const l of LG[i]){leg(l,.72,1.7);lit.add(l.a);lit.add(l.b)}
 else{for(const i of ids)if(i!==S.t&&(!S.play||i<S.t))for(const l of LG[i]){leg(l,K.dark?.16:.22,1.2);if(S.play){lit.add(l.a);lit.add(l.b)}}
  const L=LG[S.t],u=prog*L.length;L.forEach((l,j)=>{if(u>j){leg(l,1,3,Math.min(1,u-j));lit.add(l.a);if(u>=j+1)lit.add(l.b)}})}
 if(S.t<0&&!S.y)D.cities.forEach(c=>lit.add(c));
 cx.setLineDash([]);I();cx.globalAlpha=1;hit=[];const cur=S.t>=0?new Set(LG[S.t].flatMap(l=>[l.a,l.b])):null,ord=[...lit].sort((a,b)=>(cur?cur.has(b)-cur.has(a):0)||hub(b)-hub(a)||a.k-b.k||b.v-a.v);
 for(const c of ord.slice().reverse()){const x=sx(c.X),y=sy(c.Y);if(x<-9||y<-9||x>W+9||y>H+9)continue;const on=!cur||cur.has(c),r=(c.k===1?3.9:2.7)*(on?1:.7);cx.beginPath();cx.arc(x,y,r,0,7);cx.fillStyle=!on?K.dotoff:cur?K.pick:c.k===1?K.dot:K.dot2;cx.fill();cx.lineWidth=1.5;cx.strokeStyle=K.sea;cx.stroke();hit.push([x,y,r,c])}
 cx.font='600 13px Overpass,system-ui,sans-serif';cx.textBaseline='middle';const lg=$('leg'),bx=[[0,off,Math.min(W-70,$('capt').parentNode.offsetWidth+26),$('capt').parentNode.offsetHeight+18],[W-62,off,62,S.t<0?112:162],[lg.offsetLeft,lg.offsetTop-2,lg.offsetWidth,lg.offsetHeight+6]];const fx=bx.length;for(const h of hit)bx.push([h[0]-3,h[1]-3,6,6]);const fy=bx.length;
 for(const c of ord){if(cur&&!cur.has(c))continue;if(c.k===2&&!cur&&V.s<14000)continue;const x=sx(c.X),y=sy(c.Y);if(x<0||x>W||y<off+6||y>H-6)continue;const w=cx.measureText(c.n).width;
  for(const[ox,oy]of hub(c)?[[-9-w,1],[9,1]]:[[9,1],[-9-w,1],[-w/2,-14],[-w/2,16]]){const b=[x+ox-2,y+oy-8,w+4,16];if(b[0]<3||b[0]+b[2]>W-3||b[1]<off+2||b[1]+16>H-2||bx.some((q,n)=>!(hub(c)&&n>=fx&&n<fy)&&b[0]<q[0]+q[2]&&q[0]<b[0]+b[2]&&b[1]<q[1]+q[3]&&q[1]<b[1]+b[3]))continue;bx.push(b);cx.lineWidth=4;cx.strokeStyle=K.halo;cx.strokeText(c.n,x+ox,y+oy);cx.fillStyle=K.ink;cx.fillText(c.n,x+ox,y+oy);break}}}
function view(p,pad){let b=[9,9,-9,-9];p.forEach(q=>{b=[Math.min(b[0],q[0]),Math.min(b[1],q[1]),Math.max(b[2],q[0]),Math.max(b[3],q[1])]});const t=off+Math.max(56,$('capt').parentNode.offsetHeight+26);pad=Math.max(pad,20);const pb=Math.max(pad,$('leg').offsetHeight+24),w=Math.max(b[2]-b[0],.0009),h=Math.max(b[3]-b[1],.0009),s=Math.min((W-2*pad)/w,(H-t-pb)/h,70000);return{s,x:(b[0]+b[2])/2,y:(b[1]+b[3])/2-(t-pb)/2/s}}
function ease(to,ms=850,f){cancelAnimationFrame(an);if(calm||document.hidden){V=to;prog=1;paint();f&&f();return}const a={...V},t0=performance.now(),k=()=>{const u=Math.min(1,(performance.now()-t0)/ms),e=u<.5?4*u**3:1-(-2*u+2)**3/2;V={x:a.x+(to.x-a.x)*e,y:a.y+(to.y-a.y)*e,s:a.s*(to.s/a.s)**e};paint();u<1?an=requestAnimationFrame(k):f&&f()};k()}
const pts=i=>LG[i].flatMap(l=>[[l.a.X,l.a.Y],[l.b.X,l.b.Y],[(l.a.X+2*l.q[0]+l.b.X)/4,(l.a.Y+2*l.q[1]+l.b.Y)/4]]);
function cap(){if(S.t<0){$('capt').textContent=S.y||'2021–2026';const n=shown().reduce((s,i)=>s+D.trips[i].k,0);$('caps').textContent=n+' trips, pick one to see its route';return}const t=D.trips[S.t];$('capt').textContent=t.t;$('caps').textContent=[when(t)+' '+t.y,meta(t)].filter(Boolean).join(', ').replace(', By ',', by ').replace(', Day',', day').replace(', Transport',', transport')}
function home(ms){area(0);cap();prog=1;fit=()=>view(shown().flatMap(pts),34);ease(fit(),ms)}
function clear(){S.t=-1;mark();home()}
let busy=false;
function pick(i,f){S.t=i;area(-1);mark();cap();prog=calm?1:0;busy=true;fit=()=>view(pts(i),54);ease(fit(),700,()=>{if(calm){busy=false;paint();f&&f();return}const t0=performance.now(),ms=Math.min(1500,420*LG[i].length+250),k=()=>{if(S.t!==i)return;prog=Math.min(1,(performance.now()-t0)/ms);paint();if(prog<1)an=requestAnimationFrame(k);else{busy=false;f&&f()}};k()})}
/* play */
let to=0;const label=(a,b)=>{$('play').textContent=S.play?a?`Stop (${a} of ${b})`:'Stop':small()?'Play trips':'Play every trip'};
function stop(){S.play=false;clearTimeout(to);label()}
function next(l,j){if(!S.play)return;if(j>=l.length){stop();clear();return}label(j+1,l.length);pick(l[j],()=>{to=setTimeout(()=>next(l,j+1),calm?1400:650)})}
$('play').onclick=()=>{if(S.play){stop();clear();return}S.play=true;label();next(shown(),0)};label();
const AR=[['All',null],['UK',[50,-7,56.6,2]],['Europe',[35.5,-10.5,55,29.5]],['India',[8.5,70.5,33,80.5]]];
function area(n){[...$('views').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n))}
$('views').replaceChildren(...AR.map((v,n)=>chip(v[0],n===0,()=>{stop();S.t=-1;mark();cap();prog=1;if(!v[1])return home();area(n);fit=()=>view([[X(v[1][1]),Y(v[1][0])],[X(v[1][3]),Y(v[1][2])]],12);ease(fit())})));
$('zx').onclick=()=>{stop();clear();$('zi').focus({preventScroll:true})};
/* pointer */
const free=()=>{cancelAnimationFrame(an);busy=false;fit=null;prog=1;area(-1)},zoom=(k,x=W/2,y=(H+off)/2)=>{free();const s=Math.max(Math.min(W,H)*1.1,Math.min(160000,V.s*k)),wx=V.x+(x-W/2)/V.s,wy=V.y+(y-H/2)/V.s;V={s,x:wx-(x-W/2)/s,y:wy-(y-H/2)/s};draw()};$('zi').onclick=()=>{stop();zoom(1.8)};$('zo').onclick=()=>{stop();zoom(1/1.8)};
let ht=0;const hint=t=>{$('hint').textContent=t;$('hint').classList.add('on');clearTimeout(ht);ht=setTimeout(()=>$('hint').classList.remove('on'),1500)},P=new Map();let mv=0;
cv.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();stop();const r=cv.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.008),e.clientX-r.left,e.clientY-r.top)}else hint('Hold Ctrl or ⌘ and scroll to zoom')},{passive:false});
cv.onpointerdown=e=>{P.set(e.pointerId,[e.clientX,e.clientY]);mv=0;if(e.pointerType==='mouse'){cv.setPointerCapture(e.pointerId);cv.classList.add('drag')}};
cv.onpointermove=e=>{const o=P.get(e.pointerId);if(!o){if(e.pointerType==='mouse')tip(e);return}const dx=e.clientX-o[0],dy=e.clientY-o[1];mv+=Math.abs(dx)+Math.abs(dy);if(P.size===2){const q=[...P.entries()].find(x=>x[0]!==e.pointerId)[1],r=cv.getBoundingClientRect(),a=Math.hypot(o[0]-q[0],o[1]-q[1]),b=Math.hypot(e.clientX-q[0],e.clientY-q[1]);V={...V,x:V.x-dx/2/V.s,y:V.y-dy/2/V.s};stop();zoom(b/Math.max(a,1),(e.clientX+q[0])/2-r.left,(e.clientY+q[1])/2-r.top)}else if(mv>4){stop();free();V={...V,x:V.x-dx/V.s,y:V.y-(e.pointerType==='mouse'?dy/V.s:0)};$('tip').classList.remove('on');draw()}P.set(e.pointerId,[e.clientX,e.clientY])};
const up=e=>{if(P.has(e.pointerId)&&e.type==='pointerup'&&mv<8)tip(e);P.delete(e.pointerId);cv.classList.remove('drag')};cv.onpointerup=up;cv.onpointercancel=up;cv.onpointerleave=e=>{if(e.pointerType==='mouse')$('tip').classList.remove('on')};
function tip(e){const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let b=null,m=e.pointerType==='mouse'?12:24;for(const h of hit){const d=Math.hypot(h[0]-x,h[1]-y)-h[2];if(d<m){m=d;b=h}}const t=$('tip');if(!b){t.classList.remove('on');return}const c=b[3];t.innerHTML=`<b>${esc(c.n)}</b>${CC[c.c]}<br>${hub(c)?'Most trips start here':'First trip in '+c.f}`;t.classList.add('on');t.style.left=Math.max(8,Math.min(W-t.offsetWidth-8,b[0]+12))+'px';t.style.top=(b[1]>H/2?b[1]-t.offsetHeight-10:b[1]+12)+'px'}
addEventListener('keydown',e=>{if(e.key==='Escape'){stop();clear()}});
/* layout: refit when the map changes size, and when it is partly scrolled away on phones */
const hh=()=>root.style.setProperty('--hh',document.querySelector('.top').offsetHeight+'px');
function refit(ms=350){if(!fit)return;if(busy){clearTimeout(rf);rf=setTimeout(()=>refit(ms),200);return}prog=1;ease(fit(),ms)}
let rf=0;
new ResizeObserver(()=>{const r=$('map').getBoundingClientRect();if(Math.abs(r.width-W)<1&&Math.abs(r.height-H)<1)return;hh();size();label();scrolled();if(fit&&!busy){V=fit();prog=1}paint()}).observe($('map'));
function scrolled(){const o=small()?Math.max(0,Math.round(-$('map').getBoundingClientRect().top)):0;if(o===off)return;off=Math.min(o,Math.max(0,H-120));$('map').style.setProperty('--off',off+'px');draw();clearTimeout(rf);rf=setTimeout(refit,130)}
addEventListener('scroll',scrolled,{passive:true});
hh();ink();size();years();board();cap();fit=()=>view(shown().flatMap(pts),34);V=fit();paint();document.fonts&&document.fonts.ready.then(()=>{hh();draw()});
window.__t={S,pick,clear,get V(){return V},paint,set prog(v){prog=v}};
