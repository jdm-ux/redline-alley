// ---------- Race dashboards. Everything is drawn on one canvas; game.js puts invisible buttons over the controls ----------
const DIG={0:[7,5,5,5,7],1:[2,6,2,2,7],2:[7,1,7,4,7],3:[7,1,3,1,7],4:[5,5,7,1,1],5:[7,4,7,1,7],6:[7,4,7,5,7],7:[7,1,2,2,2],8:[7,5,7,5,7],9:[7,5,7,1,7],
 A:[2,5,7,5,5],B:[6,5,6,5,6],C:[7,4,4,4,7],D:[6,5,5,5,6],E:[7,4,6,4,7],G:[7,4,5,5,7],H:[5,5,7,5,5],I:[7,2,2,2,7],M:[17,27,21,17,17],N:[9,13,11,9,9],O:[7,5,5,5,7],P:[7,5,7,4,4],R:[7,5,6,5,5],S:[7,4,7,1,7],T:[7,2,2,2,2],W:[17,17,21,27,17],X:[5,5,2,5,5]};
// Each dash: body colors, gauge face, ink, needle, redline, bezel, pedals, wheel, and whether it has a shift light
const DASHES=[
 {name:'Basic',body:['#4a4a52','#33333a','#222228'],face:'#17171c',ink:'#c9c9cc',dim:'#77777e',needle:'#e8703a',red:'#a8342c',bezel:['#2b2b31','#4c4c54'],pedal:'rubber',rim:['#2c2c32','#46464e'],knob:'#26262b'},
 {name:'80s analog',body:['#5b4634','#3d2e23','#271d17'],face:'#0f1210',ink:'#ffd9a0',dim:'#a87a48',needle:'#ff7a1f',red:'#ff3a2a',bezel:['#15110e','#8a6a4a'],pedal:'rubber',rim:['#241a14','#5a4432'],knob:'#1c1512',light:1,glow:'#ff9a3a'},
 {name:'80s digital',body:['#3b3d4a','#282a35','#191a22'],face:'#06100e',ink:'#3dffb0',dim:'#0f4a38',needle:'#3dffb0',red:'#ff4a4a',bezel:['#0c0d12','#565a6c'],pedal:'steel',rim:['#1e2029','#4a4d5e'],knob:'#1a1c24',light:1,lcd:1,blue:'#4ac8ff'},
 {name:'90s sport',body:['#363842','#24252e','#16171d'],face:'#eef0f4',ink:'#16181f',dim:'#8b90a0',needle:'#e8182c',red:'#e8182c',bezel:['#8d93a6','#e8ebf4'],pedal:'drilled',rim:['#1a1b22','#484b5a'],knob:'#e4e7ef',light:1,stitch:'#e8182c'},
 {name:'Muscle chrome',body:['#7a4420','#5a2f14','#2a1509'],face:'#0d0d12',ink:'#f4f0e4',dim:'#8a8678',needle:'#ff4a1a',red:'#e02a1a',bezel:['#8c92a4','#ffffff'],pedal:'steel',rim:['#6a3614','#b8713a'],knob:'#f4f4f4',light:1,wood:1,chrome:1},
 {name:'Race display',body:['#3a3d46','#262932','#14161c'],face:'#05070c',ink:'#f2f6ff',dim:'#2b3344',needle:'#ffd21f',red:'#ff2a3c',bezel:['#101218','#5a6070'],pedal:'drilled',rim:['#15161c','#3e424e'],knob:'#d8202e',light:1,race:1,stitch:'#ffd21f'}];
