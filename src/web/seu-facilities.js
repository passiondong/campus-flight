'use strict';
// Low buildings, covered walks and links left between the named landmarks.
// These details retain the old site IDs. The public master plan identifies
// the buildings. Dimensions and glazing are approximate exterior studies.
const SEUFacilities=(()=>{
 const plan='https://jbjsc.seu.edu.cn/2025/0630/c44712a534647/page.htm';
 const shops='https://yingxin.seu.edu.cn/2022/0721/c27753a414520/page.htm';
 const data={
  300020029:['track',0,4.08,1,'梅园田径场 · 公共卫生间'],
  1056931936:['track',0,4.08,1,'橘园田径场 · 公共卫生间'],
  300030309:['service',-.057,4.64,1,'西北配套用房'],
  1056931930:['west',-.062,12.67,3,'机械楼 · 西连廊'],
  1056931931:['east',-.062,12.67,3,'机械楼 · 东门廊'],
  300020025:['market',-.068,5.48,1,'桃园食堂 · 商业网点']
 };
 function prepare(d,paths){
  if(d.k!=='seu')return;
  for(const b of d.b){
   if(!data[b.id]||b.facility)continue;
   const [kind,ang,h,l,title]=data[b.id];
   Object.assign(b,{facility:kind,siteAngle:ang,h,l,n:title,s:0,sourceUrl:kind==='market'?shops:plan,
    sourceLabel:kind==='market'?'校方网点图与食堂照片 · 商铺开间推定':'校区总平面与俯视轮廓 · 高度和立面推定'});
   delete b.doorHint;delete b.remote;
   if(kind==='service'||kind==='market'){
    // The old bounding rectangles also covered the surrounding pavement.
    const [w,t,dz]=kind==='service'?[30.67,13.48,.48]:[26.13,25.7,-1.09];
    const c=Math.cos(ang),s=Math.sin(ang);
    b.p=[[[-1,-1],[-1,1],[1,1],[1,-1]].map(([x,z])=>
     [b.x+c*x*w*.5-s*(z*t*.5+dz),b.z+s*x*w*.5+c*(z*t*.5+dz)])];
    b.a=Math.round(w*t)
   }
  }
  // The old 404 line ran through the south return of the north hall.
  // Join it to the fruit shop alley. The southern line skirts the steps.
  if(d.roads[404]?.[2]?.[0]?.[0]===459.1){
   d.roads[404][2]=[[449.711,-302.112],[460.34,-304.196],[479.176,-308.91],[485.124,-308.89],[494.687,-309.671]];
   d.roads[405][2]=[[447.9,-278.246],[454.218,-274.103],[462.5,-273.8],[491.1,-275.4]]
  }
  for(const i of [389,404,405])if(d.roads[i]?.[0]==='walk')paths.set(d.roads[i][2],'seuStone')
 }
 const cream=0xe2e0d4,warm=0xcdceca,edge=0xacaea8,slate=0x5c6363,frame=0x344749;
 function skin(s,p,lo,top,color,cap){
  s.belt(p,p,lo,top,color);if(cap)s.cap(p,top,cap);
  recordPrism(s,p,lo,top)
 }
 function course(s,p,y,w,col){
  for(let j=0;j<p.length;j++){
   const [x,z]=p[j],[u,v]=p[(j+1)%p.length],d=Math.hypot(u-x,v-z);
   s.box((x+u)/2,y,(v+z)/2,d+.061,w,.146,col,Math.atan2(v-z,u-x))
  }
 }
 function track(s){
  // Preserved concave east slab and rounded west wing. The track-side
  // faces differ slightly in orientation in the two mapped outlines.
  const mei=s.b.id===300020029;
  const p=s.b.p[0].map(([x,z])=>[x-s.x,z-s.z]),a=mei?17:10;
  const [x,z]=p[a],[u,v]=p[a+1],length=Math.hypot(x-u,z-v);
  const f=setAxis(s,(x+u)*.5,(z+v)*.5,Math.atan2(v-z,u-x));
  const room=p.map(([X,Z])=>[X*.917,Z*.858]);
  skin(s,room,-.942,.57,slate);
  skin(s,room,.57,2.786,cream);
  skin(s,room,2.786,3.571,frame);
  course(s,room,.52,.162,edge);
  course(s,room,2.783,.103,warm);
  for(let i=0;i<room.length;i++){
   const [a,b]=room[i],[c,d]=room[(i+1)%room.length];
   const n=Math.max(1,Math.round(Math.hypot(a-c,d-b)/1.377));
   for(let j=0;j<n;j++)s.box(lerp(a,c,j/n),3.153,lerp(b,d,j/n),.136,.77,.132,cream)
  }
  s.cap(p,3.526,0xbfbcab);
  skin(s,p,3.521,3.926,warm,0xb7b5a5);
  course(s,p,3.592,.128,slate);course(s,p,3.975,.211,cream);
  const Z=-.904;
  f.box(0,1.348,Z,5.197,3.056,.24,0x798181);
  for(let q of [-1,1]){
   f.box(q*3.822,1.319,Z,2.252,2.84,.286,0x3c494a);
   for(let j=0;j<6;j++)f.box(q*3.823,1.929+j*.137,Z+.168,1.977,.054,.115,slate);
   f.box(q*4.994,1.159,-.325,.354,3.927,1.488,warm);
   f.box(q*2.633,1.219,-.525,.227,3.872,1.136,edge)
  }
  f.box(0,2.876,-.241,length*.73,.265,1.863,cream);
  f.box(0,1.906,Z+.203,3.664,.866,.103,frame);
  f.sign('公共卫生间',0,1.948,Z+.277,2.883,.641,'#f0f0de');
  f.box(0,2.421,Z+.207,3.896,.106,.13,cream);
  for(let j=-8;j<=8;j++)f.box(j*.271,.931,Z+.164,.086,1.028,.081,slate)
 }
 function service(s){
  // Low neutral volume within the X4 slot, set back from the garden path.
  s.box(0,1.508,.48,30.632,5.147,13.46,0xc1c2b8);
  s.box(0,-.113,.48,30.807,1.368,13.587,slate);
  s.box(0,4.19,.48,31.571,.298,14.102,cream);
  s.box(0,4.381,.48,30.931,.136,13.666,0x727974);
  for(let q of [-1,1]){
   const g=setAxis(s,0,.48,q>0?0:PI);
   g.box(0,4.474,6.91,31.418,.314,.228,warm);
   g.box(15.54,4.461,0,.294,.326,13.819,warm);
   for(let j=-4;j<=4;j++){
    const x=3.199*j;
    g.box(x,2.713,6.773,2.691,1.2,.131,0x536464);
    g.box(x,2.722,6.86,.055,1.188,.071,edge);
    g.box(x,2.092,6.88,2.776,.121,.302,cream)
   }
  }
  s.box(0,1.34,7.374,3.18,3.349,.242,slate);
  s.box(0,3.336,8.114,4.188,.249,2.265,warm);
  for(const q of [-1,1])planter(s,q*8.298,-.248,8.431,11.072,1.41,.713,edge,0x587238,44)
 }
 function mechanical(s){
  const west=s.b.facility==='west',x=west?-6.553:1.385;
  const width=west?4.529:5.181;
  // Narrow north-south links leave an open passage below the first deck.
  const g=setAxis(s,x,0);
  g.box(0,8.338,0,width,7.978,22.137,0x45575b);
  for(let q of [-1,1]){
   for(let j of [-1,1]){
    const z=j*8.821;
    g.box(q*(width*.5-.38),1.773,z,.594,5.908,.867,0x9fa3a2);
    g.box(q*(width*.5-.38),.228,z,.738,1.248,1.03,0x737979)
   }
   const t=setAxis(g,0,0,q*PI/2);
   for(let i=0;i<2;i++){
    const y=6.452+3.881*i;
    for(let j=-6;j<=6;j++){
     t.box(j*1.646,y,width/2+.041,1.57,2.951,.14,(j*i)%3?0x618087:0x526d77);
     t.box(j*1.646-.81,y,width/2+.143,.092,3.162,.118,0x343e46)
    }
    t.box(0,y+.729,width/2+.119,21.762,.108,.138,frame);
    t.box(0,y-1.684,width/2+.123,21.773,1.023,.343,warm)
   }
  }
  g.box(0,4.307,0,width+.827,.676,22.59,0x919391);
  g.box(0,12.14,0,width+.563,.519,22.173,cream);
  g.box(0,12.427,0,width+.442,.253,22.147,0x777d7c);
  g.box(0,12.576,0,width-.142,.154,21.493,0x606762);
  const t=setAxis(s,west?1.451:-3.087,west?.649:0),w=west?11.626:5.49,d=west?10.942:8.105;
  t.box(0,5.763,0,w,13.262,d,warm);
  for(let q of [-1,1]){
   const f=setAxis(t,0,0,q>0?0:PI);
   const n=west?4:2;
   for(let j=0;j<n;j++)for(let i=0;i<3;i++){
    const u=(j-(n-1)/2)*w/n,y=2.109+3.952*i;
    f.box(u,y,d/2+.027,w/n-.471,2.297,.186,0x43555f);
    f.box(u,y-.319,d/2+.142,w/n-.595,1.526,.083,0x749098);
    f.box(u,y,d/2+.218,.083,2.309,.111,0x3a464c)
   }
   f.box(0,12.449,d/2, w+.371,.418,.451,cream)
  }
  t.box(0,12.302,0,w+.327,.327,d+.332,0xa29e91);
  if(west){
   for(let i=0;i<3;i++)roofUnit(t,-2.686+2.363*i,-.877,12.517);
   const e=setAxis(t,w*.5,0,-PI/2);
   e.box(0,1.793,.112,d+.141,4.385,.387,0x646f72);
   for(let j=-2;j<=2;j++)e.box(1.514*j,7.923,.062,1.369,7.337,.291,0x4d666c);
   for(let i of [4.032,8.256,11.84])e.box(0,i,.071,d+.41,.316,.49,cream);
   return
  }
  // Light, flat east portico over the pedestrian entrance on the service lane.
  const e=setAxis(g,width*.5,0,-PI/2),W=15.41,D=15.732;
  e.box(0,1.834,.227,9.733,5.319,.621,0x575f60);
  lobby(e,-1.582,.586,.31,6.49,4,0x38434a,0x4a6672,3.878);
  e.box(0,4.521,D*.5,W,.611,D,0xb8b8ae);
  e.box(0,4.919,D*.5,W+.479,.307,D+.37,0xe4e4dd);
  for(let q of [-1,1]){
   e.box(q*W*.5,5.186,D*.5,.296,.385,D+.512,cream);
   e.box(0,5.186,D*(q+1)*.5,W+.348,.386,.223,cream);
   for(let j of [1.173,8.102,14.61]){
    e.box(q*6.886,1.987,j,.609,4.781,.608,0xb0b0a7);
    e.box(q*6.886,4.123,j,.871,.413,.846,edge)
   }
   e.box(q*6.881,4.109,D*.5,.482,.445,D-.197,edge)
  }
  for(let j=-3;j<=3;j++)e.box(j*2.028,4.131,D*.5,.133,.222,D-.283,warm);
  e.box(3.24,2.083,.679,3.301,4.962,.41,slate);
  e.sign('机械工程学院',3.249,2.896,.924,3.094,.614,'#f0f0eb');
  e.sign('SCHOOL OF MECHANICAL ENGINEERING',3.249,2.323,.945,3.099,.236,'#f1f2e9');
  e.stairs(0,1.52,9.867,.424,4,.454,1.378)
 }
 function market(s){
  const g=setAxis(s,0,-1.09,-PI/2),W=25.7;
  // Looking west, the fruit shop is at the right against Taoyuan North.
  // Avoid the footpath across the south end of the plaza (street 405).
  g.box(0,1.973,-1.431,W,6.144,22.948,0xb9b7ad);
  g.box(0,4.641,.017,W+.24,.544,26.33,cream);
  g.box(0,4.989,0,W+.252,.314,26.331,0x878b88);
  g.box(0,5.018,0,W-.472,.378,25.43,0xa59f8e);
  for(let q of [-1,1]){
   g.box(q*W*.5,5.194,0,.253,.573,26.202,warm);
   g.box(0,5.182,q*12.997,W+.263,.588,.373,cream);
   g.box(q*W*.5,1.73,-1.426,.18,5.421,23.178,cream);
   for(let j=0;j<4;j++){
    const t=setAxis(g,q*W*.5,5.991-j*5.355,-q*PI/2);
    t.box(0,2.997,.137,3.883,1.517,.268,0x667674);
    for(let k=-1;k<=1;k++)t.box(k*.97,3.037,.29,.061,1.553,.098,edge)
   }
  }
  for(let j=0;j<9;j++){
   const x=W*(j/9-4/9);
   g.box(x,2.122,10.129,2.823,4.359,.247,frame);
   for(let q of [-1,1]){
    g.box(x+q*.686,1.786,10.253,1.29,3.021,.148,j%3?0x678080:0x405867);
    if(j%3===0)g.box(x+q*.17,1.383,10.399,.059,.761,.121,0xc2c3b9)
   }
   g.box(x,3.862,10.247,2.796,.999,.164,0x96a8a5);
   g.box(x,3.287,10.372,2.839,.107,.121,slate);
   g.box(x,1.173,10.387,2.788,.053,.052,j>5?0x78bf59:0xb94132)
  }
  for(let j=0;j<4;j++){
   const x=W*(j/3-.5);
   g.box(x,1.958,12.756,.528,5.029,.63,j===3?0xa03829:cream);
   g.box(x,.108,12.758,.631,.692,.73,slate)
  }
  for(let j=0;j<9;j++)g.box(W*(j/9-4/9),4.331,11.617,1.29,.071,.516,0xfff7d8);
  for(let j=0;j<3;j++)roofUnit(g,8.687-7.59*j,-2.069,5.262);
  g.box(-4.341,4.947,13.275,17.186,1.637,.369,0xb33f30);
  g.box(-4.336,5.843,13.271,17.188,.132,.41,0x439880);
  g.box(-4.312,4.034,13.27,17.203,.252,.388,0xe7e2d5);
  g.sign('苏 果 便 利',-4.319,4.945,13.501,8.183,1.328,'#fff6ef');
  g.box(8.563,4.936,13.267,8.572,1.574,.35,0x149344);
  g.sign('四季领鲜',8.564,4.984,13.497,7.321,1.312,'#fffae4');
  g.box(8.581,4.082,13.282,8.574,.118,.399,0xe5cb57);
  for(let q of [-1,1]){
   const x=8.563+q*2.522;
   g.box(x,.486,11.423,2.155,.991,1.126,0x826749);
   for(let j=-2;j<=2;j++){
    g.box(x+j*.47,.768,11.98,.074,.591,.072,0xb09a78);
    for(let i of [-1,0,1])g.post(x+.375*j,1.02+.057*Math.cos(j*i),11.422+i*.319,.167,.227,(j+i)%3?0x91b143:0xd88624)
   }
  }
 }
 function paving(k){
  for(const b of D.b){
   if(!b.facility)continue;
   const g=k.site(b.x,b.z,b.siteAngle);
   const pad=(x,z,w,d,color=0xcbc7b7,y=.047)=>{
    k.ink(g,x,z,w,d,'#c9c6b9',.08);k.pavement(g,x,z,w,d,color,y,1.273)
   };
   if(b.facility==='track'){
    if(b.id===300020029){
     pad(11.629,-1.252,5.391,15.279);pad(17.145,.296,6.491,3.018);
     pad(13.044,6.077,2.416,9.384)
    }else{
     pad(11.956,-3.464,5.263,18.384);pad(19.921,-.991,11.129,3.842);
     pad(-.887,-9.353,25.611,3.393)
    }
   }
   if(b.facility==='market')pad(11.781,-1.09,4.938,26.67,0xc5beb0,.092);
   if(b.facility==='west')pad(-6.544,0,6.214,20.668);
   if(b.facility==='east'){
    pad(10.484,.073,20.609,15.19,0xc6bfaf);pad(-14.94,6.268,32.435,3.869);
    pad(-15.77,-5.996,34.425,3.997)
   }
   if(b.facility==='service'){
    pad(0,7.642,31.114,3.497);pad(.954,12.846,3.462,9.893)
   }
  }
 }
 function build(s){
  switch(s.b.facility){
   case 'track':track(s);break;
   case 'west':case 'east':mechanical(s);break;
   case 'service':service(s);break;
   case 'market':market(s);break;
   default:return false
  }
  return true
 }
 return {prepare,paving,build}
})();
