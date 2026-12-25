// ---------- Car and item art. 1 unit = 1 pixel, 44 px per metre, rear at x=0, ground at y=64 ----------
const hash=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mixC=new Map(),mix=(a,b,t)=>{const k=a+b+t.toFixed(2);let r=mixC.get(k);if(r)return r;const x=rgb(a),y=rgb(b);r='#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('');if(mixC.size>9000)mixC.clear();mixC.set(k,r);return r};
const hsl=(h,s=95,l=58)=>{const f=n=>{const k=(n+h/30)%12,a=s/100*Math.min(l/100,1-l/100);return Math.round(255*(l/100-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const OX=34,OY=52,SW=280,SH=122,INK='#130a24';
const FONT={A:[2,5,7,5,5],R:[6,5,6,5,5],E:[7,4,6,4,7],D:[6,5,5,5,6],L:[4,4,4,4,7],I:[7,2,2,2,7],N:[5,7,7,7,5],T:[7,2,2,2,2],O:[7,5,5,5,7],F:[7,4,6,4,4],U:[5,5,5,5,7],S:[7,4,7,1,7],H:[5,5,7,5,5],P:[7,5,7,4,4]};
const word=(t,x,y,z,put)=>[...t].forEach((c,i)=>FONT[c]&&FONT[c].forEach((r,j)=>{for(let k=0;k<3;k++)if(r&(4>>k))put(x+(i*4+k)*z,y+j*z,z)}));
// Round every corner twice, unless the point is flagged sharp
function smooth(p,q=.22){for(let n=0;n<2;n++){const o=[];p.forEach((b,i)=>{if(b[2]){o.push(b);return}const a=p[(i+p.length-1)%p.length],c=p[(i+1)%p.length];o.push([b[0]+(a[0]-b[0])*q,b[1]+(a[1]-b[1])*q],[b[0]+(c[0]-b[0])*q,b[1]+(c[1]-b[1])*q])});p=o}return p}
function poly(pts,put){let a=1e9,b=-1e9;for(const p of pts){a=Math.min(a,p[1]);b=Math.max(b,p[1])}
 for(let y=Math.floor(a);y<b;y++){const xs=[],Y=y+.5;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];if((p[1]<=Y)!==(q[1]<=Y))xs.push(p[0]+(Y-p[1])*(q[0]-p[0])/(q[1]-p[1]))});
  xs.sort((m,n)=>m-n);for(let i=0;i+1<xs.length;i+=2)for(let x=Math.round(xs[i]);x<Math.round(xs[i+1]);x++)put(x,y)}}
const RED='#ff1f3d',LENS='#fff7c2',BLK='#1d1a28',GRY='#3a3648',CHR='#e6e4ee';
// K = pen: r rect, p polygon, l line, c circle. Colors 'H L P S D' are tones of the paint.
// Length, axles, roof and hood position of each car; cars-art.js adds the rest
const ART={tofu:{len:185,w:[45,151],roof:88,hood:[132,160],tall:59,win:60}};
const LOOK={paint:'#f4f4ff',rim:'#dfe2f0',wheel:0,wing:0,stripe:0,scol:'#ff2e7e',low:0,tint:0,glow:0,kit:0,hood:0,pipe:0,top:0,fin:0,smoke:0,flame:0,dash:0,fit:0};
const DASHDEF={civet:1,kaiser:1,supremo:1,silvra:3,boxer:3,rotor:3,skyliner:3,brawler:4,vento:2};
const RIMDEF={tofu:{wheel:4,rim:'#4a4a5c',stripe:5,scol:'#1d1a28'},boxer:{rim:'#d8a03a'},kaiser:{wheel:1},hauler:{wheel:3},van:{wheel:3},rotor:{wheel:2}};
// Items. r: 0 = everyone has it, 1 common, 2 rare, 3 epic, 4 legendary. Never reorder a list: saves store the index.
const RAR=['Free','Common','Rare','Epic','Legendary'],RC=['#c3d0ff','#9fb4ff','#19d3ff','#ff5fd8','#ffe600'];
const SLOTS={
 stripe:['Decals',[['None',0],['Top stripe',0],['Side stripe',0],['Slashes',0],['Race number',0],['Tofu shop',0],['Hot flames',2],['Checkers',1],['Lightning',2],['Petals',3],['Paint splat',1],['Digital camo',2],['Retro bands',1],['Shark mouth',3],['Circuit',4],['Tiger',3]]],
 fin:['Finish',[['Gloss',0],['Matte',1],['Metal flake',1],['Two-tone fade',2],['Carbon',3],['Chrome',4],['Galaxy',4],['Color shift',3],['Gold plate',4]]],
 kit:['Body kits',[['Stock',0],['Street lip',0],['Touge aero',1],['Wide body',2],['Time attack',3],['Shakotan',3],['Rally',2],['Cyber',4],['Silhouette racer',4],['Drag',3]]],
 fit:['Kit finish',[['Smooth',0],['Bolted',0]]],
 hood:['Hoods',[['Stock',0],['Carbon',1],['Vented',1],['Ram scoop',2],['Blower',3],['Trumpets',3],['Twin turbo',4]]],
 wing:['Wings',[['None',0],['Lip',0],['Sport',0],['Big wing',0],['Ducktail',1],['Double deck',2],['Swan neck',2],['Parachute',3],['Sky wing',4]]],
 wheel:['Wheels',[['Five spoke',0],['Mesh',0],['Three spoke',0],['Dish',0],['Touge eight',0],['Steelies',1],['Turbofan',2],['Star',1],['Split six',1],['Blades',2],['Wires',2],['Buzzsaw',3],['Neon ring',4]]],
 pipe:['Exhausts',[['Stock',0],['Twin tips',1],['Cannon',1],['Side pipe',2],['Sky pipes',3],['Jet',4]]],
 glow:['Underglow',[['Off',0],['Aqua',0],['Red',0],['Yellow',0],['Hot pink',1],['Electric blue',1],['Toxic green',1],['Ice',1],['Orange',1],['Sirens',3],['Rainbow',4],['Pulse',3]]],
 top:['Roof items',[['None',0],['Roof rack',1],['Surfboard',2],['Taxi sign',1],['Tofu box',2],['Traffic cone',1],['Rubber duck',3],['Light bar',2],['Shark fin',2],['Crown',4],['Cat ears',3]]],
 smoke:['Tire smoke',[['White',0],['Pink',1],['Blue',1],['Green',1],['Gold',2],['Black',2],['Rainbow',4]]],
 flame:['Flames',[['Orange',0],['Blue',1],['Green',2],['Pink',2]]],
 tint:['Windows',[['Clear',0],['Dark',0],['Pink',1],['Blue',1],['Gold',2]]],
 dash:['Dashboards',DASHES.map((d,i)=>[d.name,[0,1,2,2,3,3][i]])],
 low:['Ride height',[['Stock',0],['Low',0],['Slammed',0]]]};
const ITEMS=Object.entries(SLOTS).flatMap(([s,[,a]])=>a.map(([name,r],i)=>({id:s+'.'+i,s,i,name,r}))),ITEM=Object.fromEntries(ITEMS.map(x=>[x.id,x]));
const GLOWC=['','#00ffe0','#ff1f3d','#ffe600','#ff2ea6','#2f7bff','#5dff2e','#d8f6ff','#ff8a1f'],SMOKEC=['#ffffff','#ff7ac8','#5fc8ff','#7dff6a','#ffd84a','#4a4458'],FLAMEC=['#ffb52e','#4ad0ff','#6dff5a','#ff6ad8'];
const glowCol=(i,t)=>i===9?(Math.floor(t/180)%2?'#ff1f3d':'#2f7bff'):i===10?hsl(t/6%360):i===11?(Math.sin(t/140)>-.2?'#ff2ea6':'#7a1fd0'):GLOWC[i];
const smokeCol=(i,t)=>i===6?hsl(t/3%360,95,70):mix(SMOKEC[i],'#c8b8e8',Math.random()*.35);

const lookOf=(id,k)=>({...LOOK,dash:DASHDEF[id]||0,...RIMDEF[id],...k});
const cache=new Map(),keep=(k,v)=>{if(cache.size>260)cache.clear();cache.set(k,v);return v};
const TONE=(c,t)=>t===0?c:t>0?mix(c,'#ffffff',t===1?.24:t===2?.6:.85):mix(c,'#260a5a',t===-1?.3:t===-2?.55:.78);
// Bolt-on items shared by every car. y runs down, with the ground at 64.
function gearBack({L,T,lo,x1,A,K,R}){
 const wx=lo+3,wy=T(wx+8),carbon=(x,y,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)R(x+i,y+j,1,1,(i+j)%3?'#2a2838':'#4a4760')},plate=(x,y,w)=>{K.r(x,y,w,1,'H');K.r(x,y+1,w,2,'P');K.r(x,y+3,w,1,'S')};
 if(L.wing===1){K.p([[wx-5,wy-3],[wx+16,wy+1],[wx+16,wy+4],[wx,wy+4]],'P');K.l(wx-5,wy-4,wx+14,wy,'H')}
 if(L.wing===4){K.p([[wx-7,wy-9],[wx+3,wy-6],[wx+24,wy+3],[wx,wy+8]],'P');K.l(wx-7,wy-9,wx+22,wy+1,'H')}
 if(L.wing===2){K.r(wx+5,wy-11,4,13,'D');K.r(wx+19,wy-11,4,13,'D');plate(wx-4,wy-14,31)}
 if(L.wing===3){K.r(wx+9,wy-20,3,22,'#4a4760');K.r(wx+17,wy-20,3,22,'#4a4760');carbon(wx-8,wy-25,38,4);R(wx-8,wy-25,38,1,'#a7a4c4');K.r(wx-11,wy-30,5,14,'P');K.r(wx-11,wy-30,5,1,'H')}
 if(L.wing===5){K.r(wx+8,wy-26,3,28,'#4a4760');K.r(wx+18,wy-26,3,28,'#4a4760');plate(wx-6,wy-29,34);plate(wx-4,wy-17,32);K.r(wx-9,wy-32,4,20,'P')}
 if(L.wing===6){K.l(wx+16,wy+2,wx+12,wy-26,'#a7a4c4',2);K.l(wx+12,wy-28,wx+2,wy-26,'#a7a4c4',2);carbon(wx-10,wy-25,34,5);R(wx-10,wy-25,34,1,'#fff');R(wx-13,wy-29,4,15,L.scol)}
 if(L.wing===7){R(wx-13,wy+10,14,12,L.scol);R(wx-13,wy+10,14,2,'#ffffff');R(wx-8,wy+12,4,10,'#ffe600');K.l(wx-22,58,wx+8,50,'#c8c4de',2);R(wx-25,56,6,6,'#1d1a28')}
 if(L.wing===8){K.l(wx+16,wy+2,wx+4,wy-36,'#ffffff',3);plate(wx-16,wy-40,44);K.p([[wx-20,wy-46],[wx-12,wy-44],[wx-12,wy-28],[wx-20,wy-32]],L.scol);R(wx-14,wy-37,42,1,'#00ffe0')}
 if(L.pipe===0)K.r(lo-3,53,8,3,'#a7a4c4');
 if(L.pipe===1){K.r(lo-5,50,9,3,CHR);K.r(lo-5,54,9,3,CHR);R(lo-6,51,1,1,INK);R(lo-6,55,1,1,INK)}
 if(L.pipe===2){K.p([[lo-12,44],[lo-10,43],[lo+8,50],[lo+8,56],[lo-12,50]],CHR);K.l(lo-10,44,lo+6,51,'#fff');K.r(lo-13,44,2,6,'#ff7a1f');}
 if(L.pipe===4)for(let i=0;i<3;i++){K.l(lo+8,52-i,lo-14-i*5,10-i*12,['#ffffff','#c8c4de','#ffe600'][i],3);K.r(lo-16-i*5,8-i*12,5,3,INK)}
 if(L.pipe===5){K.p([[lo-16,42],[lo+6,39],[lo+6,57],[lo-16,54]],'#c8c4de');K.r(lo-14,43,20,2,'#ffffff');K.r(lo-20,41,5,14,'#6a6488');K.r(lo-20,44,3,8,'#4ad0ff');K.r(lo-6,40,2,17,RED)}
 const rx=A.roof,ry=T(rx);
 if(L.top===1){K.r(rx-26,ry-6,54,2,'#4a4760');for(const q of[-24,0,24])K.r(rx+q,ry-5,2,7,'#4a4760');K.r(rx-18,ry-15,20,9,'#ff7a1f');K.r(rx-18,ry-15,20,2,'#ffb52e');K.r(rx+5,ry-12,16,6,'#2f7bff');K.r(rx+5,ry-12,16,1,'#8fc0ff')}
 if(L.top===2){K.p(smooth([[rx-46,ry-8],[rx-30,ry-11],[rx+40,ry-9],[rx+56,ry-5],[rx+30,ry-3],[rx-40,ry-4]]),'#ffe600');K.l(rx-42,ry-7,rx+48,ry-6,'#ff2e7e',2);K.r(rx-16,ry-4,3,5,INK);K.r(rx+18,ry-4,3,5,INK);K.p([[rx-44,ry-10],[rx-38,ry-18],[rx-34,ry-10]],'#00c8ff')}
 if(L.top===3){K.r(rx-11,ry-10,24,11,INK);K.r(rx-10,ry-9,22,9,'#ffe600');K.r(rx-10,ry-9,22,2,'#fffbb0');for(let i=0;i<5;i++)K.r(rx-9+i*4,ry-4,2,2,INK)}
 if(L.top===4){K.r(rx-15,ry-16,32,17,INK);K.r(rx-14,ry-15,30,15,'#f4f4ff');K.r(rx-14,ry-15,30,3,'#ffffff');K.r(rx-14,ry-2,30,2,'#b8b8d8');word('TOFU',rx-7,ry-10,1,(x,y)=>R(x,y,1,1,RED));K.r(rx-1,ry-18,4,3,'#6a6488')}
 if(L.top===5){K.r(rx-9,ry-2,20,3,'#d8480a');K.p([[rx-1,ry-20],[rx+3,ry-20],[rx+8,ry-2],[rx-6,ry-2]],'#ff7a1f');K.r(rx-3,ry-13,8,3,'#ffffff');K.r(rx-5,ry-7,12,3,'#ffffff')}
 if(L.top===6){K.c(rx-2,ry-6,7,'#ffe600');K.r(rx-12,ry-10,6,4,'#ffe600');K.c(rx+4,ry-15,5.4,'#ffe600');K.r(rx+9,ry-15,6,3,'#ff7a1f');K.r(rx+5,ry-18,2,3,INK);K.r(rx-7,ry-8,8,3,'#ffb800');K.r(rx+1,ry-20,4,1,'#fffbb0')}
 if(L.top===7){K.r(rx-20,ry-5,42,6,INK);for(let i=0;i<5;i++){K.r(rx-18+i*8,ry-7,7,7,'#6a6488');K.r(rx-17+i*8,ry-6,5,5,LENS)}}
 if(L.top===8)K.p([[rx-22,ry-16],[rx-14,ry-14],[rx+8,ry+1],[rx-20,ry+1]],'P');
 if(L.top===9){K.p([[rx-12,ry],[rx-14,ry-14],[rx-6,ry-7],[rx+1,ry-17],[rx+8,ry-7],[rx+16,ry-14],[rx+14,ry]],'#ffd83a');K.r(rx-11,ry-3,25,3,'#f0a818');for(const[q,c]of[[-9,RED],[0,'#00ffe0'],[9,'#ff2ea6']])K.r(rx+q,ry-5,3,3,c)}
 if(L.top===10)for(const q of[-17,13]){K.p([[rx+q-7,ry+2],[rx+q,ry-13],[rx+q+7,ry+2]],'P');K.p([[rx+q-3,ry+1],[rx+q,ry-8],[rx+q+3,ry+1]],'#ff8ac8')}
}
function gearHood({L,T,A,K,R}){
 const [ha,hb]=A.hood,hm=(ha+hb)/2|0,hy=T(hm);
 if(A.scoop&&L.hood<3){K.p([[hm-10,hy+1],[hm-6,hy-5],[hm+7,hy-4],[hm+8,hy+2]],'P');K.l(hm-6,hy-5,hm+6,hy-5,'H');K.r(hm+6,hy-3,2,4,INK)}
 if(L.hood===1)for(let x=ha;x<=Math.min(hb+8,A.len-8);x++)for(let j=0;j<5;j++)R(x,T(x)+j,1,1,j===0?'#8a86a8':(x+j)%3?'#2a2838':'#4a4760');
 if(L.hood===2)for(let i=0;i<4&&ha+i*8<=hb-4;i++){const x=ha+i*8,y=T(x+3);K.r(x,y-1,6,1,'#8a86a8');K.r(x,y,6,2,'#34354a');K.r(x+5,y,2,2,'#08070e')}
 if(L.hood===3){K.p([[hm-16,hy+2],[hm-9,hy-9],[hm+10,hy-9],[hm+12,hy+2]],'P');K.l(hm-9,hy-9,hm+9,hy-9,'H');K.r(hm+8,hy-7,4,7,INK);K.r(hm+9,hy-6,2,1,'#6a6488')}
 if(L.hood===4){K.r(hm-10,hy-6,22,9,'#6a6488');K.r(hm-10,hy-6,22,1,'#fff');K.r(hm-12,hy-14,26,8,CHR);for(let i=0;i<6;i++)K.r(hm-10+i*4,hy-13,1,6,'#8a86a8');K.p([[hm-9,hy-24],[hm+13,hy-24],[hm+9,hy-14],[hm-9,hy-14]],RED);K.r(hm-9,hy-24,22,2,'#ff8a7a');K.r(hm+9,hy-22,4,5,INK);K.r(hm+13,hy-11,3,12,INK)}
 if(L.hood===5)for(let i=0;i<4;i++){K.p([[hm-15+i*8,hy-13],[hm-8+i*8,hy-13],[hm-10+i*8,hy-5],[hm-13+i*8,hy-5]],'#ffd83a');K.r(hm-15+i*8,hy-13,7,1,'#fff8c0');K.r(hm-13+i*8,hy-5,3,7,CHR)}
 if(L.hood===6)for(const q of[-10,8]){K.c(hm+q,hy-6,8,'#6a6488');K.c(hm+q,hy-6,7,CHR);K.c(hm+q,hy-6,4,INK);for(let a=0;a<6;a++)R(hm+q+Math.cos(a)*3,hy-6+Math.sin(a)*3,1,1,'#00ffe0');K.r(hm+q-2,hy+1,5,3,'#ff7a1f')}
}
// Finishes and decals: the color of the paint at one pixel
function paintwork(L,T,x1){
 const base=(x,y)=>{const f=L.fin,P=L.paint;
  if(f===3)return mix(P,L.scol,clamp(((x/x1)*1.5-.25)+((x+y)%2?.05:-.05),0,1));
  if(f===4)return(Math.floor(x/2)+Math.floor(y/2))%2?'#3c3a4c':'#262433';
  if(f===5)return['#f8fbff','#bfe4ff','#6fb0f0','#2b4f9a','#8a6a9a','#f0d8e8','#c0b8d8'][clamp(Math.floor((y-T(x))/5.5),0,6)];
  if(f===6){const h=hash(x*7.3+y*131);return h>.975?'#ffffff':h>.95?'#7ce8ff':mix(mix('#1a0f6a','#c01fb0',clamp(Math.sin(x*.05+y*.09)*.5+.5,0,1)),'#0a0a3a',.25)}
  if(f===7)return hsl((x*1.5+y*3+200)%360,90,60);
  if(f===8)return['#fff6b0','#ffd83a','#f0a818','#b86a10','#ffcf40'][clamp(Math.floor((y-T(x))/8),0,4)];
  return P};
 const decal=(x,y)=>{const s=L.stripe,C=L.scol,d=y-T(x),u=x/x1;switch(s){
  case 1:return d<4&&d>0?C:0;case 2:return y>=36&&y<40||y===42?C:0;case 3:return(x+y*1.3)%46<18&&(x+y*1.3)%46>2&&x>30&&x<x1-26&&d>3?C:0;
  case 6:{const f=x1-6-x,e=22+Math.sin(y*.62)*20+Math.sin(y*1.7)*7+(y>30?18:0);return f<e&&d>2?(f<e*.45?'#ffe600':f<e*.75?'#ff8a1f':C):0}
  case 7:return y>=36&&y<52?((x>>2)+(y>>2))%2?C:0:0;
  case 8:{const k=(x+ (y<34?0:y<42?-14:4)),a=x1*.5-y*.9+36;return Math.abs(k-a)<7-Math.abs(y-38)*.12&&d>2?C:Math.abs(k-a)<9&&d>2?'#ffffff':0}
  case 9:{const cx=Math.floor(x/15),cy=Math.floor(y/12),h=hash(cx*5+cy*17+3);if(h<.25)return 0;const a=x-cx*15-4-h*6,b=y-cy*12-4-h*3,r=Math.hypot(a,b*1.1);return r<1.2?'#ffe600':r<3.8+Math.cos(Math.atan2(b,a)*5)*1.1?(h>.6?C:mix(C,'#ffffff',.5)):0}
  case 10:{let v=0;for(let i=0;i<11;i++){const a=x-20-hash(i)*150,b=y-20-hash(i+30)*36,r=3+hash(i+60)*8;v=v||Math.hypot(a,b)<r+Math.sin(Math.atan2(b,a)*6+i)*2&&(i%3?C:'#ffe600')}return v||0}
  case 11:{const h=hash((x>>2)*3+(y>>2)*57);return h>.72?C:h>.45?mix(L.paint,C,.45):h<.16?mix(L.paint,'#130a24',.6):0}
  case 12:{const k=y-33+Math.round(u*8);return k>=0&&k<12?(k<3?'#ffe600':k===3||k===7?0:k<7?'#ff7a1f':C):0}
  case 13:{const f=x1-x;if(f>44||y<37||y>53)return 0;const j=Math.abs(y-45),o=8-f*.06;return j<o?((x%6<3)===(y<45)&&j>o-5?'#ffffff':'#b00828'):j<o+1.6?INK:0}
  case 14:{const h=hash((x>>3)*9+(y>>3)*31);return(h>.5?y%8===3:x%8===3)||(x%8===3&&y%8===3)?(h>.8?'#ffffff':C):0}
  case 15:{const w=Math.abs((x+Math.sin(y*.3)*5)%17-8),l=(y-T(x))/22;return w<3.6*(1-Math.abs(l-.5))&&x>14&&x<x1-16?C:0}}return 0};
 return{base,decal}}
function wheelSprite(r,st,rim,f){const key='w'+[r,st,rim,f];if(cache.has(key))return cache.get(key);
 const n=Math.ceil(r)*2+1,cv=mk(n,n),g=cv.getContext('2d'),c=n/2,h2=mix(rim,'#ffffff',.65),dk=mix(rim,'#1a0a3a',.5),R=r-3.6,N=[5,10,3,8,8,8,12,5,6,9,16,14,5][st];
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x+.5-c,Y=y+.5-c,d=Math.hypot(X,Y),t=Math.atan2(Y,X)-f/8*Math.PI*2/N;if(d>r+.1)continue;
  let q='#1b1826';if(d>r-1.2)q=Y<-r*.45?'#5a5574':'#0e0b18';else if(d>R+.7)q=Y<0?'#2e2a3e':'#1b1826';
  else if(d>R-.7)q=st===12?'#00ffe0':Y<0?h2:rim;
  else if(f===8)q=d>R*.5?mix(dk,rim,(Math.round(d)%2)*.5+.15):mix(rim,'#ffffff',.2);
  else{const cs=Math.cos(N*t),disc=d<R*.72?(d>R*.35?'#8a86a8':'#4a4760'):'#15101f';q=disc;
   if(st===0&&cs>.35)q=Y<0?h2:rim;if(st===1&&(Math.cos(N*t+d*.8)>.55||Math.cos(N*t-d*.8)>.55))q=(x+y)%2?rim:h2;if(st===2&&cs>.45)q=Y<0?h2:rim;
   if(st===3)q=d>R*.62?(Y<0?mix(rim,'#ffffff',.4):dk):cs>-.1?rim:dk;if(st===4&&cs>.05)q=d>R*.75?h2:Y<0?mix(rim,'#ffffff',.25):rim;
   if(st===5)q=d>R*.55&&d<R*.82&&cs>.4?INK:Y<0?rim:dk;if(st===6)q=d<R*.35?h2:cs>.3?rim:mix(rim,'#ffffff',.3);
   if(st===7&&d<R*(.55+.45*cs))q=Y<0?h2:rim;if(st===8&&(Math.cos(N*t)>.55||Math.cos(N*t+.9)>.8))q=Y<0?h2:rim;
   if(st===9&&Math.cos(N*t+d*.55)>.1)q=Y<0?h2:rim;if(st===10&&cs>.7)q=h2;if(st===11)q=Math.cos(N*t+d*1.1)>-.2?(d>R*.4?rim:h2):INK;if(st===12)q=cs>.4?'#2a2838':d>R*.75?'#0a8a90':INK;
   if(d<R*.27)q=dk;if(d<1.3)q=h2}
  g.fillStyle=q;g.fillRect(x,y,1,1)}
 return keep(key,cv)}