const GW={N:4,M:5,W:5},gw=c=>GW[c]||3,pxLen=t=>[...String(t)].reduce((a,c)=>a+gw(c)+1,-1);
const pxText=(g,s,x,y,z,c)=>{g.fillStyle=c;let o=0;for(const ch of String(s)){const q=DIG[ch],w=gw(ch);if(q)q.forEach((r,j)=>{for(let k=0;k<w;k++)if(r&(1<<(w-1-k)))g.fillRect(Math.round(x)+(o+k)*z,Math.round(y)+j*z,z,z)});o+=w+1}};
const pxMid=(g,s,x,y,z,c)=>pxText(g,s,x-pxLen(s)*z/2,y-2.5*z,z,c);
function disc(g,x,y,r,c){g.fillStyle=c;for(let j=Math.ceil(-r);j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j)+.35);g.fillRect(Math.round(x)-w,Math.round(y)+j,w*2+1,1)}}
function stroke(g,x0,y0,x1,y1,w,c){g.fillStyle=c;const n=Math.ceil(Math.hypot(x1-x0,y1-y0)*1.5)||1,o=(w-1)/2;for(let i=0;i<=n;i++)g.fillRect(Math.round(x0+(x1-x0)*i/n-o),Math.round(y0+(y1-y0)*i/n-o),w,w)}
// Where everything goes, in dash pixels. The same rectangles are the touch targets.
function dashLayout(W,D,tall,man){const o={W,D,tall,man};
 if(tall){const R=Math.min(62,(W/2-9)/2|0),y=R+9;Object.assign(o,{R,y,cx:W/2|0,gap:R+3,side:R*1.25|0,hood:3});
  const py=2*R+30,ph=Math.min(86,D-py-12);o.gas=[W-56,D-ph-22,44,ph+14];o.brake=man?[56,D-ph-2+18,40,ph-24]:[14,D-ph+8,46,ph-14];if(man)o.clutch=[10,D-ph-2+18,40,ph-24];
  o.shift=[man?104:78,py-4,58,D-py-4];o.nos=[man?30:37,py+4,12];o.aux=[[W-88,py+16],[W-88,py+50],[W-88,py+84]];o.big=D-py>=128?[W-88,py+25,24]:null;if(o.big)o.aux=[null,[W-88,py+68],[W-88,py+101]];else if(D-py<104)o.aux=[[W-88,py+14],[W-88,py+42],[W-88,py+70]];o.ar=15}
 else{const R=Math.min(D*.455|0,(W-(man?336:280))/4.3|0),y=D-R-7;Object.assign(o,{R,y,cx:(man?W/2+16:W/2)|0,gap:R+10,side:D*.42|0,hood:Math.max(2,y-R-9)});
  const ph=D*.44|0;o.gas=[W-60,D*.3|0,44,D*.66|0];o.brake=man?[64,D-ph-6,42,ph]:[16,D-ph-6,48,ph];if(man)o.clutch=[14,D-ph-6,42,ph];
  const sx=(o.brake[0]+o.brake[2]+o.cx-o.gap-R-26)/2|0;o.shift=[sx-29,D*.34|0,58,D*.62|0];o.nos=[man?60:40,D*.42|0,13];
  const ax=(o.cx+o.gap+R+26+W-60)/2|0;o.aux=[[ax,D*.58|0],[ax,D*.86|0]];o.aux3=[[ax,D*.53|0],[ax,D*.715|0],[ax,D*.9|0]];o.ar=Math.min(18,D*.12|0,(W-86-o.cx-o.gap-R)/2-2|0);o.zoom=[ax,D*.7|0,Math.min(28,D*.17|0,(W-86-o.cx-o.gap-R)/2|0)]}
 return o}
