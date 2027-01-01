'use strict';
// Non-interactive context for the distant view. All blocks share a single
// open-bottom unit mesh. Priority is sorted offline by skyline prominence.
const District=(()=>{
 const enabled=new URLSearchParams(location.search).get('district')!=='0';
 const vertexShader=`${RegionalDepth}
  attribute vec4 building;
  attribute vec4 lot;
  attribute float priority;
  uniform vec3 lightDir;
  uniform float farCount,dark,dusk;
  varying vec3 daylight;
  varying vec2 grid;
  varying vec4 layer;
  varying vec3 shell;
  void main(){
   vec2 sz=lot.xy;
   mat2 axes=mat2(lot.z,lot.w,-lot.w,lot.z);
   vec2 pos=building.xz+axes*(sz*position.xz);
   float strength=smoothstep(priority,priority+.137,farCount);
   float h=mix(.05,building.w,strength);
   float top=building.y+h;
   vec3 site=vec3(pos.x,position.y>0.?top:building.y-26.,pos.y);
   // Preserve true latitude, motion parallax and interpolated texture scale
   // with the same depth remap as the surrounding hills.
   vec4 eye=viewMatrix*vec4(site,1.);
   float r=length(eye.xyz);
   gl_Position=regionalClip(site,eye.xyz,r);
   float hue=fract(dot(floor(building.xz*.674),vec2(.1879,.71331)));
   vec3 n=vec3(normal.x,normal.y,normal.z);n.xz=axes*n.xz;
   vec3 face=mix(vec3(.197,.234,.243),vec3(.542,.446,.326),hue*.89);
   face=mix(face,vec3(.415,.444,.489),smoothstep(23.,71.,h));
   vec3 roof=mix(vec3(.113,.135,.161),vec3(.407,.395,.347),hue);
   if(h<20.&&hue>.8)roof=vec3(.26,.098,.064);
   vec3 direct=mix(vec3(.973,.9,.783),vec3(1.31,.69,.428),dusk)*max(0.,dot(lightDir,n));
   daylight=(n.y>.5?roof:face)*(vec3(.298,.349,.438)+direct);
   float span=abs(normal.x)>.5?position.z*sz.y:position.x*sz.x;
   grid=vec2(span*.283+hue,(top-site.y)*.305);
   layer=vec4(hue,n.y,top-site.y,h);
   shell=vec3(site.y,abs(eye.z),r);
  }`;
 const fragmentShader=aerialTransmittance+`
  uniform float dark,dusk,snow,rain,fog;
  uniform vec3 horizon;
  varying vec3 daylight;
  varying vec2 grid;
  varying vec4 layer;
  varying vec3 shell;
  void main(){
   float roof=layer.y;
   vec2 s=fract(grid);
   vec2 w=fwidth(grid);
   float detail=1.-smoothstep(.534,1.24,max(w.x,w.y));
   float glass=(1.-smoothstep(.34,.5,abs(s.x-.5)))*(1.-smoothstep(.29,.43,abs(s.y-.5)));
   float windows=(1.-roof)*mix(.367,glass,detail);
   float foot=clamp(1.-layer.z/max(1.,layer.w),0.,1.);
   float occlusion=mix(.473,1.,smoothstep(.0,.56,foot));
   vec3 base=daylight*(1.-.267*rain)*(1.-windows*.637)*occlusion;
   base=mix(base,vec3(.613,.684,.783),.79*snow*roof);
   float r=shell.z;
   vec3 air=mix(vec3(.137,.264,.404),vec3(.583,.342,.289),dusk);
   air=mix(air,horizon,.22+.59*max(snow,rain));
   vec2 p=floor(grid)+layer.x;
   float b=fract((fract(dot(p,vec2(.7863,.58123)))+.243)*19.872);
   vec3 window=mix(vec3(.96,.481,.176),vec3(.46,.729,.989),smoothstep(.51,.59,layer.x));
   vec3 night=vec3(.003,.007,.017)+daylight*.046+window*windows*mix(.106,smoothstep(.696,.976,b),detail);
   air=mix(air,vec3(.012,.021,.049),dark);
   float haze=1.-exp(-max(0.,r-465.)*(.000104+.000312*rain+.000144*snow+.000062*dusk));
   haze=clamp(haze+.134+.046*(1.-foot),0.,.959);
   vec3 result=mix(mix(base,night,dark),air,haze);
   gl_FragColor=vec4(result,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   // Near ground, fog on the last playable street occludes the city.
   float distanceFog=1.-campusAir(shell.y,fog);
   float bank=(1.-smoothstep(24.,198.,cameraPosition.y))*(1.-smoothstep(29.,126.,shell.x));
   vec3 mist=linearToOutputTexel(vec4(horizon,1.)).rgb;
   gl_FragColor.rgb=mix(gl_FragColor.rgb,mist,distanceFog*bank*.232);
  }`;
 function attach(data,uniforms){
  const raw=data.blocks?.[D.k];
  if(!raw||!enabled)return;
  const box=new T.BoxGeometry(),g=new T.InstancedBufferGeometry();
  g.setAttribute('position',box.attributes.position);
  g.setAttribute('normal',box.attributes.normal);
  g.setIndex(Array.from(box.index.array).filter((_,i)=>i<18||i>=24));
  const src=Uint8Array.from(atob(raw),x=>x.charCodeAt(0));
  const buf=new DataView(src.buffer);
  const count=src.length/11,house=new Float32Array(count*4),lot=new Float32Array(count*4),priority=new Float32Array(count);
  for(let i=0,j=0;i<count;i++,j+=11){
   const x=buf.getInt16(j,true),z=buf.getInt16(j+2,true),base=buf.getInt16(j+4,true)-D.base;
   const angle=src[j+9]*PI/256;
   const edge=Math.max(Math.abs(x),Math.abs(z))-D.r;
   const y=edge>385?base:lerp(height(x,z)-3.65,base,T.MathUtils.smoothstep(edge,0,385));
   house.set([x,y,z,src[j+8]],i*4);
   lot.set([src[j+6],src[j+7],Math.cos(angle),Math.sin(angle)],i*4);
   priority[i]=i/count
  }
  g.setAttribute('building',new T.InstancedBufferAttribute(house,4));
  g.setAttribute('lot',new T.InstancedBufferAttribute(lot,4));
  g.setAttribute('priority',new T.InstancedBufferAttribute(priority,1));
  const farCount={value:1.137},u={farCount};
  for(const k of ['dark','dusk','snow','rain','lightDir','horizon','fog','ring'])u[k]=uniforms[k];
  const m=new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader});
  const o=new T.Mesh(g,m);
  o.name='District · '+D.k;o.frustumCulled=false;o.userData.transient=true;o.renderOrder=936;
  o.onBeforeRender=(renderer,scene,cam)=>{
   const f=T.MathUtils.smoothstep(cam.position.y,29,234);
   const gap=Math.max(Math.abs(cam.position.x),Math.abs(cam.position.z))/D.r;
   const edge=T.MathUtils.smoothstep(gap,.53,.94);
   const mix=Math.max(f,.77*edge);
   const base=quality===2?.25:FramePace.adaptive?.081:.115;
   farCount.value=lerp(base,1.14,mix);
   g.instanceCount=Math.min(count,Math.ceil(count*farCount.value))
  };
  world.add(o)
 }
 return {attach}
})();
