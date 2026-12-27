'use strict';
// Mochtar Riady Building (BIZ1). Axes of the atrium and the front
// court follow Kent Ridge Drive. Height estimates come from the street
// view and the number of galleries visible below the roof light.
const BusinessSchool=(()=>{
 const [X,Z,A,Y]=[-151,609.3,.366,-2.906],C=Math.cos(A),S=Math.sin(A);
 const {axis,shellBox:box,ground}=ArtsLink;
 const F=3.884,M=8.605,H=4.462,R=M+5*H;
 const levels=[F,M,M+H,M+2*H,M+3*H,M+4*H,R];
 const point=(x,z)=>[(x-X)*C+(z-Z)*S,(z-Z)*C-(x-X)*S];
 const done=new WeakSet();
 const wall=0xf0eee7,rail=0xaeb6b5,dark=0x344048,metal=0x707679;
 const hall=[[-17.642,-5.954],[18.164,-5.954],[18.164,5.163],[-17.642,5.163]];
 const near=(x,z)=>Math.abs(x-X)<101&&Math.abs(z-Z)<92;
 function prepare(d){
  if(d.k!=='nus'||done.has(d))return;
  done.add(d);
  // Map centrelines end at the loading door itself. Park the front
  // of a car against it, leaving enough room for the bonnet and posts.
  const service=d.roads[5140]?.[2];
  if(service?.length===4){
   const p=service.at(-1),q=service.at(-2),[u,v]=point(...p);
   if(Math.hypot(u-15.15,v+17.48)<.153){
    p[0]=lerp(p[0],q[0],.394);p[1]=lerp(p[1],q[1],.394)
   }
  }
  // Preserve the descent to the faculty entrance. The basement
  // footway runs diagonally through the plan, below the atrium.
  const n=d.g,unit=2*d.r/(n-1);
  for(let i=0;i<n;i++){
   const x=i*unit-d.r;
   if(Math.abs(x-X)>83)continue;
   for(let j=0;j<n;j++){
    const z=j*unit-d.r;
    if(Math.abs(z-Z)>67)continue;
    const [u,v]=point(x,z),p=j*n+i;
    if(Math.abs(u)>54||v< -27||v>35)continue;
    let y=d.ht[p],h=y;
    if(v> -22&&Math.abs(u)<38)h=Math.min(h,2);
    const line=(v+16.46)*.846-22.16;
    if(Math.abs(u-line)<16.36&&v> -21.5&&v<20.673)h=Math.min(h,Math.round(2-1.42*(20+v)));
    // Excavate the walking deck under the hall. Keep the road-height
    // vertices beyond the drop-off, and taper back to the sports field.
    if(v> -26.5&&v<12&&Math.abs(u-(1.044*v-4.883))<19.096)
     h=Math.min(h,Math.round(-31-.287*Math.min(v,0)));
    if(u> -20&&u<31&&v> -5&&v<33)
     h=Math.round(-31-.443*Math.max(0,v-23)-.272*Math.max(0,u-23));
    if(u> -20&&u<31&&v>=33)h=Math.min(h,-31);
    d.ht[p]=Math.round(h)
   }
  }
 }
 function clear(x,z){
  if(D.k!=='nus'||!near(x,z))return false;
  const [u,v]=point(x,z);
  return Math.abs(u)<48&&v> -24&&v<23.477||u> -31&&u<33&&v>=20&&v<42
 }
 function forecourt(p){
  return D.k==='nus'&&p===D.roads[599]?.[2]&&near(...p[0])
 }
 function cover(p){
  if(D.k!=='nus')return false;
  return [601,5428,5429,5430,5431].some(i=>D.roads[i]?.[2]===p&&near(...p[0]))
 }
 class Atrium extends EducationCentre.Atrium{
  recipe(){return 'riady-glass'}
  update(dt,p,inside){
   this.labTick?.(dt,p);
   if(Mealtime.lunchRoom===this)Mealtime.frame(dt,p,inside&&p.y>=F-.114&&p.y<F+3.527&&p.x> -16.893&&p.x<33.439&&p.z> -11.865&&p.z<5.223)
  }
  beforeRemove(){
   if(Mealtime.lunchRoom===this)Mealtime.reset();
   if(MealProps.room===this)MealProps.reset()
  }
  contains(p){
   if(p.y<F-.257)return p.y>-.3&&p.z> -16.44&&p.z<8.024&&Math.abs(p.x)<28;
   if(p.y>R+.071||Math.abs(p.x)>41||p.z< -17.381)return false;
   if(p.y<M-.128&&p.x> -2.32&&p.x<19.777&&p.z>5.219)return false;
   return p.z<(p.x>23?13.122:16.188)
  }
  geometry(k){
   if(k==='rod')return new T.CylinderGeometry(1,1,1,6);
   if(k==='disc')return new T.CylinderGeometry(1,1,1,24);
   if(k==='dish')return new T.CylinderGeometry(1,.765,1,23);
   if(k==='soft')return new T.SphereGeometry(1,9,5);
   if(k==='tub')return KentReading.tubShell();
   if(k==='cushion')return new T.CylinderGeometry(1,1,1,22);
   return null
  }
  shade(x,y,z,w,d,a=.54,f=.38,rot=0){
   // Three floors per texture. Different shadows for each table,
   // terraced seat row and fixed partition. No extra draw calls.
   const i=clamp(1+Math.round((y-M)/H),0,5);
   if(Math.abs(levels[i]-y)>.44)return;
   const k=i<3?0:1,t=this.shades[k];
   t.save();t.setTransform(7,0,0,7,256+7*x,170+342*(i%3)+7*z);
   if(rot)t.rotate(rot);
   super.shade(0,k*4.72,0,w,d,a,f);t.restore()
  }
  hit(x,y,z,w,h,d,deck=false,rot=0){
   super.hit(x,y,z,w,h,d,deck,rot);
   if(!deck&&h>.51&&x>=-35&&x<34&&d<18.13&&w<24.581)
    this.shade(x,y,z,w,d,h>2?.876:.59,h>2?.523:.314,rot)
  }
  grain(k){
   if(k==='fabric')return `
    vec2 weave=vec2(roomPos.x+roomPos.z,roomPos.y);
    vec2 fine=weave*184.;
    vec2 ratio=clamp(.023/(.006+fwidth(weave)),.0,1.);
    float nap=texture2D(roomSurface,weave*3.81).r;
    float fibre=dot(ratio,cos(fine))*.054;
    diffuseColor.rgb*=.769+nap*1.082+fibre;`;
   if(k==='granite')return `
    vec2 uv=vec2(roomPos.x+roomPos.z,roomPos.y+roomPos.z*.32);
    float n=texture2D(roomSurface,uv*.621).r;
    float stone=fract(sin(dot(floor(uv*349.),vec2(23.43,54.737)))*8201.7);
    diffuseColor.rgb*=.682+.749*n+.233*stone;`;
   if(k==='limestone')return `
    vec2 uv=vec2(roomPos.x+roomPos.z,roomPos.y);
    vec2 rel=uv*vec2(.286,1.177);
    float n=texture2D(roomSurface,rel).r;
    float stipple=fract(sin(dot(floor(uv*165.),vec2(12.472,51.384)))*13382.);
    float a=texture2D(roomSurface,rel*4.14).r;
    diffuseColor.rgb*=.737+.572*n+.29*a+.096*stipple;`;
   return super.grain(k)
  }
  illuminate(k){return `
   vec3 p=roomPos-vec3(0.,3.884,0.);
   float story=clamp(floor((p.y-.259)/4.462+.51),0.,5.);
   float floorY=p.y-story*4.462-step(.5,story)*.259;
   vec2 footUV=vec2(256.+7.*p.x,854.-342.*mod(story,3.)-7.*p.z)/vec2(512.,1024.);
   float ao=mix(texture2D(shadeLow,footUV).r,texture2D(shadeHigh,footUV).r,step(2.5,story));
   float strength=(1.-smoothstep(.025,.69,abs(floorY)))*(1.-smoothstep(33.,36.,abs(p.x)));
   float outdoor=max(smoothstep(10.,16.3,abs(p.z)),smoothstep(29.,39.,abs(p.x)));
   float shade=(1.-smoothstep(3.9,8.9,abs(p.z)))*(1.-smoothstep(11.,22.,abs(p.x)));
   float front=smoothstep(5.,5.66,p.z)*(1.-smoothstep(9.,12.,abs(p.x-9.761)))*(1.-smoothstep(3.92,5.542,p.y));
   float day=1.-insideNight;
   vec3 warm=vec3(.386,.347,.294)*(.75+.22*day);
   warm+=vec3(.073,.061,.044)*cos(p.x*1.57)*cos(p.z*1.91);
   vec3 lightwell=vec3(.379,.449,.537)*shade*day;
   vec3 glint=vec3(.52,.494,.43)*(.5+.37*day);
   vec3 lit=diffuseColor.rgb*(warm+lightwell)+outgoingLight*.283;
   vec3 reflectStreet=outgoingLight*.59+diffuseColor.rgb*(glint+vec3(.098,.143,.191)*day);
   float footOcc=mix(1.,ao,strength);
   outgoingLight=mix(lit,reflectStreet,max(front,.774*outdoor))*(.252+.748*footOcc);
   ${k==='floor'?`
    // Diffuse pools of daylight filtered by the three coffered wells.
    // A broad image of the opposite sunlit gallery moves across the polish.
    vec2 fp=p.xz;
    vec2 drop=fp-vec2(1.943,1.072);
    vec2 cell=vec2(mod(drop.x+5.801,11.602)-5.801,drop.y);
    vec2 filt=1.-smoothstep(vec2(3.12,2.032),vec2(4.18,3.136),abs(cell));
    vec2 frame=sin(cell*vec2(2.571,2.398)+vec2(.0,1.541));
    float castSun=filt.x*filt.y*(.674+.28*smoothstep(.025,.728,abs(frame.x*frame.y)))*shade;
    vec3 localEye=cameraPosition-vec3(-151.,.978,609.3);
    vec2 vp=mat2(.93377,-.35789,.35789,.93377)*localEye.xz;
    vec2 proj=(fp-vp)/max(localEye.y,.543);
    vec2 pillar=fp+proj*2.857;
    float edge=1.-smoothstep(.063,1.734,abs(abs(pillar.y+.38)-5.592));
    float window=.577+.254*cos(pillar.x*.884+.055)+.087*cos(pillar.x*2.595);
    float glow=clamp(dot(proj,proj)*.016,0.,1.)*shade;
    vec3 amber=mix(vec3(1.,.942,.844),vec3(1.03,.663,.327),insideGold);
    vec3 sheen=vec3(.046,.059,.069)*(.028+.771*glow)+vec3(.035,.031,.028)*window*edge;
    outgoingLight+=day*footOcc*(diffuseColor.rgb*castSun*amber*.924+sheen);
   `:''}
  `}
 }
 function build(s){
  s.base=Y;
  const r=new Atrium(s,'BIZ1 · Mochtar Riady Building',196,0,0,F);
  r.viewBounds=[0,15,-1,48,23];
  r.print.compact=true;
  r.floor(.287,-5.332,40.744,20.958,F,.513,0x656362,'floor');
  BizEntrance.build(s,r);
  const form=BizShell.build(s,r);
  BizAtrium.build(s,r,form);
  BizFoyer.build(s,r);BizBanners.build(s,r);
  BizCareers.build(s,r);
  BizSpread.build(s,r);
  BizGallery.build(s,r);
  // BIZ1 has six occupied floors. Commit the front desk, historic
  // panels and cafe to the first atlas, then batch upstairs wayfinding.
  r.print.finish();r.print=new E4Letters(r.root);r.print.compact=true;
  BizPods.build(s,r);
  BizSeminar.build(s,r,form);
  BizLab.build(s,r);
  BizOffices.build(s,r);
  BizArcade.build(s,r);
  BizArrival.build(s,r);
  r.finish();return true
 }
 return {prepare,clear,cover,forecourt,point,build,Atrium,levels,F,M,H,R,Y,hall}
})();
