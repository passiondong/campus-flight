'use strict';
// A short clear foreground keeps text and faces crisp. In the middle
// distance, suspended particles separate successive building silhouettes.
// Match the original exponential skirt at one optical depth. All distance
// layers, including the far city, use the same transfer at their seam.
const aerialTransmittance=`
 float campusAir(float depth,float density){
  float d=max(0.,depth)*density;
  float middle=max(0.,d-12.*density)*(.816+.184*d);
  return exp(-max(d*d,middle));
 }
`;
T.ShaderChunk.fog_pars_fragment+=aerialTransmittance;
T.ShaderChunk.fog_fragment=T.ShaderChunk.fog_fragment.replace(
 '1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth )',
 '1.-(fogDensity>.003?exp(-fogDensity*fogDensity*vFogDepth*vFogDepth):campusAir(vFogDepth,fogDensity))'
);
// Apply the same highlight shoulder in both direct and detailed views.
// Three's offscreen renders remain linear. The optional edge pass copies the
// display buffer. Mirrors do not receive the display curve twice.
const filmResponse=`
vec3 campusResponse(vec3 color){
 vec3 c=max(color,vec3(0.));
 float lum=dot(c,vec3(.2126,.7152,.0722));
 float shade=1.-smoothstep(.007,.224,lum);
 c*=.766+.483*smoothstep(.028,.421,lum);
 c*=mix(vec3(1.018,1.,.982),vec3(.907,1.024,1.105),shade);
 c+=vec3(.00156,.00231,.0033)*shade;
 c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,.955);
 vec3 hot=max(c-.557,vec3(0.));
 return min(c,vec3(.557))+hot/(1.+hot*1.99);
}
`;
T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace(
 'vec3 CustomToneMapping( vec3 color ) { return color; }',
 filmResponse+'\nvec3 CustomToneMapping( vec3 color ){return campusResponse(color*toneMappingExposure);}'
);
