'use strict';
// Local basket coordinates in metres. The ring centre is 1.575 m
// from the endline, the backboard plane is 1.20 m in from it.
const BASKET={rim:3.05,z:12.425,hoop:.235,tube:.01,ball:.119,board:12.80};
ArenaHall.prototype.scorePanel=function(sign){
 const c=canvas(1440,490),tex=texture(c);
 const o=new T.Mesh(new T.PlaneGeometry(14.424,4.894),new T.MeshBasicMaterial({map:tex,toneMapped:false}));
 o.userData.bowl=true;o.name='两端记分牌';o.position.set(0,11.573,sign*27.895);
 o.rotation.y=sign<0?0:PI;this.root.add(o);
 this.boards.push({c,tex});
 this.score()
};
ArenaHall.prototype.score=function(made=0,tries=0,best=0,live=false,end=false){
 for(let {c,tex} of this.boards){
  c.fillStyle='#08151e';c.fillRect(0,0,1440,490);
  c.fillStyle='#163946';c.fillRect(20,13,1400,104);
  c.fillStyle='#fabc48';c.fillRect(32,29,10,68);c.fillRect(1398,29,10,68);
  c.textAlign='center';c.textBaseline='middle';
  function line(t,x,y,n,ink,max=1400){
   c.fillStyle=ink;c.font='bold '+n+'px "Segoe UI", "Microsoft YaHei", sans-serif';
   c.fillText(t,x,y,max)
  }
  line('东 南 大 学      /      JIULONG     ARENA',720,63,57,'#e7f2fc',1300);
  const q=(v)=>String(v).padStart(2,'0');
  for(let k=0;k<3;k++){
   const x=720+(k-1)*457;
   const n=live||end?[q(made),q(tries)+'/10',q(best)][k]:['SEU','3.05','01'][k];
   line(live||end?['命中    MADE',end?'结束    FINAL':'出手   ATTEMPTS','最佳   RECORD'][k]:['东南大学','篮圈高度    /    M','主场地'][k],x,173,48,'#bbc8c6',425);
   line(n,x,304,k===1?135:158,['#ffbf3e','#f95b44','#86e9df'][k],425)
  }
  line(live||end?'B A S K E T B A L L     /     罚 球 练 习':'九 龙 湖       ·       B A S K E T B A L L',720,437,38,'#a5cecc')
  tex.needsUpdate=true
 }
};
ArenaHall.prototype.parquet=function(){
 // A deterministic staggered, end-matched maple surface, marked in court units.
 const c=canvas(1536,2048),oak=['#dba972','#e6b77e','#e2b17b','#daaa72','#d3a36d','#e1b683','#e7bd87','#deab78'];
 const rnd=()=>this.rand();
 c.fillStyle='#af8051';c.fillRect(0,0,1536,2048);
 for(let x=0;x<1536;x+=5){
  for(let y=-103*rnd();y<2048;){
   const h=Math.round(71+128*rnd());
   c.fillStyle=oak[Math.floor(oak.length*rnd())];
   c.fillRect(x,y,4.99,h-.63);
   c.fillStyle='rgba(255,251,216,.26)';c.fillRect(x,y,1,h-.4);
   c.fillStyle='rgba(114,60,34,.11)';
   for(let j=0;j<7;j++){
    c.fillRect(x+4.21*rnd(),y+h*.63*rnd(),.217+rnd()*.53,h*.363*rnd())
   }
   y+=h
  }
 }
 c.translate(768,1024);c.scale(51.2,51.2);
 const white='#fffef1',ink='#14495e',blue='#356977',accent='#e4b658';
 const rect=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)};
 const line=(x,y,a,b,k=white,w=.056)=>{
  c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()
 };
 const circle=(x,y,r,k=white,w=.055,a=0,b=tau)=>{
  c.lineWidth=w;c.strokeStyle=k;c.beginPath();c.arc(x,y,r,a,b);c.stroke()
 };
 const word=(title,x,z,size,color,max)=>{
  c.fillStyle=color;c.font='bold '+size+'px Arial, "Microsoft YaHei", sans-serif';
  c.textAlign='center';c.textBaseline='middle';c.fillText(title,x,z,max)
 };
 // Cast soft, local contact occlusion into the finish, without baking in sun direction.
 const blob=(x,z,w,d,alpha=.275)=>{
  c.save();c.translate(x,z);c.scale(w,d);
  const g=c.createRadialGradient(0,0,.22,0,0,1);
  g.addColorStop(0,'rgba(44,26,20,'+alpha+')');g.addColorStop(1,'rgba(44,26,20,0)');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 };
 for(let side=0;side<2;side++){
  c.save();if(side)c.rotate(PI);
  rect(-8.33,14,16.66,1.73,ink);rect(7.5,-14,.83,28,ink);
  rect(8.33,-15.73,.083,31.54,accent);rect(-8.413,15.73,16.826,.08,accent);
  rect(-2.448,8.2,4.896,5.8,blue);
  circle(0,12.425,1.24,white,.05,PI,tau);
  for(let i of [-1,1]){
   line(i*1.24,12.422,i*1.24,12.80);
   line(i*2.45,14,i*2.45,8.17);
   for(let w of [1.74,2.66,3.59,4.51])line(i*2.45,14-w,i*2.58,14-w);
   line(i*6.6,14,i*6.6,12.425-Math.sqrt(6.75**2-6.6**2));
  }
  const a=Math.acos(6.6/6.75);
  circle(0,12.425,6.75,white,.053,PI+a,tau-a);
  circle(0,8.2,1.8,white,.053,PI,tau);
  for(let k=0;k<13;k++)circle(0,8.2,1.8,white,.052,k*PI/13,(k+.51)*PI/13);
  line(-2.464,8.2,2.464,8.2);line(-7.525,14.028,7.525,14.028);
  line(7.531,-14.05,7.531,14.05);line(7.531,5.689,7.719,5.689);
  word('东  南  大  学',-4.636,14.878,.609,white,5.92);
  word('SOUTHEAST  UNIVERSITY',4.633,14.892,.426,white,6.708);
  c.save();c.rotate(PI/2);word('J I U L O N G H U    /    S E U',0,-7.943,.372,white,8);c.restore();
  blob(0,16.687,1.94,2.59,.5);blob(0,15.87,1.126,3.65,.3);
  blob(0,19.86,21,1.49,.43);blob(13.68,0,1.67,25,.37);
  for(let i of [-1,1])for(let j=0;j<9;j++)blob(i*11.974,6.288+j*.517,.96,.747);
  c.restore()
 }
 line(-7.901,0,7.901,0);
 c.fillStyle=ink;c.beginPath();c.arc(0,0,1.8,0,tau);c.fill();
 circle(0,0,1.813);circle(0,0,1.683,accent,.027);
 c.save();c.rotate(-PI/2);
 word('SEU',0,-.082,1.138,white,2.67);word('1   9   0   2',0,.657,.321,accent,1.81);c.restore();
 return texture(c)
};

