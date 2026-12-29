'use strict';
// Small indexed sweeps used for original mounted specimens. A rotation-
// minimizing frame keeps thin crests and curved ribs from flipping over.
const Specimen=(()=>{
 const P=p=>p.isVector3?p:new V(...p),C=(a,b,t)=>P(a).clone().lerp(P(b),t);
 function path(ps){return new T.CatmullRomCurve3(ps.map(P),false,'centripetal')}
 function mix(a,b,t){return [lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]}
 class Cast{
  constructor(seed=905){
   this.seed=seed;this.xyz=[];this.color=[];this.faces=[];
   this.frame=new T.Matrix4();this.unit=1;this.grit=.028
  }
  random(){return ((this.seed=(Math.imul(1664525,this.seed)+1013904223)>>>0)/4294967296)-.5}
  mount(x,y,z,a=0,size=1){
   this.frame.makeRotationY(a).scale(new V(size,size,size)).setPosition(x,y,z);
   this.unit=size
  }
  // rr gives the radius at every station, or one shared radius. flat
  // scales the radius normal to 'width'. A tube can thus be flattened
  // to a blade or an eccentric cross-section without an extra material.
  tube(ps,rr,shade,n=7,flat=1,width=null,drift=.055){
   const p=ps.map(P),N=p.length;
   if(N<2)return;
   let old,prev,dir,ref=width&&P(width).clone();
   const start=this.xyz.length/3;
   const r=shade>>16,g=(shade>>8)&255,b=shade&255;
   const h=new V(),v=new V(),q=new V(),d=new V(),a=new V(),t=new V();
   for(let i=0;i<N;i++){
    const u=p[i];
    if(i>0)t.subVectors(u,p[i-1]).normalize();else t.set(0,0,0);
    if(i<N-1)t.add(d.subVectors(p[i+1],u).normalize());
    if(t.lengthSq()<.000001)t.set(0,1,0);else t.normalize();
    if(!ref)ref=Math.abs(t.z)<.834?new V(0,0,1):new V(1,0,0);
    h.copy(ref).addScaledVector(t,-t.dot(ref));
    if(h.lengthSq()<.00001)h.crossVectors(t,Math.abs(t.x)<.732?new V(1,0,0):new V(0,0,1));
    h.normalize();ref.copy(h);v.crossVectors(t,h).normalize();
    const rad=(Array.isArray(rr)?rr[i]:rr),w=Array.isArray(flat)?flat[i]:flat;
    const offset=this.xyz.length/3;
    const fade=1+this.random()*drift;
    for(let j=0;j<n;j++){
     const angle=j*tau/n+.033*Math.sin(i*1.724),k=rad*(1+this.random()*this.grit);
     a.copy(u).addScaledVector(h,k*Math.cos(angle)).addScaledVector(v,k*w*Math.sin(angle)).applyMatrix4(this.frame);
     this.xyz.push(a.x,a.y,a.z);
     const val=fade+this.random()*drift;
     this.color.push(Math.min(255,r*val),Math.min(255,g*val),Math.min(255,b*val));
     if(i){
      const next=(j+1)%n;
      this.faces.push(prev+j,prev+next,offset+j,offset+j,prev+next,offset+next)
     }
    }
    prev=offset
   }
   for(let j=1;j<n-1;j++)this.faces.push(start,start+1+j,start+j,prev,prev+j,prev+j+1)
  }
  rod(a,b,r,c,n=7,e=1,flat=1,axis){
   this.tube([a,b],[r,r*e],c,n,flat,axis)
  }
  mould(a,b,r,c,n=9,flat=1,width,profile=null){
   const range=profile||[[.002,.56],[.062,1],[.196,.765],[.54,.583],[.827,.767],[.931,1.08],[1,.747]];
   this.tube(range.map(m=>C(a,b,m[0])),range.map(m=>m[1]*r),c,n,flat,width,.119)
  }
  oval(p,size,c,n=9){
   const [x,y,z]=p,[u,v,w]=size;
   this.tube([-.98,-.724,-.28,.28,.724,.98].map(k=>[x,y+k*v,z]),
    [.228,.698,.957,.957,.698,.228].map(k=>u*k),c,n,w/u,[1,0,0],.074)
  }
  curve(points,r,c,n=6,count=0,flat=1,axis=null){
   if(!count){this.tube(points,r,c,n,flat,axis,.078);return}
   const arc=path(points),ps=arc.getPoints(count),rs=[];
   for(let i=0;i<=count;i++){
    if(!Array.isArray(r)){rs.push(r);continue}
    const w=i*(r.length-1)/count,k=Math.floor(w);
    rs.push(lerp(r[k],r[Math.min(r.length-1,k+1)],w-k))
   }
   this.tube(ps,rs,c,n,flat,axis,.078)
  }
  mesh(material,title,group){
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(this.xyz,3));
   g.setAttribute('color',new T.Uint8BufferAttribute(this.color,3,true));
   g.setIndex(this.faces);g.computeVertexNormals();g.computeBoundingSphere();
   const a=g.attributes.normal.array,b=new Int8Array(a.length);
   for(let i=0;i<a.length;i++)b[i]=Math.round(127*a[i]);
   g.setAttribute('normal',new T.BufferAttribute(b,3,true));
   const obj=new T.Mesh(g,material);obj.name=title;
   obj.castShadow=false;obj.receiveShadow=false;
   if(group)group.add(obj);
   this.xyz=this.color=this.faces=null;
   return obj
  }
 }
 function mineral(r,kind='fossil'){
  // Painted recesses, top spots and rim light are evaluated in gallery
  // space so the overhead and underside of every bone read differently.
  const unity=kind==='fossil'?1:kind==='ivory'?.23:0;
  return new T.ShaderMaterial({
   vertexColors:true,side:T.DoubleSide,
   uniforms:{hues:r.show,roughness:{value:unity}},
   vertexShader:`
    varying vec3 P,N,VW,tint;
    void main(){
     vec4 eye=modelViewMatrix*vec4(position,1.);
     P=position;N=normal;VW=normalize((viewMatrix*vec4((modelMatrix*vec4(position,1.)).xyz-cameraPosition,0.)).xyz);
     tint=pow(color,vec3(2.2));
     gl_Position=projectionMatrix*eye;
    }`,
   fragmentShader:`
    varying vec3 P,N,VW,tint;
    uniform vec3 hues;uniform float roughness;
    float hash31(vec3 p){
     p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
    }
    float strata(vec3 p){
     vec3 t=fract(p);t*=t*(3.-2.*t);
     vec3 q=floor(p);
     vec4 s=vec4(hash31(q),hash31(q+vec3(1,0,0)),hash31(q+vec3(0,1,0)),hash31(q+vec3(1,1,0)));
     q.z+=1.;
     vec4 j=vec4(hash31(q),hash31(q+vec3(1,0,0)),hash31(q+vec3(0,1,0)),hash31(q+vec3(1,1,0)));
     vec4 e=mix(s,j,t.z);
     return mix(mix(e.x,e.y,t.x),mix(e.z,e.w,t.x),t.y);
    }
    void main(){
     vec3 N0=normalize(N);
     vec3 face=normalize(cross(dFdx(P),dFdy(P)));
     if(dot(face,N0)<0.)face=-face;
     vec3 norm=normalize(mix(N0,face,.217*roughness));
     float a=strata(P*13.7),b=hash31(floor(P*157.)),f=strata(P*vec3(50.,34.,53.));
     float oxidized=clamp(.68*a+.228*f+.20*b,.0,1.);
     vec3 skin=mix(tint,tint*mix(vec3(.342,.388,.414),vec3(1.515,1.409,1.266),oxidized),roughness);
     float pool=clamp(.516+.242*cos(.81*P.x-1.304*P.z)+.242*sin(2.163*P.x+.645*P.z),0.,1.);
     float key=max(dot(norm,normalize(vec3(-.36,.83,.47))),0.);
     float back=max(dot(norm,normalize(vec3(.17,.72,-.71))),0.);
     float edge=max(dot(norm,normalize(vec3(.57,-.49,.43))),0.);
     vec3 color=skin*vec3(.244,.226,.215);
     color+=skin*(key*vec3(1.43,1.288,1.142)*(.588+1.37*pool)+back*vec3(.912,1.055,1.286)+edge*vec3(.591,.58,.521));
     vec3 toEye=normalize(-VW);
     vec3 viewN=normalize(normalMatrix*norm);
     float rim=pow(max(0.,1.-abs(dot(viewN,toEye))),2.35);
     color+=skin*rim*(vec3(.556,.674,.723)+hues*.876)*roughness;
     color+=vec3(.26,.22,.188)*pow(max(.0,dot(norm,normalize(vec3(.062,.922,.35)))),13.)*roughness*pool;
     float albedo=mix(.643,.298,roughness);
     color*=albedo*mix(.38,1.,smoothstep(.784,1.68,P.y));
     color+=tint*roughness*hues*(.113*back+.176*rim);
     color+=vec3(.154,.175,.192)*roughness*rim*pow(back,3.4);
     gl_FragColor=vec4(color,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`.replace('varying vec3 P,N,VW,tint;','varying vec3 P,N,VW,tint;uniform mat3 normalMatrix;')
  })
 }
 return {Cast,path,P,C,mix,mineral}
})();
