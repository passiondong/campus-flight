'use strict';
// Public gymnasium interpretation, aligned to the existing surveyed shell.
// +X is the east staircase. The two entrances, cross aisles, seating stairs
// and sprung floor are physically connected. The raised seating is a game layout.
class ArenaHall extends RoomKit{
 constructor(s){
  super(s,'九龙湖体育馆',136);Venues.arena=this;
  this.entryY=6.55;this.floorY=.28;
  this.fixed=0;this.mobile=0;this.seats=[];this.boards=[];this.net=[];
  this.lighting={value:1};
  this.concourse();this.exteriorDoors(s);
  this.tiers();
  this.structure();
  this.court();
  this.finish();
  this.details=this.root.children.filter(o=>o.name.startsWith('室内')||o.userData.bowl);
  this.aisle=[];
  this.contains=p=>Math.hypot(p.x/43.25,(p.z+1.3)/38.2)<1.003&&p.y>-.25&&p.y<27.61;
  this.finishLights()
 }
 // Match the two working glazed doors while the detailed interior is culled.
 // This is a visual proxy. It never participates in pedestrian collision.
 exteriorDoors(s){
  const m=new Batch();
  for(const dir of [-1,1]){
   const pt=(x,y,e)=>s.v(dir*(43.566+e),y,x);
   const panel=(x,y,w,h,e,c)=>{
    const l=x-w*.5,r=l+w,a=y-h*.5,b=a+h;
    m.quad(pt(l,a,e),pt(r,a,e),pt(r,b,e),pt(l,b,e),c)
   };
   panel(0,8.327,8.563,3.61,0,0x273a42);
   for(let j=-3;j<=3;j++)panel(j*.897,7.896,.089,2.764,.04,0xe5ddc7);
   for(let j=-3;j<3;j++){
    panel((j+.5)*.897,8.439,.798,1.367,.021,0x3c5259);
    panel((j+.5)*.897,7.159,.798,.962,.021,0x252f31)
   }
   for(let h of [6.619,7.704,9.205])panel(0,h,5.433,.094,.031,0xdaceb8)
  }
  this.farDoors=m.build(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),false,false);
  this.farDoors.name='九龙湖体育馆 · 东西门玻璃远景'
 }
 onHidden(){this.farDoors.visible=true}
 update(dt,p,inside){
  const close=inside||Math.abs(p.x)<76&&Math.abs(p.z)<24&&p.y<16.2;
  if(this.close!==close){
   this.close=close;
   for(const obj of this.details)obj.visible=close;
   for(const obj of this.seats)obj.visible=close
  }
  this.farDoors.visible=!close;
  this.lighting.value=lights==='night'?1.31:lights==='gold'?1.09:1;
  this.skyPanels.material.color.setScalar(lights==='night'?.119:lights==='gold'?.762:1.27);
  if(typeof Hoops!=='undefined')Hoops.room(dt,p,inside)
 }
 beforeRemove(){
  if(typeof Hoops!=='undefined')Hoops.clear();
  this.mirror?.dispose();this.courtStage?.overrideMaterial.dispose()
 }
 surface(kind){
  if(kind==='seat')kind='stone';
  if(kind==='window')return new T.MeshBasicMaterial({toneMapped:false});
  const m=super.surface(kind);
  if(!['lamp','glass'].includes(kind)){
   m.customProgramCacheKey=()=> 'arena-v2-'+kind;
   m.envMapIntensity=.13
  }
  return m
 }
 illuminate(key){
  return [
   'vec3 hallPos=roomPos;',
   'float aisle=1.-smoothstep(16.,31.,length(hallPos.xz));',
   'float heightZone=smoothstep(5.,22.,hallPos.y);',
   'float lowPool=1.-smoothstep(.2,1.94,hallPos.y);',
   'float skyWindow=smoothstep(26.,39.,length(hallPos.xz))*(1.-insideNight);',
   'float bank=.12*pow(max(0.,cos(hallPos.z*.48)*cos(hallPos.x*.08)),3.);',
   'vec3 field=vec3(1.,.948,.882)*(.501+aisle*.291+bank+.182*insideNight);',
   'field+=vec3(.75,.879,1.1)*skyWindow*.35;',
   'field*=1.-.661*heightZone*(1.-skyWindow*.25);',
   'outgoingLight=outgoingLight*mix(.182,.384,skyWindow)+field*diffuseColor.rgb*(.76+.16*(.5+.5*dot(normal,normalize(mat3(viewMatrix)*vec3(-.24,1.,.2)))));',
   'float endBank=smoothstep(10.73,14.35,abs(hallPos.x))*smoothstep(1.8,4.,abs(hallPos.z));',
   'float darkEdge=smoothstep(15.7,22.4,abs(hallPos.z));',
   'float groundExposure=1.-.373*max(darkEdge,endBank)*(1.-smoothstep(1.,3.,hallPos.y));',
   'outgoingLight*=(.728+.272*smoothstep(.18,1.19,hallPos.y))*groundExposure;'
  ].join('\n')
 }
 concourse(){
  const y=this.entryY,floor=this.floorY;
  const stone=0xc4c3ba,tile=0xcebda7,steel=0x505b66;
  for(let side of [-1,1]){
   const x=side*43.19;
   this.sideDoor(x,y,0,4.73,2.71,side,'东南大学 · 主馆',side>0?'MAIN HALL    /    EAST':'MAIN HALL    /    WEST');
   this.part('floor',side*35.33,y-.131,0,17.65,.262,4.27,tile);
   this.hit(35.33*side,y-.35,0,17.65,.35,4.32,true);
   this.part('floor',side*40.7,y-.144,0,4.85,.281,10.92,tile);
   this.hit(40.7*side,y-.36,0,4.85,.36,10.92,true);
   for(let j of [-1,1]){
    this.box(x,y+1.67,j*4.876,.217,3.36,1.82,0x374e58);this.hit(x,y,j*4.876,.265,3.68,1.854);
    this.box(side*40.71,y+1.64,j*5.52,4.91,3.63,.18,stone);
    this.hit(side*40.71,y,j*5.52,4.91,3.64,.24);
    this.box(side*38.285,y+1.815,j*3.796,.17,3.65,3.36,stone);
    this.hit(side*38.285,y,j*3.796,.21,3.62,3.36);
    this.box(side*32.524,y+1.94,j*2.147,11.89,4.17,.17,0xe1ded5);
    this.box(side*32.524,y+.09,j*2.04,11.89,.18,.087,0x455762);
    this.hit(side*32.52,y,j*2.16,11.93,3.92,.18);
    for(let k=0;k<3;k++){
     const i=side*(28.18+3.45*k);
     this.label(['篮球训练','学生体育','主馆通道'][k],i,y+1.53,j*2.043,1.781,1.074,j>0?PI:0,'#efefdb','#143557',['BASKETBALL','CAMPUS SPORT','COURT   /   01'][k])
    }
    for(let k=0;k<8;k++){
     this.lamp(side*(27.28+2*k),9.62,j*1.31,.949,.07,.13,0xffedc8)
    }
   }
   this.box(side*33.97,9.815,0,14.8,.29,4.49,0x344046);
   this.box(side*41.19,9.887,0,5.925,.291,11.92,0xa3a8a6);
   this.label('主场地     ↓',side*27.71,9.23,0,3.411,.647,side*PI/2,'#e3f4eb','#0d4238','COURT    /    01');
   this.label(side>0?'东门  ·  出口':'西门  ·  出口',side*27.62,9.23,0,3.411,.647,-side*PI/2,'#e9fdf2','#126851','EXIT');
   // Both flights end flush with the wood playing surface.
   const base=13.42,end=26.58,n=38,run=(end-base)/n,rise=(y-floor)/n;
   for(let i=0;i<n;i++){
    const u=side*(base+(i+.5)*run),v=floor+rise*(i+1);
    this.box(u,v*.5,0,run+.003,v,4.244,0xb6b1a5);
    this.box(u-side*(run*.5-.017),v+.004,0,.029,.01,4.206,0xead179)
   }
   const s=this.site;
   this.hit(side*(base+end)/2,floor-.28,0,end-base,y-floor+.28,4.22,(x,z)=>{
    const dx=Math.abs((x-s.x)*s.c+(z-s.z)*s.s);
    return s.base+floor+clamp(1+Math.floor((dx-base)/run),0,n)*rise
   });
   for(let sign of [-1,1]){
    const z=sign*2.074;
    this.beam([side*base,floor+1.04,z],[side*end,y+.979,z],.063,0xc1cbd2,'metal');
    for(let k=0;k<10;k++){
     const u=lerp(base,end,k/9),v=lerp(floor,y,k/9);
     this.part('metal',side*u,v+.394,z,.051,1.161,.051,0x9da6a7);
     if(k>0&&k<9)this.lamp(side*u,v+.282,z-sign*.053,.108,.063,.031,0xffca7f)
    }
   }
  }
  this.part('stone',0,-.214,0,58,.48,50,0x8e7963);
  this.hit(0,floor-.226,0,27,.226,40.32,true)
 }
}

