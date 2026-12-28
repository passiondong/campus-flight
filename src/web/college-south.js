'use strict';
// UTown south pair. Tembusu is the origin. +X looks up the valley to
// College Avenue East. The two towers share a dining hall, not a datum.
const CollegeSouth=(()=>{
 const X=-199.8,Z=-908,A=-.432,C=Math.cos(A),S=Math.sin(A);
 const L=0,J=-4.126,B=-8.262,H=1.665,U=3.33,K=-.796;
 const uv=(x,z)=>[(x-X)*C+(z-Z)*S,(z-Z)*C-(x-X)*S];
 const worldPoint=(u,v)=>[X+u*C-v*S,Z+u*S+v*C];
 const at=(u,v)=>height(...worldPoint(u,v));
 const ivory=0xf5f4ee,white=0xfffefd,linen=0xeae6d8,clay=0xd8cfc0,stone=0x938982,grey=0x8f9896,steel=0x474f52,
  dark=0x313c42,coal=0x202930,smoke=0x91b2b9,teal=0x488b89,steelBlue=0x4b6472,silver=0xacb8b9,
  walnut=0x76503d,mahogany=0x623c32,oak=0xc39a69,leaf=0x426435,grass=0x71894d,orange=0xd46331,navy=0x253856;
 const {glazing,rail,steps,edges}=EducationCentre;
 const {support,slat}=MedLibrary;
 const ids=new Map([
  [124230878,[L,63,20]],[124542228,[U,63,20]],[124236990,[J,15.127,3]],
  [124230875,[B,16.563,4]],[124411297,[B,8.63,2]],[124549211,[K,8.64,2]],
  [124543531,[K,8.64,2]],[124543532,[K,12.54,3]]
 ]);
 let paths;
 function cover(ps){return D?.k==='nus'&&!!paths&&paths.has(ps)}
 function clear(x,z){
  if(D.k!=='nus'||x< -326||x> -125||z> -822||z< -1048)return false;
  const [u,v]=uv(x,z);
  return v>=-121.4&&v<57&&u> -54.328&&u<28.6&&(u> -24||v<36)
 }
 function prepare(d){
  if(d.k!=='nus')return;
  paths=new WeakSet();
  for(let [kind,w,ps,flag]of d.roads){
   if(kind!=='walk')continue;
   let [u,v]=uv(...ps[0]);
   if(flag===2&&u>-43&&u< -24&&v>-6&&v<15||u> -49&&u< -6&&v> -78&&v<60&&ps.every(pt=>{
    const [x,z]=uv(...pt);return x> -61&&x<23&&z> -101&&z<61
   }))paths.add(ps)
  }
  for(const b of d.b){
   const info=ids.get(b.id);if(!info)continue;
   [b.cdeDatum,b.h,b.l]=info;
   b.s=1;delete b.parts;delete b.doorHint;
   if(b.id===124543531){b.n='Acacia College · West';b.alt='Acacia · 旧 USP 西翼'}
   if(b.id===124236990)b.n='UTown Dining Hall · South';
   if(b.id===124542228)b.alt='Acacia · Former Cinnamon Wing'
  }
  if(d.collegeTerraces)return;
  d.collegeTerraces=true;
  const n=d.g,span=2*d.r/(n-1),ease=T.MathUtils.smoothstep;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const x=i*span-d.r,z=j*span-d.r;
   if(x< -333||x> -134||z> -813||z< -1048)continue;
   const [u,v]=uv(x,z);
   if(u>36||u< -69||v< -134||v>70)continue;
   const idx=j*n+i;
   let h=d.ht[idx]*.1;
   // A sunken public court at each west end. Retain the road profile
   // and let the grade run down to the ERC lane in the west.
   const lower=(x0,x1,z0,z1,y,l)=>{
    const f=1-ease(Math.max(x0-u,u-x1,z0-v,v-z1),0,l);
    h=lerp(h,Math.min(h,y),f)
   };
   lower(-21.77,21,-16.8,13.93,-.452,9.72);
   lower(-22,21,-41.11,-20,H-.463,8.201);
   lower(-29,21,-79,-40,U-.418,10.32);
   lower(-50.5,-15.244,-20.26,14.6,J-.48,12.56);
   lower(-56,-19.73,-115,-43.1,K-.54,14.124);
   lower(-54,-19.133,13.46,34.63,B-.435,11.5);
   const west=Math.max(Math.abs(x+224.8)-15.076,Math.abs(z+875.8)-13.341);
   h=lerp(h,Math.min(h,B-.46),1-ease(west,0,10.37));
   lower(-13,12,-113,-84,U-.515,8.523);
   const mh=Math.max(Math.abs(.9011*(u-2.121)-.4331*(v-34.568))-18.27,Math.abs(.4331*(u-2.121)+.9011*(v-34.568))-16.13);
   h=lerp(h,Math.min(h,J-.469),1-ease(mh,0,13.65));
   lower(-22,14,-120,-74,U-.617,8.411);
   d.ht[idx]=Math.round(10*h)
  }
 }
 function on(s){s.base=0;s.x=X;s.z=Z;s.angle=A;s.c=C;s.s=S;return s}
 // One drawing atlas per public space. Both shade textures are in
 // local metres so ground-floor chairs do not leave shadows upstairs.
 class Commons extends EducationCentre.Atrium{
  constructor(s,title,x,z,y,span=69,upper=4.126,depth=80){
   super(s,title,144,x,z,y);
   this.panelBase=y;this.upper=upper;this.span=span;this.depth=depth;
   this.print.compact=true;this.print.density=.68;this.uid=408;
   this.viewBounds=[x,y+2,z,span/2,depth/2]
  }
  recipe(){return 'utown-college-court'}
  contains(p){
   const b=this.viewBounds;
   return Math.abs(p.x-b[0])<b[3]&&Math.abs(p.z-b[2])<b[4]&&p.y>this.panelBase-.428&&p.y<this.panelBase+this.upper+4.088
  }
  geometry(k){
   if(k==='frSeat')return FrontierDining.geometry();
   if(k==='frCushion')return FrontierPit.geometry(k);
   if(k==='seatMesh')return SeminarKit.backrest();
   return BusinessSchool.Atrium.prototype.geometry.call(this,k)
  }
  grain(k){
   return '{'+(FrontierLight.grain(k)||SeminarKit.grain(k)||BusinessSchool.Atrium.prototype.grain.call(this,k))+'}'
  }
  shade(x,y,z,w,d,a=.64,f=.452,rot=0){
   if(!this.span||w>18||d>18||Math.abs(x-this.mx)>this.span*.5||Math.abs(z-this.mz)>this.depth*.5)return;
   const i=y>this.panelBase+this.upper*.52?1:0;
   if(Math.abs(y-this.panelBase-i*this.upper)>.692)return;
   const c=this.shades[i],fx=512/this.span,fz=1024/this.depth;
   c.save();c.setTransform(fx,0,0,fz,256+(x-this.mx)*fx,512+(z-this.mz)*fz);if(rot)c.rotate(rot);
   super.shade(0,i*4.2,0,w,d,a,f);c.restore()
  }
  hit(x,y,z,w,h,d,deck=false,rot=0){
   super.hit(x,y,z,w,h,d,deck,rot);
   if(!deck&&h>.32)this.shade(x,y,z,w,d,h>2?.843:.657,h>2?.666:.294,rot)
  }
  surface(k){
   const m=super.surface(k);
   if(k==='glass'||k==='lamp')return m;
   const old=m.onBeforeCompile;
   m.onBeforeCompile=shader=>{
    old(shader);
    shader.uniforms.tcScale={value:new V(1/this.span,1/this.depth,this.upper)};
    shader.fragmentShader='uniform vec3 tcScale;\n'+shader.fragmentShader
   };
   return m
  }
  finish(){
   // The public interiors are culled high above the campus. Draw a
   // single exterior batch there, retaining the exact projected outline.
   // This also protects the low blocks in distant views between towers.
   const parts=[];
   for(let [k,items] of this.layers){
    if(!['stone','soffit','frWalk','tile','glass','wood','frTile'].includes(k))continue;
    for(const v of items){
     const [x,y,z,w,h,d]=v;
     if(Math.max(w,h,d)<1.38||Math.max(w*h,w*d,h*d)<.361)continue;
     if(k==='glass'&&h<1.34)continue;
     if(k==='wood'&&Math.max(w,h,d)<3.676)continue;
     parts.push(k==='glass'?[x,y,z,w,h,d,0x507177,...v.slice(7)]:v)
    }
   }
   if(parts.length){
    const p=new V(),scale=new V(),mat=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),col=new T.Color();
    const shell=this.outlineLOD=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),parts.length);
    shell.name='屋面与外墙 · '+this.title;
    shell.position.copy(this.root.position);shell.quaternion.copy(this.root.quaternion);
    for(let i=0;i<parts.length;i++){
     const [x,y,z,w,h,d,tint,a=0,j=0,b=0]=parts[i];
     const rot=a?.isQuaternion?a:q.setFromEuler(e.set(j,a,b,'YXZ'));
     shell.setMatrixAt(i,mat.compose(p.set(x,y,z),rot,scale.set(w,h,d)));
     shell.setColorAt(i,col.set(tint))
    }
    shell.computeBoundingSphere();shell.visible=false;shell.receiveShadow=true;
    world.add(shell)
   }
   super.finish()
  }
  illuminate(k){return `
   vec2 tcD=roomPos.xz-cdeOrigin.xz;
   float tcHi=step(tcScale.z-.32,roomPos.y-cdeOrigin.y);
   float tcY=roomPos.y-cdeOrigin.y-tcScale.z*tcHi;
   vec2 tcMap=vec2(.5)+tcD*tcScale.xy*vec2(1.,-1.);
   float tcVis=smoothstep(.0,.04,min(min(tcMap.y,1.-tcMap.y),min(tcMap.x,1.-tcMap.x)));
   float tcContact=mix(texture2D(shadeLow,tcMap).r,texture2D(shadeHigh,tcMap).r,tcHi);
   float tcAO=1.-tcVis*(1.-tcContact)*(1.-smoothstep(.00,.65,tcY));
   float tcLamp=.52+.235*cos(1.526*roomPos.x)+.23*cos(1.526*roomPos.z);
   float tcOutside=smoothstep(.22,.486,max(abs(tcD.x*tcScale.x),abs(tcD.y*tcScale.y)));
   vec3 tcAmb=mix(vec3(.358,.378,.397),vec3(.486,.341,.242),insideGold);
   tcAmb=mix(tcAmb,vec3(.088,.085,.121),insideNight);
   vec3 tcWarm=vec3(.255,.183,.107)*(.31+.37*insideNight+(.3+.46*insideNight)*tcLamp);
   outgoingLight=(outgoingLight*mix(.603,.822,tcOutside)+diffuseColor.rgb*(tcAmb+tcWarm)*(1.-.496*tcOutside))*(.238+.762*tcAO);
  `}
 }
 return {X,Z,A,L,J,B,H,U,K,uv,worldPoint,at,ivory,white,linen,clay,stone,grey,steel,dark,coal,smoke,teal,steelBlue,silver,walnut,mahogany,oak,leaf,grass,orange,navy,glazing,rail,steps,edges,support,slat,prepare,cover,clear,on,Commons}
})();