const A0=Math.PI*.75,A1=Math.PI*2.25,gA=f=>A0+(A1-A0)*clamp(f,0,1);
const faces=new Map();
function gaugeFace(d,R,max,red,label,step){const key=[d.name,R,max,red|0,label].join();if(faces.has(key))return faces.get(key);if(faces.size>40)faces.clear();
 const n=R*2+5,c=n>>1,cv=mk(n,n),g=cv.getContext('2d');
 disc(g,c,c,R+1,'#08080b');disc(g,c,c,R,d.bezel[0]);
 for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const r=Math.hypot(x,y);if(r<=R&&r>R-(d.chrome?6:4)){const k=(-y-x*.5)/R;g.fillStyle=k>.55?d.bezel[1]:k>-.1?mix(d.bezel[0],d.bezel[1],.45):k<-.8&&d.chrome?mix(d.bezel[0],d.bezel[1],.7):d.bezel[0];g.fillRect(c+x,c+y,1,1)}}
 const F=R-(d.chrome?6:4);disc(g,c,c,F,'#08080b');disc(g,c,c,F-1,d.face);
 if(d.glow)for(let y=-F;y<=F;y++)for(let x=-F;x<=F;x++){const r=Math.hypot(x,y);if(r<F-1&&r>F*.78&&(x+y)%2===0){g.fillStyle=mix(d.face,d.glow,.22);g.fillRect(c+x,c+y,1,1)}}
 if(red<max)for(let a=gA(red/max);a<=gA(1);a+=.006)for(let q=0;q<Math.max(3,R*.09);q++){g.fillStyle=d.red;g.fillRect(Math.round(c+Math.cos(a)*(F-3-q)),Math.round(c+Math.sin(a)*(F-3-q)),1,1)}
 const N=max/step,z=R>=44?2:1;for(let i=0;i<=N*2;i++){const a=gA(i/N/2),big=i%2===0,q=big?R*.15:R*.08,col=i*step/2>=red&&d.face!=='#eef0f4'?'#ffffff':d.ink;stroke(g,c+Math.cos(a)*(F-3),c+Math.sin(a)*(F-3),c+Math.cos(a)*(F-3-q),c+Math.sin(a)*(F-3-q),big&&R>=44?2:1,col);
  if(big&&(N<=11||i%4===0)&&R>=30)pxMid(g,label==='RPM'?i/2:i*step/2,c+Math.cos(a)*(F*(label==='RPM'?.66:.64)),c+Math.sin(a)*(F*(label==='RPM'?.66:.68)),label==='RPM'?z:1,i*step/2>=red?d.red:d.ink)}
 if(R>=30)pxMid(g,label,c,c-R*.27,1,d.dim);faces.set(key,cv);return cv}
function gauge(g,d,x,y,R,v,max,red,label,step){const f=gaugeFace(d,R,max,red,label,step),a=gA(v/max),F=R-6;g.drawImage(f,Math.round(x)-(f.width>>1),Math.round(y)-(f.height>>1));
 const c=Math.cos(a),s=Math.sin(a);stroke(g,x-c*R*.16+1,y-s*R*.16+2,x+c*(F-4)+1,y+s*(F-4)+2,R>40?2:1,d.face==='#eef0f4'?'#b8bcc8':'#000000');stroke(g,x-c*R*.18,y-s*R*.18,x+c*F*.55,y+s*F*.55,R>40?3:2,d.needle);stroke(g,x,y,x+c*(F-3),y+s*(F-3),R>40?2:1,mix(d.needle,'#ffffff',.18));
 disc(g,x,y,Math.max(2,R*.1),'#101014');disc(g,x,y-1,Math.max(1,R*.06),d.chrome?'#e8ebf4':'#3a3a44')}
