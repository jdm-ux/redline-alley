// ---------- Body kits. Smooth: molded in, painted, no seams. Bolted: separate black panels, visible gaps and bolts ----------
const KITDEF=[{},{dy:2},{dy:2},{dy:4},{dy:3},{dy:5},{dy:-4},{dy:3},{dy:4},{dy:0}];
// The kits are laid out on the Tofu. For another car, mx and mh move every point to the same place on that car's body.
function KITS(k,bolt,{L,layer,set:S0,get,top,inArch,AX,HA,RA,up,mx=x=>x,mh=(x,h)=>h,hatch=0,tall=0,cab=0,panda=0}){const S1=S0;S0=(l,X,h,c)=>{if(l.length)S1(l,X,h,c)};let K=layer('kit');const KM=K,KW=layer('kwing'),KH=layer('khood');if(!k)return;
 const rise=HA[0]+RA[0]-27.6,M=([X,h])=>k===6&&cab&&h>=53&&X>36&&X<96?[X+cab[0],h+cab[1]]:[mx(X),mh(X,h)],lid=p=>hatch&&p.every(q=>q[1]>=38&&q[0]<=24),MP=p=>lid(p)?p.map(([X,h])=>[X+7,h+top(20)-45]):p.map(M);
 const set=(l,X,h,c)=>{const a=Math.round(mx(X)),b=Math.max(a,Math.round(mx(X+1))-1),y=Math.round(mh(X,h)),y0=panda?y:Math.min(y,Math.round(mh(X,h-1))+1);for(let x=a;x<=b;x++)for(let q=y0;q<=y;q++)S0(l,x,q,c)};
 const row=(l,a,b,h,c)=>{const y=Math.round(mh((a+b)/2,h));for(let x=Math.round(mx(a));x<=Math.round(mx(b));x++)S0(l,x,y,c)},col=(l,X,a,b,c)=>{const x=Math.round(mx(X));for(let y=Math.round(mh(X,a));y<=Math.round(mh(X,b));y++)S0(l,x,y,c)};
 const B=!!bolt,names=['body','glass','trim','bumpers','lights','exhaust','kit'];
 const inside=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
 const each=(p,f)=>{const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);for(let X=Math.floor(Math.min(...xs));X<=Math.max(...xs);X++){const c=[];for(let h=Math.ceil(Math.max(...ys));h>=Math.min(...ys);h--)if(inside(p,X+.01,h+.01))c.push(h);if(c.length)f(X,c)}};
 const cut=p=>tall?0:each(p.map(M),(X,c)=>c.forEach(h=>names.forEach(n=>S0(L[n],X,h,'.'))));
 const bolts=q=>q.forEach(([X,h])=>{X=Math.round(X);h=Math.round(h);S0(K,X,h,'U');S0(K,X,h-1,'o')});
 // one panel, in either finish
 const panel=(p,o={})=>{const b0=o.b&&(lid(p)?o.b.map(([X,h])=>[X+7,h+top(20)-45]):o.b.map(M));p=MP(p);const m=o.m??(B?'black':'paint'),on=(X,h)=>inside(p,X+.01,h+.01);each(p,(X,c)=>c.forEach((h,i)=>{if(!o.over&&inArch(X,h))return;const n=c.length,f=i/n;let v;
   if(m==='paint')v=i===0?'a':f<.5?'b':f<.82?'c':'d';else v=i===0?'k':f<.45?'l':'m';
   if(m==='black'&&(o.seam??1)&&(!on(X-1,h)||!on(X+1,h)||!on(X,h+1)))v='o';else if(m==='black'&&!on(X,h+2))v='k';
   S0(K,X,h,v)}));if(B&&b0)bolts(b0)};
 const hole=(p,c='O')=>each(p.map(M),(X,q)=>q.forEach((h,i)=>{if(!inArch(X,h))S0(K,X,h,i===0?'o':c)}));
 // molded cars lose the black lower half: one color from roof to skirt
 const mold=()=>{if(!panda)return;for(let X=0;X<=184;X++)for(let h=8;h<=27;h++){const q=['body','trim','bumpers'].some(n=>get(L[n],X,h)!=='.');if(!q||inArch(X,h)||(X<=11&&h>=29))continue;const g=get(L.body,X,h)==='o'&&X>60&&X<130;for(const n of['trim','bumpers'])S0(L[n],X,h,'.');S0(L.body,X,h,g?'d':h===27?'c':h>=20?'b':h===19?'a':h===18?'c':h>=14?'c':'d')}
  for(let X=177;X<=182;X++){S0(L.lights,X,28,'d')}};
 const flare=(i,w,t,o={})=>{const a=AX[i],hc=HA[i],R=RA[i],rx=R+w,ry=R+t;for(let X=a-Math.ceil(rx);X<=a+rx;X++)for(let h=(o.lo??8);h<=hc+ry;h++){if(inArch(X,h))continue;const dx=X-a,dy=Math.max(0,h-hc);let q;
    if(B)q=Math.max(Math.abs(dx)/rx,dy/ry,(Math.abs(dx)/rx+dy/ry)/1.42);else q=Math.hypot(dx/rx,dy/ry);if(q>1)continue;
    const r=Math.hypot(dx,h-hc),f=(r-R)/(Math.max(1,(r/q)-R));let v;
    if(B){v=q>.955?'o':r<R+1.2?'k':f>.72?'k':f>.4?'l':'m'}
    else{v=r<R+1.1?'d':f>.9?'c':f>.62?'b':f>.36?(h>hc+6?'a':'b'):'c';if(h<16)v=v==='a'?'b':v==='b'?'c':'d'}
    S0(K,X,h,v);for(const n of['trim','bumpers'])if(!(n==='trim'&&h>38))S0(L[n],X,h,'.')}
  if(B)for(const d of[-78,-46,-15,15,46,78]){const s=Math.sin(d*Math.PI/180),c=Math.cos(d*Math.PI/180),e=.84/Math.max(Math.abs(s),c,(Math.abs(s)+c)/1.42);bolts([[a+Math.round(s*rx*e),hc+Math.round(c*ry*e)]])}};
 const wing=(x0,x1,h,feet,o={})=>{K=KW;const rw=(a,b,y,c)=>{for(let X=a;X<=b;X++)S0(K,X,y,c)},sh=hatch?9:0,T0=X=>Math.round(hatch?top(X)-1:mh(X,43)),dh=hatch?top(20)-43-Math.round((h-43)*.4):Math.round(mh(10,46))-46;x0+=sh;x1+=sh;h+=dh;
  for(let[a,b,c]of feet){a+=sh;c+=sh;if(hatch)a=Math.max(a,13);b=b>47?b+dh:T0(a);const n=h-b;for(let q=0;q<=n;q++){const X=Math.round(a+(c-a)*q/n);rw(X,X+(o.fat||1),b+q,'l');S0(K,X,b+q,'k')}}
  const m=o.m??(B?'black':'paint');for(let X=x0;X<=x1;X++){const u=h+Math.round((o.rake??.12)*(X-x0)*-1+(x1-x0)*(o.rake??.12));S0(K,X,u+1,m==='paint'?'a':'k');S0(K,X,u,m==='paint'?'b':'l');S0(K,X,u-1,m==='paint'?'d':'m')}
  const e=o.end??5;for(let q=-e;q<=4;q++)rw(x0-1,x0+(o.ew||6),h+2+q,m==='paint'?(q===4?'a':'c'):(q===4?'k':'l'));K=KM};
 const exh=(X,h,n=7)=>{row(K,X,X+n,h+1,'U');row(K,X,X+n,h,'u');row(K,X,X+n,h-1,'x');col(K,X,h-1,h+1,'o')};
 const skirt=(h0,h1,o={})=>panel([[61,h1],[133,h1+(o.kick||0)],[136,h0],[59,h0]],{b:[[68,h1-2],[84,h1-2],[100,h1-2],[116,h1-2],[130,h1-2]],...o});
 const vents=(X,n=4)=>{if(tall)return;for(let i=0;i<n;i++){const x=Math.round(mx(X))+i*4;S0(K,x,top(x)-1,'o');S0(K,x+1,top(x+1)-1,'o');S0(K,x+1,top(x)-2,'m');S0(K,x+2,top(x)-2,'o')}};
 ({
 1(){panel([[164,13],[185,14],[189,7],[164,7]],{b:[[171,11],[178,11]]});skirt(6,12);panel([[-3,13],[17,13],[20,8],[-1,8]],{b:[[4,11],[12,11]]});
  if(B)panel([[-3,47],[1,48],[17,44],[17,42],[0,43]],{seam:0,b:[[4,44],[12,43]]});else panel([[-3,48],[1,48],[19,43],[19,41],[3,40]])},
 2(){if(!B)mold();cut([[184,28],[190,28],[190,5],[184,5]]);
  panel([[165,B?20:27],[184,B?20:28],[188,22],[189,7],[163,7]],{b:[[170,17],[186,18]]});hole([[172,18],[187,18],[188,11],[175,11]]);row(K,176,187,15,'l');
  if(!B)row(K,167,189,7,'m');flare(0,4,4);flare(1,4,4);skirt(6,B?14:17,{kick:3});if(!B)hole([[120,17],[131,18],[126,12]],'m');
  panel([[-4,B?19:27],[B?14:30,B?19:27],[B?18:31,8],[2,8]],{b:[[2,16],[10,16]]});row(K,2,17,8,'m');exh(-5,12);
  panel([[-6,51],[-2,51],[20,45],[20,41],[1,40]],{b:[[3,44],[14,43]]});vents(140,4)},
 3(){if(!B)mold();flare(0,9,9);flare(1,9,9);
  panel([[166,B?18:26],[185,B?18:27],[190,20],[194,6],[162,6]],{b:[[172,15],[186,15]]});hole([[173,B?15:20],[188,B?15:20],[190,11],[175,11]]);
  if(B)panel([[164,9],[197,9],[197,6],[164,6]],{seam:0,b:[]});skirt(6,B?15:18,{kick:2});panel([[-5,B?20:27],[B?14:30,B?20:27],[B?18:31,8],[2,8]],{b:[[1,16],[9,16]]});exh(-7,12,8);exh(-7,16,8);
  if(B)wing(-12,16,60,[[4,43,0],[13,43,9]],{end:6});else panel([[-10,55],[-5,55],[8,48],[24,45],[24,41],[1,39]]);vents(139,5)},
 4(){if(!B)mold();flare(0,6,8);flare(1,6,8);
  panel([[166,B?19:27],[184,B?19:28],[188,20],[189,8],[163,8]],{b:[[171,16]]});hole([[171,19],[187,19],[188,11],[173,11]]);
  panel([[160,8],[200,8],[200,5],[160,5]],{m:'black',seam:0});for(const h of[21,16])panel([[172,h+1],[189,h+5],[191,h+4],[176,h-1]],{m:B?'black':'paint',seam:0});
  col(K,196,8,17,'u');col(K,192,8,19,'u');
  skirt(5,B?13:16);panel([[60,7],[138,7],[138,4],[60,4]],{m:'black',seam:0});for(const x of[118,125,132])panel([[x-4,10],[x,16],[x+2,16],[x+2,7],[x-4,7]],{m:'black',seam:0});
  panel([[-4,B?20:27],[B?14:30,B?20:27],[B?18:31,B?14:9],[0,14]],{b:[[2,17],[10,17]]});for(const x of[-9,-3,3,9])panel([[x,12],[x+12,14],[x+13,6],[x-2,6]],{m:'black'});exh(-5,17,7);
  wing(-17,15,68,[[8,44,-2],[16,44,7]],{end:10,ew:9,rake:.2,fat:1});vents(136,6);for(let i=0;i<3;i++)panel([[143+i*5,33-i*.3|0],[146+i*5,33],[144+i*5,30],[141+i*5,30]],{m:'black',seam:0,over:0})},
 5(){if(!B)mold();flare(0,5,3);flare(1,5,3);
  panel([[166,B?17:26],[184,B?17:27],[188,17],[201,11],[201,7],[163,7]],{b:[[172,14],[184,13],[194,10]]});hole([[172,B?13:20],[185,B?13:20],[187,14],[175,12]]);
  skirt(7,B?14:17);panel([[-6,B?18:26],[B?14:30,B?18:26],[B?18:31,8],[-2,8]],{b:[[1,15],[9,15]]});
  if(B)wing(-8,14,51,[[3,43,2],[11,43,9]],{end:2,ew:3});else panel([[-12,50],[-8,51],[22,46],[22,41],[1,39]]);
  for(const[a,t]of[[-8,80],[-3,72]])for(let h=11;h<=t;h++){const X=Math.round(a+3-(h-11)*.17);if(h<14)row(K,X,14,h,h===13?'U':h===12?'u':'x');else{set(K,X-1,h,'x');set(K,X,h,'u');set(K,X+1,h,'U')}if(h===t)row(K,X-1,X+1,h,'o')}},
 6(){flare(0,6,6);flare(1,6,6);if(!B)mold();
  panel([[164,B?21:27],[184,B?21:28],[188,20],[182,9],[166,9]],{b:[[171,18],[180,18]]});panel([[172,14],[187,17],[181,7],[166,7]],{m:'black',seam:0});for(let i=0;i<4;i++)set(K,172+i*3,11+i,'u');
  skirt(9,14);panel([[-3,B?20:27],[B?14:29,B?20:27],[B?17:29,12],[2,12]],{b:[[2,17],[10,17]]});
  for(const a of[27,133])panel([[a-3,15],[a+1,15],[a,1],[a-5,1]],{m:'black',seam:0}),row(K,a-4,a-1,4,'R'),row(K,a-4,a-1,5,'R');
  const lamp=(x,y,r)=>{[x,y]=M([x,y]).map(Math.round);for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(Math.hypot(a,b)<=r+.3)S0(K,x+(a>1?1:a),y+b,a>=1?'w':a===0?'W':'l')};
  panel([[160,40],[177,37],[177,34],[160,36]],{m:'black',seam:0});lamp(176,41,5);lamp(168,43,5);
  if(B){panel([[70,64],[84,64],[90,60],[68,60]],{b:[[74,62]]});row(K,87,89,61,'o');row(K,86,88,62,'o');wing(-6,16,56,[[4,43,2],[12,43,10]],{end:4})}
  else{panel([[62,63],[84,65],[92,60],[62,58]]);row(K,89,90,61,'o');row(K,87,89,62,'o');row(K,85,87,63,'o');panel([[40,60],[60,61],[66,57],[54,53]])}
  exh(-3,14,6)},
 7(){if(!B)mold();cut([[146,42],[192,18],[196,18],[196,46],[146,46]]);cut([[166,30],[190,30],[190,18],[166,18]]);
  // a wedge nose with a light blade, covered rear wheels and a flying buttress tail
  panel([[126,43],[150,40],[192,17],[196,10],[194,7],[163,7],[165,27],[150,36]],{b:[[140,38],[156,33],[172,24],[184,17]]});for(let X=166;X<=191;X++){const h=Math.round(29-(X-166)*.55);set(K,X,h,'C');set(K,X,h-1,X%4?'n':'C')}
  panel([[172,14],[193,14],[195,10],[174,9]],{m:'black',seam:0});flare(1,7,9);
  panel([[25,29+rise],[62,29+rise],[70,20],[66,7],[22,7],[20,20]],{over:1,b:[[28,26],[60,26],[27,11],[62,11]]});for(let i=0;i<3;i++)row(K,30+i*2,56-i*2,22-i*4,B?'o':'d');row(K,28,60,27+rise,'C');
  skirt(6,B?16:19,{kick:4});row(K,68,130,9,'C');panel([[-8,B?22:28],[20,B?22:28],[20,8],[0,8]],{b:[[0,18],[12,18]]});row(K,-6,10,32,'C');row(K,-6,10,31,'C');
  panel([[-14,52],[-9,53],[34,57],[62,60],[62,57],[20,44],[0,39]],{b:[[0,46],[14,49],[30,53],[48,57]]});row(K,-13,-8,51,'C');for(let i=0;i<4;i++)panel([[22+i*8,46+i*3],[28+i*8,49+i*3],[28+i*8,46+i*3],[22+i*8,43+i*3]],{m:'black',seam:0})},
 8(){if(!B)mold();cut([[148,40.5],[176,28],[199,12],[199,46],[148,46]]);
  const box=(a,b,h,sl)=>panel([[a,h],[b,h],[b+sl,7],[a-3,7]],{});
  panel([[128,42],[150,39],[176,28],[199,11],[200,6],[160,6],[163,24],[148,33]],{b:[[146,36],[162,31],[177,24],[190,14]]});hole([[176,13],[198,12],[199,9],[178,9]]);
  for(let X=173;X<=183;X++){const h=Math.round(29-(X-173)*.75);col(K,X,h-3,h-1,X>178?'w':'W')}
  const slab=(i,a,b)=>{panel([[a,B?34:32],[a+4,B?36:35],[b-5,B?36:35],[b,B?33:30],[b+2,7],[a-2,7]],{b:[[a+4,32],[a+14,33],[b-14,33],[b-5,31],[a+3,11],[b-2,11]]});for(let q=0;q<4;q++)row(K,b-13+q,b-7+q,31-q*2+1,'o')};
  slab(0,22,70);slab(1,126,172);skirt(6,B?17:20);for(let i=0;i<3;i++)exh(92+i*9,11,7);row(K,88,118,9,'o');
  panel([[-14,B?26:32],[20,B?26:32],[20,8],[-8,8]],{b:[[-8,21],[4,21],[14,21]]});for(let i=0;i<4;i++)row(K,-9,10,12+i*3,'o');
  panel([[-17,56],[-11,57],[10,50],[36,50],[36,44],[0,38],[-12,38]],{b:[[-8,48],[4,45],[18,46]]});if(B)wing(-18,10,66,[[-6,52,-8],[4,50,2]],{end:4,ew:4})},
 9(){if(!B)mold();flare(0,3,3);
  panel([[172,B?18:26],[184,B?18:27],[187,18],[186,8],[168,8]],{b:[[176,15]]});hole([[176,15],[186,15],[186,11],[177,11]]);
  // blower scoop through the hood
  K=tall?[]:KH;panel([[132,50],[150,51],[153,49],[153,40],[130,40]],{over:1,b:[[136,46],[145,46]],m:B?'black':'paint'});for(const X of[151,152])col(K,X,43,49,'o');row(K,133,149,42,'u');row(K,133,149,41,'x');K=KM;
  skirt(8,B?13:16);panel([[-3,B?19:27],[B?14:28,B?19:27],[B?16:28,11],[2,11]],{b:[[4,16]]});
  // wheelie bars and parachute
  for(let i=0;i<=22;i++){set(K,10-i,12-Math.round(i*.35),'u');set(K,10-i,11-Math.round(i*.35),'x')}for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(Math.hypot(a,b)<2.4)set(K,-13+a,4+b,a||b?'z':'u');
  panel([[-12,36],[-2,36],[-2,27],[-12,27]],{m:'black'});row(K,-11,-3,32,'R');row(K,-11,-3,31,'R');
  if(B)wing(-8,18,58,[[3,43,0],[14,43,10]],{end:7});else panel([[-14,52],[-9,53],[22,46],[22,41],[1,39]])}
 })[k]();
 if(k===7||k===8)for(const q of up)q.fill('.');
}
// Outline: dark under and behind, a softer paint shade along the lit top edge. The wing has its own, so it can be swapped out.
function outlineRow(L,layer,set,get,inArch,x1,soft){const has=(X,h)=>['body','glass','trim','bumpers','lights','kit'].some(n=>get(L[n],X,h)!=='.');
 for(const[n,k,f]of[['outline',0,has],['kwo','kwing'],['kho','khood']]){const o=layer(n),q=f||((X,h)=>get(L[k],X,h)!=='.');for(let X=-19;X<=x1;X++)for(let h=1;h<=118;h++)if(!has(X,h)&&!q(X,h)&&!inArch(X,h)){const d=q(X,h-1);if(d||q(X-1,h)||q(X+1,h)||q(X,h+1))set(o,X,h,d&&soft(X,h)?'e':'o')}}}
