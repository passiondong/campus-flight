'use strict';
// Static casts never deform. Bake a soft silhouette from the actual
// triangles once instead of rendering another light pass every frame.
const FossilLight=(()=>{
 function imprint(models,w,h,box,project){
  const [x,y,X,Y]=box,sx=w/(X-x),sy=h/(Y-y),buf=new Uint8Array(w*h);
  for(const mesh of models){
   const g=mesh.geometry,pts=g.attributes.position.array,idx=g.index.array,uv=new Float32Array(pts.length/3*2);
   for(let i=0,j=0;i<pts.length;i+=3){
    const [u,v]=project(pts[i],pts[i+1],pts[i+2]);uv[j++]=(u-x)*sx;uv[j++]=(v-y)*sy
   }
   for(let i=0;i<idx.length;i+=3){
    let a=2*idx[i],b=2*idx[i+1],c=2*idx[i+2],temp;
    if(uv[a+1]>uv[b+1]){temp=a;a=b;b=temp}
    if(uv[a+1]>uv[c+1]){temp=a;a=c;c=temp}
    if(uv[b+1]>uv[c+1]){temp=b;b=c;c=temp}
    const p=uv[a+1],q=uv[b+1],r=uv[c+1],lo=Math.max(0,Math.ceil(p)),hi=Math.min(h-1,Math.floor(r));
    if(hi<lo||r-p<.0001)continue;
    const m=(uv[c]-uv[a])/(r-p),n=(uv[b]-uv[a])/(q-p||1),k=(uv[c]-uv[b])/(r-q||1);
    for(let j=lo;j<=hi;j++){
     const f=uv[a]+(j-p)*m,t=j<q?uv[a]+(j-p)*n:uv[b]+(j-q)*k;
     const first=Math.max(0,Math.round(Math.min(f,t))),last=Math.min(w-1,Math.round(Math.max(f,t)));
     if(last>=first)buf.fill(255,w*j+first,w*j+last+1)
    }
   }
  }
  const map=new T.DataTexture(buf,w,h,T.RedFormat,T.UnsignedByteType);
  map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;
  map.generateMipmaps=true;map.needsUpdate=true;
  return map
 }
 function paint(r,map,wall,box,origin){
  const [a,b,c,d]=box;
  const mat=new T.ShaderMaterial({
   uniforms:{exposure:r.show,shadowPlate:{value:map},outer:{value:new T.Vector4(a,b,c-a,d-b)},tone:{value:origin}},
   vertexShader:'varying vec2 loc; void main(){loc=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:[
    'uniform sampler2D shadowPlate; uniform vec3 exposure; uniform vec4 outer; uniform float tone; varying vec2 loc;',
    'float grain(vec2 st){vec3 q=fract(vec3(st.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}',
    'float project(vec2 st,vec2 step){',
    ' float a=texture2D(shadowPlate,st,1.).r*.31;',
    ' a+=texture2D(shadowPlate,st+step,1.16).r*.1725;',
    ' a+=texture2D(shadowPlate,st-step,1.16).r*.1725;',
    ' a+=texture2D(shadowPlate,st+vec2(step.y,-step.x),1.16).r*.1725;',
    ' a+=texture2D(shadowPlate,st-vec2(step.y,-step.x),1.16).r*.1725;return a;}',
    'void main(){',
    wall? 'vec2 xy=loc+outer.xy+outer.zw*.5;':'vec2 xy=vec2(loc.x,-loc.y);',
    'vec2 coord=(xy-outer.xy)/outer.zw;',
    'float grainA=grain(floor(xy*52.7))+.7*grain(floor(xy*144.));',
    wall? [
     'float s=project(coord,vec2(.0011,.0025));',
     'float wallLight=.57+.19*cos(xy.x*.693+xy.y*.212)+.095*sin(xy.x*1.439);',
     'float spot=smoothstep(.0,.38,coord.y)*(1.-.8*smoothstep(.84,1.,coord.y));',
     'float keystone=1.-.224*pow(abs(sin(xy.x*2.345)),90.);',
     'vec3 col=vec3(.013,.017,.023)+exposure*(.113+spot*wallLight*.61);',
     'col*=1.-.72*s;col*=.926+.063*grainA;col*=keystone;'].join('\n'):[
     'float s=project(coord,vec2(.0018,.0033));',
     'float soft=texture2D(shadowPlate,coord+vec2(.003,-.012),3.8).r;',
     'float ao=texture2D(shadowPlate,coord-vec2(.003,+.008),3.1).r;',
     'vec2 t=(xy-outer.xy)*vec2(1.91,2.45);',
     'float spots=.56+.118*cos(t.x)*sin(t.y)+.168*sin(t.x*.49+t.y*.88);',
     'float edge=min(min(coord.x,1.-coord.x),min(coord.y,1.-coord.y));',
     'float stripe=pow(max(0.,cos(t.x*1.771)),18.)*(1.-smoothstep(.0,.136,edge));',
     'float fleck=.065*(grainA-.882)+.068*grain(floor(xy*18.141));',
     'vec3 col=vec3(.92,.777,.65)*(.639*spots+fleck+.16*tone)+exposure*.014;',
     'col*=max(.107,1.-.46*s-.29*soft-.22*ao);col+=vec3(.332,.43,.504)*stripe;'].join('\n'),
    'gl_FragColor=vec4(col,1.);',
    '#include <tonemapping_fragment>',
    '#include <colorspace_fragment>',
    '}'
   ].join('\n')
  });
  mat.casterMap=map;
  return mat
 }
 function cast(r,group){
  const models=group.children.filter(a=>a.userData.mount!=null);
  const scale=quality===0?.625:1;
  function mask(arr,box,proj,n,m,wall=false,j=0){
   const tex=imprint(arr,n*scale,m*scale,box,proj);
   return paint(r,tex,wall,box,j)
  }
  const ground=[-1.782,-4.921,15.409,3.068];
  r.fossilBed.material.dispose();
  r.fossilBed.material=mask(models,ground,(x,y,z)=>[x+.136*(y-.728),z-.216*(y-.728)],1024,512);
  const panel=[-6.046,3.785,19.233,12.35];
  const wallMat=mask(models,panel,(x,y,z)=>[x+.36*(z+8.52),y+.466*(z+8.52)-.41],1536,512,true);
  const panelMesh=new T.Mesh(new T.PlaneGeometry(25.279,8.565),wallMat);
  panelMesh.position.set(6.5935,8.0675,-8.498);panelMesh.name='LK · silhouette';group.add(panelMesh);
  const whale=group.children.find(o=>o.name==='LK · Jubi Lee');
  if(whale){
   const [x,y,z]=Cetacean.origin,mid=x+5.164;
   const ground=[mid-5.598,z-1.592,mid+5.598,z+1.592];
   const sea=mask([whale],ground,(x,y,z)=>[x-.14*y,z-.182*y],768,256,false,.644);
   const geo=new T.PlaneGeometry(11.196,3.184);
   geo.translate(mid,-z,0);
   const pad=new T.Mesh(geo,sea);
   pad.name='LK · whale bed';pad.rotation.x=-PI/2;pad.position.y=y+.004;group.add(pad)
  }
 }
 return {cast}
})();
