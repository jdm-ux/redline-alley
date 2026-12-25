// The four strips. Drawn at the same pixel size as the cars, in quiet colors so the cars and gauges stand out.
// Scenery is painted once into wide tiles, then scrolled at different speeds.
const TRK=(()=>{const TW=960,INK='#0d0e13';
const SK=[
 {sky:['#22315a','#3d4878','#6d5a86','#b0707c','#e0a078'],road:'#3a3c46',road2:'#33353f',verge:'#24272f',rail:'#8a8e9a',line:'#d8d6cc',lit:'#ffd694',dusk:1},
 {sky:['#3f7c9c','#6aa3b0','#a3c0b4','#dcccA8','#ecc496'],road:'#4a4644',road2:'#423e3d',verge:'#7a5a44',rail:'#a09a8e',line:'#e6e0d0',lit:'#fff2d0'},
 {sky:['#0f1530','#161d3e','#22264e','#332c58','#4a345a'],road:'#2e303a',road2:'#282a33',verge:'#1b1d25',rail:'#5f6473',line:'#c4c8d4',lit:'#ffd48a',night:1},
 {sky:['#5478a4','#7f9cbc','#aebccc','#dccacc','#f0cfb8'],road:'#44474f',road2:'#3d4048',verge:'#4c6650',rail:'#9aa0aa',line:'#e8e8e4',lit:'#fff2d0'}];
const tile=(h,fn)=>{const c=mk(TW,h),g=c.getContext('2d'),f=(x,y,w,q,col)=>{g.fillStyle=col;x=Math.round(x);w=Math.round(w);g.fillRect(x,Math.round(y),w,Math.round(q));if(x+w>TW)g.fillRect(x-TW,Math.round(y),w,Math.round(q))};fn(f,h);return c};
// a run of buildings that fills the tile exactly
const run=(a,b,seed,fn)=>{let x=0,i=0;while(x<TW){let w=a+hash(seed+i)*(b-a)|0;if(TW-x-w<a)w=TW-x;fn(x,w,i++,q=>hash(seed*7+i*13+q));x+=w}};
const ridge=(f,h,base,amp,c,hi,seed)=>{let last=0;for(let x=0;x<TW;x++){const p=x/TW*Math.PI*2,y=base+amp*(.5*Math.sin(p*2+seed)+.3*Math.sin(p*5+seed*2)+.2*Math.sin(p*11+seed*3))|0;f(x,h-y,1,y,c);f(x,h-y,1,y>=last?3:1,hi);last=y}};
const make=[
()=>[[.05,tile(90,(f,h)=>run(26,60,3,(x,w,i,r)=>{const q=16+r(1)*34;f(x,h-q,w+1,q,'#4a4468');for(let k=0;k<w/7;k++)if(r(k+4)>.5)f(x+4+r(k+9)*(w-8),h-q+4+r(k+20)*(q-10),2,2,'#d8a878')}))],
 [.13,tile(170,(f,h)=>{for(const x of[60,380,700]){const c='#2f3050',e='#44456a';f(x,h-140,6,140,c);f(x+56,h-140,6,140,c);f(x-90,h-126,210,6,c);f(x-90,h-126,210,1,e);f(x+20,h-160,5,40,c);for(let k=0;k<70;k+=2){f(x+22-k*1.5,h-160+k*.48,2,1,c);f(x+24+k*1.3,h-160+k*.48,2,1,c)}f(x,h-76,62,4,c);f(x,h-40,62,4,c);f(x+66,h-134,16,9,'#3c3d62');f(x+69,h-131,8,4,'#ffd694');f(x-60,h-120,1,44,c);f(x-68,h-78,18,9,'#7a4a50');f(x+21,h-163,3,3,'#e8545a')}})],
 [.3,tile(70,(f,h)=>{f(0,h-6,TW,6,'#262a3c');for(let i=0;i<20;i++){const n=hash(i+4)*4|0;for(let k=0;k<n;k++){const c=['#7a4450','#3f6478','#8a6a48','#4a5478'][hash(i*7+k)*4|0],y=h-20-k*15;f(i*48,y,46,14,c);f(i*48,y,46,1,mix(c,'#ffffff',.2));f(i*48,y+13,46,1,mix(c,'#000000',.35));for(let q=4;q<44;q+=5)f(i*48+q,y+2,1,10,mix(c,'#000000',.18))}}})]],
()=>[[.04,tile(120,(f,h)=>ridge(f,h,52,26,'#a08c88','#b8a498',1))],
 [.1,tile(150,(f,h)=>{for(const[x,w,q]of[[20,170,86],[250,110,58],[420,230,104],[720,150,72]]){for(let k=0;k<q;k++){const n=k>q-16?0:(q-16-k)*.35,c=k>q-4?'#c88a68':k%23<4?'#8a5648':k%23<7?'#b87a5e':'#a4684f';f(x-n,h-k-1,w+n*2,1,c)}for(let v=0;v<w;v+=9+hash(v)*14)f(x+v,h-q+4,2,q*.5*hash(v+3)+8,'#7e4c42')}})],
 [.3,tile(46,(f,h)=>{f(0,h-7,TW,7,'#8a6248');for(let i=0;i<34;i++){const x=i*28+hash(i)*16;if(hash(i+40)>.72){const q=18+hash(i+2)*14;f(x,h-q-4,5,q,'#4e6a4c');f(x,h-q-4,1,q,'#7a9468');f(x-5,h-q+6,3,8,'#4e6a4c');f(x-4,h-q+12,5,3,'#4e6a4c');f(x+7,h-q+2,3,8,'#4e6a4c');f(x+4,h-q+8,5,3,'#4e6a4c')}else{f(x,h-11,12,5,'#6e7048');f(x+3,h-14,6,4,'#858554')}}})]],
()=>[[.05,tile(120,(f,h)=>run(22,48,8,(x,w,i,r)=>{const q=40+r(1)*70;f(x,h-q,w+1,q,'#1c2146');for(let a=5;a<q-4;a+=7)for(let b=4;b<w-4;b+=6)if(r(a*3+b)>.76)f(x+b,h-q+a,2,3,r(a+b)>.4?'#a8814e':'#5a6494')}))],
 [.15,tile(130,(f,h)=>run(56,92,21,(x,w,i,r)=>{const q=58+r(1)*40,c=['#2c2744','#26304a','#342a40'][i%3];f(x,h-q,w,q,c);for(let k=0;k<9;k++)f(x+k*2,h-q-k,w-k*4,1,mix(c,'#000000',.25));f(x,h-q,w,2,mix(c,'#ffffff',.12));for(let a=12;a<q-14;a+=20)for(let b=9;b<w-14;b+=18){const on=r(a*5+b)>.55;f(x+b,h-q+a,10,12,on?'#d8a45c':'#171a30');if(on){f(x+b,h-q+a,10,3,'#ffd48a');f(x+b+5,h-q+a,1,12,c)}}if(r(8)>.6){f(x+w-20,h-q-26,14,18,'#241f38');f(x+w-21,h-q-29,16,4,'#1a1730')}}))],
 [.36,tile(60,(f,h)=>run(80,110,5,(x,w,i,r)=>{const a=['#a83e4a','#3a7a74','#b0743a','#5a5a94'][i%4];f(x,h-50,w,50,'#1f1c30');f(x+4,h-30,w-8,30,'#e0ae66');f(x+4,h-30,w-8,6,'#ffd694');for(let b=4;b<w-4;b+=16)f(x+b,h-30,2,30,'#2a2238');for(let b=0;b<w-4;b+=8)f(x+2+b,h-39,8,9,b/8%2?a:mix(a,'#ffffff',.55));f(x+2,h-30,w-4,1,INK);for(let b=10;b<w-10;b+=22){f(x+b,h-49,6,7,'#d8504a');f(x+b+1,h-48,3,3,'#ff9a70')}}))]],
()=>[[.03,tile(130,(f,h)=>{for(const[x,q]of[[120,96],[330,70],[520,110],[760,82],[930,60]])for(let k=0;k<q;k++){const w=(q-k)*1.7;f(x-w,h-k-1,w*2,1,k>q-22?'#eceef2':'#7f90ac');f(x,h-k-1,w,1,k>q-22?'#c4cede':'#6c7e9c')}})],
 [.1,tile(60,(f,h)=>ridge(f,h,24,12,'#56745c','#6c8a68',4))],
 [.2,tile(96,(f,h)=>{f(0,h-5,TW,5,'#4a5a4e');for(const x of[30,350,650]){for(let k=0;k<44;k++){const w=Math.sqrt(1-(k/46)**2)*62;f(x+66-w,h-k-5,w*2,1,k>40?'#a8b0ba':k%8===0?'#7c8692':'#8c96a2')}f(x+28,h-34,76,30,'#4a525e');f(x+30,h-32,72,28,'#5c6672');for(let q=0;q<72;q+=12)f(x+30+q,h-32,1,28,'#4a525e');f(x+30,h-9,72,3,'#c87a4a')}f(250,h-74,10,74,'#8c96a2');f(240,h-90,30,18,'#5c6672');f(242,h-86,26,7,'#cfe6ee');f(254,h-96,2,8,'#d8504a');for(const x of[520,860]){f(x,h-18,64,9,'#e0e2e4');f(x,h-12,64,2,'#4a78a8');f(x+62,h-16,9,6,'#e0e2e4');f(x-5,h-32,10,16,'#4a78a8');f(x+22,h-11,26,3,'#a8b0ba');f(x+12,h-9,3,5,INK);f(x+50,h-9,3,5,INK)}})]]];
const cache={},sky={};
const skyPic=(v,W,Y)=>{const k=[v,W,Y].join();if(sky.k===k)return sky.c;const S=SK[v],c=mk(W,Y),g=c.getContext('2d'),n=Math.ceil(Y/5);for(let y=0;y<Y;y+=5){const p=y/Y*4,i=Math.min(3,p|0);g.fillStyle=mix(S.sky[i],S.sky[i+1],p-i);g.fillRect(0,y,W,5)}
 if(S.night||S.dusk)for(let i=0;i<W/(S.night?9:26);i++){g.fillStyle=S.night?'#8f97c0':'#a8a4c4';g.fillRect(hash(i)*W|0,hash(i+50)*Y*.55|0,1,1)}
 if(S.night){disc(g,W*.78,Y*.2,9,'#e8e4d0');disc(g,W*.78+4,Y*.2-3,8,mix(S.sky[0],S.sky[1],.7))}
 else for(let i=0;i<7;i++){const x=hash(i+3)*W|0,y=Y*(.1+hash(i+7)*.42)|0,w=40+hash(i+9)*70|0;g.globalAlpha=.22;g.fillStyle='#fff4e0';g.fillRect(x,y,w,3);g.fillRect(x+12,y-3,w*.5|0,3);g.globalAlpha=1}
 sky.k=k;return sky.c=c};
// cam and dist in pixels. Returns the top of the road in half pixels (used by the start lights).
function draw(g,W,H,Hf,v,cam,dist){const S=SK[v],RD=H<290?126:150,Y=H-RD,f=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))},T=cache[v]||(cache[v]=make[v]());
 g.drawImage(skyPic(v,W,Math.max(1,Y)),0,0);
 for(const[p,c]of T){let x=-(((cam*p)%TW)+TW)%TW|0;for(;x<W;x+=TW)g.drawImage(c,x,Y-c.height)}
 const each=(step,fn,m=60)=>{for(let i=Math.floor((cam-m)/step);i<=(cam+W+m)/step;i++)fn(i*step-cam,i)};
 // people behind the rail, only near the start and the finish
 each(22,(x,i)=>{const wx=i*22;if(!(wx>-420&&wx<560||Math.abs(wx-dist)<420)||hash(i+50)<.35)return;const h=hash(i+70)*7|0,c=['#7a4450','#8a7040','#3f6a6a','#8a8c96','#5a5480'][hash(i+60)*5|0],b=Math.sin(performance.now()/180+i*2)>.5?1:0,k=S.night?.35:S.dusk?.2:0,sk=mix(['#d9a47c','#9a6244','#5d3a2c'][hash(i+80)*3|0],'#10122a',k);
  f(x+6,Y-14-h-b,11,16+h+b,mix(c,'#10122a',k));f(x+8,Y-23-h-b,7,9,sk);f(x+7,Y-25-h-b,9,4,'#1c1a22');if(hash(i+90)>.75)f(x+16,Y-22-h-b*4,3,11,sk)});
 // lamps
 each(420,x=>{f(x,Y-118,4,122,'#1d1f28');f(x,Y-118,30,3,'#1d1f28');f(x+18,Y-115,14,3,S.night||S.dusk?S.lit:'#d8dadf');if(S.night){g.globalAlpha=.07;g.fillStyle=S.lit;g.beginPath();g.moveTo(x+18,Y-112);g.lineTo(x+32,Y-112);g.lineTo(x+96,H);g.lineTo(x-46,H);g.fill();g.globalAlpha=1}});
 // guard rail
 f(0,Y,W,14,mix(S.verge,'#000000',.35)); each(44,x=>f(x,Y-2,4,14,mix(S.rail,'#000000',.45)));f(0,Y-4,W,8,S.rail);f(0,Y-4,W,1,mix(S.rail,'#ffffff',.4));f(0,Y,W,1,mix(S.rail,'#000000',.3));f(0,Y+3,W,1,mix(S.rail,'#000000',.45));f(0,Y+10,W,3,INK);
 // road
 f(0,Y+13,W,H-Y,S.road);f(0,H-(RD>>1),W,RD>>1,S.road2);each(53,(x,i)=>{for(let q=0;q<3;q++)f(x+hash(i*3+q)*50,Y+18+hash(i*5+q)*(RD-26),6+hash(i+q)*16,1,'#ffffff0d')});
 g.fillStyle='#0000001c';g.fillRect(0,H-(RD>130?106:92),W,9);g.fillRect(0,H-42,W,9); // darker line where tires run
 each(120,x=>f(x,H-(RD>>1)-2,56,2,mix(S.line,S.road,.25)));f(0,H-5,W,2,mix(S.line,S.road,.3));
 // start and finish
 for(let y=0;y<RD-24;y+=8)f(-cam,Y+17+y,5,5,S.line);
 const fx=dist-cam;if(fx>-120&&fx<W+120){for(let y=0;y<(RD-22)/4;y++)for(let k=0;k<4;k++)f(fx+k*4,Y+14+y*4,4,4,(y+k)%2?'#16171c':'#e8e6de');f(fx+8,Y-128,5,140,'#1d1f28');f(fx-56,Y-130,134,24,'#1d1f28');for(let k=0;k<16;k++)for(let j=0;j<2;j++)f(fx-53+k*8,Y-126+j*8,8,8,(k+j)%2?'#16171c':'#e8e6de')}
 // near side: kerb and verge, seen around the dash
 f(0,H,W,Hf-H,S.verge);each(48,x=>{f(x,H,24,5,'#a83a42');f(x+24,H,24,5,'#cfcac0')});f(0,H+5,W,2,'#00000055');each(70,(x,i)=>f(x+hash(i)*40,H+14+hash(i+4)*Math.max(1,Hf-H-20),10+hash(i+9)*20,2,'#ffffff10'));
 return(Y>>1)-6}
return{draw,lane:H=>H-(H<290?78:90),night:v=>!!SK[v].night}})();