function pedal(g,d,[x,y,w,h],on,tall){const k=on?1:0,o=k*4;x+=k;w-=k*2;y+=o;h-=o;const R=(a,b,c,e,q)=>{g.fillStyle=q;g.fillRect(Math.round(a),Math.round(b),Math.round(c),Math.round(e))},
  P={rubber:['#4a4a50','#5e5e66','#2f2f35','#1b1b20'],steel:['#a9afbf','#dfe3ee','#767c90','#33363f'],drilled:['#c6ccda','#ffffff','#8a90a4','#1a1c24']}[d.pedal],f=q=>k?mix(q,'#000000',.22):q;
 R(x+w/2-4,y-10,8,14,'#17171c');R(x+w/2-3,y-10,2,14,'#34343d');                        // arm
 R(x-1,y+2,w+2,h-3,'#07070a');R(x+2,y-1,w-4,h+2,'#07070a');if(!k)R(x+1,y+h,w-2,4,'#0b0b0f');
 R(x,y+3,w,h-6,f(P[0]));R(x+3,y,w-6,h,f(P[0]));R(x+3,y,w-6,2,f(P[1]));R(x,y+3,2,h-6,f(P[1]));R(x+w-2,y+3,2,h-6,f(P[2]));R(x+3,y+h-3,w-6,3,f(P[2]));
 if(d.pedal==='rubber'){for(let j=7;j<h-6;j+=5)R(x+5,y+j,w-10,2,f(P[3])),R(x+5,y+j+2,w-10,1,f(P[1]))}
 else if(d.pedal==='steel'){R(x+5,y+6,w-10,h-12,f(P[2]));for(let j=9;j<h-9;j+=6)R(x+7,y+j,w-14,3,f(P[3]))}
 else for(let j=0,q=10;q<h-8;j++,q+=9)for(let i=0;i<(j%2?2:3);i++){const cx=x+w/2+(i-(j%2?.5:1))*12;disc(g,cx,y+q,3,f(P[2]));disc(g,cx,y+q,2,f(P[3]))}
 if(tall&&d.pedal!=='rubber'){R(x+4,y+h-9,w-8,1,f(P[2]))}}
function shifter(g,d,[x,y,w,h],s,L){const R=(a,b,c,e,q)=>{g.fillStyle=q;g.fillRect(Math.round(a),Math.round(b),Math.round(c),Math.round(e))},cx=x+w/2,cy=y+h/2,n=s.gears,cols=Math.ceil(n/2),gw=(w-22)/Math.max(2,cols-1),gh=Math.min(h*.26,24);
 const up=s.press>0,dn=s.press<0,arrow=(yy,dir,on)=>{for(let i=0;i<5;i++)R(cx-i-1,yy+i*dir,i*2+2,1,on?'#ffffff':d.race?d.stitch:mix(d.ink==='#16181f'?'#ffffff':d.ink,d.body[2],.25))};
 R(x+1,y,w-2,h,'#09090c');R(x,y+2,w,h-4,'#09090c');R(x+2,y+2,w-4,h-4,d.body[1]);R(x+2,y+2,w-4,1,d.body[0]);if(d.chrome){R(x+2,y+2,w-4,1,'#fff');R(x+2,y+h-3,w-4,1,'#8c92a4')}
 arrow(y+6,1,up);arrow(y+h-7,-1,dn);
 if(d.race){R(cx-5,cy-gh,10,gh*2,'#050507');const t=(s.press||0)*-6;stroke(g,cx,cy+8,cx,cy-6+t,4,'#8a90a4');stroke(g,cx-1,cy+8,cx-1,cy-6+t,1,'#fff');disc(g,cx,cy-8+t,9,'#08080b');disc(g,cx,cy-8+t,8,d.knob);disc(g,cx-2,cy-11+t,2,'#ff8a90');pxMid(g,s.gear||'N',cx,cy-7+t,1,'#fff');return}
 const pos=i=>[cx+((i-1>>1)-(cols-1)/2)*gw,cy+(i%2?-gh:gh)];R(x+11-2,cy-2,w-18,4,'#050507');for(let i=1;i<=n;i++){const[a,b]=pos(i);R(a-2,Math.min(cy,b),4,gh,'#050507');}
 // the lever follows the slots: out of the old gear, across, into the new one
 const T=s.gear?pos(s.gear):[cx,cy],K=L.k||(L.k=[...T]),v=s.dt*w*9;if(Math.abs(K[0]-T[0])>.6){if(Math.abs(K[1]-cy)>.6)K[1]+=clamp(cy-K[1],-v,v);else K[0]+=clamp(T[0]-K[0],-v,v)}else K[1]+=clamp(T[1]-K[1],-v,v);
 disc(g,K[0]+1,K[1]+3,9,'#0008');disc(g,K[0],K[1],9,'#08080b');disc(g,K[0],K[1],8,d.knob);disc(g,K[0]-2,K[1]-3,3,mix(d.knob,'#ffffff',.35));pxMid(g,s.gear||'N',K[0]+.5,K[1]+.5,2,parseInt(d.knob.slice(1,3),16)>150?'#16181f':d.name==='Basic'?'#b8b8bc':d.ink)}