ArenaHall.prototype.basket=function(i){
 const f=this.floorY,h=BASKET.rim+f,blue=0x20456c,frame=0xe0e5e1;
 const part=(g,m,x,y,z,k=0)=>{
  const o=new T.Mesh(g,m);o.userData.bowl=true;
  this.root.add(o);o.position.set(x,y,i*z);o.rotation.x=k;return o
 };
 this.box(0,f+.433,16.981*i,1.431,.863,2.946,blue);
 this.hit(0,f,i*16.977,1.44,.935,2.99);
 this.box(0,f+.59,15.689*i,1.497,1.166,.818,0x224c74);
 this.box(0,f+1.017,15.478*i,1.473,.083,.45,0xeeb550);
 this.label('SEU',0,f+.54,15.262*i,.991,.446,i===1?PI:0,'#f7ffeb');
 this.box(0,f+1.621,i*15.747,.435,1.21,.459,blue);
 this.hit(0,f,i*15.65,.51,2.326,.84);
 for(let s of [-1,1]){
  this.beam([s*.27,f+1.16,15.805*i],[s*.27,f+3.326,14.071*i],.16,frame,'metal');
  this.beam([s*.27,f+.846,17.565*i],[s*.27,f+2.889,14.469*i],.117,0x869299,'metal');
  this.beam([s*.27,f+2.493,i*14.794],[s*.28,f+3.411,15.093*i],.078,0x8c9392,'metal');
  this.beam([s*.23,h+.444,14.536*i],[s*.748,h+.534,12.903*i],.069,frame);
  this.part('metal',s*.278,h+.349,i*13.948,.156,.137,2.115,frame);
  this.box(s*.272,f+.078,18.405*i,.181,.145,.261,0x28313a);
  this.box(s*.833,h+.421,12.911*i,.055,1.048,.08,0x8e9499)
 }
 this.part('glass',0,f+3.425,i*BASKET.board,1.8,1.05,.038,0xc7d7d9);
 for(let [u,l,t,w] of [[.882,2.915,3.937,.04],[.289,3.062,3.491,.044]]){
  for(let k of [-1,1])this.box(u*k,f+.5*(l+t),i*12.771,w,t-l,.017,0xf9fefa);
  for(let y of [l,t])this.box(0,f+y,i*12.771,2*u+w,w,.017,0xf9fefa)
 }
 this.box(0,f+2.895,i*12.811,1.818,.092,.101,blue);
 this.box(0,h-.064,i*12.701,.174,.125,.153,0xb7431e);
 const rim=part(new T.TorusGeometry(BASKET.hoop,BASKET.tube,10,54),
  new T.MeshStandardMaterial({color:0xfc6120,emissive:0xb73708,emissiveIntensity:.58,metalness:.216,roughness:.44}),0,h,BASKET.z,PI/2);
 rim.name='篮球圈';
 const g=new T.BufferGeometry(),pos=[],idx=[],netLevels=6;
 for(let j=0;j<=netLevels;j++){
  let r=[.23,.208,.17,.14,.138,.139,.152][j],y=-j*.069;
  for(let k=0;k<12;k++){
   const a=tau*(k+.5*(j%2))/12;
   pos.push(Math.cos(a)*r,y,Math.sin(a)*r);
   if(j<netLevels){const n=j*12+k;idx.push(n,n+12,n,(j+1)*12+((k+(j%2?1:11))%12))}
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);
 const net=new T.LineSegments(g,new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.874}));
 net.userData.bowl=true;net.name='弹性篮网';net.position.set(0,h-.016,i*BASKET.z);
 this.net.push({net,sign:i,origin:pos,state:0,drift:0});this.root.add(net)
};
ArenaHall.prototype.bounceNet=function(i,speed){
 const n=this.net.find(q=>q.sign===i);n.state=1;n.drift=clamp(speed*.076,-.19,.19)
};
ArenaHall.prototype.wave=function(dt){
 for(let c of this.net){
  if(!c.state)continue;
  c.state=Math.max(c.state-dt,0);const t=1-c.state;
  const pos=c.net.geometry.attributes.position;
  for(let j=12;j<pos.count;j++){
   const idx=j*3,amt=c.state**2*Math.floor(j/12)/6;
   const s=1+amt*Math.sin(t*19.36)*.492;
   pos.setXYZ(j,c.origin[idx]*s+amt*c.drift*Math.sin(t*12),c.origin[idx+1]*(1+amt*Math.sin(t*17)*.32),c.origin[idx+2]*s+c.sign*amt*.237*Math.sin(t*12.93))
  }
  pos.needsUpdate=true
 }
};
ArenaHall.prototype.court=function(){
 for(const i of [-1,1])this.basket(i);
 const tex=this.parquet();
 const m=new T.MeshBasicMaterial({map:tex});
 this.floorMat=m;this.mirrorUV={value:new T.Matrix4()};this.reflected={value:null};this.gloss={value:0};
 m.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{floorReflect:this.reflected,hallBase:{value:new T.Vector2(this.site.x,this.site.z-1.3)},screenSpace:this.mirrorUV,varnish:this.gloss,lightStrength:this.lighting});
  shader.vertexShader='varying vec3 roomPos;\nvarying vec3 courtWorld;\n'+shader.vertexShader
    .replace('#include <begin_vertex>','#include <begin_vertex>\nroomPos=position;courtWorld=(modelMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader='varying vec3 roomPos;\nvarying vec3 courtWorld;\nuniform mat4 screenSpace;\nuniform vec2 hallBase;uniform float varnish,lightStrength;\nuniform sampler2D floorReflect;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 viewRay=normalize(cameraPosition-courtWorld);
   float grazing=1.-max(.0,viewRay.y);
   float reflectance=.052+.226*pow(grazing,4.);
   float coverage=1.-.148*smoothstep(8.,21.,length(roomPos.xz));
   vec2 grid=cos(roomPos.xz*.358);
   vec3 illumination=vec3(1.06,.997,.943)*(.966+.047*grid.x*grid.y)*coverage;
   outgoingLight*=illumination;
   if(varnish>.0){
    vec4 clip=screenSpace*vec4(courtWorld,1.);
    vec2 st=clip.xy/clip.w*.5+.5;
    vec2 edge=abs(st*2.-1.);
    float weight=varnish*reflectance*(1.-smoothstep(.912,.999,max(edge.x,edge.y)))*step(.0,clip.w);
    st.x+=.00081*sin(roomPos.x*67.21);
    vec3 sampleCol=texture2D(floorReflect,st,1.95).rgb;
    outgoingLight=mix(outgoingLight,sampleCol*1.28,weight);
   }
   vec3 r=reflect(-viewRay,vec3(0.,1.,0.));
   vec3 p=courtWorld+r*(23.6-courtWorld.y)/max(r.y,.001);
   vec2 d=p.xz-hallBase;
   float a=atan(d.y/.881,d.x);
   float ring=length(d/vec2(1.,.881));
   float dd=min(min(abs(ring-12.69),abs(ring-25.13)),abs(ring-34.91));
   float radial=abs(fract(a*5.092958+.5)-.5)*ring*.19635;
   float w=length(vec2(radial,dd));
   float bloom=exp(-w*w*.524)+1.81*exp(-w*w*3.51);
   outgoingLight+=vec3(.99,.906,.741)*bloom*.114*lightStrength;
   #include <opaque_fragment>`);
  ContactLight.project(shader,true)
 };
 const obj=new T.Mesh(new T.PlaneGeometry(30,40).rotateX(-PI/2),m);obj.position.y=this.floorY;
 obj.name='枫木运动地板';obj.userData.bowl=true;this.floorMesh=obj;this.root.add(obj)
};