// x = rear of the car, y = ground line. pitch>0 squats the rear
function drawCar(g,id,look,x,y,{rot=0,blur=false,pitch=0,shadow=true,t=performance.now(),night=false,heat=null}={}){
 const L=lookOf(id,look);drawRowCar(g,id,ROWCAR[id](L.kit,L.fit),L,x,y,{rot,blur,pitch,shadow,t,night,heat})}
const CRC=[['#ff7a1f','#c8400a','#ffd23f'],['#2f7bff','#1238c8','#00ffe0'],['#ffe600','#e08a00','#ff2ea6']];
function drawCrate(g,x,y,k,open=0){const[a,b,c]=CRC[k],R=(q,w,e,h,l)=>{g.fillStyle=l;g.fillRect(Math.round(x+q),Math.round(y+w),e,h)};
 if(open>0){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){g.globalAlpha=.22*open;g.fillStyle=i%2?c:'#ffffff';g.beginPath();g.moveTo(x+40,y+14);const an=-Math.PI*(.08+i*.105),s=130*open;g.lineTo(x+40+Math.cos(an-.05)*s,y+14+Math.sin(an-.05)*s);g.lineTo(x+40+Math.cos(an+.05)*s,y+14+Math.sin(an+.05)*s);g.fill()}g.restore()}
 R(-1,13,82,45,INK);R(0,14,80,43,a);R(0,46,80,11,b);R(0,14,80,2,mix(a,'#ffffff',.6));for(let i=0;i<3;i++)R(4+i*26,19,20,24,b),R(5+i*26,20,18,22,mix(a,b,.35)),R(5+i*26,20,18,1,mix(a,'#ffffff',.4));
 for(const q of[0,74]){R(q,14,6,43,c);R(q,14,6,2,'#fff');R(q+2,20,2,2,INK);R(q+2,50,2,2,INK)}
 const l=open*-30;R(-3,2+l,86,13,INK);R(-2,3+l,84,11,a);R(-2,3+l,84,2,mix(a,'#ffffff',.7));R(-2,11+l,84,3,b);R(32,6+l,16,14-open*8,INK);R(33,7+l,14,12-open*8,c);R(38,10+l,4,5,INK)}
// Tracks live in track.js