ArenaHall.prototype.tiers=function(){
 const fixed=[],movable=[];
 const words=[
  ['11111','10000','10000','11111','00001','00001','11111'],
  ['11111','10000','10000','11111','10000','10000','11111'],
  ['10001','10001','10001','10001','10001','10001','01110']
 ];
 const chair=(x,y,z,angle,orange=false,fold=false)=>{
  const t=this.rand();
  const col=orange?(t>.59?0xf48621:0xff9b2f):(t<.24?0x17408f:t<.66?0x194da9:0x1d56b3);
  (fold?movable:fixed).push([x,y,z,angle,col])
 };
 const f=this.floorY;
 const dark=0x414958,concrete=0x9b9d9c;
 for(let i of [-1,1]){
  const a=-i*PI/2;
  for(let k of [-1,1]){
   const z=k*11.442;
   // The central stair is dogleg-free. Four banks flank the two passages.
   for(let j=0;j<20;j++){
    const x=i*(19.036+j*.786+(j>=10?1.095:0));
    const y=2.903+j*.364;
    this.box(x,(y-.032)/2,z,.794,y+.032,18.554,j%2?0x747c80:0x828789);
    this.box(x-i*.376,y-.031,z,.041,.036,18.567,0xa9a7a2);
    for(let l=0;l<37;l++){
     const col=i*k<0?36-l:37+l;
     const u=col%25,b=Math.floor((18-j)/2.12),v=Math.floor((u-2.02)/4.12);
     const orange=words[Math.floor(col/25)]?.[b]?.[v]==='1';
     const zz=k*(2.491+l*.469+(l>=17?.887:0));
     chair(x,y,zz,a,orange)
    }
    const dz=k*10.731;
    this.box(x-i*.209,y+.006,dz,.41,.034,.866,0xdac783);
    this.box(x+i*.193,y+.082,dz,.389,.147,.864,0xbdb6aa)
   }
   this.box(i*26.658,6.011,z,1.542,1.03,18.69,0xc5bdb1);
   this.part('floor',i*26.562,6.493,z,1.181,.09,18.59,0xbfbdba);
   this.box(i*18.59,1.37,z,.374,2.97,18.74,0xb2ac9c);
   this.box(i*18.384,1.74,z,.077,.705,18.719,0x345772);
   this.label(i<0?'东 南 大 学':'九 龙 湖 校 区',i*18.332,1.733,z,7.247,.58,a,'#faf8f6',null);
   this.hit(i*26.674,-.21,z,16.632,10.7,18.712);
   // Four rows of folded bleachers, separately coloured front rails.
   for(let j=0;j<4;j++){
    let x=i*(15.023+.818*j),h=.512+j*.365;
    this.box(x,(f+h)/2,z,.827,h-f,18.292,dark);
    this.box(x,h,z,.828,.083,18.274,0x9b8a75);
    for(let l=0;l<35;l++)chair(x,h+.044,k*(2.87+l*.493+(l>16?.525:0)),a,false,true)
   }
   this.hit(i*16.416,.08,z,3.645,3.034,18.386);
   // The low rail follows the rake of the seating.
   this.beam([i*18.764,3.812,k*20.763],[i*35.27,10.738,k*20.763],.061,0xd7d7d2,'metal');
   for(let l=0;l<12;l++){
    const x=i*18.477,z1=k*(2.257+l*1.618);
    this.part('metal',x,3.235,z1,.054,1.137,.053,0x838b8c)
   }
   for(let y of [3.23,3.487,3.821])this.part('metal',i*18.492,y,z,.049,.062,18.59,0xadb6bd);
   // Sideline reserve chairs, nine per team section.
   for(let j=0;j<9;j++)chair(i*11.971,f,k*(6.288+j*.517),a);
   this.hit(i*11.971,f,k*8.368,.596,.86,4.67);
   this.action(i*11.361,f,k*8.296,2.33,'坐到场边',()=>{
    const pt=this.v(i*11.974,f+1.29,k*8.36);
    Venues.sit(pt,this.site.angle-i*PI/2)
   },.51)
  }
  // Ten end rows, with two access gaps. Above these are the timing rooms.
  const far=i>0?0x979192:0x9f9792;
  for(let j=0;j<10;j++){
   const z=i*(19.989+j*.744),y=f+.277+j*.36;
   this.box(0,(f+y)/2,z,26.571,y-f,.766,0x485564);
   this.box(0,y+.006,z,26.585,.054,.771,0xa2a9a8);
   for(let l=0;l<46;l++){
    const u=(l-22.5)*.526+(l<11?-1.028:l>34?1.028:0);
    chair(u,y+.044,z,i>0?PI:0,false,true)
   }
   for(let s of [-1,1])this.box(s*6.84,y+.048,z-i*.17,.961,.116,.381,0xf7df72)
  }
  this.hit(0,f,i*23.332,26.671,4.41,7.66);
  this.box(0,4.282,i*29.274,27.821,9.551,4.464,far);
  this.box(0,8.646,i*27.05,28.044,.426,.444,0x505965);
  this.box(0,5.985,i*27.016,27.39,1.568,.26,0xbaa997);
  this.box(0,9.098,i*29.341,28.331,.33,4.831,0x5d6268);
  for(let j=0;j<32;j++){
   const x=(j-15.5)*.836;
   this.box(x,7.614,i*26.931,.726,.668,.367,0x333d43);
   this.lamp(x,7.769,i*26.738,.168,.176,.032,0xe8eff3)
  }
  this.box(0,11.573,i*28.251,14.83,5.211,.668,0x111a23);
  for(let k of [-1,1])this.part('metal',k*5.887,10.334,i*28.883,.127,7.353,.265,0x53595d);
  this.scorePanel(i)
 }
 this.fixed=fixed.length;this.mobile=movable.length;
 const create=(list,type)=>{
  // A one-piece, curved seat pan with a rounded back. Instance transforms and
  // per-seat colours keep all seats in the bowl to two draw calls.
  const upright=type==='fixed';
  const path=upright?[[.234,.384],[.221,.409],[.062,.373],[-.129,.374],[-.192,.411],[-.231,.626],[-.237,.803],[-.221,.841],[-.188,.843],[-.189,.772],[-.151,.515],[-.118,.427],[.063,.419],[.231,.442],[.249,.412]]:[[.221,.46],[.201,.422],[-.149,.399],[-.207,.492],[-.211,.672],[-.188,.676],[-.159,.552],[-.111,.451],[.203,.479]];
  const p=[],idx=[],rgb=[];
  const sections=upright?4:2;
  for(let j=0;j<=sections;j++){
   const t=j/sections-.5;
   for(let [z,y] of path){
    const top=y>.61;
    const w=upright?.448:.464;
    p.push(w*t,y+t*t*(top?-.156:.074),z+t*t*.085);
    const k=(y>=.422?1:.54)*(1.03-t*t*.32);
    rgb.push(k,k,k)
   }
  }
  for(let j=0;j<sections;j++)for(let l=0;l<path.length;l++){
   const offset=j*path.length,u=offset+l,v=offset+(l+1)%path.length;
   idx.push(u,v,v+path.length,u,v+path.length,u+path.length)
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  g.setIndex(idx);g.computeVertexNormals();g.translate(0,-.029,0);
  const m=this.surfaceForSeats(),o=new T.InstancedMesh(g,m,list.length);
  o.name=type==='fixed'?'主馆 · 固定座席':'主馆 · 活动座席';
  const transform=new T.Matrix4(),color=new T.Color();
  for(let j=0;j<list.length;j++){
   const [x,y,z,a,c]=list[j];
   o.setMatrixAt(j,transform.makeRotationY(a).setPosition(x,y,z));
   o.setColorAt(j,color.set(c))
  }
  o.computeBoundingSphere();this.root.add(o);this.seats.push(o)
 };
 create(fixed,'fixed');create(movable,'movable')
};
ArenaHall.prototype.surfaceForSeats=function(){
 const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 m.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=diffuseColor.rgb*.392+outgoingLight*.563;\n#include <opaque_fragment>')
 };
 return m
};

