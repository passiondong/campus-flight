'use strict';
// HSS level 3 has computer desks and high-backed study pods.
// The MBA lounge and MSc lounge remain access-controlled doors.
const HonPods=(()=>{
 const {F,W,M,U,R,T:roof}=HonBuilding;
 const {glazing,lid,chair}=HonStudy;
 const {boards}=ArtsLink;
 const cream=0xebe8e1,paper=0xf3f2ed,oak=0xc6ac92,wood=0xa26443,
  blue=0x1f374e,iron=0x383d40,rail=0x7b7e7f,dust=0xb5b5ac,sky=0x496079,
  black=0x18191e,bone=0xe0e3de,silver=0x858583;
 function quiet(r,x,y,z,n,guest=null){
  const col=[0x405837,0x536441,0xb97a37][n],seat=[0x384139,0x41494b,0x536078][n];
  // Rounded ends and a cloth-lined, recessed interior.
  for(let k of [-1,1]){
   const v=z+k*1.581;
   r.part('fabric',x,y+.822,v,3.929,1.634,.139,col);
   r.round(x+1.947,y+.817,v,.069,1.614,col);
   r.hit(x,y,v,3.973,1.657,.143);
   r.box(x,y+.053,v,3.874,.102,.184,iron);
   r.part('fabric',x-.23,y+.328,z+k*1.174,2.848,.424,.597,seat);
   r.part('fabric',x-.223,y+.793,z+k*1.373,2.867,.661,.163,seat,0,k*.137);
   r.box(x-.218,y+.104,z+k*1.172,2.792,.174,.541,black);
   r.hit(x-.245,y,z+k*1.222,2.843,.911,.624);
   if(guest&&k<0)KentReading.readerAt(r,x-.268,y,z+k*1.113,PI,...guest);
   else r.action(x+1.438,y,z+k*.716,1.493,'进入学习隔间 '+(1+n),()=>Venues.sit(r.v(x+.599,y+1.241,z+k*1.119),r.site.angle+(k>0?0:PI)),.228,.31)
  }
  r.part('fabric',x-1.933,y+.823,z,.124,1.643,3.198,col);
  r.hit(x-1.916,y,z,.171,1.644,3.234);
  r.wood(x-.27,y+.732,z,2.304,.068,1.141,0xc0a387);
  r.hit(x-.277,y,z,2.278,.786,1.125);
  for(let d of [-1,1]){
   r.round(x-.274+d*.763,y+.387,z,.052,.669,iron);
   r.part('disc',x-.283+d*.763,y+.064,z,.27,.064,.27,0x515355)
  }
  const title='STUDY POD '+(n===2?'ORANGE 1':'GREEN '+(n+1));
  r.box(x+1.121,y+1.178,z+1.667,1.537,.72,.037,cream);
  r.print.sign(title,x+1.121,y+1.18,z+1.691,1.527,.664,0,'#eeeede','#253739','HSS    /   LEVEL 3');
  r.box(x+1.935,y+1.061,z-1.592,.144,.561,.239,rail);
  r.print.sign(String(n+1),x+2.018,y+1.061,z-1.591,.218,.538,PI/2,'#273b31','#fffbdf');
  if(guest)KentReading.openBook(r,x-.278,y+.771,z-.459,-1);
  else EducationCentre.laptop(r,x+.196,y+.779,z+.139,1)
 }
 function monitor(r,x,y,z,k){
  const base=y+.787;
  r.wood(x,y+.744,z,1.392,.068,.994,0xccb69f);
  r.hit(x,y,z,1.393,.798,.997);
  for(let d of [-1,1])r.box(x+d*.611,y+.337,z,.061,.704,.699,rail);
  r.box(x+.587,base+.243,z-.146,.192,.481,.439,black);
  r.box(x+.585,base+.334,z+.082,.147,.018,.012,silver);
  r.lamp(x+.573,base+.406,z+.082,.012,.015,.016,0x95dbef);
  r.box(x,base+.011,z-.181,.317,.021,.229,iron);
  r.box(x,base+.167,z-.239,.064,.322,.074,black);
  r.box(x,base+.384,z-.218,.662,.393,.067,black);
  r.graphic('hss-desktop',340,191,(g,w,h)=>{
   const grad=g.createLinearGradient(5,142,144,0);
   grad.addColorStop(0,'#08224f');grad.addColorStop(1,'#2f98bd');
   g.fillStyle=grad;g.fillRect(-1,-1,w+2,h+2);
   g.strokeStyle='#78d3ce';g.lineWidth=1;
   for(let i=0;i<12;i++){
    g.beginPath();g.moveTo(-2,161+i*2);g.bezierCurveTo(144,77-i*5,164,198-i*6,w+2,12+i*5);g.stroke()
   }
   g.textAlign='center';g.font='bold 28px Arial';g.fillStyle='#effffe';g.fillText('NUS',170,82);
   g.font='16px Arial';g.fillText('HSS    /    LEVEL 3',170,115)
  },x,base+.394,z-.179,.626,.344);
  r.box(x-.031,base+.027,z+.267,.471,.039,.16,black,.035);
  for(let d=0;d<4;d++)r.box(x-.04,base+.049,z+.206+.038*d,.399,.009,.024,iron,.035);
  r.part('soft',x+.346,base+.047,z+.244,.042,.033,.072,black);
  for(let f of [-1,1]){
   const pt=[x+f*.201,y+.155,z-.348];
   r.beam([x+f*.239,base-.016,z-.475],pt,.014,black,'rod');
   r.beam(pt,[x+f*.377,base-.017,z-.411],.017,black,'rod')
  }
  const u=z+.78;
  for(let d of [-1,1]){
   for(let f of [-1,1])r.box(x+d*.213,y+.238,u+.188*f,.031,.426,.031,iron);
   r.box(x+d*.196,y+.612,u+.223,.028,.366,.028,black)
  }
  const c=[0x745041,0x6791b0,0x73745f,0x33475e][k];
  r.part('fabric',x,y+.459,u,.483,.082,.412,c);
  r.part('fabric',x,y+.771,u+.234,.494,.334,.071,c,0,.134);
  r.hit(x,y,u,.497,.892,.447);
  r.action(x,y,u+.489,1.316,'在公用电脑前坐下',()=>Venues.sit(r.v(x,y+1.266,u),r.site.angle),.197,.413)
 }
 function lounge(r,y,h){
  const x=18.988,z=10.156,t=y===U?'MBA Lounge':'MSc Lounge',b=y+h;
  r.wall(14.094,17.103,.167,14.017,y,h+.153,paper);
  r.wall(28.341,13.753,.199,7.437,y,h+.146,paper);
  r.wall(x-2.911,z,4.049,.153,y,h+.158,paper);
  r.wall(x+5.095,z,8.443,.153,y,h+.158,paper);
  r.wall(x,z,1.861,.151,y+2.553,h-2.419,paper);
  r.part('glass',x,y+1.271,z,1.818,2.515,.04,0xc0cece);
  r.hit(x,y,z,1.777,2.547,.075);
  for(let k of [-1,1]){
   r.box(x+k*.837,y+1.268,z,.144,2.566,.129,silver);
   r.box(x,y+1.267+k*1.186,z,1.773,.156,.122,rail)
  }
  r.box(x+.716,y+1.086,z-.147,.034,.495,.037,iron);
  r.box(x+1.551,y+1.602,z-.121,.616,.431,.072,black);
  r.print.sign(t,x+1.553,y+1.602,z-.166,.546,.367,PI,'#83b9df','#103961','HSS');
  r.box(x+1.437,y+1.107,z-.117,.119,.267,.076,iron);
  r.lamp(x+1.436,y+1.191,z-.158,.073,.026,.021,0x6ffdae);
  r.action(x,y,z-.488,1.732,t+' · 入口',()=>notice(t+' 需门禁卡，公共学习区在走廊另一侧'),.284,.286);
  // Visible through the closed door: a low pink bag seat, a deep blue
  // corner bench and a lounge title. The rest is a window backdrop.
  r.wall(x,16.412,9.856,.16,y,h,paper);
  r.print.sign(t,x,y+1.857,16.302,3.067,.491,PI,'#f3f2ed','#242c30','NUS   /   HSS');
  r.part('ashFloor',21.124,y-.027,13.235,13.839,.086,6.328,0xc5a78c);
  for(let q of [-1,1]){
   const u=x+q*1.097;
   r.part('soft',u,y+.331,15.211,.759,.408,.951,q>0?0x466588:0x992a57);
   r.part('soft',u+.117,y+.648,15.583,.544,.558,.522,q>0?0x324769:0xa33864)
  }
  r.part('disc',x,y+.566,13.945,.614,.052,.54,cream);
  r.round(x,y+.306,13.953,.056,.568,iron);
  BizFoyer.plant(r,x+2.737,y,14.884,1.768,0x9a7657);
  lid(r,21.124,16.952,b,13.824,13.988,3,4);
  // Corridor pinboard beside the card reader.
  r.box(x+5.289,y+1.607,z-.152,3.796,1.651,.114,rail);
  r.part('fabric',x+5.289,y+1.607,z-.225,3.718,1.557,.045,0x33536d);
  for(let j=-2;j<=2;j++){
   const u=x+5.242+j*.658;
   r.box(u,y+1.649,z-.261,.551,.841,.019,j%2?0xe6baa0:paper,0,0,j*.029);
   for(let k=0;k<8;k++)r.box(u-.032,y+1.925-k*.084,z-.278,k?(.394-.037*(k%3)):.462,k?.014:.071,.009,k===0?0x984324:0x868385)
  }
 }
 function round(r,x,y,z,d,col,guest){
  r.part('disc',x,y+.756,z,.633,.056,.612,0xedece4);
  r.round(x,y+.393,z,.062,.726,iron);
  r.part('disc',x,y+.033,z,.291,.047,.303,iron);
  r.hit(x,y,z,1.176,.791,1.178);
  for(let k of [-1,1]){
   const v=z+.901*k;
   for(let j of [-1,1]){
    r.beam([x+.213*j,y+.009,v-.241],[x+.176*j,y+.461,v-.168],.034,iron);
    r.beam([x+.204*j,y+.009,v+.241],[x+.185*j,y+.461,v+.168],.034,iron)
   }
   r.part('fabric',x,y+.439,v,.503,.083,.437,k<0?dust:col);
   r.part('fabric',x,y+.731,v+.23*k,.506,.507,.081,k<0?dust:col,0,k*.17);
   r.hit(x,y,v,.463,.911,.584);
   if(guest&&k===d){
    KentReading.readerAt(r,x,y,v,k>0?0:PI,...guest);
    KentReading.openBook(r,x,y+.786,z+k*.374,k)
   }else r.action(x,y,v+.307*k,1.202,'坐在讨论桌旁',()=>Venues.sit(r.v(x,y+1.231,v),r.site.angle+(k<0?PI:0)),.126,.28)
  }
 }
 function work(r,y,h){
  const b=y+h;
  lid(r,-1.456,16.729,b,11.572,14.403,3,4);
  lid(r,8.936,20.814,b,9.289,6.209,2,2);
  r.part('ashFloor',-1.456,y-.028,16.731,11.627,.083,14.624,0xb89677);
  r.part('ashFloor',8.987,y-.028,20.852,9.289,.083,6.277,0xaf9180);
  if(y===U){
   r.wall(-2.912,14.104,6.574,.194,y,h,paper);
   for(let k=0;k<4;k++)monitor(r,-4.984+k*1.396,y,14.736,k);
   r.print.sign('DESKTOPS    /    HSS',-2.888,y+2.364,14.22,2.623,.451,0,'#f3f2ed','#37404a');
   r.print.sign('3     /     COMPUTERS',-2.886,y+2.227,13.992,3.105,.632,PI,'#21374e','#fff8e5','OPEN  STUDY    →');
   r.box(-2.951,y+1.526,14.089,6.717,.116,.282,dust);
   for(let i=0;i<2;i++)round(r,-4.871+3.724*i,y,11.652,-1,sky);
   for(let i=0;i<2;i++)for(let j=0;j<2;j++)round(r,-4.838+3.824*i,y,18.391+j*3.697,-1,i?0x526a4d:sky);
   for(let k=0;k<2;k++)round(r,5.723+k*4.039,y,20.826,-1,0x384762,k?['hspodnote','Ying Hui']:null)
  }else{
   for(let i=0;i<2;i++)for(let j=0;j<3;j++)round(r,-4.804+4.077*i,y,12.102+j*4.724,1,i?sky:0x7c8769);
   HonStudy.mpr(r,5.656,21.412,y,6,1)
  }
  for(let k of [-1,1])BizFoyer.plant(r,3.708,y,20.825+2.334*k,1.478,0x976849)
 }
 function level(s,r,y){
  const b=(y===U?R:roof)-.487,h=b-y;
  const high=y===R;
  lid(r,-.774,.702,b,10.294,16.886,3,4);
  r.part('ashFloor',-1.204,y-.023,.856,11.012,.067,13.891,0xbfa58d);
  if(!high){
   for(let k=0;k<3;k++)quiet(r,-3.78,y,-3.712+4.319*k,k,k===0?['hspod1','Megan']:null);
   boards(r,2.195,y+2.816,-4.892,0,3.257,['↑    BIZ2   /   COM','LIFTS      ←'],['STUDY PODS    →','SEMINAR    /   PCs    ↑'])
  }else{
   for(let i=0;i<2;i++)for(let j=0;j<3;j++)round(r,-4.794+i*3.337,y,-3.684+j*4.074,1,i?sky:0x5d6b4e);
   boards(r,2.195,y+2.816,-4.923,0,3.271,['LIFTS      ←','↓   BIZ2    /   LEVEL 3'],['SEMINARS    ↑','MSC  LOUNGE     ←'])
  }
  lid(r,14.945,8.546,b,20.487,3.103,5,1);
  for(let x of [4.228,13.811,25.412])for(let z of [-6.007,9.883])r.wall(x,z,.387,.417,y,h+.133,paper);
  boards(r,15.833,y+2.684,8.776,PI/2,2.531,['←    '+(high?'MSc':'MBA')+' LOUNGE','LIFTS   ↑'],['SEMINAR   ↑',(high?'MSc':'MBA')+' LOUNGE   →']);
  work(r,y,h);lounge(r,y,h);
  // Pair of east study rooms and a small reading alcove.
  lid(r,30.927,.03,b,8.879,18.779,2,4);
  r.part('ashFloor',30.822,y-.027,.096,8.623,.084,18.464,0xc4ab94);
  r.wall(30.902,.855,8.867,.156,y,h,paper);
  glazing(r,26.583,-5.335,28.612,-5.335,y,h);
  glazing(r,31.148,-5.335,35.471,-5.335,y,h);
  r.print.sign(high?'GROUP    STUDY':'MPR   /   3',29.898,y+2.683,-5.456,2.541,.571,PI,'#203854','#fefefe');
  r.box(29.894,y+2.684,-5.347,2.617,.671,.177,blue);
  glazing(r,26.4,.919,26.4,6.733,y,h);
  glazing(r,26.47,9.608,35.197,9.608,y,h);
  for(let z of [-2.13,5.077]){
   const x=31.144;
   r.wood(x,y+.714,z,4.512,.084,1.511,oak);r.hit(x,y,z,4.55,.796,1.548);
   for(let k of [-1,1]){
    r.box(x+2.042*k,y+.37,z,.081,.734,1.319,dust);
    for(let j=-1;j<=1;j++)chair(r,x+j*1.334,y,z+1.041*k,k)
   }
   EducationCentre.laptop(r,x-1.354,y+.762,z+.316,1)
  }
  r.wall(29.429,10.272,2.254,.181,y,h,paper);
  for(let x of [33.049,34.858])BizFoyer.plant(r,x,y,-8.395,1.639,0xa38c71)
 }
 function build(s,r){for(let y of [U,R])level(s,r,y)}
 return {build,level}
})();
