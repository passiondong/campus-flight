'use strict';
// NUS University Town. The three low bars do not share the orientation of
// the tower or of its podium. Align each group to its mapped long side.
// The open courts, screens, trusses and services are based on public views.
const CreateCampus=(()=>{
 const {arc,plate,rail,steps,line,glazing}=EducationCentre;
 const X=-212.5,Z=-644.4,theta=-.348,c=Math.cos(theta),sn=Math.sin(theta);
 const Y=-4.412,L=.209,B=5.349,C=9.682,F=4.134;
 const porcelain=0xebebe6,al=0xabaeaa,steel=0x7a8889,glass=0xdfedee,ink=0x283940,iron=0x445d5e,ash=0xe2e4df,bronze=0xaf7e4e;
 const prepared=new WeakSet();
 const basin='Town Plaza · water court',pond=Y+.284;
 const flume=[[44.726,4.589],[72.842,3.849],[72.992,17.118],[60.672,14.727],[45.742,12.107]];
 const rill=[[34.865,-26.594],[62.545,-29.404],[63.175,-23.029],[35.471,-20.166]];
 const channels=[];
 function pools(map){
  channels.length=0;
  for(const a of map.areas){
   if(a[0]!=='water'||a[4]||![11,12,30,40].includes(a[5]))continue;
   const [u,v]=here(...a[1][0][0]);
   if(u<27||u>54||v< -38||v>51)continue;
   a[4]='Town Plaza · runnel';
   channels.push(a[1][0].map(p=>here(...p)))
  }
  for(let ring of [flume,rill]){
   let area=ring.reduce((w,[x,z],j)=>{const [a,b]=ring[(j+1)%ring.length];return w+x*b-z*a},0);
   map.areas.push(['water',[ring.map(([u,v])=>[X+u*c-v*sn,Z+v*c+u*sn])],'',null,basin,Math.abs(area)*.5])
  }
 }
 const here=(x,z)=>[(x-X)*c+(z-Z)*sn,(z-Z)*c-(x-X)*sn];
 function level(map){
  if(map.k!=='nus'||prepared.has(map))return;
  prepared.add(map);pools(map);
  // Bring the covered concourse to a common datum. The adjustment fades
  // out along the lawn, College Link, CREATE Way and the wooded slope.
  const n=map.g,d=2*map.r/(n-1),blend=t=>{let f=clamp(t,0,1);return f*f*(3-2*f)};
  for(let j=0;j<n;j++){
   const z=j*d-map.r;if(z< -785||z> -563)continue;
   for(let i=0;i<n;i++){
    const x=i*d-map.r;if(x< -308||x> -21)continue;
    const [u,v]=here(x,z),k=i+j*n;
    const edge=(u<0?u*.974+42.57:u<26?57:54.732+Math.max(0,u-37)*.177);
    const w=blend(Math.min((u+62)/23,(118-u)/39,(v+89)/36,(edge+16-v)/18));
    const a=Y+.013*Math.max(0,u-65)+.0134*Math.max(0,-22-u);
    map.ht[k]=Math.round(lerp(map.ht[k],a*10,w))
   }
  }
 }
 function axis(s,x,z,a=0){
  let t=setAxis(s,x,z,a);t.base=s.base;return t
 }
 function ribbon(s,x,z,w,d,y,levels,pitch,cap=0xa6a79e,mask=15,lift=false){
  const roof=y+levels*pitch;
  const ps=rectangle(x,z,w,d);
  if(lift){
   // Reserve the whole lower shaft rather than briefly crossing a
   // solid panel on a ride. The structural floor returns on three sides.
   const x0=ps[0][0],x1=ps[1][0],z0=ps[0][1],z1=ps[2][1];
   recordPrism(s,ps,y+3.82,roof);
   for(let [l,r,t,b]of [[x0,8.512,z0,z1],[8.512,x1,z0,2.821],[8.512,x1,6.021,z1]]){
    const part=rectangle((l+r)*.5,(t+b)*.5,r-l,b-t);
    recordPrism(s,part,y,y+3.82);s.cap(part,y-.004,0xadb2ad)
   }
  }else recordPrism(s,ps,y,roof);
  for(let j=0;j<4;j++){
   let [a,b]=ps[j],[u,v]=ps[(j+1)%4];
   let l=Math.hypot(a-u,b-v),span=Math.max(1,Math.round(l/3.09));
   const bottom=lift&&j===1?y+pitch:y;
   s.walls[2].quad(s.v(a,bottom,b),s.v(u,bottom,v),s.v(u,roof,v),s.v(a,roof,b),glass,span/4,(roof-bottom)/pitch/4,s.i)
  }
  s.cap(ps,roof,cap);
  if(!lift)s.cap(ps,y-.004,0xadb2ad);
  const box=(...v)=>s.f.box(...s.v(...v.slice(0,3)),...v.slice(3),-s.angle);
  for(let j=0;j<=levels;j++){
   const h=y+j*pitch;
   for(let k of [-1,1]){
    let Z=z+k*(d*.5+.303),X=x+k*(w*.5+.303);
    if(j===levels){
     s.box(x,h-.047,z+k*d*.5,w+.411,.299,.433,ash);
     s.box(x+k*w*.5,h-.047,z,.443,.293,d+.41,ash);continue
    }
    if(mask&(k===-1?1:2)){
     box(x,h+1.331,Z,w+.329,.142,.781,0x819997);
     box(x,h+1.383,Z+.389*k,w+.352,.09,.105,0x41575a);
     box(x,h+1.161,Z+.374*k,w+.334,.037,.107,iron)
    }
    if(mask&(k===-1?4:8)){
     box(X,h+1.331,z,.781,.14,d+.371,0x869b99);
     box(X+.372*k,h+1.389,z,.105,.092,d+.381,0x3f5557)
    }
   }
  }
  return roof
 }
 function screen(s,x,z,w,d,y,n){
  const l=w/n;
  s.box(x,y+.083,z,w+.524,.133,d+.592,0xa5acab);
  for(let j=0;j<n;j++){
   let u=x-w*.5+l*(j+.5);
   solarRoof(s,u,z,y+.397,l-.761,d-.863,Math.max(3,Math.round(l*.464)),4)
  }
  for(let k of [-1,1]){
   s.box(x,y+.541,z+d*k/2,w+.353,.168,.211,white);
   s.box(x+w*k/2,y+.546,z,.211,.165,d+.347,white)
  }
 }
 const white=porcelain;
 function plantRoom(s,x,z,w,d,y,stacks=4){
  s.block(x,z,w,d,y-.017,1.642,0,0xa9a6a1,0xbcbebc);
  for(let i=0;i<stacks;i++){
   let u=x+((i+.5)/stacks-.5)*(w-.731);
   s.post(u,y+2.411,z,.552,2.449,steel);
   for(let h of [3.458,3.831])s.post(u,y+h,z,.675,.163,0x6e757a);
   s.post(u,y+3.683,z,.597,.301,iron);
   s.post(u,y+3.914,z,.51,.069,0x313940)
  }
 }
 function bar(s,x0,x1,z0,z1,title,len,roofPitch=4.086,no=0){
  const w=x1-x0,d=z1-z0,x=(x0+x1)/2,z=(z0+z1)/2;
  let top=ribbon(s,x,z,w,d,B,5,roofPitch,0xa3a49d,3),base=top-1.634;
  // The short ends are opaque, with narrow sun screens down the return.
  s.box(x1+.149,(B+top)/2,z,.315,top-B,d,0xbfbeb4);
  s.box(x1+.379,(B+top)/2,z,.22,top-B,d-1.492,0x7f8281);
  for(let i=0;i<41;i++)s.f.box(...s.v(x1+.537,B+.214+i*.497,z),.281,.132,d-1.483,0x61686b,-s.angle);
  for(let i of [-1,1]){
   s.box(x1+.568,(B+top)/2,z+i*(d/2-.54),1.166,top-B+.437,.9,porcelain);
   s.box(x0+.025,(B+top)/2,z+i*(d/2-.379),.582,top-B+.199,.813,0xced4d1);
   s.box(x,top-.396,z+i*d*.5,w+.621,1.299,.611,0xb7bdbb);
   for(let j=0;j<Math.floor(w/3.483);j++){
    const u=x0+1.859+j*3.483;
    s.f.box(...s.v(u,(B+top)/2,z+i*(d*.5+.082)),.069,top-B,.184,0x586c70,-s.angle)
   }
   const u=x1-len*.5-3.021,v=z+i*(d*.5+.241);
   s.box(u,top-.738,v,len+2.271,2.221,.333,0xc0bfb9);
   const t=axis(s,u,v,i<0?PI:0);
   t.sign(title,0,top-.726,.202,len,1.54,'#293333');
   if(i>0&&no!==2)continue;
   for(let j=0;j<8;j++)s.box(x1-.894-j*2.271,top+1.023,z+i*(d*.5-.52),.041,1.926,.041,steel)
  }
  const solarW=w-16.8;
  screen(s,x-1.633,z-.623,solarW,d*.658,top+.33,3);
  plantRoom(s,x+3.75,z1-1.457,8.267,2.641,top,4);
  for(let j of [-1,1])s.box(x,top+.768,z+j*(d*.5-.163),w+.236,.122,.116,ash);
  s.box(x1+.349,top+.384,z,1.683,.189,d+.733,porcelain);
  // Polished concrete blade columns at the transparent lower level.
  for(let j=0;j<10;j++)for(let k of [-1,1]){
   const u=x0+3.477+(w-6.634)*j/9;
   s.post(u,B*.493,z+k*(d*.5-1.851),.278,B+.824,0xd4d3ca)
  }
  s.box(x,B-.18,z,w+.238,.332,d+.26,0xdfddd4);
  s.box(x,B-.385,z,w-.218,.084,d-.159,0xb68d67);
  const boxed=x0+(no===1?19.872:16.576);
  s.block((x1+boxed)*.5,z,x1-boxed,d-.971,-6.151,B+5.792,1,0x9faea8,steel,2);
  return top
 }
 function east(s){
  s.base=Y;
  const third=axis(s,0,0,.341);
  bar(s,-53.26,34.326,-49.347,-33.698,'R E S E A R C H',15.831,4.127,0);
  bar(s,-44.865,34.68,-17.811,-2.325,'I N N O V A T I O N',17.946,4.104,1);
  bar(third,-27.482,65.227,23.718,43.02,'E N T E R P R I S E',18.181,4.101,2);
  // The glazed return bridges are recessed between the three laboratory bars.
  for(let [x,z,w,d,top]of [[-4.814,-25.712,21.54,16.117,22.106],[18.53,5.589,16.47,16.594,21.506],[-2.159,11.479,14.392,21.371,20.936]]){
   s.block(x,z,w,d,-5.217,top+5.217,6,0xbdcdce,al,2);
   for(let i=0;i<4;i++)s.box(x-w*.5-.173,B+i*4.125,z,.536,.352,d+.359,porcelain);
   plantRoom(s,x,z,8.45,4.331,top,3)
  }
  for(let j=0;j<3;j++){
   let h=B+j*4.118;
   s.block(-16.726,-25.708,2.217,16.643,h,3.286,1,glass,ash,2);
   s.box(-16.745,h-.057,-25.708,2.547,.379,16.719,porcelain)
  }
  shops(s,third)
 }
 function tower(s){
  s.base=Y;
  const T0=12.221; // sky lobby above the retail podium
  const p=ribbon(s,-7.62,4.329,38.846,15.532,T0,13,F,0xa6a5a2,3,true);
  for(let [v,d] of [[-.387,6.147],[9.261,5.766]])s.block(11.35,v,.946,d,T0,4.191,1,glass,al,2);
  const q=ribbon(s,-22.424,-15.046,33.118,16.194,C,13,4.142,al,7);
  const u=ribbon(s,11.471,19.317,22.385,13.862,C,10,4.112,al,11);
  ribbon(s,-9.771,-5.445,13.807,4.383,C,12,F,steel,0);
  ribbon(s,7.961,12.255,7.548,4.917,10.447,9,F,al,0);
  // Narrow white blades and an exposed wall of louvres at the return.
  for(let [x,z,w,d,h]of [[-38.352,-15.03,1.651,17.329,q],[-6.496,-14.539,2.44,18.958,q],
   [-26.47,4.477,1.473,17.677,p],[.627,19.496,1.129,14.992,u],[22.268,26.129,1.027,.953,u],[-3.668,-4.357,1.441,5.466,p]]){
   s.box(x,(h+C)/2,z,w,h-C+.783,d,porcelain);
   s.box(x,h+.092,z,w+.079,.404,d+.19,0xeeeeea)
  }
  // External shades and the distinctive alternating opaque spandrels
  // wrap the CREATE wing facing the length of the water court.
  for(let j=0;j<10;j++){
   const h=C+j*4.112;
   const zz=[15.647,22.19,20.2,15.298,22.78][j%5];
   s.f.box(...s.v(22.728,h+2.611,zz),.167,1.759,5.63,j%3===0?0x85939f:0xc1babc,-s.angle);
   s.f.box(...s.v(23.122,h+1.649,zz),.929,.118,5.966,0x343c44,-s.angle)
  }
  s.box(-32.214,q-.35,-23.418,11.998,1.23,.733,white);
  s.box(11.632,u-.45,26.367,22.512,1.042,.761,white);
  s.box(11.712,u-1.063,26.858,15.196,2.49,.282,0xc6c8c4);
  s.sign('C R E A T E',11.835,u-.994,27.039,13.463,2.244,'#9b1d2c');
  const top=axis(s,-21.714,-23.874,PI);
  top.box(0,q-.883,0,18.864,2.066,.786,0xc3c5be);
  top.sign('C R E A T E',0,q-.818,.463,16.039,1.917,'#424042');
  // Fine double skin in front of the stair return on the green-facing side.
  const stairH=q-1.697,geometry=arc(4.13,-8.51,8.288,5.236,2.512);
  const stair=new EducationCentre.Atrium(s,'CREATE · stair lantern',359,3,-10,C);
  // The flights are visible through the rounded curtain wall. The
  // enclosed service stair is scenery; the public stair is in the plaza.
  s.block(2.078,-5.346,11.42,3.29,C,stairH-C,12,0x92afac,steel,2);
  glazing(stair,geometry,C,stairH,1.364,0x566b6e);
  const pitch=(stairH-C)/13;
  for(let i=0;i<13;i++){
   const h=C+i*pitch;
   s.belt(geometry,geometry,h-.079,h+.102,0x394546);
   for(let k=0;k<2;k++){
    const x=4.082,dir=1-k*2,y=h+k*pitch/2,z=-11.87+k*2.264;
    stair.box(x-3.507*dir,y-.101,-10.732,2.188,.201,4.466,al);
    for(let j=0;j<12;j++)stair.box(x+(j-5.5)*dir*.406,y+.01+j*pitch/24,z,.421,.147,2.009,0xb3c2bc);
    for(let v of [-1,1])for(let r of [0,1.102])
     stair.beam([x-dir*2.491,y+r,z+v*.932],[x+dir*2.491,y+r+pitch/2,z+v*.932],r?.058:.206,r?0x3c5258:0x839a97)
   }
   for(let j of [1,2,3])s.belt(geometry,geometry,h+j*pitch/4-.012,h+j*pitch/4+.019,0x496064)
  }
  s.belt(geometry,geometry,stairH-.673,stairH+.174,ash);
  s.cap(geometry,stairH+.173,al);stair.finish();
  s.block(14.941,-7.454,5.119,7.156,B,p-B,14,0x748891,steel,2);
  s.box(17.418,36.24,-7.501,.823,61.781,7.534,0x384853);
  for(let j=0;j<98;j++)s.f.box(...s.v(17.942,B+.218+j*.621,-7.561),.568,.151,7.447,0x566474,-s.angle);
  for(let z of [-11.051,-4.062])s.box(17.975,36.619,z,.224,62.28,.128,0x98acaf);
  s.box(-7.414,p+.3,4.516,38.897,.857,16.028,0xa7afad);
  screen(s,-10.697,4.536,28.637,12.033,p+.784,2);
  screen(s,-22.586,-14.501,26.652,12.841,q+.3,2);
  plantRoom(s,10.037,18.337,16.134,8.909,u,5);
  s.box(9.14,51.431,15.241,8.122,3.691,5.844,0xbfc1bd);
  // Projecting white crown over the services and triple height terraces.
  const rack=p+5.718;
  for(let j=0;j<19;j++){
   let x=-27.022+j*2.883;
   s.box(x,rack,4.168,.233,.546,17.841,white);
   for(let k of [-1,1]){
    const y=rack-(x<10?4.89:5.675);
    s.box(x,(rack+y)*.5,4.168+8.637*k,.214,rack-y,.328,porcelain);
    if(j%3===0)brace(s,[x,y,4.168+8.637*k],[x,rack,4.168+6.884*k],.087,ash)
   }
  }
  for(let j=0;j<7;j++)s.box(-1.134,rack,-4.539+j*2.902,52.278,.337,j%3?.121:.343,white);
  for(let k of [-1,1])s.box(-6.12,p+.434,4.192+k*8.627,42.018,.465,.45,white);
  for(let j=0;j<17;j++)s.box(-37.113+j*1.858,q+.733,-23.325,.108,1.12,.113,al);
  s.box(-22.321,q+1.272,-23.332,30.19,.146,.186,ash);
  gardens(s,T0,p,rack);podium(s)
 }
 function gardens(s,lo,top,cap){
  const r=new EducationCentre.Atrium(s,'CREATE · Sky gardens',256,15,3,lo+.191);
  const W=15.57,D=16.32;
  for(let i=0;i<5;i++){
   const h=lo+(top-lo)*i/4;
   // Shallow white slab and a recessed timber coffer on the underside.
   walkPlate(s,rectangle(19.018,4.09,W-1.376,D),h-.496,h+.182,0xebe9df,0xb8b3a9,0xe0c99b);
   s.box(19.021,h-.647,4.1,W-1.897,.26,D-.545,0xad7c4f);
   for(let j=3;j<28;j++)s.f.box(...s.v(11.097+j*.535,h-.789,4.17),.037,.022,15.679,0x825032,-s.angle);
   for(const z of [-.697,4.183,9.402])for(let x of [13.593,17.704,22.165,24.109]){
    r.lamp(x,h-.844,z,.144,.036,.141,0xffdfa5)
   }
   const ceiling=i===4?cap:h+(top-lo)/4;
   for(let k of [-1,1]){
    s.post(22.98,(h+ceiling)/2,4.167+k*5.341,.447,ceiling-h+.061,white);
    s.post(14.453,(h+ceiling)/2,4.167+k*5.341,.306,ceiling-h+.047,white)
   }
   rail(r,[[11.036,-3.824],[25.87,-3.824],[25.87,12.02],[11.041,12.02]],h+.182);
   s.box(24.864,h+.474,4.085,1.732,.582,15.688,0xb6b3a2);
   for(let j=0;j<5;j++){
    const z=-2.453+3.217*j;
    for(let v of [-1,1]){
     s.box(25.178,h+(ceiling-h)*.5,z+v*.273,.041,ceiling-h,.048,iron);
    }
    s.post(24.948,h+.79,z,.173,1.18,0x685c39)
   }
   for(let dir of [-1,1]){
    const z=4.12+dir*7.628;
    s.box(19.007,h+.385,z,9.754,.385,.538,al);
    for(let j=0;j<3;j++)s.f.box(...s.v(15.76+j*3.269,(ceiling+h)*.5,z),.051,ceiling-h,.057,iron,-s.angle)
   }
   if(i===4)continue;
   for(let z of [.19,5.511,9.862]){
    r.wood(17.199,h+.616,z,2.739,.124,.676,0xa4653c);
    for(let k of [-1,1])r.box(17.199+k*1.043,h+.348,z,.122,.372,.622,steel);
    r.hit(17.199,h+.18,z,2.74,.521,.661);
    r.action(17.711,h+.182,z,1.387,'空中花园入座',()=>Venues.sit(r.v(17.852,h+1.391,z),s.angle+PI*.51,true))
   }
  }
  r.finish()
 }
 function planting(k){
  const s=k.site(X,Z,theta),lo=12.221,top=lo+F*13;
  const state=k.garden.state;
  foliage(k,s);
  const vine=(x,z,y,h,j,v)=>{
   let n=Math.round(h/1.568);
   for(let i=0;i<n;i++){
    const a=1.481*i+j*6.642+v*2.781,phase=Math.cos(a);
    const [u,w]=s.pt(x+.099*phase,z+.106*Math.sin(1.622*a));
    let hh=(h-.932)/n,width=(1.38-i*.68/n)*(.86+.25*phase);
    k.garden.add('climber',u,Y+y+.74+hh*i,w,width,hh*1.37,width*1.083,
     [0x84b749,0x96b94a,0x89a93a,0x658f31][(i+j+v)%4],s.angle+a);
    if(i%2===0)k.garden.add('fern',u+.081,Y+y+.633+hh*i,w,1.26,1.744,1.342,0x8dcb36,s.angle+a)
   }
  };
  for(let j=0;j<=4;j++){
   const y=lo+(top-lo)*j/4,h=j<4?(top-lo)/4:5.686;
   for(let v=0;v<5;v++)vine(25.146,-2.45+v*3.213,y,h,j,v);
   for(let dir of [-1,1])for(let i=0;i<3;i++)vine(15.76+i*3.269,4.12+dir*7.628,y,h,j,5+i);
   for(let v=0;v<12;v++){
    const [u,w]=s.pt(24.892,-3.088+v*1.286);
    k.garden.add('fern',u,Y+y+.716,w,1.884,.982,1.861,[0x71992e,0x5a8836,0x8aa144][v%3],s.angle+v)
   }
   k.strip(s,25.231,Y+y-.795-s.base,4.177,.052,.018,0xffd9a2,15.567)
  }
  k.garden.state=state
 }
 // Daylight at the edge of the covered walkway mixes with the warmer
 // light of the food court. Derive the recessed lights, vents and the
 // small highlights in the porcelain floor from one matching metre grid.
 class Arcade extends EducationCentre.Atrium{
  recipe(){return 'town-hall'}
  geometry(k){
   if(k==='paving'){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.tileVerts,3));g.computeVertexNormals();
    this.tileVerts=null;return g
   }
   if(k==='disk')return new T.CylinderGeometry(1,1,1,38);
   if(k==='shade')return new T.CylinderGeometry(.357,1,1,18);
   if(k==='bowl')return new T.CylinderGeometry(1,.392,1,32);
   return null
  }
  paving(ring,holes,h){
   const vec=a=>a.map(([x,z])=>new T.Vector2(x,z));
   if(!this.tileVerts){this.tileVerts=[];this.part('paving',0,0,0,1,1,1,0xa7a59d)}
   const raw=[...ring,...holes.flat()];
   const tri=T.ShapeUtils.triangulateShape(vec(ring),holes.map(vec));
   for(let face of tri)for(let i of face.reverse()){
    let [x,z]=raw[i];
    this.tileVerts.push(x,h+.008,z)
   }
  }
  grain(k){
   if(k==='paving')return super.grain('tile').replace('.583,.583','1.139,.571').replace('.48,.44,.414','.04,.036,.027');
   if(k==='acoustic')return `
    vec2 q=roomPos.xz/.732;
    vec2 a=abs(fract(q+.5)-.5);
    float web=1.-smoothstep(.003,.012+max(fwidth(q.x),fwidth(q.y)),min(a.x,a.y));
    float pat=texture2D(roomSurface,roomPos.xz*.52).r;
    vec2 v=abs(fract(q/vec2(5.,7.)+.4)-.5)*vec2(5.,7.);
    float duct=1.-smoothstep(.25,.272,max(v.x,v.y));
    diffuseColor.rgb*=.80+.436*pat-.29*web-duct*(.53+.116*cos(q.y*115.));
   `;
   return super.grain(k)
  }
  illuminate(k){
   return `
    vec2 centred=roomPos.xz-cdeOrigin.xz;
    float h=roomPos.y-cdeOrigin.y;
    vec2 uv=.5+vec2(centred.x/51.2,-centred.y/102.4);
    float fade=smoothstep(.0,.032,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
    float g=1.-smoothstep(.0,.412,min(abs(h),abs(h-5.14)));
    float ao=mix(1.,mix(texture2D(shadeLow,uv).r,texture2D(shadeHigh,uv).r,step(3.2,h)),fade*g);
    vec2 rows=cos((roomPos.xz-vec2(.366))*(6.2831853/1.464));
    float lamp=(1.+rows.x)*(1.+rows.y)*.25;
    vec2 edge=abs(centred)-vec2(12.16,14.82);
    float cafe=(1.-smoothstep(-.68,3.1,max(edge.x,edge.y)))*(1.-smoothstep(3.7,4.71,h));
    float ambient=(1.-.892*insideNight)*(1.-.226*insideGold);
    vec3 warm=vec3(.978,.674,.402);
    vec3 gallery=(.142+.313*ambient)*mix(vec3(.87,.902,.972),warm,insideGold);
    gallery+=warm*(.235+.19*insideNight)*(.602+.586*lamp);
    vec3 food=mix(vec3(.697,.479,.346),vec3(1.084,.758,.494),lamp)*(.97-.13*insideNight);
    vec3 tint=mix(gallery,food,cafe);
    vec3 n=normalize((vec4(normal,0.)*viewMatrix).xyz);
    float variation=.69+.335*max(0.,dot(n,normalize(vec3(.49,.814,-.146))));
    float occluded=(1.-smoothstep(.0,.19,abs(h)))*.232;
    outgoingLight=(outgoingLight*mix(.473,.224,cafe)+diffuseColor.rgb*tint*(variation-occluded*(1.-abs(n.y))))*(.131+.869*ao);
    ${k==='tile'||k==='lobbytile'?`
     vec2 sheen=fract((roomPos.xz-.366)/vec2(1.464,2.928)+.5)-.5;
     float spots=exp(-12.*dot(sheen,sheen));
     outgoingLight+=vec3(.094,.072,.05)*(.241+.759*spots)*(.41+.59*ao);
    `:''}
    ${k==='paving'?`
     float inset=length(roomPos.xz-vec2(-10.657,-25.201));
     float ringAO=smoothstep(.51,1.48,abs(inset-3.117));
     float aisle=smoothstep(5.,21.,roomPos.x);
     outgoingLight*=mix(.713,1.,mix(ringAO,1.,step(2.,roomPos.y)))*(.904+.277*aisle);
    `:''}
    ${k==='acoustic'?`
     vec2 ql=(roomPos.xz-.366)/1.464;
     float len=length(fract(ql+.5)-.5);
     float bulb=1.-smoothstep(.051,.065+length(fwidth(ql)),len);
     float ring=1.-smoothstep(.065,.082+length(fwidth(ql)),len);
     outgoingLight=outgoingLight*.763*(1.-.58*ring)+vec3(2.3,1.68,1.19)*bulb+warm*.184*lamp;
    `:''}
   `
  }
  diner(id,x,z,a,who){
   const style=['jay','ye','shen','maya','lin','ning'][this.npc.length%6];
   this.npcAt('tp'+id,x,L+.03,z,a,this.npc.length%2?'hiker':'walker',who,'在广场用餐的同学','reading');
   Object.assign(this.npc.at(-1),{seated:true,face:style,desk:'book',deskTop:.754,bookZ:.506,shadowHeight:.018})
  }
 }
 // Rectangular serving counter with a continuous wood fascia, steel legs,
 // trays behind a glass sneeze guard and a backlit pictorial menu ribbon.
 const led=(r,key,x,y,z,w,h,angle,text,color,letter,family='Arial',style=700)=>{
  r.graphic(key,Math.min(768,Math.round(134*w/h)),134,(g,W,H)=>{
   g.fillStyle=color;g.fillRect(-2,-2,W+4,H+4);
   g.fillStyle=letter;g.font=style+' '+Math.round(H*.673)+'px '+family;
   g.textAlign='center';g.textBaseline='middle';g.fillText(text,W*.5,H*.496,W*.938)
  },x,y,z,w,h,angle)
 };
 function wide(r,ps,y,h,col,th=.178,wall=true,kind='stone'){
  for(let i=1;i<ps.length;i++)line(r,ps[i-1],ps[i],y,h,th,col,kind,wall)
 }
 function see(r,ps,y=L,hi=B-.416,pitch=1.526){
  glazing(r,ps,y,hi,pitch,0x43585c,null,false);
  wide(r,ps,y+2.628,.066,0x374845,.142,false)
 }
 function chair(r,x,z,a,color,slat=false){
  const c=Math.cos(a),d=Math.sin(a);
  const box=(u,y,v,w,h,l,t)=>r.box(x+c*u-d*v,L+y,z+d*u+c*v,w,h,l,t,-a);
  for(let k of [-1,1]){
   box(k*.183,.216,-.168,.033,.409,.035,ink);
   box(k*.183,.407,.181,.035,.798,.032,ink)
  }
  box(0,.427,0,.443,.064,.437,color);
  if(slat){
   for(let i=0;i<3;i++)box(0,.585+i*.111,.198,.418,.081,.032,color)
  }else{
   box(0,.716,.184,.441,.218,.05,color);
   for(let k of [-1,1])box(k*.216,.695,.147,.044,.192,.093,color)
  }
  r.shade(x,L,z,.414,.411,.481,.23)
 }
 function plateMeal(r,x,y,z,v){
  r.part('disk',x,y+.018,z,.158,.029,.158,v%3?0xefe7d8:0x334e53);
  r.round(x,y+.048,z,.118,.032,v%3===1?0xdb994f:0xe9d6af);
  for(let i=0;i<6;i++){
   const a=i*2.4;
   r.box(x+.081*Math.cos(a),y+.081,z+.07*Math.sin(a),.044,.046,.066,[0x75a342,0x994b30,0xe2b94e][i%3],a)
  }
  for(let k of [0,1])r.box(x+.184+k*.013,y+.01,z,.008,.014,.24,0x674332)
 }
 function diningTable(r,x,z,i,who,patio=false,compact=false){
  const tone=[0xe4b72e,0xe9cf78,0xd9b591,0xdbd7c9,0xf1cc4a,0xece0cf],w=compact?.998:1.626,h=L+.764;
  r.wood(x,h-.037,z,w,.074,.841,patio?0x9d6d3f:0xc3986a);
  r.box(x,h-.103,z,w-.047,.072,.782,0x433531);
  for(let k of [-1,1]){
   for(let j of [-1,1])r.box(x+k*w*.412,L+.356,z+j*.312,.052,.723,.052,ink);
   for(let j=0;j<(compact?1:2);j++){
    const u=x+(compact?0:j?.376:-.376),v=z+k*.692,a=(k===1?0:PI)+.034*Math.cos(i+j);
    chair(r,u,v,a,patio?[0x8a754d,0x9c824c,0x4a4743][(i+j)%3]:tone[(i+j+k+6)%6],patio);
    if(who&&k>0&&!j)r.diner((patio?'d':'ff')+i,u,v,0,who);
    else if(j===0&&(k===1||who)){
     r.action(u,L,v,1.351,'餐桌入座',()=>Venues.sit(r.v(u,L+1.228,v),r.site.angle+a),.218,.271)
    }
   }
  }
  if((i%3||who)&&!compact)plateMeal(r,x+.305,h,z-.161,i);
  if(i%2||who)EducationCentre.cup(r,x+w*.366,h,z+.178,i%4===0);
  if(i%4===3||who){
   r.box(x-.046,h+.114,z,.161,.218,.08,0x674f3b);
   r.box(x-.046,h+.22,z,.149,.069,.048,0xf2ece1)
  }
  r.shade(x,L,z,w+.077,1.298,.619,.582);
  r.hit(x,L,z,w+.074,.841,1.729)
 }
 function roundTable(r,x,z,i,guest){
  r.round(x,L+.391,z,.046,.714,ink);
  r.round(x,L+.049,z,.222,.067,iron);
  r.part('disk',x,L+.75,z,.461,.044,.461,0xe2d5ba);
  for(let k=0;k<3;k++){
   const a=tau*k/3,u=x-Math.sin(a)*.743,v=z+Math.cos(a)*.743;
   r.round(u,L+.44,v,.214,.061,k===0?0x9d3934:0x704735);
   for(let j=0;j<3;j++){
    const b=a+tau*j/3;
    r.round(u+.158*Math.sin(b),L+.217,v+.158*Math.cos(b),.014,.422,i%3?0x893835:ink)
   }
   if(k===0&&guest)r.diner('small'+i,u,v,0,guest);
   else if(k===0||k===2)r.action(u,L,v,1.291,'圆桌入座',()=>Venues.sit(r.v(u,L+1.227,v),r.site.angle+a),.383,.261)
  }
  r.hit(x,L,z,1.684,.78,1.611);r.shade(x,L,z,1.44,1.562,.643,.521);
  plateMeal(r,x+.141,L+.772,z+.061,i);EducationCentre.cup(r,x-.216,L+.772,z,i%3===1)
 }
 function stall(r,x,z,i,title,dir=1){
  const flip=dir>0?0:PI;
  const box=(u,y,v,w,h,d,c,k='stone')=>r.part(k,x+u*dir,L+y,z+v*dir,w,h,d,c);
  const w=4.313;
  box(0,1.75,-2.69,w,3.537,.177,0xa7a994);
  box(0,.539,-2.2,w,1.035,.868,0x666d69);
  box(0,.477,-.151,w-.042,.923,.879,i%3?0xc7a484:0x946d5b,'wood');
  box(0,.063,.336,w,.121,.042,0x423a34);
  box(0,.959,-.148,w-.03,.087,.964,0xe7dbc5);
  box(0,1.274,.253,w-.19,.511,.034,0xa7bbc6,'glass');
  box(0,1.581,.056,w-.128,.056,.454,steel);
  box(0,1.552,.218,w-.183,.041,.066,0xffe3b8,'lamp');
  box(0,2.819,-.39,w-.01,1.312,.74,0xd5b997,'wood');
  box(0,3.311,.05,w,.211,.084,0x426023);
  for(let j of [-1,1]){
   box(j*1.897,1.278,.212,.052,.582,.064,steel);
   box(j*2.067,1.982,-2.185,.094,1.761,.408,steel)
  }
  // Zig-zag turf valance around the high counter.
  for(let u of [-1,1])r.box(x+u*1.074,L+3.163,z+dir*.09,2.286,.237,.047,0x506323,new T.Quaternion().setFromAxisAngle(new V(0,0,1),u*.236));
  for(let j=0;j<6;j++){
   const u=-1.713+j*.683;
   box(u,1.017,-.152,.596,.063,.483,0x77746c);
   box(u,1.063,-.159,.536,.039,.422,[0x93432d,0x648748,0xce8d47,0xa58339,0xe6d69a,0x728634][(j+i)%6]);
   box(u,1.658,-2.328,.473,.871,.344,i%2?0x7f8683:0xa0a496);
   box(u,1.688,-2.138,.38,.541,.041,0x4f5044)
  }
  const img=(g,W,H)=>{
   g.fillStyle='#2b2520';g.fillRect(-2,-2,W+4,H+4);
   for(let j=0;j<5;j++){
    let a=W*(j+.5)/5;
    g.fillStyle=['#533122','#292119','#75361d'][j%3];g.fillRect(a-W*.094,5,W*.189,H-10);
    g.fillStyle='#e9d9be';g.beginPath();g.ellipse(a,48,42,29,0,0,tau);g.fill();
    for(let n=0;n<26;n++){
     const b=n*2.39,o=Math.sqrt(n)*6.4;
     g.fillStyle=['#e19e42','#7e8733','#8f4029','#ecc382','#ddccaa'][(n+j+i)%5];
     g.beginPath();g.ellipse(a+o*Math.cos(b),48+.69*o*Math.sin(b),9,6,b,0,tau);g.fill()
    }
    g.font='bold 12px Arial';g.fillStyle='#fff2d0';g.textAlign='center';g.fillText(['SET   A','SET   B','SET   C','SET   D','SET   E'][j],a,95)
   }
  };
  r.graphic('sample-menu',640,109,img,x,L+2.437,z+dir*.012,3.878,.545,flip);
  r.print.sign(title,x,L+2.909,z+.126*dir,3.207,.344,flip,'#ccb290','#372a1c');
  r.hit(x,L,z-1.201*dir,w,3.711,3.088);
  r.shade(x,L,z-1.03*dir,w,2.957,.812,.482)
 }
 function fineFood(r){
  const hi=L+3.596,x=16.86,d=-6.274;
  const wall=[[x,-11.28],[6.027,-20.881],[1.04,-17.893],[-2.741,-17.893]];
  r.door(-4.998,L,-17.893,2.68,2.447,-1,'Fine Food','AUDITORIUM  ·  TOWN PLAZA');
  wide(r,[[-7.267,-17.893],[-13.907,-17.893],[-13.907,19.733],[-2.67,19.733],[-2.67,-.114],[x,-.114]],L,hi-L,0xcbb8a4,.224);
  wide(r,wall,L,hi-L,0xcbb8a4,.224);
  // Two separate approaches, one below the spiral and one on the high street.
  see(r,[[x,-11.277],[x,d-2.44]],L,hi);
  see(r,[[x,d+2.44],[x,-.107]],L,hi);
  r.sideDoor(x,L,d,2.881,2.544,1,'Fine Food','TOWN PLAZA  /  UNIVERSITY TOWN');
  r.panel(1.513,-6.751,30.668,13.383,hi,.287,0xddc8b5,'acoustic');
  r.panel(-2.919,-15.548,21.96,5.338,hi-.005,.267,0xdcc9b3,'acoustic');
  r.panel(-8.311,9.416,11.158,20.417,hi-.008,.271,0xd9c3af,'acoustic');
  for(let [u,v,w,l]of [[1.421,-6.598,30.981,13.118],[-3.444,-15.551,20.85,4.849],[-8.328,9.778,11.269,19.677]])r.floor(u,v,w,l,L+.021,.068,0xae9c8e,'tile');
  for(let j of [0,1,3,4])stall(r,-11.621+j*4.313,-14.27,j,['NOODLES','YONG TAU FOO','MALA HOT POT','FISH SOUP','FIVE GRAINS'][j],1);
  for(let j=0;j<3;j++)stall(r,-.29+j*4.313,-3.221,5+j,['CHICKEN RICE','DRINKS','FRUITS  JUICE'][j],-1);
  stall(r,-8.289,16.791,9,'DESSERTS',-1);
  // Preserve the cross-aisle to the second entrance and a rear seating bay.
  let i=0;
  for(let row=0;row<2;row++)for(let j=0;j<7;j++){
   if(j===2||j===0&&row)continue;
   diningTable(r,-11.59+3.784*j,-11.572+row*3.021,i++,row?[null,'Gavin','','Cecilia',null,null,'JX'][j]:['Mia','','',null,'Rina','Meng'][j])
  }
  for(let j=0;j<5;j++)roundTable(r,[-11.27,-7.61,-3.914,12.228,14.793][j],[-2.208,-2.529,-2.259,-2.422,-2.522][j],j,j===1?'Min':j===3?'Wen':null);
  for(let j=0;j<4;j++){
   diningTable(r,-11.504,1.344+j*3.827,i++,j===1?'Gwen':'');
   diningTable(r,-5.366,1.532+j*3.827,i++,null)
  }
  for(let j of [-1,1])r.round(12.724,L+3.019,d+j*1.472,.028,1.091,0x302c25);
  r.graphic('fine-cut',765,157,(g,w,h)=>{
   g.clearRect(-2,-2,w+4,h+4);g.fillStyle='#ffe59b';g.shadowColor='#592d14';g.shadowBlur=4;g.shadowOffsetY=7;g.shadowOffsetX=4;
   g.textAlign='center';g.textBaseline='middle';g.font='bold 136px Georgia';g.fillText('Fine Food',w*.5,h*.5,w-9)
  },12.783,L+2.569,d,3.929,.786,PI/2);
  r.npcAt('tpFruit',8.692,L+.019,-1.715,0,'walker','May','果汁档店员');
  r.npcAt('tpQueue',5.734,L+.021,-4.368,PI-.17,'hiker','Lucas','排队买饮料的同学');
  r.npcAt('tpTea',-7.09,L+.018,-15.67,PI,'hiker','Kay','档口店员');
  r.npcAt('tpOrder',-6.498,L+.019,-13.457,.3,'walker','Jue','点餐的同学')
 }
 const SX=-10.657,SZ=-25.201;
 function corkscrew(s,r){
  const inside=1.714,outside=4.066,first=-PI/3,last=1.5*PI,n=36;
  const xy=(a,d)=>[SX+Math.cos(a)*d,SZ+Math.sin(a)*d];
  const pt=(a,d,h)=>[SX+Math.cos(a)*d,h,SZ+Math.sin(a)*d];
  const bal=[0x617372,0x435859];
  for(let i=0;i<n;i++){
   const u=lerp(first,last,i/n),v=lerp(first,last,(i+1)/n);
   const y=L+(B-L)*i/n,h=L+(B-L)*(i+1)/n;
   const wedge=[xy(u,inside),xy(u,outside),xy(v,outside),xy(v,inside)];
   plate(s,wedge,[],h,.239,0xb6b0a2,0xe5e6dc,ash,false);
   const path=wedge.map(([x,z])=>s.pt(x,z));
   addShape(path,Y+h-.289,Y+h,(x,z)=>{
    const [X,Z]=here(x,z);
    let a=Math.atan2(Z-SZ,X-SX);
    if(a<first-.001)a+=tau;
    return Y+lerp(y,h,clamp((a-u)/(v-u)+.424,0,1))
   });
   r.beam(pt(u,inside,h+.008),pt(u,outside,h+.008),.025,0x514d42);
   for(let k of [0,1]){
    const radius=k?outside:inside;
    for(let j of [.173,.373,.567,.758,1.039])r.beam(pt(u,radius,y+j),pt(v,radius,h+j),j===1.039?.076:.029,j===1.039?0x8a5935:bal[k]);
    if(i%2===0)r.beam(pt(u,radius,y-.037),pt(u,radius,y+1.045),.059,iron);
    r.beam(pt(u,radius,y-.09),pt(v,radius,h-.09),.171,porcelain);
    const [x,z]=xy((u+v)*.5,radius);
    r.hit(x,y-.064,z,.105,1.116,radius*(v-u)+.022,false,(u+v)*.5)
   }
  }
  // A fan-shaped landing fills the gap between the final tread and
  // circular void. Leave a clear exit out to the seminar-room balcony.
  const apron=[xy(last,inside-.008),xy(last,4.526)];
  for(let i=1;i<=12;i++)apron.push(xy(last+i*.097,4.526));
  apron.push(xy(last+1.164,inside-.008));
  for(let i=11;i>=1;i--)apron.push(xy(last+i*.097,inside-.008));
  plate(s,apron,[],B,.26,0xc4bfb2,ash,white);
  const rim=[xy(last,inside),xy(last+.56,inside),xy(last+1.164,inside),xy(last+1.164,4.463)];
  for(let i=1;i<=37;i++)rim.push(xy(last+1.164+i*(tau-1.164)/37,4.463));
  rim.push(xy(last,outside));
  rail(r,rim,B);
  for(let d of [inside,outside])r.round(...pt(last,d,B+.541),.051,1.081,iron);
  r.part('disk',SX,L+.041,SZ,1.335,.079,1.335,0x81776a);
  r.part('disk',SX,L+.095,SZ,1.214,.048,1.214,0x5b5b51);
  r.round(SX,(C+L)/2,SZ,.244,C-L,porcelain);
  for(let i=0;i<7;i++){
   const a=i*2.399,x=SX+Math.cos(a)*.881,z=SZ+Math.sin(a)*.881,h=C-2.16-i*.738;
   r.round(x,(h+C)/2,z,.014,C-h,ink);
   r.part('shade',x,h,z,.284,.341,.284,0xb5804f);
   r.lamp(x,h-.177,z,.345,.029,.349)
  }
  r.hit(SX,L,SZ,2.446,1.326,2.451)
 }
 function seminar(r,x,z,a,n,pitch,d,inside=false){
  const c=Math.cos(a),s=Math.sin(a);
  const m=(u,v)=>[x+c*u-s*v,z+s*u+c*v];
  const wall=(u,v,w,l,col,solid=true)=>{
   const [X,Z]=m(u,v);
   r.box(X,B+1.968,Z,w,3.936,l,col,-a);
   if(solid)r.hit(X,B,Z,w,3.932,l,false,a)
  };
  const hi=C-.407,lo=B;
  wall(0,-d/2,pitch,.14,0xc1c5b5);
  wall(pitch/2,0,.147,d,porcelain);
  if(n===1||n===9)wall(-pitch/2,0,.155,d,0xc2c3b7);
  const span=pitch*.496;
  const l=m(-span,d/2),b=m(-1.172,d/2),t=m(1.172,d/2),e=m(span,d/2);
  see(r,[l,b],B,hi,1.135);see(r,[t,e],B,hi,1.135);
  wide(r,[l,b],B+.491,1.122,0xabbebe,.064,false);
  wide(r,[t,e],B+.491,1.122,0xabbebe,.064,false);
  const [u,v]=m(0,d/2+.024);
  if(!inside)see(r,[b,t],B,hi,1.16);
  else{
   const [u,v]=m(0,d/2);
   r.box(u,B+3.098,v,2.345,1.633,.187,white,-a)
  }
  for(let k of [-1,1])wall(k*1.156,d/2,.113,.207,steel);
  const [px,pz]=m(0,d/2+.157);
  r.print.sign('SR '+n,px,B+2.596,pz,1.61,.523,-a,'#283d4b','#f7e3bf','TOWN PLAZA');
  const [ux,uz]=m(0,-d/2+.121);
  r.box(ux,B+1.847,uz,4.55,1.832,.11,0xf5f3e9,-a);
  for(let j=0;j<2;j++)for(let k of [-1,1]){
   let [U,V]=m(1.819*k,j*1.916-1.512);
   r.wood(U,B+.744,V,2.284,.057,.652,0xd3b986,-a);
   r.hit(U,B,V,2.267,.811,1.295,false,a);
   for(let v of [-1,1]){
    const [xx,zz]=m(k*1.819+v*.741,j*1.916-1.501);
    const [a1,b1]=m(k*1.819+v*.609,j*1.916-.935);
    r.box(xx,B+.347,zz,.066,.682,.524,ink,-a);
    r.box(a1,B+.417,b1,.459,.088,.469,0x4a747a,-a);
    const [a2,b2]=m(k*1.819+v*.609,j*1.916-.721);
    r.box(a2,B+.637,b2,.424,.394,.077,0x315c68,-a);
    r.round(a1,B+.217,b1,.076,.391,steel);
    if(inside&&j===0&&v===1)r.action(a1,B,b1,1.616,'研讨室入座',()=>Venues.sit(r.v(a1,B+1.213,b1),r.site.angle+a),.15,.29)
   }
  }
  r.lamp(x,C-.497,z,1.161,.053,1.174)
 }
 function balcony(s,r,ring){
  const shaft=[[7.901,2.623],[7.901,6.212],[11.971,6.212],[11.971,2.623]];
  const opening=s.ring(SX,SZ,4.461,48);
  plate(s,ring,[opening,shaft],B,.364,0xb5b2a7,0xdeddd5,0xe2e5df);
  plate(s,ring,[shaft],C,.414,0xacb3aa,0xd4d0c4,0xe2e6e5);
  r.paving(ring,[],L);r.paving(ring,[shaft,opening],B);
  const edge=ring.concat([ring[0]]);
  wide(r,edge,B-.428,.478,0xdcded9,.238,false);
  wide(r,edge,C-.516,.678,0xedece7,.478,false);
  // Floor 2 has an open central gallery. The short side at the SET
  // down point is porcelain-clad, with an inset horizontal window.
  glazing(r,ring,B,C-.344,1.681,0x4d5e5f,i=>i===12||i===13);
  for(let i of [12,13]){
   const a=ring[i],b=ring[i+1];
   for(let [h,H] of [[B,1.118],[B+2.84,1.404]])line(r,a,b,h,H,.531,white,'tile',true);
   see(r,[a,b],B+1.118,B+2.902);
   for(let [u,v]of [[0,.221],[.83,1]]){
    const q=t=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
    line(r,q(u),q(v),B,3.962,.536,white,'tile',true)
   }
   line(r,a,b,B+2.873,.115,.793,ink)
  }
  for(let j=0;j<4;j++)seminar(r,-36.947+j*7.403,-23.364-j*5.089,-.602,1+j,8.984,6.798,j===2);
  for(let j=0;j<5;j++)seminar(r,-23.58+j*6.864,-10.81,PI,5+j,6.873,6.704,j===3);
  // Support/service rooms close the rear of the teaching gallery.
  s.mass([[-23.02,-5.728],[7.552,-5.728],[7.552,7.275],[24.345,7.275],[27.646,18.534],[28.704,31.722],[26.014,39.823],[5.232,35.947],[5.246,23.523],[-10.826,23.523],[-11.528,8.941],[-22.941,8.834]],B,3.849,1,0xbcceca,0xb8bcba,2);
  for(let z of [-5.54,11.521,24.409,35.678]){
   let x=z<0?22.814:z<16?29.981:32.238;
   for(let j=0;j<4;j++){
    r.box(x-j*.581,B+.449,z,.485,.913,.55,0x856244);
    r.box(x-j*.581,B+.944,z,.515,.092,.561,0xdda15b)
   }
  }
  corkscrew(s,r)
 }
 function lowerShops(s,r){
  // The shell to the south tapers into the bus forecourt. All three
  // glazed frontages are set back from the tip, within a common arcade.
  const retail=[[5.352,26.392],[27.946,26.392],[27.946,36.83],[26.314,43.96],[6.667,37.074],[5.352,37.059]];
  see(r,retail);
  wide(r,[retail.at(-1),retail[0]],L,4.745,0x73786c,.249);
  wide(r,[[5.441,33.892],[24.888,33.892],[24.888,26.47]],L,4.741,0x86624b);
  r.wall(15.935,37.334,.163,6.784,L,4.717,ash);
  r.floor(15.223,32.517,19.621,12.111,L+.009,.079,0x726257,'tile');
  for(let z of [28.072,30.91])for(let x of [8.537,11.627,14.717,17.807,20.897,23.987]){
   r.wood(x,L+.75,z,1.084,.084,.891,0x855439);
   for(let k of [-1,1]){
    r.box(x+k*.392,L+.351,z,.059,.69,.663,ink);
    chair(r,x,z+.684*k,k===1?0:PI,0x8c643a,true)
   }
   r.round(x,L+2.99,z,.019,3.756,ink);
   r.part('shade',x,L+2.008,z,.249,.27,.249,0x664632);
   r.lamp(x,L+1.871,z,.23,.058,.225,0xffce77)
  }
  r.print.sign('THE ROYALS',17.621,L+2.97,26.277,3.519,1.035,PI,'#382e26','#f8edd5','B I S T R O');
  r.wood(11.234,L+.572,35.468,6.376,1.077,1.636,0x8c642f);
  r.box(11.234,L+2.443,34.154,8.991,2.349,.251,0x67a021);
  led(r,'subway',11.869,L+2.72,39.091,3.531,.763,-.337,'SUBWAY','#115833','#ffd435');
  for(let j=0;j<3;j++){
   let z=34.868+j*1.492;
   r.box(21.821,L+.764,z,9.714,1.229,.868,0x5b5750);
   for(let k=0;k<3;k++)r.box(21.821,L+.502+.556*k,z,9.751,.055,.966,0xe2ae5a)
  }
  led(r,'cheers',22.123,L+2.929,42.621,2.681,.716,-.337,'Cheers','#fff4d6','#df421d');
  for(let x of [8.262,16.234,23.854]){
   const z=38.414+(x-6.667)*.351;
   r.round(x,L+.332,z,.311,.636,steel);
   r.round(x,L+.689,z,.345,.068,iron)
  }
  for(let j=0;j<3;j++){
   const a=ringPoint(12,j/3),b=ringPoint(12,(j+1)/3);
   line(r,a,b,L+3.736,.112,2.613,0x9caba5,'glass');
   const [x,z]=a;r.round(x,L+2.379,z,.37,4.906,white)
  }
  function ringPoint(i,k){
   const loop=outline(s),a=loop[i],b=loop[i+1];
   return [lerp(a[0],b[0],k),lerp(a[1],b[1],k)]
  }
 }
 function forecourt(s,r){
  const back=[[-42.712,-24.149],[-24.097,-36.88],[-17.193,-25.521],[-16.339,-18.613],[-16.339,-7.928],[-41.75,-6.638]];
  s.mass(back,-2.427,B+2.32,1,0x859798,steel,2);
  wide(r,[back[2],back[3],back[4]],L,4.826,0xded9ca,.413);
  r.box(-16.175,L+1.371,-16.14,.166,2.77,4.948,0x454845);
  r.print.sign('UTown Auditorium 1',-15.988,L+3.112,-16.146,4.814,.664,PI*.5,'#0a4047','#fff6d7');
  for(let j of [-1,1]){
   r.wood(-16.028,L+1.289,-16.14+j*.961,.105,2.589,1.886,0x925f49);
   r.box(-15.919,L+1.251,-16.14+j*.239,.129,.647,.076,0xc2b897)
  }
  // Internal open passage between the auditorium and the curved apron.
  wide(r,[[-16.598,-8.828],[-16.598,10.941]],L,4.944,0xbcbdb4,.448);
  s.mass([[-26.66,-1.761],[-16.781,-1.761],[-16.781,10.796],[-26.66,10.796]],-4.116,B+3.965,1,0xa8afaa,steel);
  // Columns carry the two teaching decks rather than filling the
  // sheltered high street with a solid foundation.
  const cols=[[-21.86,-37.218],[-12.376,-43.664],[-2.769,-37.729],[2.891,-31.462],[9.194,-24.009],[15.883,-16.792],
   [22.261,-7.997],[27.451,.973],[29.77,10.306],[32.636,18.814],[32.877,29.117],[31.056,38.52],[28.981,46.869],
   [-17.13,-30.212],[-1.14,-22.19],[19.54,13.438],[17.259,23.119],[2.732,33.461],[1.607,12.751]];
  for(let [x,z]of cols){
   s.post(x,(L+B)/2-.138,z,.329,B-L-.169,0xe7e5dc);
   r.round(x,L+.192,z,.356,.399,steel);
   r.round(x,B-.461,z,.423,.257,ash);
   r.shade(x,L,z,.853,.824,.739,.896)
  }
  for(let i=1;i<13;i++){
   let [x,z]=cols[i],u=cols[i-1];
   line(r,u,[x,z],B-.743,.396,.52,0xe4e1d7,'stone');
   for(let j of [.237,.691]){
    r.lamp(lerp(u[0],x,j),B-.766,lerp(u[1],z,j),.259,.042,.278,0xffe9b9)
   }
  }
  s.mass([[-2.681,-.098],[7.869,-.098],[7.869,13.877],[15.973,13.877],[15.973,20.421],[-2.681,20.421]],-.124,B-.321,1,0xc0ccc8,steel,2);
  const x=12.072,z=4.421;
  r.wall(8.016,z,.31,4.439,L,12.187,al);
  r.hit(11.755,L,z,.218,3.158,3.899);
  for(let k of [-1,1])r.wall(9.922,z+k*1.985,4.123,.263,L,12.187,al);
  r.panel(x+.104,z,.149,4.009,L+3.313,8.826,0xc7c6bd);
  new GalleryLift(r,x,z,-PI/2,'CREATE',['Plaza','Sky Garden'],[L,12.403],[3.26,3.191],[-.673,-.116]);
  r.buttonSign('Sky Garden','CREATE   /   LIFT',12.594,L+2.796,6.771,1.882,.671,PI/2);
  lowerShops(s,r)
 }
 function canteenTrim(r){
  // Lower casework, warm glass food display and a lit chiller next to
  // the fruit stall. The menu panels are indicative, with no price list.
  for(let row=0;row<3;row++){
   let y=L+.169+row*.345;
   r.box(10.114,y,-3.381,1.332,.037,.919,0xb6b9ab);
   r.lamp(10.114,y+.043,-3.824,1.312,.048,.037,0xffe6b3);
   for(let j=0;j<7;j++){
    const u=9.564+.183*j;
    r.round(u,y+.167,-3.589,.071,.263,[0xd6b948,0x992728,0xa6252a,0x397468,0xcd6341,0xc0c481,0xb94328][(row*2+j)%7]);
    r.round(u,y+.169,-3.589,.074,.086,0xece4c8);
    r.round(u,y+.301,-3.589,.067,.026,0xd9d3bd)
   }
  }
  r.part('glass',10.116,L+.574,-3.837,1.329,1.089,.024,0xafd6dd);
  for(let k of [-1,1])r.box(10.114+k*.673,L+.629,-3.582,.055,1.196,.661,0x47352a);
  r.wood(10.361,L+.756,-2.451,.881,1.473,1.633,0xb27d4f);
  for(let j=0;j<5;j++)for(let k=0;k<3;k++){
   const x=10.544+k*.078,z=-1.899-j*.287;
   r.round(x,L+1.561,z,.091,.131,[0x749339,0xd88633,0xd2c143][(j+k)%3])
  }
  for(let j=0;j<3;j++){
   const z=-12.837+8.602*j;
   r.wood(-13.733,L+1.631,z,.101,3.332,8.638,0x956b4c);
   for(let i=0;i<12;i++)r.wood(-13.634,L+1.61,z-4.144+i*.724,.087,3.227,.048,0x563523);
   r.box(-13.526,L+1.973,z,.128,1.367,4.325,0x322f27);
   r.graphic('foodwall'+j,405,142,(g,w,h)=>{
    g.fillStyle=['#557359','#a5452d','#4f6160'][j];g.fillRect(-2,-2,w+4,h+4);
    g.strokeStyle='#ffecd7';g.lineWidth=3;
    g.beginPath();g.arc(70,63,46,0,PI);g.lineTo(116,63);g.stroke();
    for(let k of [-1,0,1]){let x=73+k*19;g.beginPath();g.moveTo(x,51);g.bezierCurveTo(x+9,42,x-17,35,x,22);g.stroke()}
    g.fillStyle='#fff2d7';g.font='bold 33px Georgia';g.fillText(['University Town','Fine Food','Tray Return'][j],141,71,246);
    g.font='14px Arial';g.fillText('N U S    /    T O W N   P L A Z A',142,103)
   },-13.457,L+1.971,z,4.169,1.235,PI*.5)
  }
  r.wall(-13.138,12.392,1.147,6.598,L,1.009,0x484a44);
  for(let k=0;k<7;k++)r.box(-13.123,L+1.038+.049*k,13.107,.764,.037,.572,0xa66d42);
  r.wood(12.791,L+.709,-.334,8.123,1.292,.185,0x946d56);
  for(let i=0;i<3;i++)r.print.sign(['FRUIT','DRINKS','JUICES'][i],10.917+i*1.738,L+1.925,-.377,1.209,.708,PI,['#71895d','#905533','#a24733'][i],'#fff8e8','FINE FOOD');
  r.npcAt('tpWalk',8.344,L+.019,-4.613,PI-.219,'hiker','Adi','等朋友的同学');
  r.npcAt('tpWait',-1.562,L+.019,-4.422,PI+.213,'walker','Alice','来买午餐的同学');
  r.npcAt('tpRice',4.103,L+.019,-15.771,PI,'walker','Terry','档口店员')
 }
 // Across the spine the two courts are offset. Fit the terrace floor
 // around the curved podium. The Grade A utility wings behind the shops
 // stay on the natural bank above CREATE Way.
 const street=[[30.806,50.54],[34.32,38.83],[35.55,25.45],[33.57,13.03],[30.2,2.66],[20.3,-15.19],[15.25,-21.81],[4.2,-34.75],
  [-1.47,-40.53],[9.69,-47.54],[12.828,-41.683],[20.573,-37.202],[29.015,-37.306],[29.063,-45.96],[47.441,-46.844],[49.578,-32.672],
  [65.196,-34.282],[67.338,-1.965],[77.367,-2.564],[77.733,41.441],[52.813,37.138],[49.916,41.271],[46.618,47.983],[41.994,54.353]];
 const bowls=[[20.62,-27.31],[24.935,-23.832],[28.216,-20.972],[31.786,-17.61],[33.607,-14.515],[36.115,-9.695],[40.72,1.171],[42.476,5.864],[48.641,17.641],[48.886,20.163],[49.073,23.727],[50.521,29.165]];
 const saplings=[[18.391,-30.44],[25.918,-27.399],[30.643,-21.919],[34.343,-17.101],[39.482,-3.608],[40.622,4.025],[51.941,3.011],[62.323,2.191],[45.998,19.374],[47.963,29.246]];
 const palms=[[51.742,11.208],[65.042,12.231],[41.752,-22.2],[55.487,-24.12]];
 function outdoorTrees(add,rows){
  for(let j=0;j<saplings.length;j++){
   const [u,v]=saplings[j],x=X+u*c-v*sn,z=Z+v*c+u*sn,h=4.801+.787*Math.cos(j*1.181),w=2.184+.224*Math.sin(j*1.33);
   Planting.add(rows,x,Y+L,z,Y+L,1,h*8.326,h,w,1.669*j)
  }
  for(let j=0;j<palms.length;j++){
   const [u,v]=palms[j];
   add(X+u*c-v*sn,Z+u*sn+v*c,72+9*Math.sin(j*1.89),2,Y+L)
  }
 }
 function foliage(k,s){
  const fern=(u,y,v,w,h,d,j,a=0)=>{
   let [x,z]=s.pt(u,v);
   k.garden.add('fern',x,Y+y,z,w,h,d,[0x8ba648,0x8faa42,0x80aa31,0x6c9736][j%4],a+1.717*j)
  };
  for(let j=0;j<bowls.length;j++){
   let [x,z]=bowls[j];
   fern(x,.642,z,1.814,.673,1.735,j);
   for(let i=0;i<6;i++)fern(x+.464*Math.cos(i*1.047),.571,z+.447*Math.sin(i*1.047),.869,.623,.745,j+i)
  }
  const lab=k.site(-129.6,-675.3,-.448),south=k.site(-129.6,-675.3,-.107);
  for(let [t,u,x,v]of [[lab,-51.2,-34.618,-33.994],[lab,-42.992,-22.85,-2.608],[south,-27.219,-11.086,20.739]]){
   const n=Math.ceil(x-u);
   for(let i=0;i<n;i++){
    const [X,Z]=t.pt(lerp(u,x,(i+.5)/n),v);
    k.garden.add('fern',X,Y+B+.048,Z,1.516,1.012,1.691,[0x689537,0x77a239,0x91b73e][i%3],i*2.474)
   }
  }
  for(let i=0;i<26;i++){
   let x=8.273+.962*i,z=-28.13+1.222*i;
   if(x>16.289)break;
   fern(x,.607,z,1.28,.77,1.364,i)
  }
 }
 function banner(r,x,z,id,a){
  const c=Math.cos(a),s=Math.sin(a),x1=x+c*.501,z1=z-s*.501;
  r.round(x,L+2.553,z,.053,5.163,ink);
  r.round(x,L+.143,z,.161,.278,steel);
  for(let h of [2.25,5.04])r.box(x1,L+h,z1,1.127,.057,.061,iron,a);
  for(let j=0;j<2;j++){
   r.graphic('ut-banner'+id,131,399,(g,w,h)=>{
    g.fillStyle=['#a94435','#144483','#da6926','#03585b'][id];
    g.fillRect(-2,-2,w+4,h+4);
    g.fillStyle='#f3deaf';g.fillRect(10,17,w-20,2);
    g.font='bold 31px Georgia';g.textAlign='center';g.fillText('NUS',w*.5,55);
    g.strokeStyle='#fff2ba99';g.lineWidth=2;
    for(let i=0;i<18;i++){
     const y=136+i*9;
     g.beginPath();g.moveTo(0,y);g.bezierCurveTo(62,y-99,73,y+101,138,y-32);g.stroke()
    }
    g.save();g.translate(51,359);g.rotate(-PI/2);g.fillStyle='#fef2cb';g.textAlign='left';g.font='bold 41px Arial';g.fillText(['CREATE','UTown','Explore','Connect'][id],0,0,216);g.restore()
   },x1+s*(j?.033:-.033),L+3.657,z1+c*(j?.033:-.033),.961,2.745,a+(j?0:PI))
  }
  r.hit(x,L,z,.153,5.101,.153)
 }
 class Patio extends Arcade{
  recipe(){return 'town-patio'}
  illuminate(k){return super.illuminate(k).replace('float cafe=(1.','float cafe=.18*(1.')}
 }
 function court(s){
  const r=new Patio(s,'CREATE · Water courts',197,43.34,-2.955,L);
  const H=L-.027;
  plate(s,street,[],H,.371,0xa49e94,0x867e6f,0xc8bfa9);
  r.paving(street,[],H);
  const jets=[];
  for(let [j,b]of [flume,rill,...channels].entries()){
   const poly=[...b,b[0]];
   wide(r,poly,H,j<2?.219:.147,0x595d57,j<2?.375:.164,true);
   wide(r,poly,j<2?.397:.319,.052,0x969488,j<2?.413:.18,false);
   // Walkers can sit at an edge but cannot walk across the pool.
   if(j>=2&&b[0][1]>32&&b[0][1]<38){
    const cut=(a,d)=>[lerp(a[0],d[0],(a[1]-16.694)/(a[1]-d[1])),16.694];
    recordPrism(s,[b[0],cut(b[0],b[1]),cut(b[3],b[2]),b[3]],H-.111,.921);
    // Short timber crossing from the plaza to the outdoor dining side.
    r.floor(45.236,14.626,4.808,4.161,.403,.218,0x8b745b,'wood');
    for(let v=0;v<21;v++)r.box(42.989+v*.224,.408,14.626,.012,.012,4.095,0x5e5040);
    for(let k of [-1,1])r.box(45.223+k*2.544,.23,14.663,.344,.178,4.028,0xad9e89);
    for(let v of [12.716,16.589])r.lamp(45.192,.408,v,3.953,.012,.041,0xffebb1)
   }else recordPrism(s,b,H-.111,.921);
   if(j>1)continue;
   for(let i=0;i<6;i++){
    const x=(j?36.738:46.398)+4.819*i,z=j?-23.661-.479*i:8.737+.306*i;
    jets.push([x,z,i*7+j]);
    s.band(x,z,.162,.139,.253,.302,steel,18);
    s.band(x,z,.072,.024,.294,.538+.217*Math.cos(i*2.476),0xd5ebe8,9)
   }
  }
  ReflectionCourt.jetMist(s,jets,pond,.492);
  for(let [i,[x,z]] of palms.entries()){
   r.part('disk',x,.345,z,.692,.267,.692,0x595956);
   r.part('disk',x,.48,z,.758,.13,.758,0xaeaaa3);
   r.part('disk',x,.535,z,.435,.037,.435,0x655945)
  }
  // Shallow cast-stone bowls, perforated tree grates and timber anchors.
  for(let [x,z]of bowls){
   r.part('bowl',x,.411,z,1.111,.41,1.111,0xb5b4a6);
   r.part('disk',x,.609,z,1.132,.072,1.132,0xd0cfc1);
   r.part('disk',x,.627,z,.726,.049,.726,0x5a5340);
   r.shade(x,L,z,1.212,1.211,.642,.663);
   r.hit(x,H,z,1.66,.704,1.612)
  }
  for(let [i,[x,z]]of saplings.entries()){
   r.part('disk',x,H+.018,z,.966,.034,.966,0x595953);
   for(let j=0;j<24;j++){
    let a=tau*j/24;
    r.box(x+.573*Math.cos(a),H+.037,z+.573*Math.sin(a),.694,.018,.027,0x3d3d3a,-a)
   }
   if(i>6)continue;
   for(let j=0;j<3;j++){
    let a=tau*j/3;
    r.beam([x+.72*Math.cos(a),H,z+.72*Math.sin(a)],[x,H+2.081,z],.055,0x7e6046,'wood')
   }
   r.round(x,H+1.981,z,.119,.198,ink)
  }
  for(let j=0;j<5;j++){
   const x=[16.014,26.556,34.614,39.396,43.728][j],z=[-32.955,-19.363,-6.82,6.844,21.432][j];
   banner(r,x,z,j%4,.72-.107*j);
   r.box(x+.671,L+.216,z+1.066,1.877,.439,.462,0x898478,-.87);
   r.wood(x+.671,L+.463,z+1.067,1.872,.07,.498,0xa9754f,-.87);
   r.hit(x+.671,L,z+1.066,1.891,.631,.499,false,.87)
  }
  for(let j=0;j<3;j++){
   let x=48.267+7.8*j,z=4.346-.198*j;
   r.box(x,H+.272,z,3.256,.534,.813,0x666963,.026);
   r.wood(x,H+.539,z,3.198,.061,.761,0x857154,.026);
   r.hit(x,H,z,3.291,.654,.824,false,-.026);
   r.action(x,H,z-.456,1.707,'水庭边入座',()=>Venues.sit(r.v(x,H+1.32,z-.098),s.angle-.026,true))
  }
  r.npcAt('tpUtown',35.919,H,7.086,1.354,'walker','Deb','广场上的同学');
  r.npcAt('tpFount',52.957,H,3.758,PI*.944,'hiker','Kai','水庭边休息的同学');
  r.npcAt('tpGdns',22.151,H,-22.729,.376,'hiker','Hana','广场上的同学');
  r.finish()
 }
 function supper(r,x,z,face,info,id){
  // Low table and two steel rope chairs under the eaves.
  const C=Math.cos(face),S=Math.sin(face),make=(u,v)=>[x+C*u-S*v,z+S*u+C*v];
  const p=(u,h,v,w,H,d,col)=>{const [U,V]=make(u,v);r.box(U,L+h,V,w,H,d,col,-face)};
  for(let k of [-1,1])for(let i of [-1,1])p(.367*k,.242,.279*i,.029,.451,.033,ink);
  p(0,.46,0,.853,.067,.698,0xa76639);
  p(0,.397,0,.885,.057,.731,0x453a2b);
  r.shade(x,L,z,1.648,1.074,.738,.453);
  for(let k of [-1,1]){
   p(.91*k,.366,0,.633,.079,.844,0x2c3230);
   p(.904*k,.431,0,.63,.114,.782,0x9c9e3e);
   p(1.267*k,.739,0,.04,.049,.889,ink);
   for(let i of [-1,1]){
    p(1.217*k,.399,i*.422,.039,.741,.041,0x313734);
    p(.616*k,.29,i*.422,.037,.588,.04,0x343a39);
    p(.914*k,.602,i*.423,.642,.046,.035,ink)
   }
   for(let j=0;j<17;j++){
    const v=j*.049-.388;
    let [u1,v1]=make(1.189*k,v+.007),[u2,v2]=make(1.25*k,v);
    r.beam([u1,L+.347,v1],[u2,L+.738,v2],.015,ink)
   }
   const [u,v]=make(.916*k,0);
   if(k===1&&info)r.diner('ud'+id,u,v,face-PI/2,info);
   else if(k===-1)r.action(u,L,v,1.271,'水庭露台入座',()=>Venues.sit(r.v(u,L+1.198,v),r.site.angle+face+PI/2),.282,.261)
  }
  r.hit(x,L,z,2.512,.764,.818,false,face);
  const [u,v]=make(.255,-.147);
  EducationCentre.cup(r,u,L+.502,v,id%2===0)
 }
 function pendant(r,x,z,height,pale=false){
  r.round(x,(B+height)/2-.13,z,.012,B-height-.163,ink);
  r.part('shade',x,height,z,.251,.18,.251,pale?0xecd398:0x824929);
  r.lamp(x,height-.102,z,.321,.047,.311,0xffdf92);
  r.round(x,height+.116,z,.046,.16,iron)
 }
 function litWindows(r,x,z,d,w,a,type){
  const C=Math.cos(a),S=Math.sin(a),along=(u,v)=>[x+u*C-v*S,z+u*S+v*C];
  const p=(u,y,v,w,h,d,c,key='stone')=>{const [U,V]=along(u,v);r.part(key,U,L+y,V,w,h,d,c,-a)};
  const span=w/1.778,n=Math.round(span);
  p(0,2.048,0,w,4.138,.042,0xa8c1bd,'glass');
  r.hit(x,L,z,w,4.29,.066,false,a);
  for(let i=0;i<=n;i++){
   let u=w*(i/n-.5);
   p(u,2.281,0,.067,4.596,.154,0x3e4039)
  }
  p(0,3.058,0,w,.081,.134,0x474944);
  p(0,.127,0,w,.242,.126,0x515b54);
  p(0,4.39,0,w,.506,.174,0x4b4338);
  for(let j=0;j<5;j++)p(0,4.169+j*.099,.095,w,.033,.098,0x9e886e);
  for(let dir of [-1,1]){
   const u=(w/2-.25)*dir;
   p(u,1.524,-.178,.101,3.074,.137,0x514640);
   if(d>.2)p(u,2.268,-d*.5,.168,4.383,d,0xb99675,'wood')
  }
  let [tx,tz]=along(0,.129);
  if(type===1){
   r.print.sign("H W A N G'S",tx,L+2.479,tz,1.569,.853,-a,'#dfceac','#652819','KOREAN RESTAURANT');
   for(let j=1;j<44;j++){
    const u=w*(j/44-.5),h=1.546+.454*Math.sin(j*4.4);
    p(u,h*.527,.094,.04,h,.018,0xebe0ce);
    p(u+.069,.924+.389*Math.sin(j*.579),.099,.194,.042,.021,0xdabda2)
   }
  }else if(type===0){
   r.graphic('italian',429,132,(g,W,H)=>{
    g.fillStyle='#302d2c';g.fillRect(-2,-2,W+4,H+4);
    g.textAlign='left';g.font='bold 91px Georgia';g.fillStyle='#65d2ad';g.fillText('Sa',45,82);
    g.fillStyle='#fffbea';g.fillText('po',157,82);g.fillStyle='#ec4554';g.fillText('re',268,82);
    g.font='22px Segoe UI';g.fillStyle='#fcf5da';g.fillText('I t a l i a n    R e s t a u r a n t',62,114)
   },tx,L+3.454,tz,2.719,.845,-a);
   for(let j of [-1,1]){
    p(j*1.151,1.45,.149,.117,2.867,.119,0x86857c);
    p(j*.105,1.13,.136,.043,.98,.067,0xbdb9ad)
   }
  }
 }
 function bay(r,x0,x1,z0,z1,type){
  const w=x1-x0,d=z1-z0,x=(x0+x1)/2,z=(z0+z1)/2;
  const front=type===2?z0-.194:type===1?z1+.292:z1+.227;
  const score=type===1?0x936344:0x76665c;
  r.floor(x,z,w,d,L+.008,.116,score,type===0?'pavers':'wood');
  litWindows(r,x0,z,0,d,PI*.5,type);
  litWindows(r,x,z0,0,w,0,type===2?-1:2);
  litWindows(r,x,z1,0,w,PI,type===2?-1:2);
  r.wall(x1-.179,z,.237,d,L,4.396,0xad8c60,'wood');
  r.box(x1-.376,L+2.533,z,.148,3.187,d-.455,0xb48b62);
  r.wood(x1-2.611,L+.537,z,.774,1.047,d-.69,0x735545);
  r.box(x1-2.611,L+1.037,z,.877,.084,d-.677,0xcabfa5);
  for(let j=0;j<7;j++){
   const q=z0+.882+(d-1.75)*j/6;
   r.box(x1-.657,L+2.381,q,.447,1.486,.742,j%3?0x716355:0x71513e);
   r.lamp(x1-1.11,L+3.307,q,.132,.132,.938,0xffcc8b);
   for(let k of [0,1]){
    r.wood(x1-1.015,L+1.921+.639*k,q,.669,.053,1.397,0x453326);
    for(let v of [-1,0,1]){
     r.round(x1-1.166,L+2.101+.639*k,q+.317*v,.083,.324,[0x585c3d,0x81653f,0x4a4738][(j+v+4)%3]);
     r.round(x1-1.166,L+2.278+.639*k,q+.317*v,.041,.112,0x493933)
    }
   }
   r.round(x1-3.883,L+.39,q,.048,.752,0x453b32);
   r.round(x1-3.883,L+.788,q,.246,.06,0x975f39)
  }
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   const u=x0+2.178+i*3.004,v=z0+2.035+j*(d-4.052)*.51;
   if(u>x1-4.8)continue;
   pendant(r,u,v,2.482+.16*Math.sin(j*.282),type===2);
   r.wood(u,L+.773,v,1.061,.061,.747,0xb0804a);
   r.round(u,L+.373,v,.083,.746,ink);
   for(let k of [-1,1])chair(r,u,v+k*.684,k>0?0:PI,type===1?ink:0x614636,true);
   if((i+j)%2===0)EducationCentre.cup(r,u+.32,L+.805,v,true)
  }
  // Aluminium jambs, exposed timber soffit and a planted sill above the
  // walk. Use the bar's own orientation, including the splayed south wing.
  const a=type===2?-1:1,p=front+a*.156;
  r.box(x,B-.492,p,w+4.732,.423,1.494,0xd6d3c7);
  r.box(x,B-.184,p+a*.504,w+4.938,.382,.57,0xcdccc2);
  r.box(x,B+.026,p+a*.458,w+4.81,.042,.415,0x685b4b);
  for(let i=0;i<6;i++){
   r.lamp(x0+.804+i*w*.174,B-.779,p-a*.324,.153,.044,.141,0xffdfa8)
  }
  if(type!==2){
   let X=x0-1.475;
   const l=type===1?1:0;
   for(let j of [-1,1]){
    const v=z+j*3.324;
    diningTable(r,X,v,44+l*2+(j===1?1:0),j===1?['Kim','Mae'][l]:null,true,true);
    r.box(X+.694,L+1.19,v,.144,2.311,.081,ink)
   }
   r.box(X-.421,L+.525,z,.058,.87,.078,steel);
   r.box(X-.463,L+1.019,z,.098,.588,.581,0x43413a);
   r.print.sign(l?'HWANG':'Sapore',X-.518,L+1.03,z,.518,.468,-PI/2,'#433d32','#ede6cd','M E N U')
  }
 }
 function izakaya(s){
  const r=new Arcade(s,'CREATE · Udon Don Bar',196,-17.477,30.267,L);
  bay(r,-23.105,-10.922,27.99,40.621,2);
  // Projecting tongue-and-groove panels with contrasting recessed joints.
  r.panel(-19.167,26.136,16.993,10.993,B-.731,.385,0xb8794c,'wood');
  r.box(-19.195,B-.411,20.711,17.015,.587,.337,0xa6aba3);
  r.box(-19.179,B-.154,20.756,16.937,.373,.461,0xc1c1bb);
  r.box(-19.179,B+.013,20.771,16.912,.067,.437,0x594934);
  for(let j=0;j<12;j++)r.box(-27.011+j*1.407,B-.732,26.123,.019,.019,10.994,0x64452e);
  for(let j=0;j<6;j++)r.box(-19.08,B-.742,21.301+j*1.969,16.412,.022,.022,0x704932);
  for(let j=0;j<5;j++)for(let k of [22.387,26.439]){
   const x=-24.903+j*3.099;
   r.round(x,B-.783,k,.131,.047,0x635542);
   r.lamp(x,B-.811,k,.109,.017,.11,0xffeec1)
  }
  for(let j=0;j<4;j++){
   let z=29.203+j*2.979;
   supper(r,-25.668,z,.041*Math.sin(j+.81),j===1?'Rey':'',j)
  }
  for(let i=0;i<3;i++)for(let j=0;j<2;j++){
   let x=-22.327+i*3.649,z=22.109+j*1.894;
   supper(r,x,z,.041*Math.sin(j+i),i===1&&j===1?'Hui':'',5+2*i+j)
  }
  // High rail and stools looking into the open kitchen.
  r.wood(-18.302,L+1.088,27.259,8.29,.093,.687,0x80533a);
  for(let i=0;i<7;i++){
   let x=-22.008+i*1.207;
   r.round(x,L+.4,26.552,.041,.786,ink);
   r.round(x,L+.798,26.552,.254,.072,0x70533e);
   r.round(x,L+.07,26.552,.246,.092,ink);
   pendant(r,x,29.416,L+2.861,true)
  }
  r.hit(-18.302,L,26.981,8.276,1.11,1.384);
  r.print.sign('UDON DON BAR',-18.351,L+3.513,27.897,5.331,.845,PI,'#422e1f','#ffe8be','う ど ん     丼    バ ー');
  r.npcAt('tpUdonChef',-13.131,L,30.733,2.103,'walker','Kyo','餐厅店员');
  r.npcAt('tpBar',-17.965,L,25.52,PI,'hiker','Mel','外带午餐的同学');
  r.finish()
 }
 function podium(s){
  const ring=outline(s),r=new Arcade(s,'Town Plaza · Fine Food',247,.841,-4.662,L);
  plate(s,ring,[],L,.281,0xc4c1b7,0x85867f,0x9c9e98);
  s.belt(ring,ring,-6.536,L-.224,0x9a988f);
  r.print.cutLetters=true;
  balcony(s,r,ring);forecourt(s,r);fineFood(r);canteenTrim(r);
  r.finish();court(s)
 }
 function shops(s,third){
  const r=new Arcade(s,'CREATE · Sapore & Hwang',206,-37.869,-22.622,L);
  bay(r,-49.407,-36.57,-47.653,-34.835,0);
  bay(r,-41.094,-24.872,-16.652,-3.514,1);
  r.finish();
  izakaya(third)
 }
 return {tower,east,level,planting,pond,outdoorTrees}
})();
