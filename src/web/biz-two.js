'use strict';
// BIZ2. A six-storey block with a 45-degree turn. A is the long
// Business Link elevation, N is the teaching wing towards COM2.
// Datum 2 meets HSS 3, 3 meets COM2 B1 and 4 meets COM2 1.
const BizTwo=(()=>{
 const Y=6.768,A=.35084,B=-.44,X=-74.1038,Z=502.2854;
 const c=Math.cos(A),s=Math.sin(A);
 const levels=[0,3.966,7.597,11.247,15.078,18.804,22.849];
 const [F,M,L,U,V,H,T]=levels;
 const uv=(x,z)=>[(x-X)*c+(z-Z)*s,(z-Z)*c-(x-X)*s];
 const alpha=[[-4.501,10.391],[90.378,10.391],[90.475,-9.993],[4.333,-9.993]];
 const north=[[49.87,-21.18],[70.57,-29.23],[70.756,-89.26],[50.049,-89.395]];
 const road=v=>39.5614+.08339*v;
 const done=new WeakSet();
 function prepare(d){
  if(d.k!=='nus'||done.has(d))return;
  done.add(d);
  const n=d.g,step=d.r*2/(n-1);
  for(let i=0;i<n;i++){
   const x=i*step-d.r;
   if(Math.abs(x-X)>117)continue;
   for(let j=0;j<n;j++){
    const z=j*step-d.r;
    if(Math.abs(z-Z)>113)continue;
    const [u,v]=uv(x,z),[p,q]=HonBuilding.uv(x,z),k=i+j*n;
    const wing=u> -8.3&&u<96.4&&v> -17.2&&v<19.3;
    const lecture=p>42.178&&p<79.3&&q> -96.331&&q< -19.923;
    const passage=u>22&&u<55&&Math.abs(v)<45;
    if(wing||lecture||passage){
     const a=Math.max(0,-14.2-v,v-14.2,-u-4.3,u-89.73);
     const b=Math.max(0,-91-q,q+22.138,47.1-p,p-73.23);
     const lift=Math.min(wing||passage?a:100,lecture?b:100);
     let ground=6.343+lift*.223;
     if(u>49.927&&v> -18.94)ground+=Math.min(3.57,(u-49.927)*.178);
     if(lecture)ground=Math.min(ground,6.376+b*.235);
     const lane=Math.abs(u-road(v));
     if(passage&&u>45&&u<51.7&&v>13)ground=Math.min(ground,6.676-.0184*(v-21));
     if(passage&&lane<8.19)ground=Math.min(ground,6.29-.006*v+Math.max(0,Math.abs(v)-14)*.093);
     d.ht[k]=Math.min(d.ht[k],Math.round(10*ground))
    }
   }
  }
 }
 function clear(x,z){
  if(D.k!=='nus'||x< -191||x>50||z<370||z>588)return false;
  const [u,v]=uv(x,z),[p,q]=HonBuilding.uv(x,z);
  return u> -13&&u<94&&v> -20.8&&v<21||u>22&&u<57&&v> -32&&v<51||
   p>11&&p<78&&q> -101&&q< -8
 }
 function cover(p){
  return D.k==='nus'&&[5611,5612,5613,5699,5500,5465,4457,3822].some(i=>D.roads[i]?.[2]===p)
 }
 class Wing extends EducationCentre.Atrium{
  constructor(s,n){
   super(s,n?'BIZ2 · Teaching Wing':'BIZ2 · Business Link',173,0,0,0);
   this.north=n;this.isBiz2=true;this.print.compact=true;this.print.density=.728;
   this.viewBounds=n?[41,11,-57,47,52]:[43,11,3,57,40]
  }
  recipe(){return this.north?'bba-north':'bba-south'}
  contains(p){
   if(p.y<-.713||p.y>T+.04)return false;
   if(this.north)return inRing(p.x,p.z,north)||p.x>10.473&&p.x<51&&p.z> -41.02&&p.z< -36&&p.y>M-.132&&p.y<L+3.297||p.x>13.84&&p.x<17.926&&p.z> -36&&p.z< -10&&Math.abs(p.y-M-1.48)<1.797;
   return inRing(p.x,p.z,alpha)||p.x>58.726&&p.x<71.853&&p.z> -18.426&&p.z< -9.855
  }
  geometry(k){
   return k==='seatMesh'?SeminarKit.backrest():BusinessSchool.Atrium.prototype.geometry.call(this,k)
  }
  grain(k){
   if(k==='seatMesh'||k==='baffle')return SeminarKit.grain(k);
   if(k==='quarry')return `
    vec2 g=vec2(roomPos.x*4.726,roomPos.z*4.63);
    vec2 cell=floor(g),d=abs(fract(g+.5)-.5);
    vec2 change=max(fwidth(g),vec2(.0001));
    vec2 joint=1.-smoothstep(vec2(.008),.015+change*.514,d);
    float edge=max(joint.x,joint.y);
    float noise=fract(sin(dot(cell,vec2(13.25,79.828)))*4796.);
    float L=texture2D(roomSurface,g*.433).r;
    float close=1.-smoothstep(.114,.568,max(change.x,change.y));
    diffuseColor.rgb*=.731+.264*noise+.184*L;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.535,.464,.417),edge*close*.77);
   `;
   return HonBuilding.Hall.prototype.grain.call(this,k)
  }
  fresh(){HonBuilding.Hall.prototype.fresh.call(this)}
  illuminate(k){
   return `{
    vec3 n=normalize((vec4(normal,0.)*viewMatrix).xyz),p=roomPos;
    float level=clamp(floor((p.y+.043)/3.77),0.,5.);
    float bottom=level<.5?0.:level<1.5?3.966:level<2.5?7.597:level<3.5?11.247:level<4.5?15.078:18.804;
    float rim=smoothstep(3.54,9.37,abs(${this.north?'p.x-60.37':'p.z'}));
    float l=.685+.037*n.y+.105*pow(.5+.5*cos(p.x*1.44),2.)*pow(.5+.5*cos(p.z*1.471),2.);
    vec2 uv=vec2(.5+(p.x-${this.north?'60.':'44.'})/105.,1.-(mod(level,3.)+.5+(p.z+${this.north?'55.':'0.'})/87.)/3.);
    float contact=mix(texture2D(shadeLow,uv).r,texture2D(shadeHigh,uv).r,step(2.5,level));
    float y=abs(p.y-bottom),day=1.-insideNight;
    float fall=mix(1.,contact,1.-smoothstep(.012,.618,y));
    float outwall=smoothstep(8.464,10.392,abs(${this.north?'p.x-60.37':'p.z'}));
    vec3 light=diffuseColor.rgb*vec3(1.,.975,.911)*(l+.147*rim*day);
    outgoingLight=mix(light+outgoingLight*.247,outgoingLight+.069*diffuseColor.rgb,outwall)*fall;
    ${this.north?'':`
    if(level==4.&&abs(p.x-65.41)<11.518&&p.z< -2.18&&p.z> -9.38){
     float pools=pow(.5+.5*cos((p.x-65.41)*3.602),.9)*pow(.5+.5*cos((p.z+2.699)*4.22),.95);
     float edge=smoothstep(8.862,11.212,abs(p.x-65.41));
     float exposure=.793+.111*pools+.148*edge+.069*n.y;
     outgoingLight=(diffuseColor.rgb*(vec3(.819,.827,.864)*exposure)+outgoingLight*.084)*fall;
    }`}

   }`
  }
  shade(x,y,z,w,d,a=.53,f=.448,rot=0){
   const i=levels.findIndex(u=>Math.abs(u-y)<.473);
   if(i<0||i>5)return;
   const k=i>2?1:0,t=this.shades[k],u=x-(this.north?60:44),v=z+(this.north?55:0);
   t.save();t.setTransform(512/105,0,0,1024/261,256+512*u/105,1024*((i%3)+.5+v/87)/3);
   if(rot)t.rotate(rot);
   super.shade(0,k*4.74,0,w,d,a,f);t.restore()
  }
  hit(x,y,z,w,h,d,deck=false,angle=0){
   super.hit(x,y,z,w,h,d,deck,angle);
   if(!deck&&h>.368&&w*d<47)this.shade(x,y,z,w,d,.584,.517,angle)
  }
 }
 function build(site){
  const a=site(A),b=site(B);
  Object.assign(a,{x:X,z:Z,base:Y});Object.assign(b,{x:HonBuilding.X,z:HonBuilding.Z,base:Y});
  const ar=new Wing(a,false),br=new Wing(b,true);
  BbaPlate.build(a,ar,b,br);
  BbaSkin.build(a,ar,b,br);
  BbaRoad.build(a,ar);
  BbaBank.build(a,ar);
  BbaClub.build(a,ar);
  BbaHalls.build(a,ar,b,br);
  BbaRoof.build(a,ar,b,br);
  BbaClass.build(ar);
  br.print.density=.592;
  BbaLink.build(b,br);
  BizPorch.build(b,br);
  BizJunction.build(b,br);
  BizCafeWalk.build(b,br);
  ar.finish();br.finish();return true
 }
 return {X,Z,A,B,Y,alpha,north,levels,F,M,L,U,V,H,T,Wing,uv,road,prepare,cover,clear,build}
})();
