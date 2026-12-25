{
const $=i=>document.getElementById(i),cv=$('cv'),g=cv.getContext('2d'),PM=44; // pixels per metre
const money=n=>'$'+Math.round(n).toLocaleString('en-US');
// ---------- Save data: this browser, plus the player's private cloud copy when signed in ----------
const PREVIEW=!!self.PREVIEW,KEY=PREVIEW?'redline-garage-preview':'redline-alley-v1';
const stock=id=>({...lookOf(id,{paint:CAR[id].col})});
const fresh=()=>({v:1,t:0,races:0,wins:0,cash:PREVIEW?60000:2000,cur:'tofu',v2:1,inv:[],eng:[],won:[],cr:[2,1,0],coup:0,cars:{tofu:{parts:{},tune:{},look:stock('tofu')}},beat:0,best:{},snd:1,man:0});
const num=(x,a,b,d)=>typeof x==='number'&&isFinite(x)?clamp(x,a,b):d,hex=(x,d)=>/^#[0-9a-f]{6}$/i.test(x)?x:d;
function lk(id,k,nw){const d=stock(id),l={paint:hex(k.paint,d.paint),rim:hex(k.rim,d.rim),scol:hex(k.scol,d.scol)};if(!nw&&id==='tofu'&&!k.wheel&&!k.stripe)return d;
 for(const q in SLOTS)l[q]=num(k[q],0,SLOTS[q][1].length-1,nw||q==='dash'?d[q]:0)|0;return l}
function clean(o){const s=fresh();if(!o||typeof o!=='object')return s;
 s.t=num(o.t,0,1e15,0);s.races=num(o.races,0,1e7,0);s.wins=num(o.wins,0,1e7,0);s.cash=num(o.cash,0,1e10,0);s.beat=num(o.beat,0,20,0)|0;s.snd=o.snd?1:0;s.man=o.man?1:0;
 const nw=!!o.v2;if(nw){s.inv=[...new Set((Array.isArray(o.inv)?o.inv:[]).filter(x=>typeof x==='string'&&Object.hasOwn(ITEM,x)))];s.cr=[0,1,2].map(i=>num(o.cr&&o.cr[i],0,9999,0)|0);s.coup=num(o.coup,0,999,0)|0;
  const ep=p=>Object.fromEntries(EPARTS.map(k=>[k,num(p&&p[k],0,4,0)|0]));s.eng=(Array.isArray(o.eng)?o.eng:[]).filter(e=>e&&typeof e.t==='string'&&Object.hasOwn(ENG,e.t)).slice(0,200).map(e=>({t:e.t,p:ep(e.p)}));s.won=(Array.isArray(o.won)?o.won:[]).filter(e=>typeof e==='string'&&Object.hasOwn(ENG,e))}
 else s.cr=[2+s.beat,1+(s.beat/5|0),s.beat>10?1:0]; // garages from before crates get a welcome stack
 for(const d of [201,402,804])if(o.best&&o.best[d])s.best[d]=num(o.best[d],1,99,99);
 for(const c of CARS){const q=o.cars&&o.cars[c.id];if(!q)continue;const k=q.look||{},n=(x,m)=>num(x,0,m,0)|0,u=q.tune||{};
  s.cars[c.id]={parts:Object.fromEntries(PARTS.map(p=>[p.id,n(q.parts&&q.parts[p.id],4)])),
   tune:{...(u.fd?{fd:num(u.fd,1.8,5.6,c.fd)}:{}),...(Array.isArray(u.g)&&u.g.length===c.gears?{g:u.g.map((x,i)=>num(x,.5,4.5,RAT[c.gears][i]))}:{})},
   look:lk(c.id,k,nw),...(typeof q.eng==='string'&&Object.hasOwn(ENG,q.eng)&&q.eng!=='car.'+c.id?{eng:q.eng}:{})}}
 s.cur=s.cars[o.cur]?o.cur:'tofu';return s}
let S=fresh(),cloud=null,busy=false,dirty=false;
try{S=clean(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
{const h=self.claude&&claude.hot&&claude.hot.data;if(h&&h.S&&h.S.t>S.t)S=clean(h.S)}
try{claude.hot.snapshot(()=>({S}))}catch(e){}
const ahead=(a,b)=>a.races!==b.races?a.races>b.races:a.t>b.t;
async function push(){if(!cloud||busy){dirty=true;return}busy=true;dirty=false;try{await cloud.set(JSON.parse(JSON.stringify(S)))}catch(e){}busy=false;if(dirty)setTimeout(push,800)}
function save(){S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}push()}
(async()=>{if(PREVIEW)return;try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 const doc=db.doc('data/users/'+id+'/save');
 doc.onSnapshot(sn=>{if(sn.metadata&&sn.metadata.fromCache)return;
  const r=sn.exists?clean(sn.data()):null;
  if(r&&ahead(r,S)){if(race)return;S=r;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}offers=null;render()}
  const first=!cloud;cloud=doc;if(first&&S.t&&(!r||ahead(S,r)))push()},()=>{})}catch(e){}})();
const own=()=>S.cars[S.cur],kitOf=l=>l.kit||0,mySpec=(l=own().look,p=own().parts)=>spec(S.cur,p,own().tune,kitOf(l),l.fit,own().eng);

// ---------- Sound ----------
let ac,snd={};
function audio(){if(!S.snd)return;try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();
  const out=ac.createGain();out.gain.value=.5;out.connect(ac.destination);snd.out=out;
  const lp=ac.createBiquadFilter();lp.type='lowpass';const eg=ac.createGain();eg.gain.value=0;lp.connect(eg);eg.connect(out);
  const a=ac.createOscillator(),b=ac.createOscillator();a.type='sawtooth';b.type='square';const bg=ac.createGain();bg.gain.value=.5;a.connect(lp);b.connect(bg);bg.connect(lp);a.start();b.start();
  const nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;snd.nb=nb;
  const ns=ac.createBufferSource();ns.buffer=nb;ns.loop=true;const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=900;bp.Q.value=3;const tg=ac.createGain();tg.gain.value=0;ns.connect(bp);bp.connect(tg);tg.connect(out);ns.start();
  Object.assign(snd,{lp,eg,a,b,bg,tg,bp})}
 if(ac.state!=='running')ac.resume().catch(()=>{})}catch(e){}}
const beep=(f,d=.12,v=.18,ty='square')=>{if(!ac||!S.snd)return;const o=ac.createOscillator(),q=ac.createGain(),t=ac.currentTime;o.type=ty;o.frequency.value=f;q.gain.setValueAtTime(v,t);q.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(q);q.connect(snd.out);o.start();o.stop(t+d)};
const hiss=(f,d=.2,v=.2)=>{if(!ac||!S.snd)return;const s=ac.createBufferSource(),b=ac.createBiquadFilter(),q=ac.createGain(),t=ac.currentTime;s.buffer=snd.nb;b.type='bandpass';b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(f*.4,t+d);q.gain.setValueAtTime(v,t);q.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b);b.connect(q);q.connect(snd.out);s.start();s.stop(t+d)};
// How each layout sounds: firing order, low rumble (pitch, loudness), brightness
const VOICE={i4:[2,.5,.5,1.1],i4t:[2,.5,.55,.95],f4t:[2,.25,.95,.75],i6:[3,.5,.45,1.15],i6t:[3,.5,.55,.9],v8:[4,.125,1,.6],bb:[4,.125,1.3,.45],v10:[5,.5,.4,1.35],v12:[6,.5,.35,1.5],ro:[3,.333,.75,1.5],jet:[9,.11,.3,2]};
function voice(kind,rpm,gas,t){const v=VOICE[kind],f=rpm/60*v[0];snd.a.frequency.setTargetAtTime(f,t,.015);snd.b.frequency.setTargetAtTime(f*v[1],t,.015);snd.bg.gain.setTargetAtTime(v[2]*.9,t,.03);snd.lp.frequency.setTargetAtTime((350+gas*1500+rpm*.12)*v[3],t,.03)}
// a short rev, to hear an engine in the garage
function rev(E){if(!ac||!S.snd||!snd.eg||race)return;const t=ac.currentTime;snd.eg.gain.cancelScheduledValues(t);[[0,.15,.12],[.12,.95,.2],[.45,.5,.14],[.6,1,.2],[.95,.2,.05]].forEach(([d,x,v])=>{voice(E.kind,E.red*x,x>.6?1:.2,t+d);snd.eg.gain.setTargetAtTime(v,t+d,.05)});snd.eg.gain.setTargetAtTime(0,t+1.3,.1)}
function engineSound(r){if(!ac||!snd.eg)return;const t=ac.currentTime,on=r&&S.snd;snd.eg.gain.setTargetAtTime(on?.07+.12*(r.shiftLeft>0?0:r.gas):0,t,.03);
 if(!r){snd.tg.gain.setTargetAtTime(0,t,.05);return}voice(r.s.kind,r.rpm,r.gas,t);
 snd.bp.Q.value=r.wet?9:4;snd.bp.frequency.setTargetAtTime(880+240*Math.sin(t*9)+Math.random()*160,t,.03);
 snd.tg.gain.setTargetAtTime(on&&r.spinning&&r.gear?clamp(r.slip*.4,0,.4):0,t,.04)}

// ---------- Garage panels ----------
let tab='race',race=null,offers=null;
const TABS=[['race','Race'],['tune','Tune'],['paint','Style'],['crates','Crates'],['cars','Cars']];
const say=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>t.classList.remove('on'),1800)};
const memo={};const est=(s,d,k)=>memo[k+d]??(memo[k+d]=estimate(s,d));
const myEst=(d,l=own().look,p=own().parts)=>est(mySpec(l,p),d,JSON.stringify([S.cur,own().eng,p,own().tune,kitOf(l),l.fit]));
function makeOffers(){const me=myEst(402,{...own().look,kit:0}).t,pick=(lo,hi)=>{let b=null;for(let i=0;i<9;i++){const c=CARS[Math.random()*CARS.length|0],l=Math.random()*4,sk=.45+Math.random()*.5;const e=estimate(spec(c.id,lv(l)),402,sk).t+.6-.4*sk,w=me+.35+lo+Math.random()*(hi-lo),q=Math.abs(e-w);if(!b||q<b.q)b={q,id:c.id,l,sk,e}}
  const names=['Rook','Tansy','Gumball','Osk','Pepper','Slim','Moth','Juke','Bishop','Tarmac Tim','Lulu','Kestrel'],pal=['#ffe600','#ff1f3d','#00e0c0','#2f7bff','#f4f4ff','#7a3cff','#ff5fd8','#1d1a28'];
  return{name:names[Math.random()*names.length|0],car:b.id,lv:b.l,sk:b.sk,e:b.e,look:{paint:pal[Math.random()*8|0],scol:pal[Math.random()*8|0],...Object.fromEntries(['wing','wheel','stripe','kit','hood','glow','low'].map(q=>[q,Math.random()<.65?Math.random()*SLOTS[q][1].length|0:0]))}}};
 const base=150+45*Math.max(1,18-me)**2;offers=[['Easy',.5,1.1,.7],['Even',-.05,.4,1.2],['Hard',-.6,-.15,2.2]].map(([k,a,b,m])=>({...pick(a,b),kind:k,cash:Math.round(base*m/50)*50}))}
