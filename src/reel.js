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
     new V(p.x-.413,p.y+.584,p.z),47]
   });
   warm=21;break;
  case 'jiao':initial=()=>{pitch=.182;key.add('KeyW')};warm=7;break;
  case 'court':initial=()=>{CourtDay.open(1,1,1);CourtDay.speed(1)};warm=52;break;
  case 'xdu':{
   const X=(x,y,z)=>[136.2+x*Math.cos(.481)-z*Math.sin(.481),height(136,-169)+y,-169.8+z*Math.cos(.481)+x*Math.sin(.481)];
   path(X(-38,45,-210),X(10,31,-167),X(-4,14,-22),X(-2,16,-23),35);break
  }
  case 'song':
  case 'read':{
   const song=id==='song';
   const p=Promenade.venues[0][song?'voice':'reader'];
   actorLens(u=>{
    const a=p.h-PI+(song?-.279+.188*u:.332-.562*u);
    const d=song?3.22-.582*u:2.93-.228*u;
    return [new V(p.x-d*Math.sin(a),p.y+(song?1.27+.165*u:1.33-.148*u),p.z+d*Math.cos(a)),
     new V(p.x,p.y+(song?1.051+.113*u:.854),p.z),song?33:31]
   });
   warm=song?27:17;break
  }
  case 'ntu':orbit(0,.487,1.07,.98);break;
  case 'nus':{
   const Y=height(-275,-792);
   path([-264,Y+6,-751],[-282,Y+4,-764],[-281,Y+11,-826],[-288,Y+11,-836],48);
   break
  }
  case 'plaza':
   initial=()=>{pitch=.192;key.add('KeyW');key.add('ControlLeft')};warm=6;break;
  case 'mineral':
   path([-251.708,-1.641,-351.161],[-246.89,-1.75,-352.466],[-234.9,3.168,-371.394],[-228.24,4.321,-371.381],56);break;
  case 'entry':
   initial=()=>{atE4(-12,39,0,.21);key.add('KeyW');key.add('ShiftLeft')};
   act=t=>{pitch=.33-.129*clamp(t/3.45,0,1)};
   warm=7;break;
  case 'lift':
   initial=()=>{atE4(-12,14,1);E4Visit.house.lift.board(7)};
   warm=114;break;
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
  label(title,id==='gate'||id==='last'?76:58,89,939,paper,700);
  label(tip,28,94,997,'#dcebe9',500);
  c.textAlign='right';
  label('© OpenStreetMap contributors  /  ODbL     ·     Mapzen     ·     ESA WorldCover     ·     Modified Copernicus Sentinel data',19,1832,1052,'#dcebe9',450);
  label('CAMPUS   /   FLIGHT',24,1832,933,paper,650);
  label(mark,28,1832,994,blue,650);
  c.restore();
  if(id==='gate'||id==='last'){
   const a=id==='gate'?clamp(1-u*7,0,1):clamp((u-.83)*6.2,0,1);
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
  return {data:image(),preview,stat:[id,frame,!!walking,Journey.driving,Companion.state,SocialView.active,Hoops.made,Aquatics.dist,Mealtime.steps]}
 };
 return [D.k,id,quality,renderer.domElement.width]
}
