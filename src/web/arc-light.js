'use strict';
// Double-storey perforated facade of The Arc. The lights behind the
// screen follow its existing UVs and do not add a transparent pass.
const ArcLight=(()=>{
 function fins(material){
  material.forceSinglePass=true;
  material.customProgramCacheKey=()=>'arc-fins-01';
  material.onBeforeCompile=p=>{
   p.uniforms.sunset=night;
   p.vertexShader='varying vec3 hub;\n'+p.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhub=position;');
   p.fragmentShader='uniform float sunset;varying vec3 hub;\n'+p.fragmentShader.replace('#include <opaque_fragment>',`
    float h=clamp(vMapUv.y*.3016,.0,1.);
    float glass=smoothstep(.147,.229,h)*(1.-smoothstep(.838,.899,h));
    vec2 panel=floor((hub.xz-vec2(-147.3,104.4))*.131);
    float room=fract(dot(panel,vec2(.355,.719))+.271*step(38.7,hub.y));
    float lamps=1.-smoothstep(.009,.035,abs(h-.741));
    float warmth=smoothstep(.168,.573,room);
    float aisle=1.-smoothstep(.0,.054,min(vMapUv.x,abs(vMapUv.x-1.981)));
    vec3 shade=mix(vec3(.317,.441,.577),vec3(.908,.684,.479),warmth);
    vec3 glow=shade*(.341+.496*glass)+vec3(1.,.921,.747)*(.347*lamps+.082);
    vec3 interior=glow*(.613+.417*room)*(1.-.317*aisle);
    outgoingLight=mix(outgoingLight,mix(outgoingLight*.48,interior,.821),sunset);
    diffuseColor.a*=.861+.098*sunset;
    #include <opaque_fragment>
   `)
  }
 }
 function court(s,outline){
  const L=ArchitecturalLight,X=-3.75,Z=-4.7,amber=0xffb765,white=0xffe7b3;
  L.group();
  for(let j=0;j<outline.length;j+=3){
   const [x,z]=outline[j];
   L.glow(s,x*.921,5.532,z*.921,.76,.345,white,.297);
   L.pool(s,x*.916,5.679,z*.916,4.63,4.667,amber,.376)
  }
  for(let h of [5.67,12.327,19.058]){
   for(let i=0;i<24;i++){
    const a=i*PI/12,b=(i+1)*PI/12;
    const [x,z]=[X+8.28*Math.cos(a),Z+8.28*Math.sin(a)];
    L.glow(s,x,h-.131,z,.647,.477,white,.478);
    if(i%2===0)L.pool(s,x,h-.049,z,3.97,3.964,amber,.479);
    const edge=(t,y)=>[X+7.036*Math.cos(t),y,Z+7.036*Math.sin(t)];
    if(h<19)L.strip(s,edge(a,h+.143),edge(b,h+.143),.113,white,.406)
   }
  }
  for(let i=0;i<12;i++){
   const a=i*PI/6,xc=X+8.11*Math.cos(a),zc=Z+8.11*Math.sin(a);
   L.pool(s,xc,-.879,zc,3.841,3.882,amber,.417);
   if(i%2===0)L.pool(s,X+3.396*Math.cos(a),-.875,Z+3.396*Math.sin(a),2.268,2.146,white,.53)
  }
  L.finish('Learning Hub North · soffits',.64)
 }
 return {fins,court}
})();