const rivalSpec=(car,l,v)=>spec(car,lv(l,v>1?Math.ceil(l/1.5):0));
const P={
race(){if(!offers)makeOffers();const v=Math.min(3,S.beat/5|0),V=VENUES[v];
 return`<h2>${S.beat>=20?'You run this town':V.name}</h2><p>${S.beat>=20?'All 20 rivals beaten. Rematches still pay.':V.label+' ladder. Beat the boss to open the next strip.'}</p>`+
 (S.beat<20?ladder(v):'')+
 `<h3>Street races</h3><p>Quarter mile against whoever shows up. Good for cash.</p>`+offers.map((o,i)=>`<div class="row"><div><b>${o.kind}: ${o.name}</b><small>${CAR[o.car].name}, runs about ${o.e.toFixed(1)}s</small></div><button data-a="street" data-i="${i}">${money(o.cash)}</button></div>`).join('')+
 `<h3>Practice</h3><div class="opt">${[[201,'Eighth'],[402,'Quarter'],[804,'Half mile']].map(([d,n])=>`<button data-a="solo" data-i="${d}">${n}${S.best[d]?`<small>Best ${S.best[d].toFixed(2)}s</small>`:''}</button>`).join('')}</div>`+
 `<h3>Shifting</h3><div class="opt"><button data-a="man" data-i="0" aria-pressed="${!S.man}">Auto clutch</button><button data-a="man" data-i="1" aria-pressed="${!!S.man}">Manual clutch</button></div><p style="margin-top:8px">${S.man?'Hold the clutch for every shift. Hold it at the line, pick first, then release on green.':'You pick the gears and the clutch is handled for you.'}</p>`+
 VENUES.slice(0,Math.min(4,S.beat/5|0)).map((_,i)=>`<h3>${VENUES[i].name} rematches</h3>`+ladder(i)).join('')},
tune(){const c=CAR[S.cur],T=own().tune,gs=T.g||RAT[c.gears];return`<h2>Dyno and gearing</h2><p>Short gears (higher numbers) launch harder. Long gears save a shift before the line.</p><canvas id="dyno"></canvas><div class="est"><span>Best possible<br>quarter mile</span><b id="et"></b></div>`+
 `<div class="sl"><label for="g-fd">Final</label><input type="range" id="g-fd" min="1.8" max="5.6" step=".05" value="${T.fd||c.fd}"><output id="o-fd"></output></div>`+gs.map((x,i)=>`<div class="sl"><label for="g-${i}">Gear ${i+1}</label><input type="range" id="g-${i}" min="${(RAT[c.gears][i]*.7).toFixed(2)}" max="${(RAT[c.gears][i]*1.3).toFixed(2)}" step=".01" value="${x}"><output id="o-${i}"></output></div>`).join('')+
 `<div class="opt" style="margin-top:14px"><button class="go" data-a="auto">Tune it for me</button><button data-a="stock">Reset to stock</button></div>`},
cars(){return`<h2>Cars</h2><p>${Object.keys(S.cars).length} of ${CARS.length} owned</p>`+CARS.map(c=>{const o=S.cars[c.id];return`<div class="row cars"><div><canvas width="230" height="100" data-car="${c.id}"></canvas><b>${c.name}</b><small>${c.tag}. ${c.hp} hp, ${c.drv==='AWD'?'all-wheel':c.drv==='FWD'?'front-wheel':'rear-wheel'} drive</small></div>${o?`<button data-a="use" data-i="${c.id}" ${S.cur===c.id?'disabled':''}>${S.cur===c.id?'Driving':'Drive'}</button>`:`<button data-a="car" data-i="${c.id}" class="${S.cash>=c.price?'go':''}" ${S.cash<c.price?'disabled':''}>${money(c.price)}</button>`}</div>`}).join('')}};
// ---------- Style shop and crates ----------
let cat='paint',tryOn=null;
const has=x=>x.r===0||x.s==='dash'&&(DASHDEF[S.cur]||0)===x.i||S.inv.includes(x.id),curLook=()=>tryOn?{...own().look,[tryOn.s]:tryOn.i}:own().look;
const CR=[{n:'Street crate',c:800,o:[62,28,9,1],d:'Everyday mods'},{n:'Tuner crate',c:4000,o:[25,45,24,6],d:'At least one Rare or better'},{n:'Legend crate',c:15000,o:[0,35,45,20],d:'At least one Epic or better'}];
const tile=(x,on)=>`<button class="tile ${has(x)?'':'no'}" style="--c:${RC[x.r]}" data-a="item" data-i="${x.id}" aria-pressed="${on}"><canvas width="252" height="120" data-item="${x.id}"></canvas>${x.name}<small>${has(x)?(x.r?RAR[x.r]:'Free'):RAR[x.r]+', in crates'}</small></button>`;
function thumb(c,x,full){const q=c.getContext('2d');q.imageSmoothingEnabled=false;q.clearRect(0,0,c.width,c.height);const k=own().look,id=S.cur,t=1200;
 q.fillStyle='#3a3e4a';q.fillRect(0,0,252,120);q.fillStyle='#262830';q.fillRect(0,92,252,28);
 if(x.s==='wheel'){const w=wheelSprite(14.5,x.i,k.rim==='#4a4a5c'?'#dfe2f0':k.rim,0);q.drawImage(w,76,8,100,100);return}
 if(x.s==='dash'){const o=dashLayout(400,150,false,false),z=mk(400,150);drawDash(z.getContext('2d'),o,x.i,{t:0,dt:1,rpm:5200,needle:5200,max:8000,red:7200,shiftAt:7000,mph:64,mmax:140,gear:3,gears:5,press:0,in:{},shake:0});q.drawImage(z,64,0,272,130,0,0,252,120);return}
 if(x.s==='smoke'){for(let i=0;i<46;i++){q.globalAlpha=.85;q.fillStyle=smokeCol(x.i,i*160);const z=10+hash(i)*22;q.fillRect(20+hash(i+7)*180|0,100-z-hash(i+3)*60|0,z|0,z|0)}q.globalAlpha=1;return}
 if(x.s==='flame'){for(let i=0;i<40;i++){const f=i/40,z=30*(1-f)+4;q.fillStyle=f<.4?mix(FLAMEC[x.i],'#ffffff',.6-f):FLAMEC[x.i];q.fillRect(200-f*170-z/2|0,60+Math.sin(i*1.7)*f*20-z/2|0,z|0,z|0)}return}
 drawCar(q,id,{...k,[x.s]:x.i},126-ART[id].len/2,id==='van'?112:110,{t,shadow:x.s!=='glow'})}
const PRICE=[0,1500,5000,14000,40000];
const drawTiles=r=>r.querySelectorAll('[data-item]').forEach(c=>thumb(c,ITEM[c.dataset.item]));
P.paint=()=>{const k=own().look,C=['#f4f4ff','#ffe600','#ff9a00','#ff5a0a','#ff1f3d','#ff2ea6','#ff8ad0','#b01fe0','#6a35ff','#2f5bff','#1fa8ff','#00e0e0','#00d890','#6aff2e','#8a92b8','#1d1a28'];
 const sw=(f,a,l)=>`<h3>${l}</h3><div class="sw">${a.map(c=>`<button data-a="look" data-f="${f}" data-i="${c}" style="background:${c}" aria-label="Color ${c}" aria-pressed="${k[f]===c}"></button>`).join('')}<input type="color" id="c-${f}" value="${k[f]}" aria-label="Any color"></div>`;
 const chips=[['paint','Colors'],...Object.entries(SLOTS).filter(([s])=>s!=='fit').map(([s,[n]])=>[s,n])];
 const list=cat==='paint'?[]:ITEMS.filter(x=>x.s===cat),n=ITEMS.filter(x=>x.r).length;
 return`<div class="chips">${chips.map(([s,n])=>`<button data-a="cat" data-i="${s}" aria-pressed="${cat===s}">${n}</button>`).join('')}</div>`+
 (cat==='paint'?`<h2>Colors</h2><p>Free. The last swatch in each row picks any color you like.</p>`+sw('paint',C,'Body')+sw('scol',[...C].reverse(),'Decals and trim')+sw('rim',['#dfe2f0','#4a4a5c','#ffd83a','#ffffff','#ff1f3d','#2f7bff','#00f0c0','#ff2ea6','#ff8a1f','#1d1a28','#6aff2e'],'Wheels')
 :`<h2>${SLOTS[cat][0]}</h2><p>${tryOn?ITEM[tryOn.id].name+' is just a preview. Win it from a crate to keep it.':'Items work on every car you own. Tap a locked one to try it on.'}</p><div class="tiles">${list.map(x=>tile(x,(tryOn&&tryOn.s===cat?tryOn.i:k[cat])===x.i)).join('')}</div>`)+
 `<p style="margin-top:16px">${S.inv.length} of ${n} crate items collected</p>`};
P.crates=()=>{const n=ITEMS.filter(x=>x.r).length;return`<h2>Crates</h2><p>Three drops each, never a duplicate. ${S.inv.length} of ${n} items collected.</p>`+CR.map((c,i)=>`<div class="crate"><canvas width="92" height="66" data-crate="${i}"></canvas><div><b>${c.n}</b><small>${c.d}</small><div class="odds">${c.o.map((o,j)=>`<i style="width:${o}%;background:${RC[j+1]}"></i>`).join('')}</div><small>${c.o.map((o,j)=>o?`<span style="color:${RC[j+1]}">${RAR[j+1]} ${o}%</span>`:'').filter(Boolean).join(' ')}</small></div><div class="opt">${S.cr[i]?`<button class="go" data-a="open" data-i="${i}">Open (${S.cr[i]})</button>`:''}<button data-a="crate" data-i="${i}" ${S.cash<c.c?'disabled':''}>${money(c.c)}</button></div></div>`).join('')+
 `<h3>Win them</h3><p>Every rival you beat for the first time drops a crate. Bosses drop better ones, and so does winning a Hard street race. Epic and Legendary drops can be engines. Crates only ever cost race winnings.</p>${S.coup?`<p>You have ${S.coup} part ${S.coup>1?'coupons':'coupon'} to spend in Parts.</p>`:''}`};
const COUP=6000;
function roll(k){const c=CR[k],got=[],min=[0,2,3][k];
 for(let i=0;i<3;i++){let q=Math.random()*100,r=1;for(const o of c.o){if(q<o)break;q-=o;r++}r=Math.min(r,4);
  if(i===2&&min&&!got.some(g=>g.r>=min))r=Math.max(r,min);
  const free=z=>ITEMS.filter(x=>x.r===z&&!S.inv.includes(x.id)),must=i===2&&min&&!got.some(g=>g.x&&g.r>=min);
  if(!must&&Math.random()<.2){if(r>1&&Math.random()<.5){S.coup++;got.push({r,name:'Part coupon',d:'One upgrade up to '+money(COUP),coup:1})}else{const m=Math.round(c.c*[.3,.6,1.2,3][r-1]/50)*50;S.cash+=m;got.push({r,name:money(m),d:'Cash',cash:1})}continue}
  const en=r>=3&&ENGINES.find(e=>e.r===r&&!S.won.includes(e.id));if(en&&Math.random()<.18){S.won.push(en.id);S.eng.push({t:en.id,p:{}});got.push({r,e:en,name:en.name,d:RAR[r]+' engine'});continue}
  let z=r,p=free(z);while(!p.length&&z<4)p=free(++z);if(!p.length){z=r;while(!p.length&&z>1)p=free(--z)}
  if(!p.length){const m=c.c;S.cash+=m;got.push({r,name:money(m),d:'Collection complete',cash:1});continue}
  const x=p[Math.random()*p.length|0];S.inv.push(x.id);got.push({r:x.r,x,name:x.name,d:RAR[x.r]+' '+SLOTS[x.s][0].toLowerCase()})}
 return got.sort((a,b)=>a.r-b.r)}
