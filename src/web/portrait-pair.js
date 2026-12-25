'use strict';
// A separate two-person portrait session. This never moves an NPC off their
// original path, changes a mission or reads the user's camera or photo library.
const PairPhoto={
 poses:['并肩留念','挥手问好','一起比耶'],session:new Map(),
 get live(){return !!this.group},
 available(p){
  return walking&&p?.rig&&!p.bike&&!p.vendor&&!p.seated&&!p.aboard&&!p.lift&&!p.inCar&&!p.transition&&
   !Journey.driving&&!Riding.active&&!Hoops.active&&!Aquatics.active&&!Mealtime.busy&&!Venues.seat&&!Companion.moving
 },
 meet(){
  const p=StreetLife.extras.find(a=>a.id===(D.k==='seu'?'lin':'host'));
  if(!p)return;
  for(const rot of [0,.56,-.56,1.05,-1.05,1.71,-1.71,PI]){
   const h=p.h+rot,x=p.x+2.17*Math.sin(h),z=p.z-2.17*Math.cos(h);
   if(!validLanding(x,z)||RoadFleet.blocked(x,z)||!validLanding((p.x+x)/2,(p.z+z)/2))continue;
   const y=pedestrianY(x,z,true);
   if(Math.abs(y-p.y)>.47)continue;
   goto(view(x,y+1.78,z,p.x,p.z,p.y+1.48),0);
   walkMode(true);pitch=-.12;trackSun(true);visibility(true);prev.copy(camera.position);
   notice('和'+p.name+'见面了　·　按 X 交谈，可邀请合影');
   return
  }
 },
 floor(x,z,y){
  const level=pedestrianY(x,z,true,y+1.78);
  if(level===null||Math.abs(level-y)>.26||solidHeight(x,z,level+1.78)>level+.43||
   Venues.contact(x,z,level+1.78)||RoadFleet.blocked(x,z)||ceilingAt(x,z,level+1.7)<level+1.89)return null;
  if(Journey.car&&Math.hypot(x-Journey.car.x,z-Journey.car.z)<3){
   const r=StreetLife.carBounds(Journey.car,x,z,Journey.car.h);
   if(Math.abs(r.lat)<Journey.car.spec.w+.32&&Math.abs(r.fwd)<Journey.car.spec.end+.31)return null
  }
  return level
 },
 arrange(o,bearing,dist){
  const c=Math.cos(bearing),s=Math.sin(bearing),width=.361;
  const pair=[];
  for(const side of [-1,1]){
   const x=o.x+side*width*c,z=o.z-side*width*s;
   const y=this.floor(x,z,o.y);
   if(y===null)return;
   pair.push({x,y:y+.023,z,h:PI-bearing+side*.116})
  }
  if(Math.abs(pair[0].y-pair[1].y)>.14)return;
  for(let r=.21;r<=dist+.066;r+=.165){
   const x=o.x+r*s,z=o.z+r*c;
   if(solidHeight(x,z,o.y+1.62)>o.y+1.28||Venues.contact(x,z,o.y+1.64)||RoadFleet.blocked(x,z)||
    pedestrianY(x,z,true,o.y+1.62)===null)return
  }
  return pair
 },
 find(person){
  const pos=camera.position;
  const yaw0=Math.atan2(pos.x-person.x,pos.z-person.z);
  const start=person.id==='lin'?.206:0;
  for(const d of [.36,.05,.76,1.17,-.36])for(const w of [start,0,.17,-.17,.41,-.41,.72,-.72,1.1,-1.1,1.54,-1.54,PI]){
   const bearing=yaw0+w,dist=1.351;
   const at={x:person.x+d*Math.sin(bearing),z:person.z+d*Math.cos(bearing),y:person.y};
   const pair=this.arrange(at,bearing,dist);
   if(pair)return {at,bearing,dist,pair}
  }
 },
 start(p){
  if(!this.available(p)||CampusLens.active)return;
  const room=this.find(p);
  if(!room){notice('这里有点窄，去旁边的空地再试试');return}
  this.room=room;
  this.hidden=[];
  this.friend=p;
  this.group=new T.Group();this.group.name='Portrait session';scene.add(this.group);
  this.actors=[];
  const me={id:'myself',face:Avatar.face,name:PlayerStyle.names[PlayerStyle.face],self:true,model:'walker',accent:PlayerStyle.color,step:.34};
  const friend={id:p.id,face:p.rig.fit||p.face,model:p.model,accent:p.accent,step:p.step||.985,name:p.name,job:p.job};
  for(const [i,actor] of [me,friend].entries()){
   Object.assign(actor,room.pair[i],{indoor:!!p.indoor,s:1,cap:0,pose:'idle',pace:0,wait:true});
   const a=ActorArt.get(actor.model,actor);
   a.style(actor);this.group.add(a.root);this.actors.push([actor,a])
  }
  this.cast=friend;
  for(const q of [...StreetLife.people,Avatar.p]){
   const rig=q===Avatar.p?Avatar.rig:q?.rig;if(!rig)continue;
   if(q===p||q===Avatar.p||Math.hypot(q.x-room.at.x,q.z-room.at.z)<3.54){
    this.hidden.push([rig,rig.root.visible]);rig.root.visible=false
   }
  }
  const spot={pair:true,code:'together',name:'校园合影',j:0,campus:D.k,key:D.k+'-friends',title:me.name+' · '+p.name,
   tip:'拖动换背景，C 切换动作。在常用浏览器中，每校会保留最近一张合影。'};
  CampusLens.enter(spot)
 },
 home(lens,n){
  const r=this.room;
  if(n===0||lens.preset===undefined||!this.pair){
   lens.bearing=this.bearing=r.bearing;lens.dist=this.dist=r.dist;lens.slope=.203;
   this.pair=r.pair
  }
  lens.preset=n;lens.move=null;lens.snapFrame=true;
  this.t=0;
  for(const [i,[actor,a]] of this.actors.entries()){
   a.resetOffsets();a.waving=0;a.set('idle');
   a.mix.update(.391)
  }
 },
 clear(){
  for(const [,rig] of this.actors||[])ActorArt.release(rig);
  this.group?.removeFromParent();
  for(const [rig,visible] of this.hidden||[])rig.root.visible=visible;
  this.actors=this.group=this.hidden=this.friend=this.pair=this.room=this.cast=null;
  StreetLife.hold&&(StreetLife.hold.inTalk=StreetLife.hold.wait=false);
  StreetLife.hold=null;SocialView.clear()
 },
 read(key){
  if(!this.session.has(key)){
   try{
    const rec=JSON.parse(localStorage.getItem('campus.friends.1.'+key));
    if(rec&&typeof rec.title==='string'&&rec.title.length<45&&rec.url?.startsWith('data:image/jpeg;base64,')){
     this.session.set(key,rec)
    }
   }catch{}
  }
  return this.session.get(key)
 },
 save(o,data){
  const rec={title:o.title,when:data.when,url:data.url};
  this.session.set(D.k,rec);
  try{localStorage.setItem('campus.friends.1.'+D.k,JSON.stringify(rec));return true}catch{return false}
 },
 entry(tab){
  const card=this.read(tab);if(!card)return;
  const group=document.createElement('section');group.className='noteEntry';panel.append(group);
  const prev=document.createElement('button');prev.className='notePaper';
  const img=document.createElement('img');img.src=card.url;img.alt=card.title;prev.append(img);
  const show=()=>{
   closePanel();openPanel('viewCard','校园合影');
   const copy=img.cloneNode();copy.className='savedCard';panel.append(copy);
   button(panel,'保存这张合影',()=>CampusLens.download({key:tab+'-friends'},card.url),'row','浏览器中保存的预览图');
   button(panel,'返回采风册',()=>FieldNotes.album(tab),'row')
  };
  prev.onclick=show;group.append(prev);
  button(group,'合影 · '+card.title,show,'row',schools[tab].sub+' · 最近一张')
 },
 // Aim the arm using the original shoulder/elbow lengths. Keep knuckles
 // articulated even in close-up using phalanx targets in the actor's frame.
 gesture(a,side,time,wave){
  const code=side>0?'L':'R',bones=a.bones;
  if(!bones['pinky_01_'+code])return;
  for(const name of ['upperarm_','forearm_','hand_']){
   const b=bones[name+code];a.before.push([b,b.quaternion.clone()])
  }
  const q=a.root.quaternion,eye=SocialView.eye(a).y-a.root.position.y;
  const at=(x,y,z)=>new V(x*side,y,z).applyQuaternion(q);
  const sweep=wave?.36*Math.sin(time*6.1):.078,reach=wave?.317:.271;
  const wrist=new V((reach+.041*sweep)*side,eye-.131,.165+.015*Math.sin(time*2.15));
  Posture.arm(a,a.root,side,wrist,new V(side*.764,-1,.33),new V(side*sweep,1,.023));
  const arm='hand_'+code;
  const hand=bones[arm],axis=at(sweep,1,.023).normalize();
  const strip=Posture.pos(a,'pinky_01_'+code).sub(Posture.pos(a,'index_01_'+code));
  const plane=u=>u.addScaledVector(axis,-u.dot(axis)).normalize();
  const from=plane(strip),to=plane(at(1,0,-.17));
  const angle=Math.atan2(from.clone().cross(to).dot(axis),from.dot(to));
  hand.rotateOnAxis(axis.clone().applyQuaternion(hand.getWorldQuaternion(new T.Quaternion()).invert()),angle);
  hand.updateMatrixWorld(true);
  const fingers=wave?[['index',-.26,1,.041],['middle',-.078,1,.044],['ring',.114,.99,.06],['pinky',.318,.97,.092]]:
   [['index',-.239,1,.066],['middle',.275,.99,.061],['ring',.056,.17,1],['pinky',.08,.091,1]];
  for(const [finger,offset,y,z] of fingers){
   const dx=offset+sweep;
   const b=finger+'_0';
   a.aim(b+'1_'+code,b+'2_'+code,at(dx,y,z));
   a.aim(b+'2_'+code,b+'3_'+code,at(dx, y<.5?-.85:y,z*.85))
  }
  if(bones['thumb_01_'+code]&&bones['thumb_03_'+code]){
   a.aim('thumb_01_'+code,'thumb_02_'+code,wave?at(-.72,.32,.35):at(.17,.85,.75),.84);
   a.aim('thumb_02_'+code,'thumb_03_'+code,wave?at(-.72,.69,.115):at(.91,.26,.036),.93)
  }
 },
 update(lens,now,dt){
  if(!this.live)return;
  const o=this.room.at;
  const pair=this.arrange(o,lens.bearing,lens.dist);
  if(pair){
   this.pair=pair;this.bearing=lens.bearing;this.dist=lens.dist
  }else{
   lens.bearing=this.bearing;lens.dist=this.dist
  }
  const b=lens.bearing,h=lens.slope=clamp(lens.slope,.04,.57),d=lens.dist;
  const s=Math.sin(b),c=Math.cos(b);
  const y=(this.pair[0].y+this.pair[1].y)/2;
  const focus=y+1.459-.235*clamp(d-1.12,0,2.54);
  lens.layout();
  camera.position.set(o.x+d*Math.cos(h)*s,focus+d*Math.sin(h),o.z+d*Math.cos(h)*c);
  camera.near=.048;camera.lookAt(o.x,focus,o.z);camera.updateProjectionMatrix();camera.updateMatrixWorld();
  sky.position.copy(camera.position);phase.value=now*.001;
  Portraits.illumination();
  this.t+=dt;
  for(const [i,[p,a]] of this.actors.entries()){
   const side=i?1:-1,mode=lens.preset;
   Object.assign(p,this.pair[i]);
   a.heading=p.h;
   a.frame(dt,p);
   a.offset('head',-.033+.44*h,-side*.134,-side*(mode===0?.039:.106));
   a.root.updateMatrixWorld(true);
   if(mode===2||mode===1)this.gesture(a,side,this.t,mode===1);
   if(a.mood){
    a.mood.value.set(0,.004,mode===0?.72:1,.534);
    const dir=a.bones.head.worldToLocal(camera.position.clone()).sub(new V(...Wardrobe.models.get(a.fit).eye)).normalize();
    a.focus.value.set(clamp(.012*dir.x,-.0042,.0042),clamp(.01*dir.y,-.0027,.0031))
   }
  }
  const time=lights==='day'?'白天':lights==='gold'?'日落':'夜晚';
  const readout=this.poses[lens.preset]+'　·　'+time+'　·　'+Math.round(d*100)+' cm';
  if($('lensAim').textContent!==readout)$('lensAim').textContent=readout;
  visibility(lens.snapFrame);trackSun(lens.snapFrame);
  reflectWater(now,lens.snapFrame);drawScene(camera);lens.snapFrame=false
 }
};
