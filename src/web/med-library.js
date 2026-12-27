'use strict';
// Medicine+Science Library, Kent Ridge. The long south wall is the
// survey axis. Positive local Z points to LT29. The curved end fronts
// Medical Drive. X/Z come from the two source footprints, the atrium
// void, plate changes and circulation from the 2024 visitor floor plan.
const MedLibrary=(()=>{
 const X=696.8,Z=121.3,A=1.916,Y=6.6,C=Math.cos(A),S=Math.sin(A);
 const L=[0,4.724,9.232,13.772],roof=18.368;
 const white=0xf2f1ec,silver=0xb3babd,grey=0x848e95,steel=0x303d46,linen=0xebe8df,
  walnut=0x956346,coal=0x22292d,cyan=0x427384,teal=0x156877,red=0xc45735;
 const {glazing,steps,rail,edges}=EducationCentre;
 const front=-36.413,back=10.229;
 const uv=(x,z)=>[(x-X)*C+(z-Z)*S,(z-Z)*C-(x-X)*S];
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x-X)>68||Math.abs(z-Z)>58)return false;
  const [u,v]=uv(x,z);
  return u> -37&&u<27.21&&v> -57&&v<49
 }
 function cover(p){
  // The drop-off loop and the covered path are modelled together
  // with the building. Preserve their centre lines for navigation.
  return D?.k==='nus'&&(p===D.roads[355]?.[2]||p===D.roads[5441]?.[2])
 }
 function prepare(d){
  if(d.k!=='nus')return;
  const n=d.g,span=2*d.r/(n-1);
  // Flatten only the two entrance aprons. Blend back down to the road
  // at the LT29 end instead of lifting the whole Lower Kent Ridge valley.
  for(let x=620;x<=784;x+=span)for(let z=50;z<=200;z+=span){
   const [u,v]=uv(x,z);
   if(u< -48||u>39||v>52||v< -59)continue;
   const a=Math.round((z+d.r)/span)*n+Math.round((x+d.r)/span);
   const old=d.ht[a];
   const t=(1-T.MathUtils.smoothstep(Math.max(-u-29,u-22),2,15))*(1-T.MathUtils.smoothstep(-v,42,56))*(1-T.MathUtils.smoothstep(v,27,49));
   const target=63.1-Math.max(0,v-17)*1.136;
   const h=lerp(old,target,t);
   // makeWorld may see the same map more than once on campus switches
   if(!d.mslGraded)d.ht[a]=Math.round(h)
  }
  d.mslGraded=true;
  for(const b of d.b){
   if(b.id===141913116){b.h=roof+.772;b.l=4;b.cdeDatum=Y;b.s=1}
   if(b.id===1203132426){b.k='cover';b.h=L[2];b.cdeDatum=Y}
  }
 }
 const nose=(a,delta=0)=>[1.881+Math.sin(a)*(20.116+delta),-20.49-Math.cos(a)*(19.469+delta)];
 const fan=1.376;
 function arc(delta=0,n=24){
  return Array.from({length:n+1},(_,i)=>nose((2*i/n-1)*fan,delta))
 }
 const left=v=>-18.14-(v+24.265)*.219;
 const hull=[...arc(),[21.731,36.178],[20.03,39.106],[17.319,40.518],[5.554,40.518],[-18.1,37.75],[-25.302,37.591],[-25.95,34.518],[-31.006,34.414]];
 const hall=[[-.706,-23.934],[9.206,-23.934],[9.206,7.914],[-8.707,7.914]];
 const lift=[[10.132,4.611],[14.153,4.611],[14.153,8.621],[10.132,8.621]];
 const cascade=[[-7.217,15.622],[1.72,15.622],[1.72,26.474],[-7.217,26.474]];
 const before=[...arc().slice(0,7),[-10.91,front],[14.69,front],...arc().slice(18)];
 function support(s,x,y,z,w,h,d,col,a=0){
  s.f.box(...s.v(x,y,z),w,h,d,col,-s.angle-a)
 }
 function slat(r,p,q,y,h,th,c=white,kind='stone',hit=false){
  const [x,z]=p,[u,v]=q,a=Math.atan2(v-z,u-x),m=(x+u)/2,n=(z+v)/2,len=Math.hypot(u-x,v-z);
  if(len<.001)return;
  r.part(kind,m,y+h/2,n,len+.008,h,th,c,-a);
  if(hit)r.hit(m,y,n,len+.021,h,th,false,a)
 }
 class Library extends EducationCentre.Atrium{
  constructor(s){
   super(s,'Medicine+Science Library · Kent Ridge',126,0,0,0);
   this.viewBounds=[0,7,0,31.2,42.11];this.print.compact=true;this.print.density=.58;
   this.msl=true
  }
  contains(p){
   if(p.y<-.15||p.y>roof-.154||!inRing(p.x,p.z,hull))return false;
   if(p.y<L[2]-.62&&p.z>back+.16&&p.x<5.708&&p.x> -9.35-.307*(p.z-9)){
    return p.y>L[1]-.13&&p.x> -6.166&&p.x<2.18&&p.z<18.041
   }
   return p.z>=front-.23
  }
  // Two floors in each contact map. Anchor at the real storey so the
  // shadows under a chair never migrate up through the lightwell.
  shade(x,y,z,w,d,a=.62,f=.487,rot=0){
   const j=L.findIndex(z=>Math.abs(z-y)<.46);
   if(j<0||w>28||d>36||Math.abs(z)>42)return;
   const k=j>=2?1:0,c=this.shades[k];
   c.save();c.setTransform(512/68,0,0,512/89,256+512*(x+4)/68,512*((j%2)+.5+z/89));
   if(rot)c.rotate(rot);
   super.shade(0,k*4.8,0,w,d,a,f);c.restore()
  }
  hit(x,y,z,w,h,d,deck=false,rot=0){
   super.hit(x,y,z,w,h,d,deck,rot);
   if(!deck&&h>.39&&w<22&&d<22){
    const high=h>2.424;
    this.shade(x,y,z,w,d,high?.912:.758,high?.971:.481,rot);
    if(h>.617)this.shade(x+.037,y,z+.056,w,d,.529,.223,rot)
   }
  }
  geometry(k){return MedCommons.geometry(k)||BusinessSchool.Atrium.prototype.geometry.call(this,k)}
  update(dt,p,inside){
   if(Mealtime.lunchRoom===this)Mealtime.frame(dt,p,inside&&p.y>-.252&&p.y<4.358&&p.z<-10.802)
  }
  beforeRemove(){if(Mealtime.lunchRoom===this)Mealtime.reset();if(MealProps.room===this)MealProps.reset()}
  recipe(){return 'msl-light-well'}
  grain(k){
   if(k==='inlay')return MedSurface.grain();
   if(k==='seatMesh'||k==='acoustic')return MedCommons.grain(k);
   if(k==='wood')return `
    vec2 q=vec2((roomPos.x+roomPos.z)*.551,roomPos.y*.058);
    float grain=texture2D(roomSurface,q).r;
    vec2 seam=abs(fract(q*vec2(2.248,3.691)+.5)-.5);
    vec2 edge=1.-smoothstep(vec2(.001),vec2(.0034)+fwidth(q)*2.121,seam);
    diffuseColor.rgb*=.838+grain*.918+.042*sin(q.x*147.94)-.146*max(edge.x,edge.y);
   `;
   return super.grain(k)
  }
  illuminate(k){
   return `
    vec3 p=roomPos;
    vec2 axis=p.xz-vec2(.4,-6.6);
    float courtEdge=max(p.x-9.,-p.x-.25*p.z-6.619);
    float court=(1.-smoothstep(-.26,.64,max(courtEdge,abs(axis.y)-16.638)))*(1.-smoothstep(13.3,14.12,p.y));
    float sky=(1.-insideNight)*(.327+.578*insideGold);
    float dy=p.y-5.14;
    float rz=abs(fract((p.z+4.491)*.13333+.5)-.5)*7.5;
    float ry=min(abs(p.x+.185),min(abs(p.x+4.068),abs(p.x-4.74)));
    float wx=mix(rz,ry,smoothstep(5.96,7.12,p.z));
    float wash=exp(-wx*wx*2.443/(.312+max(0.,dy)));
    float beam=exp(-abs(dy)*1.34)*wash*smoothstep(-.1,.19,dy)*court*float(p.z>-20.5);
    float glazing=smoothstep(18.4,37.,-p.z);
    float overhead=(1.-smoothstep(3.4,8.,abs(p.x+3.42)))*(1.-smoothstep(4.6,11.4,abs(p.z-21.25)))*smoothstep(8.,10.,p.y);
    float grid=.5+.5*cos(p.x*1.92)*cos(p.z*1.656);
    float rim=smoothstep(16.,21.,abs(p.x));
    vec3 light=vec3(.446,.432,.406)+vec3(.133,.148,.177)*(1.-insideNight)+vec3(.162,.154,.129)*grid;
    light+=vec3(.161,.151,.114)*court+vec3(3.16,2.68,1.772)*beam;
    light+=vec3(.368,.427,.504)*(overhead+glazing)*(.201+sky);
    light+=vec3(.338,.226,.101)*insideNight;
    float floorN=clamp(floor((p.y+.336)/4.632),0.,3.);
    float up=p.y-(floorN<.5?0.:floorN<1.5?4.724:floorN<2.5?9.232:13.772);
    vec2 uvContact=vec2(.5+(p.x+4.)/68.,1.-(mod(floorN,2.)+.5+p.z/89.)*.5);
    float ao=mix(texture2D(shadeLow,uvContact).r,texture2D(shadeHigh,uvContact).r,step(1.5,floorN));
    float contact=mix(1.,max(.143,ao),1.-smoothstep(.047,.746,abs(up)));
    vec3 planeN=normalize((vec4(normal,0.)*viewMatrix).xyz);
    light*=.867+.115*planeN.y+.048*planeN.x+.061*grid;
    light*=.905+.095*smoothstep(.0,.55,up);
    outgoingLight=(max(vec3(0.),outgoingLight)*(.127+.156*rim+.107*glazing)+diffuseColor.rgb*light)*contact;
    ${k==='tile'||k==='floor'?`
      vec2 r=vec2(p.x-2.47,p.z+23.);
      float arch=exp(-abs(p.x+.84)*.683-abs(p.z-6.)*.103)*.268;
      vec3 warm=vec3(.387,.31,.191)*arch;
      outgoingLight+=warm*contact;
      float stripe=exp(-abs(p.x+4.06)*2.123-abs(p.z-5.61)*.136);
      outgoingLight+=stripe*vec3(.131,.093,.044)*contact;
      float floorDist=length(p.xz-vec2(2.781,4.342));
      outgoingLight*=.719+.281*smoothstep(2.64,3.979,floorDist);
      float sheen=exp(-abs(r.y)*.119)*(.22+.78*pow(max(0.,cos(r.x*1.9)),4.));
      outgoingLight+=vec3(.164,.168,.182)*sheen*(1.-insideNight)*contact;
    `:''}
   `
  }
 }
 function floors(s,r){
  const bottom=[...before,[21.731,36.178],[20.03,39.106],[17.319,40.518],[5.554,40.518],[5.71,back],[-9.25,back],[-18.1,37.75],[-25.302,37.59],[-25.95,34.518],[-31.006,34.414]];
  const mezz=[...arc(),...bottom.slice(before.length,before.length+5),[2.16,back],[2.1,18.074],[-5.809,17.84],[-5.944,back],...bottom.slice(before.length+5)];
  for(let i=0;i<4;i++){
   const y=L[i],edges=[i===0?bottom:i===1?mezz:hull];
   if(i===1||i===2)edges.push(hall);
   if(i===3)edges.push(MedSpiral.wellTop());
   edges.push(lift);
   if(i===3)edges.push(cascade);
   seaPlate(s,edges,y-(i?.335:3.722),y,i?0xa5a3a1:0xaca795,i?0xc2bcae:0xe2e1d8,linen);
   if(i){
    // Slab underside at the gallery. The photo shows a timber edge
    // with an inset dark ribbon of glazing over each open level.
    r.part('soffit',13.786,y-.361,-9.146,9.082,.049,25.941,white);
    r.part('soffit',-2.38,y-.355,-29.21,15.667,.038,8.87,white)
   }
  }
  seaPlate(s,[hull,[[-10.04,13.24],[3.236,13.24],[3.236,28.7],[-10.04,28.7]]],roof-.412,roof,grey,0xb4b7b5,linen);
  r.part('tile',-.423,.007,-7.557,17.391,.028,35.501,0xd9d5c9);
  r.part('tile',1.802,.005,-30.916,20.47,.025,11.068,0xe8e5dc);
  r.part('soffit',1.572,13.336,-11.492,15.301,.147,25.32,white);
  r.part('soffit',-4.451,13.336,4.539,8.362,.147,6.784,white);
  r.part('soffit',7.56,13.336,4.539,3.233,.147,6.784,white)
 }
 function build(s){
  s.base=Y;const r=new Library(s);
  floors(s,r);
  MedEnvelope.build(s,r);
  MedSpiral.build(s,r);
  MedLobby.build(s,r);
  MedMedia.build(s,r);
  MedStacks.build(s,r);
  MedStudy.build(s,r);
  MedCommons.build(s,r);
  MedApproach.build(s,r);
  r.finish();return true
 }
 return {X,Z,A,Y,L,roof,arc,hull,hall,lift,cascade,nose,fan,front,back,left,white,silver,grey,steel,linen,walnut,coal,cyan,teal,red,
  edges,glazing,rail,steps,slat,support,uv,prepare,clear,cover,build}
})();