let box=null;const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function openCrate(k){if(!S.cr[k])return;S.cr[k]--;const got=roll(k);save();box={k,got,t0:performance.now(),stage:0,bits:[]};$('crate').hidden=false;$('cbox').innerHTML=`<h2>${CR[k].n}</h2><div class="opt"><button class="go" data-c="hit">Break it open</button></div>`;$('cbox').querySelector('button').focus()}
function reveal(){box.stage=1;box.t1=performance.now();const best=Math.max(...box.got.map(q=>q.r));hiss(900,.5,.4);beep(120,.3,.3);
 box.got.forEach((q,i)=>setTimeout(()=>beep([523,659,784,1047][q.r-1],.25,.18),500+i*260));if(best===4)[784,988,1175,1568].forEach((f,i)=>setTimeout(()=>beep(f,.3),1300+i*110));
 for(let i=0;i<(calm()?0:130);i++){const a=-Math.PI*Math.random(),v=80+Math.random()*260;box.bits.push({x:0,y:0,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:[RC[best],'#ffffff','#ff2e8e','#00f0c0'][i&3],z:2+Math.random()*3|0})}
 setTimeout(()=>{if(!box||box.stage!==1)return;box.stage=2;const n=S.cr[box.k];$('cbox').innerHTML=`<div id="cards">${box.got.map((q,i)=>`<div class="tile" style="--c:${RC[q.r]};animation-delay:${i*.26}s"><canvas width="252" height="120" ${q.x?`data-item="${q.x.id}"`:q.e?`data-eng="${q.e.id}"`:`data-cash="${q.coup?1:0}"`}></canvas><b>${q.name}</b><small>${q.d}</small>${q.x?`<button data-c="wear" data-i="${q.x.id}">Put it on</button>`:q.e?'<button data-c="eng">See it</button>':''}</div>`).join('')}</div><div class="opt">${n?`<button class="go" data-c="more">Open another (${n})</button>`:''}<button class="${n?'':'go'}" data-c="done">Done</button></div>`;
  drawTiles($('cbox'));$('cbox').querySelectorAll('[data-eng]').forEach(c=>engTile(c,ENG[c.dataset.eng]));$('cbox').querySelectorAll('[data-cash]').forEach(c=>{const q=c.getContext('2d');q.fillStyle='#2438e8';q.fillRect(0,0,252,120);if(c.dataset.cash==='1'){q.fillStyle='#ffe600';q.fillRect(50,30,152,60);q.fillStyle='#ff2e8e';q.fillRect(50,30,152,10);q.fillRect(50,80,152,10);for(let i=0;i<5;i++){q.fillStyle='#2438e8';q.fillRect(150,34+i*12,4,6)}word('PART',62,48,5,(x,y,z)=>{q.fillStyle='#1a1060';q.fillRect(x,y,z,z)})}else for(let i=0;i<4;i++){q.fillStyle='#00a878';q.fillRect(60+i*8,70-i*14,116,30);q.fillStyle='#3affb8';q.fillRect(62+i*8,72-i*14,112,24);q.fillStyle='#00a878';q.fillRect(108+i*8,74-i*14,20,20)}})},calm()?0:420)}
$('cbox').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const k=b.dataset.c;audio();
 if(k==='hit'){b.disabled=true;reveal()}if(k==='wear'){const x=ITEM[b.dataset.i];own().look[x.s]=x.i;save();b.textContent='On your car';b.disabled=true;hiss(2600,.15,.15)}
 if(k==='eng'){box=null;$('crate').hidden=true;bayFrom='car';go('bay',{eng:'s'+(S.eng.length-1)})}
 if(k==='more')openCrate(box.k);if(k==='done'){box=null;$('crate').hidden=true;render(1)}};
function drawBox(t){const c=$('ccv'),q=c.getContext('2d'),w=innerWidth,h=innerHeight,z=Math.max(2,Math.min(w/190,h/170)|0),W=Math.ceil(w/z),H=Math.ceil(h/z);if(c.width!==W||c.height!==H){c.width=W;c.height=H}
 const cy=H*.52|0,cx=W/2|0,best=Math.max(...box.got.map(g=>g.r)),col=box.stage?RC[best]:CRC[box.k][2],n=14;
 q.fillStyle='#1a2ed0';q.fillRect(0,0,W,H);q.fillStyle=box.stage?mix('#1a2ed0',col,.35):'#2440f0';for(let i=0;i<n;i++){const a=i/n*Math.PI*2+(calm()?0:t/5000);q.beginPath();q.moveTo(cx,cy);q.lineTo(cx+Math.cos(a)*W*2,cy+Math.sin(a)*W*2);q.lineTo(cx+Math.cos(a+.22)*W*2,cy+Math.sin(a+.22)*W*2);q.fill()}
 const e=(t-box.t0)/1000,sh=box.stage||calm()?0:Math.sin(t/28)*Math.max(0,Math.sin(e*3.2))*2.5;
 if(box.stage<2)drawCrate(q,cx-40+sh,cy-20-(box.stage?0:Math.abs(Math.sin(e*3.2))*4),box.k,box.stage?Math.min(1,(t-box.t1)/300):0);
 for(const b of box.bits){b.x+=b.vx/60;b.y+=b.vy/60;b.vy+=6;q.fillStyle=b.c;q.fillRect(cx+b.x|0,cy+b.y|0,b.z,b.z)}
 if(box.stage===1){q.globalAlpha=clamp(1-(t-box.t1)/260,0,1);q.fillStyle='#ffffff';q.fillRect(0,0,W,H);q.globalAlpha=1}}
const ladder=v=>VENUES[v].r.map((r,i)=>{const n=v*5+i,open=n<=S.beat;return`<div class="row ${n<S.beat?'done':''} ${open?'':'lock'}"><div><b>${i===4?'Boss: ':''}${r[0]}</b><small>${CAR[r[1]].name}</small></div><button data-a="ladder" data-i="${n}" class="${n===S.beat?'go':''}" ${open?'':'disabled'}>${open?money(n<S.beat?r[4]*.35:r[4]):'Locked'}</button></div>`}).join('');
function render(keep){if(race)return;ui();if(view!=='panel'){$('cash').textContent=money(S.cash);return}$('cash').textContent=money(S.cash);
 $('tabs').innerHTML=TABS.map(t=>`<button role="tab" data-t="${t[0]}" aria-selected="${tab===t[0]}">${t[1]}${t[0]==='crates'&&S.cr.some(x=>x)?`<span id="dot">${S.cr.reduce((a,b)=>a+b)}</span>`:''}</button>`).join('');
 const p=$('panel'),y=p.scrollTop,ch=p.querySelector('.chips'),cx=ch?ch.scrollLeft:0;p.innerHTML=P[tab]();p.scrollTop=keep?y:0;if(p.querySelector('.chips'))p.querySelector('.chips').scrollLeft=cx;
 $('plate').innerHTML=`<b>${CAR[S.cur].name}</b>${Math.round(mySpec().hp)} hp, ${S.wins} wins`;
 p.querySelectorAll('[data-car]').forEach(c=>{const id=c.dataset.car;drawCar(c.getContext('2d'),id,S.cars[id]?S.cars[id].look:stock(id),14,id==='van'?96:92)});drawTiles(p);
 p.querySelectorAll('[data-crate]').forEach(c=>drawCrate(c.getContext('2d'),6,4,+c.dataset.crate));
 if(tab==='tune')tuneRead()}
function tuneRead(){const s=mySpec(),c=CAR[S.cur];$('et').textContent=myEst(402).t.toFixed(2)+'s';$('o-fd').textContent=(own().tune.fd||c.fd).toFixed(2);
 s.ratios.forEach((G,i)=>$('o-'+i).textContent=Math.round(s.red/9.549/G*s.r*2.237)+' mph');
 const d=$('dyno'),q=devicePixelRatio||1,W=d.clientWidth,H=170;d.width=W*q;d.height=H*q;const x=d.getContext('2d');x.scale(q,q);x.font='19px "Jersey 20",monospace';
 const mx=Math.max(s.hp,s.nm*.7376)*1.12,X=r=>12+(r-1000)/(s.red-1000)*(W-24),Y=v=>H-24-v/mx*(H-48);
 x.fillStyle='#cdd8ff';for(let r=2000;r<s.red;r+=2000){x.fillStyle='#2438c8';x.fillRect(X(r),8,2,H-32);x.fillStyle='#cdd8ff';x.textAlign='center';x.fillText(r/1000+'k',X(r),H-7)}
 for(const [col,fn] of [['#00f0c0',r=>s.torque(r)*.7376],['#ffe600',r=>s.torque(r)*r/9.549/745.7]]){x.fillStyle=col;for(let r=1000;r<s.red;r+=(s.red-1000)/(W/3))x.fillRect(Math.round(X(r)),Math.round(Y(fn(r))),4,4)}
 x.textAlign='left';x.fillStyle='#ffe600';x.fillText(Math.round(s.hp)+' hp',14,20);x.fillStyle='#00f0c0';x.fillText(Math.round(s.nm*.7376)+' lb-ft',90,20)}
// ---------- Places: home, car, item drawer, meet, and the older panels ----------
let bayFrom='car',esel='cur',sure=0,dropT=-1e9,bayS=null,view='home',slot='kit',part='intake',pick=0,box2={};
const NAMES={kit:'Body kit',paint:'Paint',wheel:'Wheels',glow:'Underglow',dash:'Dashboard',tint:'Windows',low:'Ride height',scol:'Decal color'};
const PAINT=['#f4f4ff','#ffc400','#ff7a1f','#e02a30','#ff2ea6','#8a3cd8','#2f6bff','#1fa8ff','#00c8b0','#2fc46a','#8a92a8','#26262e'],RIMC=['#dfe2f0','#4a4a5c','#d8a03a','#c87a3a','#e02a30','#2f6bff','#26262e','#2fc46a'];
function go(v,o={}){$('toast').classList.remove('on');view=v;tryOn=null;if(o.slot)slot=o.slot;if(o.tab)tab=o.tab;if(o.part)part=o.part;sure=0;if(v==='bay'){esel=o.eng||'cur';bayS=null}if(v==='meet')pick=Math.min(S.beat,19);render();size();const b=$('places').querySelector('button');if(v!=='home'&&b)b.focus({preventScroll:true})}
const back=()=>go(view==='item'?'car':view==='bay'?bayFrom:(view==='panel'||view==='shop')&&box2.from?box2.from:'home');
// spots on the car: [slot, x from the tail, height, label x 0..1, top row?]
const CATS=['kit','wing','hood','paint','stripe','fin','wheel','low','pipe','top','tint','glow','smoke','flame','dash'],slotName=s=>NAMES[s]||SLOTS[s][0];
const SPOTS=[['kit',22,30,.13,1],['tint',62,49,.37,1],['dash',112,46,.62,1],['engine',150,37,.87,1],['wheel',45,14,.13,0],['low',72,10,.38,0],['paint',104,31,.62,0],['glow',128,5,.86,0]];
function ui(){const b=document.body,pl=$('places'),was=pl.contains(document.activeElement)&&document.activeElement.dataset.k;b.dataset.view=view;const sp=(k,n,x='')=>`<button class="spot" data-k="${k}" data-p="${k}"><span>${n}${x}</span></button>`,bar=t=>`<button class="back" data-k="back">Back</button><h2 class="ttl">${t}</h2>`;let h='';const nc=S.cr.reduce((a,c)=>a+c);
 if(view==='home')h=sp('race','Race')+sp('shop','Parts')+sp('style','Paint')+sp('tune','Tune')+sp('cars','Cars')+sp('crates','Crates',nc?` <i>${nc}</i>`:'')+`<button class="spot car" data-k="car" data-p="car"><span>${CAR[S.cur].name}<small>${Math.round(mySpec().hp)} hp</small></span></button>`;
 if(view==='car')h=bar(CAR[S.cur].name)+SPOTS.map(([k,,,x,t],i)=>`<button class="pin ${t?'t':'b'} ${i%2?'o':''}" style="left:${x*100}%" data-k="slot" data-i="${k}">${k==='engine'?'Engine':NAMES[k]}</button>`).join('')+'<button class="more" data-k="slot" data-i="wing">Wings, decals and more</button>';
 if(view==='meet'){const n=pick,v=n/5|0,r=VENUES[v].r[n%5],open=n<=S.beat,pz=n<S.beat?r[4]*.35:r[4];h=bar(VENUES[v].name)+`<button class="arr l" data-k="prev" aria-label="Previous rival" ${n?'':'disabled'}></button><button class="arr r" data-k="next" aria-label="Next rival" ${n<19?'':'disabled'}></button><div class="say"><b>${r[0]}</b>${CAR[r[1]].name}, ${{201:'eighth mile',402:'quarter mile',804:'half mile'}[VENUES[v].dist]}<em>${open?'Win '+money(pz)+(n===S.beat?' and a crate':''):'Beat '+VENUES[(n-1)/5|0].r[(n-1)%5][0]+' first'}</em></div><div class="foot"><button data-k="street">Street and practice</button><button class="go" data-k="ladder" ${open?'':'disabled'}>Race ${r[0]}</button></div>`}
 if(view==='panel')h=`<button class="back" data-k="back">Back</button><h2 class="ttl">${{race:'Races',tune:'Tune',paint:'Style',crates:'Crates',cars:'Cars'}[tab]}</h2>`;
 if(view==='item')h=bar(slotName(slot))+`<div class="cats">${CATS.map(s=>`<button data-k="slot" data-i="${s}" aria-pressed="${s===slot}">${slotName(s)}</button>`).join('')}</div>`;
 if(was)setTimeout(()=>{const e=pl.querySelector(`[data-k="${was}"]`);if(e&&!e.disabled)e.focus({preventScroll:true})});
 if(view==='shop')h=bar('Parts')+'<button class="more up" data-k="bay">Engines</button>';if(view==='bay')h=bar('')+'<button class="more up" data-k="upg">Upgrades</button>';const cx=pl.querySelector('.cats')?.scrollLeft;pl.innerHTML=h;const ct=pl.querySelector('.cats');if(ct){const e=ct.querySelector('[aria-pressed=true]');ct.scrollLeft=cx??0;if(e.offsetLeft<ct.scrollLeft||e.offsetLeft+e.offsetWidth>ct.scrollLeft+ct.clientWidth)ct.scrollLeft=e.offsetLeft-ct.clientWidth/2+e.offsetWidth/2}
 const low=view==='item'||view==='shop'||view==='bay';$('drawer').hidden=!low;if(low)(view==='shop'?shop:view==='bay'?engines:drawer)();layout()}
