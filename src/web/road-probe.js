'use strict';
// Street-level environment probe. A depth value in the alpha channel lets the
// reflection follow the exact panel position between staggered probe refreshes.
// Each face is a single draw. No second copy of the full scene is rendered.
class RoadProbe{
 constructor(resources){
  this.owned=resources;
  this.map={value:null};this.origin={value:new V()};this.amount={value:0};
  this.scene=new T.Scene();this.last=-100;this.renders=0;this.ready=false;
  this.rows=[];this.cast=new T.Color();this.fixed=0;
 }
 init(){
  this.max=9936;
  const n=this.max,arr=this.data=new Float32Array(n*4*8);
  const ib=new Uint16Array(n*6);
  for(let i=0,j=0;i<n*4;i+=4){
   ib[j++]=i;ib[j++]=i+1;ib[j++]=i+2;
   ib[j++]=i;ib[j++]=i+2;ib[j++]=i+3
  }
  const geo=this.geo=new T.BufferGeometry(),b=this.buffer=new T.InterleavedBuffer(arr,8);
  b.setUsage(T.DynamicDrawUsage);
  geo.setIndex(new T.BufferAttribute(ib,1));
  geo.setAttribute('position',new T.InterleavedBufferAttribute(b,3,0));
  geo.setAttribute('uv',new T.InterleavedBufferAttribute(b,2,3));
  geo.setAttribute('tint',new T.InterleavedBufferAttribute(b,3,5));
  const u=this.u={
   branches:{value:Grove.atlas},sundial:sky.material.uniforms.lightDir,
   frost:snowAmount,rain:rainAmount,dark:{value:0},late:{value:0},
   plain:{value:groundTex},radius:{value:D.r},dome:{value:null},mist:sky.material.uniforms.horizon
  };
  const mat=new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,
   vertexShader:`
    attribute vec3 tint;
    varying vec3 ray,shade;
    varying vec2 coords;
    void main(){
     ray=position-cameraPosition;
     shade=tint;coords=uv;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
   fragmentShader:`
    uniform sampler2D branches,plain,dome;
    uniform float radius,frost,rain,dark,late;
    uniform vec3 sundial,mist;
    varying vec3 ray,shade;
    varying vec2 coords;
    void main(){
     float kind=shade.x,dist=length(ray);
     vec3 d=ray/max(.001,dist);
     vec3 day=mix(vec3(1.),vec3(1.,.682,.405),late)*mix(1.,.61,max(rain,frost));
     vec3 light=mix(day,vec3(.046,.062,.095),dark);
     vec3 albedo;
     if(kind>4.5&&kind<5.5){
      if(d.y<-.019){
       float t=clamp(1.17/-d.y,1.,51.);
       vec2 p=cameraPosition.xz+ray.xz*t/dist;
       albedo=texture2D(plain,.5+vec2(1.,-1.)*p/(radius*2.)).rgb;
       albedo=mix(vec3(.081,.096,.119),albedo*.83,smoothstep(2.1,6.3,t));
       albedo=mix(albedo,vec3(.64,.71,.79),frost*.73)*light;
       dist=t;
      }else{
       float az=atan(d.z,d.x)-atan(sundial.z,sundial.x);
       vec2 p=vec2(az*.15915494+.595,asin(clamp(d.y,0.,.99999))*.63661977);
       float s=max(dot(d,sundial),0.);
       vec3 sky=texture2D(dome,p).rgb*mix(vec3(1.),vec3(1.16,.74,.47),late);
       albedo=mix(mist,sky,.33+.67*smoothstep(.0,.17,d.y))*(1.-dark);
       albedo+=dark*mix(vec3(.065,.085,.122),vec3(.009,.012,.031),smoothstep(.02,.94,d.y));
       albedo+=mix(vec3(.83,.72,.54),vec3(.36,.47,.7),dark)*pow(s,232.)*(1.-rain)*(1.-.8*dark);
      }
     }else if(kind<1.5){
      vec4 l=texture2D(branches,coords);
      if(l.a<.34)discard;
      albedo=mix(l.rgb*vec3(.41,.64,.29)*shade.y,vec3(.46,.52,.57),frost*.87)*light;
     }else if(kind<2.5){
      albedo=vec3(.074,.052,.042)*light;
     }else if(kind<3.5){
      vec2 q=fract(coords);
      float w=step(.161,q.x)*step(q.x,.83)*step(.272,q.y)*step(q.y,.903);
      float r=fract(dot(floor(coords),vec2(.3741,.318)));
      vec3 wall=vec3(.58,.534,.473)*shade.z;
      vec3 glass=vec3(.041,.094,.147)*(.413+.973*r);
      albedo=mix(wall,glass,w)*light*shade.y;
      albedo+=w*step(.62,r)*(dark+late*.363)*vec3(.986,.722,.333);
     }else if(kind<4.5){
      float windowBand=step(.51,coords.y)*step(coords.y,.922);
      albedo=mix(vec3(shade.x-4.,shade.yz),vec3(.047,.067,.093),windowBand)*light;
     }else{
      vec2 a=(coords-.5)*2.;
      float e=max(0.,1.-length(a));
      if(e<.013)discard;
      albedo=vec3(1.,.682,.251)*(.32+dark*6.+late*.9)*e*e;
     }
     gl_FragColor=vec4(albedo,sqrt(min(1.,dist/180.)));
    }`});
  this.obj=new T.Mesh(geo,mat);this.obj.frustumCulled=false;this.scene.add(this.obj);
  const target=this.target=new T.WebGLCubeRenderTarget(quality===2?192:112,{
   minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false});
  this.cam=new T.CubeCamera(.28,350,target);
  this.map.value=target.texture;
  this.owned.push(geo,mat,target);
  this.ready=true;
 }
 vertex(x,y,z,u,v,r,g,b){
  const d=this.data;
  let i=this.p;
  d[i++]=x;d[i++]=y;d[i++]=z;d[i++]=u;d[i++]=v;
  d[i++]=r;d[i++]=g;d[i++]=b;
  this.p=i
 }
 panel(x,z,X,Z,y,Y,type=2,g=0,b=0,u=0,v=0,U=1,VV=1){
  if(this.p>=this.data.length)return;
  this.vertex(x,y,z,u,v,type,g,b);
  this.vertex(X,y,Z,U,v,type,g,b);
  this.vertex(X,Y,Z,U,VV,type,g,b);
  this.vertex(x,Y,z,u,VV,type,g,b)
 }
 wall(x,z,X,Z,base,top,floors,col){
  const dx=X-x,dz=Z-z,l=Math.hypot(dx,dz);
  if(l<.1)return;
  const a=.45+.617*Math.abs((dx*.58+dz*.81)/l);
  this.panel(x,z,X,Z,base,top,3,a,col,0,0,Math.round(l/3.68),floors)
 }
 fill(cx,cy,cz){
  this.p=0;this.anchor=[cx,cy,cz];
  // Static local geometry. Rebuild only when leaving the inner 35-metre cell.
  for(let i=0;i<4;i++){
   const a=i*PI*.5,b=a+PI*.5;
   this.panel(cx+194*Math.cos(a),cz+194*Math.sin(a),cx+194*Math.cos(b),cz+194*Math.sin(b),cy-139,cy+139,5)
  }
  for(const y of [cy-139,cy+139]){
   for(const [x,z] of [[-140,-140],[-140,140],[140,140],[140,-140]])this.vertex(cx+x,y,cz+z,0,0,5,0,0)
  }
  for(const b of D.b){
   if(b.k==='cover'||(cx-b.x)**2+(cz-b.z)**2>227**2)continue;
   for(const p of b.p){
    let last=p[p.length-1];
    for(const pt of p){
     this.wall(last[0],last[1],pt[0],pt[1],b.y-b.h-1.2,b.y,Math.max(1,b.l||Math.round(b.h/4)),b.k==='res'?.77:.92);
     last=pt
    }
   }
  }
  // The same pole and tree origins, crown heights and projected diameters used
  // in woodland(). Crossed quads cost four triangles per reflected crown.
  for(let i=0;i<lamps.length;i+=3){
   const x=lamps[i],y=lamps[i+1],z=lamps[i+2];
   if((x-cx)**2+(z-cz)**2>123**2)continue;
   const foot=lampFeet[i],u=foot?.x??x,v=foot?.z??z;
   if(!foot?.paired){
    this.panel(u-.139,v,u+.139,v,y-9.2,y);
    this.panel(u,v-.139,u,v+.139,y-9.2,y)
   }
   if(foot)this.panel(u,v,x,z,y-.324,y-.152);
   this.panel(x-.83,z,x+.83,z,y-.83,y+.83,6);
   this.panel(x,z-.83,x,z+.83,y-.83,y+.83,6)
  }
  for(const tree of visibleTrees){
   const x=tree[0],z=tree[1];
   if((x-cx)**2+(z-cz)**2>110**2)continue;
   const y=tree[3]??height(x,z),s=tree[2]/100,h=s*(tropic?11:9.2);
   const pine=tree[4]===1,palm=tree[4]===2,w=(tree[5]||4*s)*(pine?1.064:1.55);
   const base=y+h*(pine?.051:palm?.721:.35),top=y+h*(pine?1.413:1.287),v=pine?0:.5;
   this.panel(x-.151*s,z,x+.151*s,z,y-.15,y+.81*h);
   this.panel(x,z-.151*s,x,z+.151*s,y-.15,y+.81*h);
   this.panel(x-w,z,x+w,z,base,top,1,.76,0,.006,v+.006,.494,v+.494);
   this.panel(x,z-w,x,z+w,base,top,1,.68,0,.506,v+.006,.994,v+.494)
  }
  this.fixed=this.p
 }
 traffic(cx,cz){
  this.p=this.fixed;
  for(const t of RoadFleet.shown){
   if(t.hidden||(cx-t.x)**2+(cz-t.z)**2>37**2)continue;
   const {x,z,dx,dz,w,l}=t,y=t.y+.175;
   if(!Number.isFinite(x+z+dx+dz+l+w+y))continue;
   const c=this.cast.set(t.color),r=4+Math.min(.465,c.r*.51),g=c.g*.51,b=c.b*.51;
   const h=y+1.351;
   const u=dx*l,v=dz*l,a=dz*w,d=-dx*w;
   this.panel(x+a-u,z+d-v,x+a+u,z+d+v,y,h,r,g,b);
   this.panel(x-a-u,z-d-v,x-a+u,z-d+v,y,h,r,g,b);
   this.panel(x-a-u,z-d-v,x+a-u,z+d-v,y,h,r,g,b);
   this.panel(x-a+u,z-d+v,x+a+u,z+d+v,y,h,r,g,b)
  }
 }
 update(car,opts,base){
  if(!quality||!Grove.atlas||!StreetFX.maps.sky||contextLost){this.amount.value=0;return}
  const x=car.x,z=car.z,y=base+1.17,time=performance.now(),p=this.origin.value;
  const distance=Math.hypot(p.x-x,p.y-y,p.z-z);
  const key=lights+String(winter)+String(shower)+quality;
  const once=key!==this.key||!this.ready;
  if(!once&&distance<.243&&time-this.last<316)return;
  if(!once&&distance<2.6&&time-this.last<(quality===1?73:39))return;
  if(!once&&opts.inside&&time-this.last<186)return;
  if(!this.ready)this.init();
  this.key=key;
  let offset=this.fixed;
  if(!this.anchor||Math.hypot(this.anchor[0]-x,this.anchor[2]-z)>34){
   this.fill(x,y,z);
   offset=0
  }
  this.traffic(x,z);
  this.buffer.clearUpdateRanges();
  if(this.p>offset){
   this.buffer.addUpdateRange(offset,this.p-offset);this.buffer.needsUpdate=true
  }
  this.geo.setDrawRange(0,this.p/32*6);
  this.u.dome.value=lights==='gold'?StreetFX.maps.gold:(winter||shower)?StreetFX.maps.cloud:StreetFX.maps.sky;
  this.u.dark.value=+(lights==='night');this.u.late.value=+(lights==='gold');
  const shadows=renderer.shadowMap.enabled;
  renderer.shadowMap.enabled=false;
  try{
   this.cam.position.set(x,y,z);this.cam.update(renderer,this.scene);
   this.last=time;this.renders++;this.amount.value=1;p.set(x,y,z)
  }finally{renderer.shadowMap.enabled=shadows}
 }
}
