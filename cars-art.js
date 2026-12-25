// The hand-drawn cars after the Tofu 85. X = pixels from the tail, h = pixels above the ground, 44 px = 1 m.
// Each entry gives the side profile, windows and wheels, then draws its own lights, bumpers, panel gaps and trim.
const CARD={
civet:{ // short, tall-tailed hatchback with a low nose
 len:184,ax:[33,148],hatch:1,roof:52,hood:[128,160],
 top:[[2,35],[4,39],[8,44],[13,50],[17,55],[20,56.4],[30,57.4],[46,58],[70,58],[82,57],[91,55],[98,51.5],[125,38.5],[131,37],[148,35.5],[162,33.5],[173,30.5],[179,27.5],[182,24]],
 bot:X=>X<4?15:X<18?12:X<165?9:8,crease:X=>35-X*.028,low:X=>21-X*.015,
 wins:[[[66,40],[66,53],[91,53],[97,50],[120,40]],[[25,42],[33,53],[62,53],[62,40],[27,40]]],seat:75,refl:[96,46],
 art({row,col,set,fill,gap,top,kit}){
  gap(64,11,39);gap(64,11,54);for(let h=11;h<=40;h++)set('body',h>30?125:h>18?124:122,h,'d');row('body',65,121,11,'d');
  for(let X=132;X<=170;X++)set('body',X,top(X)-2,'c');gap(166,23,31);
  for(let h=30;h<=53;h++)set('body',Math.round(h<40?9:9+(h-40)*.72),h,'d');                         // hatch opening
  for(let h=42;h<=52;h++){const X=Math.round(6.5+(h-42)*.8);set('glass',X,h,'h');set('glass',X-1,h,h%2?'h':'j')}
  fill('trim',[[5,55.5],[20,57],[24,57],[18,55],[5,54]],'a');row('trim',5,17,54,'b');row('trim',7,14,53,'d'); // roof spoiler
  row('trim',72,79,33,'a');row('trim',72,79,32,'o');row('trim',72,79,31,'d');                         // handle
  for(let q=0;q<6;q++){set('body',45+q,33,'c');set('body',45+q,28,'d')}col('body',45,28,33,'c');col('body',50,28,33,'d');
  for(let X=50;X<=131;X++){set('trim',X,21,'a');set('trim',X,20,'c');set('trim',X,19,'d')}
  fill('lights',[[2,40],[7,40],[8,28],[2,28]],(X,h)=>X>=7||h>=39||h<=28?'m':h>35?'R':h>32?'Y':X===2?'q':'r');
  row('bumpers',1,16,26,'d');for(let h=14;h<=25;h++)row('bumpers',h<17?2:0,16,h,h===25?'a':h>20?'b':h>16?'c':'d');row('bumpers',0,15,20,'d');fill('bumpers',[[2,14],[16,14],[17,11],[5,11]],'m');
  fill('lights',[[164,33],[174,30.5],[181,26],[183,23],[171,24.5]],(X,h,e)=>e?'m':X<168?'Y':h>=28?'w':X>178?'W':(X+h)%5===0?'u':'w');
  row('bumpers',166,183,22,'d');for(let h=9;h<=21;h++)row('bumpers',h>19?166:165,h>=20?183:h>13?184:183,h,h===21?'a':h>17?'b':h>12?'c':'d');
  fill('bumpers',[[174,17.5],[185,17.5],[185,12],[176,12]],(X,h)=>h>=17?'o':h===14?'l':'O');fill('lights',[[169,16],[173,16],[173,13],[169,13]],'w');row('bumpers',164,185,8,'m');row('bumpers',164,184,9,'l');
  row('trim',49,132,9,'o');row('trim',49,132,10,'m');if(kit<2){set('lights',127,26,'Y');set('lights',128,26,'Y')}}},
silvra:{ // long, low turbo coupe with a thin roof and sharp lights
 len:198,ax:[45,156],roof:84,hood:[142,172],
 top:[[2,37],[3,40],[5,42.5],[12,43],[32,43],[38,44.5],[50,50],[62,54.5],[72,56.4],[86,57],[98,56],[106,54],[112,51],[134,38.5],[140,37.5],[158,36],[174,33],[184,30],[191,26.5],[196,22]],
 bot:X=>X<5?15:X<28?12:X<170?8.6:8,crease:X=>X<60?35:35-(X-60)*.045,low:X=>16+X*.035,
 wins:[[[84,39],[84,53],[103,53],[108,50],[129,39]],[[51,41],[64,50],[72,53],[80,53],[80,39],[55,39]]],seat:88,refl:[105,68],
 art({row,col,set,fill,gap,top,kit}){
  gap(82,11,53);for(let h=11;h<=39;h++)set('body',h>29?134:h>17?133:131,h,'d');row('body',83,130,11,'d');
  for(let X=140;X<=182;X++)set('body',X,top(X)-2,'c');for(let X=12;X<=34;X++)set('body',X,top(X)-3,'c');
  fill('trim',[[0,45],[4,45.5],[20,44],[20,43],[2,42]],(X,h)=>h>=44?'a':h===43?'b':'d');
  for(let X=36;X<=60;X++){set('glass',X,top(X)-1,'h');set('trim',X,top(X),'m');set('trim',X,top(X)-2,'m')}
  row('trim',88,95,33,'a');row('trim',88,95,32,'o');row('trim',88,95,31,'d');
  fill('lights',[[2,38],[11,38],[15,34],[11,29.5],[2,29.5]],(X,h,e)=>e?'m':h>35?'R':h===35?'q':X>10?'Y':h>32?'R':'r');
  row('bumpers',1,26,27,'d');for(let h=13;h<=26;h++)row('bumpers',h<17?2:0,27,h,h===26?'a':h>21?'b':h>16?'c':'d');fill('bumpers',[[3,13],[27,13],[27,10],[7,10]],'m');col('bumpers',27,17,26,'d');row('bumpers',2,12,20,'d');
  fill('lights',[[168,33.5],[180,31],[190,27],[196,22.5],[182,24]],(X,h,e)=>e?'m':X<173?'Y':Math.hypot(X-178,h-27.5)<2.4||Math.hypot(X-185,h-26)<2?(Math.hypot(X-178,h-27.5)<1.2||Math.hypot(X-185,h-26)<1?'w':'x'):h>28?'w':'U'); // swept-back triangle
  row('bumpers',172,196,22,'d');for(let h=9;h<=21;h++)row('bumpers',172,h>19?196:h>12?197:195,h,h===21?'a':h>17?'b':h>12?'c':'d');
  fill('bumpers',[[181,18],[199,18],[199,11],[185,11]],(X,h)=>h>=18?'o':h===14?'l':'O');fill('lights',[[175,17],[180,17],[181,13],[176,13]],(X,h,e)=>e?'o':'w');row('bumpers',171,198,8,'m');row('bumpers',171,197,9,'l');
  fill('bumpers',[[62,14],[138,15],[141,8],[60,8]],(X,h,e)=>h>=14?'a':h>12?'b':h>9?'c':'m');
  if(kit<2){fill('body',[[136,26],[141,27],[139,22],[135,21]],'m');set('lights',137,30,'Y');set('lights',138,30,'Y')}}},
skyliner:{ // tall square shoulders, flared arches, round tail lights and a factory wing
 len:203,ax:[48,165],tire:28,roof:86,hood:[144,178],flare:1,
 top:[[2,40],[3,43],[5,44.5],[10,45],[36,45.5],[42,47],[52,52],[60,56.5],[68,59.5],[80,60],[98,60],[106,58.5],[112,56],[133,42],[139,41],[165,40],[182,38],[193,35.5],[199,32.5],[201,28]],
 bot:X=>X<6?15:X<30?12:X<180?9:8,crease:X=>38-X*.02,low:X=>22-X*.01,
 wins:[[[89,43],[89,56],[106,56],[111,53],[128,43]],[[58,44],[67,54],[71,56],[85,56],[85,43],[60,43]]],seat:92,refl:[108,74],
 art({row,col,set,fill,gap,top,kit}){
  gap(87,11,56);for(let h=11;h<=43;h++)set('body',h>31?135:h>19?134:132,h,'d');row('body',88,131,11,'d');
  for(let X=140;X<=191;X++)set('body',X,top(X)-2,'c');for(let X=8;X<=38;X++)set('body',X,top(X)-3,'c');gap(188,26,34);
  for(let X=38;X<=58;X++){set('glass',X,top(X)-1,'h');set('trim',X,top(X),'m');set('trim',X,top(X)-2,'m')}
  row('trim',93,100,36,'a');row('trim',93,100,35,'o');row('trim',93,100,34,'d');
  fill('lights',[[2,41],[17,41],[17,31],[2,31]],(X,h,e)=>{const r=Math.min(Math.hypot(X-5.5,h-36),Math.hypot(X-13,h-36));return r<1?'q':r<2.2?'r':r<3.6?'R':r<4.4?'o':'m'});
  row('bumpers',1,29,28,'d');for(let h=13;h<=27;h++)row('bumpers',h<17?2:0,30,h,h===27?'a':h>21?'b':h>16?'c':'d');row('bumpers',1,10,21,'d');fill('bumpers',[[3,14],[30,14],[31,10],[8,10]],(X,h)=>X%5===0?'k':'m');col('bumpers',30,17,27,'d');
  fill('lights',[[184,34.5],[197,33],[201,29],[201,26.5],[187,27.5]],(X,h,e)=>e?'m':X<188?'Y':Math.hypot(X-192,h-30.5)<1.6||Math.hypot(X-198,h-29.5)<1.5?'w':h>32?'U':'x');
  row('bumpers',184,202,26,'d');for(let h=9;h<=25;h++)row('bumpers',184,h>10?202:201,h,h===25?'a':h>19?'b':h>13?'c':'d');
  fill('bumpers',[[189,22],[204,22],[204,11.5],[191,11.5]],(X,h)=>h>=22?'o':h%4===2?'l':'O');fill('lights',[[185,17],[188,17],[188,14],[185,14]],'Y');fill('bumpers',[[183,10],[206,9],[206,7],[183,7]],(X,h)=>h>8?'k':'m');
  fill('bumpers',[[66,14],[145,14],[147,8],[64,8]],(X,h)=>h>=13?'b':h>10?'c':'m');
  if(kit<2){fill('body',[[137,30],[143,31],[141,23],[137,22]],(X,h)=>h%3?'O':'k');set('lights',146,33,'Y');set('lights',147,33,'Y')}},
 wing({set,row}){for(const x of[6,18])for(let h=44;h<=53;h++){set('kwing',x+(h>49?-1:0),h,'b');set('kwing',x+1+(h>49?-1:0),h,'c');set('kwing',x+2+(h>49?-1:0),h,'d')}for(let X=-3;X<=22;X++){const u=54+(X<2?1:0);set('kwing',X,u+1,'a');set('kwing',X,u,'b');set('kwing',X,u-1,'d')}}},
van:{ // tiny tall box on small wheels, round friendly lights
 len:150,ax:[27,121],tire:23,H:126,hatch:1,tall:1,roof:58,hood:[134,146],
 top:[[2,72],[4,78],[8,81],[14,82],[98,82],[106,81],[112,78],[117,73],[135,46],[140,43.5],[145,41],[147,36]],
 kitTop:[[2,72],[4,78],[8,81],[14,82],[90,82],[99,46],[120,45],[140,42],[148,34]],
 bot:X=>X<4?14:X<14?11:X<135?9:10,crease:X=>42,low:X=>24,
 wins:[[[86,46],[86,75],[106,75],[112,70],[128,46]],[[48,48],[48,75],[82,75],[82,48]],[[11,48],[11,75],[44,75],[44,48]]],seat:90,refl:[108,62,24],
 art({row,col,set,fill,gap}){
  gap(84,10,78);gap(46,10,78);for(let h=10;h<=45;h++)set('body',h>22?131:129,h,'d');row('body',47,128,10,'d');gap(9,30,78);
  row('trim',6,82,45,'d');row('trim',6,82,44,'c');row('body',10,108,79,'c');                            // sliding door rail, roof gutter
  row('trim',76,81,40,'a');row('trim',76,81,39,'o');row('trim',88,94,40,'a');row('trim',88,94,39,'o');
  for(let q=0;q<4;q++)row('trim',16,36,38-q*2,q%2?'d':'c');
  fill('lights',[[2,40],[7,40],[7,26],[2,26]],(X,h,e)=>e?'m':h>35?'R':h>31?'Y':'r');
  fill('bumpers',[[0,21],[13,21],[13,14],[1,14]],(X,h)=>h>=20?'U':h>16?'u':'x');fill('bumpers',[[136,20],[151,20],[150,12],[136,12]],(X,h)=>h>=19?'U':h>15?'u':'x');
  fill('lights',[[139,34],[149,34],[149,24],[139,24]],(X,h)=>{const r=Math.hypot(X-144,h-29);return r<1.6?'w':r<3.6?'W':r<4.8?'u':r<5.6?'m':'d'});fill('lights',[[140,23.5],[148,23.5],[148,21],[140,21]],'Y');
  row('trim',40,106,9,'o');row('trim',40,106,10,'m')}},
hauler:{ // square old pickup: open bed, upright cab, long flat hood
 len:208,ax:[47,172],tire:30,roof:114,hood:[158,192],cab:[28,9],xm:[[60,64],[66,98],[104,128]],
 top:[[2,41],[4,42.4],[89,42.4],[91,43],[92,62],[94,66],[99,68.4],[122,68.4],[128,66],[133,61],[146,46],[150,45],[180,44.4],[199,43],[204,41],[206,36]],
 bot:X=>X<5?16:X<32?13:X<188?11:12,crease:X=>38,low:X=>22,
 wins:[[[98,46],[98,62],[123,62],[128,59],[139,46]]],seat:101,refl:[124],
 art({row,col,set,fill,gap,top,kit}){
  gap(91,13,42);gap(95,11,64);for(let h=11;h<=45;h++)set('body',h>24?145:143,h,'d');row('body',96,142,12,'d');for(let X=152;X<=198;X++)set('body',X,top(X)-3,'c');
  for(let X=4;X<=89;X++)set('body',X,40,'d');for(const x of[14,38,62,86])col('body',x,40,42,'d');                // bed rail and stake holes
  for(let X=8;X<=198;X++){set('trim',X,31,'U');set('trim',X,30,'u');for(let h=26;h<30;h++)set('trim',X,h,'b');set('trim',X,25,'x')} // chrome side trim
  row('trim',101,108,37,'U');row('trim',101,108,36,'x');
  fill('lights',[[2,38],[7,38],[7,26],[2,26]],(X,h,e)=>e?'u':h>34?'q':h>29?'R':'w');
  fill('bumpers',[[-2,21],[18,21],[18,15],[-1,15]],(X,h)=>h>=20?'U':h>17?'u':'x');fill('bumpers',[[190,21],[210,21],[209,14],[192,14]],(X,h)=>h>=20?'U':h>17?'u':'x');
  fill('lights',[[197,39.5],[207,39.5],[207,24],[197,24]],(X,h,e)=>{const r=Math.hypot(X-202.5,h-34);return r<1.6?'w':r<3.2?'W':r<4.4?'u':h<29&&h>25&&!e?'Y':'m'});
  row('trim',64,156,11,'o');row('trim',64,156,12,'m')}},
kaiser:{ // upright boxy coupe with square flares and a black belt line
 len:191,ax:[44,157],tire:27,roof:82,hood:[136,168],flare:1,
 top:[[2,38],[3,41.5],[5,43],[38,44],[42,46],[56,56],[62,59],[70,60],[94,60],[101,58.6],[107,56],[126,42.4],[132,41.6],[160,40.4],[182,38.6],[187,37],[189,31]],
 bot:X=>X<5?15:X<28?12:X<172?9:8,crease:X=>36-X*.008,low:X=>20,
 wins:[[[84,43],[84,56],[100,56],[105,53],[120,43]],[[54,46],[63,56],[80,56],[80,43],[57,43]]],seat:87,refl:[102,70],
 art({row,col,set,fill,gap,top}){
  gap(82,11,57);for(let h=11;h<=43;h++)set('body',h>29?127:125,h,'d');row('body',83,124,11,'d');for(let X=132;X<=182;X++)set('body',X,top(X)-2,'c');for(let X=8;X<=38;X++)set('body',X,top(X)-3,'c');
  for(let X=40;X<=55;X++){set('glass',X,top(X)-1,'h');set('trim',X,top(X),'m');set('trim',X,top(X)-2,'m')}
  for(let X=4;X<=182;X++){set('trim',X,25,'k');set('trim',X,24,'l');set('trim',X,23,'m')}
  row('trim',87,94,34,'k');row('trim',87,94,33,'o');
  fill('lights',[[2,39],[11,39],[11,28],[2,28]],(X,h,e)=>e?'m':h>35?'Y':h===35?'q':h>31?'R':'r');
  row('bumpers',1,26,27,'d');for(let h=12;h<=22;h++)row('bumpers',h<15?2:-1,27,h,h===22?'a':h>18?'b':h>15?'c':'d');row('bumpers',-1,26,24,'k');row('bumpers',-1,26,23,'m');
  fill('lights',[[180,37],[190,36],[190,27.5],[180,27.5]],(X,h,e)=>{const r=Math.hypot(X-185.5,h-32);return r<1.5?'w':r<2.8?'W':r<3.8?'u':'m'});col('lights',179,28,35,'Y');
  for(let h=9;h<=22;h++)row('bumpers',173,h>12?191:190,h,h===22?'a':h>18?'b':h>13?'c':'d');row('bumpers',173,192,25,'k');row('bumpers',173,192,24,'l');row('bumpers',173,192,23,'m');
  fill('bumpers',[[180,20],[193,20],[193,13],[182,13]],(X,h)=>h>=20?'o':h===16?'l':'O');fill('lights',[[175,19],[178,19],[178,16],[175,16]],'Y');row('bumpers',171,194,8,'m');row('bumpers',171,193,9,'l');
  row('trim',62,140,9,'o');row('trim',62,140,10,'l')},
 wing({set}){for(const x of[5,15])for(let h=43;h<=49;h++){set('kwing',x,h,'l');set('kwing',x+1,h,'m')}for(let X=-2;X<=19;X++){const u=51;set('kwing',X,u+1,'a');set('kwing',X,u,'b');set('kwing',X,u-1,'d')}}},
brawler:{ // long hood, short deck, wide hips and lots of chrome
 len:214,ax:[50,175],tire:29,roof:98,hood:[156,194],
 top:[[2,38],[3,42],[6,43.6],[24,44],[44,45.6],[56,47],[70,52],[82,56],[92,57.6],[108,57.6],[116,56],[122,53],[139,43],[146,42],[176,42],[204,40.4],[211,38.6],[212,33]],
 bot:X=>X<6?17:X<32?13:X<192?9:12,crease:X=>X<62?38-(X-40)**2*.002:37-(X-62)*.008,low:X=>21,
 wins:[[[94,43],[94,54],[112,54],[118,51],[132,43]],[[67,45],[78,53],[90,54],[90,43],[70,43]]],seat:96,refl:[114,80],
 art({row,col,set,fill,gap,top,kit}){
  gap(92,11,54);for(let h=11;h<=43;h++)set('body',h>29?139:137,h,'d');row('body',93,136,11,'d');for(let X=148;X<=205;X++)set('body',X,top(X)-2,'c');for(let X=8;X<=48;X++)set('body',X,top(X)-3,'c');
  for(let X=54;X<=76;X++){set('glass',X,top(X)-1,'h');set('trim',X,top(X),'m');set('trim',X,top(X)-2,'m')}
  row('trim',97,104,36,'U');row('trim',97,104,35,'x');
  if(kit<2){for(const x of[72,78])for(let h=29;h<=35;h++){set('body',x-(h<32?1:0),h,'o');set('body',x+1-(h<32?1:0),h,'k')}}    // gills ahead of the rear wheel
  fill('lights',[[2,41],[9,41],[8,29],[2,29]],(X,h,e)=>e?'m':h%4===1?'m':h>36?'q':'R');
  fill('bumpers',[[-2,28],[26,28],[25,22],[0,22]],(X,h)=>h>=27?'U':h>24?'u':'x');fill('bumpers',[[196,24],[216,24],[215,18],[198,18]],(X,h)=>h>=23?'U':h>20?'u':'x');
  fill('lights',[[202,38.5],[213,37.5],[213,26],[204,26]],(X,h,e)=>{const r=Math.hypot(X-208.5,h-32.5);return r<1.6?'w':r<3?'W':r<4?'u':e?'U':'o'});fill('lights',[[190,31],[196,31],[196,29],[190,29]],'Y');
  row('trim',67,158,9,'x');row('trim',67,158,10,'u');row('trim',67,158,11,'U')},
 scoop({set,top}){for(let X=162;X<=182;X++){const t=top(X),u=Math.min(4,Math.round((X-161)*.5));for(let h=1;h<=u;h++)set('khood',X,t+h,h===u?'a':X>180?'o':h===1?'c':'b')}}},
boxer:{ // four-door rally sedan: hood scoop, tall wing, big fog light
 len:195,ax:[43,155],tire:27,roof:78,hood:[136,166],flare:1,
 top:[[2,39],[3,42],[6,44],[32,45],[38,47],[52,56],[60,60.4],[70,62],[92,62],[100,60.4],[107,57],[128,42.6],[134,41.6],[156,40],[176,37],[186,34],[191,30],[193,25]],
 bot:X=>X<5?15:X<27?12:X<170?9:8,crease:X=>38-X*.02,low:X=>21,
 wins:[[[87,44],[87,58],[98,58],[104,55],[121,44]],[[61,44],[61,58],[83,58],[83,44]],[[47,45],[56,56],[58,57],[58,44],[49,44]]],seat:90,refl:[104,74,60],
 art({row,col,set,fill,gap,top,kit}){
  gap(85,11,59);for(let h=11;h<=44;h++){set('body',h>30?128:126,h,'d');if(h>28||h<14)set('body',h>28?60:62,h,'d')}row('body',63,125,11,'d');for(let X=134;X<=182;X++)set('body',X,top(X)-2,'c');for(let X=8;X<=34;X++)set('body',X,top(X)-3,'c');
  for(let X=36;X<=52;X++){set('glass',X,top(X)-1,'h');set('trim',X,top(X),'m');set('trim',X,top(X)-2,'m')}
  for(const x of[64,90]){row('trim',x,x+7,36,'a');row('trim',x,x+7,35,'o');row('trim',x,x+7,34,'d')}
  fill('lights',[[2,41],[13,41],[13,32],[2,31]],(X,h,e)=>e?'m':X>10?'Y':h>37?'q':h>34?'R':'r');
  row('bumpers',1,25,28,'d');for(let h=13;h<=27;h++)row('bumpers',h<17?2:0,26,h,h===27?'a':h>21?'b':h>16?'c':'d');row('bumpers',1,25,21,'d');fill('bumpers',[[3,14],[26,14],[27,10],[8,10]],'m');col('bumpers',26,17,27,'d');
  fill('lights',[[169,36.5],[184,33],[191,29],[191,26],[176,27]],(X,h,e)=>e?'m':X<174?'Y':Math.hypot(X-181,h-30.5)<1.7||Math.hypot(X-187,h-29)<1.5?'w':h>31?'U':'x');
  row('bumpers',173,193,25,'d');for(let h=9;h<=24;h++)row('bumpers',172,h>20?194:h>10?195:193,h,h===24?'a':h>18?'b':h>12?'c':'d');
  fill('bumpers',[[188,21],[197,21],[197,11.5],[188,11.5]],(X,h)=>h%4===2?'l':'O');fill('lights',[[174,22],[187,22],[187,10],[174,10]],(X,h)=>{const r=Math.hypot(X-180.5,h-16);return r<1.8?'w':r<3.8?'W':r<4.6?'u':r<5.4?'m':h>18?'b':h>12?'c':'d'});
  row('bumpers',171,197,8,'m');fill('bumpers',[[59,13],[139,13],[141,8],[57,8]],(X,h)=>h>=12?'b':h>9?'c':'m');if(kit<2){set('lights',133,30,'Y');set('lights',134,30,'Y')}},
 wing({set}){for(const x of[4,17])for(let h=43;h<=56;h++)for(let q=0;q<4;q++)set('kwing',x+q-(h>50?1:0),h,q===0?'a':q===3?'d':'b');for(let X=-5;X<=23;X++){set('kwing',X,59,'a');set('kwing',X,58,'b');set('kwing',X,57,X<0?'c':'d')}for(let h=52;h<=59;h++)for(let X=-6;X<=-4;X++)set('kwing',X,h,h===59?'a':'c')},
 scoop({set,top}){for(let X=138;X<=157;X++){const t=top(X),u=Math.min(5,Math.round((X-137)*.6));for(let h=1;h<=u;h++)set('khood',X,t+h,h===u?'a':X>155?'O':h===1?'c':'b')}}},
rotor:{ // low flowing coupe with pop-up lights
 len:188,ax:[42,149],tire:27,roof:80,hood:[134,162],
 top:[[2,34],[3,38],[6,40.6],[14,42.4],[24,44],[38,48],[54,52.4],[68,54.4],[88,54.8],[99,53],[109,49],[129,38],[137,37.4],[150,38],[160,36.6],[170,32.6],[179,27.4],[184,23],[186,19]],
 bot:X=>X<6?15:X<27?11:X<164?9:8,crease:X=>X<60?34:34-(X-60)*.03,low:X=>17+Math.abs(X-95)*.03,
 wins:[[[78,39],[78,51],[97,51],[104,48],[123,39]],[[46,42],[58,49],[66,51],[74,51],[74,39],[50,39]]],seat:81,refl:[100,62],
 art({row,col,set,fill,gap,top,kit}){
  gap(76,11,52);for(let h=11;h<=38;h++)set('body',h>27?128:h>18?127:125,h,'d');row('body',77,124,11,'d');for(let X=134;X<=172;X++)set('body',X,top(X)-2,'c');
  for(let X=18;X<=56;X++){set('trim',X,top(X),'m');set('glass',X,top(X)-1,X>30&&X<40?'i':'h');set('trim',X,top(X)-2,'m')}
  for(let X=156;X<=171;X++)set('body',X,top(X)-1,'c');set('body',156,top(156),'d');set('body',171,top(171),'d');
  row('trim',81,86,34,'o');row('trim',81,86,33,'d');
  fill('lights',[[2,37.5],[13,37.5],[17,34],[13,30],[2,30]],(X,h,e)=>{const r=Math.min(Math.hypot(X-5.5,h-34),Math.hypot(X-11.5,h-34));return e?'m':r<1?'q':r<2.7?'R':'o'});
  row('bumpers',1,24,27,'d');for(let h=12;h<=26;h++)row('bumpers',h<16?2:0,25,h,h===26?'a':h>20?'b':h>15?'c':'d');fill('bumpers',[[3,13],[25,13],[26,9],[8,9]],'m');
  if(kit<2)fill('body',[[128,27],[135,28],[133,18],[128,19]],(X,h)=>h%4===0?'k':'O');
  row('bumpers',165,185,20,'d');for(let h=9;h<=19;h++)row('bumpers',164,h>17?186:h>10?187:185,h,h===19?'a':h>16?'b':h>11?'c':'d');
  fill('bumpers',[[174,17],[189,17],[189,11],[177,11]],(X,h)=>h>=17?'o':'O');row('lights',172,178,22,'Y');row('lights',172,177,23,'y');fill('lights',[[167,16],[171,16],[171,13],[167,13]],'w');row('bumpers',163,188,8,'m');
  fill('bumpers',[[58,13],[132,14],[135,8],[56,8]],(X,h)=>h>=13?'a':h>11?'b':h>9?'c':'m')},
 popup({set,top}){for(let X=154;X<=170;X++){const t=Math.min(46,Math.round(top(154)+(X-154)*.5)),b=top(X)-1;for(let h=b;h<=t;h++)set('popup',X,h,h===t?'a':X>=169?'m':h===t-1?'b':h<=b+1?'c':'b');if(t+1>top(X))set('popup',X,t+1,'e')}for(let h=35;h<=44;h++)set('popup',170,h,h===35||h===44?'m':'W');for(let h=36;h<=43;h++)set('popup',171,h,'w')}},
supremo:{ // smooth, heavy-shouldered coupe under a tall hoop wing
 len:198,ax:[46,158],tire:28,roof:84,hood:[142,172],
 top:[[2,36],[3,40],[6,42.6],[14,44.4],[28,46.6],[44,50],[58,54],[70,56],[94,56.4],[104,54.6],[113,50.6],[134,39.4],[142,38.6],[160,38.6],[172,36.6],[183,32],[191,26.6],[195,22],[196,18]],
 bot:X=>X<6?15:X<30?11:X<172?9:8,crease:X=>X<62?36:36-(X-62)*.035,low:X=>18+Math.abs(X-100)*.03,
 wins:[[[83,40],[83,52],[102,52],[109,49],[128,40]],[[47,43],[60,50],[69,52],[79,52],[79,40],[52,40]]],seat:86,refl:[105,66],
 art({row,col,set,fill,gap,top,kit}){
  gap(81,11,53);for(let h=11;h<=40;h++)set('body',h>28?134:h>18?132:130,h,'d');row('body',82,129,11,'d');for(let X=140;X<=180;X++)set('body',X,top(X)-2,'c');
  for(let X=20;X<=60;X++){set('trim',X,top(X),'m');set('glass',X,top(X)-1,X>34&&X<44?'i':'h');set('trim',X,top(X)-2,'m')}
  row('trim',87,94,34,'a');row('trim',87,94,33,'o');row('trim',87,94,32,'d');
  fill('lights',[[2,40],[17,40],[21,36],[17,31],[2,31]],(X,h,e)=>{const r=Math.min(Math.hypot(X-5.5,h-35.5),Math.hypot(X-12.5,h-35.5));return e?'m':r<1?'q':r<3?'R':X>16?'Y':'o'});
  row('bumpers',1,28,28,'d');for(let h=12;h<=27;h++)row('bumpers',h<16?2:0,29,h,h===27?'a':h>20?'b':h>15?'c':'d');fill('bumpers',[[3,13],[29,13],[30,9],[8,9]],'m');
  fill('lights',[[166,36.5],[180,32.5],[191,26],[192,23],[176,25]],(X,h,e)=>{const r=Math.min(Math.hypot(X-175,h-30.5),Math.hypot(X-181,h-28),Math.hypot(X-187,h-25.5));return e?'m':X<171?'Y':r<1?'w':r<2.2?'W':'l'}); // swept triangle with three round lamps
  if(kit<2)for(let h=20;h<=31;h++)row('body',66+(h>>3),70+(h>>2)-3,h,h===31?'d':h%4===0?'k':'O');if(kit<2)fill('body',[[137,28],[143,29],[141,19],[137,19]],(X,h)=>h%3?'O':'k');
  row('bumpers',175,195,21,'d');for(let h=9;h<=20;h++)row('bumpers',174,h>18?196:h>10?197:195,h,h===20?'a':h>16?'b':h>11?'c':'d');
  fill('bumpers',[[182,18],[199,18],[199,11],[186,11]],(X,h)=>h>=18?'o':h===14?'l':'O');fill('lights',[[176,16],[181,16],[181,13],[176,13]],'w');row('bumpers',173,198,8,'m');
  fill('bumpers',[[63,14],[140,14],[143,8],[61,8]],(X,h)=>h>=13?'a':h>11?'b':h>9?'c':'m')},
 wing({set}){for(const x of[4,20])for(let h=42;h<=60;h++){const q=x+Math.round((60-h)*.25);for(let i=0;i<4;i++)set('kwing',q+i-(x<9?3:0),h,i===0?'a':i===3?'d':'b')}for(let X=-1;X<=23;X++){const u=60+(X>2&&X<18?1:0);set('kwing',X,u+1,'a');set('kwing',X,u,'b');set('kwing',X,u-1,'d')}}},
vento:{ // mid-engine wedge: cabin far forward, huge side intake, wide rear tires
 len:198,ax:[44,161],tires:[30,27],roof:98,hood:[150,178],
 top:[[2,37],[3,41],[6,42],[26,43],[44,44.6],[64,47],[82,49.6],[92,50.4],[104,50],[112,48],[142,33.6],[152,31.6],[166,30.4],[178,26],[188,21],[194,17.6],[196,15]],
 bot:X=>X<6?17:X<27?13:X<176?8.6:8,crease:X=>X<80?36:36-(X-80)*.1,low:X=>18-X*.02,
 wins:[[[86,34.6],[88,46],[104,46],[110,44],[133,34.6]]],seat:90,refl:[108],
 art({row,col,set,fill,gap,top,kit}){
  for(let h=11;h<=47;h++)set('body',h>34?85:85-Math.round((34-h)*.15),h,'d');for(let h=11;h<=33;h++)set('body',h>22?139:136,h,'d');row('body',83,135,11,'d');for(let X=146;X<=184;X++)set('body',X,top(X)-2,'c');
  for(let i=0;i<8;i++){const x=16+i*7;for(let q=0;q<5;q++){set('trim',x+q,top(x+q),'m');set('trim',x+q,top(x+q)-1,'k');set('trim',x+q,top(x+q)-2,'o')}}      // engine deck louvres
  fill('trim',[[66,43],[80,46],[83,36],[74,36]],(X,h,e)=>e?'m':'o');                                                             // small rear glass
  fill('body',[[62,34],[83,31],[78,14],[68,14]],(X,h,e)=>e?'d':(X+h)%6===0?'l':'O');                                             // side intake
  row('trim',88,93,30,'o');row('trim',88,93,29,'d');
  fill('trim',[[2,39],[17,39],[17,29],[2,29]],(X,h)=>'o');fill('lights',[[3,38],[15,38],[15,31],[3,31]],(X,h)=>h===37?'q':h>33?'R':h===33?'o':X>11?'Y':'r');
  row('bumpers',1,26,28,'d');for(let h=14;h<=27;h++)row('bumpers',h<18?2:0,24,h,h===27?'a':h>22?'b':h>18?'c':'d');fill('bumpers',[[2,17],[25,17],[27,9],[8,9]],(X,h)=>X%5===0?'k':'m');
  fill('lights',[[163,30],[177,26],[185,21.5],[172,23]],(X,h,e)=>e?'m':X<168?'Y':h>26?'w':X>179?'W':'U');
  row('bumpers',179,194,17,'d');for(let h=9;h<=16;h++)row('bumpers',177,h>14?196:h>9?197:195,h,h===16?'a':h>13?'b':h>10?'c':'d');fill('bumpers',[[182,15.5],[199,14.5],[199,10],[180,10]],(X,h)=>'O');row('bumpers',176,199,8,'m');
  fill('bumpers',[[62,13],[143,13],[146,8],[60,8]],(X,h)=>h>=12?'c':h>9?'d':'m')}}};
