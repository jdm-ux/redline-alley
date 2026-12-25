// ---------- Data and drivetrain simulation (no DOM in this file) ----------
// Sprites: 1 unit = 1 pixel, rear of the car at x=0, ground at y=32.
const CARS=[
 {id:'tofu',name:'Tofu 85',tag:'Light, boxy, slides around',price:4000,hp:128,kg:940,red:7600,pk:.68,drv:'RWD',gears:5,fd:4.3,
  r:7,col:'#f2ead8'},
 {id:'civet',name:'Civet Si',tag:'Front-drive screamer',price:5500,hp:158,kg:1040,red:8400,pk:.76,drv:'FWD',gears:5,fd:4.5,
  r:7,col:'#e8c51c'},
 {id:'hauler',name:'Hauler V8',tag:'Farm truck with a secret',price:9000,hp:235,kg:1580,red:5800,pk:.52,drv:'RWD',gears:5,fd:3.7,
  r:8,col:'#2f8f86'},
 {id:'silvra',name:'Silvra K',tag:'Balanced turbo coupe',price:14000,hp:248,kg:1240,red:7400,pk:.62,drv:'RWD',gears:5,fd:4.0,
  r:7,col:'#4c7fc4'},
 {id:'brawler',name:'Brawler 440',tag:'Huge torque, needs tires',price:22000,hp:375,kg:1650,red:6000,pk:.5,drv:'RWD',gears:4,fd:3.6,
  r:8,col:'#d9541e'},
 {id:'boxer',name:'Boxer WR',tag:'All-wheel rally sedan',price:32000,hp:305,kg:1420,red:7200,pk:.58,drv:'AWD',gears:6,fd:4.1,
  r:7,col:'#2c5fb3'},
 {id:'skyliner',name:'Skyliner RS',tag:'Heavy grip, big headroom',price:55000,hp:410,kg:1530,red:8000,pk:.62,drv:'AWD',gears:6,fd:3.9,
  r:7.5,col:'#8d99a6'},
 {id:'supremo',name:'Supremo Z',tag:'Built to take boost',price:78000,hp:500,kg:1480,red:7600,pk:.6,drv:'RWD',gears:6,fd:3.6,
  r:7.5,col:'#e07b1a'},
 {id:'vento',name:'Vento LX',tag:'Mid-engine exotic',price:140000,hp:640,kg:1390,red:8800,pk:.7,drv:'AWD',gears:6,fd:3.7,
  r:7.5,col:'#c92a2a'}];
CARS.push(
 {id:'van',name:'Bento Van',tag:'Tiny, tall and ridiculous',price:3000,hp:64,kg:760,red:8200,pk:.7,drv:'RWD',gears:5,fd:5.0,r:6.4,col:'#4ae0c8'},
 {id:'kaiser',name:'Kaiser M',tag:'Boxy touring car, loves revs',price:18000,hp:262,kg:1210,red:7800,pk:.72,drv:'RWD',gears:5,fd:4.1,r:7,col:'#ff2e3d'},
 {id:'rotor',name:'Rotor 7',tag:'Screams past nine thousand',price:42000,hp:345,kg:1240,red:8800,pk:.74,drv:'RWD',gears:5,fd:4.1,r:7,col:'#ffd400'});
CARS.sort((a,b)=>a.price-b.price);
for(const [i,c] of Object.entries({tofu:'#f4f4ff',civet:'#ffd400',hauler:'#00b8c8',silvra:'#2f7bff',brawler:'#ff6a0a',boxer:'#1f4dff',skyliner:'#7a3cff',supremo:'#ff7a0a',vento:'#ff1f3d'}))CARS.find(x=>x.id===i).col=c;
const CAR=Object.fromEntries(CARS.map(c=>[c.id,c]));
const PARTS=[
 {id:'intake',name:'Intake',d:'More air, a little power everywhere',c:350},
 {id:'exhaust',name:'Exhaust',d:'Frees up power and gets louder',c:400},
 {id:'ecu',name:'Engine computer',d:'Sharper fuel and spark',c:450},
 {id:'engine',name:'Engine build',d:'Power plus a higher redline',c:900},
 {id:'turbo',name:'Turbo',d:'Big power, but only at high revs',c:1200},
 {id:'gearbox',name:'Gearbox',d:'Quicker shifts',c:500},
 {id:'tires',name:'Tires',d:'Less wheelspin off the line',c:450},
 {id:'weight',name:'Weight cut',d:'Strip it out, go quicker',c:600},
 {id:'nos',name:'Nitrous',d:'A bottle to spend once per race',c:800},
 {id:'launch',name:'Launch control',d:'Holds the revs and tames wheelspin off the line',c:700}]; // saves and rivals use this order: only add at the end
