const PAL={C:'#3df5ff',a:'#ffffff',b:'#eef0f8',c:'#c6cbe0',d:'#8d93b4',e:'#4a4f74',k:'#5a5c74',l:'#34354a',m:'#22222f',o:'#0f0e18',O:'#08070e',g:'#16384e',h:'#1f5a78',j:'#3b8fae',i:'#c4f1fb',s:'#12202e',t:'#2c4256',r:'#8a0f22',R:'#d81e32',q:'#ff6a62',y:'#d8660c',Y:'#ffa428',w:'#fffbe0',W:'#ffe58a',u:'#aeb3c8',U:'#f2f4fb',x:'#6d7189',n:'#4c4c5e',z:'#23222d',Q:'#9296ae',P:'#6a6d86',p:'#5a5d74'};
// Draws a row-based sprite with the player's paint, rim, windows, decals and bolt-on items.
const PADX=16,PADY=44,rowCache=new Map();
function rowSprite(id,T,L,night){const key=[T.key,L.paint,L.scol,L.rim,L.tint,L.fin,L.stripe,L.wing,L.hood,L.pipe,L.top,night].join();let r=rowCache.get(key);if(r)return r;if(rowCache.size>60)rowCache.clear();
 const P={...PAL},A=ART[id],x1=T.len,Y0=T.ground-64;
 const w=['#16384e','#0c0b12','#5a1450','#101a6a','#6a3c06'][L.tint];if(L.tint){const t=['','#2a2836','#ff4fb0','#2f6bff','#ffb52e'][L.tint];Object.assign(P,{g:w,h:mix(w,t,.45),j:t,i:mix(t,'#ffffff',.65)})}
 if(L.rim!=='#4a4a5c')Object.assign(P,{Q:mix(L.rim,'#ffffff',.2),P:mix(L.rim,'#1a1040',.3),p:mix(L.rim,'#1a1040',.4),U:mix(L.rim,'#ffffff',.75),u:L.rim});
 // the car's own outline, used to seat items on it
 if(!T.tp){T.tp=[];T.lo=99;for(let x=0;x<T.w;x++)for(let y=0;y<T.h;y++)if(['body','glass','trim','bumpers','kit'].some(n=>T.layers[n][y][x]!=='.')){T.tp[x-T.ox]??=y-Y0;if(y>T.ground-21&&y<T.ground-8)T.lo=Math.min(T.lo,x-T.ox)}}
 const top=x=>T.tp[clamp(Math.round(x),5,x1-3)]??22,{base,decal}=paintwork(L,top,x1);
 const shade=(C,k)=>{if(L.fin===1&&k==='a')k='b';if(C==='#f4f4ff')return PAL[k];return k==='b'?C:k==='a'?mix(C,'#ffffff',.5):mix(C,k==='e'?'#100a28':'#1a1040',{c:.2,d:.45,e:.72}[k])};
 const pic=(rows,W,car)=>{const c=mk(W,rows.length),g=c.getContext('2d');rows.forEach((q,y)=>[...q].forEach((k,x)=>{if(k==='.')return;let C=P[k];
  if(car){const u=x-T.ox,v=y-Y0;if(k>='a'&&k<='e'){const d=k!=='e'&&car!=='kwing'&&decal(u,v);let b=d||base(u,v),q=k;if(!d&&k!=='e'&&L.fin===2&&hash(u*3.7+v*91)>.86)q='a';C=shade(b,q)}else if(car==='body'&&L.stripe&&L.stripe!==4&&L.stripe!==5&&'klm'.includes(k)){const d=decal(u,v);if(d)C=mix(d,'#1a1040',{k:.1,l:.2,m:.35}[k])}}
  g.fillStyle=C;g.fillRect(x,y,1,1)}));return c};
 const b=mk(T.w+PADX*2,T.h+PADY),g=b.getContext('2d');
 const items=fn=>{const c=mk(b.width,b.height),q=c.getContext('2d'),R=(x,y,w,h,k)=>{q.fillStyle=k;q.fillRect(Math.round(x)+T.ox+PADX,Math.round(y)+Y0+PADY,w,h)},put=(x,y,k)=>{x=Math.round(x);y=Math.round(y);const s={H:'a',L:'a',P:'b',S:'c',D:'d'}[k];R(x,y,1,1,s?shade(base(x,y),s):k)};
  const K={r(x,y,w,h,k){for(let j=0;j<h;j++)for(let i=0;i<w;i++)put(x+i,y+j,k)},p(p,k){poly(p,(x,y)=>put(x,y,k))},l(a,b,c,d,k,w=1){const n=Math.ceil(Math.max(Math.abs(c-a),Math.abs(d-b)))||1;for(let i=0;i<=n;i++)for(let j=0;j<w;j++)put(a+(c-a)*i/n,b+(d-b)*i/n+j,k)},c(x,y,r,k){for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++)if(i*i+j*j<=r*r)put(x+i,y+j,k)}};
  fn(K,R);const d=q.getImageData(0,0,c.width,c.height).data,a=(x,y)=>x>=0&&y>=0&&x<c.width&&y<c.height&&d[(y*c.width+x)*4+3]>0;q.fillStyle=PAL.o;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(!a(x,y)&&(a(x-1,y)||a(x+1,y)||a(x,y-1)||a(x,y+1)))q.fillRect(x,y,1,1);g.drawImage(c,0,0)};
 if(L.wing||L.pipe||L.top)items((K,R)=>gearBack({L:{...L,pipe:L.pipe||-1},T:top,lo:T.lo,x1,A,K,R}));
 for(const n of['outline',...(L.pipe?[]:['exhaust']),'body','glass','trim','bumpers','lights','kit',...(L.wing?[]:['kwo','kwing']),...(L.hood?[]:['kho','khood']),...(night?['popup']:[])])if(T.layers[n])g.drawImage(pic(T.layers[n],T.w,n),PADX,PADY);
 if(L.hood)items((K,R)=>gearHood({L,T:top,A,K,R}));
 if(L.pipe===3)items((K,R)=>{const s=T.axles[0]+22;K.r(s+4,56,44,4,CHR);K.r(s+4,56,44,1,'#fff');K.r(s+1,55,5,5,'#8a86a8');for(let i=0;i<6;i++)K.r(s+12+i*5,57,2,1,INK)});
 const G=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x+T.ox+PADX,y+Y0+PADY,w,h)},[a0,a1]=T.axles;
 if(L.stripe===4){const n=Math.round(a0+(a1-a0)*.5);for(const[r,k]of[[10,PAL.o],[9,'#ffffff']])for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+2)G(n+i,41+j,1,1,k);for(const x of[n-6,n+1]){G(x,37,5,2,L.scol);for(let i=0;i<7;i++)G(x+4-(i>>1),38+i,2,1,L.scol)}}
 if(L.stripe===5){const n=Math.round(a0+(a1-a0)*.38),c=L.scol===L.paint?PAL.o:L.scol;word('TOFU',n,32,1,(x,y)=>G(x,y,1,1,c));word('SHOP',n+18,32,1,(x,y)=>G(x,y,1,1,c))}
 r={b,under:pic(T.layers.under,T.w),wheels:T.wheels?.map(q=>pic(q,26))};rowCache.set(key,r);return r}