ArenaHall.prototype.structure=function(){
 const stone=0x7e8081,steel=0x818986,graphite=0x464a4c;
 // Lift the interior truss to the entrance soffit to keep the metal
 // lining behind the clerestory, clear of the automatic doors.
 const at=(r,y,t)=>[r*Math.cos(t),y+rimLift(y,t),-1.3+.881*r*Math.sin(t)];
 const n=32,step=tau/n;
 const ribs=[[41.73,9.189],[45.66,9.854],[47.57,11.28],[50.898,21.107],[50.38,22.739],[49.41,24.006],[47.32,25.67],[41.884,27.079]];
 const strip=(p,q,r,k=graphite,key='stone')=>this.beam(p,q,r,k,key);
 for(let j=0;j<n;j++){
  const a=j*step,b=a+step,m=(a+b)/2;
  const aw=(r,y,t,d,w=0,h=.09,color=graphite,kind='stone')=>strip(at(r,y,t+w),at(r,y,t+d-w),h,color,kind);
  // Bent twin columns, radial daylight slots and pin-jointed X braces.
  for(let t=0;t<ribs.length-1;t++){
   const [r,y]=ribs[t],[r2,y2]=ribs[t+1];
   const dark=j%2===0;
   if(dark){
    const u=a-step*.064,v=a+step*.064;
    const f=(u,v,k,w=.11)=>strip(at(r,y,u),at(r2,y2,v),w,k);
    f(u,u,0x9b9c95,.208);f(v,v,0x9b9c95,.208);
    if(t===2){
     for(let f=0;f<3;f++){
      const p=f/3,q=p+1/3,lo=lerp(r,r2,p),hi=lerp(r,r2,q);
      const y0=lerp(y,y2,p),y1=lerp(y,y2,q);
      for(const k of [-1,1])strip(at(lo,y0,a+k*step*.064),at(hi,y1,a-k*step*.064),.085,0xa7acae)
     }
    }else{f(u,v,0x868b8a);f(v,u,0x868b8a)}
   }else{
    for(let l=-2;l<=2;l++){
     const slat=a+step*l*.024;
     strip(at(r+.213,y,slat),at(r2+.213,y2,slat),.254,0xe3f6ff,'window')
    }
   }
   aw(r+.052,y,a,step,.007,.124,0x8e928d);
   if(t===2)for(let l=1;l<4;l++)aw(lerp(r,r2,l/4)+.049,lerp(y,y2,l/4),a,step,.01,.093,0x7a7e7f);
   strip(at(r,y,m),at(r2,y2,m),.103,stone)
  }
  if(Math.abs(Math.sin(m))>.15){
   const x=42.05*Math.cos(m),z=-1.3+37.03*Math.sin(m);
   const angle=-Math.atan2(.881*Math.cos(m),-Math.sin(m));
   this.box(x,5,z,8.396,9.657,.66,0x767b7d,angle);
   const length=8.104-Math.abs(Math.cos(m))*.81;
   for(let f of [-1,0,1]){
    const t=m+f*step*.288,[u,v,w]=at(41.643,7.98,t);
    this.part('window',u,v,w,length*.281,2.617,.132,0xe1f4ff,angle)
   }
   strip(at(41.53,.09,m),at(41.53,10.12,m),.314,0x747d81)
  }
  // Paired bottom chords, upper chord and web members.
  let riser=(r,d=0)=>at(r,24.85-(r-5)*.059+d,a);
  let edge=(r,k=1)=>at(r,24.85-(r-5)*.059,a+k*Math.atan(.542/r));
  strip(riser(4.75,1.849),riser(44.71,1.849),.245,steel);
  for(let s of [-1,1])strip(edge(4.72,s),edge(44.9,s),.176,0x878e89);
  for(let t=0;t<10;t++){
   const r=4.76+t*4.018;
   const base=riser(r,1.849);
   for(let s of [-1,1]){
    strip(edge(r,s),base,.108,0x898d89);
    strip(edge(r+4.018,s),base,.124,0x969891)
   }
   aw(r,base[1]-.064,a,step,0,.114,0x595e62);
   if(t%2===0)aw(r,base[1]-1.887,a,step,0,.158,0x93968e)
  }
  strip(at(45,22.2,a),at(50.58,21.371,a),.284,0x7f878a);
  for(let r of [12.69,25.13,34.91]){
   const [x,y,z]=riser(r,-.71);
   this.round(x,y+.261,z,.067,.68,steel);
   this.round(x,y-.1,z,.411,.287,0x333e48);
   this.lamp(x,y-.28,z,.629,.12,.63,0xfff9ec)
  }
 }
 this.round(0,27.536,-1.3,42.817,.44,0x474c51);
 this.round(0,26.778,-1.3,4.873,.24,0x81817d);
 this.round(0,26.614,-1.3,4.225,.102,0xd7cdb6);
 // The corners connect the end gallery and side balconies.
 for(const i of [-1,1]){
  const a=PI/2*i;
  this.box(i*35.275,11.914,0,1.16,3.931,12.445,0xc6b498);
  this.box(i*35.977,9.823,0,2.737,.251,13.823,0x544e49);
  this.label('SOUTHEAST    UNIVERSITY',i*34.671,12.104,0,10.497,.744,-a,'#343e4a');

  for(const k of [-1,1]){
   const u=i*18.583,v=k*24.165,rot=i*k*.806;
   this.box(u,2.578,v,15.301,5.641,4.437,0x595754,rot);
   this.box(u,5.5,v,15.678,.113,4.728,0xe0d3bc,rot);
   this.hit(u,-.128,v,15.311,5.593,4.391,false,-rot);
   const near=13.436*i;
   this.box(near,.345,10.034*k,.176,.121,15.929,0x253948);
   this.hit(near,.116,10.034*k,.183,.86,16.01);
   this.box(i*13.783,1.031,k*18.592,1.052,1.575,1.741,0x495766);
   this.hit(i*13.792,.022,k*18.592,1.052,1.873,1.741);
   // Edge barriers protect both sides of the stairway.
   for(let n=0;n<6;n++){
    const b=13.479+2.2*n;
    this.hit(i*(b+1.04),.16+(b-13.479)*.4729,k*2.129,2.252,2.103,.174)
   }
   if(k===1)for(let row=0;row<10;row++)this.box(0,.743+row*.36,k*(19.989+row*.744),25.97,.399,.057,0x4a4e55);
   for(let row=0;row<20;row++){
    this.box(i*(19.036+row*.786+(row>=10?1.095:0)),3.057+row*.364,k*11.399,.11,.314,17.942,0x555b64)
   }
   for(let row=0;row<4;row++)this.box(i*(15.023+.818*row),.737+.365*row,k*11.442,.123,.449,18.13,0x535963);
   for(let j=0;j<9;j++){
    const z=k*(6.288+j*.517);
    for(let dx of [-.154,.154])this.part('metal',11.97*i+dx,.474,z,.041,.396,.26,0x656f77)
   }
  }
 }
 this.trim();
 this.npcAt('arena-tang',8.81,this.floorY,5.421,-.918,'walker','唐老师','篮球教练');
 this.npcAt('arena-wing',36.66,this.entryY,1.283,-.11,'hiker','阿翔','校队同学');
 this.npcAt('arena-li',-9.582,this.floorY,-6.617,1.932,'cyclist','小梨','体育部同学');
 for(let i of [-1,1]){
  this.action(i*6.1,this.floorY,0,5.8,'参加投篮训练',()=>Hoops.begin(),1.85,4);
  this.action(0,this.floorY,i*7.984,5.46,'练习罚球',()=>Hoops.begin(i),1.29,1)
 }
 this.action(0,this.floorY,0,7.038,'参加投篮训练',()=>Hoops.begin(),1.76)
};
ArenaHall.prototype.finishLights=function(){
 for(let mesh of this.root.children){
  if(mesh.name==='室内 · window')this.skyPanels=mesh;
  if(mesh.name==='室内 · lamp')this.fittings=mesh
 }
};

