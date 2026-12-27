'use strict';
// Obsidian X7 · fictional electric crawler. All panels and running gear are
// generated on request. The garage shares the existing dashboard and maps.
class CampusTank{
 static views=['跟车','观察镜','炮塔'];
 static colors=[0x707b63,0xb69c71,0xd0d5d3,0x4a637a,0x904d39,0x545d62];
 static names=['苔原绿','沙丘金','雾雪白','海湾蓝','赤岩','碳灰'];
 constructor(car,paint=0){
  const f=this.form=new VehicleForm.Form('曜石 X7 · 履带坦克',quality===0);
  this.root=new T.Group();this.root.name='Player vehicle';
  this.isTank=true;this.body=f.root;this.root.add(this.body);
  this.owned=f.owned;this.keep=[];this.spec=car.spec;
  this.ready=false;this.bodyY=this.pitch=this.roll=0;this.open=0;this.doorSide=-1;
  this.yaw=0;this.elevation=0;this.kick=0;
  this.metal=f.material('X7 · cladding',0xffffff,.516,.43,{envMapIntensity:.713});
  this.paint=f.material('X7 · ceramic',0xffffff,.58,.259,{envMapIntensity:.726});
  this.tread=f.material('X7 · graphite',0xffffff,.72,.208);
  this.optic=f.material('X7 · lenses',0x195461,.16,.62,{envMapIntensity:1.53,emissive:0x197783,emissiveIntensity:.184});
  this.head=f.material('X7 · daytime lamp',0xc8ebff,.26,.31,{emissive:0xb0e1fc,emissiveIntensity:.39});
  this.tail=f.material('X7 · tail',0x8c3121,.31,.25,{emissive:0xff301b,emissiveIntensity:.32});
  this.dark={surface:this.metal,tint:0x292d31};this.black={surface:this.tread,tint:0x181b1d};
  this.alloy={surface:this.metal,tint:0x858a87};this.shade={surface:this.paint,tint:0xbbbebb};
  this.lip={surface:this.metal,tint:0xd49e55};this.trim={surface:this.metal,tint:0x4c5252};
  this.number=f.decal('X7 · numerals',512,160,(c,w,h)=>{
   c.fillStyle='#eeeede';c.font='italic 900 137px Arial';c.textBaseline='middle';
   c.fillText('X7',104,87,210);
   c.beginPath();c.moveTo(337,23);c.lineTo(372,23);c.lineTo(344,140);c.lineTo(309,140);c.fill();
   c.fillStyle='#ffa956';c.fillRect(394,27,96,38);c.fillStyle='#f5f0e7';c.fillRect(394,85,55,38)
  });
  this.finishSurface();this.color(paint);
  this.hull();this.deck();this.crown();
  f.finish(this.keep);f.compact();
  this.gear();this.sight=new V();this.spin=new T.Quaternion();
  this.shadow=FleetArt.shadow(6.932,9.75,.934);
  this.owned.push(this.shadow.material,this.shadow.geometry);this.root.add(this.shadow);
  this.lamp=roadLamp;this.lamp.intensity=0
 }
 hinge(set){this.keep.push(set.node);return set}
 color(i){
  this.selected=(i+CampusTank.colors.length)%CampusTank.colors.length;
  this.paint.color.set(CampusTank.colors[this.selected])
 }
 finishSurface(){
  const m=this.paint;
  m.customProgramCacheKey=()=> 'campus-x7-patina-2';
  m.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 alloyPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nalloyPos=position;');
   s.fragmentShader='varying vec3 alloyPos;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 patchId=floor((alloyPos+vec3(alloyPos.z*.23,alloyPos.x*.18,0.))*vec3(3.8,5.2,3.8));
    vec3 seed=fract(patchId*vec3(.1031,.1030,.0973));
    seed+=dot(seed,seed.yzx+33.33);
    float cell=fract((seed.x+seed.y)*seed.z);
    float armor=step(.59,fract(dot(floor(patchId*.46),vec3(.339,.719,.323))));
    vec3 dust=vec3(.099,.088,.069)*(1.-smoothstep(.0,1.286,alloyPos.y));
    float closeDetail=1.-smoothstep(4.,14.,length(vViewPosition));
    float wear=cos(765.4*alloyPos.x+327.3*alloyPos.z+341.9*alloyPos.y)*.018*closeDetail;
    diffuseColor.rgb=mix(diffuseColor.rgb,dust,.161);
    diffuseColor.rgb*=(.922+wear+cell*.179+armor*.156);
   `)
  }
 }
 // Faceted castings in horizontal sections. Each ring is an independent
 // chamfered trapezoid so the glacis and turret have different silhouettes.
 shell(b,m,levels){
  const loop=([y,back,nose,left,right,chamfer])=>[
   [-left+chamfer,y,back],[left-chamfer,y,back],[left,y,back+chamfer],
   [right,y,nose-chamfer],[right-chamfer,y,nose],[-right+chamfer,y,nose],
   [-right,y,nose-chamfer],[-left,y,back+chamfer]
  ];
  const rings=levels.map(loop);
  b.panel(m,rings[0]);
  for(let j=1;j<rings.length;j++)for(let i=0;i<8;i++){
   let k=(i+1)%8,u=rings[j-1],v=rings[j];
   b.quad(m,u[i],v[i],v[k],u[k])
  }
  b.panel(m,rings[rings.length-1],true)
 }
 hull(){
  const b=this.form.body,{paint:m,shade:S,dark:d,black:k,alloy:A,trim:t,lip:c}=this;
  this.shell(b,S,[[.368,-2.92,2.76,1.271,1.162,.221],[.917,-3.36,3.417,1.437,1.307,.092],[1.18,-3.353,3.342,1.441,1.364,.121]]);
  this.shell(b,m,[[1.063,-3.416,3.413,1.786,1.662,.205],[1.318,-3.479,3.354,1.805,1.764,.247],[1.566,-3.246,1.978,1.72,1.661,.329]]);
  b.box(d,[0,.685,-3.154],[2.361,.308,.179],.037);
  b.box(t,[0,1.143,3.361],[1.729,.161,.106],.018);
  b.box(m,[0,1.508,2.521],[1.697,.068,1.397],.026,[.179,0,0]);
  b.box(S,[0,1.502,2.621],[1.258,.127,.586],.033,[.179,0,0]);
  b.box(t,[0,1.585,2.727],[.636,.123,.212],.02);
  b.box(this.optic,[0,1.59,2.842],[.524,.064,.028],.009);
  for(const i of [-1,1]){
   // Shadowed armor behind the road wheels and an inner return rail.
   b.box(k,[i*(this.spec.track*.5-.259),.483,0],[.112,.627,5.72],.064);
   b.box(d,[i*(this.spec.track*.5-.209),.468,0],[.134,.147,5.538],.038);
   // Fender, segmented skirt, daylight strip and folding access step.
   b.box(d,[i*1.5,1.078,.026],[.597,.158,6.45],.045);
   b.box(t,[i*1.713,.979,-.047],[.122,.551,5.979],.022);
   for(let j=0;j<7;j++){
    const z=(j-3)*.851;
    b.prism(j%3?m:S,[i*1.772,.91,z],[[-.411,.297],[.411,.297],[.411,-.202],[.272,-.347],[-.412,-.347]],.129,[0,i*PI/2,0],.012);
    b.box(d,[i*1.846,1.128,z],[.039,.071,.734],.01);
    b.box(A,[i*1.862,1.132,z-.273],[.021,.043,.048],.007);
    if(!this.form.low)for(let a of [-1,1])b.tube(t,[1.837*i,.704,z+a*.303],[1.865*i,.704,z+a*.303],.026,.023,6)
   }
   b.box(t,[i*1.445,1.393,2.904],[.472,.21,.385],.037,[.187,0,0]);
   b.box(k,[i*1.451,1.402,3.116],[.414,.166,.06],.018);
   b.box(this.head,[i*1.451,1.421,3.151],[.329,.065,.043],.012);
   b.box(c,[i*1.598,1.405,3.157],[.04,.091,.041]);
   b.box(this.tail,[i*1.371,1.223,-3.467],[.481,.076,.039],.01);
   b.box(this.tail,[i*1.371,1.106,-3.446],[.282,.04,.038]);
   for(let q of [-1,1]){
    const z=q*3.191;
    b.wire(A,[[.862*i,.953,z],[.828*i,.868,z+q*.194],[.697*i,.882,z+q*.2],[.697*i,.972,z]],.038,7,9)
   }
   b.box(d,[i*1.909,.631,.11],[.307,.084,.817],.023);
   for(let z of [-.204,.408])b.tube(A,[i*1.98,.603,z],[i*1.809,1.19,z],.033);
   b.box(t,[i*1.548,1.446,-.137],[.34,.186,1.316],.023);
   for(let j=0;j<6;j++)b.box(k,[i*1.55,1.537,.263-j*.182],[.221,.038,.112],.01)
  }
 }
 deck(){
  const b=this.form.body,{paint:m,shade:S,dark:d,black:k,alloy:A,trim:t,lip:c}=this;
  // Louvered radiator trays and rescue rails are visible from the chase lens.
  for(const i of [-1,1]){
   b.box(d,[i*.778,1.565,-2.614],[1.332,.127,.917],.039);
   for(let j=0;j<11;j++)b.box(t,[i*.778,1.645,-3.017+j*.079],[1.176,.041,.038],.006,[.44,0,0]);
   b.box(t,[i*1.527,1.539,-2.526],[.194,.19,1.302],.037);
   b.wire(A,[[i*1.589,1.621,-2.974],[i*1.594,1.744,-2.922],[i*1.594,1.744,-2.328],[i*1.589,1.621,-2.287]],.023,6,9);
   b.box(S,[i*.955,1.129,-3.48],[.901,.313,.078],.013);
   b.box(k,[i*.944,1.116,-3.524],[.699,.228,.028],.01);
   for(let j=0;j<5;j++)b.box(t,[i*.944,1.018+j*.048,-3.548],[.658,.013,.018]);
   b.box(k,[i*1.391,.639,-3.261],[.667,.571,.054],.018,[-.104,0,0]);
   b.box(c,[i*1.381,.541,-3.286],[.344,.032,.021]);
   b.box(t,[i*1.405,1.544,1.721],[.44,.173,.842],.028,[.1,0,0]);
   for(let j=0;j<4;j++)b.box(m,[i*1.415,1.659-j*.021,1.46+j*.181],[.432,.081,.125],.017,[.091,0,0])
  }
  b.tube(d,[0,1.566,-.133],[0,1.721,-.133],1.22,1.243,36);
  b.tube(t,[0,1.696,-.133],[0,1.784,-.133],1.253,1.288,36);
  b.plane(this.number,[0,1.242,-3.489],.886,.248,[0,PI,0])
 }
 crown(){
  const {paint:m,shade:S,dark:d,black:k,alloy:A,trim:t,lip:c}=this;
  const b=this.hinge(this.form.body.child('X7 / turning platform',[0,0,-.133]));this.turret=b.node;
  this.shell(b,S,[[1.703,-1.74,1.603,1.19,.874,.336],[1.882,-1.903,1.734,1.421,1.164,.328],[2.197,-1.896,1.623,1.493,1.106,.403]]);
  this.shell(b,m,[[2.172,-1.894,1.611,1.495,1.112,.395],[2.549,-1.647,.906,1.328,.929,.299],[2.623,-1.557,.837,1.239,.879,.245]]);
  // Match the intermediate climbing step and grab rail in Boarding.
  b.box(t,[1.639,2.035,-.087],[.353,.09,.73],.016);
  for(let j=0;j<5;j++)b.box(A,[1.672,2.084,.125-j*.11],[.196,.018,.039]);
  b.wire(A,[[1.233,2.441,-.483],[1.404,2.682,-.476],[1.404,2.689,.14],[1.221,2.455,.141]],.029,8,14);
  b.box(d,[0,2.201,-1.882],[1.713,.382,.246],.035);
  b.box(m,[0,2.241,-1.994],[1.577,.257,.103],.022);
  b.plane(this.number,[0,2.245,-2.048],.741,.214,[0,PI,0]);
  for(const i of [-1,1]){
   // Rigid cheek fairing and a strip of optics at each shoulder.
   const q=b.child('X7 / cheek',[i*1.207,2.132,.271],[0,-i*.108,.012]);
   q.prism(m,[i*.097,0,0],[[-.987,-.226],[.831,-.224],[1.051,-.089],[.737,.218],[-.76,.29]],.279,[0,-PI/2,0],.032);
   q.box(d,[i*.255,-.017,-.05],[.038,.166,1.386],.015);
   q.box(this.optic,[i*.277,-.006,-.041],[.018,.077,1.237]);
   q.box(c,[i*.29,-.01,.667],[.027,.078,.057]);
   q.box(c,[i*.287,-.01,.555],[.029,.078,.033]);
   q.plane(this.number,[i*.263,.187,-.448],.516,.151,[0,i*PI/2,0]);
   b.box(S,[i*1.336,2.076,-1.269],[.376,.502,.722],.038);
   b.box(t,[i*1.342,2.356,-1.261],[.387,.059,.726],.017);
   b.box(d,[i*1.314,2.083,-1.633],[.243,.27,.022],.007);
   b.box(this.tail,[i*1.319,2.157,-1.651],[.188,.047,.022]);
   for(let z of [-1.428,-1.14])b.box(d,[i*1.521,2.158,z],[.033,.26,.058]);
   b.box(d,[i*.773,2.598,-1.18],[.666,.117,.472],.018);
   for(let j=0;j<5;j++)b.box(m,[i*.78,2.665,-1.366+j*.088],[.565,.031,.043],.005);
   const h=i<0?3.531:3.911;
   b.tube(t,[i*1.081,2.569,-1.278],[i*1.083,2.817,-1.279],.049,.029);
   b.tube(d,[i*1.081,2.806,-1.278],[i*1.13,h,-1.501],.014,.006,6);
   b.box(c,[i*1.132,h-.021,-1.501],[.021,.061,.02]);
   b.wire(A,[[i*.836,2.544,.31],[i*.836,2.701,.314],[i*.836,2.716,-.029],[i*.836,2.639,-.131]],.018,6,9)
  }
  // The clip enters the hatch at (-.48, -.40) in hull coordinates.
  b.tube(d,[-.483,2.613,-.277],[-.483,2.691,-.277],.462,.445,28);
  b.tube(k,[-.483,2.687,-.277],[-.483,2.694,-.277],.393,.393,30);
  b.ring(A,[-.483,2.704,-.277],.436,.022,[PI/2,0,0]);
  const hatch=this.hinge(b.child('X7 / hatch',[-.483,2.698,-.712]));this.hatch=hatch.node;
  hatch.tube(S,[0,.001,.432],[0,.101,.432],.419,.397,32);
  hatch.box(d,[.032,.128,.668],[.238,.062,.087],.019);
  hatch.wire(A,[[-.162,.093,.268],[-.162,.167,.307],[.155,.167,.307],[.155,.091,.265]],.018,7,9);
  b.tube(S,[.536,2.615,.403],[.536,2.712,.403],.325,.309,20);
  b.box(t,[.542,2.812,.38],[.566,.249,.397],.036);
  b.box(this.optic,[.542,2.821,.582],[.432,.147,.039],.015);
  for(let z of [-.25,-.477,-.698])b.box(d,[.506,2.658,z],[.365,.108,.094],.015);
  b.box(d,[0,2.097,1.645],[.922,.594,.467],.093);
  const gun=this.hinge(b.child('X7 / elevation',[0,2.099,1.539]));this.gun=gun.node;
  gun.box(S,[0,0,.311],[.763,.521,.623],.074);
  const rail=this.hinge(gun.child('X7 / recoil'));this.rail=rail.node;
  rail.tube(t,[0,0,.414],[0,0,4.323],.177,.109,18);
  for(const [v,end,r,c]of [[.592,1.107,.224,m],[1.143,1.894,.182,S],[1.956,2.483,.171,m],[2.524,2.846,.185,t],[2.895,3.739,.142,m],[3.782,4.163,.129,S],[4.147,4.398,.148,d]]){
   rail.tube(c,[0,0,v],[0,0,end],r,r*.943,12)
  }
  rail.tube(k,[0,0,4.396],[0,0,4.403],.101,.101,16);
  rail.tube(c,[0,0,4.081],[0,0,4.128],.131,.131,12);
  rail.box(t,[0,.151,4.241],[.129,.085,.238],.012);
  rail.box(this.optic,[0,.155,4.365],[.088,.042,.023])
 }
 gear(){
  // Repeated wheel faces and tread shoes share two sets of buffers.
  // Their positions are sampled by distance travelled, never frame count.
  const {trim:t,alloy:A,dark:d,black:k,tread:m}=this;
  const pieces=(label,count,draw)=>{
   const unit=new VehicleForm.Form(label,this.form.low);
   draw(unit.body);unit.finish();unit.compact();
   const set=[];
   for(const child of unit.root.children){
    if(!child.isMesh)continue;
    const obj=new T.InstancedMesh(child.geometry,child.material,count);
    obj.name=label;obj.frustumCulled=false;obj.castShadow=false;
    obj.receiveShadow=true;obj.renderOrder=-5;this.body.add(obj);set.push(obj);
    this.owned.push(obj,child.geometry)
   }
   return set
  };
  const bolt={surface:this.metal,tint:0xadac9f};
  this.count=this.form.low?56:78;
  this.run=2.724;this.radius=.454;
  this.length=4*this.run+2*PI*this.radius;
  const pitch=this.length/this.count;
  this.links=pieces('X7 / links',this.count*2,b=>{
   b.box(t,[0,0,0],[.568,.083,pitch-.014]);
   b.box(k,[0,.049,0],[.454,.046,pitch*.724]);
   if(!b.low)b.tube(A,[-.303,-.017,-pitch*.427],[.303,-.017,-pitch*.427],.032,.032,6)
  });
  this.hubs=pieces('X7 / rollers',16,b=>{
   b.tube(k,[-.227,0,0],[.214,0,0],.371,.371,20);
   b.tube(t,[.201,0,0],[.252,0,0],.302,.291,18);
   b.tube(d,[.252,0,0],[.259,0,0],.254,.255,16);
   b.tube(A,[.257,0,0],[.281,0,0],.164,.129,16);
   b.tube(t,[.28,0,0],[.301,0,0],.095,.095,14);
   if(!b.low)for(let j=0;j<7;j++){
    const h=j*PI*2/7,y=.203*Math.sin(h),z=.203*Math.cos(h);
    b.tube(bolt,[.256,y,z],[.284,y,z],.026,.028,6)
   }
  });
  this.transform=new T.Object3D();this.axis=[0,0]
 }
 rotateTracks(car){
  const obj=this.transform,R=this.radius,L=this.run,A=PI*R,T=this.length;
  for(let n=0;n<2;n++){
   const side=n===0?1:-1;
   const d=car.axleTravel+side*(car.h-(this.heading0??=car.h))*this.spec.track*.5;
   const x=side*this.spec.track*.5;
   this.axis[n]=d;
   obj.scale.set(1,1,1);
   for(let j=0;j<this.count;j++){
    const u=((j*T/this.count+d)%T+T)%T;
    let v=0,y,z;
    if(u<2*L){z=u-L;y=R}
    else if(u<2*L+A){v=(u-2*L)/R;z=L+R*Math.sin(v);y=R*Math.cos(v)}
    else if(u<4*L+A){v=PI;z=3*L+A-u;y=-R}
    else{v=PI+(u-4*L-A)/R;z=-L+R*Math.sin(v);y=R*Math.cos(v)}
    obj.position.set(x,.514+y,z);
    obj.rotation.set(v,0,0);obj.updateMatrix();
    for(const o of this.links)o.setMatrixAt(n*this.count+j,obj.matrix)
   }
   for(let j=0;j<8;j++){
    const z=2*L*(j/7-.5),end=!j||j===7;
    const y=end?.514:.479;
    obj.position.set(x,y,z);obj.scale.set(1,end?1.085:1,end?1.085:1);
    obj.rotation.set(d/(end?.405:.371),n?PI:0,0,'XYZ');obj.updateMatrix();
    for(const o of this.hubs)o.setMatrixAt(n*8+j,obj.matrix)
   }
  }
  for(const o of this.links)o.instanceMatrix.needsUpdate=true;
  for(const o of this.hubs)o.instanceMatrix.needsUpdate=true
 }
 pose(car,ground,dt,opts={}){
  const {x,z,h}=car,p=this.spec,w=p.track*.5;
  const sn=Math.sin(h),cs=Math.cos(h);
  const at=(u,v)=>ground.surface(x+cs*u+sn*v,z+sn*u-cs*v,null,h);
  const fl=at(-w,p.front),fr=at(w,p.front),rl=at(-w,-p.rear),rr=at(w,-p.rear);
  const damp=this.ready?1-Math.exp(-dt*24):1;
  this.pitch=lerp(this.pitch,Math.atan2((fl+fr-rl-rr)*.5,p.front+p.rear),damp);
  this.roll=lerp(this.roll,Math.atan2((fr+rr-fl-rl)*.5,p.track),damp);
  this.bodyY=lerp(this.bodyY,(fl+fr+rl+rr)*.25+.027,damp);
  this.root.position.set(x,this.bodyY,z);
  this.root.rotation.set(-this.pitch,PI-h,-this.roll,'YXZ');
  this.body.position.y=car.bounce;
  this.body.rotation.set(-car.dive,0,car.roll,'YXZ');
  this.rotateTracks(car);
  this.kick*=Math.exp(-dt*7.23);
  this.rail.position.z=-this.kick*.417;
  this.hatch.rotation.x=-1.86*(opts.progress||0);
  if(!opts.driving){
   this.yaw=this.elevation=0;
   this.turret.rotation.y=this.gun.rotation.x=0;
   this.kick=0;this.rail.position.z=0
  }
  this.head.emissiveIntensity=opts.driving?(opts.lamps?2.6:.571):0;
  this.tail.emissiveIntensity=opts.driving?(car.brake>.165||Math.abs(car.v)<.1?1.79:.562):0;
  this.lamp.intensity=opts.driving&&opts.lamps?214:0;
  this.ready=true;this.root.updateMatrixWorld(true);
  if(this.lamp.intensity){
   this.lamp.position.set(0,1.37,3.43).applyMatrix4(this.root.matrixWorld);
   this.lamp.target.position.set(0,-.39,19).applyMatrix4(this.root.matrixWorld)
  }
 }
 aimAt(dir,dt,snap=false){
  const q=this.body.getWorldQuaternion(this.spin).invert(),local=this.sight.copy(dir).applyQuaternion(q);
  const target=Math.atan2(local.x,local.z),up=clamp(Math.asin(clamp(local.y,-1,1)),-.145,.729);
  const f=snap?1:1-Math.exp(-dt*14.7);
  this.yaw+=Motor.turn(this.yaw,target)*f;this.elevation=lerp(this.elevation,up,f);
  this.turret.rotation.y=this.yaw;this.gun.rotation.x=-this.elevation-.018*this.kick;
  this.turret.updateMatrixWorld(true)
 }
 lens(j,t,dt,snap){
  // Chase, optical and turret cameras share one continuous drag direction.
  // Keep the crosshair on the horizon after the player releases the mouse.
  const active=window.CampusAction?.active;
  const sway=(active?1:0)*this.kick;
  const reverse=key.has('KeyQ')?PI:0;
  const focus=t.h+j.aim+reverse;
  const p=j.cam,c=Math.cos(focus),s=Math.sin(focus);
  const sinPitch=clamp(j.tilt,-.34,.74);
  yaw=focus;
  let fov=(p===1?38:p===2?67:57)+(camera.aspect<1?10:0)+[-6,0,7][sight];
  let near=.143;
  pitch=(p===1?-.037:p===2?-.083:active?-.105:-.206)+sinPitch*.88+this.pitch*Math.cos(focus-t.h)+.016*sway;
  camera.rotation.set(pitch,-yaw,0,'YXZ');
  const pointTurret=()=>this.aimAt(new V(0,0,-1).applyQuaternion(camera.quaternion),dt,snap);
  if(p!==0)pointTurret();
  const top=this.bodyY+3.36;
  if(p===0){
   const wish=(camera.aspect<1?13.81:10.882)*j.zoom;
   let dist=wish;
   const lift=top+1.53-.449*sinPitch+Math.min(1.1,-sinPitch*1.99)+sway*.06;
   for(let d=1.6;d<wish;d+=.604){
    const x=t.x-s*d,z=t.z+c*d,y=lerp(top,lift,d/wish);
    if(solidHeight(x,z,y)>y-.161){dist=Math.max(1.08,d-.64);break}
   }
   j.camDistance=snap?dist:Math.min(dist,Motor.blend(j.camDistance,dist,6.2,dt));
   const v=j.camDistance,x=t.x-s*v,z=t.z+c*v;
   const low=height(x,z)+.62,cap=ceilingAt(x,z,lift);
   // Pull up over the deck on narrow streets. A wider vertical field
   // preserves the horizon while the rear of the hull comes into frame.
   const narrow=clamp((.924-camera.aspect)*2.21,0,1);
   const squeeze=1-VehicleForm.smooth(2.83,8.53+3.14*narrow,v);
   const rise=squeeze*(1.471+narrow*1.247);
   pitch-=squeeze*(active?.112:.258);
   fov+=squeeze*(7.8+narrow*9.72);
   camera.position.set(x,clamp(lift+rise,Math.min(low,cap),cap),z);
   camera.rotation.set(pitch,-yaw,0,'YXZ');pointTurret()
  }else if(p===1){
   near=.081;
   camera.position.copy(this.turret.localToWorld(new V(.035,3.029,.864)));
   // The optical view is above the gun housing, clear of its recoil path.
   camera.position.y+=Math.max(0,this.elevation-.12)*1.16;
  }else{
   near=.071;
   camera.position.copy(this.turret.localToWorld(new V(.026,3.343,-1.216)));
   camera.position.y+=Math.max(0,this.elevation)*1.15
  }
  if(Math.abs(camera.fov-fov)>.015||camera.near!==near){
   camera.fov=fov;camera.near=near;camera.updateProjectionMatrix()
  }
  camera.updateMatrixWorld();sky.position.copy(camera.position)
 }
 shoot(point){
  this.aimAt(point.clone().sub(this.gun.getWorldPosition(new V())).normalize(),0,true);
  const front=this.rail.localToWorld(new V(0,0,4.413));
  this.kick=1;this.rail.position.z=-.417;
  return front
 }
 dispose(){
  this.lamp.intensity=0;
  FleetArt.detach(this.root,this.owned)
 }
}