// The Tofu 85 and its body kits, drawn pixel by pixel. X = pixels from the tail, h = pixels above the ground, 44 px = 1 m.
// Paint letters a-e run light to dark and take the player's color; the other letters are fixed (see PAL).
const tofuCache={};
function buildTofu(kit=0,bolt=0){const key=kit+'/'+(kit?bolt:0);if(tofuCache[key])return tofuCache[key];
const W=224,H=92,GX=20,GY=88,big=kit===9;
const L={};const layer=n=>L[n]=Array.from({length:H},()=>Array(W).fill('.'));
const set=(l,X,h,c)=>{const x=Math.round(X)+GX,y=GY-Math.round(h);if(x>=0&&x<W&&y>=0&&y<H)l[y][x]=c};
const get=(l,X,h)=>l[GY-h]?.[X+GX]??'.';
const row=(l,a,b,h,c)=>{for(let X=a;X<=b;X++)set(l,X,h,c)},col=(l,X,a,b,c)=>{for(let h=a;h<=b;h++)set(l,X,h,c)};
const lerp=(pts,X)=>{for(let i=1;i<pts.length;i++)if(X<=pts[i][0]){const[a,b]=pts[i-1],[c,d]=pts[i];return b+(d-b)*(X-a)/(c-a)}return pts.at(-1)[1]};
// ---- silhouette
const TOP=[[2,39],[4,42],[6,43],[16,43],[30,47],[46,52],[60,56],[68,58],[76,59],[98,59],[104,58],[108,56],[131,41],[136,40],[150,38.4],[162,36.4],[174,34],[180,32],[182,30],[183,27]];
const top=X=>Math.round(lerp(TOP,X)),bot=X=>X<8?14:X<30?12:X<166?9:8;
const AX=[45,151],AH=13,RA=big?[17.6,13.4]:kit===6?[16,16]:[14.6,14.6],HA=[big?16:13,big?12:13];
const inArch=(X,h)=>AX.some((a,i)=>Math.hypot(X-a,h-HA[i])<RA[i]);
const crease=X=>Math.round(36-(X/182)*5);             // shoulder line, falling to the nose
const body=layer('body');
for(let X=2;X<=183;X++)for(let h=bot(X);h<=top(X);h++){if(inArch(X,h))continue;const t=top(X),d=t-h,k=crease(X);let c;
 if(h<=26){c=h===26?'l':h>=23?'m':h>=20?'l':h>=12?'m':h===11?'k':'m'}         // black half of the panda paint
 else{c=d===0?'a':h>k?'b':h===k?'a':h===k-1?'c':h>=29?'b':'c';
  if(h===27)c='d';
  if(X<=3)c='d';else if(X<=5&&h<41)c='c';if(X>=182)c='d';else if(X>=179&&h<top(X))c='c'}
 set(body,X,h,c)}
// roof and pillars: light on top, shade under the gutter
for(let X=60;X<=106;X++){const t=top(X);set(body,X,t-1,'b');set(body,X,t-2,'b');}
// wheel arch lips
for(const[i,a]of AX.entries())for(let X=a-20;X<=a+20;X++)for(let h=9;h<=34;h++){const r=Math.hypot(X-a,h-HA[i]);if(r>=RA[i]&&r<RA[i]+1.05&&get(body,X,h)!=='.')set(body,X,h,h>26?'d':'k')}
// panel gaps
const gap=(X,a,b)=>{for(let h=a;h<=b;h++)if(get(body,X,h)!=='.')set(body,X,h,h>26?'d':'o')};
gap(73,12,41);for(let h=12;h<=41;h++)gap(h>30?127:h>20?126:125,h,h);row(body,74,124,12,'o');
gap(169,27,top(169)-1);
for(let X=132;X<=176;X++)set(body,X,top(X)-2-(X<140?0:0),X>134?'c':'b');       // hood shut line
for(let X=10;X<=40;X++)set(body,X,top(X)-(X<18?3:4),'c');                       // hatch shut line
// pop-up lid, closed: a seam set into the nose
for(let X=160;X<=173;X++)set(body,X,top(X)-1,'c');set(body,160,top(160),'c');set(body,174,top(174),'d');set(body,174,top(174)-1,'d');
// fuel-free rear quarter: soft shade behind the arch
for(let h=28;h<=33;h++)for(let X=6;X<=9;X++)if(h<32)set(body,X,h,'c');
// ---- glass
const glass=layer('glass'),trim=layer('trim');
const wins=[{b:42,t:55,l:h=>75,r:h=>Math.round(124.5-(h-42)*1.5)},{b:42,t:53,l:h=>Math.round(43+(h-42)*1.45),r:h=>70}];
wins.forEach((w,i)=>{for(let h=w.b;h<=w.t;h++)for(let X=w.l(h);X<=w.r(h);X++){let c=h>=w.t-1?'g':h>=47?'j':'h';
  // cabin seen through the glass
  if(i===0){if(X>=82&&X<=88&&h<=50&&h>=47)c=X===88||h===50?'t':'s';if(X>=79&&X<=90-(h>44?1:0)&&h<=46)c=X>=88?'t':'s';if((X===85)&&h===47)c='s';
   const sx=X-108,sh=h-44;if(Math.abs(sx+sh*.5)<1&&h<=48)c='s';if(X>=110&&h<=43)c='s'}
  else{if(X>=57&&X<=64&&h<=47)c=X>=63||h===47?'t':'s';if(X<57&&h<=43)c='s'}
  // two clean reflections
  const g=X-(h-42)*1.0;if(i===0&&(g>=94&&g<=98||g===101))c=c==='s'||c==='t'?'j':'i';if(i===1&&(g>=54&&g<=56))c=c==='s'||c==='t'?'j':'i';
  set(glass,X,h,c)}
 for(let h=w.b;h<=w.t;h++){set(trim,w.l(h)-1,h,'m');set(trim,w.r(h)+1,h,'m')}
 row(trim,w.l(w.t)-1,w.r(w.t)+1,w.t+1,'m');row(trim,w.l(w.b)-2,w.r(w.b)+2,w.b-1,'m')});
col(trim,72,42,54,'l');col(trim,73,42,55,'m');                                // black B pillar
for(let h=42;h<=55;h++){const X=wins[0].r(h);set(trim,X+1,h,'m')}
// louvre behind the quarter window
for(let h=43;h<=49;h++){const a=Math.round(35+(h-43)*1.45);for(let X=a;X<=a+5;X++)set(trim,X,h,h%2?'m':'k')}
// hatch glass: seal and a sliver of glass along the slope
for(let X=19;X<=59;X++){set(trim,X,top(X),'m');set(glass,X,top(X)-1,X>30&&X<44?'i':'h');set(trim,X,top(X)-2,'m')}
set(trim,18,top(18),'m');set(trim,60,top(60),'m');
row(trim,4,15,43,'a');row(trim,3,14,42,'b');row(trim,5,16,41,'d');              // small lip on the hatch
// belt moulding, handle, mirror
for(let X=8;X<=167;X++)if(!inArch(X,26)&&get(body,X,26)!=='.'){set(trim,X,26,'k');set(trim,X,25,'l');set(trim,X,24,'o')}
row(trim,77,84,37,'m');row(trim,77,84,36,'k');row(trim,78,83,35,'d');
for(const[h,a,b]of[[46,118,122],[45,117,124],[44,117,124],[43,118,124],[42,120,124]])row(trim,a,b,h,h===46?'k':h===42?'o':'m');col(trim,117,43,45,'x');
row(trim,128,133,41,'m');                                                     // cowl and wiper
row(trim,62,134,9,'o');row(trim,62,134,10,'l');                                // sill
// ---- bumpers
const bump=layer('bumpers');
const FB={27:[170,183],26:[169,183],25:[168,184],24:[168,184],23:[168,184],22:[168,184],21:[168,184],20:[168,184],19:[168,184],18:[168,184],17:[168,183],16:[168,183],15:[167,182],14:[167,182],13:[166,183],12:[166,184],11:[166,184],10:[166,183]};
for(const h in FB){const[a,b]=FB[h];for(let X=a;X<=b;X++){if(inArch(X,+h))continue;let c=h>=26?'k':h>=24?'l':h==20?'o':h>=17?'l':h>=14?'o':h==13?'k':'m';if(X>=b-1&&h<26&&h>16)c=X===b?'m':'l';set(bump,X,+h,c)}}
const RB={26:[1,19],25:[0,19],24:[0,18],23:[0,18],22:[0,18],21:[0,18],20:[0,18],19:[0,18],18:[0,18],17:[1,18],16:[1,18],15:[2,19],14:[4,20]};
for(const h in RB){const[a,b]=RB[h];for(let X=a;X<=b;X++){let c=h>=26?'k':h>=23?'l':h==20?'o':h>=17?'l':'m';if(X<=a+1&&h<26)c='m';set(bump,X,+h,c)}}
col(bump,19,17,24,'o');col(bump,167,16,24,'o');
// ---- lights
const li=layer('lights');
for(let h=29;h<=36;h++)for(let X=2;X<=11;X++)set(li,X,h,h===29||h===36||X===11?'m':X>=9?(h>32?'Y':'y'):h===35?'q':h>=32?'R':'r');
for(let X=177;X<=182;X++)set(li,X,23,'Y');for(let X=176;X<=182;X++)set(li,X,22,'y');                   // turn signal in the bumper
row(li,161,165,29,'Y');row(li,161,165,28,'y');                                 // side marker
row(li,178,183,28,'l');row(li,178,183,27,'m');
// ---- exhaust
const ex=layer('exhaust');row(ex,1,6,12,'u');row(ex,1,6,11,'x');set(ex,1,12,'o');set(ex,1,11,'o');
// ---- pop-up lights, raised (used at night)
const up=layer('popup');{ // a wedge: hinged at the back, rising to a point above an upright lens
 for(let X=157;X<=175;X++){const tp=Math.min(44,Math.round(top(157)+(X-157)*.5)),b=top(X)-1;for(let h=b;h<=tp;h++)set(up,X,h,h===tp?'a':X>=174?'m':h===tp-1?'b':X===173?'d':h<=b+1?'c':'b');if(tp+1>top(X))set(up,X,tp+1,'e')}
 for(let h=35;h<=43;h++)set(up,175,h,h===35||h===43?'m':'W');for(let h=36;h<=42;h++)set(up,176,h,'w');col(up,177,37,41,'w')}
KITS(kit,bolt,{L,layer,set,get,top,inArch,AX,HA,RA,up,panda:1});
outlineRow(L,layer,set,get,inArch,202,(X,h)=>h>27&&!(X>18&&X<61));
// far side of the underbody and arch liner
const under=layer('under');for(let X=20;X<=170;X++)for(let h=AX.some(a=>Math.abs(X-a)<15)?8:7;h<=29;h++)if((h<9&&X>58&&X<140)||inArch(X,h))set(under,X,h,h<9?'o':'O');
// ---- wheel 26x26, eight spokes, 8 frames of a one-spoke turn
const wheels=[];for(let f=0;f<9;f++){const g=[];for(let y=0;y<26;y++){let s='';for(let x=0;x<26;x++){const X=x-12.5,Y=y-12.5,r=Math.hypot(X,Y);let c='.';
 if(r<=13){c=r>12.1?'o':r>10.6?(Y<-4&&X>-6?'n':'z'):r>9.4?'z':'o';
  if(r<=9.2)c=r>7.9?(Y<-2?'U':Y<4?'u':'x'):'o';
  if(r<=7.9){const a=Math.atan2(Y,X)-f/8*Math.PI/4,k=Math.cos(8*a);c=f===8?(r>6?'p':r>3?'P':'p'):r<3.1?(Y<0?'Q':'P'):k>(r>6.9?-.7:r>5?-.15:-.4)?(Y<1.5?'Q':'P'):'o'}
  if(r<1.5)c='u'}s+=c}g.push(s)}wheels.push(g)}
const D=KITDEF[kit]||{};return tofuCache[key]={len:185,w:W,h:H,ground:GY,ox:GX,axles:AX,tire:26,rad:big?[16,11.5]:null,dy:(D.dy||0),key,layers:Object.fromEntries(Object.entries(L).map(([k,v])=>[k,v.map(r=>r.join(''))])),wheels}}