const LV=['Stock','Street','Sport','Race','Pro'];
const RAT={4:[2.7,1.75,1.25,.95],5:[3.3,2.05,1.45,1.1,.88],6:[3.3,2.15,1.6,1.25,1.02,.86]};
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
const partCost=(car,p,l)=>Math.round(p.c*[1,2.3,5,10][l]*Math.pow(car.price/4000,.42)/50)*50;

// Body kit bonuses, by kit index. Always helpful, never a penalty. mu = grip, low = extra grip below 15 m/s,
// high = extra grip building with speed, air = drag, kg = weight, shift = shift time, cash = race winnings.
const KITB=[{},{t:'Cuts through the air',air:.92},{t:'Lighter, less drag',kg:.991,mu:1.012,air:.94},{t:'More grip everywhere',mu:1.045},{t:'Light, grips harder with speed',kg:.987,mu:1.015,high:.06},
 {t:'Crowd favorite, wins pay 10% more',cash:1.1},{t:'Better launch grip',mu:1.01,low:.045},{t:'Slips through the air',air:.76},{t:'Less drag, more grip',air:.84,mu:1.02},{t:'Hardest launch',kg:.993,mu:1.01,low:.09}];
const FITB=[{t:'Smooth: 8% less drag',air:.92},{t:'Bolted: lighter, a touch more grip',kg:.995,mu:1.008}];
function spec(id,parts={},tune={},kit=0,fit=0,eng){const kb=KITB[kit]||KITB[0],fb=kit?FITB[fit]||FITB[0]:{};
 const c=CAR[id],E=engOf(id,eng),E0=ENG['car.'+id],dk=E.kg-E0.kg,p=k=>k==='turbo'?Math.min(parts[k]||0,E.boost):parts[k]||0,red=E.red+p('engine')*200,r=c.r*.043;
 const shape=x=>Math.max(.2,1-E.w*(x-E.pk)**2);
 let best=0;for(let x=.3;x<=1;x+=.01)best=Math.max(best,shape(x)*x);
 const T0=E.hp*745.7/(best*E.red/9.549);
 const mul=(1+.045*p('intake'))*(1+.045*p('exhaust'))*(1+.045*p('ecu'))*(1+.06*p('engine'));
 const torque=rpm=>{const x=rpm/red,b=clamp((x-.34)/.3,0,1);return T0*mul*shape(x)*(1+.12*p('turbo')*b*b*(3-2*b))};
 let hp=0,nm=0;for(let q=1500;q<=red;q+=50){const t=torque(q);nm=Math.max(nm,t);hp=Math.max(hp,t*q/9.549/745.7)}
 const g=(tune.g&&tune.g.length===c.gears?tune.g:RAT[c.gears]),fd=(tune.fd||c.fd)*E.red/c.red,ratios=g.map(x=>x*fd);
 const s={id,eng:E.id,kind:E.kind,shift:dk/c.kg*.15,m:(c.kg+dk)*(1-.045*p('weight'))*(kb.kg||1)*(fb.kg||1)+70,mu:(1.05+.19*p('tires'))*(1+.006*p('weight'))*(kb.mu||1)*(fb.mu||1),low:(kb.low||0)-dk*.00025,high:kb.high||0,air:.4*(kb.air||1)*(fb.air||1),drv:c.drv,red,idle:900,torque,hp,nm,ratios,r,
  shiftT:.42-.08*p('gearbox'),nosT:p('nos')?1.5+.6*p('nos'):0,nosP:.14+.05*p('nos'),turbo:p('turbo'),launch:p('launch')};
 s.over=nm*ratios[0]/r/(s.mu*s.m*9.81*(c.drv==='AWD'?1:.6)); // how easily first gear breaks the tires loose
 s.shiftAt=ratios.map((G,i)=>{const n=ratios[i+1];if(!n)return red*2;
  for(let q=red*.65;q<red*.975;q+=40)if(torque(q)*G<torque(q*n/G)*n)return q;return red*.975});
 return s}

