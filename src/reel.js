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
 switch(id){
  case 'gate':orbit(14,.41,1.05,1.06);break;
  case 'snow':orbit(0,-.358,1.09,1.18);break;
  case 'xdu':orbit(0,.349,1.03,.93);break;
  case 'nus':orbit(13,-.392,1.08,1.01);break;
  case 'ntu':orbit(0,.487,1.07,.98);break;
  case 'approach':
   warm=19;initial=()=>key.add('KeyW');
   viewAt=u=>car(4.33-u*2.24,1.063+.583*u,5.16+1.24*u,.686,.21,46);
   break;
  case 'hello':
   initial=()=>Journey.interact();warm=6;break;
  case 'board':
   initial=()=>{Journey.interact();panel.querySelector('.chatChoice').click()};
   viewAt=u=>{
    const base=Journey.display.root;
    aim(base.localToWorld(new V(-6.53,1.37+.656*u,3.6-4.33*u)),base.localToWorld(new V(-1.113,.827,.03)),41)
   };warm=18;break;
  case 'dash':
   initial=()=>{Journey.toggleAuto();Journey.hint=0};
   warm=83;break;
  case 'chase':
   initial=()=>{Journey.toggleAuto();Journey.hint=0};
   viewAt=u=>car(-2.05+u*3.33,1.374+u*1.716,-7.107-.447*u,1.33,2.18,53);
   warm=100;break;
  case 'rain':
   initial=()=>{Journey.toggleAuto();Journey.hint=0};
   warm=74;break;
  case 'cycle':
   initial=()=>{key.add('KeyW');key.add('ShiftLeft')};warm=48;break;
  case 'ball':{
   warm=4;let start=false,shot=false;
   act=t=>{
    if(!start&&t>.1){Hoops.down();start=true}
    if(start&&!shot){
     const v=(t-.1)/.947;
     Hoops.since=performance.now()-Hoops.duration*Hoops.ideal*1000*clamp(v,0,1);
     if(v>=1){Hoops.up(Hoops.since+Hoops.duration*Hoops.ideal*1000);shot=true}
    }
   };
   break
  }
  case 'swim':
   initial=()=>{Journey.interact();key.add('KeyW');key.add('ShiftLeft')};
   warm=58;break;
  case 'library':initial=()=>key.add('KeyW');warm=22;break;
  case 'lunch':{
   initial=()=>{
    Journey.interact();panel.querySelector('.chatChoice').click();
    const guide=Journey.objective.course;
    guide.guide(camera.position);
    for(const pt of guide.path){
     const d=pt.clone().sub(camera.position);d.y=0;
     collide(camera.position,d)
    }
    yaw=Venues.canteen.site.angle+1.46;
    Avatar.teleport=true;Journey.interact()
   };
   act=t=>{if(t>.13&&Mealtime.seated&&!Mealtime.eating&&Mealtime.steps<2)Journey.interact()};
   warm=16;break
  }
  case 'last':
   warm=25;initial=()=>{Journey.toggleAuto();Journey.hint=0};
   viewAt=u=>car(-.72+u*2.34,1.78+u*u*4.28,-6.62-4.1*u,.96-u*1.47,2.7+u*3.1,48);
   break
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
 const first=camera.position.clone();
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
  prev.copy(camera.position);Journey.onFrame(dt);
  if(id==='swim'&&Aquatics.lens){
   const r=Venues.pool,x=Aquatics.x,z=Aquatics.z,d=Aquatics.dir,view=Aquatics.lens;
   view.position.copy(r.v(x-d*3.1,1.35+u*.415,z+.627-u*1.16));
   view.lookAt(r.v(x+d*.79,.545,z));view.fov=51;
   view.updateProjectionMatrix();view.updateMatrixWorld(true)
  }
  if(id==='hello'&&SocialView.active)SocialView.lens.clearViewOffset();
  return now
 }
 window.take=(frame,mode='clean')=>{
  if(cursor<0){
   initial();for(let i=-warm;i<0;i++)simulate(i)
  }
  let now;
  for(let i=cursor+1;i<=frame;i++)now=simulate(i);
  cursor=frame;
  reflectWater(now,true);drawScene();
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
