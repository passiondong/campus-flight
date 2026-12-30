'use strict';
// The terrain, skyline and port share this transform. Leave the traversable
// square alone, then ease away from its boundary along each ray. The residual
// slope reserves depth for successive folds in the mountains even with a
// 5 cm near clip. All three use the same w for perspective interpolation.
const RegionalDepth=`
 uniform float ring;
 vec4 regionalClip(vec3 site,vec3 eye,float r){
  vec2 past=(abs(site.xz)-ring)/max(abs(site.xz-cameraPosition.xz),vec2(.01));
  float exitAt=r*(1.-max(past.x,past.y));
  float start=clamp(exitAt+108.,1100.,4400.);
  float u=max(0.,r-start);
  // Farthest sampled corner is < 46.5 km away. Leave room inside
  // the 5.6 km camera clip, including when looking down from the air.
  float slope=(4835.-start)/46500.;
  float k=1.-(1.-slope)*u*u/max(1.,r*(710.+u));
  return (projectionMatrix*vec4(eye*k,1.))/k;
 }`;