for(const id in CARD){const d=CARD[id];ART[id]={len:d.len,w:d.ax,roof:d.roof,hood:d.hood,tall:Math.max(...d.top.map(p=>p[1]))|0,win:(q=>(Math.min(...q)+Math.max(...q))/2|0)((d.wins[1]||d.wins[0]).map(p=>p[0]))}}
const rowCars={};
function buildCar(id,kit=0,bolt=0){const key=[id,kit,kit?bolt:0].join('/');if(rowCars[key])return rowCars[key];
 const D=CARD[id],GX=22,H=D.H||92,GY=H-4,W=D.len+46,L={},rs=(D.tires||[D.tire||26,D.tire||26]).map(t=>t/2),big=kit===9;
 const layer=n=>L[n]=Array.from({length:H},()=>Array(W).fill('.'));
 const S=(l,X,h,c)=>{const x=Math.round(X)+GX,y=GY-Math.round(h);if(x>=0&&x<W&&y>=0&&y<H)l[y][x]=c},get=(l,X,h)=>l[GY-h]?.[X+GX]??'.';
 for(const n of['body','glass','trim','bumpers','lights','exhaust'])layer(n);
 const lerp=(p,X)=>{if(X<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(X<=p[i][0]){const[a,b]=p[i-1],[c,d]=p[i];return b+(d-b)*(X-a)/(c-a)}return p.at(-1)[1]};
 const top=X=>Math.round(lerp(D.top,X)),AX=D.ax,RA=big?[17.6,13.4]:rs.map(r=>r+(kit===6?3:1.6)),HA=big?[16,12]:rs,inArch=(X,h)=>AX.some((a,i)=>Math.hypot(X-a,h-HA[i])<RA[i]);
 const x0=2,x1=D.len-2,body=L.body;
 // light falls from above: bright top edge and shoulder line, main color on the flanks, two darker steps toward the sill
 for(let X=x0;X<=x1;X++){const t=top(X),k=Math.round(D.crease(X)),lo=Math.round(D.low(X));for(let h=Math.round(D.bot(X));h<=t;h++){if(inArch(X,h))continue;
  let c=t===h?'a':h>k?'b':h===k?'a':h===k-1?'c':h>lo?'b':h>13?'c':'d';if(h===lo&&h>14)c='c';
  if(X<=x0+1&&h<t)c='d';else if(X<=x0+3&&h<t-2&&c==='b')c='c';if(X>=x1-1&&h<t)c='c';S(body,X,h,c)}}
 AX.forEach((a,i)=>{for(let X=a-24;X<=a+24;X++)for(let h=9;h<=40;h++){const r=Math.hypot(X-a,h-HA[i]),q=r-RA[i];if(q<0||get(body,X,h)==='.')continue;if(q<1.05)S(body,X,h,'d');else if(D.flare&&q<4.2)S(body,X,h,q>3.1?(h>20?'a':'c'):h>20?'b':'c');else if(D.flare&&q<5.2&&h>14)S(body,X,h,'c')}});
 const inside=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
 const fill=(l,p,c)=>{const on=(X,h)=>inside(p,X+.01,h+.01),x=p.map(q=>q[0]),y=p.map(q=>q[1]);for(let X=Math.floor(Math.min(...x));X<=Math.max(...x)+1;X++)for(let h=Math.floor(Math.min(...y));h<=Math.max(...y)+1;h++)if(on(X,h)&&!(l!=='glass'&&inArch(X,h)))S(L[l],X,h,typeof c==='string'?c:c(X,h,!on(X-1,h)||!on(X+1,h)||!on(X,h-1)||!on(X,h+1)))};
 // windows, with the seats and wheel inside and two clean reflections
 D.wins.forEach((p,i)=>{const y=p.map(q=>q[1]),b=Math.min(...y),t=Math.max(...y),s=D.seat;p=p.map(([a,q])=>[a,q===t?q+.6:q]);
  fill('glass',p,(X,h)=>{let c=h>=t-1?'g':h>=b+5?'j':'h';const u=h-b;
   if(i===0){if(X>=s+3&&X<=s+9&&u>=5&&u<=8)c=X===s+9||u===8?'t':'s';if(X>=s&&X<=s+11-(u>2?1:0)&&u<=4)c=X>=s+9?'t':'s';if(Math.abs(X-s-29+(u-2)*.5)<1&&u<=6)c='s';if(X>=s+31&&u<=1)c='s'}
   else{const e=Math.max(...p.map(q=>q[0]));if(X>=e-14&&X<=e-6&&u<=5)c=u===5||X===e-6?'t':'s'}
   const g=X-u-D.refl[i]+(i?6:10);if(g>=0&&g<=(i?2:4)||(!i&&g===7))c=c==='s'||c==='t'?'j':'i';return c});
  for(let X=0;X<D.len;X++)for(let h=b-1;h<=t+1;h++)if(get(L.glass,X,h)==='.'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,q])=>get(L.glass,X+a,h+q)!=='.'))S(L.trim,X,h,'m')});
 const c={top,fill,kit,set:(l,X,h,k)=>{if(!inArch(X,h))S(L[l],X,h,k)},row(l,a,b,h,k){for(let X=a;X<=b;X++)c.set(l,X,h,k)},col(l,X,a,b,k){for(let h=a;h<=b;h++)c.set(l,X,h,k)},gap(X,a,b){for(let h=a;h<=b;h++)if(get(body,X,h)!=='.'&&get(L.trim,X,h)==='.'&&get(L.glass,X,h)==='.')c.set('body',X,h,'d')}};
 D.art(c);
 // door mirror and cowl, at the foot of the windshield
 const f=D.wins[0],fx=Math.max(...f.map(q=>q[0])),fh=Math.min(...f.map(q=>q[1]));for(let h=0;h<=5;h++)c.row('trim',fx-7+(h===0||h===5?1:0),fx+1-(h===5?2:0),fh+h,h===5?'a':h>1?'b':h===1?'d':'o');c.col('trim',fx-8,fh+1,fh+4,'o');c.row('trim',fx+4,fx+10,top(fx+7),'m');
 c.row('exhaust',1,8,11,'u');c.row('exhaust',1,8,12,'U');c.row('exhaust',1,8,10,'x');c.col('exhaust',1,10,12,'o');
 // move the Tofu's kit points onto this body
 const TT=[[2,39],[6,43],[16,43],[30,47],[46,52],[60,56],[76,59],[98,59],[108,56],[131,41],[150,38.4],[174,34],[182,30],[184,27]],mp=[[-40,-40],[0,0],[30,AX[0]-15],...(D.xm||[[60,AX[0]+15]]),[136,AX[1]-15],[166,AX[1]+15],[184,D.len-1],[224,D.len+39]];
 const mx=X=>lerp(mp,X),mh=(X,h)=>{const a=lerp(TT,X),d=lerp(D.kitTop||D.top,clamp(mx(X),2,x1))-a;return h<=18?h:h+d*Math.min(1,(h-18)/(a-18))};
 KITS(kit,bolt,{L,layer,set:S,get,top,inArch,AX,HA,RA,up:layer('popup'),mx,mh,hatch:D.hatch,tall:D.tall,cab:D.cab});
 if(D.wing&&(!kit||kit===6&&!bolt))D.wing({set:(l,X,h,k)=>S(L[l],X,h,k)});
 if(D.scoop&&kit<7)D.scoop({top,set:(l,X,h,k)=>S(L[l],X,h,k)});if(D.popup&&kit!==7&&kit!==8)D.popup({top,set:(l,X,h,k)=>S(L[l],X,h,k)});
 outlineRow(L,layer,S,get,inArch,D.len+20,(X,h)=>h>24&&get(L.trim,X,h-1)!=='m');
 const u=layer('under');for(let X=AX[0]-24;X<=AX[1]+20;X++)for(let h=AX.some(a=>Math.abs(X-a)<15)?8:7;h<=32;h++)if((h<9&&X>AX[0]+13&&X<AX[1]-11)||inArch(X,h))S(u,X,h,h<9?'o':'O');
 return rowCars[key]={len:D.len,w:W,h:H,ground:GY,ox:GX,axles:AX,rad:big?[16,11.5]:rs.map(r=>r-.5),dy:KITDEF[kit].dy||0,key,layers:Object.fromEntries(Object.entries(L).map(([k,v])=>[k,v.map(r=>r.join(''))]))}}
const ROWCAR={tofu:buildTofu,...Object.fromEntries(Object.keys(CARD).map(id=>[id,(k,b)=>buildCar(id,k,b)]))};
