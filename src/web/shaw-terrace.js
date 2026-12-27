'use strict';
// The Alumni Terrace is outside the west wing, between the two houses.
// Draw it in the orthogonal axis of the covered crossing. The redrawn
// circulation through the two wings is a game connection.
const ShawTerrace=(()=>{
 const {axis,ground,shellBox:box}=ArtsLink;
 const {F,M,L,N,H,R}=ShawHouse;
 const ink=0x20324c,white=0xe1e2d9,limestone=0xd8cebb,slate=0x7c7c79,
  iron=0x42494a,graphite=0x2c3438,steel=0xa7adac,gold=0xbc9960,ash=0xa8a79e,
  teal=0x6fa19f,copper=0xb48260,oak=0x915d3e,lamp=0xfff1d3;
 const O=ShawHouse.point(-262.3,519.7),B=ShawHouse.point(-239.7,519.7);
 const {q,p,t}=axis(...O,...B);
 function edge(r,y,ps,c){
  let a;
  for(let b of ps){
   if(a)SeaCommons.panel(r,...p(...a),...p(...b),y,3.217,c);
   a=b
  }
 }
 function interior(s,r){
  // Matching open corners at the ends of the two levels.
  for(let y of [F,M]){
   edge(r,y,[[24.444,-1.866],[29.559,-1.859],[33.119,3.185]],0xddd4bf);
   edge(r,y,[[21.886,1.838],[27.468,1.838],[30.01,4.633]],0xc7946a);
   r.part('tile',...q(25.968,y+.012,-.004),6.818,.026,3.631,0xcec6b5,-t);
   r.part('soffit',...q(25.907,y+2.994,0),6.974,.084,3.739,white,-t);
   r.part('tile',...q(30.262,y+.003,1.85),5.533,.029,3.717,0xcec6b5,-t-.943);
   r.part('soffit',...q(30.221,y+2.948,1.942),5.532,.074,3.867,white,-t-.943);
   for(let [x,z]of [[24.881,0],[27.014,.162],[29.571,.823],[31.114,2.805]]){
    r.round(...q(x,y+2.88,z),.139,.102,iron);
    r.lamp(...q(x,y+2.817,z),.182,.024,.172,lamp)
   }
   const [u,v]=p(26.612,.002);
   ShawConcourse.suspended(r,u,v,y,PI/2-t,y?'↑    NUSS    /    BRIDGE':'↑   ALUMNI TERRACE',y?'KENT RIDGE GUILD HOUSE':'FACULTY SQUARE   /    NUSS',2.674);
   for(let m of [-1,1]){
    const x=m<0?24.352:21.934;
    r.box(...q(x,y+1.536,m*1.735),.433,3.082,.376,graphite,-t);
    r.box(...q(x-.206,y+1.639,m*1.731),.043,2.851,.348,steel,-t);
    r.lamp(...q(x-.241,y+2.137,m*1.74),.032,.572,.085,lamp,-t)
   }
   const a=axis(...p(24.592,-1.958),...p(21.649,1.978));
   r.box(...a.q(a.w*.5,y+2.919),a.w+.36,.613,.669,white,-a.t);
   r.print.sign('SHAW FOUNDATION ALUMNI HOUSE',...a.q(a.w/2,y+2.914,.343),a.w-.287,.49,-a.t,'#1c2f46','#f1efdf',
    y?'LEVEL 2   /   BENEFACTORS’ FOYER':'LEVEL 1    /    CONCOURSE')
  }
  // Return to the narrow upper landing at the edge of the light well.
  SeaCommons.panel(r,-19.783,-10.468,-20.452,-8.112,M,3.167,limestone);
  SeaCommons.panel(r,-16.513,-10.485,-15.823,-9.874,M,3.167,limestone);
  r.part('soffit',-18.217,M+2.948,-9.325,4.874,.075,2.695,white);
  r.lamp(-17.509,M+2.892,-9.014,1.16,.03,.171,lamp);
  r.part('tile',-18.204,M+.008,-9.381,4.692,.026,2.319,0xc4bba9);
  r.part('tile',-16.584,M+.007,-5.236,1.475,.026,6.117,0xc4bba9);
  r.part('soffit',-16.584,M+2.976,-5.233,1.503,.093,5.978,white);
  for(let i=0;i<=2;i++)r.lamp(-16.586,M+2.876,-3.331-i*1.998,.331,.054,.149,lamp);
  r.print.sign('NUSS   ↖',-16.446,M+2.341,-2.507,1.193,.339,0,'#27354d','#f6eddf','LINK BRIDGE  L2');
  r.box(-16.446,M+2.341,-2.556,1.218,.352,.071,ink);
 }
 function footbridge(s,r){
  const pad=(d,x,z,y,w,h,c)=>box(s,...q(x,y,z),w,h,d,c,t);
  // The bridge cuts obliquely through the east curtain wall.
  const lo=-.254;
  const span=[[lo,-1.806],[24.78,-1.806],[22.043,1.806],[lo,1.806]].map(a=>p(...a));
  walkPlate(s,span,M-.416,M,0xb6ada2,0xc6bfb7,slate);
  walkPlate(s,span,L-.628,L-.454,steel,ash,0xbebeba,false);
  r.part('tile',...q(11.706,M+.004,-.027),23.181,.026,3.164,0xc7bba8,-t);
  r.part('soffit',...q(11.515,L-.78,0),22.847,.115,3.687,0xd5caba,-t);
  for(let m of [-1,1]){
   let w=m>0?21.921:24.462;
   const z=m*1.591;
   pad(.157,w/2,z,M-.168,w,.49,iron);
   pad(.241,w/2,z,M-.496,w,.497,graphite);
   pad(.243,w/2,z,M+.111,w,.255,white);
   pad(.189,w/2,z,L-.619,w,.523,iron);
   r.hit(...q(w/2,M,z),w,1.159,.142,false,t);
   r.part('glass',...q(w/2,M+.667,z),w,.964,.069,0x85a8a8,-t);
   r.beam(q(.008,M+1.1,z-m*.094),q(w,M+1.1,z-m*.094),.043,steel,'rod');
   let n=m>0?8:9;
   for(let j=0;j<=n;j++){
    const x=j*w/n;
    pad(.149,x,z,M+1.199,.123,3.119,iron);
    pad(.197,x,z,M+.202,.184,1.023,iron);
    if(j<n)for(let p of [0,.5]){
     pad(.071,x+(p+.25)*w/n,z,M+1.096,w/(2*n)-.027,.053,steel);
     pad(.083,x+(p+.5)*w/n,z,M+.602,.052,1.01,iron)
    }
    if(j!==n&&j!==0)r.beam(q(x,M+2.218,z),q(x+.771,M+2.749,z),.062,steel,'rod')
   }
   for(let x of [1.513,20.241]){
    const l=x<2?z:-z*1.64;
    // Keep the two openings to the gardens clear.
    pad(.389,x,l,1.429,.441,3.242,white);
    r.hit(...q(x,F,l),.452,3.247,.397,false,t);
    pad(.452,x,l,.156,.493,.313,ash);
    r.shade(...q(x,F,l),.643,.617,.841,.517)
   }
  }
  for(let j=0;j<9;j++){
   const x=1.285+j*2.598;
   pad(3.271,x,0,M-.543,.217,.33,iron);
   r.lamp(...q(x,L-.896,0),.629,.084,.178,lamp,-t);
   r.lamp(...q(x,M-.729,0),.526,.073,.161,lamp,-t)
  }
  for(let j=1;j<30;j++)pad(3.111,j*.76,0,M+.021,.019,.013,0x827a6d);
  for(let y of [F,M]){
   const [x,z]=p(4.926,.003);
   ShawConcourse.suspended(r,x,z,y,-PI/2-t,'↑    SHAW FOUNDATION',y?'BENEFACTORS’ FOYER    /    L2':'ALUMNI HOUSE    /    THE WATERWAY',2.286)
  }
 }
 function plaza(s,r){
  const trace=(poly,hi,col,lo=-.734)=>{
   const shape=poly.map(a=>p(...a));
   seaPlate(s,[shape],lo,hi,0xbeb6aa,col,ash)
  };
  trace([[-.103,4.235],[.057,-19.941],[7.423,-24.624],[17.952,-22.583],[25.945,-15.624],
   [28.52,-7.726],[22.192,2.437],[26.6,4.858],[25.873,5.773],[17.232,6.749],[8.293,7.384],[.421,6.992]],-.041,0x97957d);
  trace([[-.134,2.073],[-.128,-2.187],[25.009,-2.186],[21.911,2.089]],-.002,0xd2bda1);
  trace([[.083,-1.971],[.109,-16.124],[7.556,-22.353],[18.885,-21.076],[25.917,-16.832],[27.191,-7.115],[23.681,-1.954]],-.006,0xa29e94);
  trace([[3.013,-3.112],[13.912,-18.988],[16.716,-17.115],[6.447,-2.095]],.0,0xb3946c);
  const span=(x,z,u,v,y,h,d,c)=>{
   const b=axis(...p(x,z),...p(u,v));
   box(s,...b.q(b.w/2,y),b.w,h,d,c,b.t)
  };
  for(let j=0;j<28;j++){
   const x=.613+j*.87;
   if(x>21.751)break;
   span(x,-2.122,x,2.015,.008,.009,.018,0xab9680)
  }
  for(let z of [-1.938,1.927]){
   span(.19,z,22.237,z,.013,.039,.118,0x7f7464);
   span(.138,z-.133,22.477,z-.133,.009,.027,.043,0x9b826a)
  }
  // Low coloured reveals and tightly jointed paving across the court.
  for(let i=0;i<=20;i++){
   const z=-2.064-i*.817;
   const w=Math.min(24.813,23.251-.59*(z+1.915));
   span(1.024,z,w,z,.004,.008,.022,0x898779)
  }
  for(let i=0;i<24;i++){
   let x=1.07+.948*i;
   span(x,-2.086,x,-17.949,.004,.009,.013,0x8b857b)
  }
  for(let i=0;i<18;i++){
   let x=3.118+.549*i,z=-3.091-.808*i;
   span(x,z,x+3.126,z+2.101,.013,.009,.023,0x8e795f)
  }
  for(let [u,v,x,z]of [[.361,-14.622,6.741,-20.898],[6.741,-20.898,19.866,-19.617],[19.866,-19.617,25.977,-15.773]]){
   const b=axis(...p(u,v),...p(x,z)),{q:g,w,t:a}=b;
   r.part('limestone',...g(w/2,.371),w+.097,1.71,.411,white,-a);
   r.hit(...g(w/2,-.666),w+.063,1.861,.452,false,a);
   r.box(...g(w/2,1.243),w+.153,.093,.519,limestone,-a)
  }
  const grass=(x,z,u,v,h=.002)=>{
   trace([[x,z],[u,z],[u,v],[x,v]],h,0x73903a,-.189)
  };
  grass(1.443,2.136,18.882,6.439,.005);
  grass(18.74,-18.587,24.345,-12.422,.011);
  for(let h of [2.044,6.493])span(1.414,h,18.743,h,.005,.096,.102,0xaaa692);
  for(let [x,z]of [[4.773,-11.699],[10.283,-5.692],[16.187,-13.366],[21.686,-7.697]]){
   const at=(u,h,v)=>q(x+u,h,z+v);
   for(let i of [-1,1]){
    r.box(...at(i*1.143,.079,0),.157,.264,2.44,slate,-t);
    r.box(...at(0,.083,i*1.134),2.232,.264,.184,slate,-t)
   }
   r.box(...at(0,.034,0),2.143,.112,2.204,0x533d29,-t);
   r.hit(...at(0,0,0),2.133,.796,2.171,false,t);
   r.shade(...at(0,.011,0),2.59,2.681,.981,.537)
  }
  const sapling=[[4.773,-11.699,7.239,4.538,-1],[10.283,-5.692,4.383,2.073,1],[16.187,-13.366,6.827,3.743,1],[21.686,-7.697,4.13,2.563,-1],
   [20.617,-16.623,10.616,5.631,1],[2.517,4.533,5.974,3.776,-1]];
  RainTree.stand(s,sapling.map(([u,v,h,w,d])=>[...p(u,v),h,w,d,.012,r.rand()*tau]));
  const nursery=courtNursery(s);
  for(let [u,v]of sapling)for(let j=0;j<5;j++){
   let a=tau*j/5;
   const [x,z]=p(u+.587*Math.sin(a),v+.596*Math.cos(a));
   nursery.shrub(x,.277,z,.373,.239,.415,0x629147,j)
  }
  for(let j=0;j<18;j++){
   let [x,z]=p(1.995+j*.922,6.612);
   nursery.shrub(x,.129,z,.687,.259,.418,j%2?0x769639:0x69922e,j*.22)
  }
  nursery.bind(194);
  for(let [x,z,tt]of [[4.74,-9.373,.022],[10.196,-7.898,-.03],[18.692,-13.592,1.571],[21.369,-5.309,.03]]){
   const a=axis(...p(x-1.123*Math.cos(tt),z-1.123*Math.sin(tt)),...p(x+1.123*Math.cos(tt),z+1.123*Math.sin(tt)));
   for(let i=0;i<6;i++)r.wood(...a.q(a.w/2,.453,.092*i-.227),a.w,.105,.081,0x634d3e,-a.t);
   for(let k of [.114,a.w-.114])r.box(...a.q(k,.233,0),.235,.449,.569,0x645d52,-a.t);
   r.hit(...a.q(a.w/2,0),a.w,.576,.564,false,a.t);
   r.shade(...a.q(a.w/2,0),a.w+.048,.574,.588,.527);
   const facing=s.angle+a.t+(x<6||x>20?PI:0);
   for(let u of [.594,1.65])r.action(...a.q(u,0),1.443,'在学院广场坐坐',()=>Venues.sit(r.v(...a.q(u,1.304)),facing),.186,.191)
  }
  for(let [x,z]of [[3.928,2.656],[8.27,5.784],[14.933,5.434],[15.369,2.831],[18.241,2.931],[21.46,-2.711],[1.782,-6.389],
   [8.217,-18.762],[18.119,-18.512],[22.471,-12.743]]){
   r.round(...q(x,.201,z),.082,.514,graphite);
   r.lamp(...q(x,.447,z),.131,.123,.131,lamp);
   r.round(...q(x,.535,z),.095,.049,iron)
  }
 }
 function insideCourt(s,r){
  const {court}=ShawHouse;
  const g=new Batch();
  for(let j=0;j<4;j++){
   const a=court[j],b=court[(j+1)%4],d=axis(...a,...b);
   for(let [y,h]of [[M,L],[L,N],[N,H],[H,R]]){
    ShawFace.panelGlass(s,r,g,a,b,y+.736,h-.495,1.343,-.036);
    for(let [base,tall]of [[y,.741],[h-.497,.483]]){
     box(s,...d.q(d.w/2,base+tall/2),d.w+.053,tall,.276,white,d.t)
    }
    if(y!==M)box(s,...d.q(d.w/2,y+.785,.218),d.w,.113,.709,ash,d.t);
    r.hit(...d.q(d.w/2,y),d.w+.024,h-y,.227,false,d.t)
   }
   box(s,...d.q(d.w/2,R+.261),d.w+.08,.616,.274,white,d.t);
   box(s,...d.q(d.w/2,R+.577),d.w+.161,.064,.338,slate,d.t)
  }
  BizGlass.finish(g,'SFAH · courtyard');
  const nursery=courtNursery(s);
  for(let [x,z,w,d]of [[1.71,-12.873,4.172,5.054],[6.559,-6.554,3.179,5.416]]){
   s.box(x,M+.136,z,w,.348,d,0xcccbbf);
   box(s,x,M+.293,z,w-.324,.053,d-.381,0x716c37);
   for(let i=0;i<27;i++)nursery.shrub(x+(r.rand()-.5)*(w-.444),M+.571,z+(r.rand()-.5)*(d-.472),.611,.455,.559,i%2?0x699438:0x4d7b26,r.rand())
  }
  nursery.bind(153);
  RainTree.stand(s,[[1.956,-12.359,8.347,3.861,-1,M+.213,.835],[6.372,-6.716,6.953,3.213,1,M+.231,.12]])
 }
 function build(s,r){
  interior(s,r);footbridge(s,r);plaza(s,r);insideCourt(s,r)
 }
 return {build,q,p,t}
})();
