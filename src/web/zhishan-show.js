'use strict';
// An original, switchable interpretation of the SEU graduation light show.
// Geometry and materials are constructed only on first use, and owned by
// the current campus. No footage, sound, or personal names are loaded.
const ZhishanShow=(()=>{
 let site,owner;
 function prepare(s){
  const {x,z,base,angle}=s;site={x,z,base,angle};owner=world
 }
 function clear(){
  owner?.userData.graduation?.map.dispose();
  site=owner=null
 }
 function ink(){
  const c=canvas(512,768);
  c.fillStyle='#000';c.fillRect(0,0,512,768);
  c.textAlign='center';c.textBaseline='middle';
  c.font='bold 48px STKaiti,KaiTi,"Noto Serif SC",serif';
  for(let i=0;i<4;i++)for(let d of [-1,1]){
   const x=256+213*d,y=246+i*71;
   const text=(d<0?'星河有你':'山海可期')[i];
   c.fillStyle='#ffbb70';c.shadowColor='#fd8221';c.shadowBlur=12;c.fillText(text,x,y);
   c.fillStyle='#fffde7';c.shadowBlur=3;c.fillText(text,x,y)
  }
  const map=texture(c);map.anisotropy=2;return map
 }
 function create(){
  // Real arch faces, nested reveals and columns. Each side has its own
  // projector frame. There is no quad over the walk-through opening.
  const skin=new Batch(),bloom=new Batch();
  function polygon(buf,t,verts,key){
   const p=verts.map(([x,y,z])=>t.v(x,y,z));
   for(let i=1;i<verts.length-1;i++){
    const uv=[0,i,i+1].flatMap(n=>verts[n].slice(0,2));
    buf.tri(p[0],p[i],p[i+1],key,uv)
   }
  }
  for(let j=0;j<4;j++){
   const a=site.angle+j*PI/2,c=Math.cos(a),s=Math.sin(a);
   const t={v:(x,y,z)=>[site.x+c*x-s*z,site.base+y,site.z+s*x+c*z]};
   const quad=(q,k=0)=>polygon(skin,t,q,new T.Color(k,j,0));
   const v=[[2.73,8.735,10.274,5.025],[2.73,8.735,10.274,4.709],
    [2.45,8.558,9.939,4.709],[2.45,8.558,9.939,4.38],
    [2.17,8.381,9.604,4.38],[2.17,8.381,9.604,4.05],
    [1.915,8.221,9.31,4.05],[1.915,8.221,9.31,3.013]];
   for(const d of [-1,1]){
    const x=2.73*d,b=4.082*d,z=5.038,h=12.278,y=1.387;
    quad([[0,10.274,z],[x,8.735,z],[x,h,z],[0,h,z]]);
    quad([[x,y,z],[b,y,z],[b,h,z],[x,h,z]]);
    quad([[x,.787,5.151],[b,.787,5.151],[b,y,5.151],[x,y,5.151]]);
    quad([[b,.78,4.475],[d*4.484,.78,4.475],[d*4.484,12.1,4.475],[b,12.1,4.475]],.32);
    quad([[b,.78,4.473],[b,.78,z],[b,12.1,z],[b,12.1,4.473]],.48);
    for(let i=0;i<v.length-1;i++){
     const [a,c,e,z]=v[i],[u,p,r,w]=v[i+1],x=(a-.009)*d,X=(u-.009)*d;
     const k=i%2?.24+i*.086:.511+i*.057;
     quad([[x,.772,z],[x,c-.012,z],[X,p-.012,w],[X,.772,w]],k);
     quad([[x,c-.012,z],[0,e-.012,z],[0,r-.012,w],[X,p-.012,w]],k)
    }
   }
   // Narrow shafts with feathered edges and transparent tips.
   for(let i=-2;i<3;i++){
    const x=1.715*i,w=.237,z=4.692;
    const offset=x*.23;
    polygon(bloom,t,[[x-w,12.29,z],[x+w,12.29,z],[x+offset+.711,48,z+4.12],[x+offset-.711,48,z+4.12]],new T.Color(.027,.23,.63))
   }
  }
  const u={seconds:phase,start:{value:phase.value},letters:{value:ink()}};
  const vs=`
   varying vec2 p;
   varying vec3 id;
   void main(){
    p=uv;id=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`;
  const fs=`
   varying vec2 p;
   varying vec3 id;
   uniform float seconds,start;
   uniform sampler2D letters;
   float hash(vec2 i){
    vec3 s=fract(i.xyx*vec3(.1031,.103,.0973));s+=dot(s,s.yzx+33.33);
    return fract((s.x+s.y)*s.z);
   }
   float points(vec2 q,float t){
    vec2 cell=floor(q);
    float n=hash(cell);
    vec2 delta=fract(q)-.19-.62*vec2(n,hash(cell+4.));
    float r=dot(delta,delta);
    float width=clamp(fwidth(q.y),.046,.44);
    float d=.005+width*width*.28;
    return (.56+.44*cos(n*51.+t*(.85+n)))*(.026/(d+r*3.))*(1.-smoothstep(.03,.119,r));
   }
   void main(){
    float t=mod(seconds-start,30.);
    float m=smoothstep(.34,.95,.5-.5*cos((t-1.)*.20944));
    vec2 q=p+vec2(id.y*8.164,0.);
    vec2 v=q+vec2(.1*t,.363*t);
    float f=.7*sin(v.y*.89+v.x*.88+.8*sin(v.x*1.377-v.y*.79));
    float arc=sin(v.x*.53+f*.89+t*.251-v.y*.39);
    float wave=exp(-9.*abs(arc+.39*f));
    float dust=points(v*2.3,t)+points(v*5.12+f*.151,t)*.37;
    float wash=.31+.46*wave+.36*f;
    vec3 indigo=vec3(.004,.018,.112)+vec3(.002,.122,.348)*wash;
    vec3 plum=vec3(.101,.006,.104)+vec3(.44,.024,.231)*wash;
    vec3 tint=mix(indigo,plum,m);
    float ripple=abs(sin((q.x+q.y*.073+.093*sin(v.y*2.6))*83.));
    tint+=vec3(.018,.028,.052)*ripple*(.5+.5*sin(t*1.3+v.y));
    tint+=dust*mix(vec3(.49,.736,.96),vec3(.915,.72,.36),m);
    float R=length(p-vec2(0.,11.31));
    tint+=vec3(.14,.38,.74)*exp(-abs(R-.866)*13.)*(1.-m);
    vec2 uv=vec2(.5+p.x/8.164,(p.y-.765)/11.52);
    float words=smoothstep(3.,6.,t)*smoothstep(0.,4.,13.-t)+smoothstep(20.,22.,t)*smoothstep(0.,4.,29.7-t);
    tint+=texture2D(letters,uv).rgb*words*2.41;
    vec3 edge=mix(vec3(.065,.681,1.594),vec3(1.521,.074,.518),m);
    if(id.x>0.)tint*=.42;
    tint=mix(tint,edge*(.741+.162*cos(p.y*1.207-t*1.3)),id.x);
    gl_FragColor=vec4(max(tint,vec3(.001)),.964);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`;
  const mat=new T.ShaderMaterial({vertexColors:true,side:T.DoubleSide,uniforms:u,
   vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:false,
   polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  mat.forceSinglePass=true;
  const o=skin.build(mat,false,false);
  o.name='至善亭 · 四面投影';o.renderOrder=3;
  for(let i=0;i<bloom.uv.length;i++)bloom.uv[i]=[0,0,1,0,1,1,0,0,1,1,0,1][i%12];
  // Coloured reflected light is confined to the terrace and lawn. It
  // is added only during the performance and shares the shaft material.
  const patch=(v,c)=>{
   const n=bloom.uv.length;
   bloom.quad(...v,c);
   for(let i=n;i<bloom.uv.length;i+=2)bloom.uv[i]+=2
  };
  for(let j=0;j<4;j++){
   const a=site.angle+j*PI/2,c=Math.cos(a),s=Math.sin(a);
   const point=(x,z,h)=>{const X=site.x+c*x-s*z,Z=site.z+c*z+s*x;return [X,h??height(X,Z)+.072,Z]};
   for(const d of [-1,1]){
    const u=4.6*d;
    patch([point(u-5,4.31),point(u+5,4.31),point(u+5,14.32),point(u-5,14.32)],new T.Color(.011,.294,.97));
    const p=(x,y)=>point(d*4.519+x,4.511,site.base+y);
    patch([p(-3,.035),p(3,.035),p(3,8),p(-3,8)],new T.Color(.073,.274,1.12))
   }
  }
  const beams=new T.ShaderMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,
   depthWrite:false,blending:T.AdditiveBlending,uniforms:{seconds:phase,start:u.start},vertexShader:vs,fragmentShader:`
    varying vec2 p;varying vec3 id;
    uniform float seconds,start;
    void main(){
     float q=abs(2.*p.x-1.);
     float f=(.1*pow(1.-q,3.)+.22*exp(-q*24.))*(1.-p.y)*(1.-p.y);
     float m=smoothstep(.34,.95,.5-.5*cos((seconds-start-1.)*.20944));
     if(p.x>1.5){
      vec2 delta=(p-vec2(2.5,.5))*2.;
      f=.515*pow(max(0.,1.-dot(delta,delta)),2.6);
     }
     gl_FragColor=vec4(mix(id,vec3(.61,.094,.28),m),f);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});
  beams.forceSinglePass=true;
  const rays=bloom.build(beams,false,false);rays.name='至善亭 · 夜空光束';rays.renderOrder=4;
  return {start:u.start,map:u.letters.value,parts:[o,rays],active:false}
 }
 function sync(){
  const state=world?.userData.graduation;
  if(state)for(const m of state.parts)m.visible=state.active&&lights==='night'
 }
 function toggle(on){
  if(!world||world!==owner||!site)return;
  const state=world.userData.graduation??=create();
  const show=on??!(state.active&&lights==='night');
  state.active=show;
  if(show){
   state.start.value=phase.value;
   if(lights!=='night'){
    state.previous=lights;lights='night';weather();window.StreetFX?.refresh()
   }
  }else{
   if(lights==='night'&&state.previous){
    lights=state.previous;weather();window.StreetFX?.refresh()
   }
   state.previous=null
  }
  sync();
  const help=matchMedia('(pointer:coarse)').matches?'点互动键':'按 X';
  notice(show?'毕业星空 · '+help+'关闭投影':'已关闭投影')
 }
 function audience(add){
  if(world!==owner||!site)return;
  // Leave the paths and four flights of steps free for the camera.
  const places=[
   ['许棠','lin',-9.674,11.901,0x8e6277,'idle'],
   ['方启','shen',-10.583,11.52,0x374e80,'look_around'],
   ['景茗','ye',3.95,11.39,0x478a79,'look_around'],
   ['时远','jay',4.983,11.18,0x4f6372,'idle'],
   ['颜语','maya',-12.47,-6.32,0x8f6570,'idle'],
   ['小叶','ning',-11.62,-7.17,0x915347,'talk']
  ];
  for(let [i,[name,face,u,v,col,pose]]of places.entries()){
   const {x,z,angle}=site,c=Math.cos(angle),s=Math.sin(angle);
   const a=x+c*u-s*v,b=z+c*v+s*u;
   const p=add('stargrad'+i,name,'毕业班同学',i%2?'walker':'hiker',a,b,Math.atan2(x-a,b-z),col,pose);
   p.face=face;p.graduate=i+1
  }
 }
 function chat(i,say,photo,bye){
  const line=[
   '我们第一次在这里合照，手机就搁在书包上。倒数到二的时候，书包倒了。那张糊掉的照片，现在还在群头像上。',
   '待会儿站到斜前方试试。转到蓝色那一段，能把两面拱门一起拍下来。',
   '在图书馆赶了四年作业，直到今天才发现，从草坪上看过去，窗子一盏一盏亮起来，还挺好看的。',
   '我在等室友。他每次都说已经到桥上了，也没说是哪座桥。',
   '有一年下大雨，我们班在亭子里挤了半个小时。现在让我回去站原来的位置，我还找得到。',
   '今晚你最想把照片发给谁？我答应奶奶了，要让她也看看这里的夜景。'
  ];
  say(line[i-1],[['去正面看灯光',()=>WalkIn.go('pavilion')],['到亭中看穹顶',()=>WalkIn.go('oculus')],photo,bye])
 }
 function action(){
  if(world!==owner||!site||Math.abs(camera.position.y-site.base)>7||
   (camera.position.x-site.x)**2+(camera.position.z-site.z)**2>36**2)return null;
  return {name:world.userData.graduation?.active&&lights==='night'?'关闭投影':'点亮毕业星空',run:()=>toggle()}
 }
 return {prepare,clear,sync,toggle,action,audience,chat}
})();