// one row of the before and after table
const lim=p=>p.id==='turbo'?engOf(S.cur,own().eng).boost:4; // how far this engine lets a part go
// upgrades on an engine cost by what the engine is worth; everything else by the car
const cost=(p,l,id=S.cur,e=own().eng)=>{const E=engOf(id,e);return partCost(EPARTS.includes(p.id)?{price:E.car?CAR[E.car].price:E.price*1.3}:CAR[id],p,l)};
// ---------- Engines: open hood, both curves, buy, fit, sell ----------
const curEng=()=>engOf(S.cur,own().eng),eparts=p=>Object.fromEntries(EPARTS.map(k=>[k,p[k]||0]));
const engPick=()=>{if(esel[0]==='s'&&S.eng[+esel.slice(1)]){const q=S.eng[+esel.slice(1)];return{e:ENG[q.t],p:q.p,own:1}}if(esel[0]==='b')return{e:ENG[esel.slice(1)],p:{}};esel='cur';return{e:curEng(),p:own().parts,cur:1}};
const feeOf=e=>Math.max(200,Math.round(e.price*.06/50)*50),worth=q=>{const e=ENG[q.t];let v=e.price*(e.r?.3:.5);for(const p of PARTS)if(EPARTS.includes(p.id))for(let l=0;l<(q.p[p.id]||0);l++)v+=cost(p,l,e.car||S.cur,e.id)*.4;return Math.round(v/50)*50};
const engTile=(c,e)=>{const x=c.getContext('2d'),z=mk(66,54);drawEngine(z.getContext('2d'),e.kind,e.col,32,33);x.imageSmoothingEnabled=false;x.fillStyle='#3a3e4a';x.fillRect(0,0,c.width,c.height);const k=Math.min(c.width/66,c.height/54)|0;x.drawImage(z,(c.width-66*k)/2|0,(c.height-54*k)/2|0,66*k,54*k)};
function tuned(e,p){const o=own(),k=JSON.stringify(['fd',S.cur,e.id,p,kitOf(o.look),o.look.fit]);return memo[k]||(memo[k]=autoTune(S.cur,{...o.parts,...eparts(p)},402,kitOf(o.look),o.look.fit,e.id))}
function engines(){const d=$('drawer'),o=own(),q=engPick(),{e}=q,y=d.querySelector('.strip')?.scrollLeft||0,same=d.dataset.s==='bay';d.dataset.s='bay';
 const s0=mySpec(),s1=q.cur?s0:spec(S.cur,{...o.parts,...eparts(q.p)},o.tune,kitOf(o.look),o.look.fit,e.id);bayS={a:s0,b:s1,e};
 const t=(k,e,tag,on)=>`<button class="it pt" data-k="eng" data-i="${k}" aria-pressed="${esel===k}" aria-label="${e.name}"><canvas width="200" height="162" data-eng="${e.id}"></canvas>${tag?`<span class="tag ${on?'on':''}">${tag}</span>`:''}</button>`;
 const h0=Math.round(s0.hp),h1=Math.round(s1.hp),m0=Math.round(s0.m-70),m1=Math.round(s1.m-70),b0=curEng().boost,L=n=>n?LV[n]:'None',fee=feeOf(e),only=e.r===4&&!q.own&&!q.cur,k=q.own?fee:e.price,poor=S.cash<k;
 d.innerHTML=`<div class="strip">${t('cur',curEng(),'In car',1)}${S.eng.map((x,i)=>t('s'+i,ENG[x.t],'Yours')).join('')}${ENGINES.filter(x=>!x.car).map(x=>t('b'+x.id,x,x.r===4?'Crates':'')).join('')}</div>
 <div class="info"><b>${e.name}<small style="color:${RC[e.r||0]}">${e.r?RAR[e.r]:e.car?'Factory':''}</small></b><div class="cmp">${cmp('Power',h0,h1,' hp',h1>=h0)}${cmp('Weight',m0,m1,' kg',m1<=m0)}${cmp('Turbo limit',L(b0),L(e.boost),'',e.boost>=b0)}<span>Quarter</span><span>${myEst(402).t.toFixed(2)}</span><span id="eqt">${q.cur?'':'...'}</span></div>${q.cur?'<button class="own" disabled>In your car</button>':only?'<button class="own" disabled>Only in crates</button>':`<div class="bb"><button class="buy" data-k="${q.own?'fiteng':'buyeng'}" ${poor?'disabled':''}>${poor?money(k)+', not enough cash':(q.own?'Fit ':'Buy ')+money(k)}</button>${q.own&&e.r!==4?`<button class="sell" data-k="selleng">${sure?'Really sell?':'Sell '+money(worth(S.eng[+esel.slice(1)]))}</button>`:''}</div>`}</div>`;
 d.querySelectorAll('[data-eng]').forEach(c=>engTile(c,ENG[c.dataset.eng]));
 if(!q.cur){const k=esel;clearTimeout(engines.t);engines.t=setTimeout(()=>{if(view!=='bay'||esel!==k||!$('eqt'))return;const a=myEst(402).t,b=tuned(e,q.p).t;$('eqt').textContent=b.toFixed(2)+' s';$('eqt').className=b<=a?'up':'dn'},30)}
 const st=d.querySelector('.strip');st.scrollLeft=same?y:0;const x=st.querySelector('[aria-pressed=true]'),l=x.offsetLeft-st.offsetLeft;if(!same||l<st.scrollLeft||l+x.offsetWidth>st.scrollLeft+st.clientWidth)st.scrollLeft=l-st.clientWidth/2+x.offsetWidth/2}
// the old engine goes to your spares with its upgrades; the new one arrives geared to suit
function putIn(e,p){const o=own(),fd=tuned(e,p).fd;S.eng.push({t:curEng().id,p:eparts(o.parts)});if(e.id==='car.'+S.cur)delete o.eng;else o.eng=e.id;Object.assign(o.parts,eparts(p));o.tune={fd};offers=null;esel='cur';save();dropT=performance.now();hiss(500,.3,.25);setTimeout(()=>{beep(90,.2,.3);hiss(300,.2,.3)},calm()?0:620);setTimeout(()=>{if(view==='bay')rev(e)},calm()?200:800);render()}
const cmp=(n,a,b,u,better)=>`<span>${n}</span><span>${a}</span><span class="${a===b?'':better?'up':'dn'}">${a===b?'':b+u}</span>`;
function shop(){const d=$('drawer'),o=own(),c=CAR[S.cur],p=PARTS.find(x=>x.id===part),l=o.parts[part]||0,top=lim(p),max=l>=top,k=max?0:cost(p,l),y=d.querySelector('.strip')?.scrollLeft||0,same=d.dataset.s==='shop';d.dataset.s='shop';
 const nx={...o.parts,[part]:Math.min(top,l+1)},s0=mySpec(),s1=mySpec(o.look,nx),t0=myEst(402).t.toFixed(2),t1=myEst(402,o.look,nx).t.toFixed(2),h0=Math.round(s0.hp),h1=Math.round(s1.hp),m0=Math.round(s0.m-70),m1=Math.round(s1.m-70);
 d.innerHTML=`<div class="strip">${PARTS.map(q=>`<button class="it pt" data-k="part" data-i="${q.id}" aria-pressed="${q.id===part}" aria-label="${q.name}"><canvas width="200" height="150" data-part="${q.id}"></canvas><span class="pips">${[1,2,3,4].slice(0,lim(q)).map(i=>`<i class="${i<=(o.parts[q.id]||0)?'on':''}"></i>`).join('')}</span></button>`).join('')}</div>
 <div class="info"><b>${p.name}<small>${!top?'':max?LV[l]+', maxed':(l||part!=='nos'&&part!=='launch'?LV[l]:'None')+' to '+LV[l+1]}</small></b><div class="cmp">${cmp('Power',h0,h1,' hp',h1>=h0)}${cmp('Weight',m0,m1,' kg',m1<=m0)}${part==='launch'?cmp('Gas held flat',floorIt(s0,402).toFixed(2),floorIt(s1,402).toFixed(2),' s',1):cmp('Quarter',t0,t1,' s',+t1<=+t0)}</div>${max?`<button class="own" disabled>${top?top<4?'Engine limit':'Maxed out':'No turbo on this engine'}</button>`:`<div class="bb"><button class="buy" data-k="buypart" ${S.cash<k?'disabled':''}>${S.cash<k?money(k)+', not enough cash':'Buy '+money(k)}</button>${S.coup&&k<=COUP?'<button class="go" data-k="coupon">Use coupon</button>':''}</div>`}</div>`;
 d.querySelectorAll('[data-part]').forEach(q=>{const x=q.getContext('2d');x.scale(2,2);drawPart(x,q.dataset.part,50,40,o.parts[q.dataset.part]||0)});
 const st=d.querySelector('.strip');st.scrollLeft=y;const e=st.querySelector('[aria-pressed=true]'),x=e.offsetLeft-st.offsetLeft;if(!same||x<st.scrollLeft||x+e.offsetWidth>st.scrollLeft+st.clientWidth)st.scrollLeft=x-st.clientWidth/2+e.offsetWidth/2}
