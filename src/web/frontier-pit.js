'use strict';
// C4 student commons. Curved lounge bays, slatted oak drum and yellow
// ottomans use a handful of instanced profiles. The games area and the
// seating behind the pictured space are interpreted for walkable scale.
const FrontierPit=(()=>{
 const {white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,
  support,slat,steps,edges,rail,glazing,sign,outer,lift,stair,shaft,roof,top,well,L,H,Y,local}=Frontier;
 const {front,rear,topY}=FrontierUpper;
 const c=[16.927,-13.668],w=2.212,coal=0x24252b,bark=0xb68454,honey=0xe6b278;
 function geometry(k){
  if(k==='frCushion'){
   const g=new T.BoxGeometry(1,1,1,4,4,4),p=g.attributes.position,n=g.attributes.normal;
   const core=new V(),v=new V(),d=new V();
   for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i);
    for(const h of ['x','y','z']){v[h]=Math.sign(v[h])*(Math.abs(v[h])===.25?.36:Math.abs(v[h]));core[h]=clamp(v[h],-.379,.379)}
    d.copy(v).sub(core).normalize();v.copy(core).addScaledVector(d,.121);
    p.setXYZ(i,v.x,v.y,v.z);n.setXYZ(i,d.x,d.y,d.z)
   }
   return g
  }
  if(k!=='frDrum'&&k!=='frPouf')return;
  if(k==='frDrum')return new T.LatheGeometry([[.981,-.5],[1,-.5],[1,.5],[.981,.5],[.981,-.5]].map(([x,y])=>new T.Vector2(x,y)),52,-.946,5.149);
  const a=new T.Shape();
  a.absarc(0,0,1.381,.064,1.503,false);a.absarc(0,0,.758,1.503,.064,true);a.closePath();
  return new T.ExtrudeGeometry(a,{steps:1,depth:.378,bevelEnabled:true,bevelSize:.028,bevelThickness:.029,curveSegments:12,bevelSegments:2}).rotateX(-PI/2)
 }
 function slatted(r){
  const [x,z]=c;
  const pt=(a,d=w)=>[x+d*Math.sin(a),z+d*Math.cos(a)];
  for(let i=0;i<23;i++){
   const y=L+.154+i*.147;
   r.part('frDrum',x,y,z,w,.062,w,[ash,honey,0xffcd91,0xd99d5d][i%4]);
   for(let j=0;j<9;j++){
    let a=-.811+j*.558+(i%3)*.118;
    const [u,b]=pt(a);
    r.box(u,y+.008,b,.361,.108,.078,0xe1e2da,a)
   }
  }
  for(let j=0;j<=20;j++){
   const a=-.946+5.149*j/20,[u,v]=pt(a,w-.023);
   r.round(u,L+1.846,v,.014,3.701,silver);
   if(j===20)continue;
   slat(r,[u,v],pt(a+5.149/20),L,3.346,.017,0xc99c75,'glass',true)
  }
  r.shade(x,L,z,3.487,3.631,.617,.48);
  r.round(x,H-.599,z,2.325,.087,ash);
  r.round(x,H-.66,z,1.845,.057,0x6f4a2d);
  for(let i of [-1,1]){
   let b=z+i*1.325;
   r.wall(x,b,2.051,.721,L,.462,0x804f38,'frCushion');
   r.part('frCushion',x,L+.721,b+.293*i,2.084,.77,.164,0x945f45);
   r.action(x,L,b-i*.532,1.43,'坐进木屏风圆亭',()=>Venues.sit(r.v(x,L+1.243,b),r.site.angle+(i>0?0:PI),true))
  }
  r.round(x,L+.266,z,.059,.472,coal);r.round(x,L+.511,z,.436,.05,white);
  r.hit(x,L,z,.729,.516,.725)
 }
 function table(r,x,z,radius){
  r.round(x,L+.065,z,.227,.045,coal);r.round(x,L+.311,z,.036,.491,coal);
  r.round(x,L+.537,z,radius,.068,0xeae8de);r.hit(x,L,z,1.68*radius,.603,1.68*radius)
 }
 function sun(r,x,z){
  table(r,x,z,.396);
  for(let i=0;i<4;i++){
   const a=PI*.5*i;
   r.part('frPouf',x,L+.069,z,1,1,1,i===2?0xeec116:0xf3cb1a,a);
   for(let j=0;j<5;j++){
    const b=a+.213+j*.282;
    r.hit(x+Math.cos(b)*1.072,L,z-Math.sin(b)*1.072,.63,.489,.331,false,-b)
   }
   const t=a+.788,q=Math.cos(t),p=-Math.sin(t);
   r.action(x+q*1.653,L,z+p*1.653,1.481,'坐上黄色弧形沙发',()=>Venues.sit(r.v(x+q*1.066,L+1.215,z+p*1.066),r.site.angle+Math.atan2(-q,p),true))
  }
 }
 function loungeChair(r,x,z,a,relax=false){
  const cos=Math.cos(a),sin=Math.sin(a),frame=relax?0x6c655f:0x9e643e,leather=relax?0x373130:0x464341;
  const at=(key,u,y,v,w,h,d,c,t=0)=>r.part(key,x+u*cos-v*sin,L+y,z+u*sin+v*cos,w,h,d,c,-a,t);
  at('wood',0,.371,.011,.72,.084,.704,frame,.043);
  at('wood',0,.707,-.333,.74,.732,.077,frame,-.324);
  at('frCushion',0,.711,-.29,.646,.668,.141,leather,-.318);
  at('frCushion',0,.432,0,.685,.108,.636,leather,.066);
  for(let i of [-1,1]){
   at('wood',i*.31,.219,-.202,.045,.447,.078,frame,.41);
   at('wood',i*.289,.217,.221,.046,.459,.085,frame,-.336);
   at('wood',i*.347,.521,.048,.059,.104,.573,frame,.103)
  }
  if(relax){
   for(let i of [-1,1]){
    at('frCushion',i*.108,.306,.584,.303,.253,.614,leather,.384);
    at('frCushion',i*.343,.639,.048,.143,.188,.688,leather,.11)
   }
   at('frCushion',0,1.061,-.448,.61,.422,.186,leather,-.367)
  }
  r.hit(x,L,z,.728,.943,relax?1.152:.778,false,a);
  r.action(x-sin*.389,L,z+cos*.389,1.36,relax?'靠在休息椅上':'坐在木椅上',()=>Venues.sit(r.v(x,L+1.246,z),r.site.angle+a+PI,true),.19)
 }
 function alcoves(r){
  r.wall(18.661,-22.785,21.363,.173,L,topY,ink);
  r.part('frCarpet',18.659,L+.018,-14.757,21.388,.034,16.217,0x878078);
  // Four dark recesses. The running battens continue above the bays.
  for(let i=0;i<4;i++){
   const x=10.922+i*5.113,z=-20.467;
   for(let d of [-1,1]){
    let u=x+2.224*d;
    r.wall(u,z,.304,3.527,L,topY,bark,'wood');
    r.wall(u-d*.163,z-.622,.083,2.243,L,2.863,ink);
    r.lamp(x+d*1.021,L+2.823,z,1.771,.061,.057,0xffe2b4)
   }
   r.wall(x,z,4.518,3.459,L+2.89,topY-2.89,coal);
   r.wall(x,-22.127,4.149,.801,L,.446,0x3e3b38,'frCushion');
   r.part('frCushion',x,L+.698,-22.456,4.244,.728,.209,0x4b4948,0,-.122);
   for(let j of [-1,1]){
    table(r,x+j*.978,-21.192,.401);
    r.action(x+j*.976,L,-21.766,1.544,'坐到休息区卡座',()=>Venues.sit(r.v(x+j*.976,L+1.221,-22.052),r.site.angle+PI,true));
    loungeChair(r,x+j*1.422,-20.255,PI-.445*j)
   }
  }
  for(let k=0;k<143;k++){
   let x=8.042+.1495*k;
   let high=(x<28.357&&Math.abs((x-8.364)%5.113-2.558)<2.047);
   r.wood(x,L+(high?3.364:1.919),-18.644,.076,high?.998:3.839,.141,k%4?0xb2865c:0xc29970)
  }
  for(let j=0;j<14;j++){
   const x=8.763+1.56*j;
   r.box(x,H-.674,-12.532,1.494,.116,11.967,j%2?0x383639:0xe8e3db);
   r.lamp(x,H-.748,-12.514,.059,.053,10.46,0xffe4bf);
   if(j%2===0)for(let k=0;k<5;k++)r.wood(x+.234+.087*k,H-.763,-12.472,.057,.218,11.968,honey)
  }
  // Suspended projector and supply duct.
  r.box(19.239,H-.991,-11.866,.431,.221,.535,stone);
  r.beam([19.288,H-1,-11.589],[19.288,H-1,-11.552],.106,dark,'round');
  r.round(19.219,H-.838,-11.857,.044,.214,dark);
  for(let x of [8.898,27.931])BizFoyer.plant(r,x,L,-17.773,2.271,green)
 }
 function play(r){
  const x=28.967,z=-12.59;
  r.wall(x+.147,z,.117,9.091,L,topY,0x524537,'wood');
  for(let i=0;i<48;i++)r.wood(x+.019,L+1.956,z-4.404+i*.187,.111,3.877,.073,ash);
  r.box(x-.121,L+1.771,z,.181,1.627,2.973,ink);
  r.wall(x-.271,z,.544,4.028,L,.578,0xc7a37f,'wood');
  r.graphic('pitGame',624,336,(g,W,H)=>FrontierMemory.paint(g,W,H),x-.228,L+1.774,z,2.79,1.492,-PI/2);
  for(let d of [-1,1]){
   r.part('frCushion',x-.381,L+.641,z+.347*d,.157,.073,.282,d>0?0xe0ac46:0x567483);
   for(let j of [-1,1])r.round(x-.382,L+.688,z+.347*d+.081*j,.029,.016,ink)
  }
  r.action(x-1.36,L,z,2.23,'开局 · 翻牌找校园',()=>FrontierMemory.open(),-.336,.668);
  for(let j of [0,1,2])loungeChair(r,25.962,z-1.451+j*1.457,-PI*.5+.196*(j-1),true);
  for(let j of [0,1])loungeChair(r,9.126,-12.725-j*2.076,-PI*.5,true)
 }
 function build(s,r){
  alcoves(r);slatted(r);sun(r,21.513,-12.868);
  table(r,17.313,-9.793,.436);
  loungeChair(r,16.311,-9.482,-1.848);
  loungeChair(r,18.479,-9.85,1.365);
  play(r)
 }
 return {build,geometry}
})();
