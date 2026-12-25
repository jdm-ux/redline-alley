// The places in the menus: the garage, the studio (your car up close) and the night meet. Drawn small and scaled up.
const SCN=(()=>{let g;const INK='#0b0b0f',WH='#f4f2ec',Y='#ffcc33';
const F=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const guy=(x,y,sh,hair,sk)=>{F(x+2,y-22,5,21,INK);F(x+9,y-22,5,21,INK);F(x+3,y-22,4,20,'#2b3350');F(x+9,y-22,4,20,'#2b3350');F(x+1,y-3,7,3,WH);F(x+9,y-3,7,3,WH);F(x-1,y-41,18,21,INK);F(x,y-40,16,19,sh);F(x,y-40,3,19,mix(sh,'#ffffff',.3));F(x+3,y-31,11,4,sk);F(x+3,y-54,11,14,INK);F(x+4,y-53,9,12,sk);F(x+3,y-55,11,5,hair);F(x+3,y-51,3,4,hair);F(x+10,y-48,2,2,INK)};
const glow=(pts,c,a)=>{g.save();g.globalAlpha=a;g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill();g.restore()};
// Where things stand. All rectangles are also the tap targets.
// hud = [bottom of the top buttons, side inset], in scene pixels
let hud=[28,0];
function place(W,H){const tall=H>W*1.2,top=hud[0];if(tall){const fl=H*.64|0,x=Math.max(10,(W-226)/2|0),r=W-x,sy=fl-212,rm=sy-top-12,u=[4,3,2.5].find(u=>u*6+6<=rm&&ROOM.signW(u)<W-30),sw=u?ROOM.signW(u):0;
  return{tall,fl,roof:Math.max(24,top-4),lampY:Math.max(28,top),lamps:[W*.17|0,W*.83|0],sign:u?[(W-sw)/2|0,Math.round(sy-8-(rm-6*u)/2-6*u),u]:null,race:[r-154,fl-116,154,116],tune:[x,fl-48,50,52],cars:[x,fl-122,50,29],shop:[r-154,sy,154,72],style:[x,fl-190,50,28],car:[(W-185)/2|0,fl+70],crates:[r-66,fl+94,62,50]}}
 const fl=H-64,l=Math.max(8,(W-520)/2|0,hud[1]),r=W-l,sw=Math.min(142,W*.29|0),sx=r-sw,py=36,pw=Math.min(154,sx-l-76-62),u=2;
 return{tall,fl,roof:26,lampY:20,lamps:[l+66,sx-54],sign:[l+4,6,u],tune:[l+2,fl-48,50,52],cars:[l+2,Math.max(35,fl-122),50,29],style:[l+60,Math.max(35,fl-104),62,28],shop:[l+130,py,pw+4,Math.min(72,fl-py-20)],race:[sx,Math.max(34,fl-112),sw,fl-Math.max(34,fl-112)],car:[(W-185)/2-8|0,H-17],crates:[r-60,H-56,62,46]}}
const crates=(P,n)=>{const[x,y,w,h]=P.crates,own=n.map((c,i)=>c?i:-1).filter(i=>i>=0);own.forEach((i,q)=>{const up=own.length-1-q;g.save();g.translate(x+(up?10:0),y+h-39-up*13);g.scale(2/3,2/3);drawCrate(g,0,0,i);g.restore()});if(!n.some(c=>c)){F(x+6,y+h-27,48,27,INK);F(x+7,y+h-26,46,25,'#8a5a3c');for(let i=0;i<3;i++){F(x+7,y+h-26+i*8,46,1,'#c08a5a');F(x+7,y+h-19+i*8,46,1,'#3a2230')}for(const q of[7,48]){F(x+q,y+h-26,5,25,'#a8744a');F(x+q,y+h-26,1,25,'#d8a470')}F(x+22,y+h-18,16,9,'#5a3a34')}};
const still={};function cached(k,W,H,f){const q=[k,W,H].join();if(still.q!==q){const c=mk(W,H);g=c.getContext('2d');f();still.q=q;still.c=c}return still.c}
const bench=(G,W,H,gy)=>{const c=cached('shop'+gy,W,H,()=>ROOM.studio(g,W,H,gy));g=G;g.drawImage(c,0,0)};
// Where the engine sits, in pixels from the tail: [hinge, tip]. Most cars use the hood; the Vento's is behind the seats, the van's hangs out of the tail
const BAY={vento:[70,30],van:[6,-26]};
// both power curves on one graph: a = now, b = the engine being looked at
function curves(x,y,w,h,a,b){F(x,y,w,h,'#15131df0');F(x,y,w,1,Y);F(x,y+h-1,w,1,'#3a3848');const mr=Math.max(a.red,b.red),mh=Math.max(a.hp,b.hp)*1.12,x0=x+5,w0=w-10,y0=y+h-10,h0=h-22,X=r=>x0+r/mr*w0,V=p=>y0-p/mh*h0,st=mr>10500?4000:2000;
 for(let r=st;r<mr;r+=st){F(X(r),y+12,1,h0+2,'#2c2a3a');pxMid(g,r/1000,X(r),y+h-5,1,'#9a98ac')}F(x0,y0,w0,1,'#4a485a');
 const line=(s,c,k)=>{let q=null;for(let i=0;i<=w0;i++){const r=i/w0*mr;if(r<1200||r>s.red)continue;const v=Math.round(V(s.torque(r)*r/9.549/745.7));for(let j=Math.min(v,q??v);j<=Math.max(v,q??v);j++)F(x0+i,j,k,k,c);q=v}};
 const same=a===b;if(!same)line(a,'#8f8da4',1);line(b,Y,2);const t=Math.round(b.hp)+' HP';pxText(g,t,x+5,y+4,1,Y);if(!same){const u='NOW '+Math.round(a.hp);pxText(g,u,x+w-5-pxLen(u),y+4,1,'#b8b6c8')}}
// the car's reflection in the floor
let mc;function mirror(id,look,x,y,t){const w=ART[id].len+60,h=34;mc??=mk(300,60);const m=mc.getContext('2d');m.clearRect(0,0,300,60);m.save();m.scale(1,-1);drawCar(m,id,{...look,glow:0},30,0,{t,shadow:false});m.restore();for(let q=0;q<h;q+=2){g.globalAlpha=.3*(1-q/h);g.drawImage(mc,0,q,w,2,x-30+(q%4?1:0),y+q,w,2)}g.globalAlpha=1}
return{place,hud(a,b){hud=[a,b]},
 bay(G,W,H,id,look,t,gy,e,lift,a,b,z,st=0){const tall=H>W,L=ART[id].len;bench(G,W,H,gy);const lk={...look,hood:-1},T=ROWCAR[id](lk.kit||0,lk.fit),dy=Math.min(5,([0,2,4][lk.low]||0)+T.dy),x=tall?(W-L)/2+(id==='van'?17:0)|0:id==='van'?48:14,A=BAY[id]||ART[id].hood,van=id==='van',d=A[1]>A[0]?1:-1,
   at=p=>gy-64+T.tp[clamp(Math.round(p),0,T.tp.length-1)]+dy,hx=x+A[0]-d*3,hy=van?gy-ART[id].tall+2+dy:at(A[0])+1,mx=van?x-12:x+(A[0]+A[1])/2,my=van?gy-30:at((A[0]+A[1])/2)-1,len=van?34:Math.abs(A[1]-A[0])+9,ex=van?hx-len*.9:hx+d*len*.22,ey=van?hy-len*.35:hy-len*.97;
  const p=lk.paint;for(const[o,w,c]of[[0,5,INK],[0,3,p],[van?0:d,1,mix(p,'#000000',.55)]])stroke(g,hx+o,hy,ex+o,ey,w,c);stroke(g,hx+(ex-hx)*.7,hy+(ey-hy)*.7,van?hx-4:x+A[1]-d*3,van?hy+26:at(A[1])+2,1,'#c9cedb');
  if(van){F(x-34,gy-12,44,4,INK);F(x-33,gy-11,42,2,'#6d7382')}
  if(lift>0)for(let q=0;q<my-lift-20;q+=4)F(mx,q,2,3,q%8?'#8a90a0':'#dfe3ee');
  drawEngine(g,e.kind,e.col,Math.round(mx),Math.round(my-lift));drawCar(g,id,lk,x,gy,{t});
  if(tall){const y=Math.ceil((114+st)/z),h=Math.min(92,gy-(van?ART[id].tall+18:ART[id].tall+34)-y);if(h>40){const w=Math.min(W-24,190);curves((W-w)/2|0,y,w,h,a,b)}}else{const w=Math.min(200,W-x-L-22);curves(W-w-8,Math.ceil((60+st)/z),w,gy-Math.ceil((60+st)/z)-2,a,b)}},
 home(G,W,H,id,look,n,t){const P=place(W,H),c=cached('home'+hud,W,H,()=>ROOM.garage(g,W,H,P));g=G;g.drawImage(c,0,0);crates(P,n);mirror(id,look,P.car[0]+(185-ART[id].len)/2|0,P.car[1],t);drawCar(g,id,look,P.car[0]+(185-ART[id].len)/2,P.car[1],{t})},
 car(G,W,H,id,look,t,gy){const c=cached('car'+gy,W,H,()=>ROOM.studio(g,W,H,gy));g=G;g.drawImage(c,0,0);const x=Math.round((W-ART[id].len)/2);mirror(id,look,x,gy,t);drawCar(g,id,look,x,gy,{t})},
 shop(G,W,H,id,look,t,gy,part,l,pop){const tall=H>W;bench(G,W,H,gy);const x=tall?W/2|0:52,y=tall?Math.max(80,gy-128):Math.max(62,gy-44);glow([[x-46,y-44],[x+46,y-44],[x+46,y+40],[x-46,y+40]],'#1a1320',.55);F(x-46,y-44,92,1,LVC[l]);F(x-46,y+40,92,1,LVC[l]);drawPart(g,part,x,y-(pop*8|0),l);const L=ART[id].len;drawCar(g,id,look,tall?(W-L)/2|0:Math.min(W-L-16,Math.round((W+118-L)/2)),gy-(pop*2|0),{t})},
 meet(G,W,H,r,sides,t){const c=cached('meet',W,H,()=>ROOM.lot(g,W,H)),gy=H-(H>W?H*.2:26)|0;g=G;g.drawImage(c,0,0);g.globalAlpha=.4;if(sides[0])drawCar(g,sides[0].car,sides[0].look,-120,gy-34,{t});if(sides[1])drawCar(g,sides[1].car,sides[1].look,W-70,gy-34,{t});g.globalAlpha=1;const L=ART[r.car].len,x=(W-L)/2+14|0;drawCar(g,r.car,r.look,x,gy,{t,night:true});const s=r.n;guy(x-24,gy+4,['#e8a02a','#d84a6a','#3a9ad8','#5ab86a','#d8d4c8'][s%5],['#2a1a14','#c8883a','#1a1a22','#7a3a1a'][s%4],['#d9a47c','#8a5a3c','#f0c8a4'][s%3])}}})();
