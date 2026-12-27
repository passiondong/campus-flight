'use strict';
// Lighting for the shaded portico and common areas. The canopy cuts
// direct sun at the big columns. The inner stair shares its skylight
// with the upper glass hall. Everything is calculated in local metres.
const TahirLight=(()=>{
 function grain(k){
  if(k==='acoustic')return MedCommons.grain(k);
  if(k==='carpet')return ArtsTen.Hall.prototype.grain.call({grain:()=>''},k);
  if(k==='basalt')return `
   vec2 tile=roomPos.xz*vec2(2.17,.789);
   tile.y+=floor(tile.x)*.418;
   vec2 id=floor(tile),seam=abs(fract(tile+.5)-.5);
   float p=fract(sin(dot(id,vec2(.1881,37.675)))*4315.7);
   vec2 line=1.-smoothstep(vec2(.0005),.003+max(fwidth(tile),vec2(.001)),seam);
   float g=texture2D(roomSurface,roomPos.xz*.823).x;
   diffuseColor.rgb*=(.649+p*.49+.584*g)*(1.-max(line.x,line.y)*.308);
  `;
  if(k==='travertine')return `
   vec2 uv=vec2(roomPos.x+roomPos.z,roomPos.y);
   vec2 tile=uv*vec2(.686,1.439);
   vec2 grid=abs(fract(tile+.5)-.5);
   vec2 seam=1.-smoothstep(vec2(.001),vec2(.005)+fwidth(tile),grid);
   float tone=fract(sin(dot(floor(tile),vec2(.783,64.18)))*120.87);
   float a=texture2D(roomSurface,uv*vec2(.316,2.918)).r;
   float b=texture2D(roomSurface,(uv+vec2(4.13,2.71))*1.478).g;
   diffuseColor.rgb*=(.812+tone*.112+.518*a+.286*b)*(1.-.537*max(seam.x,seam.y));
  `;
  if(k==='wood')return `
   float q=roomPos.x+roomPos.z;
   vec2 uv=vec2(q*.696,roomPos.y*.127);
   float g=texture2D(roomSurface,uv).r;
   diffuseColor.rgb*=.863+.872*g+.078*sin(q*54.+g);
  `;
  return ''
 }
 function illuminate(k){
  return `
   vec3 p=roomPos;
   float f=step(4.372,p.y)+step(9.18,p.y);
   float ground=p.y-(f<.5?0.:f<1.5?4.848:9.586);
   float under=(1.-smoothstep(-14.,-6.,p.z))*(1.-smoothstep(6.31,9.24,p.y));
   float side=smoothstep(31.,41.,p.x)+smoothstep(42.,52.,-p.x);
   float street=1.-smoothstep(-23.,-12.,p.z);
   vec2 c=vec2(p.x+36.,p.z+5.);
   float talk=step(8.631,p.y)*(1.-smoothstep(10.7,11.5,abs(c.y)))*(1.-smoothstep(12.,13.,abs(c.x)));
   float halo=exp(-abs(p.y-4.043)*.413)*(.77+.23*cos(p.x*2.3));
   float bar=(.5+.5*cos((p.z+22.4)*2.834))*(.5+.5*cos(p.x*1.76));
   vec3 horizon=mix(vec3(.269,.348,.391),vec3(.545,.378,.209),insideGold);
   vec3 illum=mix(vec3(.507,.473,.414),vec3(.585,.541,.476),talk);
   illum+=vec3(.175,.157,.15)*bar+vec3(.163,.122,.091)*halo;
   illum+=horizon*(.951-.864*insideNight)*(side*.13+.68*street+under*.3);
   float entryLight=1.-smoothstep(.62,2.14,abs(p.x+33.19));
   illum+=vec3(.374,.265,.141)*entryLight*under+vec3(.356,.271,.119)*under*insideNight;
   float night=insideNight*(1.-.81*street);
   illum+=vec3(.176,.098,.049)*night;
   vec3 n=normalize((vec4(normal,0.)*viewMatrix).xyz);
   illum*=.954+.139*n.y+.036*n.x;
   vec2 low=vec2(.5+(p.x+1.91)/104.,1.-((f+.5)*.5+p.z/105.));
   vec2 high=vec2(.5+(p.x+14.)/86.,.5-p.z/50.);
   float ao=mix(texture2D(shadeLow,low).r,texture2D(shadeHigh,high).r,step(1.5,f));
   float contact=mix(max(.138,ao),1.,smoothstep(.051,.757,abs(ground)));
   float shade=.152+.107*street+.154*side;
   outgoingLight=(max(vec3(0.),outgoingLight)*shade+diffuseColor.rgb*illum)*contact;
  `
 }
 return {grain,illuminate}
})();
