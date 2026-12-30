(config)=>{
 // Offline shot recorder. It only runs inside the Playwright capture process.
 // All moving characters, the chassis, traffic, cloth and water are stepped
 // by the same game loop as in the downloadable player.
 window.ready=false;
 stopTour();closePanel();hideInfo();key.clear();
 const {id,rate,total,title,tip,place,mark}=config;
 const render=canvas(innerWidth,innerHeight),width=innerWidth,heightPx=innerHeight;
 const font='"Microsoft YaHei UI","Microsoft YaHei","Noto Sans SC",sans-serif';
 const blue='#8ff6d3',paper='#f6fffd';
 let cursor=-1,viewAt=()=>{},act=()=>{},initial=()=>{},warm=6,free=false;
 const aim=(p,q,fov=54)=>{
  camera.position.copy(p);camera.near=.047;
  camera.fov=fov;camera.lookAt(q);camera.updateProjectionMatrix();
  camera.updateMatrixWorld(true);sky.position.copy(p)
 };
 function orbit(i,range=.231,altitude=1,zoom=1){
  const [name,x,z,d,a,h,y]=school.poi[i];
  const floor=height(x,z);
  free=true;
  viewAt=u=>{
   const t=a*rad+(u-.5)*range,w=zoom*(1.071-.125*u);
   aim(new V(x+d*Math.sin(t)*w,floor+y+(h-y)*altitude*w,z+d*Math.cos(t)*w),
       new V(x,floor+y,z),49)
  }
 }
 function car(a,y,z,b,d,f=49){
  const base=Journey.display.root;
  aim(base.localToWorld(new V(a,y,z)),base.localToWorld(new V(0,b,d)),f)
 }
 // Fly-by splines never move a walking collider. The second lens is used
 // only by the recorder to frame a face and show the running profile.
 let follow=null;
 function path(a,b,targetA,targetB,f=51){
  free=true;
  const blend=(a,b,u)=>new V(lerp(a[0],b[0],u),lerp(a[1],b[1],u),lerp(a[2],b[2],u));
  viewAt=u=>aim(blend(a,b,u),blend(targetA,targetB,u),f)
 }
 function actorLens(fn){
  const lens=camera.clone();
  follow=u=>{
   const [pos,look,fov]=fn(u);
   lens.position.copy(pos);lens.lookAt(look);lens.fov=fov;lens.near=.047;
   lens.updateProjectionMatrix();lens.updateMatrixWorld(true);
   return lens
  }
 }
 function atE4(x,z,n,pitch0=-.08){
  const r=E4Visit.house;
  const ground=r.v(x,0,z);
  const y=n?r.level(n)+1.78:height(ground.x,ground.z)-r.site.base+1.78;
  camera.position.copy(r.v(x,y,z));yaw=r.site.angle;pitch=pitch0;
  step(0);Avatar.teleport=true;Venues.step(.25);Journey.updateInteraction()
 }
 switch(id){
  case 'changan':{
   const nw=(u,h,v)=>{const [x,z]=NWPU.world(u,v);return [x,height(x,z)+h,z]};
   path(nw(439,13,-49),nw(402,5.81,-17),nw(346,6.94,-17),nw(349,4.66,-12),43);
   break
  }
  case 'sail':{
   const nw=(u,h,v)=>{const [x,z]=NWPU.world(u,v);return [x,h,z]};
   path(nw(103.91,7.512,98.68),nw(87.5,4.43,106.61),nw(7,17.1,-20),nw(-1,16.7,-19),45);
   break
  }
  case 'atrium':
   initial=()=>{pitch=.195;Avatar.teleport=true;key.add('KeyW')};
   act=t=>{if(t>.75&&Venues.current?.belt&&(Venues.current.belt.x||Venues.current.belt.z))key.delete('KeyW')};
   warm=24;break;
  case 'waterline':{
   free=true;
   const sample=world.userData.birds;
   viewAt=u=>{
    // Record the in-game swimming loop against a repeatable water clock.
    phase.value=10.38+u*(total-1)/rate;
    LakeBirds.step(sample.centre);
    const a=sample.flock[2],b=sample.flock[3];
    const x=(a.x+b.x)*.5,z=(a.z+b.z)*.5;
    const pos=new V(x-4.516+.762*u,a.y+.946+.36*u,z-2.866+u*1.733);
    aim(pos,new V(x,a.y+.117,z),36)
   };break
  }
  case 'valley':
   path([89.04,5.038,1922.55],[94.29,4.146,1917.97],[94.45,10.36,1854.21],[94.384,10.424,1854.34],40);break;
  case 'gaia':
   path([23.966,13.117,676.024],[25.991,13.29,681.92],[34.381,16.879,715.162],[35.25,18.163,717.124],59);break;
  case 'lunch':
   path([-305.68,-7.827,-735.32],[-303.882,-7.94,-733.54],[-294.03,-8.33,-728.961],[-295.67,-8.466,-728.773],59);break;
  case 'gate':{
   const Y=height(-340,-87);
   path([-314,Y+18,-54],[-328,Y+11,-69],[-350,Y+5,-93],[-353,Y+6.1,-94],49);
   break
  }
  case 'hello':
   initial=()=>{Avatar.frame(.04);Avatar.rig.wave();Avatar.rig.waving=2.78};
   actorLens(u=>{
    const p=Avatar.p,a=p.h-.24+u*.515,r=1.509-u*.328;
    return [new V(p.x+Math.sin(a)*r,p.y+1.626,p.z-Math.cos(a)*r),new V(p.x,p.y+1.338+.04*u,p.z),39]
   });
   warm=4;break;
  case 'run':
   initial=()=>{yaw=-Math.PI/2;pitch=-.11;Avatar.teleport=true;key.add('KeyW');key.add('ShiftLeft')};
   actorLens(u=>{
    const p=Avatar.p;
    return [new V(p.x-2.05+2.977*u,p.y+.831+.471*u,p.z+3.141),
     new V(p.x-.413,p.y+.817,p.z),49]
   });
   warm=21;break;
  case 'jiao':initial=()=>{pitch=.182;key.add('KeyW')};warm=7;break;
  case 'court':initial=()=>{CourtDay.open(1,1,1);CourtDay.speed(1)};warm=52;break;
  case 'xdu':{
   const X=(x,y,z)=>[136.2+x*Math.cos(.481)-z*Math.sin(.481),height(136,-169)+y,-169.8+z*Math.cos(.481)+x*Math.sin(.481)];
   path(X(-38,45,-210),X(10,31,-167),X(-4,14,-22),X(-2,16,-23),35);break
  }
  case 'south':
   path([-109.0443,41.5,762.7671],[-79.0443,34.5,744.7671],[-107.4694,5,589.0947],[-101.4694,7,587.0947],34);break;
  case 'museum':
   path([440.9821,0.442,466.5264],[444.8821,1.258,462.0264],[417.2851,7.486,445.245],[418.0851,7.966,444.605],37.26);break;
  case 'heritage':
   path([149.6295,6.82,558.5212],[140.6295,7.98,562.2212],[112.73,16.31,519.41],[110.63,15.85,519.11],40);break;
  case 'hive':
   path([11.4903,13.281,606.4461],[7.9203,15.032,607.6461],[-9.6107,19.12,589.8635],[-9.9107,19.64,590.2635],63);break;
  case 'lawn':
   path([139.5175,32.257,-127.128],[141.9905,29.743,-122.845],[106.835,24.614,-104.713],[107.619,24.644,-103.343],62);break;
  case 'green':
   path([-273.034,-8.4525,-732.579],[-257.034,-7.9255,-738.579],[-281.184,-1.196,-826.675],[-277.184,-1.196,-829.675],32);break;
  case 'reading':
   path([-295.146,-8.1625,-827.662],[-296.392,-8.0875,-828.603],[-303.5188,-8.507,-838.9609],[-303.7458,-8.417,-838.5629],63);break;
  case 'arts':
   path([-388.4723,21.732,139.4842],[-379.4723,22.268,137.4842],[-359.5854,35.145,208.0891],[-357.8514,36.855,206.3891],48);break;
  case 'com3':
   path([-153.1896,12.239,298.3956],[-148.4986,13.303,295.5556],[-121.0597,16.7695,325.2034],[-120.7497,17.2505,325.0374],66);break;
  case 'com1':
   path([-153.9516,17.766,348.2369],[-153.2046,17.45,349.0859],[-147.4638,15.1715,350.4594],[-147.4448,15.0025,351.3434],65);break;
  case 'biz':
   path([-193.5671,13.663,681.1966],[-179.5671,14.847,685.1966],[-150.3902,14.5725,608.3485],[-148.8802,14.9855,606.5385],52);break;
  case 'entry':
   initial=()=>{atE4(-12,39,0,.21);key.add('KeyW');key.add('ShiftLeft')};
   act=t=>{pitch=.33-.129*clamp(t/3.45,0,1)};
   warm=7;break;
  case 'lift':
   initial=()=>{atE4(-12,14,4);E4Visit.house.lift.board(7)};
   actorLens(u=>{
    const r=E4Visit.house,h=r.lift.cab.position.y;
    const t=u*u*(3-2*u);
    const tilt=T.MathUtils.smoothstep(u,.704,.997);
    return [r.v(-12.642+.52*t,h+1.812+.104*u,8.529+.545*u),
      r.v(-12.036+.04*u,h+2.407-.73*tilt,10.415+1.67*tilt),27.6+14.3*tilt]
   });
   warm=100;break;
  case 'corridor':
   initial=()=>{atE4(3.156,16.861,7,-.088);key.add('KeyW')};
   act=t=>{if(t>3.55)key.delete('KeyW')};
   warm=1;break;
  case 'desk':
   initial=()=>{atE4(3.199,9.376,7);E4Visit.house.office.sit()};
   actorLens(u=>{
    const r=E4Visit.house,h=r.officeY;
    return [r.v(1.222+u*.925,h+1.762-u*.313,8.955+u*.621),
     r.v(3.245,h+.964,8.214-u*.082),42]
   });
   warm=28;break;
  case 'last':{
   const p=(x,y,z)=>[x-391.7,y-.8,z-360];
   path(p(-177,53,87),p(-193,87,44),p(-20,23,-11),p(-17,23,-12),47);
   break
  }
  case 'approach':
   warm=18;initial=()=>key.add('KeyW');
   viewAt=u=>car(4.64-u*2.531,1.236+.4*u,5.622+1.369*u,.413,.719,43);
   break;
  case 'chase':
   initial=()=>{Journey.toggleAuto();Journey.hint=0};
   viewAt=u=>car(-2.05+u*3.33,1.374+u*1.716,-7.107-.447*u,1.33,2.18,53);
   warm=100;break;
 }
 function label(text,size,x,y,color,weight=500){
  render.fillStyle=color;render.font=weight+' '+size+'px '+font;render.fillText(text,x,y)
 }
 function overlay(u){
  const c=render;
  c.save();c.scale(width/1920,heightPx/1080);
  const g=c.createLinearGradient(0,1080,0,724);
  g.addColorStop(0,'rgba(2,18,24,.874)');g.addColorStop(.46,'rgba(0,19,27,.38)');g.addColorStop(1,'rgba(2,18,24,0)');
  c.fillStyle=g;c.fillRect(0,724,1920,356);
  const q=clamp(u*5,0,1),ease=1-(1-q)**3;
  c.translate(0,14*(1-ease));c.fillStyle=blue;
  c.fillRect(93,838,62*ease+9,5);
  c.shadowColor='rgba(0,12,17,.72)';c.shadowBlur=11;
  label(place,25,183,849,blue,650);
  label(title,id==='changan'||id==='last'?76:58,89,939,paper,700);
  label(tip,28,94,997,'#dcebe9',500);
  c.textAlign='right';
  label('© OpenStreetMap & Overture Maps contributors  /  ODbL    ·    Mapzen    ·    ESA WorldCover    ·    Modified Copernicus Sentinel data',19,1832,1052,'#dcebe9',450);
  label('CAMPUS   /   FLIGHT',24,1832,933,paper,650);
  label(mark,28,1832,994,blue,650);
  c.restore();
  if(id==='changan'||id==='last'){
   const a=id==='changan'?clamp(1-u*7,0,1):clamp((u-.83)*6.2,0,1);
   c.fillStyle='rgba(4,19,23,'+a+')';c.fillRect(0,0,width,heightPx)
  }
 }
 let begin=performance.now();
 function simulate(f){
  const dt=1/rate;
  const u=clamp(f/(total-1),0,1);
  const now=begin+(f+warm)*1000/rate;
  phase.value=now*.001;act(f/rate);
  if(!free)step(dt);
  viewAt(u);
  followTraces();visibility(f===0||f===-warm);
  trackSun(f===0||f===-warm);
  if(activity)drive(dt);stroll(dt);
  speed=lerp(speed,prev.distanceTo(camera.position)/dt,.213);
  prev.copy(camera.position);Journey.onFrame(dt);CourtDay.draw(dt);
  return now
 }
 window.take=(frame,mode='clean')=>{
  if(cursor<0){
   initial();for(let i=-warm;i<0;i++)simulate(i)
  }
  let now;
  for(let i=cursor+1;i<=frame;i++)now=simulate(i);
  cursor=frame;
  reflectWater(now,true);drawScene(follow?follow(frame/(total-1)):Avatar.camera);
  const gl=renderer.getContext().getError();if(gl)throw Error(id+' GL '+gl);
  render.drawImage(renderer.domElement,0,0,width,heightPx);
  const image=()=>render.canvas.toDataURL('image/jpeg',.947).split(',')[1];
  if(mode==='cover')return image();
  const preview=mode==='both'?image():null;
  overlay(frame/(total-1));
  return {data:image(),preview,stat:[id,frame,!!walking,Journey.driving,Companion.state,SocialView.active,Hoops.made,Aquatics.dist,Mealtime.steps,...camera.position.toArray().map(x=>+x.toFixed(3))]}
 };
 return [D.k,id,quality,renderer.domElement.width]
}
