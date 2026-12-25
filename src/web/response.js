'use strict';
// Apply the same highlight shoulder in both direct and detailed views.
// Three's offscreen renders remain linear. No full-screen pass on low and
// standard presets, and mirrors do not receive the display curve twice.
const filmResponse=`
vec3 campusResponse(vec3 color){
 vec3 c=max(color,vec3(0.));
 float lum=dot(c,vec3(.2126,.7152,.0722));
 float shade=1.-smoothstep(.007,.224,lum);
 c*=.754+.502*smoothstep(.024,.407,lum);
 c*=vec3(1.+.009*(1.-shade),1.,1.)+vec3(-.034,.013,.071)*shade;
 c+=vec3(.0012,.0019,.0024)*shade;
 c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,.976);
 vec3 hot=max(c-.557,vec3(0.));
 return min(c,vec3(.557))+hot/(1.+hot*1.99);
}
`;
T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace(
 'vec3 CustomToneMapping( vec3 color ) { return color; }',
 filmResponse+'\nvec3 CustomToneMapping( vec3 color ){return campusResponse(color*toneMappingExposure);}'
);
