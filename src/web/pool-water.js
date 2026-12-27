'use strict';
// A real tiled basin below a second optically thin surface. The water shares
// the planar mirror with the lakes, at the height of the nearest visible plane.
function buildAquaticSurface(r,params){
 const centre=r.v(12.3,.353,0);
 const span=r.widthMetres||25;
 const uniforms={
  bank:{value:span*.5},laneShift:{value:r.laneShift||0},seconds:phase,fogColour:{value:scene.fog.color},dusk:night,
  mirror:params.mirror,mirrorPV:params.projectReflection,mirrorMix:params.uMix,
  planeY:params.uWaterHeight,basin:{value:centre},wind:{value:new T.Vector2(r.site.c,r.site.s)},
  swimmers:{value:Array.from({length:6},()=>new T.Vector4(0,-100,0,0))}
 };
 r.waterUniforms=uniforms;
 const common=[
  'uniform float seconds,dusk,bank,laneShift;',
  'uniform vec4 swimmers[6];',
  'uniform vec3 fogColour,basin;',
  'uniform vec2 wind;',
  'varying vec3 vLocal,vWorld;',
  'varying vec4 planar;',
  'vec2 movingWater(vec2 uv,float t){',
  ' vec2 a=uv*vec2(4.31,5.1);',
  ' vec2 b=mat2(-.62,.7846,-.7846,-.62)*uv;',
  ' vec2 move=sin(a+vec2(t*.859,-1.267*t)+sin(b*6.58+t));',
  ' vec2 wave=sin(b*vec2(7.277,14.422)-2.067*t+move.yx*.616);',
  ' vec2 ripple=cos(a.yx*4.483+move*2.+vec2(t*3.,-t*2.));',
  ' return move*.55+wave*.33+ripple*.12;',
  '}',
  'float noiseField(vec2 cell){vec3 p=fract(vec3(cell.xyx)*vec3(.1173,.127,.107));p+=dot(p,p.yzx+32.73);return fract((p.x+p.y)*p.z);}'
 ].join('\n');
 const vertex=[
  'varying vec3 vLocal,vWorld;',
  'uniform vec3 basin;uniform mat4 mirrorPV;varying vec4 planar;',
  'void main(){',
  ' vec4 wp=modelMatrix*vec4(position,1.);',
  ' vWorld=wp.xyz;vLocal=position;planar=mirrorPV*wp;',
  ' gl_Position=projectionMatrix*viewMatrix*wp;',
  '}'
 ].join('\n');
 const poolGeometry=new T.BoxGeometry(50.04,2.1,span+.04);
 // Omit the top. The end walls and bottom use one material to continue the lane marks.
 const indices=Array.from(poolGeometry.index.array);indices.splice(12,6);
 poolGeometry.setIndex(indices);poolGeometry.clearGroups();
 const bottom=new T.ShaderMaterial({uniforms,side:T.BackSide,vertexShader:vertex,fragmentShader:common+String.raw`
  void main(){
   vec2 p=vLocal.xz;
   float dist=length(vWorld-cameraPosition);
   float t=seconds;
   vec2 ripple=movingWater(p,t);
   float floorFace=1.-step(-1.042,vLocal.y);
   vec2 uv=p+(.025+.006*sin(t))*ripple;
   float footY=1.05-vLocal.y;
   vec2 panel=uv;
   if(abs(vLocal.x)>25.)panel.x=footY;
   if(abs(vLocal.z)>bank)panel.y=footY;
   vec2 block=panel*vec2(4.,8.);
   vec2 aa=fwidth(block)+.0001;
   vec2 line=abs(fract(block+.5)-.5);
   vec2 seam=(1.-smoothstep(aa*.21,.019+aa*.97,line))*(1.-smoothstep(.28,.77,aa));
   float grout=max(seam.x,seam.y);
   float centreLine=abs(mod(uv.y+laneShift,2.5)-1.25);
   float x=abs(uv.x);
   float b=clamp(fwidth(centreLine),.016,.105);
   float stripe=1.-smoothstep(.133-b,.133+b,centreLine);
   float mark=max(stripe*(1.-smoothstep(22.89,23.12,x)),(1.-smoothstep(.121,.17,abs(x-23.)))*(1.-smoothstep(.48,.564,centreLine)));
   if(abs(vLocal.x)>25.)mark=max(stripe,(1.-smoothstep(.085,.166,abs(footY-.72)))*(1.-smoothstep(.49,.54,centreLine)));
   float edge=1.-.29*smoothstep(bank-.8,bank,abs(p.y))-.22*smoothstep(24.2,25.,abs(p.x));
   float dust=noiseField(floor(block));
   vec3 glaze=bank<10.?vec3(.025,.479,.709):vec3(.346,.657,.732);
   vec3 base=mix(glaze*(.962+dust*.061),vec3(.012,.072,.148),mark);
   float a=sin(dot(panel,vec2(6.3,8.9))+ripple.x*3.+t*.34);
   float glow=pow(max(0.,.85-abs(a*.74+ripple.y)),3.);
   float light=.791+.08*cos(uv.x*.51)+.12*smoothstep(17.,25.,uv.x);
   vec3 tile=base*(1.-.36*grout)*light*(.72+.28*floorFace)*edge+vec3(.064,.19,.227)*glow*(1.-.63*mark);
   for(int j=0;j<6;j++){
    vec4 wake=swimmers[j];
    vec2 d=(p-wake.xy-vec2(.13,-.24))*vec2(.754,2.);
    tile*=1.-wake.w*.48*exp(-dot(d,d));
   }
   tile=mix(tile,vec3(.098,.381,.459),smoothstep(9.,75.,dist)*.39);
   gl_FragColor=vec4(tile*(1.-dusk*.17),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }
 `});
 const floor=new T.Mesh(poolGeometry,bottom);floor.position.set(12.3,-.674,0);
 floor.name='Pool · glazed tiles';r.root.add(floor);
 const surfaceMat=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,side:T.FrontSide,vertexShader:vertex,
  fragmentShader:common+String.raw`
  uniform sampler2D mirror;
  uniform float planeY,mirrorMix;
  void main(){
   vec2 p=vLocal.xz;
   float t=seconds;
   float dist=length(cameraPosition-vWorld);
   vec3 eye=normalize(cameraPosition-vWorld);
   vec2 n=movingWater(p,t);
   float wake=0.,foam=0.;
   for(int i=0;i<6;i++){
    vec4 person=swimmers[i];
    if(abs(p.y-person.y)>2.15||person.w<.008)continue;
    vec2 local=p-person.xy;
    local.x*=person.z;
    float k=length(local*vec2(.68,1.032))+.001;
    float v=clamp(-local.x,0.,4.25);
    float reach=exp(-abs(local.y)*1.63-abs(local.x)*.61);
    float power=person.w;
    float tail=exp(-3.9*abs(abs(local.y)-.268*v)-.43*abs(local.x))*smoothstep(.1,.77,v);
    n+=power*(.75*reach+.83*tail)*vec2(sin(k*27.-t*8.4),cos(local.y*24.+t*7.76));
    wake=max(wake,power*(reach+.69*tail));
    foam=max(foam,power*exp(-9.*abs(local.y)-3.65*abs(local.x+.72)));
   }
   float strength=(.023+.071*wake)*mix(1.,.41,smoothstep(12.,57.,dist));
   vec3 normal=normalize(vec3(n.x*strength,1.,n.y*strength));
   float angle=max(0.,dot(normal,eye));
   float fresnel=.158+.78*pow(1.-angle,3.13);
   vec3 dir=reflect(-eye,normal);
   vec3 tint=mix(vec3(.1,.354,.43),vec3(.567,.827,.916),smoothstep(-.04,.54,dir.y));
   vec2 st=planar.xy/max(.001,planar.w)*.5+.5;
   st+=n*strength*vec2(.38,.226);
   float edge=smoothstep(.0,.048,min(min(st.x,1.-st.x),min(st.y,1.-st.y)));
   vec3 sky=tint;
   if(mirrorMix>.001&&planar.w>.04&&abs(planeY-basin.y)<.18){
    sky=mix(tint,texture2D(mirror,clamp(st,.001,.999)).rgb,edge*mirrorMix);
   }
   float bright=pow(clamp(dot(dir,normalize(vec3(.09,.678,.729))),0.,1.),170.);
   vec3 surface=mix(bank<10.?vec3(.016,.302,.483):vec3(.088,.347,.431),sky*(vec3(.92,.97,1.)-dusk*.059),fresnel);
   float bubbles=0.;
   if(wake>.04){
    float q=noiseField(floor((p+n*.024+t*vec2(.31,.04))*49.));
    float mist=.49+.32*sin(p.x*71.+n.x*11.+t*7.78)*sin(p.y*45.7+n.y*6.14);
    bubbles=clamp(foam*2.1+wake*.38,0.,1.)*smoothstep(.37,.98,abs(n.x+n.y*.86))*(q*.77+mist*.343);
   }
   surface+=vec3(.97,1.,1.)*(.52*bright+bubbles);
   float alpha=clamp(.187+.857*fresnel+.67*bubbles,0.,.943);
   gl_FragColor=vec4(surface,alpha);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }
 `});
 const surface=new T.Mesh(new T.PlaneGeometry(50,span).rotateX(-PI/2),surfaceMat);
 surface.position.set(12.3,.353,0);surface.renderOrder=4;
 surface.name='Pool · ripple surface';r.root.add(surface);r.water=surface
}
