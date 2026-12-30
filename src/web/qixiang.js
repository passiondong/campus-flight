'use strict';
// The basins and paths are local map geometry. The timber overlooks,
// handrails and benches interpret the broad curves in the campus photographs.
const Qixiang=(()=>{
 const arcs=[
  {x:-184,z:746,inner:21.50,outer:28.58,start:-2.36,stops:[.14,.42,.647,.87],name:'西岸'},
  {x:-213,z:570,inner:34.69,outer:41.88,start:.018,stops:[.146,.337,.615,.834],name:'北岸'}
 ];
 const level=10.252,floor=10.456;
 function align(d){
  if(d.k!=='nwpu')return;
  const shape=d.areas.find(a=>a[4]==='启翔湖')?.[1];
  if(!shape)return;
  // Flatten the surveyed water footprint and the touching grid cells once.
  // An isolated high DEM sample on the south bank used to tilt the mirror.
  const insideLake=[],size=d.g,e=2*d.r/(size-1);
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
   const x=i*e-d.r,z=j*e-d.r;
   if(x< -320||x>306||z<237||z>770)continue;
   if(inside(x,z,shape))insideLake.push(j*size+i)
  }
  for(const p of shape[0]){
   const i=Math.floor((p[0]+d.r)/e),j=Math.floor((p[1]+d.r)/e);
   insideLake.push(j*size+i,(j+1)*size+i,j*size+i+1,(j+1)*size+i+1)
  }
  for(const k of insideLake)d.ht[k]=102;
  const clear=([x,z])=>{
   if(x< -231||x> -82||z<275||z>549)return true;
   const [u,v]=NWPU.local(x,z);
   return !arcs.some(a=>{
    const r=Math.hypot(u-a.x,v-a.z);
    return r>a.inner-2&&r<a.outer+2&&Math.sin(Math.atan2(v-a.z,u-a.x)-a.start)>-.05
   })
  };
  d.trees=d.trees.filter(clear);
  for(const k of ['bush','rocks','benches'])d.gardens[k]=d.gardens[k].filter(clear)
 }
 function build(f){
  const timber=new Batch(),L=ArchitecturalLight,stone=0xa39785,bronze=0x56433d,iron=0x495456;
  const shift={v:(x,y,z)=>[x,y,z]};
  const shades=[0xc4885c,0xc58f64,0xc3936a,0xce9161,0xbd8057,0xb37d5b,0xba855f];
  const paint=ms=>ms.map(([x,y,z])=>[x,z]);
  L.group();
  for(const arc of arcs){
   const {inner,outer,start,stops}=arc,angle=start+NWPU.angle;
   const [cx,cz]=NWPU.world(arc.x,arc.z);
   const point=(t,r,y=0)=>[cx+Math.cos(angle+PI*t)*r,floor+y,cz+Math.sin(angle+PI*t)*r];
   const ground=() =>floor,outerRail=outer-.271;
   const approach=inner-1.974;
   const planks=Math.round(PI*outer/.204),v=(outer-inner)/3.77;
   const ramp=(x,z)=>lerp(10.229,floor,clamp((Math.hypot(x-cx,z-cz)-approach)/(inner-approach),0,1));
   for(let j=0;j<planks;j++){
    const a=j/planks,b=(j+1)/planks,tint=shades[(j*5+Math.floor(j*.351))%7];
    const u=(27*((j*11)%14)+.5)/384,w=(j*.618)%1,h=w+v,k=u+27/384;
    const p=point(a,inner),q=point(b,inner),r=point(b,outer),s=point(a,outer);
    timber.tri(p,q,r,tint,[u,w,k,w,k,h]);timber.tri(p,r,s,tint,[u,w,k,h,u,h])
   }
   const n=Math.round(PI*outer/2.128);
   for(let i=0;i<n;i++){
    const a=i/n,b=(i+1)/n;
    const edge=(ra,rb,ha,hb,col,m=timber)=>{
     const p=point(a,ra,ha),q=point(b,ra,ha),r=point(b,rb,hb),s=point(a,rb,hb);
     m.quad(p,q,r,s,col,.751,1);
     return paint([p,q,r,s])
    };
    edge(outer,outer,.0,-.632,0x805b48);
    edge(outer+.024,outer+.024,-.165,-.25,bronze);
    edge(outer+.063,outer+.063,-.251,-.554,stone);
    const entry=edge(approach,inner,-.227,0,0x97897d);
    addShape(entry,9.81,floor,ramp);
    addShape(paint([point(a,inner-.02),point(b,inner-.02),point(b,outer),point(a,outer)]),9.81,floor,ground);
    addShape(paint([point(a,outerRail-.111),point(b,outerRail-.111),point(b,outerRail+.111),point(a,outerRail+.111)]),floor,floor+1.072);
    for(const [r,h,w,d,c]of [[outer-.112,.04,.219,.084,0x774d37],[outerRail,.113,.047,.061,bronze],
      [outerRail,1.021,.091,.089,bronze],[outerRail,1.091,.122,.068,0x975439]]){
     const p=point(a,r),q=point(b,r);
     f.bar([p[0],p[2]],[q[0],q[2]],floor+h,w,d,c)
    }
    for(let j=1;j<=4;j++){
     const h=.115+j*.176;
     edge(outerRail,outerRail,h+.009,h-.009,0xa99983)
    }
    for(const t of i===0?[a,b]:[b]){
     const tot=Math.round(t*n),lit=tot%4===1;
     const [x,,z]=point(t,outerRail);
     f.post(x,floor+.529,z,.043,1.058,iron);
     f.post(x,floor+.052,z,.094,.112,bronze);
     f.post(x,floor+.157,z,.059,.099,lit?0xffce89:0xb7b1a4);
     if(lit){
      const p=(dt,r,h)=>point(t+dt/(outerRail*PI),r,h);
      L.strip(shift,p(-.06,outerRail-.063,.163),p(.06,outerRail-.063,.163),.096,0xffc164,1.47);
      L.patch((u,v)=>p(1.914*u,outerRail-1.117+v*1.181,.019),0xffa853,.706);
      L.strip(shift,p(-.997,outer+.068,-.127),p(.997,outer+.068,-.127),.084,0xffb966,.982)
     }
    }
   }
   // A pair of real seating positions on each bench. Local -Z looks
   // away from the backrest and out over the water.
   const seats=new RoomKit({x:cx,z:cz,c:1,s:0,angle:0,base:floor},'启翔湖 · '+arc.name+'看台',outer+19,true);
   for(const t of stops){
    const turn=angle+PI*t+PI/2,[x,,z]=point(t,inner+.943),c=Math.cos(turn),s=Math.sin(turn);
    const at=(u,h,v)=>[x+u*c-v*s,floor+h,z+u*s+v*c];
    const box=(u,h,v,w,d,l,col)=>f.box(...at(u,h,v),w,d,l,col,-turn);
    for(let j=0;j<5;j++)box(0,.448,(j-2)*.102,2.158,.058,.088,j===0?0x874b2b:0xa5693d);
    for(let j=0;j<3;j++)box(0,.629+.12*j,.253+.022*j,2.152,.094,.06,0x95603d);
    for(const u of [-.834,.834]){
     box(u,.218,.032,.064,.418,.429,iron);
     box(u,.68,.29,.065,.486,.052,iron);
     box(u,.061,.043,.098,.038,.52,bronze)
    }
    const outline=paint([at(-1.07,0,-.19),at(1.07,0,-.19),at(1.07,0,.297),at(-1.07,0,.297)]);
    addShape(outline,floor+.04,floor+.896);
    for(const side of [-.544,.544]){
     const [u,,v]=at(side,0,-.159);
     seats.action(u-cx,.01,v-cz,1.622,'坐下看湖',()=>Venues.sit(new V(...at(side,1.242,.012)),turn),.016,.231)
    }
    L.patch((u,v)=>at(1.923*u,.028,v*1.318-.29),0xffbf67,.292)
   }
  }
  const m=new T.MeshLambertMaterial({map:ModelSurface.timber(),side:T.DoubleSide,vertexColors:true});
  m.name='启翔湖 · 弧形木栈台';
  timber.build(m,false,false);
  L.finish('启翔湖 · 岸边照明');
  verge()
 }
 function verge(){
  const plants=new GardenKit(),lake=D.areas.find(a=>a[4]==='启翔湖')?.[1],rand=()=>plants.random();
  if(!lake)return;
  const willow=[[-273,593,117],[-261,602,104],[-258,607,87],[-239,618,94],[-164,574,106],
    [-147,560,83],[-134,560,76],[-100,568,109],[-75,577,118],[-35,615,91],
    [-223,737,103],[-217,734,97],[-259,726,97],[-267,698,89],[-166,809,113],[-172,832,94],
    [-128,891,91],[-86,920,109],[33,888,112],[58,860,93],[79,859,93],[180,840,95]];
  for(const [u,v,h]of willow){
   const q=NWPU.world(u,v);
   if(!inside(...q,lake)&&!D.b.some(b=>inside(...q,b.p)))planted.push([...q,h,1,null,true,'willow'])
  }
  const ps=lake[0];
  for(let i=0;i<ps.length;i++){
   const [x,z]=ps[i],[u,v]=ps[(i+1)%ps.length],length=Math.hypot(x-u,z-v);
   if(length<.5)continue;
   const count=Math.max(1,Math.floor(length/.972));
   for(let j=0;j<count;j++){
    const at=(j+.126+rand()*.77)/count,px=lerp(x,u,at),pz=lerp(z,v,at);
    const [a,b]=NWPU.local(px,pz);
    if(arcs.some(k=>Math.hypot(a-k.x,b-k.z)<k.outer+1.84))continue;
    if(Math.sin(.154*px-.22*pz)+rand()*.942<.568)continue;
    const k=rand()*.379+.445;
    for(let c=0;c<2;c++)plants.add('sedge',px+rand()*1.16-.58,level-.118,pz+rand()*1.33-.665,
     .73+.27*rand(),k*(.484+rand()*.811),.663+rand()*.292,c===1?0x758a44:0x879c46,rand()*tau)
   }
  }
  plants.build()
 }
 return {align,build,level}
})();
