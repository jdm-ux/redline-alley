// Engines, one drawing per layout. About 48 x 40 pixels around (0,0), front of the engine on the right. a = its color
const eShade=c=>[mix(c,'#ffffff',.55),c,mix(c,'#000000',.35)];
function drawEngine(g,kind,a,cx,cy){const K='#0b0b0f',ST='#a9afbd',HI='#eef1f8',DK='#5e6473',MID='#7d8392',BLK='#23242d',GOLD='#d8b45a';
 const F=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(cx+x),Math.round(cy+y),w,h)},D=(x,y,r,c)=>disc(g,cx+x,cy+y,r,c),S=(x0,y0,x1,y1,w,c)=>{stroke(g,cx+x0,cy+y0,cx+x1,cy+y1,w+2,K);stroke(g,cx+x0,cy+y0,cx+x1,cy+y1,w,c)};
 // outlined block with a lit top and a shaded foot
 const B=(x,y,w,h,c)=>{const[h1,m,l]=eShade(c);F(x,y+1,w,h-2,K);F(x+1,y,w-2,h,K);F(x+1,y+1,w-2,h-2,m);F(x+1,y+1,w-2,1,h1);if(h>5)F(x+1,y+h-3,w-2,2,l)};
 const pulley=(x,y,r)=>{D(x,y,r,K);D(x,y,r-1,ST);D(x,y,Math.max(1,r-3),BLK);D(x,y,0,HI)},belt=(x,y0,y1)=>{F(x-3,y0,1,y1-y0,K);F(x+3,y0,1,y1-y0,K)};
 const snail=(x,y,r)=>{D(x,y,r,K);D(x,y,r-1,ST);D(x-1,y-1,r-2,'#d5dae6');D(x,y,r-3,K);D(x,y,r-4,BLK);for(let i=0;i<6;i++)F(x+Math.cos(i*1.05)*(r-5),y+Math.sin(i*1.05)*(r-5),1,1,HI);D(x,y,0,a)};
 const sump=(x0,x1,y)=>{B(x0,y,x1-x0,6,DK);F(x0+3,y+5,x1-x0-6,2,K);F(x0+3,y+5,x1-x0-6,1,BLK)};
 // a row of plugs and leads along a cover
 const plugs=(x,y,n,st,lead)=>{for(let i=0;i<n;i++){F(x+i*st,y,3,3,K);F(x+i*st,y,2,2,lead);F(x+i*st,y-2,1,2,lead)}F(x,y-3,(n-1)*st+1,1,lead)};
 const inline=(w,n)=>{const x=-w/2|0,st=(w-6)/n;B(x,-3,w,17,MID);for(let i=0;i<n;i++){F(x+4+i*st,1,2,8,DK);F(x+5+i*st,1,1,8,ST)}sump(x+3,x+w-5,12);B(x-1,-13,w+2,11,a);F(x+2,-8,w-4,1,eShade(a)[2]);plugs(x+4,-12,n,st,BLK);pulley(x+w+2,7,5);pulley(x+w+1,-3,3);belt(x+w+2,-3,7);return[x,st]};
 const headers=(x,n,st,c)=>{for(let i=0;i<n;i++){S(x+i*st,0,x+i*st-2,6,1,c);S(x+i*st-2,6,x-4+n,11,1,c)}};
 const vee=(w,n,c)=>{const x=-w/2|0,st=(w-5)/n;B(x+1,-1,w-2,15,MID);sump(x+4,x+w-6,12);B(x-1,-8,w+2,8,c);F(x+1,-5,w-2,1,eShade(c)[2]);for(let i=0;i<n;i++){S(x+4+i*st,1,x+2+i*st,6,1,ST);F(x+3+i*st,1,1,4,HI)}S(x+2,8,x+w-8,8,2,ST);F(x+3,8,w-12,1,HI);pulley(x+w+1,6,5);pulley(x+w,-4,3);belt(x+w+1,-4,6);return[x,st]};
 ({i4(){const[x,st]=inline(34,4);for(let i=0;i<4;i++){F(x+3+i*st,-19,6,7,K);F(x+4+i*st,-18,4,6,ST);F(x+4+i*st,-18,4,1,HI)}},
 i4t(){const[x]=inline(34,4);S(x+4,1,x+10,5,2,'#c98a5a');snail(-1,5,8);S(-1,-3,6,-17,3,'#5aa8ff');S(6,-17,16,-17,3,'#5aa8ff');F(3,-18,12,1,'#d5ecff')},
 f4t(){B(-9,-3,19,16,MID);sump(-7,9,11);for(const s of[-1,1]){const x=s<0?-24:10;B(x,-1,15,12,ST);B(s<0?-25:20,-2,6,14,a);for(let i=0;i<3;i++)F(x+(s<0?7:2)+i*3,2,1,7,DK)}S(-15,-2,-9,-10,3,ST);S(16,-2,10,-10,3,ST);B(-13,-16,27,8,a);F(-9,-13,19,1,eShade(a)[2]);snail(0,5,7)},
 ro(){for(const x of[-19,-1]){B(x,-9,18,22,x<0?ST:'#c3c9d6');D(x+9,2,7,K);D(x+9,2,6,BLK);const t=x<0?0:1.05;for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){let ok=1;for(let q=0;q<3;q++){const u=t+q*2.094;if(i*Math.cos(u)+j*Math.sin(u)>2.7)ok=0}if(ok)F(x+9+i,2+j,1,1,j<-1?eShade(a)[0]:a)}D(x+9,2,1,K)}F(-2,-9,2,21,K);B(-14,-19,26,8,a);S(-10,-10,-10,-12,2,ST);S(8,-10,8,-12,2,ST);pulley(20,6,5);pulley(20,-5,3);belt(20,-5,6);sump(-15,14,12)},
 i6(){const[x,st]=inline(42,6);for(let i=0;i<6;i++){const q=x+3+i*st;F(q-1,-21,6,3,K);F(q,-20,4,1,HI);F(q,-19,4,6,K);F(q+1,-19,2,6,GOLD)}},
 i6t(){const[x]=inline(42,6);S(x+3,1,x+9,6,2,'#c98a5a');snail(-4,5,10);S(-4,-5,3,-18,4,'#c9cfdc');S(3,-18,20,-18,4,'#c9cfdc');F(1,-20,20,1,'#ffffff')},
 v8(){vee(36,4,a);B(-10,-13,22,6,ST);B(-14,-20,30,7,'#c9cfdc');F(-12,-18,26,1,'#ffffff');F(0,-22,3,2,K)},
 bb(){vee(42,4,a);B(-15,-14,32,7,DK);B(-17,-24,36,11,'#c9cfdc');for(let i=0;i<8;i++)F(-14+i*4,-22,1,7,DK);F(-16,-23,34,1,'#fff');B(-14,-31,30,8,a);for(let i=0;i<3;i++){F(-11+i*9,-29,7,4,K);F(-11+i*9,-29,7,1,DK)}D(21,-18,4,K);D(21,-18,3,ST);belt(21,-18,4)},
 v10(){const[x,st]=vee(42,5,a);B(-18,-13,37,5,BLK);for(let i=0;i<5;i++){const q=x+3+i*st;F(q-1,-22,8,3,K);F(q,-21,6,1,HI);F(q+1,-19,4,6,K);F(q+2,-19,2,6,ST)}},
 v12(){const[x,st]=vee(46,6,a);for(let i=0;i<9;i++)F(-20+i*5,-7,3,1,eShade(a)[0]);B(-21,-14,42,6,'#c9cfdc');for(let i=0;i<6;i++){const q=x+3+i*st;F(q-1,-23,7,3,K);F(q,-22,5,1,'#fff3c0');F(q+1,-20,3,6,GOLD);F(q+1,-20,1,6,'#fff3c0')}},
 jet(){for(let x=-24;x<=22;x++){const r=x<-16?7+(x+24)*.5:x>14?12-(x-14)*.15:11;F(x,-3-r-1,1,r*2+3|0,K);F(x,-3-r,1,r*2+1|0,x<-16?DK:x>12?a:ST);F(x,-3-r+1,1,3,x<-16?ST:x>12?eShade(a)[0]:HI);F(x,-3+r-3|0,1,3,x<-16?K:x>12?eShade(a)[2]:DK)}for(const x of[-15,-7,3,12])F(x,-14,1,23,K);D(22,-3,10,K);D(22,-3,9,BLK);for(let i=0;i<12;i++)S(22,-3,22+Math.cos(i*.524)*7,-3+Math.sin(i*.524)*7,-1,ST);D(22,-3,3,K);D(22,-3,2,a);D(-25,-3,5,'#ff7a1a');D(-25,-3,3,'#ffe08a');S(-12,9,4,9,1,'#d84a50');S(-6,-15,6,-15,1,GOLD);B(-12,10,8,6,DK);B(4,10,8,6,DK)}
 })[kind]()}