// Tire heat: 0 cold, .5 warm, about .8 best, over 1 overheated. Warm tires grip exactly as the garage figures say.
const HEAT=[[0,.94],[.35,.98],[.5,1],[.65,1.03],[.8,1.05],[.95,1.05],[1.1,.95],[1.35,.9]];
const tireGrip=h=>{if(h==null)return 1;for(let i=1;i<HEAT.length;i++)if(h<=HEAT[i][0]){const[a,b]=HEAT[i-1],[c,d]=HEAT[i];return b+(d-b)*(h-a)/(c-a)}return .9};
const tireName=h=>h<.35?'Cold':h<.65?'Warm':h<1?'Hot':'Overheated';
const LCW=[0,.4,.6,.8,1]; // how firmly each launch control level can cut the gas
class Run{
 constructor(s){Object.assign(this,{s,x:0,v:0,vw:0,rpm:s.idle,gear:0,gas:0,clutch:0,nos:0,nosLeft:s.nosT,eng:0,shiftLeft:0,cut:0,acc:0,slip:0,spinning:0,top:0,manual:false,boost:0,brake:0,heat:null,wet:false,lc:false})}
 shift(d){const n=this.gear+d;
  if(n<0||n>this.s.ratios.length||this.shiftLeft>0)return false;
  if(this.manual&&this.clutch<.5)return null; // grind
  this.gear=n;this.eng=0;
  if(!this.manual)this.shiftLeft=n===1&&d>0?.001:this.s.shiftT;
  return true}
 step(dt){const s=this.s;
  const shifting=this.shiftLeft>0;if(shifting)this.shiftLeft-=dt;
  const G=this.gear?s.ratios[this.gear-1]:0;
  // clutch engagement
  let target=(!G||shifting||this.clutch>.5)?0:1;
  this.eng=target?Math.min(1,this.eng+dt/(this.gear===1&&this.v<4?.28:.09)):0;
  let e=this.eng*clamp((this.rpm-s.idle*.95)/(s.idle*.8),0,1);
  if(this.vw*G/s.r*9.549>s.idle*1.5)e=this.eng;
  // engine
  if(this.rpm>s.red*1.012)this.cut=.055;
  if(this.cut>0)this.cut-=dt;
  let gas=(shifting||this.cut>0)?0:this.gas;
  const hold=this.wet&&this.brake>.5&&this.gas>.05; // burnout: the brake holds the car, not the driven wheels
  if(this.lc&&s.launch&&!this.wet&&gas>0){if(this.v<18&&this.eng>0){const m=lcMap(s),pull=G?(s.red*m[1]/9.549/G*s.r-this.v)/Math.max(this.v,4):0; // never drop the engine out of its power
    gas*=1-m[0]*(1-clamp(1-(this.slip-Math.max(.16,pull))*4,.08,1))}else if(!target&&this.v<.5&&!shifting&&this.rpm>s.red*.6)gas=0}
  let T=s.torque(this.rpm)*gas;
  this.nosOn=this.nos&&this.nosLeft>0&&gas>.5&&G>0;
  if(this.nosOn){T+=s.nm*s.nosP*1.6;this.nosLeft-=dt}
  if(gas<.05)T-=22+this.rpm*.009;
  this.boost+=((gas>.3?clamp((this.rpm/s.red-.3)/.3,0,1):0)-this.boost)*dt*5;
  const we=this.rpm/9.549,ww=this.vw/s.r,cap=s.nm*2.3*e;
  const Tc=G?clamp((we-ww*G)*20,-cap,cap):0;
  this.rpm=Math.max(s.idle,(we+(T-Tc)/.16*dt)*9.549);
  // tires
  const W=s.m*9.81,tr=this.acc/9.81*.21,n=s.drv==='AWD'?1:s.drv==='FWD'?.62-tr+s.shift*.3:.5+tr-s.shift;
  this.slip=(this.vw-this.v)/Math.max(this.v,4);
  const F=s.mu*tireGrip(this.heat)*(this.wet?.3:1)*(1+s.low*clamp((15-this.v)/5,0,1)+s.high*clamp(this.v/50,0,1))*W*clamp(n,.2,1)*Math.sin(1.5*Math.atan(10*this.slip));
  const loss=s.drv==='AWD'?.8:.86;
  this.vw=Math.max(0,this.vw+(Tc*G/s.r*(Tc>0?loss:1)-F-(hold?0:this.brake)*W*.3)/45*dt);
  let a=(F-s.air*this.v*this.v-.013*W*(this.v>.1?1:0)-(this.brake*W*.55*(this.v>.2?1:0)))/s.m;
  if((this.v<=0&&a<0)||(hold&&this.v<.3)){a=0;if(hold)this.v=0}
  this.acc+=(a-this.acc)*dt*12;
  this.v=Math.max(0,this.v+a*dt);this.x+=this.v*dt;this.top=Math.max(this.top,this.v);
  this.spinning=this.slip>.3&&this.vw-this.v>1.2;
  if(this.heat!=null)this.heat=clamp(this.heat+(this.spinning?(this.wet?.3:.07)*clamp((this.vw-this.v)/9,.3,1.25):-.012)*dt,.1,1.35)}
}
// Computer driver. skill 0..1. t = seconds since green
function drive(r,t,sk,react){const s=r.s;
 if(t<react){r.gas=r.rpm<s.red*(s.over<1.4?.85:.6)?1:0;return}
 if(!r.gear)r.shift(1);
 const lim=.3-.12*sk;
 const k=Math.max(1,s.over*.7);r.gas=r.slip>lim?clamp(1-(r.slip-lim)*7*k,.03/k,1):1;
 if(r.gear&&r.rpm>s.shiftAt[r.gear-1]*(.86+.14*sk)&&r.vw*s.ratios[r.gear-1]/s.r*9.549>r.rpm*.85&&(r.slip<.4||r.v>8))r.shift(1);
 r.nos=r.gear>=2&&r.slip<.2?1:0}
