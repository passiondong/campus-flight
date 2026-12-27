'use strict';
// Kent Ridge Guild House. The single map footprint covers an upper
// terrace with three courts and a 50 m pool. The floor levels and
// playable circulation are inferred, not a survey of the clubhouse.
const KentGuild=(()=>{
 const {axis,ground,shellBox:box}=ArtsLink;
 const {Y,F,M,L,N}=ShawHouse,TN=N;
 const X=-262.3,Z=519.7;
 const point=(x,z)=>[x-X,z-Z];
 const pool=axis(-3.8,-111.6,31,-75.7);
 const annex=[[-48.7,-94],[-95.7,-41.2],[-66.8,-15.7],[-19.7,-68.5]];
 const outline=[[-10.8,-130.7],[-48.7,-94],[-19.7,-68.5],[-66.8,-15.7],[-41.9,5],[.1,4.1],[-.2,-24.5],[51.7,-86.7],[8.4,-131.6]];
 const white=0xe2e1db,slate=0x555754,black=0x2d3535,plaster=0xd6d3c8,
  grey=0xa4a29a,silver=0xb4bab8,oak=0x845638,warm=0xfff3d8;
 function prepare(d){
  if(d.k!=='nus')return;
  // This spur runs immediately alongside the northwest facade. The
  // source puts its centreline on the wall. Leave room for both lanes.
  const service=d.roads[393];
  if(service?.[0]==='road'&&service[2].length===4&&Math.abs(service[2][0][0]+225.4)<.24){
   service[2][0]=[X+32.017,Z-20.983]
  }
  const n=d.g,w=d.r*2/(n-1);
  for(let i=0;i<n;i++){
   const x=i*w-d.r-X;if(x< -38.84||x>12)continue;
   for(let j=0;j<n;j++){
    const z=j*w-d.r-Z;if(z< -34.9||z>5.94)continue;
    const k=j*n+i;d.ht[k]=Math.min(d.ht[k],73)
   }
  }
  for(let a of d.areas){
   if(a[0]==='pool'&&a[1][0].some(([x,z])=>Math.abs(x+266.1)<.21&&Math.abs(z-408.1)<.21))a[4]='KRGH · Pool';
   if(a[2]==='tennis'&&Math.abs(a[5]-2164)<5&&a[1][0].some(([x,z])=>Math.abs(x+267)<.27))a[4]='KRGH · Roof Courts'
  }
 }
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x+277)>108||Math.abs(z-453)>78)return false;
  const p=point(x,z);return inRing(p[0],p[1],outline)||inRing(p[0],p[1],annex)||p[0]<0&&p[0]>-36&&p[1]>2&&p[1]<9.65
 }
 class Club extends EducationCentre.Atrium{
  constructor(s){super(s,'NUSS · Kent Ridge Guild House',217,0,0,F);this.viewBounds=[-13,5,-60,81,80];this.print.compact=true}
  recipe(){return 'kent-guild'}
  geometry(k){
   if(k==='rod')return new T.CylinderGeometry(1,1,1,7);
   if(k==='disc')return new T.CylinderGeometry(1,1,1,30);
   if(k==='dish')return new T.CylinderGeometry(1,.68,1,18);
   if(k==='soft')return new T.SphereGeometry(1,13,8);
   if(k==='tub')return KentReading.tubShell();
   if(k==='cushion')return new T.CylinderGeometry(1,1,1,20);
   return null
  }
  contains(p){return p.y>=-.122&&p.y<8.372&&p.z> -23.814&&p.z<4.111&&p.x> -31.987&&p.x<.274}
  grain(k){
   if(k==='limestone'||k==='granite'||k==='fabric')return BusinessSchool.Atrium.prototype.grain.call(this,k);
   return super.grain(k)
  }
  illuminate(k){
   return `
    vec3 p=roomPos;
    float far=1.-smoothstep(4.32,6.,p.z);
    float room=(1.-smoothstep(6.2,8.365,p.y))*(1.-smoothstep(.11,1.68,p.x))*far*smoothstep(-28.,-20.,p.z)*smoothstep(-28.,-21.,p.x);
    vec2 st=vec2(.5+p.x/51.2,.5-p.z/102.4);
    float h=step(3.15,p.y);
    float shadow=mix(texture2D(shadeLow,st).r,texture2D(shadeHigh,st).r,h);
    float ao=mix(1.,shadow,1.-smoothstep(.0,.443,abs(p.y-h*3.583)));
    float sky=smoothstep(-13.,4.,p.z)*(1.-insideNight);
    vec3 warmth=vec3(.49,.36,.264)+vec3(.262,.343,.42)*sky;
    vec3 diffuse=diffuseColor.rgb;
    vec3 lobby=outgoingLight*.38+warmth*diffuse;
    vec3 outdoor=outgoingLight*.86+diffuse*vec3(.137,.131,.116)*(.711+.201*insideNight);
    outgoingLight=mix(outdoor,lobby*ao,room);
    ${k==='floor'?`
     vec3 ray=(p-(cameraPosition-vec3(-262.3,7.589,519.7)));
     vec2 f=ray.xz/max(.076,-ray.y);
     f+=.038*(texture2D(roomSurface,p.xz*.331).rg-.5);
     float reach=(4.114-p.z)/max(f.y,.017);
     float u=p.x+f.x*reach;
     float glass=(1.-smoothstep(7.88,8.727,reach))*smoothstep(.03,.243,reach)*smoothstep(-18.42,-16.41,u)*(1.-smoothstep(-.73,.01,u));
     float edge=.144+.85*smoothstep(.031,.085,abs(fract((u-.192)/1.329)-.498));
     float slat=1.-smoothstep(.027,.135,abs(fract((reach-.131)*.53)-.741));
     float y=smoothstep(2.2,3.4,reach);
     vec3 mirror=mix(vec3(.115,.161,.122),vec3(.26,.314,.412),y)*glass*edge*(1.-.442*slat);
     vec2 lamp=abs(fract((p.xz+f*3.153)/2.37)-.5);
     float pin=1.-smoothstep(.016,.088,length(lamp));
     outgoingLight+=(mirror*(.135+.865*(1.-insideNight))+vec3(.111,.097,.065)*pin)*ao;
    `:''}
   `
  }
 }
 function set(s){
  s.x=X;s.z=Z;s.base=Y;return s
 }
 function shell(s,r){
  seaPlate(s,[[[-42.618,-28.283],[-42.699,3.887],[-41.238,4.472],[.051,4.196],[-.076,-24.604]]],-2.521,F-.036,slate,grey,grey);
  const cut=[[pool.p(0,0),pool.p(0,-17.5),pool.p(50,-17.5),pool.p(50,0)]];
  // Only the open water is cut out of the clubhouse podium.
  seaPlate(s,[outline,...cut],TN-.441,TN,0xbfbeb8,0xc6bca7,white);
  const glass=new Batch();
  for(let i of [0,1,2,3,6,7,8]){
   const a=outline[i],b=outline[(i+1)%outline.length],d=axis(...a,...b);
   const {p,q,w,t}=d;
   const arch=i===0||i===1||i===2||i===3;
   const n=Math.ceil(w/6.623);
   for(let j=0;j<n;j++){
    let start=w*j/n,end=w*(j+1)/n;
    const z=ground(s,...p((start+end)*.5))-.531;
    const lo=arch?Math.max(6.441,z+2.439):Math.min(3.84,z);
    const h=TN-.228-lo;
    if(h<.02)continue;
    r.part('limestone',...q((start+end)/2,(lo+TN-.241)*.5,-.334),end-start+.009,h,.337,plaster,-t);
    r.hit(...q((start+end)/2,lo,-.334),end-start+.018,h,.338,false,t);
    if(h>2.48){
     const v=TN-.635;
     ShawFace.panelGlass(s,r,glass,p(start+.04),p(end-.04),Math.max(v-2.018,lo+.417),v,1.351);
     box(s,...q((start+end)/2,v-1.94,.162),end-start+.021,.117,.601,white,t)
    }
    if(!arch){
     s.box(...q(start+.124,(TN+z-.482)/2),.39,TN-z-.482,.575,white,t)
    }
   }
   box(s,...q(w/2,TN-.317),w+.031,.497,.451,white,t);
   s.box(...q(w/2,TN+.387),w+.019,.817,.16,0xb7b7ac,t);
   box(s,...q(w/2,TN+.834),w+.053,.093,.239,white,t)
  }
  BizGlass.finish(glass,'NUSS · podium');
  // Columns reflect the open-sided parking bays visible from the road.
  for(let x=-56.17;x< -24;x+=5.7)for(let z=-26;z>=-78;z-=7.451){
   if(!inRing(x,z,outline))continue;
   let a=ground(s,x,z)-.436;
   if(z> -31&&x<-50)continue;
   if(x< -19&&z< -62)continue;
   s.box(x,(TN+a-.466)/2,z,.641,TN-a-.467,.646,0xb4b3ae)
  }
 }
 function old(s){
  set(s);
  // The older wing borders an open-sided car park. Leave the street
  // level unobstructed. The upper pale screen faces the first court.
  const y=TN+5.243;
  seaPlate(s,[annex],TN-.398,TN,white,slate,grey);
  seaPlate(s,[annex],y-.412,y,white,0xc3c3bd,plaster);
  for(let i=0;i<4;i++){
   const a=axis(...annex[i],...annex[(i+1)%4]),{q,w,t}=a;
   const n=Math.ceil(w/5.48);
   s.box(...q(w*.5,TN+2.416),w,4.837,.276,white,t);
   box(s,...q(w/2,y-.284),w+.354,.612,2.116,silver,t);
   box(s,...q(w/2,y+.192),w+.211,.391,.451,white,t);
   for(let k=0;k<n;k++){
    const u=(k+.489)*w/n;
    box(s,...q(u,TN+3.234,.152),w/n-.456,1.191,.163,0x394949,t);
    for(let j=-2;j<=2;j++)box(s,...q(u+j*(w/n-.521)/4,TN+3.244,.276),.071,1.214,.138,steel(),t);
    box(s,...q(u,TN+2.641,.194),w/n-.065,.139,.401,grey,t)
   }
  }
  for(let [x,z]of [[-77.14,-36.21],[-67.326,-46.399],[-56.137,-58.113],[-46.716,-68.281],[-36.144,-78.176]]){
   const g=ground(s,x,z)-.322;
   s.box(x,(g+TN)*.5,z,.775,TN-g,.828,0xa4a396,.733)
  }
  function steel(){return 0xb9c1bf}
  return true
 }
 function small(s){
  set(s);
  const a=-.211,x=-78.52,z=-16.448,p=(u,v)=>[x+Math.cos(a)*u+Math.sin(a)*v,z-Math.sin(a)*u+Math.cos(a)*v];
  s.box(x,4.111,z,10.51,.262,9.414,0xbfbeb6,-a);
  box(s,x,4.291,z,10.271,.121,9.195,0x828580,-a);
  for(let u of [-4.546,4.497])for(let v of [-3.682,3.635]){
   if(u>4&&v>0)continue;
   const [X,Z]=p(u,v),b=ground(s,X,Z)-.461;
   s.box(X,(4.131+b)*.5,Z,.242,4.131-b,.267,white,-a)
  }
  for(let u of [-4.628,4.624]){
   const [X,Z]=p(u,-3.668);
   box(s,X,2.904,Z,.457,.418,.453,0x484b4c,-a)
  }
  for(let z0 of [-2.091,1.691]){
   const [X,Z]=p(0,z0);box(s,X,3.893,Z,7.79,.112,.218,white,-a)
  }
  return true
 }
 function build(s){
  set(s);
  const r=new Club(s);
  shell(s,r);
  GuildEntry.build(s,r);
  GuildHall.build(s,r);
  GuildTennis.build(s,r);
  GuildPool.build(s,r);
  GuildPoolside.build(s,r);
  GuildCafe.build(s,r);
  r.finish();return true
 }
 return {build,old,small,clear,point,prepare,X,Z,Y,F,M,L,TN,pool,annex,outline}
})();
