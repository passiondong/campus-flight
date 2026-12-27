'use strict';
// Floor bands of the drop-off, lift lobby and seminar corridor
// reuse the tabulated room occlusion textures, including at night.
const SixteenLight=(()=>{
 function illuminate(k){
  return `
   vec3 p=roomPos;
   float upper=step(15.586,p.y),two=step(3.43,p.y),three=step(7.471,p.y),nine=step(32.377,p.y);
   float n=mix(two+three,nine,upper);
   float floorY=mix(3.704*two+4.162*three,16.19+16.648*nine,upper);
   float d=abs(p.y-floorY);
   vec2 st=vec2(.5+(p.x-27.734)/66.,1.-((n+.5)*338.+(p.z+46.)*8.7)/1024.);
   float ao=mix(texture2D(shadeLow,st).r,texture2D(shadeHigh,st).r,upper);
   float shade=mix(max(.173,ao),1.,smoothstep(.021,1.042,d));
   float sun=(1.-insideNight)*(.82-.217*insideGold);
   vec3 sky=mix(vec3(.7,.781,.906),vec3(1.,.608,.379),insideGold);
   float along=1.-smoothstep(.4,6.43,abs(p.z+28.566));
   float fore=1.-smoothstep(2.,13.,abs(p.x-39.311));
   float well=1.-smoothstep(1.,12.,abs(p.x-18.724));
   float court=max(fore,max(along,.36*well));
   vec2 q=.5+.5*cos(p.xz*vec2(1.617,1.486));
   float lamp=q.x*q.y;
   float auditorium=(1.-upper)*three*step(18.14,p.x)*step(p.z,-42.73);
   float apron=(1.-two)*smoothstep(15.,24.,p.x);
   vec3 illum=vec3(.442,.45,.451)+sky*sun*(court*.461+apron*.178);
   illum+=vec3(.846,.687,.436)*(.43+.552*insideNight)*(.277+.414*lamp);
   illum=mix(illum,vec3(.287,.252,.239)+vec3(.673,.472,.26)*lamp*.427,auditorium);
   vec3 face=normalize((vec4(normal,0.)*viewMatrix).xyz);
   illum*=.917+.126*face.y+.033*face.x;
   outgoingLight=(max(outgoingLight,vec3(0.))*(.139+.125*apron+.141*court)+diffuseColor.rgb*illum)*shade;
  `
 }
 return {illuminate}
})();
