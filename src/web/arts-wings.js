'use strict';
// Dark external louvres, brick infill and pale cores of the first
// generation of Arts buildings. Level numbers change at the bridges.
const ArtsWings=(()=>{
 const {axis,deck,base,Walk,shellBox:box,ground,boards,fence,soffit}=ArtsLink;
 const {plate,line}=EducationCentre;
 const white=0xf1f0e5,snow=0xf6f5ec,concrete=0xb6b1a8,wall=0xdad8cf,
  glass=0x395058,iron=0x2d3437,ash=0x66645b,silver=0x9d9c97,
  navy=0x1f3755,red=0x9b533e,clay=0x8a5743,stone=0xb4aea3;
 const M=14.763,J=14.239,H=3.974,half=PI/2;
 const six=[[62.297,-10.316],[93.197,-10.016],[138.876,37.729],[151.923,24.757],[149.191,22.37],
  [152.014,19.09],[154.43,21.77],[157.39,17.89],[159.2,13.9],[163.35,15.87],[157.82,27.28],
  [132.359,54.902],[85.439,6.591],[62.522,6.12]];
 const one=[[27.622,40.061],[44.227,40.117],[43.863,48.37],[40.435,48.396],[40.101,83.88],
  [-15.72,138.593],[-24.27,129.874],[-22.197,127.913],[-27.18,122.84],[-22.43,118.183],
  [-30.574,110.042],[-25.35,104.902],[-17.311,113.06],[-15.267,110.98],[-10.434,115.893],
  [27.234,79.048]];
 // Trim the ends of a ribbon to leave the walk-through bays open.
 function cuts(a,b,openings){
  const g=axis(...a,...b),{w,p}=g;
  let spans=[],lo=0;
  for(let [u,v] of openings||[]){
   if(u>lo+.076)spans.push([p(lo),p(u)]);
   lo=v
  }
  if(w>lo+.086)spans.push([p(lo),p(w)]);
  return spans
 }
 function band(s,a,b,y,kind,under=false){
  const {q,p,t,w}=axis(...a,...b);
  const x=w*.5;
  // The loop points clockwise in the site frame. The exposed edge is -v.
  box(s,...q(x,y+.346),w+.068,.712,.249,white,t);
  box(s,...q(x,y+H-.307),w+.073,.609,.224,snow,t);
  const brick=kind==='brick',core=kind==='core'||w<2.7;
  if(core){
   box(s,...q(x,y+H/2),w+.108,H,.276,white,t);
   if(w>2.36){
    const m=Math.max(1,Math.floor(w/2.7));
    for(let j=0;j<m;j++){
     const u=(j+.5)*w/m;
     box(s,...q(u,y+1.899,-.161),.784,1.901,.114,glass,t);
     box(s,...q(u,y+1.05,-.22),.944,.172,.233,concrete,t)
    }
   }
   return
  }
  let n=Math.max(1,Math.round(w/4.548));
  const bay=w/n;
  box(s,...q(x,y+2.032),w+.09,2.642,.178,under?0x223337:glass,t);
  for(let j=0;j<n;j++){
   const u=(j+.5)*bay;
   if(brick){
    box(s,...q(u,y+2.038,-.133),bay-.837,2.62,.19,j%3?red:clay,t);
    for(let k=0;k<6;k++){
     const v=.893+k*.403;
     box(s,...q(u,y+v,-.237),bay-.876,.017,.017,0xb27556,t)
    }
   }else{
    box(s,...q(u,y+1.76,-.111),.068,2.218,.095,silver,t);
    box(s,...q(u,y+2.977,-.069),bay,.083,.226,ash,t)
   }
   box(s,...q(u-bay*.5,y+2.013,-.069),.237,3.977,.305,wall,t)
  }
  if(brick)return;
  // Fixed horizontal aluminium louvres with narrow projecting mullions.
  const m=Math.max(1,Math.round(w/2.331));
  for(let j=0;j<=m;j++){
   const u=j*w/m;
   box(s,...q(u,y+2.089,-.293),.064,H+.088,.241,iron,t);
   box(s,...q(u,y+2.133,-.507),.056,3.9,.047,0x41413e,t)
  }
  for(let j=0;j<7;j++){
   const u=1.809+j*.198;
   box(s,...q(x,y+u,-.461),w+.04,.141,.143,j===6?0x4a4b47:0x393d40,t)
  }
  box(s,...q(x,y+3.224,-.349),w+.08,.077,.394,silver,t)
 }
 function solar(s,x,z,X,Z,y,w=4.471){
  const {w:len,t,q}=axis(x,z,X,Z);
  const l=len*.5;
  box(s,...q(l,y+.161),len,.237,w,concrete,t);
  box(s,...q(l,y+.347),len,.141,w,0x334249,t);
  const m=Math.round(len/1.16);
  for(let j=0;j<=m;j++)box(s,...q(j*len/m,y+.441),.044,.058,w+.071,0x79817f,t);
  for(let j=-1;j<=1;j++)box(s,...q(l,y+.448,j*w*.499),len+.057,.06,.059,silver,t)
 }
 function envelope(s,loop,Y,up,open,core){
  const top=Y+up*H,bot=Y-(5-up)*H;
  // At AS1, the narrow passage on L2 lies one storey below the
  // previously built main link. Keep the rest of the plinth sealed.
  const lower=loop===one;
  recordPrism(s,loop,-9.626,Y-.342-(lower?H:0));
  if(lower)plate(s,loop,[],Y-H-.026,.387,stone,white,concrete,true);
  recordPrism(s,loop,Y+H-.296,top+.036);
  plate(s,loop,[],Y-.026,.387,stone,white,concrete,true);
  plate(s,loop,[],Y+H,.334,white,0xbebcaa,wall,false);
  plate(s,loop,[],top,.268,concrete,snow,snow);
  for(let i=0;i<loop.length;i++){
   const a=loop[i],b=loop[(i+1)%loop.length];
   const {q,t,w:l}=axis(...a,...b);
   const ends=cuts(a,b,open[i]);
   box(s,...q(l*.5,(bot-9.693)/2),l+.112,bot+9.799,.312,0xd2d1c7,t);
   if(l>6.41){
    let n=Math.floor(l/4.193);
    for(let j=0;j<n;j++)box(s,...q((j+.424)*l/n,bot-1.649,-.237),.881,1.13,.202,0x415458,t)
   }
   for(let j=up-5;j<up;j++){
    const kind=core.includes(i)?'core':j===up-4?'brick':'steel';
    const gates=lower&&i===4&&j===-1?cuts(a,b,[[37.484,41.547],[65.098,69.148]]):null;
    for(let [u,v]of (j===0?ends:gates||[[a,b]])){
     band(s,u,v,Y+j*H,kind,j<0);
     if(j===0||lower&&j===-1){
      const m=axis(...u,...v);
      const [x,z]=m.p(m.w/2);
      recordPrism(s,[m.p(0,-.16),m.p(m.w,-.16),m.p(m.w,.16),m.p(0,.16)],Y+j*H-.142,Y+(j+1)*H)
     }
    }
   }
   box(s,...q(l*.5,top-.193),l+.227,.448,.761,white,t);
   box(s,...q(l*.5,top+.364,.027),l+.123,.726,.244,wall,t);
   box(s,...q(l*.5,top+.761),l+.19,.068,.34,0xe6e6de,t)
  }
 }
 function corridor(r,x,z,X,Z,y,w,side,first,n=4,off=.12,room='AS6',wood=0x886246){
  const {p,q,t,w:l}=axis(x,z,X,Z);
  const h=y+3.324;
  const wide=l/n;
  if(side){
   // A glazed frontage is inside the transverse floor, rather than a
   // second wall on top of the external sunshade.
   const depth=w*side,angle=-t+(side===1?PI:0);
   r.box(...q(l/2,y+1.765,depth),l,3.554,.231,0xe9e7df,-t);
   r.hit(...q(l/2,y,depth),l,3.578,.222,false,t);
   r.box(...q(l/2,y+.164,depth-.128*side),l,.328,.071,0x847e72,-t);
   for(let j=0;j<n;j++){
    const u=(j+.5)*wide,c=depth-side*.147;
    const loc=room+'   /   '+(room==='AS1'?'03':'02')+' – '+String(first+j).padStart(2,'0');
    r.wood(...q(u,y+1.231,c),1.686,2.462,.115,wood,-t);
    r.box(...q(u,y+1.223,c-side*.073),.034,2.386,.039,ash,-t);
    for(let k of [-1,1]){
     const f=u+k*.369;
     r.box(...q(f,y+1.647,c-side*.068),.349,1.132,.062,iron,-t);
     r.part('glass',...q(f,y+1.649,c-side*.111),.298,1.084,.031,0x83a7a3,-t);
     r.box(...q(u+k*.117,y+1.114,c-side*.108),.044,.453,.066,silver,-t);
     r.box(...q(u+k*.856,y+1.223,c),.125,2.48,.172,0x414441,-t)
    }
    r.box(...q(u,y+2.503,c),1.847,.114,.176,iron,-t);
    r.print.sign(loc,...q(u,y+2.774,c-side*.084),1.779,.377,angle,'#182e46','#ffffff');
    if(wide>4){
     r.box(...q(u+1.348,y+1.434,c),.377,.538,.063,0x969f9b,-t);
     r.box(...q(u+1.344,y+1.457,c-side*.038),.321,.416,.04,0xdcd9c6,-t);
     r.box(...q(u-1.498,y+1.117,c),.153,.316,.081,0x31424b,-t);
     r.part('lamp',...q(u-1.489,y+1.203,c-.049*side),.061,.02,.028,0x79dc93,-t)
    }
    if(wide>5.66){
     const f=u+wide*.5-1.071;
     r.box(...q(f,y+1.692,c),1.864,1.353,.122,0x395356,-t);
     for(let k of [-1,0,1])r.box(...q(f+k*.902,y+1.692,c-side*.064),.047,1.403,.057,0x18282b,-t);
     r.part('glass',...q(f,y+1.689,c-side*.061),1.772,1.339,.014,0x4d706f,-t);
     r.box(...q(f,y+1.008,c-side*.081),1.836,.046,.169,0x86887d,-t)
    }
   }
  }
  if(off<0)return;
  for(let j=0;j<n*2;j++){
   const u=(j+.5)*l/(n*2);
   r.box(...q(u,h+.162),1.197,.092,.298,silver,-t);
   r.part('lamp',...q(u,h+.108),1.122,.046,.239,0xfaf5e4,-t);
   for(let v of [-1,1])r.box(...q(u,h+.103,v*.107),1.117,.031,.025,0xe8dac5,-t)
  }
 }
 function direction(r,x,z,a,y,title,body,width=2.674){
  const n=Math.sin(a),p=Math.cos(a);
  r.box(x,y+1.747,z,width,1.28,.16,0x192b39,a);
  r.print.sign(title,x+n*.085,y+1.98,z+p*.085,width-.117,.777,a,'#1a2a37','#fbf8e9');
  r.print.sign(body,x+n*.085,y+1.421,z+p*.085,width-.118,.433,a,'#233954','#f2cc85')
 }
 function layout6(s,r){
  const Y=J+3*H;
  // The long return points south-east, then turns back toward the theatres.
  envelope(s,six,J,3,{0:[[17.811,22.823]],13:[[8.54,15.64]]},[4,7,8,13]);
  for(const z of [-6.204,1.753])solar(s,65.067,z,85.442,z+.134,Y,5.117);
  for(let i of [-1,1]){
   const q=2.54*i;
   solar(s,91.732+q,.202-q,132.461+q,42.641-q,Y,4.863)
  }
  solar(s,135.451,46.519,154.918,26.467,Y,4.81);
  const b=-5.784;
  // A small ramp to match the measured game height of the Forum lift.
  ArtsForum.ramp(r,67.154,b,78.459,b,J,M,3.79,0xcac0ae);
  deck(s,r,78.398,b,89.759,b,M,8.759);
  deck(s,r,82.666,-10.374,82.666,-8.131,M,4.373);
  for(const [a,b] of [[[78.457,-3.794],[78.469,-1.439]],[[78.457,-1.439],[87.356,-1.439]],[[78.486,-9.919],[80.294,-9.919]]])
   fence(s,r,a,b,M,0x6d6e68);
  boards(r,82.506,M+2.647,-8.316,0,3.631,['↑    Central Library','LEVEL   4    /    LIFT'],['AS6     /     LEVEL 2','AS8   →     •     ←   LT14']);
  boards(r,65.572,J+2.759,b,-half,3.808,['AS6   /   Level 2','CENTRAL LIBRARY    ↑'],['AS8    /   AS1    ↑','FASS    •    THE DECK']);
  deck(s,r,88.686,-5.884,136.291,44.971,M,5.472);
  // Tutorial bays and the central fork. A second row of open windows
  // on the south-east leg gives a view of trees across the inner hill.
  corridor(r,62.595,b,77.871,b,J,3.19,1,1,2);
  corridor(r,63.336,b,77.866,b,J,3.061,-1,3,2,-1);
  corridor(r,89.899,-4.277,130.61,38.916,M,2.993,-1,5,6);
  corridor(r,91.873,-2.178,132.04,40.199,M,2.933,1,11,6,-1);
  direction(r,78.916,-1.024,PI,M,'AS6','LEVEL   2',2.212);
  direction(r,88.582,-9.572,0,M,'LT 14    /    LT 15','COMPUTING    →',2.466);
  for(let u of [86.919,88.759]){
   r.box(u,J+1.787,-1.067,.408,3.693,.416,white);
   r.box(u,J+.386,-1.067,.429,.77,.432,ash)
  }
  r.box(83.333,J+1.804,.732,9.978,3.789,.273,white);
  r.hit(83.333,J,.732,9.978,3.756,.286);
  r.box(83.037,J+2.216,.537,5.961,1.984,.088,0x304656);
  r.print.sign('Computing',83.043,J+2.374,.477,5.632,1.347,PI,'#304657','#f8f5e8','AS6   •   KENT RIDGE CAMPUS');
  for(let j=0;j<9;j++){
   let u=80.535+.64*j;
   r.box(u,J+1.429,.479,.407,.124,.067,j%3===0?0xe6ab55:0x90b2b5)
  }
  r.npcAt('as6pass',86.684,M,-3.488,1.29,'hiker','Han','赶去上课的同学','look_around');
  const end=axis(88.686,-5.884,136.291,44.971);
  for(let k of [-1,1]){
   const start=k===-1?2.392:0;
   const u=end.p(start,2.667*k),v=end.p(end.w-1.237,2.667*k);
   line(r,u,v,M-.442,.588,.179,white,'stone',true)
  }
 }
 function layout1(s,r){
  const h=J+H*3;
  envelope(s,one,J,3,{0:[[7.102,14.344]],4:[[7.284,13.648]]},[1,2,6,7,8,9,10,12,13]);
  solar(s,33.675,42.842,33.326,77.938,h,7.914);
  for(let i of [-1,1]){
   const a=2.053*i;
   solar(s,30.823+a,83.769+a,-14.907+a,128.371+a,h,4.581)
  }
  const x=37.619;
  deck(s,r,x,40.097,x,79.932,J,4.836,stone);
  deck(s,r,38.444,78.219,-11.183,127.334,J,5.222,stone);
  boards(r,x,J+2.766,44.605,PI,3.936,['↑    AS1    /    Level 3','LT 9   •   THE DECK'],['AS8     ↑','AS6    /    CENTRAL LIBRARY']);
  boards(r,x,J+2.762,77.624,PI,3.82,['↑     AS2  –  AS5','LT 9     /     THE DECK'],['AS8     ↑','CENTRAL LIBRARY    /    AS6']);
  corridor(r,37.619,43.947,37.619,77.456,J,2.526,1,1,4,.12,'AS1',0x705648);
  corridor(r,26.981,89.547,-13.047,128.992,J,2.703,1,5,6,.14,'AS1',0x705648);
  // Amber suspended ceiling, slate base course and glazed corridor edge.
  soffit(s,r,x,40.118,x,79.477,J-.169,4.947,0xc28936,false);
  for(let j=0;j<5;j++){
   const f=44.467+7.264*j;
   r.box(39.883,J+1.839,f,.508,3.624,.667,white);
   r.box(39.8,J+.164,f,.66,.332,.678,0xb4a495)
  }
  for(let i of [0,1,2,3,4]){
   const z=47.945+i*7.231;
   r.part('glass',39.801,J+1.891,z,.067,2.651,6.511,0x55777f);
   for(let j=-2;j<=2;j++)r.box(39.754,J+1.873,z+j*1.274,.122,2.675,.073,silver);
   r.box(39.764,J+.432,z,.242,.84,6.548,0xcfcfc3);
   r.box(39.729,J+2.595,z,.129,.096,6.562,silver);
   r.box(39.679,J+.893,z,.169,.166,6.578,0x60584e)
  }
  r.npcAt('as1read',36.318,J,57.784,-1.776,'walker','Jing','提前来上课的学生','look_around');
  // Short spur toward the LT9 landing and the upper canteen.
  deck(s,r,29.267,87.569,38.129,96.786,J,4.901,stone)
 }
 function build(s,id){
  const six=id===-15347235;
  base(s);
  const r=six?new Walk(s,'AS6 · Level 2',106.182,17.592,58.423,40.195,J):
    new Walk(s,'AS1 · Level 3',8.112,91.344,41.254,53.411,J);
  if(six)layout6(s,r);else layout1(s,r);
  r.finish();return true
 }
 return {build}
})();