const fitPart=free=>{const p=PARTS.find(x=>x.id===part),o=own(),l=o.parts[part]||0,max=l>=lim(p),k=max?0:cost(p,l);if(max||(free?!S.coup||k>COUP:S.cash<k))return;if(free)S.coup--;else S.cash-=k;o.parts[part]=l+1;offers=null;save();popT=performance.now();hiss(1800,.25);setTimeout(()=>{hiss(700,.12,.3);beep(520,.1)},120);render();say(p.name+' is now '+LV[l+1])};let popT=0;
function drawer(){const k=own().look,d=$('drawer'),y=d.querySelector('.strip')?.scrollLeft||0,same=d.dataset.s===slot;d.dataset.s=slot;let L,R;
 if(slot==='paint'){const sw=(f,a,n)=>`<div class="sws" role="group" aria-label="${n}">${a.map(c=>`<button data-k="col" data-f="${f}" data-i="${c}" style="--c:${c}" aria-label="${n} ${c}" aria-pressed="${k[f]===c}"></button>`).join('')}<input type="color" id="c-${f}" value="${k[f]}" aria-label="Any ${n} color"></div>`;
  L=`<div class="pc"><b>Body</b>${sw('paint',PAINT,'Body')}<b>Wheels</b>${sw('rim',RIMC,'Wheel')}<b>Decals</b>${sw('scol',PAINT,'Decal')}</div>`;R=''}
 else{const on=tryOn&&tryOn.s===slot?tryOn.i:k[slot],x=ITEM[slot+'.'+on],mine=has(x);
  L=`<div class="strip">${ITEMS.filter(q=>q.s===slot).map(q=>`<button class="it" data-k="item" data-i="${q.id}" aria-pressed="${q.i===on}" aria-label="${q.name}"><canvas width="252" height="120" data-item="${q.id}"></canvas>${has(q)?'':'<i></i>'}</button>`).join('')}</div>`;
  R=`<div class="info"><b>${x.name}<small style="color:${RC[x.r]}">${RAR[x.r]}</small></b>${slot==='kit'?bonus(on):''}${slot==='kit'?`<div class="seg" role="group" aria-label="Finish"><button data-k="fit" data-i="0" aria-pressed="${!k.fit}" ${on?'':'disabled'}>Smooth</button><button data-k="fit" data-i="1" aria-pressed="${!!k.fit}" ${on?'':'disabled'}>Bolted</button></div>`:''}${mine?'<button class="own" disabled>On your car</button>':`<button class="buy" data-k="buyitem" ${S.cash<PRICE[x.r]?'disabled':''}>${S.cash<PRICE[x.r]?money(PRICE[x.r])+', not enough cash':'Buy '+money(PRICE[x.r])}</button>`}</div>`}
 d.innerHTML=L+R;drawTiles(d);const st=d.querySelector('.strip');if(st){st.scrollLeft=same?y:0;const e=st.querySelector('[aria-pressed=true]');if(e&&!same)st.scrollLeft=e.offsetLeft-st.clientWidth/2+e.offsetWidth/2}}
// what a kit does for this car, measured against the same car without one
function bonus(i){if(!i)return'<p class="bn">No bonus</p>';const l={...own().look,kit:i},a=myEst(402,{...l,kit:0}).t.toFixed(2),b=myEst(402,l).t.toFixed(2);return`<p class="bn">${KITB[i].t}<br>${FITB[l.fit?1:0].t}<br>Quarter ${a} <em>${b} s</em></p>`}
// put the tap targets on top of the drawn objects
function layout(){if(race)return;const s=$('stage'),z=s.clientWidth/W;if(view==='home'){const cr=$('cash').getBoundingClientRect(),sl=parseFloat(getComputedStyle($('places')).paddingLeft)||0;SCN.hud(Math.ceil(cr.bottom/z),Math.ceil(sl/z));const P=SCN.place(W,H);for(const b of $('places').querySelectorAll('.spot')){const k=b.dataset.p,r=k==='car'?[P.car[0],P.car[1]-ART[S.cur].tall,185,ART[S.cur].tall+2]:P[k];Object.assign(b.style,{left:r[0]*z+'px',top:r[1]*z+'px',width:r[2]*z+'px',height:r[3]*z+'px'})}}
 if(view==='car'&&H>W)for(const b of $('places').querySelectorAll('.pin')){const t=b.classList.contains('t'),o=b.classList.contains('o');b.style.bottom='auto';b.style.top=(t?(carY()-ART[S.cur].tall-19)*z-(o?50:102):(carY()+16)*z+(o?54:0))+'px'}}
const high=()=>$('app').clientHeight,foot=()=>parseFloat(getComputedStyle($('dash')).bottom)||0; // room below the status bar; height of the phone's swipe bar
const carY=()=>view==='item'||view==='shop'||view==='bay'?Math.round((s=>(high()-$('drawer').offsetHeight)/s.clientHeight*H*(H>W?view==='bay'?.88:.66:1))($('stage')))-7:view==='panel'?H-14:H>W?H*.56|0:H-30;
function scene(t){if(view==='home')return SCN.home(g,W,H,S.cur,own().look,S.cr,t);
 if(view==='shop'){const q=(performance.now()-popT)/300;return SCN.shop(g,W,H,S.cur,own().look,t,carY(),part,own().parts[part]||0,q<1?Math.sin(q*Math.PI):0)}
 if(view==='bay'){if(!bayS)return;const q=clamp((performance.now()-dropT)/620,0,1);return SCN.bay(g,W,H,S.cur,own().look,t,carY(),bayS.e,calm()?0:Math.round((1-q)*(1-q)*90),bayS.a,bayS.b,$('stage').clientWidth/W,(parseFloat(getComputedStyle($('top')).paddingTop)||8)-8)}
 if(view==='meet'){const m=i=>{if(i<0||i>19)return null;const r=VENUES[i/5|0].r[i%5];return{car:r[1],look:RL[i],n:i}};return SCN.meet(g,W,H,m(pick),[m(pick-1),m(pick+1)],t)}
 const gy=carY();SCN.car(g,W,H,S.cur,curLook(),t,gy);
 if(view==='car'){const len=ART[S.cur].len,x0=(W-len)/2,z=W/$('stage').clientWidth,o=$('stage').getBoundingClientRect();[...$('places').querySelectorAll('.pin')].forEach((b,i)=>{const s=SPOTS[i];const r=b.getBoundingClientRect(),top=b.classList.contains('t'),bx=(r.left+r.width/2-o.left)*z,by=((top?r.bottom:r.top)-o.top)*z,x=x0+(s[0]==='tint'?ART[S.cur].win:s[0]==='wheel'?ART[S.cur].w[0]:s[1]*len/185),y=gy-s[2]*(s[2]>20?ART[S.cur].tall/59:1);stroke(g,bx,by,x,y,1,'#f4f2ec');disc(g,x,y,3,'#0b0b0f');disc(g,x,y,2,'#ffcc33')})}}
document.addEventListener('click',e=>{const b=e.target.closest('#places [data-k],#drawer [data-k]');if(!b||b.disabled||race)return;audio();const i=b.dataset.i,o=own(),pan=(t,from)=>{box2.from=from;go('panel',{tab:t})};
 ({back,race(){go('meet')},shop(){box2.from=null;go('shop')},style(){go('item',{slot:'paint'})},tune(){pan('tune')},cars(){pan('cars')},crates(){pan('crates')},car(){go('car')},old(){cat='wing';pan('paint','car')},
  slot(){i==='engine'?(bayFrom='car',go('bay')):go('item',{slot:i})},prev(){pick=Math.max(0,pick-1);size();render()},next(){pick=Math.min(19,pick+1);size();render()},street(){pan('race','meet')},ladder(){startLadder(pick)},
  item(){const x=ITEM[i];if(has(x)){tryOn=null;o.look[x.s]=x.i;save()}else tryOn=x;hiss(2600,.12,.12);render()},
  fit(){o.look.fit=+i;save();hiss(+i?900:3000,.16,.2);if(+i)setTimeout(()=>beep(180,.06,.2),60);render()},
  col(){o.look[b.dataset.f]=i;save();hiss(3000,.12,.1);render()},
  bay(){if(box2.from==='bay')go('bay');else{bayFrom='shop';go('bay')}},upg(){if(bayFrom==='shop')go('shop');else{box2.from='bay';go('shop',{part:'intake'})}},
  eng(){sure=0;esel=i;const e=engPick().e;render();rev(e)},buyeng(){const{e}=engPick();if(e.car||e.r===4||S.cash<e.price)return;S.cash-=e.price;putIn(e,{})},fiteng(){const n=+esel.slice(1),q=S.eng[n],e=ENG[q.t],f=feeOf(e);if(S.cash<f)return;S.cash-=f;S.eng.splice(n,1);putIn(e,q.p)},
  selleng(){const n=+esel.slice(1),q=S.eng[n];if(!sure){sure=1;return render()}sure=0;if(!q||ENG[q.t].r===4)return;S.cash+=worth(q);S.eng.splice(n,1);esel='cur';save();[523,784].forEach((f,k)=>setTimeout(()=>beep(f,.12),k*90));render()},
  part(){part=i;hiss(2600,.1,.1);render()},buypart(){fitPart()},coupon(){fitPart(1)},
  buyitem(){const x=tryOn;if(!x||S.cash<PRICE[x.r])return;S.cash-=PRICE[x.r];if(!S.inv.includes(x.id))S.inv.push(x.id);o.look[x.s]=x.i;tryOn=null;save();[523,784].forEach((f,k)=>setTimeout(()=>beep(f,.12),k*90));render()}})[b.dataset.k]()});
$('drawer').addEventListener('input',e=>{const m=/^c-(\w+)$/.exec(e.target.id);if(m){own().look[m[1]]=e.target.value;clearTimeout(drawer.t);drawer.t=setTimeout(save,400)}});
addEventListener('keydown',e=>{if(race||box||!$('over').hidden)return;if(e.code==='Escape'&&view!=='home')back();if(view==='meet'&&(e.code==='ArrowLeft'||e.code==='ArrowRight')){pick=clamp(pick+(e.code==='ArrowLeft'?-1:1),0,19);render()}});
$('tabs').onclick=e=>{const b=e.target.closest('[data-t]');if(b){tab=b.dataset.t;tryOn=null;render()}};
// ---------- Menu: sound, and a code that carries the whole save to another device or to the Home Screen app ----------
const saveCode=()=>'REDLINE1.'+btoa(JSON.stringify(S)),readCode=t=>{try{const m=t.replace(/\s/g,'').match(/^REDLINE1\.([\w+/=]+)$/),o=m&&JSON.parse(atob(m[1]));return o&&o.v===1&&o.cars?clean(o):null}catch(e){return null}};
let mv=null;
function menu(k){const o=$('over');mv=null;
 if(k==='sound'){S.snd=S.snd?0:1;save();audio();beep(660)}
 if(k==='close'){o.hidden=true;$('snd').focus({preventScroll:true});return}
 if(k==='move')o.innerHTML=`<div class="card"><h2>Move save</h2><div class="bt"><button class="go" data-m="copy">Copy my save</button></div><textarea id="code" rows="2" placeholder="Paste a save here" aria-label="Save code" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea><p id="cs" role="status"></p><div class="bt"><button data-m="load">Load it</button><button data-m="main">Back</button></div></div>`;
 else if(k==='install')o.innerHTML=`<div class="card"><h2>Add to Home Screen</h2><p>Tap Share, then Add to Home Screen. Play from the icon: it keeps its own save.</p><div class="bt"><button class="go" data-m="close">Got it</button></div></div>`;
 else o.innerHTML=`<div class="card"><h2>Menu</h2><div class="bt col"><button data-m="sound">${S.snd?'Sound on':'Sound off'}</button><button data-m="move">Move save</button>${self.APP&&!standalone?'<button data-m="install">Add to Home Screen</button>':''}<button class="go" data-m="close">Back to garage</button></div></div>`;
 o.hidden=false;const b=o.querySelector('button');b&&b.focus({preventScroll:true})}
