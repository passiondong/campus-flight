'use strict';
const PlayerStyle={
 names:['阿宁','小叶','阿杰','小麦','老沈','小林','沐岚','陆骁','宏宏','库库','老詹','菲菲'],
 colors:[0x28515f,0x265996,0xa04732,0x654365,0x147463,0x99334b,0xc4923d,0x607078],
 tints:['湖蓝','宝蓝','陶红','紫藤','松绿','枣红','暖黄','烟灰'],
 face:0,tint:0,outfit:0,echo:null,
 get ids(){return Object.keys(PlayerCards)},
 get color(){return this.colors[this.tint]},
 get active(){return !!(Companion.moving||Riding.active||Mealtime.busy||Aquatics.active||Hoops.active)},
 read(){
  this.face=0;this.tint=0;this.outfit=0;
  try{
   const data=JSON.parse(localStorage.getItem('campus.look.1'));
   if(data&&this.ids.includes(data.face))this.face=this.ids.indexOf(data.face);
   if(data&&Number.isInteger(data.tint)&&this.colors[data.tint])this.tint=data.tint;
   if(data&&Number.isInteger(data.outfit)&&data.outfit>0&&data.outfit<Atelier.names.length)this.outfit=data.outfit
  }catch{}
  const q=new URLSearchParams(location.search).get('player');
  if(this.ids.includes(q)){
   this.face=this.ids.indexOf(q);
   if(Object.hasOwn(GuestIdentity.tint,q)){
    this.tint=GuestIdentity.tint[q];this.outfit=0
   }
  }
  const look=Atelier.ids.indexOf(new URLSearchParams(location.search).get('outfit'));
  if(look>=0)this.outfit=look;
  const tint=new URLSearchParams(location.search).get('tint');
  if(/^[0-7]$/.test(tint))this.tint=Number(tint);
  if(window.Avatar)Avatar.face=this.ids[this.face]
 },
 apply(id,color,outfit=this.outfit){
  if(!this.ids[id]||!this.colors[color])return;
  if(this.active){notice('完成当前动作后再换角色');return}
  this.face=id;this.tint=color;this.outfit=outfit;
  Avatar.face=this.ids[id];
  try{localStorage.setItem('campus.look.1',JSON.stringify({face:Avatar.face,tint:color,outfit}))}catch{}
  this.echo=null;
  if(Avatar.rig){Avatar.clear();Avatar.teleport=true}
  if(QuickTravel.active)QuickTravel.jet.dress(Avatar.face,this.color);
  if(walking){Avatar.pref=Avatar.mode=true;Avatar.display();Avatar.teleport=true}
  if(Aquatics.player){Aquatics.player.dispose();Aquatics.player=null}
  if(Journey.driving&&DriverCab.seat){
   DriverCab.seat.dispose();
   DriverCab.seat=new SeatedDriver(Journey.display,Journey.car);
   DriverCab.seat.update(0,Journey.cam===1)
  }
  closePanel();Journey.clearInput();
  notice('已切换为'+this.names[id]+'　·　'+this.tints[color]+Atelier.names[this.outfit]+'　·　步行按 U 招手')
 },
 menu(){
  const tip=notice;
  if(this.active){tip('完成当前动作后再换角色');return}
  if(!Wardrobe.ready){tip('人物还在加载，请稍后再试');return}
  closePanel();Journey.clearInput()
  Lookbook.show()
 },
 inSight(q,p){
  for(let j=1;j<=8;j++){
   const t=j/9,Y=lerp(q.y,p.y+1.57,t);
   if(solidHeight(lerp(q.x,p.x,t),lerp(q.z,p.z,t),Y)>Y-.12)return false
  }
  return true
 },
 wave(){
  if(!walking||this.active||Venues.seat||which||mapOpen||!StreetLife.active)return;
  if(!Avatar.mode){Avatar.pref=Avatar.mode=true;Avatar.display();Avatar.range=0;Avatar.teleport=true}
  if(!Avatar.rig)Avatar.frame(.001);
  const a=Avatar.rig,q=camera.position;
  if(!a||a.waving>2.68)return;
  let target=null,best=14;
  for(const p of StreetLife.people){
   if(!p.rig||p.cross?.active||p.bike||p.seated||p.vendor||p.aboard||p.inTalk||p.indoor&&!Venues.current||Math.abs(q.y-1.78-p.y)>1.45)continue;
   const x=p.x-q.x,z=p.z-q.z,d=Math.hypot(x,z);
   if(d>11.58||d<.35)continue;
   const cosine=(x*Math.sin(yaw)-z*Math.cos(yaw))/d;
   const rank=d+(1-cosine)*5;
   if(cosine<.25||rank>=best)continue;
   if(this.inSight(q,p)){target=p;best=rank}
  }
  this.echo=target?{target,time:.39}:null;
  Avatar.p.h=target?Math.atan2(target.x-q.x,q.z-target.z):yaw;
  a.wave();a.waving=2.78;
  if(!target)notice('向前方挥手')
 },
 respond(dt){
  const r=this.echo;if(!r)return;
  if(!walking||which||mapOpen){this.echo=null;return}
  const p=r.target;
  r.time-=dt;
  if(r.time>0)return;
  this.echo=null;
  if(!p.rig||p.cross?.active||p.aboard||p.inTalk||p.seated||Math.hypot(camera.position.x-p.x,camera.position.z-p.z)>14)return;
  p.greeting=2.88;p.greeted=true;p.rig.wave();
  p.waveAt=Math.max(0,StreetLife.clock+2.88);
  notice(p.name+'也向你挥了挥手')
 }
};
PlayerStyle.read();
