'use strict';
// A transient visual layer on exterior meshes. No map data is changed.
 function arcadeSurface(game){
  const mats=new Set([roofMat,...wallMaterials]),undo=[];
  for(const tile of tiles){
   const m=tile.near?.material;
   if(m?.customProgramCacheKey?.()==='campus-stone-01')mats.add(m)
  }
  const markers=game.marks=arcadeSurface.areas??=Array.from({length:6},()=>new T.Vector4(0,0,0,-1));
  game.mark=0;
  for(const m of mats){
   if(!m)continue;
   const fn=m.onBeforeCompile,base=m.customProgramCacheKey,cache=base.call(m);
   m.customProgramCacheKey=()=>cache+' / arcade.1';
   m.onBeforeCompile=function(shader,r){
    fn.call(this,shader,r);shader.uniforms.patchAreas={value:markers};
    shader.vertexShader='varying vec3 patchWorld;\n'+shader.vertexShader.replace('#include <project_vertex>',`
     vec4 patchLocal=vec4(transformed,1.);
     #ifdef USE_INSTANCING
      patchLocal=instanceMatrix*patchLocal;
     #endif
     patchWorld=(modelMatrix*patchLocal).xyz;
     #include <project_vertex>`);
    shader.fragmentShader='varying vec3 patchWorld;uniform vec4 patchAreas[6];\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     float patchDist=1.e5;
     for(int k=0;k<6;++k)if(patchAreas[k].w>0.){
      vec3 d=patchWorld-patchAreas[k].xyz;
      patchDist=min(patchDist,length(d*vec3(1.,1.34,1.))-patchAreas[k].w);
     }
     if(patchDist<6.){
      vec3 q=floor(patchWorld*vec3(.79,1.25,.79));
      float tile=fract(sin(dot(q,vec3(73.2,17.72,94.31)))*1624.93);
      float cut=patchDist+tile*4.-1.8;
      if(cut<0.)discard;
      outgoingLight=mix(outgoingLight*.21+vec3(2.8,.48,.042)*exp(-max(0.,cut)*2.1),outgoingLight,smoothstep(1.,5.,cut));
     }
     #include <opaque_fragment>`)
   };
   m.needsUpdate=true;
   undo.push(()=>{m.onBeforeCompile=fn;m.customProgramCacheKey=base;m.needsUpdate=true})
  }
  return ()=>undo.forEach(f=>f())
 }