const standalone=navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;
async function menuTap(k){if(k==='copy'){const c=saveCode();let ok=false;try{await navigator.clipboard.writeText(c);ok=true}catch(e){}if(!$('code'))return;if(!ok){$('code').value=c;$('code').select()}mv=null;$('cs').textContent=ok?'Copied. Paste it in the other game.':'Copy the text above.';return}
 if(k==='load'){const v=$('code').value,n=readCode(v);if(!n){mv=null;$('cs').textContent='That is not a full save.';return}
  if(mv!==v){mv=v;$('cs').textContent=`${money(n.cash)}, ${Object.keys(n.cars).length} cars, ${n.wins} wins. This replaces your garage here.`;$('over').querySelector('[data-m=load]').textContent='Replace';return}
  S=n;offers=null;save();home();say('Save loaded');return}
 menu(k)}
$('snd').onclick=()=>{audio();menu('main')};
addEventListener('keydown',e=>{if(e.code==='Escape'&&!race&&!$('over').hidden){menu('close');e.stopImmediatePropagation()}});
$('panel').oninput=e=>{const cm=/^c-(\w+)$/.exec(e.target.id);if(cm){own().look[cm[1]]=e.target.value;clearTimeout(tuneRead.t);tuneRead.t=setTimeout(save,400);return}const m=/^g-(\w+)$/.exec(e.target.id);if(!m)return;const T=own().tune,v=+e.target.value;if(m[1]==='fd')T.fd=v;else{T.g=[...(T.g||RAT[CAR[S.cur].gears])];T.g[m[1]]=v}tuneRead();clearTimeout(tuneRead.t);tuneRead.t=setTimeout(save,500)};
$('panel').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;audio();const i=b.dataset.i,o=own();
 ({street(){const q=offers[i];start({name:q.name,car:q.car,s:rivalSpec(q.car,q.lv,0),sk:q.sk,look:q.look,cash:q.cash,hard:q.kind==='Hard',dist:402,v:Math.min(3,S.beat/5|0),street:1})},
  ladder(){startLadder(+i)},solo(){start({dist:+i,v:Math.min(3,S.beat/5|0)})},
  man(){S.man=+i;save();render(1)},
  cat(){cat=i;tryOn=null;render()},item(){const x=ITEM[i];if(has(x)){tryOn=null;o.look[x.s]=x.i;save();hiss(2600,.12,.12)}else tryOn=x;render(1)},
  open(){openCrate(+i)},crate(){const c=CR[i];if(S.cash<c.c)return;S.cash-=c.c;S.cr[i]++;save();openCrate(+i)},
  auto(){b.disabled=true;b.textContent='Testing gears...';setTimeout(()=>{const a=autoTune(S.cur,o.parts,402,kitOf(o.look),o.look.fit,o.eng);o.tune={fd:a.fd};save();render(1);say('Tuned: '+a.t.toFixed(2)+'s')},40)},
  stock(){o.tune={};save();render(1)},
  look(){const f=b.dataset.f;o.look[f]=i[0]==='#'?i:+i;save();render(1);hiss(3000,.12,.1)},
  use(){S.cur=i;offers=null;save();render(1)},
  car(){const c=CAR[i];if(S.cash<c.price||S.cars[i])return;S.cash-=c.price;S.cars[i]={parts:{},tune:{},look:{...stock(i),wing:i==='boxer'?2:0}};S.cur=i;offers=null;save();render(1);[523,659,784].forEach((f,k)=>setTimeout(()=>beep(f,.15),k*110));say(c.name+' is yours')}})[b.dataset.a]()};
const RL=[ // each rival's build
 {paint:'#2ee86a',wheel:0,stripe:0},{paint:'#ff5fd8',wheel:1,stripe:2,scol:'#ffffff',wing:1,top:2},{paint:'#ffffff',wheel:6,stripe:7,scol:'#ff1f3d',wing:2,kit:1,rim:'#ff1f3d'},{paint:'#ff6a0a',wheel:5,stripe:6,hood:4,pipe:3,top:1},{paint:'#00c8b0',wheel:9,stripe:8,scol:'#ffe600',wing:3,kit:2,glow:5,hood:2},
 {paint:'#8aff2e',wheel:7,wing:4,stripe:12,scol:'#ff2ea6'},{paint:'#ff1f3d',wheel:5,stripe:10,scol:'#ffffff',kit:6,hood:3,top:7},{paint:'#ffc400',wheel:2,stripe:1,scol:'#1d1a28',hood:4,pipe:3},{paint:'#ff8a1f',wheel:4,rim:'#ffd83a',stripe:9,scol:'#ff2ea6',kit:3,wing:5,low:2,glow:8},{paint:'#1d1a28',wheel:8,rim:'#ffd83a',stripe:6,scol:'#ff1f3d',hood:5,wing:4,glow:2,flame:1},
 {paint:'#00d8a0',wheel:1,rim:'#ffd83a',wing:6,kit:2,hood:1},{paint:'#ffffff',wheel:7,stripe:11,scol:'#2f5bff',kit:3,wing:3,low:1,top:5},{paint:'#ff9a00',wheel:9,fin:3,scol:'#ff1f9a',kit:2,wing:2,glow:3},{paint:'#ff2e8e',wheel:12,stripe:14,scol:'#00ffe0',kit:7,wing:5,glow:4,low:2},{paint:'#ffd83a',fin:8,wheel:11,rim:'#ffd83a',wing:6,kit:4,glow:3,tint:4,low:2},
 {paint:'#ffffff',wheel:6,stripe:13,kit:4,wing:6,low:1},{paint:'#3fae3a',wheel:5,stripe:11,scol:'#0a5a3a',kit:6,top:7,hood:3},{paint:'#ffe600',wheel:10,stripe:15,scol:'#1d1a28',kit:2,wing:3,glow:3,top:10},{paint:'#ff1f3d',fin:3,scol:'#ffe600',stripe:6,wheel:9,pipe:5,wing:8,hood:6,glow:8},{paint:'#1d1a28',fin:6,wheel:12,kit:7,wing:8,glow:10,pipe:5,flame:1,tint:1,low:2}];
const startLadder=n=>{const v=n/5|0,r=VENUES[v].r[n%5];start({name:r[0],car:r[1],s:rivalSpec(r[1],r[2],v),sk:r[3],look:RL[n],cash:r[4]*(n<S.beat?.35:1),dist:VENUES[v].dist,v,n})};

// ---------- Race ----------
const inp={gas:0,clutch:0,nos:0,brake:0},BOX=-7,PUFFS=460;let parts=[]; // BOX: the wet patch, meters from the line
function start(o){parts=[];inp.gas=inp.clutch=inp.nos=inp.brake=0;$('over').hidden=true;
 const me=new Run(mySpec());me.manual=!!S.man;me.lc=true;const ri=o.s?new Run(o.s):null;for(const q of[me,ri])if(q){q.x=BOX;q.wet=true;q.heat=.15;q.at='burn'}if(ri){ri.aim=.4+.42*(o.sk||0);ri.go=.3+Math.random()*.7}
 race={o,me,ri,t:-9,bt:0,idle:0,burn:true,mark:[new Map,new Map],mx:[null,null],cam:null,rot:0,rot2:0,fin:0,rfin:0,react:null,foul:false,lights:0,msg:'',msgT:0,end:0,paused:false,rr:.55-.4*(o.sk||0)+Math.random()*.08,perf:0,shifts:0,wait:0};
 document.body.classList.add('race','burn');toLine();press=0;needle=900;$('b-nos').disabled=!me.s.nosT;$('drawer').hidden=true;document.querySelectorAll('#dash button').forEach(b=>b.classList.remove('on'));if(document.activeElement)document.activeElement.blur();
 if(o.name)msg(o.name+' pulls up',1.2);size()}
// ---------- Burnout, before the lights ----------
const toLine=()=>{const h=race&&race.me.heat>=.35;if($('toline').textContent!==(h?'Go to the line':'Skip burnout'))$('toline').textContent=h?'Go to the line':'Skip burnout'};
function stage(){const r=race;if(!r||!r.burn||r.paused||r.me.at!=='burn')return;$('toline').blur();$('toline').style.visibility='hidden';for(const q of[r.me,r.ri])if(q&&q.at==='burn'){if(q===r.ri)q.heat=Math.max(q.heat,q.aim);q.at='roll'}msg('Tires '+tireName(r.me.heat).toLowerCase(),1.4)}
$('toline').onclick=stage;
function warm(r,q,mine,dt){ // one small step for one car before the lights
 if(q.at==='burn'){
  if(mine){q.gas=inp.gas;q.brake=inp.brake;q.clutch=inp.clutch;if(!q.manual&&q.shiftLeft<=0){if(inp.gas&&inp.brake&&!q.gear&&q.rpm>q.s.red*.5)q.shift(1);else if(!inp.gas&&q.gear)q.gear=0}}
  else{const on=r.bt>q.go&&q.heat<q.aim;q.gas=on?1:0;q.brake=1;if(on&&!q.gear&&q.rpm>q.s.red*.5)q.shift(1);if(!on)q.gear=0;if(q.heat>=q.aim&&r.bt>q.go+.6)q.done=true}
  q.step(dt);if(q.x>-1.2)mine?stage():q.at='roll';return}
 q.wet=false;q.gear=0;q.shiftLeft=0;q.brake=0;q.clutch=mine?inp.clutch:0;q.gas=mine?inp.gas:0;const x=q.x,v=q.at==='roll'?Math.min(q.v+5*dt,5,(0-x)*3+.2):0;q.step(dt);q.x=Math.min(0,x+v*dt);q.v=q.vw=v;q.acc=0;
 if(q.at==='roll'&&q.x>-.004){q.x=0;q.v=q.vw=0;q.slip=0;q.spinning=false;q.at='set'}}
function ready(){const r=race,o=r.o;r.burn=false;r.t=-3.2-Math.random()*1.2;r.warm=tireName(r.me.heat);document.body.classList.remove('burn');$('toline').style.visibility='';for(const q of[r.me,r.ri])if(q){q.gear=0;q.nosLeft=q.s.nosT;q.top=0}
 msg(S.races<2?(S.man?'Hold clutch, shift to first, rev it. Release on green.':'Hold gas to rev. Hit shift up on green to launch.'):'Tires '+r.warm.toLowerCase(),2.6)}
function coachBurn(r,dt){const a=r.me,h=a.heat;if(a.at!=='burn')return;toLine();
 r.idle=h>=.35&&!inp.gas&&!a.spinning?r.idle+dt:0;if(r.idle>.7)return stage();
 if(a.spinning)msg(h>=1?'Too hot! Let go':h>=.65?'Hot! Let go':h>=.35?'Warm':'Warming up',.15);
 else if(r.msgT<=0)msg(S.man?(!a.gear?'Clutch in, shift up':inp.clutch?(inp.brake&&inp.gas?'Let the clutch out':'Hold brake and gas'):inp.gas?'':'Clutch in, rev it'):inp.gas&&!inp.brake?'Hold the brake too':inp.brake&&!inp.gas?'Hold the gas too':'Hold brake and gas to warm the tires',.15)}