ArenaHall.prototype.reflectCourt=function(source){
 this.gloss.value=0;
 if(!quality||!this.enclosed(source)||mapOpen||pitch>.387)return;
 const now=performance.now();
 if(now-this.courtReflectionTime<(quality===2?41:74)&&this.reflected.value){this.gloss.value=1;return}
 this.courtReflectionTime=now;
 if(!this.courtStage){
  const stage=this.courtStage=new T.Scene();stage.matrixWorldAutoUpdate=false;
  stage.background=new T.Color(0x79838b);
  stage.overrideMaterial=new T.MeshBasicMaterial({side:T.DoubleSide,color:0xdfe3e7});
  this.reflectCam=new T.PerspectiveCamera();
  this.mirror=new T.WebGLRenderTarget(2,2,{generateMipmaps:true,minFilter:T.LinearMipMapLinearFilter,magFilter:T.LinearFilter,stencilBuffer:false});
  this.mirror.texture.generateMipmaps=true;
  this.mirror.texture.name='Court varnish, mirrored hall';
  this.reflected.value=this.mirror.texture;
  // Use the permanent bleacher structure for the blurred reflection. No need
  // to push 4,476 detailed chairs or a second campus through the rasterizer.
  this.cladding=this.root.children.filter(o=>o.isInstancedMesh&&!this.seats.includes(o)&&o.name!=='室内 · glass')
 }
 const w=quality===2?757:452,h=clamp(Math.round(w/source.aspect),176,913);
 if(this.mirror.width!==w||this.mirror.height!==h)this.mirror.setSize(w,h);
 const stage=this.courtStage,cam=this.reflectCam;
 stage.children.length=0;stage.children.push(...this.cladding);
 const height=this.site.base+this.floorY;
 const dir=source.getWorldDirection(new V()),up=new V(0,1,0).applyQuaternion(source.quaternion);
 cam.position.copy(source.position);cam.position.y=2*height-cam.position.y;
 cam.up.set(-up.x,up.y,-up.z);dir.y*=-1;
 cam.lookAt(cam.position.clone().add(dir));cam.updateMatrixWorld();
 cam.projectionMatrix.copy(source.projectionMatrix);
 this.mirrorUV.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 const pl=new T.Plane(new V(0,1,0),-height-.008).applyMatrix4(cam.matrixWorldInverse);
 const v=new T.Vector4(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant),e=cam.projectionMatrix.elements;
 const q=new T.Vector4((Math.sign(v.x)+e[8])/e[0],(Math.sign(v.y)+e[9])/e[5],-1,(1+e[10])/e[14]);
 v.multiplyScalar(2/v.dot(q));e[2]=v.x;e[6]=v.y;e[10]=v.z+1-.0002;e[14]=v.w;
 cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
 const target=renderer.getRenderTarget(),pending=renderer.shadowMap.needsUpdate;
 try{
  renderer.shadowMap.needsUpdate=false;
  renderer.setRenderTarget(this.mirror);renderer.render(stage,cam)
 }finally{renderer.setRenderTarget(target);renderer.shadowMap.needsUpdate=pending}
 this.gloss.value=1
};