// Seconds for someone who only floors it: what launch control helps with
function floorIt(s,dist){const r=new Run(s);r.lc=true;let t=-.8,q=0;const dt=.0008;
 while(r.x<dist&&t<50){r.gas=1;if(t>=0&&(!r.gear||r.rpm>s.shiftAt[r.gear-1]&&t-q>.5)){q=t;r.shift(1)}r.step(dt);t+=dt}
 return t}
// Launch control tunes itself to the car: tries each setting its level allows (none included) and keeps the quickest
const lcMemo={};function lcMap(s){if(s.lcm)return s.lcm;const k=[s.id,s.eng,s.launch,s.m,s.mu,s.hp,s.low,s.nosT,s.ratios.map(x=>x.toFixed(3))].join();if(lcMemo[k])return s.lcm=lcMemo[k];
 let b=null;const go=m=>{s.lcm=m;const t=floorIt(s,402);if(!b||t<b[0]-1e-6)b=[t,m]};go([0,.6]);for(let i=1;i<=s.launch;i++)for(const p of[.5,.64,.78])go([LCW[i],p]);
 return s.lcm=lcMemo[k]=b[1]}
function estimate(s,dist,sk=1){const r=new Run(s);let t=-.8;const dt=.0008;
 while(r.x<dist&&t<50){drive(r,t,sk,0);r.step(dt);t+=dt}
 return{t,v:r.v}}
function autoTune(id,parts,dist,kit=0,fit=0,eng){let b=null;
 const go=(lo,hi,st)=>{for(let fd=lo;fd<=hi+.01;fd+=st){const t=estimate(spec(id,parts,{fd},kit,fit,eng),dist).t;if(!b||t<b.t)b={t,fd:+fd.toFixed(2)}}};
 go(1.8,5.6,.2);go(Math.max(1.8,b.fd-.15),Math.min(5.6,b.fd+.15),.05);return b}
// ---------- Engines ----------
// Saved by id. kind = layout, art and sound; pk = where power peaks; w = how peaky; kg = engine weight; boost = highest turbo level; r = rarity (crate engines)
const ENGINES=[
 {id:'cricket',name:'Cricket 1.6',kind:'i4',hp:195,red:9200,pk:.8,w:1.7,kg:88,boost:2,price:5000,col:'#ff3b46'},
 {id:'gust',name:'Gust 2.0 Turbo',kind:'i4t',hp:265,red:7600,pk:.62,w:1.6,kg:140,boost:4,price:11000,col:'#2f8bff'},
 {id:'drumline',name:'Drumline 2.5',kind:'f4t',hp:310,red:7200,pk:.56,w:1.5,kg:128,boost:4,price:16000,col:'#28c76a'},
 {id:'corner',name:'Corner V8',kind:'v8',hp:350,red:6600,pk:.56,w:1.3,kg:205,boost:3,price:17000,col:'#ff7a1a'},
 {id:'longbow',name:'Longbow 3.0',kind:'i6',hp:330,red:8300,pk:.75,w:1.5,kg:158,boost:2,price:19000,col:'#8a5cff'},
 {id:'spindle',name:'Twin Spindle',kind:'ro',hp:360,red:9600,pk:.78,w:1.7,kg:104,boost:4,price:26000,col:'#ffd21f'},
 {id:'haybale',name:'Haybale 7.4',kind:'bb',hp:510,red:5900,pk:.5,w:1.2,kg:315,boost:2,price:34000,col:'#ff4fa0'},
 {id:'ironside',name:'Ironside 3.0 Turbo',kind:'i6t',hp:500,red:7800,pk:.61,w:1.6,kg:222,boost:4,price:48000,col:'#00d0c0'},
 {id:'falsetto',name:'Falsetto V10',kind:'v10',hp:620,red:9100,pk:.74,w:1.5,kg:210,boost:2,price:95000,r:3,col:'#ff3b46'},
 {id:'cathedral',name:'Cathedral V12',kind:'v12',hp:740,red:8900,pk:.7,w:1.3,kg:275,boost:3,price:150000,r:3,col:'#ffcf4a'},
 {id:'runway',name:'Runway Turbine',kind:'jet',hp:1250,red:14000,pk:.62,w:.9,kg:340,boost:0,price:400000,r:4,col:'#ff7a1a'}]; // crates only