ArenaHall.prototype.trim=function(){
 // A continuous inner skin behind the window strips and the truss columns.
 const rows=[[42.19,8.841],[46.111,9.744],[48.18,11.113],[51.45,21.053],[51.03,22.74],[50.19,24.393],[48.041,26.04],[42.441,27.366],[40.331,27.45]];
 const xyz=[],colors=[],tris=[],base=new T.Color(0x737a7e);
 for(let j=0;j<32;j++){
  const first=xyz.length/3;
  for(let k=0;k<rows.length;k++){
   const [r,y]=rows[k];
   for(let t=0;t<=6;t++){
    const a=(j+t/6)*tau/32;
    xyz.push(r*Math.cos(a),y+rimLift(y,a),-1.3+.881*r*Math.sin(a));
    let tone=(j%2===0?t/6:1-t/6);
    let v=[1.24,1.15,.97,.711,.619,.564,.518,.421,.381][k]*(.67+tone*tone*1.051);
    colors.push(v*base.r,v*base.g,v*base.b);
    if(k>0&&t<6){
     const i=first+k*7+t;
     tris.push(i-7,i-6,i,i-6,i+1,i)
    }
   }
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(tris);
 const o=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false}));
 o.userData.bowl=true;o.name='主馆内层围护';this.root.add(o);
 this.shutters=[];
 for(let i of [-1,1]){
  // Bright far exits are used at court level, when the external campus
  // is occluded by the banks, the wall and a long, lit passage.
  const m=new T.MeshBasicMaterial({color:0xecf7ff,side:T.DoubleSide});
  const shade=new T.Mesh(new T.PlaneGeometry(13.77,10.436),m);
  shade.position.set(i*43.752,7.525,0);shade.rotation.y=PI/2;shade.visible=false;
  this.root.add(shade);this.shutters.push(shade);
  // Scorers' booth and press box fascia.
  this.box(0,5.093,i*26.918,27.8,.32,.36,0x2b3b49);
  this.box(0,6.938,i*26.84,27.8,.166,.381,0x31475c);
  this.box(0,6.024,i*26.739,27.549,1.594,.424,0x1a495b);
  for(const k of [-1,1]){
   this.box(k*11.979,6.033,i*26.494,2.195,1.513,.148,0xe2e1cc);
   this.label('0'+(k*i<0?1:2),k*11.978,6.032,i*26.393,1.61,1.266,i>0?PI:0,'#294554');
   for(let l=0;l<3;l++)this.box(k*(9.619-.64*l),6.023,i*26.461,.27,1.45,.11,l===0?0xf5b847:0x398896)
  }
  this.label(i>0?'东 南 大 学    /    九 龙 湖':'S O U T H E A S T    U N I V E R S I T Y',0,6.03,i*26.449,14.32,1.137,i>0?PI:0,'#f4f4e7');
  for(const k of [-1,1]){
   // Bevelled corner boxes are the teams' access doors.
   const x=i*18.583,z=k*24.165;
   const a=(k>0?PI:0)+i*k*.806;
   const put=(u,y,v,w,h,d,c)=>{
    let X=x+u*Math.cos(a)+v*Math.sin(a),Z=z+v*Math.cos(a)-u*Math.sin(a);
    this.box(X,y,Z,w,h,d,c,a)
   };
   put(0,5.181,2.292,15.354,.441,.166,0xa6adaf);
   put(0,4.353,2.254,15.273,1.112,.121,0x1d4057);
   put(0,.497,2.23,15.981,.302,.08,0x293b44);
   for(let l=-6;l<=6;l++){
    put(l*1.123,2.072,2.251,.041,3.402,.075,0x303b3d)
   }
   for(let l of [-1,1]){
    put(l*.763,1.83,2.364,1.487,3.18,.129,0x2b3439);
    put(l*.753,1.78,2.453,1.396,3.098,.096,0x765243);
    put(l*.748,2.235,2.557,.621,1.107,.072,0x232c35);
    put(l*.169,1.471,2.602,.061,.679,.055,0xcfcfc5)
   }
   put(0,3.485,2.461,1.127,.293,.135,0x267455);
   this.label('球 员 通 道    /    COURT   ACCESS',x+2.386*Math.sin(a),4.37,z+2.386*Math.cos(a),8.275,.884,a,'#fffbef');
   this.label('出  口',x+2.554*Math.sin(a),3.479,z+2.554*Math.cos(a),.981,.243,a,'#e4ffee');
   // Bleacher side cheeks and equipment wheels.
   for(let j=0;j<4;j++){
    const u=i*(15.023+.818*j),h=.512+j*.365;
    this.box(u,(h+.288)/2,2.274*k,.829,h-.148,.157,0x546673);
    this.box(u,h+.031,k*11.444,.843,.089,18.37,0xa39a8c);
    for(let l of [0,1,2,3,4]){
     this.box(u,h+.214,(2.421+l*4.02)*k,.159,.498,.157,0x474b52)
    }
   }
  }
 }
};
ArenaHall.prototype.enclosed=function(cam){
 if(!this.close||Venues.current!==this)return false;
 const p=Venues.local(this.site,cam.position);
 return Math.abs(p.x)<27&&Math.abs(p.z)<24.71&&p.y>this.floorY+.064&&p.y<20.748
};
