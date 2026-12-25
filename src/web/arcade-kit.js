'use strict';
// Stage props with a small fictional arcade silhouette and colour-coded ends.
const ArcadeMath={
 sat:x=>Math.min(1,Math.max(0,x)),smooth(x){x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},
 random:(s=751829)=>()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296
};
class ArcadeKit{
 dispose(){this.weapon.release();this.thrown.release()}
 constructor(root){
  const f=new VehicleForm.Form('Tide · DX',false),b=f.body,{dye}=VehicleForm;
  const shell=f.material('Tide · composite',0xffffff,.548,.144);
  const g=dye(shell,0x27303c),k=dye(shell,0x161a20),t=dye(shell,0x117d81),w=dye(shell,0xb8c1bd),a=dye(shell,0xefa345);
  b.box(g,[0,.086,.101],[.071,.117,.441],.011);
  b.box(k,[0,.142,.094],[.078,.026,.408],.006);
  b.box(t,[0,.089,.116],[.077,.071,.171],.006);
  b.box(k,[0,-.015,-.031],[.051,.163,.068],.011,[-.19,0,0]);
  b.box(g,[0,-.046,.101],[.049,.193,.079],.005,[.119,0,0]);
  b.box(a,[0,-.132,.091],[.052,.028,.079],.005,[.119,0,0]);
  b.box(t,[0,.112,-.149],[.053,.059,.172],.008);
  b.box(k,[0,.061,-.242],[.067,.167,.051],.013,[.063,0,0]);
  b.box(g,[0,.179,.025],[.067,.064,.105],.009);
  b.box(k,[0,.184,.018],[.06,.049,.129],.008);
  b.box(t,[0,.076,.287],[.086,.099,.137],.011);
  b.box(w,[0,.085,.328],[.088,.051,.017]);
  b.tube(k,[0,.097,.325],[0,.097,.426],.03,.03,10);
  b.tube(a,[0,.097,.398],[0,.097,.415],.0315,.0315,10);
  for(let i=0;i<5;i++)b.box(k,[0,.108,.201+i*.021],[.088,.018,.009]);
  f.finish();this.weapon=f;this.gun=f.root;root.add(this.gun);this.gun.visible=false;
  const throwable=new VehicleForm.Form('Arcade · toss',true),p=throwable.body;
  p.oval(g,[0,0,0],[.063,.077,.063],null,10,7);
  p.tube(t,[0,-.037,0],[0,.036,0],.061,.061,10);
  p.tube(a,[0,.022,0],[0,.04,0],.063,.06,10);p.box(k,[0,.076,0],[.052,.043,.059],.007);
  throwable.finish();this.thrown=throwable;this.lob=throwable.root;root.add(this.lob);this.lob.visible=false;
  this.mat=new T.Matrix4();this.e=new T.Euler(0,0,0,'YXZ');
  this.r=new V();this.zero=new V();this.muzzle=new V();this.hand=new V()
 }
 mount(r,player){
  const {sat,smooth}=ArcadeMath;
  const t=player.toss||0,attack=player.kick||0,moving=sat(player.pace/5.7);
  this.gun.visible=!!player.armed&&!player.embark;
  this.lob.visible=t>0&&t<.351;
  if(!this.gun.visible&&!t)return;
  const stow=smooth(t/.13)*smooth((.685-t)/.187);
  const reload=player.reload>0?Math.sin(sat(player.reload/1.26)*PI):0;
  const lower=reload*.82+stow+.74*moving*Number(!player.aim&&!player.firing);
  const aim=clamp(-player.pitch,-.882,.763)-.117*attack;
  const rot=aim+lower*.764;
  const grip=this.r.set(-.218,r.pelvis.y+.296+.046*+!!player.aim-.174*lower,.369+attack*-.077+.024*moving);
  grip.y-=Math.sin(aim)*.364;
  const a=this.mat.makeRotationFromEuler(this.e.set(rot,.054,-.131+reload*.63,'YXZ')).setPosition(grip);
  const combine=new T.Matrix4().multiplyMatrices(r.root,a);
  combine.decompose(this.gun.position,this.gun.quaternion,this.gun.scale);
  this.muzzle.set(0,.097,.426).applyMatrix4(combine);
  let [right,left]=r.side;
  if(this.gun.visible){
   right.arm.copy(grip).add(this.zero.set(-.027,.018,-.04));
   right.hint.set(-.517,-.933,-.726);right.grab.set(.081,-.062,.084);
   left.arm.set(.021,.035,.228).applyMatrix4(a);
   if(reload>0)left.arm.lerp(this.zero.set(-.166,.992,.309),reload);
   left.hint.set(.543,-.891,.019);left.grab.set(-.101,.049,.091)
  }
  if(t>0){
   const power=smooth(t/.21),fling=smooth((t-.186)/.236),finish=smooth((t-.401)/.257);
   const arc=lerp(-1.083,1.927,fling),rise=power;
   const u=new V(-.361,1.434+.519*Math.cos(arc),.134+.458*Math.sin(arc));
   right.arm.lerp(u,rise*(1-finish));
   right.hint.set(-.887,-.431,-.321);
   right.grab.set(.059,.083*Math.cos(arc),.15*Math.sin(arc));
   left.arm.lerp(this.zero.set(.314,1.253,.508),rise*(1-finish));
   if(this.gun.visible)this.gun.visible=stow<.139
  }
 }
 held(r){
  const hand=r.side[0];
  this.hand.copy(hand.wrist).lerp(hand.tip,.491).applyMatrix4(r.root);
  this.lob.position.copy(this.hand)
 }
}
