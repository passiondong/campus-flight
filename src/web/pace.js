'use strict';
// Two original sportswear designs. The face mesh retains the UV islands,
// skin weights, lids and teeth of its source. Morph only the cheek volume,
// jaw taper, lips and nose, away from the eyelids and the neck seam.
const Pace={
 async add(w,decode){
  const bytes=await PackedMesh.data('pace.bin'),dv=new DataView(bytes);
  const n=dv.getUint32(0,true),meta=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,4,n)));
  for(const [id,[ref,count,size,offset]] of Object.entries(meta)){
   const man=id==='kai',source=w.models.get(ref),tag='pace-'+id;
   const face=source.pieces.find(p=>p[0].endsWith('-skin'))[1].clone();
   this.contour(face,source,man);
   const fabric=new T.MeshStandardMaterial({color:0x123743,roughness:.713,envMapIntensity:.37,side:T.DoubleSide});
   fabric.name=tag;fabric.userData.pace=id;
   const skin=w.materials.get(ref+'-skin').clone();skin.name='People · '+id+'-skin';
   const mesh=decode(count,size,offset,dv,n,null);
   this.collar(face,mesh,man);
   w.materials.set(tag,fabric);w.materials.set(id+'-skin',skin);
   w.models.set(id,{...source,coats:null,pieces:[[tag,mesh],source.pieces.find(p=>p[0].startsWith('shoes')),[id+'-skin',face]]});
   Expressions.params[id]=Expressions.params[ref].slice();Expressions.params[id][2]=man?1.34:1.21;
   const head=Portraits.models.get(ref).clone(true);
   for(const o of head.children){
    const kind=Expressions.kind(o.material);
    if(kind==='hair'){
     o.material=o.material.clone();
     o.material.color.set(man?0x775c4c:0x5d484f);
     o.material.emissiveIntensity=.018;
     const hair=o.geometry=o.geometry.clone(),a=hair.attributes.position;
     for(let i=0;i<a.count;i++){
      const x=a.getX(i),y=a.getY(i),z=a.getZ(i);
      if(man){
       const gain=clamp((y-.087)/.054,0,1)*clamp((z+.067)/.074,0,1);
       a.setXYZ(i,x-.002*gain*gain,y+.006*gain*(1-x*6.7),z+.003*gain)
      }else if(z<-.112){
       const up=clamp((-z-.112)*10.4,0,1);
       a.setXYZ(i,x-.008*up,y+up*.027,z-.021*up)
      }
     }
     hair.computeBoundingSphere()
    }else if(kind==='brow'){
     o.material=o.material.clone();o.material.color.set(man?0x493c38:0x674b43);
     o.position.y+=man?-.0008:.00072
    }
   }
   head.name='Portrait · '+id;
   this.details(head,man);Portraits.models.set(id,head);
   Portraits.materials.set(id+'-skin',skin)
  }
 },
 collar(face,body,man){
  // The standard portraits include lower neck polygons tucked under a coat.
  // Sew these back into the sleeveless costume and share boundary normals.
  const bound=man?1.535:1.419;
  const P=face.attributes.position,U=body.attributes.position;
  const low=[],keep=[],id=(a,i)=>[a.getX(i),a.getY(i),a.getZ(i)].map(v=>Math.round(v*15000)).join();
  const known=new Map(),extras=[];
  for(let i=0;i<U.count;i++)if(U.getY(i)>bound-.216)known.set(id(U,i),i);
  const replace=i=>{
   const key=id(P,i);
   if(known.has(key))return known.get(key);
   known.set(key,U.count+extras.length);extras.push(i);return known.get(key)
  };
  for(let j=0,l=face.index.array;j<l.length;j+=3){
   const a=l[j],b=l[j+1],c=l[j+2];
   const mean=(P.getY(a)+P.getY(b)+P.getY(c))/3;
   if(mean<bound)low.push(replace(a),replace(b),replace(c));
   else keep.push(a,b,c)
  }
  face.setIndex(keep);
  for(const [name,a] of Object.entries(body.attributes)){
   const w=a.itemSize,buf=new a.array.constructor((U.count+extras.length)*w);
   buf.set(a.array);
   for(let j=0;j<extras.length;j++){
    const l=face.attributes[name],index=extras[j],q=(U.count+j)*w;
    if(name==='uv'){buf[q]=0;buf[q+1]=1}
    else for(let k=0;k<w;k++)buf[q+k]=l.array[index*w+k]
   }
   body.setAttribute(name,new T.BufferAttribute(buf,w,a.normalized))
  }
  body.setIndex([...body.index.array,...low]);body.computeVertexNormals();body.computeBoundingSphere();
  face.computeVertexNormals();
  const fn=face.attributes.normal,bn=body.attributes.normal,t=new V(),a=new V();
  for(let i=0;i<P.count;i++){
   const k=known.get(id(P,i));if(k===undefined)continue;
   t.fromBufferAttribute(fn,i);a.fromBufferAttribute(bn,k);
   if(t.lengthSq()>.4&&a.lengthSq()>.4){
    t.add(a).normalize();fn.setXYZ(i,t.x,t.y,t.z);bn.setXYZ(k,t.x,t.y,t.z)
   }
  }
 },
 contour(g,spec,man){
  const p=g.attributes.position,j=new V(...spec.joints.head).add(new V(...spec.eye));
  const smooth=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
  const peak=(v,x,w)=>Math.exp(-(((v-x)/w)**2));
  for(let i=0;i<p.count;i++){
   const x=p.getX(i)-j.x,y=p.getY(i)-j.y,z=p.getZ(i)-j.z;
   const u=Math.abs(x),front=smooth(-.02,.048,z),lower=peak(y,-.078,.033);
   const jaw=(man?.089:-.081)*lower*smooth(-.068,-.003,z)*smooth(.081,.056,u);
   const cheek=peak(y,-.027,.016)*peak(u,.042,.019)*front;
   const nose=peak(u,0,.014)*peak(y,-.032,.016)*front;
   const chin=lower*peak(u,0,.037)*front;
   const lip=peak(y,-.068,.012)*peak(u,0,.019)*front;
   p.setXYZ(i,j.x+x*(1+jaw+.027*cheek-.087*nose),j.y+y+chin*(man?-.0022:.0014)+.0011*cheek,
    j.z+z+.0019*cheek+(man?.0027:.0013)*nose+chin*(man?.0026:.0012)+lip*.00146)
  }
  g.computeBoundingSphere()
 },
 details(head,man){
  // Sports glasses stay on the forehead so the swimmer's eyes remain visible.
  const mat=(color,metal=.24,rough=.474)=>{
   const m=new T.MeshStandardMaterial({color,metalness:metal,roughness:rough,envMapIntensity:.691});
   m.name='Eyewear';return m
  };
  const make=(g,m,x=0,y=0,z=0)=>{
   const o=new T.Mesh(g,m);o.position.set(x,y,z);o.name='Race / trim';head.add(o);return o
  };
  const tube=(points,r,m)=>make(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new V(...a))),Math.max(8,points.length*3),r,7,false),m);
  const white=mat(0xeaf8fa,.27),dark=mat(0x142733,.28);
  if(man){
   // Small wireless ear hooks.
   for(const k of [-1,1]){
    tube([[k*.069,.0265,-.013],[k*.075,.0362,-.024],[k*.078,.039,-.033],[k*.08,.028,-.045],[k*.078,.021,-.047]],.00247,dark);
    const bud=make(new T.SphereGeometry(.0053,10,7),white,k*.075,.025,-.018);bud.scale.y=1.32
   }
  }else{
   const aqua=mat(0x14bbc7,.15),mirror=mat(0x146184,.63,.214);
   const geom=new T.SphereGeometry(1,22,10);
   for(const k of [-1,1]){
    const x=k*.031,y=.092,z=.0755;
    const gasket=make(geom,dark,x,y,z-.004);gasket.scale.set(.0318,.0196,.0127);gasket.rotation.set(-.21,k*.332,k*.107);
    const rim=make(geom,white,x+k*.002,y,z);rim.scale.set(.0308,.018,.0129);rim.rotation.copy(gasket.rotation);
    const lens=make(geom,mirror,x+k*.003,y+.001,z+.003);
    lens.scale.set(.0277,.0164,.0125);lens.rotation.copy(gasket.rotation);
    tube([[k*.053,.096,.061],[k*.066,.088,.016],[k*.078,.078,-.018],[k*.072,.079,-.081],[k*.048,.081,-.121],[0,.082,-.128]],.00455,aqua);
    tube([[k*.012,.097,.079],[0,.101,.083],[-k*.004,.099,.082]],.00324,dark);
    tube([[k*.024,.102,.0898],[k*.031,.104,.0889],[k*.037,.104,.0863]],.00114,aqua)
   }
  }
 },
 shade(a,m){
  const man=m.userData.pace==='kai';
  if(!a.field)DriverHands.prepare(a);
  m.customProgramCacheKey=()=>m.name+(a.field?'field':'campus');
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{clothing:a.clothing,insideLight:a.interior});
   const link='varying vec3 fitPos;varying vec2 trim;\n';
   s.vertexShader=link+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfitPos=position;trim=uv;');
   s.fragmentShader=link+'uniform vec3 clothing;uniform float insideLight;\n'+this.cut+(man?'#define PACE_COACH\n':'')+s.fragmentShader
    .replace('#include <map_fragment>',this.fabric)
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.672,.523,wear);')
    .replace('#include <opaque_fragment>',`
     float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.3);
     outgoingLight*=trim.y;
     outgoingLight+=diffuseColor.rgb*(vec3(.31,.28,.25)*insideLight+vec3(.072,.037,.027)*(1.-wear));
     outgoingLight+=rim*mix(vec3(.036,.021,.012),vec3(.022,.034,.044),wear);
     #include <opaque_fragment>
    `);
   if(!a.field)DriverHands.add(a,s)
  }
 },
 cut:`
 float edgeBand(float p,float w){
  float v=clamp(.64*fwidth(p),.0005,.016);
  return 1.-smoothstep(w-v,w+v,abs(p));
 }
 float boundary(float p){
  float v=clamp(.6*fwidth(p),.0003,.015);return smoothstep(-v,v,p);
 }
 `,
 fabric:`
  float x=abs(fitPos.x),y=fitPos.y,z=fitPos.z;
  float front=smoothstep(-.049,.046,z);
  float armpit=trim.x;
  float notArm=1.-smoothstep(.31,.38,armpit);
  vec3 midnight=vec3(.007,.019,.042);
  vec3 white=vec3(.817,.924,.96);
  vec3 accent=mix(clothing,vec3(.014,.645,.642),.37);
  vec3 panel=mix(midnight,clothing,.36);
  float wear=0.;
  float line=0.;
  float motif=0.;
 #ifdef PACE_COACH
  vec3 skin=vec3(.572,.278,.172);
  float waist=y-1.047+.09*x;
  float leg=y-.721-.029*smoothstep(.086,.208,x);
  float neckline=mix(1.479,1.328,front)+.243*smoothstep(.007,.119,x);
  float side=.132-.029*front+.011*pow(clamp((y-1.293)*5.9,0.,1.),2.)-x;
  float neck=neckline-y;
  float trimEdge=min(neck,max(1.141-y,side));
  wear=boundary(leg)*max(boundary(1.135-y),boundary(trimEdge))*notArm;
  panel=mix(midnight,mix(vec3(.052,.067,.084),clothing,.77),boundary(waist));
  float cutX=z+.017-.035*sin(6.2*y);
  float hem=1.-boundary(waist);
  panel=mix(panel,vec3(.012,.019,.022),edgeBand(waist+.017,.019));
  line=max(edgeBand(leg-.015,.0035)*hem,edgeBand(leg-.024,.0014)*hem);
  motif=max(edgeBand(cutX,.012)*hem*smoothstep(.12,.169,x),edgeBand(trimEdge-.005,.007)*(1.-hem));
  panel=mix(panel,vec3(.92,.247,.053),motif);
  line=max(line,edgeBand(trimEdge-.018,.00154)*(1.-hem));
  vec2 mark=vec2(fitPos.x-.058,y-1.287);
  line=max(line,edgeBand(mark.y-.457*mark.x,.0021)*edgeBand(mark.x,.019)*front);
  line=max(line,edgeBand(mark.y-.457*mark.x+.008,.0015)*edgeBand(mark.x,.012)*front);
  float wrist=dot(vec2(x-.533,y-1.114),vec2(.704,-.711));
  float wrap=edgeBand(wrist,.019)*smoothstep(.465,.51,x);
  skin=mix(skin,mix(midnight,white,edgeBand(wrist,.0017)),wrap);
 #else
  vec3 skin=vec3(.671,.361,.238);
  // Two independent pieces in bind space. The broad underband and
  // crossed shoulder straps remain aligned as the swimmer raises her arms.
  float seat=mix(.766,.784,front);
  float rise=mix(.101,.122,front)*smoothstep(.024,.177,x);
  float leg=y-(seat+rise);
  float belt=.940+.014*smoothstep(.034,.171,x)-y;
  float lower=min(leg,belt);
  float band=y-(1.148+.008*smoothstep(.103,.17,x));
  float neckline=1.289+.049*smoothstep(.0,.093,x);
  float cups=min(neckline-y,.148-x+max(0.,1.32-y)*.29);
  float back=1.204-y;
  float strapX=mix(.023+.079*smoothstep(1.242,1.377,y),.088+.015*smoothstep(1.315,1.406,y),front);
  float strap=min(.0154-abs(x-strapX),y-1.171);
  float upper=min(band,max(strap,mix(back,cups,front)));
  float border=max(lower,upper);
  wear=boundary(border)*notArm;
  float surf=x-.099-.030*sin((y-1.22)*17.);
  vec3 lagoon=mix(vec3(.006,.102,.148),clothing,.81);
  vec3 trimColor=mix(vec3(.019,.644,.591),clothing,.49);
  panel=mix(lagoon,trimColor,boundary(surf));
  float hem=max(edgeBand(belt-.012,.012),edgeBand(band-.014,.014));
  panel=mix(panel,mix(midnight,clothing,.52),hem);
  float pipes=max(edgeBand(band-.024,.0025),edgeBand(belt-.022,.0022));
  line=max(max(edgeBand(border-.004,.0027),pipes),edgeBand(surf+.013,.0017)*front);
  panel=mix(panel,vec3(.97,.602,.163),edgeBand(surf+.005,.003)*front);
  float badge=edgeBand(fitPos.x,.016)*front;
  line=max(line,badge*edgeBand(y-1.165-.0038*sin(fitPos.x*187.),.0019));
  // Soft abdominal form and ambient occlusion along the stitched edges.
  skin*=1.-.092*exp(-abs(border)*159.);
  float navel=length(vec2(x,(y-1.016)*.7));
  skin*=1.-.25*(1.-smoothstep(.002,.009,navel))*front;
  float wrist=dot(vec2(x-.457,y-1.052),vec2(.691,-.722));
  float wrap=edgeBand(wrist,.013)*smoothstep(.398,.427,fitPos.x);
  skin=mix(skin,mix(accent,white,edgeBand(wrist,.002)),wrap);
 #endif
  panel=mix(panel,white,clamp(line*.96,0.,1.));
  float closeUp=1.-smoothstep(.0008,.0026,fwidth(x)+fwidth(y));
  panel*=1.+.074*closeUp*sin((x+.619*y)*3842.)*sin(y*2124.);
  diffuseColor.rgb=mix(skin,panel,wear);
 `
};
