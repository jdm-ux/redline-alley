// The lit rooms: the garage, the bay behind your car, and the street outside. Materials are drawn in plain daylight,
// then light() darkens the room and adds each lamp in steps, and gloss() mirrors the wall in the floor. Lit things (neon, windows, screens) go on last.
const ROOM=(()=>{let g;const K='#0d0b14';
const F=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const box=(x,y,w,h,c,k=.35)=>{F(x,y,w,h,K);F(x+1,y+1,w-2,h-2,c);F(x+1,y+1,w-2,1,mix(c,'#ffffff',k));F(x+1,y+2,1,h-3,mix(c,'#ffffff',k*.5));F(x+w-2,y+2,1,h-3,mix(c,'#000000',.3));F(x+1,y+h-2,w-2,1,mix(c,'#000000',.4))};
// lamps: {x,y,rx,ry,c,p} an oval pool, or {x,y,cone,h,c,p} a beam pointing down
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
function light(W,H,amb,lamps){const im=g.getImageData(0,0,W,H),d=im.data,A=rgb(amb),L=lamps.map(l=>({...l,c:rgb(l.c)}));
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){let r=A[0],q=A[1],b=A[2];for(const l of L){let v=0;const X=x-l.x,Y=y-l.y;if(l.cone){if(Y<0||Y>l.h)continue;const s=7+Y*l.cone,e=Math.abs(X)/s;if(e>=1)continue;v=(1-e*e)*(1-Y/l.h*.55)}else{const e=X*X/(l.rx*l.rx)+Y*Y/(l.ry*l.ry);if(e>=1)continue;v=(1-e)*(1-e)}
   v=Math.ceil(v*9)/9*l.p;r+=l.c[0]*v;q+=l.c[1]*v;b+=l.c[2]*v}
  d[i]=Math.min(255,d[i]*r);d[i+1]=Math.min(255,d[i+1]*q);d[i+2]=Math.min(255,d[i+2]*b)}g.putImageData(im,0,0)}
function gloss(W,H,fl,amt,reach){const im=g.getImageData(0,0,W,H),d=im.data;for(let y=fl+2;y<Math.min(H,fl+reach);y++){const k=y-fl,s=fl-1-Math.round(k*1.15);if(s<0)break;const a=amt*(1-k/reach),o=k%5===0?1:0;for(let x=0;x<W;x++){const i=(y*W+x)*4,j=(s*W+Math.min(W-1,x+o))*4;for(let c=0;c<3;c++)d[i+c]=Math.min(255,d[i+c]*(1-a*.45)+d[j+c]*a)}}g.putImageData(im,0,0)}
const halo=(x,y,rx,ry,c,a)=>{g.save();g.globalCompositeOperation='lighter';g.fillStyle=c;for(let q=4;q>0;q--){g.globalAlpha=a/4;for(let j=-ry*q/4|0;j<=ry*q/4;j++){const w=rx*q/4*Math.sqrt(1-(j/(ry*q/4))**2)|0;g.fillRect(x-w|0,y+j|0,w*2,1)}}g.restore()};
// ---- surfaces
function brick(W,y0,y1){F(0,y0,W,y1-y0,'#5b4550');const T=['#a8706a','#a0685f','#ae776f','#96625f'];for(let r=0,y=y0;y<y1;r++,y+=6)for(let x=(r&1)*-6,i=0;x<W;x+=12,i++){const h=hash(r*37+i*11),c=h>.93?'#c18a7c':h<.07?'#7c5252':T[hash(r*5+i*3)*4|0],b=Math.min(5,y1-y);F(x,y,11,b,c);F(x,y,11,1,mix(c,'#ffffff',.17));F(x,y+b-1,11,1,mix(c,'#2a1830',.25))}}
function dado(W,y0,y1){F(0,y0,W,y1-y0,'#5f8a92');for(let x=0;x<W;x+=26){F(x,y0,1,y1-y0,'#34555e');F(x+1,y0,1,y1-y0,'#86b0b4');for(const y of[y0+5,y1-8])F(x+4,y,1,1,'#34555e')}F(0,y0-3,W,3,'#e8d8b0');F(0,y0-3,W,1,'#fff6d8');F(0,y0,W,1,'#34555e');F(0,y1-4,W,4,'#3a3c4c');F(0,y1-4,W,1,'#6a6c80')}
function beam(x,y0,y1){F(x-1,y0,12,y1-y0,K);F(x,y0,10,y1-y0,'#6f7690');F(x,y0,2,y1-y0,'#a6aec4');F(x+3,y0,4,y1-y0,'#525870');F(x+8,y0,2,y1-y0,'#474c62');for(let y=y0+8;y<y1-6;y+=22){F(x+1,y,1,1,'#dfe4f2');F(x+8,y,1,1,'#dfe4f2')}for(let i=0;i<20;i++)F(x,y1-24+i,10,1,((i+2)>>2)&1?'#e8b830':'#24222e')}
function roof(W,h){F(0,0,W,h,'#3c3c54');for(let x=0;x<W;x+=6)F(x,0,2,h-9,'#4a4a66');F(0,h-22,W,3,'#8088a4');F(0,h-22,W,1,'#b8c0d8');for(let x=-6;x<W;x+=18){stroke(g,x,h-6,x+9,h-19,2,'#6a7190');stroke(g,x+9,h-19,x+18,h-6,2,'#565d7a')}F(0,h-6,W,5,'#8088a4');F(0,h-6,W,1,'#c4cce0');F(0,h-2,W,2,'#4a4f68');F(0,h,W,1,K)}
function floor(W,H,fl,cx){F(0,fl,W,H-fl,'#8a8c9c');for(let y=fl,k=0;y<H;k++){const s=7+k*5;F(0,y,W,1,'#6c6e80');F(0,y+1,W,1,'#9c9eae');y+=s}const D=H-fl;for(let i=-9;i<=9;i++){const a=cx+i*34,b=cx+i*62;for(let y=0;y<D;y++)F(a+(b-a)*y/D,fl+y,1,1,'#6c6e80')}F(0,fl,W,2,'#4c4e60')}
const stain=(x,y,r)=>{for(let j=-r/3|0;j<=r/3;j++){const w=r*Math.sqrt(1-(j*3/r)**2)|0;F(x-w+(j&1),y+j,w*2,1,'#6a6c7c')}};
// painted bay the car stands in
function bay(x0,x1,y,h){for(let i=0;i<h;i++){const s=i*.55|0;F(x0-s,y+i,3,1,'#f0c040');F(x1+s-3,y+i,3,1,'#f0c040')}}
const lamp=(x,y)=>{F(x,0,1,y,K);F(x-3,y-3,7,4,K);F(x-2,y-2,5,3,'#6a7088');for(let i=0;i<5;i++){F(x-5-i*1.6-1,y+1+i,11+i*3.2+2,1,K);F(x-5-i*1.6,y+1+i,11+i*3.2,1,i?'#2f7a72':'#5fb8a8')}F(x-13,y+6,27,1,K)},bulb=(x,y)=>{F(x-11,y+6,23,2,'#fff2c0');F(x-7,y+8,15,1,'#ffd88a')};
const pipe=(x0,x1,y,c='#8a7f78')=>{F(x0,y,x1-x0,4,K);F(x0,y+1,x1-x0,2,c);F(x0,y+1,x1-x0,1,mix(c,'#ffffff',.4));for(let x=x0+10;x<x1;x+=38){F(x,y-1,3,6,K);F(x+1,y,1,4,'#c0c4d4')}};
// ---- things
const wheel=(s,x,y,r,rim)=>{const w=wheelSprite(r,s,rim,0);g.drawImage(w,Math.round(x-w.width/2),Math.round(y-w.height))};
const can=(x,y,c)=>{F(x+2,y,5,3,K);F(x+3,y,3,2,c);F(x,y+3,9,16,K);F(x+1,y+4,7,2,'#c9cedb');F(x+1,y+6,7,12,c);F(x+2,y+6,1,12,mix(c,'#ffffff',.6));F(x+6,y+6,2,12,mix(c,'#1a1030',.4));F(x+1,y+10,7,4,'#f4f2ec');F(x+6,y+10,2,4,'#b8b8c4');F(x+3,y+11,3,2,c)};
const plank=(x,y,w)=>{F(x,y,w,4,K);F(x+1,y+1,w-2,1,'#d09a5c');F(x+1,y+2,w-2,1,'#8a5a34');for(const q of[x+4,x+w-7]){F(q,y+4,3,5,K);F(q+1,y+4,1,4,'#8a90a4')}};
const turbo=(x,y)=>{F(x+2,y-28,12,12,K);F(x+3,y-27,10,10,'#8a92a6');F(x+3,y-27,3,10,'#e8ecf6');F(x+1,y-29,14,3,K);F(x+2,y-28,12,1,'#c4cad8');disc(g,x,y-12,12,K);disc(g,x,y-12,11,'#7d859a');disc(g,x-1,y-13,9,'#b4bccc');disc(g,x-2,y-14,6,'#e4e9f4');disc(g,x,y-12,6,K);disc(g,x,y-12,5,'#3b4056');for(let i=0;i<8;i++)stroke(g,x,y-12,x+Math.cos(i*.785+.3)*4,y-12+Math.sin(i*.785+.3)*4,1,i<4?'#8b93a8':'#dfe4f0');F(x-1,y-13,2,2,'#ffcc33');F(x-7,y-2,14,2,K)};
const muffler=(x,y,w)=>{F(x,y-9,w,5,K);F(x+1,y-8,w-2,3,'#9aa2b4');F(x+1,y-8,w-2,1,'#e4e9f4');F(x+6,y-14,w-18,14,K);F(x+7,y-13,w-20,12,'#8089a0');F(x+7,y-12,w-20,2,'#f0f4fc');F(x+7,y-10,w-20,3,'#b0b8ca');F(x+7,y-3,w-20,2,'#565d74');F(x+12,y-9,8,4,'#e03a44');F(x+w-10,y-11,10,9,K);F(x+w-9,y-10,4,7,'#5a78e8');F(x+w-5,y-10,4,7,'#c878d0')};
const bottle=(x,y,c)=>{F(x+3,y-31,5,5,K);F(x+4,y-30,3,3,'#e0c060');F(x+1,y-27,9,2,K);F(x,y-25,11,25,K);F(x+1,y-24,9,23,c);F(x+2,y-24,2,23,mix(c,'#ffffff',.55));F(x+8,y-24,2,23,mix(c,'#100830',.4));F(x+1,y-17,9,8,'#f4f2ec');F(x+3,y-15,5,1,c);F(x+3,y-13,5,1,c)};
const coil=(x,y,c)=>{F(x+3,y-28,3,28,K);F(x+4,y-27,1,26,'#dfe4f0');F(x,y-28,9,3,K);F(x+1,y-27,7,1,'#c4cad8');for(let i=0;i<5;i++){F(x,y-23+i*4,9,3,K);F(x+1,y-22+i*4,7,1,c);F(x+1,y-22+i*4,2,1,mix(c,'#ffffff',.6))}F(x+1,y-3,7,3,K);F(x+2,y-2,5,1,'#8a92a6')};
const carton=(x,y,w,h,c)=>{box(x,y-h,w,h,c,.25);F(x+w/2-2,y-h+1,3,h-2,mix(c,'#ffffff',.3));F(x+3,y-h+4,w/2-6,3,mix(c,'#2a1410',.5))};
function rack(x,y,w,h){F(x,y,w,h,K);F(x+1,y+1,w-2,h-2,'#4c5068');for(let a=y+4;a<y+h-2;a+=5)for(let b=x+7;b<x+w-6;b+=5)F(b,a,1,1,'#343850');const two=h>=62,m=two?y+(h>>1)-1:0,b=y+h-4;
 const shelf=s=>{F(x,s,w,4,K);F(x+1,s+1,w-2,2,'#c65a2a');F(x+1,s+1,w-2,1,'#ff9a5a')};
 if(two){const n=Math.max(2,Math.min(4,(w-46)/28|0)),rims=['#e0a03a','#dfe3ee','#d8465a','#8a92a6'],st=[6,1,3,4];for(let i=0;i<n;i++)wheel(st[i],x+20+i*28,m+1,12.5,rims[i]);let q=x+20+n*28-12;for(const c of['#2f7bff','#2f7bff','#d8384a'])if(q+12<x+w-5){bottle(q,m,c);q+=13}shelf(m)}
 let q=x+22;turbo(q,b);q+=16;if(w>104){muffler(q,b,46);if(two)F(q+8,b-18,26,4,K),F(q+9,b-17,24,2,'#5f8a92');q+=50}for(const c of['#ff4a3a','#ffcc33'])if(q+10<x+w-6){coil(q,b,c);q+=12}if(q+18<x+w-5)carton(q+1,b,Math.min(26,x+w-7-q),17,'#c08a52');shelf(b);
 for(const u of[x,x+w-5]){F(u,y,5,h,K);F(u+1,y+1,3,h-1,'#c65a2a');F(u+1,y+1,1,h-1,'#ff9a5a');for(let a=y+4;a<y+h;a+=4)F(u+2,a,1,1,'#5a2010')}}
function chest(x,y){const R='#d02c3a';box(x,y+16,50,32,R);box(x+2,y,46,17,R);for(const[a,h]of[[y+3,5],[y+9,5]]){F(x+5,a,40,h,'#8c1626');F(x+5,a,40,1,'#ff7a80');F(x+8,a+2,34,1,'#e8ecf6')}for(const[a,h]of[[y+19,6],[y+26,8],[y+35,9]]){F(x+4,a,42,h,'#8c1626');F(x+4,a,42,1,'#ff7a80');F(x+4,a+h-1,42,1,'#5a0c1a');F(x+8,a+2,34,2,'#e8ecf6');F(x+8,a+4,34,1,'#6a1020')}F(x+37,y+37,7,5,'#ffcc33');F(x+38,y+38,5,1,'#3a2a10');for(const q of[x+5,x+39]){F(q,y+47,7,2,K);disc(g,q+3,y+49,2,K);F(q+3,y+49,1,1,'#8a92a6')}}
function laptop(x,y){F(x,y-15,24,15,K);F(x+1,y-14,22,12,'#14304a');F(x-2,y-2,28,3,K);F(x-1,y-2,26,1,'#b8c0d4')}
function screen(x,y){F(x+2,y-13,20,10,'#0c3a58');for(let i=0;i<19;i++)F(x+2+i,y-5-(Math.sin(i/19*2.2)*6|0),1,1,'#5ffcff');for(let i=0;i<4;i++)F(x+4+i*5,y-4,3,1,'#ffcc33')}
function keybox(x,y){box(x,y,50,29,'#7f889e');F(x+3,y+3,44,23,K);F(x+4,y+4,42,21,'#d9c08c');F(x+4,y+4,42,2,'#fff0c4');F(x+4,y+23,42,2,'#a8885a');['#e8343a','#ffb81f','#38a8ff','#f4f2ec'].forEach((c,i)=>{const q=x+8+i*10;F(q+2,y+6,2,2,K);disc(g,q+3,y+9,2,'#9aa2b4');F(q+3,y+9,1,1,'#d9c08c');F(q,y+11,6,6,K);F(q+1,y+12,4,4,c);F(q+1,y+12,1,3,mix(c,'#ffffff',.6));F(q+2,y+17,2,6,'#6a7288');F(q+4,y+19,1,1,'#6a7288');F(q+4,y+21,1,1,'#6a7288')})}
const poster=(x,y,k)=>{F(x,y,22,29,K);const a=['#1f4a8a','#c8303a'][k],b=['#ff9a3a','#ffd84a'][k];F(x+1,y+1,20,27,a);disc(g,x+11,y+11,6,b);for(let i=0;i<3;i++)F(x+4,y+10+i*3,14,1,a);F(x+3,y+19,16,3,K);F(x+5,y+17,9,2,K);F(x+5,y+18,7,1,'#bfe8f4');F(x+4,y+21,3,2,K);F(x+15,y+21,3,2,K);F(x+4,y+24,14,2,'#f4f2ec');F(x+1,y+1,2,1,'#f4f2ec');F(x+19,y+1,2,1,'#f4f2ec')};
const tires=(x,y,n)=>{for(let i=0;i<n;i++){F(x,y-9*(i+1),28,9,K);F(x+1,y-9*(i+1)+1,26,7,'#3a3848');F(x+1,y-9*(i+1)+1,26,1,'#6a687c');for(let q=0;q<26;q+=3)F(x+1+q,y-9*(i+1)+4,1,3,'#22202c')}};
const extinguisher=(x,y)=>{F(x+2,y,5,4,K);F(x+3,y+1,6,1,'#3a3a48');F(x,y+4,9,16,K);F(x+1,y+5,7,14,'#e02c38');F(x+2,y+5,1,14,'#ff9a9a');F(x+2,y+9,5,5,'#f4f2ec')};
// ---- the street
let dens=.52;const NW=['#ffd27a','#ffb84f','#8fd0ff','#ff8fc8'];
function tower(x,b,w,h,c,s){F(x,b-h,w,h,c);F(x,b-h,w,1,mix(c,'#ffffff',.2));F(x,b-h,1,h,mix(c,'#ffffff',.12));for(let r=0,y=b-h+4;y<b-5;y+=5,r++)for(let q=x+3,i=0;q<x+w-3;q+=4,i++)if(hash(r*13+i*7+s)> dens)F(q,y,2,3,NW[hash(r+i*3+s)*3.4|0]);if(hash(s+3)>.5){F(x+w/2,b-h-7,1,7,c);F(x+w/2,b-h-8,1,1,'#ff4a5a')}}
function skyline(x,w,y,h,s){for(const[k,c]of[[1,'#3a2a5e'],[.62,'#241c44']])for(let q=x-6,i=0;q<x+w;i++){const v=13+(hash(i*3+s+k*9)*12|0),t=h*k*(.5+hash(i+s*2+k*5)*.5)|0;tower(q,y,v,t,c,i*5+s+k*40);q+=v+(k<1?hash(i+s)*9|0:0)}}
const sky=(x,y,w,h,a,b,c)=>{const n=9;for(let i=0;i<n;i++)F(x,y+h*i/n,w,h/n+1,i<n/2?mix(a,b,i/(n/2)):mix(b,c,(i-n/2)/(n/2)))};
const shopsign=(x,y,h,c)=>{F(x,y,9,h,K);F(x+1,y+1,7,h-2,mix(c,'#000000',.55));for(let q=y+4;q<y+h-5;q+=7){F(x+2,q,5,1,c);F(x+4,q,1,4,c);F(x+2,q+2,5,1,mix(c,'#ffffff',.5));F(x+2,q+4,5,1,c)}};
function street(x,y,w,h){const b=y+h,rd=Math.max(16,h*.24|0),m=b-rd;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();sky(x,y,w,h-rd,'#120e34','#4a2468','#e0507a');disc(g,x+w*.74|0,y+h*.42|0,8,'#ffe8b0');disc(g,(x+w*.74|0)+2,(y+h*.42|0)-1,6,'#fff6dc');skyline(x,w,m,h*.6,3);
 const s=x+w-30;F(s,m-46,34,46,'#17122a');F(s,m-46,34,1,'#4a3c70');F(s+3,m-14,22,14,'#ffbe5a');F(s+3,m-14,22,2,'#fff0b8');F(s+13,m-14,1,14,'#17122a');F(s+5,m-9,5,9,'#c86a34');F(s,m-18,34,3,'#e03a5a');shopsign(s-6,m-44,24,'#5ffcff');
 F(x,m-20,24,20,'#17122a');F(x+4,m-14,15,9,'#ff7ac0');F(x+4,m-14,15,1,'#ffd0ea');shopsign(x+20,m-40,20,'#ff5fb0');F(x+w*.44,m-34,2,34,K);F(x+w*.44-7,m-35,10,3,K);F(x+w*.44-6,m-32,6,1,'#fff6d0');
 F(x,m,w,3,'#8a80a8');F(x,m,w,1,'#c8bce0');F(x,m+3,w,rd,'#262238');const im=[[s+3,22,'#ffbe5a'],[s-6,9,'#5ffcff'],[x+4,15,'#ff7ac0'],[x+20,9,'#ff5fb0'],[x+w*.44-6,6,'#fff6d0'],[x+w*.74-7,14,'#ffe8b0']];for(const[a,v,c]of im)for(let q=0;q<rd-3;q+=2){g.globalAlpha=.5*(1-q/rd);F(a+(q%4?1:-1),m+4+q,v,1,c)}g.globalAlpha=1;for(let q=x+4;q<x+w;q+=24)F(q,m+rd*.55,13,2,'#d8d0e8');g.restore()}
function door(x,y,w,h){F(x-5,y-7,w+10,h+7,K);F(x-4,y-6,w+8,6,'#6f7690');F(x-4,y-6,w+8,1,'#b8c0d8');for(const u of[x-4,x+w]){for(let i=0;i<h;i++)F(u,y+i,4,1,((i+(u===x?0:0))>>2)&1?'#e8b830':'#24222e');F(u,y,1,h,'#ffe48a55')}const sh=Math.max(12,h*.2|0);for(let q=0;q<sh;q+=6){F(x,y+q,w,6,'#8f98b0');F(x,y+q,w,1,'#d4dcec');F(x,y+q+4,w,2,'#5a6078')}F(x,y+sh-3,w,4,K);F(x,y+sh-2,w,2,'#e8b830');for(let q=2;q<w;q+=10)F(x+q,y+sh-2,5,2,'#24222e');F(x+w/2-5,y+sh-7,10,3,K);return y+sh+1}
// neon name, bent from tube
const TUBE={R:[[0,6,0,0],[0,0,3,0],[3,0,4,1],[4,1,4,2],[4,2,3,3],[3,3,0,3],[2,3,4,6]],E:[[4,0,0,0],[0,0,0,6],[0,6,4,6],[0,3,3,3]],D:[[0,0,0,6],[0,6,2.6,6],[2.6,6,4,4.6],[4,4.6,4,1.4],[4,1.4,2.6,0],[2.6,0,0,0]],L:[[0,0,0,6],[0,6,4,6]],I:[[1,0,1,6]],N:[[0,6,0,0],[0,0,4,6],[4,6,4,0]]},ADV={I:3.2};
const adv=(c,u)=>((ADV[c]||5.4)+(u>2?.5:0))*u,signW=u=>[...'REDLINE'].reduce((a,c)=>a+adv(c,u),0)-1.4*u;
function neon(x,y,u,on){for(const[w,c,o]of on?(u>2?[[5,'#e0183a',-1],[3,'#ff5468',0],[1,'#fff0ec',1]]:[[3,'#ff2f4a',0],[1,'#ffe4e0',1]]):[[u>2?6:3,'#2a0c1c',1]]){let q=x;for(const ch of'REDLINE'){for(const[a,b,m,n]of TUBE[ch])stroke(g,q+a*u+(on?o:1),y+b*u+(on?o:1),q+m*u+(on?o:1),y+n*u+(on?o:1),w,c);q+=adv(ch,u)}}}
// ---- finished rooms
function garage(G,W,H,P){g=G;const{fl,tall}=P,rh=P.roof,[rx,ry,rw,rhh]=P.race;brick(W,rh,fl);dado(W,fl-34,fl);roof(W,rh);floor(W,H,fl,W/2);
 if(tall){pipe(0,W,rh+4);beam(P.race[0]-16,rh+1,fl)}else{pipe(0,W,rh+3);beam(rx-17,rh+1,fl)}
 const top=door(rx+5,ry+7,rw-10,rhh-7);
 {const[x,y,w]=P.style,n=w/10|0;['#e8343a','#2f7bff','#ffc21f','#2fc46a','#f06ab4','#f4f2ec'].slice(0,n-(n*10+4>w?1:0)).forEach((c,i)=>can(x+3+i*(w-6)/n,y+5,c));plank(x,y+24,w)}
 keybox(...P.cars);rack(...P.shop);chest(P.tune[0],P.tune[1]);laptop(P.tune[0]+13,P.tune[1]);
 if(!tall){const x=P.tune[0]+58,q=P.shop[0]+P.shop[2]-34;tires(x,fl+3,Math.min(3,(fl-P.style[1]-44)/9|0));if(fl-P.shop[1]-P.shop[3]>34)tires(q,fl+3,2);if(P.shop[1]+P.shop[3]<fl-26)extinguisher(P.shop[0]+4,fl-25)}
 else extinguisher(P.race[0]-13,fl-60);
 const[cx,cy]=P.car;bay(cx-2,cx+187,cy-20,34);stain(cx+120,cy+16,15);
 const L=P.lamps;for(const l of L)lamp(l,P.lampY);if(P.sign)neon(...P.sign,0);
 light(W,H,'#4a4668',[...L.flatMap(x=>[{x,y:P.lampY+6,cone:.62,h:fl-P.lampY+50,c:'#ffc98a',p:.72},{x,y:P.lampY+8,rx:46,ry:30,c:'#ffdca8',p:.5}]),...(P.sign?[{x:W/2,y:P.sign[1]+P.sign[2]*3,rx:W*.6,ry:tall?50:58,c:'#ff2a4a',p:tall?.6:.95}]:[]),{x:rx+rw/2,y:fl+6,rx:rw*.9,ry:70,c:'#b070ff',p:.55},{x:P.tune[0]+25,y:P.tune[1]-6,rx:34,ry:24,c:'#3ad8ff',p:.6},{x:P.cars[0]+25,y:P.cars[1]+10,rx:36,ry:26,c:'#ffd890',p:.55},{x:P.shop[0]+P.shop[2]/2,y:P.shop[1]+8,rx:P.shop[2]*.75,ry:74,c:'#ffe8c8',p:.62},{x:P.style[0]+P.style[2]/2,y:P.style[1]+10,rx:44,ry:30,c:'#ffe0c0',p:.5},{x:cx+92,y:cy-6,rx:150,ry:62,c:'#ffd8b0',p:.62}]);
 street(rx+5,top,rw-10,fl-top);screen(P.tune[0]+13,P.tune[1]);for(const l of L){bulb(l,P.lampY);halo(l,P.lampY+7,22,9,'#ffb060',.35)}if(P.sign)neon(...P.sign,1);
 F(P.shop[0]+6,P.shop[1]+2,P.shop[2]-12,1,'#fff6dc');gloss(W,H,fl,.42,Math.min(120,H-fl))}
// plain wall behind a single car
function studio(G,W,H,gy,top){g=G;const fl=gy-16,rh=Math.max(12,Math.min(34,fl*.14|0));brick(W,rh,fl);dado(W,fl-Math.min(34,fl*.3|0),fl);roof(W,rh);floor(W,H,fl,W/2);if(fl>70){pipe(0,W,rh+4);for(const x of[W*.06|0,W*.92|0])beam(x,rh+1,fl)}
 bay(W/2-98,W/2+98,gy-14,28);const L=W>300?[W*.24|0,W*.5|0,W*.76|0]:[W*.3|0,W*.7|0],y=rh+(fl>90?8:2);for(const l of L)lamp(l,y);
 light(W,H,'#48456a',[...L.map(x=>({x,y:y+6,cone:.75,h:fl-y+60,c:'#ffd0a0',p:.55})),{x:W/2,y:gy-26,rx:W*.62,ry:70,c:'#ffd8c0',p:.55},{x:0,y:fl,rx:W*.4,ry:90,c:'#ff3a70',p:.4},{x:W,y:fl,rx:W*.4,ry:90,c:'#3a9aff',p:.5}]);
 for(const l of L){bulb(l,y);halo(l,y+7,22,9,'#ffb060',.35)}gloss(W,H,fl,.34,Math.min(90,H-fl))}
function lot(G,W,H){g=G;const y=H-H*.42|0;sky(0,0,W,y,'#0e0c2c','#3c2060','#d84a78');for(let i=0;i<W/9;i++)F(hash(i)*W,hash(i+50)*y*.5,1,1,hash(i+9)>.7?'#ffffff':'#8f97d0');disc(g,W*.78|0,y*.36|0,11,'#ffe8b0');disc(g,(W*.78|0)+3,(y*.36|0)-2,8,'#fff8e0');dens=.72;skyline(0,W,y,H*.3,7);dens=.52;shopsign(W*.3|0,y-52,31,'#ff5fb0');shopsign(W*.62|0,y-44,24,'#5ffcff');
 F(0,y-9,W,9,'#4a4468');for(let x=0;x<W;x+=22){F(x,y-14,2,14,'#8a86a8');F(x,y-14,1,14,'#c0bcd8')}F(0,y-9,W,1,'#a8a0cc');F(0,y-5,W,1,'#7a74a0');F(0,y,W,H-y,'#5c5a70');for(let q=y+5,k=0;q<H;q+=8+k*5,k++)F(0,q,W,1,'#53516a');for(let i=-4;i<=4;i++){const a=W/2+i*70,b=W/2+i*128;for(let q=0;q<H-y;q++)F(a+(b-a)*q/(H-y),y+q,2,1,'#e8e4f0')}
 const L=[W*.1|0,W*.88|0],ly=Math.max(46,y-86);const im=[...L.map(x=>({x,y:ly+4,cone:.7,h:H-ly,c:'#ffd890',p:.62})),{x:W/2,y:H*.82,rx:W*.7,ry:H*.22,c:'#ffd8c8',p:.5}];const sk=mk(W,y),c=sk.getContext('2d');c.drawImage(G.canvas,0,0);light(W,H,'#5a5284',im);g.drawImage(sk,0,0);
 for(const x of L){F(x-1,ly,4,y-ly+4,K);F(x,ly,1,y-ly+4,'#6a6488');F(x-10,ly-3,22,6,K);F(x-8,ly+3,18,2,'#fff4c8');halo(x,ly+5,30,14,'#ffc870',.4)}gloss(W,H,y,.24,H-y)}
return{garage,studio,lot,signW}})();
