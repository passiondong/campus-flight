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
   FaceArt.seam(face,mesh);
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
  const bound=man?1.557:1.453;
  const P=face.attributes.position,U=body.attributes.position;
  const low=[],strip=[],keep=[],id=(a,i)=>[a.getX(i),a.getY(i),a.getZ(i)].map(v=>Math.round(v*15000)).join();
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
   if(mean<bound){low.push(replace(a),replace(b),replace(c));strip.push(a,b,c)}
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
  FaceArt.seam(face,body);
  const neck=new T.BufferGeometry();
  for(const [k,a]of Object.entries(face.attributes))neck.setAttribute(k,a);
  neck.setIndex(strip);neck.computeBoundingSphere();
  return neck
 },
 finishNecks(w){
  for(const id of ['lan','kai']){
   const spec=w.models.get(id);
   if(!spec)continue;
   const face=spec.pieces.find(([tag])=>tag===id+'-skin')[1];
   // Keep the same attributes and lighting across the join. The sports
   // fabric continues up the shoulder, other looks need the skin beneath.
   const neck=this.collar(face,spec.pieces[0][1],id==='kai');
   w.materials.set(id+'-neck',w.materials.get(id+'-skin'));
   for(const k of ['sport','smart','coats'])if(spec[k])spec[k].push([id+'-neck',neck])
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
    const x=k*.0294,y=.094,z=.0763;
    const gasket=make(geom,dark,x,y,z-.004);gasket.scale.set(.0292,.01735,.0113);gasket.rotation.set(-.21,k*.332,k*.107);
    const rim=make(geom,white,x+k*.002,y,z);rim.scale.set(.0278,.01594,.01134);rim.rotation.copy(gasket.rotation);
    const lens=make(geom,mirror,x+k*.003,y+.001,z+.003);
    lens.scale.set(.0256,.0149,.0111);lens.rotation.copy(gasket.rotation);
    tube([[k*.05,.096,.062],[k*.069,.083,.038],[k*.077,.071,-.006],[k*.076,.062,-.045],[k*.061,.054,-.083],[k*.039,.051,-.109],[0,.052,-.121]],.00381,aqua);
    tube([[k*.012,.097,.079],[0,.101,.083],[-k*.004,.099,.082]],.00324,dark);
    tube([[k*.024,.102,.0887],[k*.031,.104,.0878],[k*.037,.104,.0851]],.00114,aqua)
   }
  }
 },
 shade(a,m){
  const man=m.userData.pace==='kai';
  if(!a.field)DriverHands.prepare(a);
  m.customProgramCacheKey=()=>m.name+(a.field?'field':'campus');
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{grainMap:{value:SkinLight.pores()},clothing:a.clothing,insideLight:a.interior});
   const link='varying vec3 fitPos;varying vec2 trim;\n';
   s.vertexShader=link+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfitPos=position;trim=uv;');
   s.fragmentShader=link+Couture.bump+'uniform sampler2D grainMap;uniform vec3 clothing;uniform float insideLight;\n'+this.cut+(man?'#define PACE_COACH\n':'')+s.fragmentShader
    .replace('#include <map_fragment>',this.fabric)
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.646,.523,wear);')
    .replace('#include <normal_fragment_maps>',`
     #include <normal_fragment_maps>
     // Raised binding, compressed piping and an elastic edge against the skin.
     float liftEdge=.00092*exp(-borderDist*365.);
     float rib=edgeBand(borderDist-.004,.00168)*.00052;
     float seamHeight=(.00173+liftEdge+rib)*wear;
     float tension=.00054*sin(y*96.+1.14*sin(51.*x+44.*z))*(.41+.59*smoothstep(.076,.177,x));
     float spool=.000012*closeUp*sin(x*1364.-y*814.);
     normal=textileNormal(normal,-vViewPosition,seamHeight+wear*(tension+spool));
    `)
    .replace('#include <opaque_fragment>',`
     float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.3);
     outgoingLight*=trim.y;
     outgoingLight+=diffuseColor.rgb*(vec3(.31,.28,.25)*insideLight+vec3(.072,.037,.027)*(1.-wear));
     float sheen=pow(max(0.,dot(normal,normalize(normalize(vViewPosition)+vec3(-.49,.37,.71)))),27.);
     outgoingLight+=bare*sheen*diffuseColor.rgb*mix(.098,.17,wear);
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
 float roundMin(float a,float b,float d){
  float t=max(0.,d-abs(a-b))/d;return min(a,b)-t*t*d*.25;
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
  float neckline=mix(1.45,1.34,front)+.236*smoothstep(.028,.121,x);
  float side=.132-.029*front+.011*pow(clamp((y-1.293)*5.9,0.,1.),2.)-x;
  float neck=neckline-y;
  float trimEdge=min(neck,max(1.141-y,side));
  wear=boundary(leg)*max(boundary(1.14-y),boundary(trimEdge))*notArm;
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
  float borderDist=min(abs(trimEdge),abs(leg));
  float garmentEdge=min(abs(trimEdge),abs(waist));
  float sidePanel=smoothstep(.075,.18,x);
  panel*=1.-.16*sidePanel*front;
  panel=mix(panel,vec3(.892,.901,.893),.13*edgeBand(waist+.041,.0013));
  // Tone-on-tone jacquard on the jersey, compression-knit waistband on shorts.
  float entry=1.223+.312*x;
  float hinge=sin((y-entry)*258.+2.77*sin(x*63.+z*55.));
  float chevron=smoothstep(1.11,1.261,y)*(1.-smoothstep(1.323,1.433,y));
  panel*=1.+(.047*hinge+.083*sin((y-entry)*73.+z*31.))*chevron;
  panel=mix(panel,vec3(.81,.283,.064),edgeBand(y-entry,.0022)*front*.873);
  panel*=1.+.067*edgeBand(waist+.017,.017)*sin(x*1287.+z*717.);
  skin*=1.-.119*exp(-garmentEdge*185.);
  float clavicle=y-1.474-x*.272+.008*cos(x*38.);
  float collarbone=(.121*exp(-abs(clavicle)*96.)-.137*exp(-abs(clavicle-.011)*87.))*(1.-smoothstep(.085,.136,x));
  float breast=y-1.326-.052*smoothstep(.086,.175,x);
  float crease=exp(-abs(breast)*59.)*smoothstep(.032,.082,x)*(1.-smoothstep(.134,.191,x));
  float abline=x-.076-.013*cos(y*29.);
  skin*=1.+front*notArm*(collarbone-.098*crease-.056*exp(-abs(abline)*85.)*edgeBand(y-1.174,.091));
  skin*=1.-.061*(1.-front)*notArm*exp(-x*87.)*smoothstep(1.125,1.309,y);
 #else
  vec3 skin=vec3(.671,.361,.238);
  // The front flows into two narrow shoulder straps. On the back the straps
  // follow separate arcs. Keep the arm UV island clear when the arm rises.
  float seat=mix(.766,.785,front);
  float rise=mix(.103,.121,front)*smoothstep(.019,.176,x);
  float leg=y-(seat+rise);
  float belt=.941+.019*smoothstep(.034,.171,x)-y;
  float lower=min(leg,belt);
  float band=y-(1.151+.011*smoothstep(.087,.17,x));
  float progress=smoothstep(1.224,1.387,y);
  float strapCenter=.068+.028*progress;
  float width=.079-.014*smoothstep(1.225,1.307,y)-.051*smoothstep(1.28,1.385,y);
  float innerEdge=x-strapCenter+width+.011*(1.-progress);
  float outerEdge=strapCenter+width-x+.004*(1.-progress);
  float frontPiece=roundMin(innerEdge,outerEdge,.009);
  float collarCurve=1.263+.052*smoothstep(.0,.102,x)+.11*smoothstep(.082,.108,x);
  frontPiece=roundMin(frontPiece,collarCurve-y+.044*smoothstep(.077,.117,x),.012);
  float bandOnShoulder=min(.0115-abs(x-(.092+.004*smoothstep(1.327,1.394,y))),y-1.295);
  frontPiece=-roundMin(-bandOnShoulder,-frontPiece,.009);
  float strapX=.021+.075*smoothstep(1.202,1.397,y);
  float strapBack=.0142-abs(x-strapX);
  float backPiece=-roundMin(-strapBack,y-1.202,.011);
  float angleMix=smoothstep(-.034,.028,z);
  float upper=min(band,mix(backPiece,frontPiece,angleMix));
  float border=max(lower,upper);
  float shoulder=smoothstep(1.269,1.34,y)*(1.-smoothstep(.111,.128,x));
  notArm=max(notArm,shoulder);
  wear=boundary(border)*notArm;
  float surf=x-.106-.028*sin((y-1.203)*19.+z*4.)-.028*smoothstep(1.302,1.39,y);
  vec3 lagoon=mix(vec3(.005,.123,.182),clothing,.81);
  vec3 trimColor=mix(vec3(.02,.554,.596),clothing,.35);
  float inkWave=sin(x*51.+y*39.)+.42*sin(y*93.+z*37.);
  float marble=sin(inkWave*3.5+z*61.+y*85.);
  float flow=sin(y*276.+inkWave*2.8);
  panel=mix(lagoon,trimColor,boundary(surf)*.937);
  panel=mix(panel,trimColor,.136*(.5+.5*marble)*(.76+.24*flow));
  float hem=max(edgeBand(belt-.011,.011),edgeBand(band-.012,.012));
  panel=mix(panel,mix(midnight,clothing,.271),hem);
  float pipes=max(edgeBand(band-.022,.0018),edgeBand(belt-.021,.0019));
  line=max(max(edgeBand(border-.003,.00175),pipes),edgeBand(surf+.014,.0016)*front);
  panel=mix(panel,vec3(.965,.498,.121),edgeBand(surf+.005,.0029)*front);
  float badge=edgeBand(fitPos.x,.0155)*front;
  line=max(line,badge*edgeBand(y-1.164-.0038*sin(fitPos.x*187.),.00173));
  float stitch=edgeBand(border-.006,.00076)*(.5+.5*sin(1841.*y+1092.*x+z*319.));
  panel*=1.-stitch*.22;
  skin*=1.-.136*exp(-abs(border)*192.);
  float wrist=dot(vec2(x-.457,y-1.052),vec2(.691,-.722));
  float wrap=edgeBand(wrist,.013)*smoothstep(.398,.427,fitPos.x);
  skin=mix(skin,mix(accent,white,edgeBand(wrist,.00168)),wrap);
  float navel=length(vec2(x,(y-1.016)*.73));
  skin*=1.-.272*(1.-smoothstep(.0019,.0086,navel))*front;
  float belly=smoothstep(.923,1.038,y)*(1.-smoothstep(1.094,1.175,y))*front;
  skin*=1.-belly*(.044*exp(-x*100.)+.046*exp(-abs(x-.052)*94.));
  float collarY=y-1.391-.28*x;
  float hollow=exp(-abs(collarY-.012)*98.);
  float lift=exp(-abs(collarY)*119.);
  skin*=1.+(.08*lift-.107*hollow)*front*notArm*(1.-smoothstep(.083,.126,x));
  float borderDist=abs(border);
 #endif
  panel=mix(panel,white,clamp(line*.96,0.,1.));
  float closeUp=1.-smoothstep(.0008,.0026,fwidth(x)+fwidth(y));
  panel*=1.+.074*closeUp*sin((x+.619*y)*3842.)*sin(y*2124.);
  vec2 skinUV=vec2(fitPos.x+.36*z,y-.21*z);
  vec3 pores=texture2D(grainMap,skinUV*9.547).rgb-.5;
  vec3 grain=texture2D(grainMap,skinUV*1.06).rgb-.5;
  float bare=1.-smoothstep(1.511,1.562,y);
 #ifndef PACE_COACH
  bare=1.-smoothstep(1.39,1.445,y);
 #endif
  float kneeY=fitPos.y;
 #ifdef PACE_COACH
  kneeY-=.043;
 #endif
  float joint=1.-smoothstep(.0,.069,abs(kneeY-.485));
  float calf=1.-smoothstep(.0,.117,abs(kneeY-.361));
  float tendon=.063*calf*exp(-abs(x-.106)*55.);
  float edge=exp(-borderDist*293.);
  skin*=1.+bare*(grain.x*.042+pores.x*.07+tendon*front);
  skin*=mix(vec3(1.),vec3(1.027,.951,.921),joint*front*bare);
  panel*=1.+closeUp*pores.y*.126-.179*edge+.067*edgeBand(borderDist-.007,.0012);
  diffuseColor.rgb=mix(skin,panel,wear);
 `
};