// tire marks stay on the road for the whole race
function leave(r,q,l,dt){const c=ART[q.s.id],x=(q.x*PM-c.len+(q.s.drv==='FWD'?c.w[1]:c.w[0]))/3|0,p=r.mx[l];if(q.spinning&&q.gear){const m=r.mark[l],a=p==null?x:Math.max(p,x-60);const e=q.wet?5:1;for(let i=Math.min(a,x)-e;i<=x+e;i++)m.set(i,Math.min(.85,Math.max(q.wet?.1:.7,m.get(i)||0)+dt*1.1))}r.mx[l]=x}
const msg=(m,t=1)=>{race.msg=m;race.msgT=t};
function shift(d){const r=race;if(!r||r.fin||r.foul||r.paused||r.burn&&r.me.at!=='burn')return;const a=r.me;a.clutch=inp.clutch;const g0=a.gear,q=a.rpm,ok=a.shift(d);press=d;pressT=performance.now()+150;
 if(ok===null){msg('Clutch!',.8);hiss(500,.3,.35);return}if(!ok)return;hiss(d>0?1400:900,.13,.16);if(r.burn)return;
 if(d>0&&g0>0){r.shifts++;const z=a.s.shiftAt[g0-1];if(q>=z-350&&q<=a.s.red*1.004){r.perf++;msg('Perfect shift',.7);beep(990,.08,.1)}else if(q<z-350)msg('Early',.6);else msg('Late',.6);
  if(a.s.turbo&&a.boost>.5){hiss(3800,.28,.22)}
  if(a.s.hp>220)for(let k=0;k<14;k++)puff(a.x*PM-ART[S.cur].len-4,1,Math.random()<.4?'#ffffff':FLAMEC[lookOf(S.cur,own().look).flame],a.v*PM-60-Math.random()*130,-8+Math.random()*16,.2,7)}}
const puff=(x,lane,c,vx,vy,l,sz=2)=>{if(parts.length<PUFFS)parts.push({x,y:sz>6||c?-8:-8,lane,c,vx,vy,l,m:l,sz})};
function finish(){const r=race,o=r.o,solo=!r.ri,win=!r.foul&&(solo||!r.rfin||r.fin<r.rfin);let cash=0;S.races++;
 if(r.foul){}else{const et=r.fin-r.react;const nb=!S.best[o.dist]||et<S.best[o.dist];if(nb)S.best[o.dist]=et;r.nb=nb;
  cash=solo?0:win?o.cash:Math.round(o.cash*.12/10)*10;cash+=r.perf*(solo?5:25);if(!solo&&win)cash=Math.round(cash*(KITB[kitOf(own().look)].cash||1));S.cash+=cash}
 let title=r.foul?'Red light':solo?'Run complete':win?'You win':'Beaten',sub=r.foul?'You left before the green.':win&&!solo?`${o.name} loses by ${r.rfin?(r.rfin-r.fin).toFixed(2)+'s':'a mile'}.`:!solo?`${o.name} got you by ${(r.fin-r.rfin).toFixed(2)}s.`:r.nb?'New personal best.':`Your best is ${S.best[o.dist].toFixed(2)}s.`;
 let next=false;if(win&&!solo){S.wins++;if(o.n===S.beat){S.beat++;next=S.beat<20;const bs=S.beat%5===0,k=bs?(S.beat>5?2:1):0;S.cr[k]++;r.drop=CR[k].n;if(S.beat%5===0){title='Boss beaten';sub=S.beat<20?VENUES[S.beat/5].name+' is open.':'That was the last one. The town is yours.'}}}
 if(win&&o.hard){S.cr[0]++;r.drop=CR[0].n}
 if(o.street)offers=null;save();r.done=true;win&&!solo?[523,659,784,1047].forEach((f,k)=>setTimeout(()=>beep(f,.2),k*120)):beep(196,.4);
 const row=(a,b,c)=>`<span>${a}</span><span>${b}</span><span>${c}</span>`,f=x=>x==null?'':x.toFixed(2)+'s';
 $('over').innerHTML=`<div class="card"><h2>${title}</h2><p>${sub}</p>${r.foul?'':`<div class="n">${row('',"You",solo?'':o.name)}${row('Reaction',f(r.react),solo?'':f(r.rr))}${row('Time',f(r.fin-r.react),r.rfin?f(r.rfin-r.rr):'')}${row('Finish speed',Math.round(r.trap*2.237)+' mph',r.rtrap?Math.round(r.rtrap*2.237)+' mph':'')}${row('Perfect shifts',r.perf+' of '+r.shifts,'')}${row('Tires',r.warm,r.ri?tireName(r.ri.aim):'')}${r.drop?row('Crate','<b style="color:var(--hot)">'+r.drop+'</b>',''):''}${cash?row('Earned','<b style="color:var(--hot)">'+money(cash)+'</b>',''):''}</div>`}<div class="bt">${next?'<button class="go" data-r="next">Next rival</button>':''}${r.drop?'<button data-r="crate">Open crate</button>':''}${o.street?'':`<button class="${next?'':'go'}" data-r="again">Race again</button>`}<button class="${o.street?'go':''}" data-r="home">Garage</button></div></div>`;$('over').hidden=false}
$('over').onclick=e=>{const m=e.target.closest('[data-m]');if(m)return void menuTap(m.dataset.m);const b=e.target.closest('[data-r]');if(!b)return;const k=b.dataset.r,o=race.o;if(k==='resume'){race.paused=false;$('over').hidden=true;last=0;return}if(k==='next')return startLadder(S.beat);if(k==='crate'){const z=CR.findIndex(c=>c.n===race.drop);home('panel');tab='crates';box2.from=null;render();openCrate(z);return}if(k==='again')return o.n!=null?startLadder(o.n):start(o);home()};
function home(v){race=null;$('toline').style.visibility='';document.body.classList.remove('burn');view=typeof v==='string'?v:'home';document.body.classList.remove('race');$('over').hidden=true;engineSound(null);render();size()}
$('quit').onclick=()=>pause();
function pause(){if(race&&!race.done&&!race.paused){race.paused=true;release();engineSound(null);$('over').innerHTML='<div class="card"><h2>Paused</h2><div class="bt"><button class="go" data-r="resume">Resume</button><button data-r="home">Garage</button></div></div>';$('over').hidden=false}}
addEventListener('resize',()=>{if(race)size()});addEventListener('blur',()=>release());document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();if(ac)ac.suspend()}else if(ac&&S.snd)ac.resume().catch(()=>{})});
function release(){inp.gas=inp.clutch=inp.nos=inp.brake=0;document.querySelectorAll('#dash .on').forEach(b=>b.classList.remove('on'))}
const DT=.0008;let acc=0;
function step(dt){const r=race,a=r.me,b=r.ri,D=r.o.dist;r.msgT-=dt;acc=Math.min(acc+dt,.1);
 while(acc>=DT){acc-=DT;if(r.burn){r.bt+=DT;warm(r,a,1,DT);if(b)warm(r,b,0,DT);if(a.at==='set'&&(!b||b.at==='set')){ready();break}continue}r.t+=DT;const t=r.t;
  if(r.fin||r.foul){a.gas=0;a.nos=0;a.brake=r.end>.4?1:.3;r.end+=DT}else{a.gas=inp.gas;a.clutch=inp.clutch;a.nos=inp.nos;a.brake=inp.brake}
  a.step(DT);
  if(!r.foul&&r.react==null&&a.x>.12){if(t<0){r.foul=true;msg('Red light!',3);beep(140,.6,.3)}else{r.react=t}}
  if(!r.fin&&!r.foul&&a.x>=D){r.fin=t;r.trap=a.v}
  if(b){if(r.rfin){b.gas=0;b.nos=0;b.brake=.6}else{drive(b,t,r.o.sk,r.rr);if(b.x>=D){r.rfin=t;r.rtrap=b.v}}b.step(DT)}}
 const L=r.t<-1.5?0:r.t<-1?1:r.t<-.5?2:r.t<0?3:4;if(L>r.lights){r.lights=L;beep(L===4?1040:520,L===4?.35:.1,.2)}
 if(!r.done&&r.end>(r.foul?1.6:1.9)){let n=0;if(b&&!r.foul)while(!r.rfin&&n++<60000){r.t+=DT;drive(b,r.t,r.o.sk,r.rr);b.step(DT);if(b.x>=D){r.rfin=r.t;r.rtrap=b.v}}finish()}
 if(r.burn)coachBurn(r,dt);
 for(const[q,l]of[[a,1],[b,0]])if(q)leave(r,q,l,dt);
 // coaching for the first few races
 if(!r.burn&&S.races<3&&!r.fin&&!r.foul){if(r.react!=null&&a.gear&&a.gear<a.s.ratios.length&&a.rpm>a.s.shiftAt[a.gear-1]-250&&!(a.shiftLeft>0)&&a.slip<.4)msg('Shift up!',.15);else if(r.t>.25&&r.react==null)msg(S.man?(a.gear?(inp.clutch?'Release the clutch!':inp.gas?'':'More gas!'):'Clutch in, shift up!'):a.gear?(inp.gas?'':'More gas!'):'Green! Shift up!',.2);else if(r.react!=null&&a.slip>.7&&a.gear===1&&a.v>1)msg('Wheels spinning, ease off the gas',.2)}
 for(const [q,l] of [[a,1],[b,0]])if(q&&q.gear&&q.spinning)for(let n=dt*(q.at==='burn'?150:90)*(q.heat>1?1.5:1);n>Math.random();n--){const c=ART[q.s.id],w=q.s.drv==='FWD'?c.w[1]:c.w[0],k=lookOf(q.s.id,l?own().look:r.o.look).smoke;puff(q.x*PM-c.len+w-12,l,q.heat>1&&Math.random()<.55?['#5a5562','#3d3944','#7a7482'][Math.random()*3|0]:smokeCol(k,performance.now()),-30-Math.random()*(q.at==='burn'?110:70),-14-Math.random()*(q.at==='burn'?44:36),(q.at==='burn'?.9:.5)+Math.random()*(q.at==='burn'?1.1:.6),6+Math.random()*8|0)}
 for(const [q,l] of [[a,1],[b,0]])if(q&&q.nosOn&&Math.random()<dt*120)puff(q.x*PM-ART[q.s.id].len-2,l,Math.random()<.5?FLAMEC[lookOf(q.s.id,l?own().look:r.o.look).flame||1]:'#e8fbff',q.v*PM-140-Math.random()*160,-6+Math.random()*12,.14,6);
 for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt}parts=parts.filter(p=>p.l>0);
 r.rot+=a.vw*dt*1.1;r.rot2+=b?b.vw*dt*1.1:0}

// ---------- Drawing ----------
let W=1,H=1;
function size(){const s=$('stage'),q=devicePixelRatio||1;let lift=0;if(race){const c=dashSize();s.style.height=high()-foot()-(DL.D-DL.side)*c/DL.D+4+'px';lift=(DL.side-DL.hood)*c/DL.D+6}else s.style.height='';const w=s.clientWidth*q,h=s.clientHeight*q;if(!w||!h)return;let px=Math.max(1,Math.round(race?Math.min(w/460,(h-lift*q)/250):view==='home'||view==='meet'?(h>w*1.2?Math.min(w/250,h/430):Math.min(w/440,h/205)):view==='item'||view==='shop'||view==='bay'?Math.min(w/((view==='shop'||view==='bay')&&w>h?322:245),(high()-$('drawer').offsetHeight)*q/Math.max(view==='item'&&w>h?/wing|top/.test(slot)||curLook().wing||curLook().top?ART[S.cur].tall+67:100:86,ART[S.cur].tall+(view==='item'?44:view==='bay'&&S.cur==='van'?48:20))):h>w?w/235:Math.min(w/235,h/(view==='car'?Math.max(128,ART[S.cur].tall+72):92))));
 const need=race?0:view==='meet'?ART[VENUES[pick/5|0].r[pick%5][1]].len+32:view==='home'?(h>w*1.2?226:0):(view==='shop'||view==='bay')&&w>h?312:ART[S.cur].len+(view==='bay'&&S.cur==='van'?50:14);while(px>1&&w/px<need)px--; // never crop a long car
 W=Math.ceil(w/px);H=Math.ceil(h/px);cv.width=W;cv.height=H;H-=Math.round(lift*q/px);g.imageSmoothingEnabled=false}
