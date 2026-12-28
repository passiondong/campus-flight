'use strict';
// Zhongshan Academy. The April 2025 vertical view and four 2026 site
// photographs show the front hall, two west gables, east wing and high
// north hall. Keep the original island and site axes. Eave heights,
// glazing, inscribed plates and the finished garden are estimates.
function academy(s){
 const white=0xe1ded1,stone=0xb5afa3,gray=0x87847e,plinth=0x9c978c,base=0x777670;
 const roof=0x414856,tile=0x565d69,fascia=0x4e5660,oak=0x6c4833,amber=0xa66b48,bronze=0x85694e;
 const ink=0x253138,glass=0x7a9da4,iron=0x474d50,paving=0xd0cdc2;
 const axis=-5.926,g=.476,post=(t,x,y,z,r,h,c)=>t.f.post(...t.v(x,y,z),r,h,c);
 const trim=(t,x,y,z,w,h,d,c,a=0)=>t.f.box(...t.v(x,y,z),w,h,d,c,-a-t.angle);
 function beam(t,a,b,w,h,c,y){
  const [x,z]=a,[u,v]=b;
  trim(t,(x+u)/2,y,(z+v)/2,Math.hypot(x-u,z-v)+.031,h,w,c,Math.atan2(v-z,u-x))
 }
 // Slopes have both verge and fascia returns. Individual courses at
 // the gables remain readable when the camera is standing in the court.
 function pitched(t,w,d,y,r,slim=false){
  const W=w/2,D=d/2;
  t.box(0,y-.183,0,w-.092,.31,d-.09,oak);
  for(let q of [-1,1]){
   const p=(x,v,up=0)=>t.v(x,y+r*v+up,q*(1-v)*D);
   const panel=(x,u,v,b,c,k=0)=>t.tops.quad(p(x,v,k),p(u,v,k),p(u,b,k),p(x,b,k),c,1,1,t.i);
   panel(-W,W,0,1,roof);
   const n=Math.ceil(w/.327);
   for(let j=0;j<n;j++){
    const x=-W+j*w/n;
    panel(x,x+.169,0,.996,j%6?tile:0x5d666e,.027)
   }
   if(quality)for(let j=1;j<11;j++)panel(-W,W,j/11-.004,j/11,0x333f49,.04);
   trim(t,0,y-.024,q*D,w,.237,.156,fascia);
   trim(t,0,y-.159,q*(D-.126),w-.115,.082,.181,0x847869);
   for(let j=0;j<8;j++){
    const v=j*.125;
    recordPrism(t,rectangle(0,q*D*(1-v-.0625),w,D*.125+.002),y-.308,y+r*(v+.125))
   }
   const x=q*(W-(slim?.627:1.518));
   t.tops.tri(t.v(x,y,-D+.404),t.v(x,y,D-.404),t.v(x,y+r,0),slim?ink:stone,undefined,t.i);
   for(let i of [-1,1]){
    brace(t,[q*W,y,i*D],[q*W,y+r,0],.119,0x707579,6);
    brace(t,[q*(W-.128),y-.103,i*D],[q*(W-.128),y+r-.095,0],.133,roof);
    brace(t,[x+q*.065,y-.06,i*(D-.617)],[x+q*.065,y+r-.25,0],.13,ink,5)
   }
   trim(t,x+q*.078,y+.688,0,.22,1.591,d*.279,ink);
   for(let j=-3;j<=3;j++)trim(t,x+q*.194,y+.674,.294*j,.081,1.573,.071,bronze)
  }
  t.box(0,y+r+.058,0,w+.132,.209,.353,0x3e454a)
 }
 function northRoof(t){
  const y=13.047,h=5.457,n=29.176,d=26.271;
  const edge=i=>rectangle(0,0,lerp(n,10.531,i),lerp(d,8.78,i));
  t.box(0,y-.107,0,n,.317,d,0x5a5146);
  t.belt(edge(0),edge(1),y,y+h,roof);
  for(let i=0;i<9;i++){
   const f=i/9;
   recordPrism(t,edge(f),y-.222,y+h*(i+1)/9);
   t.belt(edge(f),edge(f+.011),y+f*h+.058,y+(f+.011)*h+.058,0x363f4b)
  }
  for(let i=0;i<4;i++){
   const a=edge(0),u=edge(1),j=(i+1)%4;
   const point=(ring,h,k,off=0)=>t.v(lerp(ring[i][0],ring[j][0],k),h+off,lerp(ring[i][1],ring[j][1],k));
   const num=i%2?52:58;
   for(let k=0;k<num;k++){
    const f=k/num,e=f+.0084;
    t.tops.quad(point(a,y,f,.049),point(a,y,e,.049),point(u,y+h,e,.044),point(u,y+h,f,.044),k%3?tile:0x606574,1,1,t.i)
   }
   brace(t,[a[i][0],y+.059,a[i][1]],[u[i][0],y+h+.062,u[i][1]],.144,0x646c76);
   beam(t,a[i],a[j],.217,.325,fascia,y-.054);
   beam(t,u[i],u[j],.282,.346,roof,y+h+.042)
  }
  t.box(0,y+h-.056,0,10.57,.167,8.735,0x53717d);
  for(let k=-3;k<=3;k++)trim(t,k*1.464,y+h+.048,0,.123,.122,8.681,0x778688);
  for(let k=-2;k<=2;k++)trim(t,0,y+h+.061,k*1.508,10.47,.142,.101,0x748181)
 }
 function skin(t,x,z,w,h,lo=1,c=stone){
  const a=lo+.122,b=h-.21,n=Math.max(2,Math.round(w/2.167));
  t.box(x,(lo+b)*.5,z,w,b-lo,.151,ink);
  WirelessValley.pane(t,x,z+.092,w-.23,a,b,n*.582,1,0xc1d5d7);
  for(let i=0;i<=n;i++){
   const u=x+w*(i/n-.5);
   trim(t,u,(a+b)*.5,z+.121,.134,b-a+.173,.233,i%3===0?bronze:iron);
   if(i<n&&quality)trim(t,u+w/(n*2),(a+b)*.5,z+.113,.057,b-a+.073,.104,0x4d4640)
  }
  for(let y of [a,b-.88,b])trim(t,x,y,z+.142,w+.21,.129,.246,y===b?c:iron)
 }
 function face(t,x,z,a=0){return setAxis(t,x,z,a)}
 function block(t,w,d,y){
  t.block(0,0,w,d,.394,y-.44,0,stone,gray);
  for(let q of [-1,1]){
   const v=face(t,q*w*.5,0,-q*PI/2);
   trim(v,0,.672,.037,d,.428,.181,base);
   for(let i=-3;i<=3;i++)trim(v,0,1.021+i*.84+3.417,.019,d,.023,.053,0x898782);
   for(let j of [-1,1]){
    trim(v,j*d*.45,y*.5,.022,.033,y-.142,.043,0x8c8a82);
    trim(v,j*(d*.5-.516),y*.5,.059,.251,y-.071,.143,plinth)
   }
   trim(t,0,.677,q*d*.5,w,.443,.236,base)
  }
 }
 function backHall(){
  const h=face(s,axis,-25.997);
  block(h,24.153,22.26,10.711);
  for(let q of [-1,1]){
   const wall=face(h,12.1*q,0,-q*PI/2);
   for(let i=-2;i<=2;i++){
    const x=i*3.639;
    skin(wall,x,.014,1.463,9.14,1.247,oak);
    trim(wall,x-.918,5.272,.062,.217,8.219,.239,base)
   }
   for(let i=0;i<12;i++)trim(h,0,.853+.784*i,q*11.167,23.801,.021,.063,0x837f77)
  }
  h.block(0,0,21.772,20.639,10.471,2.674,1,0x899ca6,ink,2);
  for(let q of [-1,1]){
   trim(h,0,10.533,q*11.187,24.551,.351,.727,white);
   trim(h,12.045*q,10.534,0,.719,.347,22.23,white);
   for(let i=-6;i<=6;i++){
    trim(h,i*1.714,11.939,q*10.614,.193,2.433,.473,oak);
    trim(h,q*11.001,11.824,i*1.58,.487,2.686,.173,oak)
   }
  }
  northRoof(h);
  skin(h,0,11.18,12.737,7.874,.48);
  for(let x of [-6.473,-2.163,2.163,6.473]){
   h.box(x,4.093,12.275,.78,7.376,2.876,white);
   trim(h,x,1.023,13.688,.804,1.033,.158,plinth)
  }
  h.box(0,7.898,12.421,13.781,.743,2.924,white);
  for(let i=-6;i<=6;i++)trim(h,i,3.092,11.38,.084,4.998,.222,i%2?iron:bronze);
  h.box(0,9.35,11.44,7.711,1.51,.353,0x403932);
  h.sign('东 大 论 坛',0,9.374,11.648,6.712,1.163,'#ecc27b');
  for(let i=0;i<5;i++)trim(h,0,.501,13.984+.393*i,14.9,.05,.032,gray)
 }
 function westWing(x,z,w,d,H,n){
  const h=face(s,x,z,PI/2);
  block(h,w,d,H);
  for(let q of [-1,1]){
   const f=face(h,0,q*d*.5,q>0?0:PI);
   for(let k=0;k<n;k++){
    const bottom=.483+(H-.48)*k/n,ceiling=.482+(H-.48)*(k+1)/n;
    skin(f,0,.076,w-2.637,ceiling-.254,bottom+.487);
    for(let j=0;j<=8;j++){
     const u=(w-2.11)*(j/8-.5);
     trim(f,u,(bottom+ceiling)*.5,.293,.223,ceiling-bottom,.445,oak);
     if(j<8)for(let m=1;m<=3;m++)trim(f,u+(w-2.11)/32*m,(bottom+ceiling)*.5,.285,.071,ceiling-bottom-.731,.099,bronze)
    }
    trim(f,0,ceiling-.391,.222,w+.009,.61,.81,plinth)
   }
  }
  for(let q of [-1,1]){
   const f=face(h,q*w/2,0,-q*PI/2);
   skin(f,0,.078,d*.318,H-.108,.518);
   for(let j=-2;j<=2;j++)trim(f,j*.719,H*.5,.216,.079,H-.489,.147,bronze)
  }
  pitched(h,w+2.974,d+3.215,H,3.751)
 }
 function eastWing(){
  const h=face(s,29.484,-6.329),w=31.298,d=16.769;
  block(h,w,d,9.551);
  pitched(h,w+3.271,d+4.443,9.594,4.035);
  for(let q of [-1,1]){
   const f=face(h,0,d*q/2,q===1?0:PI);
   for(let j=0;j<6;j++){
    let x=(j-2.5)*4.831;
    skin(f,x,.069,4.197,4.661,1.387);
    skin(f,x,.073,4.297,8.521,5.733);
    for(let y of [4.811,8.681])trim(f,x,y,.155,4.51,.288,.426,plinth)
   }
   f.box(0,4.944,1.016,w+.464,.389,2.851,plinth);
   for(let j=-3;j<=3;j++){
    const x=j*4.835;
    f.box(x,2.58,1.798,.549,4.486,.515,stone);
    f.box(x,7.191,1.793,.235,4.942,.237,oak);
    if(j<3){
     trim(f,x+2.42,5.996,2.394,4.866,.104,.103,iron);
     for(let k=0;k<14;k++)trim(f,x+.369*k,5.535,2.394,.052,.95,.041,iron)
    }
   }
   for(let i=0;i<=37;i++)trim(f,w*(i/37-.5),8.056,2.161,.071,2.781,.162,bronze);
   const side=face(h,w*q/2,0,-q*PI/2);
   skin(side,0,.027,7.033,9.642,5.062,oak);
   skin(side,0,.036,9.138,4.507,1.473)
  }
  h.box(-9.11,2.487,10.771,11.883,4.082,5.378,stone);
  h.box(-9.118,4.606,10.722,12.189,.376,5.781,plinth);
  skin(h,-9.118,13.52,10.689,4.436,1.18)
 }
 function entrance(){
  const h=face(s,axis,34.147);
  // Stepped stone base with a short dark roof; there is no long
  // two-storey south bar in the May-to-November images.
  for(let q of [-1,1]){
   h.block(q*6.851,0,4.066,8.777,.414,4.377,0,0x928e82,gray);
   h.box(q*5.147,2.571,0,.695,4.413,9.147,plinth);
   for(let f of [-1,1]){
    trim(h,q*6.717,2.653,f*4.42,.029,4.24,.068,0x585b59);
    trim(h,q*6.884,.733,f*4.412,4.064,.543,.082,base);
    for(let j=0;j<6;j++)trim(h,q*6.891,.978+j*.658,f*4.401,4.013,.024,.052,0x66655f);
    h.box(q*4.889,2.574,f*4.391,.424,4.321,.44,0x73736d)
   }
   for(let z of [-2.784,0,2.784])h.box(q*4.774,2.546,z,.154,4.134,.224,oak)
  }
  h.box(0,4.936,0,20.167,.384,11.855,gray);
  h.box(0,5.144,0,20.302,.139,11.93,stone);
  h.box(0,5.273,0,17.622,.386,9.71,ink);
  for(let i=-16;i<=16;i++)trim(h,.562*i,4.717,0,.229,.12,8.716,i%3?oak:bronze);
  pitched(h,18.714,10.406,5.466,2.072,true);
  h.box(0,4.671,4.739,6.431,1.171,.274,0x443b32);
  h.sign('钟 山 书 院',0,4.671,4.911,5.721,1.033,'#eac795');
  // Original walkway no. 603 terminates on the same longitudinal axis.
  h.stairs(0,11.199,18.541,g,5,.528,5.21);
  const q=face(s,axis,17.358);
  q.box(0,4.491,0,13.411,.409,5.266,0x675343);
  pitched(q,14.233,6.153,4.798,1.57,true);
  for(let v of [-1,1]){
   for(let x of [-5.972,-4.338,4.338,5.972]){
    q.box(x,2.462,v*2.121,.316,4.093,.33,oak);
    q.box(x,.857,v*2.121,.465,.859,.44,plinth)
   }
   for(let j=0;j<8;j++)trim(q,0,4.198,v*(.281+j*.284),12.381,.18,.137,bronze)
  }
 }
 function gallery(x,z,u,v,w=3.296){
  const L=Math.hypot(u-x,v-z),n=Math.ceil(L/4.237),h=face(s,.5*(x+u),.5*(z+v),Math.atan2(v-z,u-x));
  h.box(0,4.217,0,L,.407,w,0x64615b);
  h.box(0,4.423,0,L+.163,.143,w+.109,0x686e72);
  trim(h,0,4.026,0,L,.147,w-.36,bronze);
  for(let q of [-1,1]){
   for(let i=0;i<=n;i++){
    const x=(L-.322)*(i/n-.5),z=q*(w*.5-.396);
    h.box(x,2.267,z,.224,3.624,.235,oak);
    h.box(x,.713,z,.383,.55,.397,plinth);
    trim(h,x,3.747,z,.374,.513,.351,bronze);
    trim(h,x,3.989,z,.654,.175,.493,oak)
   }
   trim(h,0,4.157,q*w*.5,L+.142,.253,.097,base);
   trim(h,0,.519,q*(w*.5-.128),L,.077,.236,gray)
  }
  for(let i=0;i<=L/.61;i++)trim(h,i*.61-L/2,4.522,0,.124,.048,w-.211,0x778086)
 }
 function garden(){
  for(let side of [-1,1]){
   const x=axis+side*9.963,z=-3.579+side*2.913;
   const pit=easedCorners(rectangle(x,z,5.423,8.832),2.132,6);
   s.mass(pit,g,.284,0,base,0x788652);
   twinPine(s,x,z,side);
   for(let j=0;j<9;j++){
    const a=j*2.391,u=x+Math.cos(a)*1.976,v=z+Math.sin(a)*3.21,r=.391+.105*(j%3);
    const p=s.ring(u,v,r,7,.794),q=shrink(p,.624,u,v);
    s.belt(p,q,.72,.969+r*.79,0x7e7b6f);s.cap(q,.969+r*.79,0x9f9e94)
   }
  }
  // The vertical and oblique views agree on a round court in front of
  // the raised hall. Flush inlays keep the centre of the path accessible.
  const z=-3.337;
  s.cap(s.ring(axis,z,7.173,80),g+.063,0xb8b4a7);
  for(let [a,b,c]of [[6.979,7.274,gray],[6.11,6.954,0xd6d3c5],[5.784,6.101,0x525b5c],[4.934,5.739,0xd1c8b5],[4.811,4.939,0x8f7b59]]){
   s.band(axis,z,a,b,g+.084,g+.084,c,80)
  }
  for(let k=0;k<48;k++){
   const a=tau*k/48;
   beam(s,[axis+4.929*Math.cos(a),z+4.929*Math.sin(a)],[axis+7.125*Math.cos(a),z+7.125*Math.sin(a)],.039,.026,gray,g+.094)
  }
  for(let j=-3;j<=3;j++){
   const w=Math.sqrt(4.651**2-(j*1.172)**2);
   trim(s,axis,g+.079,z+1.172*j,w*2,.044,.025,0x817e71)
  }
 }
 walkPlate(s,rectangle(-.247,-.045,100.701,90.236),-1.612,g,0x77776e,paving,stone);
 for(let i=-26;i<=26;i++){
  trim(s,1.851*i,g+.022,0,.022,.021,89.697,0xa29f93);
  if(Math.abs(i)<25)trim(s,0,g+.023,1.815*i,100.331,.023,.028,0x98958a)
 }
 for(let x of [-1,1]){
  trim(s,axis+x*4.141,g+.033,.093,.216,.113,89.726,base);
  for(let j=0;j<9;j++){
   const v=22.018+j*2.633;
   trim(s,axis,g+.049,v,7.983,.038,2.573,j%3===1?0xcbc8bf:0xbdb9af)
  }
 }
 backHall();
 westWing(-34.477,-9.413,26.527,13.826,8.657,2);
 westWing(-32.691,19.207,17.381,12.683,5.254,1);
 eastWing();
 entrance();
 for(let p of [[-25.125,-15.62,-17.574,-15.62],[-24.097,-16.079,-24.097,24.52],
  [-24.194,17.257,-12.335,17.257],[5.567,-16.081,11.483,-16.081],
  [10.898,-16.554,10.898,17.413],[.697,17.31,10.928,17.31],
  [10.933,8.413,20.991,8.413],[20.316,9.436,20.316,5.413],
  [-12.025,19.632,-12.025,29.825,2.416],[.093,19.632,.093,29.825,2.416]])gallery(...p);
 garden();
 // Recesses and planted setbacks at the corners, outside the galleries.
 for(let [x,z,w,d]of [[-29.792,36.173,20.12,8.016],[23.638,34.754,33.369,8.191],[34.21,15.211,18.204,7.84],
                      [27.916,-29.187,27.441,12.946],[-33.387,-32.849,20.196,10.361],[-31.882,5.81,12.346,3.474]]){
  s.box(x,.565,z,w,.206,d,gray);
  s.box(x,.696,z,w-.819,.129,d-.854,0x758552);
  const n=Math.max(1,Math.floor(w/7));
  for(let i=0;i<n;i++){
   const X=x+((i+.5)/n-.5)*w;
   if(d>7.08)planted.push([...s.pt(X,z),58+(i*7+Math.round(w))%20,1,s.base+.697]);
   planter(s,X,.738,z-.206*d,Math.min(5.711,w/n-.567),.28*d,.112,0x75766a,0x68804c,12)
  }
 }
 for(let i=0;i<9;i++){
  const u=-46.781+11.792*i;
  for(let q of [-1,1])if(Math.abs(u-axis)>11)planted.push([...s.pt(u,q*51.671),62+(i*7)%36,1])
 }
 for(let x of [axis-6.993,axis+6.993])for(let z of [10.68,26.427,42.649]){
  s.post(x,1.176,z,.132,1.389,ink);
  s.box(x,1.833,z,.721,.145,.698,fascia);
  s.box(x,1.629,z,.538,.464,.531,0xf0dcba)
 }
}