function drawDash(g,L,i,s){const d=DASHES[i],{W,D,cx,y,R,gap}=L,F=(a,b,c,e,q)=>{g.fillStyle=q;g.fillRect(Math.round(a),Math.round(b),Math.round(c),Math.round(e))};g.clearRect(0,0,W,D);
 const flat=d.lcd||d.race,hx=gap+R+18;
 // body: a low cowl with a hood over the cluster
 const topAt=x=>{const q=Math.abs(x-cx),e=clamp((q-hx+6)/26,0,1);return L.hood+(L.side-L.hood)*e*e*(3-2*e)+(L.tall?0:Math.max(0,q-hx-30)*.03)};
 for(let x=0;x<W;x++){const t=Math.round(topAt(x));F(x,t-2,1,2,'#07070a');F(x,t,1,D-t,d.body[1]);F(x,t,1,2,d.body[0]);F(x,t+2,1,1,mix(d.body[0],d.body[1],.5));F(x,Math.round(D*.93),1,D,d.body[2])}
 const pad=L.tall?L.side+R*.95:L.side+16;
 if(d.wood){for(let yy=pad|0;yy<D*.93;yy++){F(0,yy,W,1,yy%9===0?'#8a5026':yy%5===0?'#4a250e':yy%3?'#6a3818':'#5f3115')}F(0,pad-2,W,2,'#ffffff');F(0,pad,W,1,'#8c92a4')}
 else{F(0,pad,W,1,d.body[2]);F(0,pad+1,W,1,mix(d.body[1],d.body[0],.6));if(d.stitch)for(let x=2;x<W;x+=6)F(x,pad-3,3,1,d.stitch)}
 if(d.race){for(let x=6;x<W;x+=22){F(x,D-6,2,2,'#7a8090')}}
 // cluster
 const mph=Math.round(s.mph),near=s.rpm>=s.shiftAt-250&&s.gear>0,flash=near&&s.t%120<70;
 if(flat){const x0=cx-gap-R,w=(gap+R)*2,y0=y-R+2,h=R*2-4;F(x0-4,y0-4,w+8,h+8,'#07070a');F(x0-3,y0-3,w+6,h+6,d.bezel[0]);F(x0-3,y0-3,w+6,1,d.bezel[1]);F(x0,y0,w,h,d.face);
  const n=d.race?15:26,f=s.rpm/s.max;
  if(d.race){for(let q=0;q<n;q++){const on=s.rpm>s.red*(.45+.55*q/n)&&(!near||flash||s.rpm<s.shiftAt),c=q<6?'#3dff5a':q<11?'#ffd21f':'#ff2a3c',in0=L.tall?0:w*.07,lx=x0+in0+(w-in0*2)*(q+.5)/n;disc(g,lx,y0+7,Math.min(4,w/n/2-1),on?c:mix(c,'#05070c',.82))}
   const by=y0+17,bh=h*.2|0,m=40;for(let q=0;q<m;q++){const a=q/m,bx=x0+7+(w-14)*a;F(bx,by+(1-a)*bh*.35,Math.max(1,(w-14)/m-1),bh-(1-a)*bh*.35,a<f?(a*s.max>=s.red?d.red:d.needle):a*s.max>=s.red?'#5a1420':d.dim)}
   for(let r=0;r<=s.max;r+=1000)pxMid(g,r/1000,x0+7+(w-14)*r/s.max,by+bh+6,1,r>=s.red?d.red:'#9aa4b8');
   const my=y0+h*.72;const gz=Math.max(4,h*.085|0);F(cx-gz*2.6,my-gz*3.4,gz*5.2,gz*6.8,flash?'#ff2a3c':'#141a26');pxMid(g,s.gear||'N',cx,my,gz,'#ffffff');
   pxMid(g,mph,cx-w*.31,my-2,gz-1,d.ink);pxMid(g,'MPH',cx-w*.31,my+gz*3+2,1,'#9aa4b8');pxMid(g,Math.round(s.rpm/10)*10,cx+w*.31,my-4,Math.max(2,Math.min(gz-3,w*.3/16|0)),d.needle);pxMid(g,'RPM',cx+w*.31,my+gz*3+2,1,'#9aa4b8')}
  else{const bw=(w-14)/n;for(let q=0;q<n;q++){const a=q/n,hh=h*(.14+.3*Math.pow(a,.8)),r=a*s.max>=s.red,on=a<f;F(x0+7+q*bw,y0+h*.52-hh,bw-1,hh,on?(r?d.red:q%2?d.ink:mix(d.ink,d.face,.15)):r?'#3a1014':d.dim)}
   for(let r=0;r<=s.max;r+=1000)pxMid(g,r/1000,x0+8+(w-16)*r/s.max,y0+h*.6,1,r>=s.red?d.red:d.ink);
   const z=Math.max(3,h*.062|0);pxText(g,'188',x0+w*.2,y0+h*.7,z,'#0a211b');pxText(g,String(mph).padStart(3,' '),x0+w*.2,y0+h*.7,z,d.blue);pxText(g,'MPH',x0+w*.2+z*12+2,y0+h*.7+z*5-5,1,d.blue);
   F(x0+w*.66,y0+h*.67,z*6,z*6.6,'#0a211b');pxMid(g,s.gear||'N',x0+w*.66+z*3,y0+h*.67+z*3.3,z,d.ink);if(flash)F(x0+w*.82,y0+h*.7,w*.12,h*.2,d.red);else F(x0+w*.82,y0+h*.7,w*.12,h*.2,'#2a0c10')}}
 else{gauge(g,d,cx-gap,y,R,s.needle,s.max,s.red,'RPM',1000);gauge(g,d,cx+gap,y,R,s.mph,s.mmax,1e9,'MPH',20);
  // between the dials: shift light above, gear window below
  const ly=y-R*.72;if(d.light&&!L.tall){disc(g,cx,ly,9,'#08080b');disc(g,cx,ly,8,d.chrome?'#e8ebf4':'#4a4a54');disc(g,cx,ly,6,flash?'#ff2a3c':'#3a1216');if(flash){disc(g,cx-1,ly-2,2,'#fff');g.globalAlpha=.3;disc(g,cx,ly,14,'#ff2a3c');g.globalAlpha=1}else disc(g,cx-2,ly-2,1,'#8a4a50')}
  else if(d.light){const sy=y-R+5;F(cx-9,sy-3,18,7,'#08080b');F(cx-8,sy-2,16,5,flash?'#ff2a3c':'#3a1216')}
  const gy=y+R*(L.tall?.84:.66);F(cx-9,gy-10,18,20,'#08080b');F(cx-8,gy-9,16,18,d.chrome?'#e8ebf4':d.bezel[0]);F(cx-7,gy-8,14,16,'#0a0a0d');pxMid(g,s.gear||'N',cx+.5,gy,2,d.face==='#eef0f4'?'#ffffff':d.ink)}
 // steering wheel: the rim frames the cluster, spokes meet at the bottom
 if(!L.tall){const rx=gap+R+20,ry=D-1,tw=9,n=5;for(let k=-1;k<=tw;k++)for(let q=0;q<=900;q++){const a=Math.PI*(1+q/900),c=Math.cos(a),e=Math.sin(a),f=Math.pow(Math.pow(Math.abs(c),n)+Math.pow(Math.abs(e),n),-1/n),b=tw/2-k;
   F(cx+c*f*(rx+4-b*-1)+s.shake,D+6+e*f*(ry+b*-1),1.6,1.6,k<0||k===tw?'#07070a':k===6||k===7?d.rim[1]:k===2?mix(d.rim[0],'#000000',.3):d.rim[0])}
  if(d.race)F(cx-6,1,12,7,'#ffd21f')}
 // extra gauges, only when the car has the parts
 const aux=[['TIRE',s.heat/1.3,d.needle]];if(s.hasBoost&&!(s.burn&&L.zoom))aux.push(['BST',s.boost,d.needle]);if(s.hasNos&&!(s.burn&&L.zoom))aux.push(['NOS',s.nos,'#4ac8ff']);
 const three=aux.length>2&&L.aux3,ap=three||L.aux,ar=three?Math.min(L.ar,D*.09|0):aux.length>2&&L.tall&&ap[2][1]-ap[1][1]<32?13:L.ar;
 if(L.ar>8)aux.forEach(([n,v,c],k)=>{const big=k?0:L.big||(s.burn?L.zoom:0),[ax,ay,r]=big||[...ap[k],ar];disc(g,ax,ay,r+1,'#07070a');disc(g,ax,ay,r,d.bezel[0]);for(let a=Math.PI*1.1;a<Math.PI*1.7;a+=.04)F(ax+Math.cos(a)*(r-1),ay+Math.sin(a)*(r-1),1,1,d.bezel[1]);disc(g,ax,ay,r-3,d.face);if(n==='TIRE')for(let q=0;q<=1;q+=.012){const a=gA(q),h=q*1.3;for(const z of[r-4,r-5])F(ax+Math.cos(a)*z,ay+Math.sin(a)*z,1,1,h<.35?'#4a9cff':h<.65?'#ffc83a':h<1?'#35d46a':'#ff3a3a')}else for(let q=0;q<=6;q++){const a=gA(q/6);F(ax+Math.cos(a)*(r-5),ay+Math.sin(a)*(r-5),1,1,d.ink)}const a=gA(v);stroke(g,ax,ay,ax+Math.cos(a)*(r-5),ay+Math.sin(a)*(r-5),2,c);disc(g,ax,ay,2,'#101014');pxMid(g,n,ax,ay+r*.55,1,d.ink)});
 // controls
 if(L.tall){F(0,y+R+9,W,2,'#07070a');F(0,y+R+11,W,1,d.body[0])}
 shifter(g,d,L.shift,s,L);if(L.clutch)pedal(g,d,L.clutch,s.in.clutch);pedal(g,d,L.brake,s.in.brake);pedal(g,d,L.gas,s.in.gas,1);
 if(s.hasNos){const[nx,ny,r]=L.nos,on=s.in.nos;disc(g,nx,ny+2,r+1,'#07070a');disc(g,nx,ny,r,d.chrome?'#e8ebf4':'#565a68');disc(g,nx,ny+(on?1:0),r-3,on?'#8ae4ff':s.nos>0?'#1f7ae0':'#2a3244');pxMid(g,'NOS',nx+.5,ny+(on?1:0)+.5,1,'#ffffff')}
 if(s.hints){const key=(t,[x,yy,w])=>{const kx=x+w/2,ky=yy-8;F(kx-6,ky-6,12,11,'#07070a');F(kx-5,ky-5,10,9,'#e8ebf4');F(kx-5,ky+3,10,1,'#8c92a4');pxMid(g,t,kx+.5,ky-.5,1,'#16181f')};key('D',L.gas);key('X',L.brake);if(L.clutch)key('A',L.clutch);const[a,b,w,h]=L.shift;key('W',[a,b+18,24]);key('S',[a,b+h+1,24]);if(s.hasNos)key('N',[L.nos[0]+L.nos[2]+2,L.nos[1]+8,14])}}