const ro=new ResizeObserver(()=>{if(!race){size();layout()}if(!race&&tab==='tune'&&$('dyno'))tuneRead()});ro.observe($('stage'));ro.observe($('drawer'));
const dc=$('dcv'),dg=dc.getContext('2d');let DL=null,needle=900,press=0,pressT=0,lastD=0;
const hover=matchMedia('(hover:hover) and (pointer:fine)');
function dashSize(){const q=devicePixelRatio||1,w=innerWidth,h=high()-foot(),tall=w<h&&w<720,css=tall?Math.min(h*.5,w*.98):clamp(h*.44,158,330),z=Math.max(1,Math.round(tall?w*q/262:css*q/154)),W=Math.ceil(w*q/z),D=Math.round(css*q/z);
 $('dash').style.height=css+'px';dc.width=W;dc.height=D;DL=dashLayout(W,D,tall,!!S.man);DL.css=css;DL.edge=0;
 const put=(id,r)=>{const e=$(id);e.style.display=r?'':'none';if(r)Object.assign(e.style,{left:r[0]*z/q+'px',top:r[1]*z/q+'px',width:r[2]*z/q+'px',height:r[3]*z/q+'px'})},p=(a,n)=>a&&[a[0]-n,a[1]-n*2,a[2]+n*2,a[3]+n*3];
 put('b-gas',p(DL.gas,8));put('b-br',p(DL.brake,3));put('b-cl',p(DL.clutch,3));const[x,y,a,b]=DL.shift;put('b-up',[x-4,y-6,a+8,b/2+6]);put('b-dn',[x-4,y+b/2,a+8,b/2+6]);const[nx,ny,r]=DL.nos;put('b-nos',race&&race.me.s.nosT?[nx-r-5,ny-r-5,r*2+10,r*2+10]:null);
 return css}
function dashDraw(a,t){if(!DL)return;const s=a.s,dt=Math.min(.05,(t-lastD)/1000||0);lastD=t;needle+=(a.rpm-needle)*Math.min(1,dt*22);if(t>pressT)press=0;
 const mv=Math.max(120,Math.ceil(s.red/9.549/s.ratios.at(-1)*s.r*2.237/40)*40);
 drawDash(dg,DL,lookOf(S.cur,own().look).dash,{t,dt,rpm:a.rpm,needle,max:Math.ceil(s.red/1000+.3)*1000,red:s.red,heat:a.heat,burn:race.burn,shiftAt:race.burn?1e9:a.gear?Math.min(s.shiftAt[a.gear-1],s.red*2):1e9,mph:a.v*2.237,mmax:mv,gear:a.gear,gears:s.ratios.length,press,in:inp,hasBoost:s.turbo>0,boost:a.boost*clamp((a.rpm/s.red-.2)/.7,0,1),hasNos:s.nosT>0,nos:s.nosT?Math.max(0,a.nosLeft/s.nosT):0,hints:hover.matches,shake:a.rpm>s.red*.96?(t%60<30?1:0):0});
 if(!DL.edge){DL.edge=1;const c=dg.getImageData(2,DL.D-1,1,1).data;$('app').style.background=`rgb(${c[0]},${c[1]},${c[2]})`}}
function draw(){const r=race;if(!r){scene(performance.now());return}
 const a=r.me,b=r.ri,lead=W*(W<520?.1:.2),nose=(q)=>q.x*PM; // car nose sits at x
 const LA=ART[S.cur].len,LB=r.o.car?ART[r.o.car].len:0;
 const want=nose(a)-LA-(a.at==='burn'&&W<520?Math.max(lead,Math.min(W-LA-8,W*.3)):lead)+Math.min(0,a.acc*-2.4);r.cam=r.cam==null?want:r.cam+(want-r.cam)*(r.t<-2.5?.12:1);
 const cam=Math.round(r.cam),Y=TRK.draw(g,W,H,cv.height,r.o.v,cam,r.o.dist*PM),y1=H-26,y0=TRK.lane(H);
 const marks=l=>{g.fillStyle='#08080c';const y=l?y1:y0;for(const[i,v]of r.mark[l]){const x=i*3-cam;if(x>-4&&x<W+4){g.globalAlpha=v;g.fillRect(x|0,y-2,3,5);g.globalAlpha=v*.75;g.fillRect(x|0,y-11,3,4)}}g.globalAlpha=1};
 const wet=l=>{const y=l?y1:y0,x=Math.round(BOX*PM-ART[l?S.cur:r.o.car].len-14-cam),w=ART[l?S.cur:r.o.car].len+20;if(x>W||x+w<0)return;g.fillStyle='#7fb4e02e';g.fillRect(x+8,y-13,w-16,18);g.fillRect(x,y-10,w,12);g.fillStyle='#d8efff55';for(let i=0;i<6;i++)g.fillRect(x+12+i*w/6.4|0,y-11+i*7%14,14+i%3*5,1)};
 // smoke is built from round-cornered blocks, lit from above
 const smoke=l=>{for(const p of parts)if(p.lane===l){const k=p.l/p.m,z=Math.round(p.sz+(1-k)*(p.sz>2?p.m>.9?26:16:0)),x=Math.round(p.x-cam-z/2),y=Math.round((l?y1:y0)+p.y-z/2),q=z>5?Math.max(1,z*.22|0):0;g.globalAlpha=Math.min(1,k*1.3)*.8;g.fillStyle=p.c;g.fillRect(x+q,y,z-q*2,z);if(q){g.fillRect(x,y+q,q,z-q*2);g.fillRect(x+z-q,y+q,q,z-q*2);if(z>9&&p.sz>5){g.fillStyle='#ffffff';g.globalAlpha*=.4;g.fillRect(x+q,y,z-q*2,Math.max(1,z*.14|0))}}}g.globalAlpha=1};
 const spin=q=>q.at==='burn'&&q.spinning,heats=q=>q.s.drv==='AWD'?[q.heat,q.heat]:q.s.drv==='FWD'?[0,q.heat]:[q.heat,0],jig=q=>spin(q)?(performance.now()/45|0)%2:0;
 if(b){wet(0);marks(0)}wet(1);marks(1);
 if(b){const x=nose(b)-LB-cam;if(x>-260&&x<W+60)drawCar(g,r.o.car,r.o.look,x+jig(b),y0,{night:r.o.v===2,rot:r.rot2,blur:b.vw>14,heat:heats(b),pitch:spin(b)?3+jig(b):clamp(b.acc*.4,-2,4)});smoke(0)}
 if(TRK.night(r.o.v)){g.save();g.fillStyle='#fff0c0';for(const[x,y,on]of[[nose(a)-cam,y1,1],[b?nose(b)-cam:0,y0,b]])if(on){const q=g.createLinearGradient(x,0,x+190,0);q.addColorStop(0,'#fff0c04a');q.addColorStop(1,'#fff0c000');g.fillStyle=q;g.beginPath();g.moveTo(x-8,y-34);g.lineTo(x+190,y-46);g.lineTo(x+190,y+4);g.lineTo(x-8,y-26);g.fill()}g.restore()}
 drawCar(g,S.cur,own().look,nose(a)-LA-cam+jig(a),y1-(a.v>25&&Math.random()<.12?1:0),{night:r.o.v===2,rot:r.rot,blur:a.vw>14,heat:heats(a),pitch:spin(a)?4+jig(a):clamp(a.acc*.4,-3,5)});smoke(1);
 if(a.v>38&&!matchMedia('(prefers-reduced-motion:reduce)').matches){g.fillStyle='#ffffff26';for(let i=0;i<(a.v-30)/6;i++){const y=Math.random()*(H-20),w=50+Math.random()*90;g.fillRect(Math.random()*W|0,y|0,w|0,2)}}
 // start lights
 if(r.t<2&&!(r.burn&&a.at==='burn')){g.save();g.scale(2,2);const x=Math.round(W*.4)-7,y=Math.max(6,Y-84);g.fillStyle='#101116';g.fillRect(x-3,y-3,20,66);g.fillRect(x+5,y+60,4,Y-y-50);g.fillStyle='#343741';g.fillRect(x-1,y-1,16,62);
  for(let i=0;i<5;i++){const on=i<3?r.lights===i+1:i===3?r.lights===4&&!r.foul:r.foul,c=i<3?'#ffb52e':i===3?'#4ff07a':'#ff3a2e';if(on){g.globalAlpha=.35;g.fillStyle=c;g.fillRect(x-5,y+i*12-2,24,14);g.globalAlpha=1}g.fillStyle=on?c:mix(c,'#101116',.75);g.fillRect(x+3,y+i*12,8,10);g.fillRect(x+2,y+i*12+1,10,8);if(on){g.fillStyle='#fff';g.fillRect(x+4,y+i*12+2,3,2)}}g.restore()}
 dashDraw(a,performance.now());
 $('p1').style.left=clamp(a.x/r.o.dist,0,1)*100+'%';$('p2').style.display=b?'':'none';if(b)$('p2').style.left=clamp(b.x/r.o.dist,0,1)*100+'%';
 const m=r.msgT>0?r.msg:'';if($('msg').textContent!==m){$('msg').textContent=m;$('msg').className=/Shift up|Green/.test(m)?'hot':''}
 $('tm').textContent=Math.max(0,r.fin||r.t).toFixed(2)}
let last=0;function frame(t){const dt=last?Math.min(.05,(t-last)/1000):.016;last=t;try{if(box){drawBox(t);return}if(race&&!race.paused){step(dt);engineSound(race&&!race.done?race.me:null)}draw()}finally{requestAnimationFrame(frame)}}

// ---------- Controls ----------
const act={gas:'b-gas',clutch:'b-cl',nos:'b-nos',brake:'b-br'};
const hold=(k,v)=>{if(!race||race.paused)v=0;inp[k]=v;$(act[k]).classList.toggle('on',!!v)};
for(const k in act){const b=$(act[k]);b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}audio();hold(k,1)});for(const n of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,()=>hold(k,0))}
for(const [i,d] of [['b-up',1],['b-dn',-1]])$(i).addEventListener('pointerdown',e=>{e.preventDefault();audio();shift(d);$(i).classList.add('on');setTimeout(()=>$(i).classList.remove('on'),90)});
document.addEventListener('contextmenu',e=>{if(race)e.preventDefault()});document.addEventListener('pointerup',audio);
const keys={KeyD:'gas',ArrowRight:'gas',KeyA:'clutch',ArrowLeft:'clutch',KeyX:'brake',KeyN:'nos',ShiftLeft:'nos',ShiftRight:'nos'};
addEventListener('keydown',e=>{if(!race)return;if(e.code==='Escape'){race.paused||race.done?0:pause();return}if(!$('over').hidden)return;if(e.code==='Enter'){e.preventDefault();stage();return}
 if(keys[e.code]){e.preventDefault();audio();hold(keys[e.code],1)}else if(['KeyW','ArrowUp','Space'].includes(e.code)){e.preventDefault();if(!e.repeat)shift(1)}else if(['KeyS','ArrowDown'].includes(e.code)){e.preventDefault();if(!e.repeat)shift(-1)}});
addEventListener('keyup',e=>{if(keys[e.code]&&race)hold(keys[e.code],0)});
size();render();if(document.fonts)document.fonts.ready.then(()=>{if(!race)render(1)});
requestAnimationFrame(frame);
// ---------- Home Screen app: offline copy, lasting storage, install tip on iPhone ----------
if(self.APP){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}try{navigator.storage.persist().catch(()=>{})}catch(e){}document.addEventListener('gesturestart',e=>e.preventDefault());if(!standalone&&'standalone' in navigator&&!S.t)menu('install')}
}