// The same wheel with its rubber glowing: heat colors the tire's own pixels, so it can never sit beside the wheel
const hotCache=new WeakMap();
function hotTire(w,R,h){if(!(h>.45))return w;const k=Math.min(8,Math.ceil((h-.45)/.6*6)),m=hotCache.get(w)||{};if(m[k])return m[k];const c=mk(w.width,w.height),g=c.getContext('2d');g.drawImage(w,0,0);const im=g.getImageData(0,0,c.width,c.height),d=im.data;let x0=99,x1=0,y0=99,y1=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>99){const x=i/4%c.width,y=i/4/c.width|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
 const cx=(x0+x1)/2,cy=(y0+y1)/2,r1=(x1-x0+1)/2,r0=r1-3.4,tread=k>5?[255,112,44]:[222,60,38],wall=k>5?[176,40,32]:[128,30,34];for(let i=0;i<d.length;i+=4){if(d[i+3]<99)continue;const r=Math.hypot(i/4%c.width-cx,(i/4/c.width|0)-cy);if(r<r0)continue;const edge=r>r1-1.7,C=edge?tread:wall,a=Math.min(.9,.2+k*.1)*(edge?1:.75);for(let q=0;q<3;q++)d[i+q]=d[i+q]*(1-a)+C[q]*a}g.putImageData(im,0,0);m[k]=c;hotCache.set(w,m);return c}
function drawRowCar(g,id,T,L,x,y,{rot=0,blur=false,pitch=0,shadow=true,t=0,night=false,heat=null}){const S=rowSprite(id,T,L,night),dy=Math.min(5,([0,2,4][L.low]||0)+T.dy);x=Math.round(x);y=Math.round(y);
 if(shadow){g.fillStyle='#00000070';g.fillRect(x+6,y-2,T.len-10,4);g.fillRect(x+14,y+2,T.len-28,2)}
 if(L.glow){const c=glowCol(L.glow,t);g.save();g.globalCompositeOperation='lighter';g.fillStyle=c;[[.2,-22,9,44],[.3,-10,6,20],[.45,2,3,-4]].forEach(([a,o,h,w])=>{g.globalAlpha=a;g.fillRect(x+o,y-h+2,T.len+w,h*2)});g.restore()}
 g.drawImage(S.under,x-T.ox,y-T.ground+dy);const f=blur?8:((Math.floor(rot*20)%8)+8)%8;
 for(const[i,a]of T.axles.entries())if(L.wheel===4&&!T.rad)g.drawImage(hotTire(S.wheels[f],12.5,heat&&heat[i]),x+a-12,y-26);else{const R=T.rad?T.rad[i]:12.5,w=wheelSprite(R,L.wheel,L.rim,blur?8:((Math.floor(rot*8)%8)+8)%8);g.drawImage(hotTire(w,R,heat&&heat[i]),Math.round(x+a-w.width/2),y-w.height+1)}
 const n=16,W=S.b.width,q=W/n;for(let i=0;i<n;i++)g.drawImage(S.b,i*q,0,q,S.b.height,x-T.ox-PADX+i*q,y-T.ground+dy-PADY+Math.round(pitch*(7.5-i)/6.5),q,S.b.height);
 if(L.top===7&&Math.floor(t/120)%2){g.fillStyle='#ffffff';g.fillRect(x+ART[id].roof-16,y-64+T.tp[ART[id].roof]+dy-6,38,4)}}
