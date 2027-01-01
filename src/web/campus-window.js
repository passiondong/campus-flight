// A small projected environment strip makes the tree crowns move across
// the weather screen with the viewer. No scene capture or remote assets.
const CampusWindow=(()=>{
 // A matched pair of lobby panes looks into one reflected canopy.
 // Never regenerate the same 19,880 leaves for adjacent panes.
 function crowns(seed){return campusSheet('window:'+seed,()=>drawCrowns(seed))}
 function drawCrowns(seed){
  const g=canvas(1024,512);
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  let wash=g.createLinearGradient(0,0,0,512);
  for(let [v,col]of [[0,'#52849b'],[.37,'#9db5bc'],[.585,'#abc2cb'],[.77,'#34453a'],[1,'#213331']])wash.addColorStop(v,col);
  g.fillStyle=wash;g.fillRect(0,0,1024,512);
  g.globalAlpha=.12;
  for(let i=0;i<142;i++){
   let x=rand()*1024,y=rand()*278;
   g.fillStyle='#d2dfe1';g.beginPath();g.ellipse(x,y,rand()*63,rand()*18,-.19,0,tau);g.fill()
  }
  g.globalAlpha=1;
  const leaf=['#233933','#324939','#1d312e','#415a46','#31483e','#384939','#172b28','#5c6b48','#2e4c42'];
  const rim=(x,y,j)=>{
   let size=(1+j*.127)*(7+rand()*6);
   for(let i=0;i<71;i++){
    let a=rand()*tau,f=Math.sqrt(rand()),u=x+Math.cos(a)*f*size*1.34,v=y+Math.sin(a)*f*size*.77;
    let k=rand()<.12?7:Math.floor(rand()*7);
    g.fillStyle=leaf[k];g.globalAlpha=.652+rand()*.345;
    g.beginPath();g.ellipse(u,v,rand()*2.364+1,rand()*2+.648,a,0,tau);g.fill()
   }
   g.globalAlpha=1
  };
  const branch=(x,y,l,a,w,n)=>{
   let u=x+l*Math.sin(a),v=y-l*Math.cos(a);
   g.strokeStyle='#182833';g.lineWidth=w;g.lineCap='round';
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+u)*.5+(rand()-.5)*l*.19,(v+y)*.5,u,v);g.stroke();
   if(n<3)rim(u,v,n);
   if(!n)return;
   for(let t of [-1,1])branch(u,v,l*(.59+.29*rand()),a+t*(.119+.632*rand()),w*.65,n-1)
  };
  for(let x of [28,227,519,827,978])branch(x,486,84+69*rand(),(rand()-.5)*.36,10+7*rand(),5);
  return texture(g)
 }
 function veil(r,x0,x1,z,y0,y1,q=0,col=0xb3def0,alpha=.78){
  const map=crowns(7589),w=x1-x0,h=y1-y0;
  const m=new T.MeshBasicMaterial({map,transparent:true,opacity:alpha,depthWrite:false,color:col});
  m.customProgramCacheKey=()=> 'canopyGlass1';
  m.onBeforeCompile=s=>{
   s.uniforms.dayEnd=Venues.night;
   s.uniforms.bearing={value:new T.Vector2(Math.cos(r.site.angle-q),Math.sin(r.site.angle-q))};
   s.vertexShader='varying vec3 wpos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwpos=(modelMatrix*vec4(transformed,1.)).xyz;');
   s.fragmentShader='varying vec3 wpos; uniform float dayEnd; uniform vec2 bearing;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    vec3 e=normalize(cameraPosition-wpos);
    vec2 angle=vec2(dot(e.xz,bearing),dot(e.xz,vec2(-bearing.y,bearing.x)));
    vec2 grid=vMapUv*vec2(8.,3.);
    vec2 jitter=sin(floor(grid)*vec2(2.71,3.7)+vec2(.71,2.53));
    vec2 u=vec2(.53-angle.x*.491,.249-e.y*.809)+jitter*.00135;
    u+=.0041*vec2(sin(grid.x*6.283),cos(grid.y*6.283));
    vec3 reflected=texture2D(map,clamp(u,.001,.999)).rgb;
    diffuseColor.rgb*=reflected*(.92+.156*angle.y)+vec3(.006,.036,.041);
    diffuseColor.rgb*=1.-dayEnd*.857;
    diffuseColor.a*=.83+.16*(1.-angle.y)+.08*jitter.x;
   `)
  };
  const a=new T.Mesh(new T.PlaneGeometry(Math.abs(w),h),m);
  a.position.set(x0+w*.5*Math.cos(q),y0+h*.5,z-w*.5*Math.sin(q));
  a.name='Solar glass · reflected trees';a.rotation.y=q;a.renderOrder=2;r.root.add(a)
 }
 function raised(r,x,y,z,w,h,text,color='#fafaf5',yaw=0,weight=600){
  const g=canvas(Math.min(1424,Math.round(w/h*169)),168);
  const W=g.canvas.width;
  g.font=weight+' 131px Arial,"Segoe UI",sans-serif';g.textAlign='center';g.textBaseline='middle';
  for(let [ox,oy,c]of [[4,7,'#16313f'],[2,4,'#667a7d'],[0,0,color]]){
   g.fillStyle=c;g.fillText(text,W*.499+ox,81+oy,W*.977)
  }
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture(g),alphaTest:.35,toneMapped:false}));
  m.position.set(x,y,z);m.rotation.y=yaw;m.name=text;r.root.add(m)
 }
 return {veil,raised,crowns}
})();