const KIND={i4:'four',i4t:'turbo four',f4t:'flat four',i6:'six',i6t:'turbo six',v8:'V8',bb:'big-block V8',v10:'V10',v12:'V12',ro:'rotary',jet:'turbine'};
// The engine each car leaves the factory with is an engine too: 'car.tofu' and so on
for(const[id,kind,kg]of[['van','i4',62],['tofu','i4',118],['civet','i4',112],['hauler','v8',232],['silvra','i4t',146],['kaiser','i4',132],['brawler','bb',305],['boxer','f4t',140],['rotor','ro',112],['skyliner','i6t',236],['supremo','i6t',230],['vento','v12',262]]){const c=CAR[id];ENGINES.push({id:'car.'+id,car:id,name:c.name+' '+KIND[kind],kind,hp:c.hp,red:c.red,pk:c.pk,w:1.5,kg,boost:4,price:Math.round(c.price*.35/50)*50,col:c.col})}
const ENG=Object.fromEntries(ENGINES.map(e=>[e.id,e])),EPARTS=['intake','exhaust','ecu','engine','turbo']; // these upgrades stay with the engine
const engOf=(id,e)=>ENG[e]&&!(ENG[e].car===id)?ENG[e]:ENG['car.'+id];
const lv=(n,nos=0)=>Object.fromEntries(PARTS.map(p=>[p.id,p.id==='nos'?nos:Math.floor(n)+((PARTS.indexOf(p)%4)/4<n%1?1:0)]));
const VENUES=[
 {name:'Harbor Road',dist:201,label:'Eighth mile',r:[
  ['Milo','tofu',0,-.3,500,'#7fa35a'],['Dockside Dee','civet',.25,.3,700,'#d65a7a'],['Nines','civet',.5,.6,1000,'#f2f2ea'],['Big Ron','hauler',0,.55,1400,'#8a5a3a'],['Captain Salt','silvra',.25,.75,3500,'#1f6f78']]},
 {name:'Canyon Flats',dist:402,label:'Quarter mile',r:[
  ['Juniper','silvra',.25,.6,2000,'#5c8f3e'],['Rattle','hauler',1.25,.6,2500,'#c23b2a'],['Coyote','brawler',.75,.7,3100,'#e3b23a'],['Sunny Vale','tofu',3,.85,4000,'#ff8a3c'],['Mesa Queen','brawler',2,.8,9000,'#23201f']]},
 {name:'Old Town',dist:402,label:'Quarter mile',r:[
  ['Wick','boxer',2,.75,5500,'#2f7a55'],['Patch','civet',4,.88,6500,'#e8e2d0'],['Lantern','skyliner',1.75,.82,8000,'#e0862e'],['Madame Ohm','silvra',3,.9,10000,'#b8325a'],['The Clockmaker','skyliner',2.5,.94,24000,'#2a2f36']]},
 {name:'North Airfield',dist:804,label:'Half mile',r:[
  ['Tailwind','supremo',2,.85,12000,'#e9e4da'],['Bravo Six','boxer',3.5,.9,15000,'#59683c'],['Vix','vento',1.75,.9,18000,'#f0c419'],['Afterburn','supremo',3.25,.94,24000,'#a81e1e'],['Zero','vento',3.25,.98,75000,'#121214']]}];
