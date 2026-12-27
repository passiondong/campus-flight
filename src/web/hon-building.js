'use strict';
// Hon Sui Sen building after the library moved to L1. The visitor landing
// 2F is below L2. The map assigns it to HSS-P1/P2, while the level run
// by the café continues to the BIZ2 connection on 3. Heights, furniture
// and unspecified interior circulation are inferred from the section.
const HonBuilding=(()=>{
 const {axis,shellBox:box,ground}=ArtsLink;
 const X=-118,Z=550.9,A=-.44,Y=2.356,C=Math.cos(A),S=Math.sin(A);
 const F=0,W=3.343,M=4.664,U=8.378,R=12.373,T=16.522,levels=[F,W,M,U,R,T];
 const west=-7.582,porch=-21.826;
 const shell=[[-27.043,24.898],[26.812,24.435],[26.836,17.263],[30.953,17.263],[30.927,10.05],
   [36.416,9.911],[35.924,-9.766],[2.362,-10.236],[2.118,-17.14],[5.76,-17.397],[5.643,-28.18],
   [8.635,-28.207],[8.465,-34.905],[-8.289,-35.074],[-9.369,-25.409],[-24.933,-25.658],[-24.872,-22.52],
   [-31.837,-22.276],[-31.902,-6.916],[-21.924,-6.672],[-21.728,3.471],[-27.513,3.058]];
 const near=(x,z)=>Math.abs(x-X)<81&&Math.abs(z-Z)<81;
 const uv=(x,z)=>[(x-X)*C+(z-Z)*S,(z-Z)*C-(x-X)*S];
 const seen=new WeakSet();
 function prepare(d){
  if(d.k!=='nus'||seen.has(d))return;
  seen.add(d);
  const n=d.g,step=d.r*2/(n-1);
  for(let i=0;i<n;i++){
   const x=i*step-d.r;
   if(Math.abs(x-X)>75)continue;
   for(let j=0;j<n;j++){
    const z=j*step-d.r;if(Math.abs(z-Z)>67)continue;
    const [u,v]=uv(x,z);
    if(u< -37||u>60||v>33||v< -46.2)continue;
    const k=i+n*j;
    // Keep the covered forecourt higher than the loading area at CP12.
    // Inside, tuck the gridded terrain just below the L1 slabs.
    const westRise=clamp((-u-21)/11,0,1);
    const car=clamp((u-23)/8,0,1)*clamp((25-Math.abs(v))/11,0,1);
    const lift=clamp((u-47)/12,0,1)*4.21+clamp((-v-35)/11,0,1)*3.89;
    const bank=clamp((-v-14)/6,0,1)*clamp((u-9)/9,0,1)*3.18;
    let h=1.851+2.66*westRise-.754*car+lift+bank;
    if(u< -8&&v< -26.641)h+=.178*(-26-v);
    if(u< -25&&v< -9.234&&v> -27.71)h-=2.553*westRise;
    if(u< -25&&v>4.631)h-=2.272*westRise;
    if(u> -25&&u< -16&&v< -10&&v> -26)h=1.886;
    if(u> -42&&u< -24&&v>1&&v<24.22)h=Math.min(h,2.641);
    d.ht[k]=Math.min(d.ht[k],Math.round(h*10))
   }
  }
 }
 function clear(x,z){
  if(D.k!=='nus'||!near(x,z))return false;
  const [u,v]=uv(x,z);
  return u> -37&&u<42&&v> -27&&v<26||u> -35.5&&u< -14&&v>20&&v<36.83||
   u> -10.447&&u<41&&v> -38.593&&v< -19.191
 }
 function cover(p){
  return D.k==='nus'&&near(...p[0])&&[5978,5979,5614,5274].some(i=>D.roads[i]?.[2]===p)
 }
 class Hall extends EducationCentre.Atrium{
  constructor(s){
   super(s,'Hon Sui Sen Memorial Library',148,0,0,0);
   this.viewBounds=[1,6,-1,42,40];this.print.compact=true;this.print.density=.694;
   this.isHSS=true
  }
  recipe(){return 'hon-library'}
  update(dt,p,inside){
   if(Mealtime.lunchRoom===this)Mealtime.frame(dt,p,inside&&p.y>=M-.173&&p.y<U-.19&&p.x> -2.113&&p.x<35&&p.z> -10.27&&p.z<22.18)
  }
  beforeRemove(){
   if(Mealtime.lunchRoom===this)Mealtime.reset();
   if(MealProps.room===this)MealProps.reset();
   if(['hssRead','hssKiosk','hssShow'].includes(which))closePanel()
  }
  contains(p){
   if(p.y<-.351||p.y>T+.06||p.x< -37||p.x>39||p.z< -36||p.z>29)return false;
   return inRing(p.x,p.z,shell)||p.x<porch&&p.x> -31.173&&p.z> -7.545&&p.z<4.042&&p.y>2.46||p.x>31&&p.z> -6.522&&p.z<7.054
  }
  surface(k){
   if(k==='spines')return RoomKit.prototype.surface.call(this,k);
   return super.surface(k)
  }
  geometry(k){
   return k==='seatMesh'?SeminarKit.backrest():BusinessSchool.Atrium.prototype.geometry.call(this,k)
  }
  grain(k){
   if(k==='seatMesh'||k==='baffle')return SeminarKit.grain(k);
   if(k==='fabric'||k==='granite'||k==='limestone')return BusinessSchool.Atrium.prototype.grain.call(this,k);
   if(k==='ashFloor')return `
    vec2 v=vec2(roomPos.x,roomPos.z)*vec2(.74,5.8);
    v.x+=fract(floor(v.y)*.317)*.827;
    vec2 cell=floor(v);vec2 dist=abs(fract(v+.5)-.5);
    float n=fract(sin(dot(cell,vec2(34.136,19.58)))*18749.);
    float oak=texture2D(roomSurface,vec2(v.x*.389,v.y*.792)).r;
    float stria=sin(13.*v.y+14.*oak+1.381*v.x+.17*sin(v.x*7.))*cos(36.647*v.y+11.*n);
    vec2 aa=clamp(fwidth(v),vec2(.002),vec2(.72));
    float join=1.-smoothstep(.002,.011+min(aa.y,.184),dist.y);
    diffuseColor.rgb*=(.732+.344*n+.57*oak+.106*stria*(1.-smoothstep(.07,.27,aa.y))-.094*join);
   `;
   if(k==='clad')return `
    vec2 st=vec2(roomPos.x+roomPos.z,roomPos.y);
    vec2 cell=st*vec2(.6944,1.4184);cell.x+=.5*mod(floor(cell.y),2.);
    vec2 t=abs(fract(cell+.5)-.5);
    vec2 s=1.-smoothstep(vec2(.002),vec2(.006,.014)+fwidth(cell)*.538,t);
    float wall=fract(sin(dot(floor(cell),vec2(15.455,42.4)))*19632.);
    vec2 q=st*vec2(1.572,1.748);
    float feldspar=texture2D(roomSurface,q).r;
    float speckle=fract(sin(dot(floor(q*42.),vec2(12.873,75.317)))*7632.);
    float grainWeight=1.-smoothstep(.012,.159,length(fwidth(q)));
    diffuseColor.rgb*=.912+.083*wall+.291*feldspar+grainWeight*.23*(speckle-.54)-min(.488,max(s.x,s.y)*.373);
   `;
   return super.grain(k)
  }
  illuminate(k){
   if(k==='clad')return `
    vec3 n=normalize((vec4(normal,0.)*viewMatrix).xyz);
    float shade=.734+.266*smoothstep(.05,2.714,abs(roomPos.x+21.87));
    outgoingLight=(outgoingLight*.646+diffuseColor.rgb*(.367+.104*n.y)*(1.-.833*insideNight))*shade;
   `;
   return `{
    vec3 p=roomPos;
    vec3 n=normalize((vec4(normal,0.)*viewMatrix).xyz);
    float i=p.y<3.282?0.:p.y<4.621?1.:p.y<8.341?2.:p.y<12.336?3.:4.;
    float base=i==0.?0.:i==1.?3.343:i==2.?4.664:i==3.?8.378:12.373;
    float y=p.y-base;
    float upper=step(2.5,i);
    vec2 uv=vec2(.5+p.x/88.,1.-(mod(i,3.)+.53+p.z/85.)/3.);
    float contact=mix(texture2D(shadeLow,uv).r,texture2D(shadeHigh,uv).r,upper);
    float light=pow(.5+.5*cos((p.z+.036)*1.52),3.)*pow(.5+.5*cos(p.x*1.314),3.);
    float window=max(smoothstep(14.,24.167,p.z),smoothstep(16.,28.,abs(p.x)));
    float day=1.-insideNight;
    float d=window*day;
    vec3 sky=mix(vec3(.368,.477,.823),vec3(.801,.461,.202),insideGold);
    vec3 ambient=vec3(.813,.798,.741)*(.743+.144*n.y+.152*light)+sky*d*.32;
    float hit=mix(1.,contact,1.-smoothstep(.05,.753,abs(y)));
    vec3 indoor=diffuseColor.rgb*ambient+outgoingLight*.188;
    float exterior=max(smoothstep(23.,26.41,p.z),smoothstep(24.,34.,abs(p.x)));
    outgoingLight=mix(indoor,outgoingLight*.806+diffuseColor.rgb*.121,exterior*.811)*hit;
    if(i>2.5&&((p.x>=4.71&&p.x<=26.13&&p.z> -5.54&&p.z<6.87)||(p.x>=-26.93&&p.x< -7.61&&p.z>7.67&&p.z<23.85))){
     float halo=pow(max(0.,.5+.5*cos((p.x-.3)*3.07))*max(0.,.5+.5*cos((p.z+.24)*3.14)),1.24);
     float wash=clamp(.817+.16*halo+.122*light,0.,1.);
     outgoingLight=mix(outgoingLight,diffuseColor.rgb*(.671+.114*n.y+.112*halo)*hit,.56)*wash;
    }
   }`
  }
  shade(x,y,z,w,d,a=.628,r=.563,rot=0){
   const j=levels.findIndex(v=>Math.abs(v-y)<.33);if(j<0||j>4)return;
   const k=j>2?1:0,t=this.shades[k];
   t.save();t.setTransform(512/88,0,0,1024/255,256+512*x/88,1024*((j%3)+.53+z/85)/3);
   if(rot)t.rotate(rot);
   super.shade(0,k*4.74,0,w,d,a,r);t.restore()
  }
  hit(x,y,z,w,h,d,deck=false,rot=0){
   super.hit(x,y,z,w,h,d,deck,rot);
   if(!deck&&h>.394&&w*d<54&&Math.abs(x)<39)this.shade(x,y,z,w,d,.48,.44,rot)
  }
  fresh(){
   this.print.finish();this.print=new E4Letters(this.root);
   this.print.compact=true;this.print.density=.697
  }
 }
 function build(s){
  s.x=X;s.z=Z;s.base=Y;
  const r=new Hall(s);
  HonFloors.build(s,r);
  HonWalk.build(s,r);
  HonSkin.build(s,r);
  HonArrival.build(s,r);
  HonGround.build(s,r);
  HonStudy.build(s,r);
  HonBooks.build(s,r);
  HonCoffee.build(s,r);
  HonGallery.build(s,r);
  HonSeminar.build(s,r);
  HonPods.build(s,r);
  HonAccess.build(s,r);
  r.finish();return true
 }
 return {X,Z,A,Y,uv,clear,cover,prepare,build,shell,F,W,M,U,R,T,levels,west,Hall}
})();
