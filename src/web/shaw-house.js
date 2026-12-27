'use strict';
// The Alumni House faces the drive. Its two sharply angled wings converge
// on the entrance; the east gallery looks out on the faculty court.
// Dimensions and internal connections beyond the two public plans are
// approximate. The level of the high span fixes the drawing datum.
const ShawHouse=(()=>{
 const X=-209.9,Z=525.3,A=-.44,Y=7.589,cs=Math.cos(A),sn=Math.sin(A);
 const F=0,M=3.583,L=7.034,N=10.942,H=14.852,R=18.764;
 const levels=[F,M,L,N,H,R];
 const point=(x,z)=>[(x-X)*cs+(z-Z)*sn,(z-Z)*cs-(x-X)*sn];
 const {axis,ground,shellBox:box}=ArtsLink;
 const rim=[[-19.754,41.436],[2.952,32.988],[5.158,29.167],[8.612,24.949],[22.316,21.671],
  [22.803,-39.374],[15.979,-38.24],[-8.23,-27.058],[-28.157,-15.061],[-22.697,-10.365],[-22.443,-1.838]];
 const court=[[-1.818,-16.576],[9.871,-16.576],[9.871,-2.347],[-1.818,-2.347]];
 const concrete=0xbbbbb2,grey=0x8d8d88,linen=0xd4d0bf,blue=0x4d858f,ice=0xe2e6dd,
  metal=0x727978,teak=0x986d49,warm=0xfff2d6,iron=0x47484a;
 function prepare(d){
  if(d.k!=='nus')return;
  const n=d.g,a=2*d.r/(n-1);
  for(let i=0;i<n;i++){
   const x=a*i-d.r;if(Math.abs(x-X)>69)continue;
   for(let j=0;j<n;j++){
    const z=a*j-d.r;if(Math.abs(z-Z)>61)continue;
    const [u,v]=point(x,z),p=j*n+i;
    if(u>=-49.491&&u<=24&&v> -43.1&&v<20)d.ht[p]=Math.min(d.ht[p],74)
   }
  }
 }
 function cover(p){
  return D.k==='nus'&&(p===D.roads[373]?.[2]||p===D.roads[600]?.[2]||p===D.roads[5137]?.[2])
 }
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x-X)>85||Math.abs(z-Z)>94)return false;
  const [u,v]=point(x,z);
  return u> -53&&u<28&&v> -42.8&&v<44||u> -6&&u<17&&v>=44&&v<73
 }
 class Alumni extends EducationCentre.Atrium{
  constructor(s){super(s,'SFAH · Shaw Foundation Alumni House',181,0,0,F);this.viewBounds=[-11,7,13,54,61];this.print.compact=true}
  recipe(){return 'shaw-alumni'}
  geometry(k){
   if(k==='rod')return new T.CylinderGeometry(1,1,1,7);
   if(k==='disc')return new T.CylinderGeometry(1,1,1,32);
   if(k==='dish')return new T.CylinderGeometry(1,.754,1,22);
   if(k==='soft')return new T.SphereGeometry(1,13,7);
   if(k==='tub')return KentReading.tubShell();
   if(k==='cushion')return new T.CylinderGeometry(1,1,1,26);
   return null
  }
  contains(p){
   if(p.y<-.077||p.y>N-.044)return false;
   if(p.z>25&&p.y>L-.112&&p.z<67.676&&Math.abs(p.x-(9.91-p.z*.129))<1.654)return true;
   if(p.y<=L&&p.z< -13.74&&p.z> -29.812&&p.x>=-46.478&&Math.abs(-.42594*p.x+.90475*p.z+5.6)<1.95)return true;
   if(p.x< -28.13||p.x>22.674||p.z< -31.189||p.z>37.715)return false;
   return p.x> -19.91||p.z<1.877&&p.x> -24.897
  }
  grain(k){
   if(k==='limestone'||k==='granite'||k==='fabric')return BusinessSchool.Atrium.prototype.grain.call(this,k);
   if(k==='silk')return `
    vec2 hs=vec2(roomPos.x+roomPos.z,roomPos.y);
    float bars=.64+.36*sin(9.441*hs.x+sin(hs.y*4.771+hs.x*2.23)*1.372);
    diffuseColor.rgb*=mix(vec3(.697,.896,.896),vec3(1.084,.979,.768),bars);
   `;
   return super.grain(k)
  }
  illuminate(k){
   return `
    vec3 p=roomPos;
    float hi=step(2.7,p.y);
    float dist=p.y-hi*3.583-step(6.31,p.y)*3.451;
    float atr=(1.-smoothstep(8.1,14.,abs(p.x+10.449)))*(1.-smoothstep(13.235,25.447,abs(p.z-3.11)));
    float c=1.-smoothstep(-2.979,-1.488,p.x);
    float room=atr*c+step(6.582,p.y)*(1.-c)*(1.-smoothstep(19.,27.,p.z));
    vec2 st=vec2(.5+p.x/51.2,.5-p.z/102.4);
    float ao=mix(texture2D(shadeLow,st).r,texture2D(shadeHigh,st).r,hi);
    float foot=mix(1.,ao,(1.-smoothstep(.036,.525,abs(dist)))*(1.-smoothstep(22.,25.,abs(p.x))));
    vec3 warm=vec3(.618,.544,.464)*(.911+.123*cos(p.x*1.395)*cos(p.z*1.957));
    vec3 diff=diffuseColor.rgb;
    vec3 inside=outgoingLight*.229+diff*warm+diff*vec3(.114,.149,.128)*smoothstep(-17.,-3.,p.x)*(1.-insideNight);
    vec3 sky=outgoingLight*.761+diff*vec3(.187,.204,.224)*(1.-insideNight)+diff*vec3(.229,.209,.177)*insideNight;
    outgoingLight=mix(sky,inside,clamp(room,.0,1.))*(.221+.779*foot);
    ${k==='floor'?`
    // Analytic highlights from the glazing, pool and back-lit columns.
    // Keep the bearings fixed to the floor; the virtual reflection moves
    // with the eye. No second render of the campus on mobile.
    vec3 eye= cameraPosition-vec3(-209.9,7.589,525.3);
    vec2 localCam=mat2(.9047517,.4259395,-.4259395,.9047517)*eye.xz;
    vec2 off=(p.xz-localCam)/max(eye.y-p.y,.374);
    vec2 fleck=texture2D(roomSurface,p.xz*.46).rg-.34;
    off+=fleck*.097;
    vec2 ceiling=p.xz+off*3.071;
    vec2 grid=abs(fract((ceiling-vec2(.288,.73))/vec2(2.931,2.191))-.5);
    vec2 point=1.-smoothstep(vec2(.015),vec2(.12,.086),grid);
    float glaze=.16+.84*smoothstep(.1,6.,length(off));
    float lamps=point.x*point.y*glaze;
    float plane=(p.y<1.?-21.97:-16.487);
    float refl=(plane-p.x)/min(off.x,-.0027);
    float upright=p.z+off.y*refl;
    float glass=smoothstep(.041,.373,refl)*(1.-smoothstep(2.959,3.756,refl))*(1.-smoothstep(8.971,10.,abs(upright-1.933)));
    float streak=abs(fract((upright-.368)/1.281)-.5);
    vec3 spec=vec3(.091,.076,.058)*lamps;
    spec+=vec3(.077,.104,.129)*glass*glaze*(.56+.442*smoothstep(.007,.091,streak))*(1.-insideNight);
    if(p.y<1.){
     float t0=(-17.665-p.x)/min(off.x,-.015);
     float pool=1.-smoothstep(3.61,5.11,abs(p.z+off.y*t0-4.587));
     vec3 tile=mix(vec3(.066,.106,.117),vec3(.045,.057,.076),smoothstep(.043,.384,t0));
     float vPool=pool*smoothstep(.0,.016,t0)*(1.-smoothstep(.251,1.224,t0));
     spec+=tile*vPool*(.31+.179*sin((p.x+p.z)*12.3));
     spec+=vec3(.027,.039,.066)*glaze*pool*(1.-smoothstep(.2,2.833,t0));
    }else if(p.y<5.){
     float t0=(-8.731-p.z)/min(off.y,-.015);
     float x=abs(p.x+off.x*t0+9.967);
     float m=1.-smoothstep(.341,.875,abs(x-3.881));
     float lamps=m*smoothstep(.0,.2,t0)*(1.-smoothstep(6.142,7.341,t0));
     spec+=vec3(.125,.156,.124)*lamps*(.722+.284*sin(t0*19.241));
     spec+=vec3(.052,.051,.068)*glaze*step(.02,t0)*(1.-smoothstep(3.218,4.716,t0))*(1.-smoothstep(3.41,5.813,x));
    }
    outgoingLight+=spec*foot;
   `:''}
   `
  }
 }
 function skeleton(s,r){
  const clip=EducationCentre.arc(-13.81,12.81,2.557,2.557,2.512,9);
  seaPlate(s,[rim],-1.881,-.021,0xadaea9,0xb6b1a1,concrete);
  r.floor(-11.032,3.221,17.892,28.507,F,.327,0xd9d5ce,'floor');
  for(let i=1;i<=5;i++){
   const h=levels[i],holes=i===1?[clip,[[-20.329,-8.158],[-17.348,-8.158],[-17.348,15.192],[-20.329,15.192]]]:
    i===2?[court,[[-15.589,-13.342],[-4.125,-13.342],[-4.125,-2.437],[-15.589,-2.437]]]:[court];
   seaPlate(s,[rim,...holes],h-.362,h,0xc4c5c2,0xb3b3a6,0xdadad3);
   if(i===1)r.part('floor',-10.182,h-.009,-3.371,12.815,.046,24.412,0xcac6bf);
   if(i===2)r.part('floor',-10.324,h-.009,3.621,11.45,.046,11.925,0xd3c6b2)
  }
  const floors=[['迎宾大厅 · 水景','Waterway · Entrance'],['捐赠人大厅 · 露台','Benefactors’ Foyer · Terrace'],['商学院连桥','Link bridge · BIZ1 / L4']];
  new GalleryLift(r,-6.815,2.622,PI/2,'SFAH',['L1','L2','L3'],[F,M,L],[2.763,2.763,2.763],[0,0,0],floors);
  for(let z of [.598,4.653])r.wall(-5.051,z,3.728,.19,0,N,0xaca9a3);
  r.wall(-3.296,2.611,.221,4.146,0,N,0xb6b5ad);
  r.wall(-6.815,2.602,.141,4.041,3.331,.287,0xb3b3a5);
  r.wall(-6.815,2.602,.141,4.041,6.918,.179,0xb8b7aa);
  r.wall(-6.815,2.602,.141,4.041,10.354,.619,0xb8b7aa);
  FacultySkywalk.build(s,r,[1.133,67.904],[6.622,26.648],L,true)
 }
 function build(s){
  s.base=Y;
  const r=new Alumni(s);
  skeleton(s,r);
  ShawFace.build(s,r);
  ShawGround.build(s,r);
  ShawConcourse.build(s,r);
  ShawWater.build(s,r);
  ShawFoyer.build(s,r);
  ShawPictures.build(s,r);
  ShawTerrace.build(s,r);
  ShawArt.build(s,r);
  r.finish();return true
 }
 return {build,prepare,cover,clear,point,F,M,L,N,H,R,Y,levels,rim,court}
})();
