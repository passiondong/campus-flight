'use strict';
// Low-cost directional light. Use the same off-camera casters and receiver
// normals as the large map. Under the economy setting the depth comparison
// blends four adjacent texels, and softens the edges before the cache ends.
const CampusSun=(()=>{
 const config=new URLSearchParams(location.search);
 const detail=config.get('shade');
 const small=matchMedia('(pointer:coarse)').matches;
 const low=detail!=='0'&&(!small||detail==='1');
 const fragment=T.ShaderChunk.shadowmap_pars_fragment;
 const select='#if defined( SHADOWMAP_TYPE_PCF )';
 const code=String.raw`
  #if defined( SHADOWMAP_TYPE_BASIC )
   vec2 stride=1. / shadowMapSize;
   vec2 sub=fract(shadowCoord.xy*shadowMapSize-.5);
   vec2 seed=shadowCoord.xy-sub*stride;
   float a=texture2DCompare(shadowMap,seed,shadowCoord.z);
   float b=texture2DCompare(shadowMap,seed+vec2(stride.x,0.),shadowCoord.z);
   float c=texture2DCompare(shadowMap,seed+vec2(0.,stride.y),shadowCoord.z);
   float d=texture2DCompare(shadowMap,seed+stride,shadowCoord.z);
   float pct=mix(mix(a,b,sub.x),mix(c,d,sub.x),sub.y);
   vec2 offset=abs(shadowCoord.xy-.5);
   float ramp=1.-smoothstep(.36,.49,max(offset.x,offset.y));
   shadow=mix(1.,pct,.91*ramp);
  #elif defined( SHADOWMAP_TYPE_PCF )
 `;
 // Only the first branch is the planar light. Point and spot shadow
 // conventions and the vendored Three.js distribution remain unchanged.
 if(fragment.includes(select))T.ShaderChunk.shadowmap_pars_fragment=fragment.replace(select,code);
 // A double-sided fascia, arch or retaining wall may be seen from the
 // reverse side of its triangles. A positive world-normal offset can then
 // shift the receiver into its own wall. Work in light space so the bias
 // always offsets toward the light, leaving the normal for lighting intact.
 const vertex=T.ShaderChunk.shadowmap_vertex;
 const receiver=/shadowWorldPosition = worldPosition \+ vec4\( shadowWorldNormal \* directionalLightShadows\[ i \]\.shadowNormalBias, 0 \);\s*vDirectionalShadowCoord\[ i \] = directionalShadowMatrix\[ i \] \* shadowWorldPosition;/;
 T.ShaderChunk.shadowmap_vertex=vertex.replace(receiver,original=>`
  #ifdef DOUBLE_SIDED
   {
    vec3 deltaSun=mat3( directionalShadowMatrix[ i ] ) * shadowWorldNormal;
    float offsetSun=directionalLightShadows[ i ].shadowNormalBias;
    vDirectionalShadowCoord[ i ]=directionalShadowMatrix[ i ] * worldPosition;
    vDirectionalShadowCoord[ i ].xyz+=deltaSun*offsetSun*(deltaSun.z>0.?-2.05:2.05);
   }
  #else
   ${original}
  #endif
 `);
 function configure(){
  const s=renderer.shadowMap,m=sun.shadow;
  const side=quality===0?1024:FramePace.adaptive?2048:4096;
  s.enabled=quality>0||low;
  // Use the same four-tap depth reconstruction on both adaptive tiers.
  // Changing the sampler under load would recompile every lit material.
  s.type=quality&&!FramePace.adaptive?T.PCFSoftShadowMap:T.BasicShadowMap;
  if(m.mapSize.x!==side&&m.map){m.map.dispose();m.map=null}
  m.mapSize.setScalar(side);
  s.needsUpdate=s.enabled
 }
 const forward=new V(),right=new V(),up=new V();
 // Align sampling along the axes of the actual light. A translation by a
 // whole number of texels keeps edges still during camera motion.
 function align(center,extent){
  forward.copy(lightAxis).normalize();
  right.crossVectors(sun.shadow.camera.up,forward).normalize();
  up.crossVectors(forward,right);
  const pitch=extent*2/sun.shadow.mapSize.x;
  for(const v of [right,up]){
   const t=center.dot(v);
   center.addScaledVector(v,Math.round(t/pitch)*pitch-t)
  }
 }
 return {configure,align}
})();
