'use strict';
SLRoadster.prototype.decks=function(){
 const {PI,sin,cos,abs}=Math;
 const {mix,interp,dye,list,smooth}=VehicleForm;
 const L=this.low,B=this.frame,A=SLRoadster;
 // Scribed panel gaps and embossed power domes follow the changing crown.
 for(const s of [-1,1]){
  const line=(m,fn,r=.003,n=18)=>B.wire(m,list(n,fn),r,5,n+2);
  line(this.seam,t=>A.top(2.195-1.633*t,.516+.239*Math.sin(t*1.66),s,.0016));
  line(this.seam,t=>A.top(2.224-.029*t**3,.516*t,s,.0018),.003,10);
  line(this.seam,t=>A.top(-1.256-.874*t,.908-.344*t+.032*Math.sin(t*PI),s,.0018));
  line(this.seam,t=>A.top(-2.146+.016*t**2,t*.569,s,.0015),.0028,9);
  for(let r of [.266]){
   line(r<.3?this.paint:this.steel,t=>A.top(.67+1.341*t,r+.04*(1-t),s,.0003),r<.3?.004:.00155,15)
  }
  // Forward swept metallic vent with a small wing on each flank.
  const side=(z,y,a=.003)=>A.side(z,y,s,a);
  const points=t=>[.612+.298*t,.695-.007*t];
  const vent=(u,v,h)=>{
   const [z,y]=points(u);
   return side(z,y+(.5-v)*.078*(.68+.41*Math.sin(Math.PI*u)),h)
  };
  B.patch(this.felt,16,4,(u,v)=>vent(u,v,.007));
  B.patch(this.chrome,16,2,(u,v)=>vent(u,v*.12+.08,.011));
  B.patch(this.steel,13,2,(u,v)=>vent(u,.478+.136*v,.0106));
  const slot=[...list(12,t=>vent(t,0,.008)),...list(12,t=>vent(1-t,1,.008))];
  B.wire(this.piano,slot,.0055,5,25,true);
  if(!L){
   const badge=this.form.decal('SL · power '+s,256,48,c=>{
    c.textBaseline='middle';c.textAlign='center';c.fillStyle='#eae6dc';
    c.font='italic bold 39px Arial';c.fillText('V8  BITURBO',128,26,248)
   },{metalness:.5,roughness:.28});
   B.plane(badge,side(.735,.63,.008),.197,.038,[0,s*PI/2,0])
  }
  const door=this.doors[s===1?0:1].part;
  const hlist=list(15,t=>side(-.756+.224*t,.763+.009*t,.002));
  door.wire(this.seam,hlist,.0146,8,15);
  door.wire(this.chrome,hlist.map(([x,y,z])=>[x+s*.008,y+.002,z]),.0114,7,15);
  // Wing mirrors. The inner face is used as a live display in cockpit view.
  const arm=door.child('SL · mirror mount',[.869*s,.851,.373],[0,-s*.065,0]);
  arm.tube(this.piano,[0,-.019,0],[.121*s,.085,-.101],.033,.029,10);
  arm.oval(this.piano,[s*.029,.004,-.021],[.034,.046,.12],null,12,8);
  const cap=arm.child('SL · mirror housing',[.152*s,.109,-.097],[.019,-s*.18,-s*.062]);
  cap.oval(this.piano,[0,0,.012],[.132,.067,.081],null,18,11);
  cap.oval(this.paint,[0,.018,.012],[.129,.054,.081],null,20,11);
  cap.oval(this.felt,[0,-.006,-.024],[.126,.062,.052],null,18,9);
  cap.oval(this.nickel,[0,-.005,-.055],[.11,.051,.022],null,14,9);
  cap.wire(this.turn[s>0?0:1],list(13,u=>[s*(-.084+.207*u),.001,.09-.049*u**5-.019*(1-u)**3]),.004,5,15);
  this.slots.push(cap.node);
  const plate=list(16,t=>A.top(-1.21-.179*t,.838-.169*t,s,.001));
  B.wire(this.seam,plate,.003,4,13)
 }
 this.emblem(B,[0,A.top(2.269,0,1)[1]+.008,2.263],.037,[-1.15,0,0]);
 // A deployable deck lip sits flush until the car picks up speed.
 const sp=B.child('SL · variable rear spoiler',[0,.912,-2.041]);
 this.aero=sp.node;
 const band=(u,v,dy)=>{
  const r=Math.abs(2*u-1);
  const top=A.top(-2.147+.183*v+.017*r*r,.617*r,(u>.5?1:-1),dy);
  return [top[0],top[1]-.912,top[2]+2.041]
 };
 sp.patch(this.paint,28,6,(u,v)=>band(u,v,.007),true);
 sp.patch(this.carbon,28,4,(u,v)=>band(u,v,-.014));
 sp.patch(this.paint,28,1,(u,v)=>band(u,0,interp(-.015,.007,v)));
 for(let v of [0,1])sp.wire(this.seam,list(25,t=>band(t,v,.008)),.00275,5,26);
 for(let s of [1,-1]){
  const t=(s+1)*.5;
  sp.patch(this.paint,6,1,(u,v)=>band(t,u,interp(-.014,.007,v)));
  sp.box(this.piano,[.34*s,-.046,.012],[.035,.109,.04],.006,[.23,0,0])
 }
 sp.wire(this.stop,list(16,t=>band(.327+.346*t,0,.011)),.0071,6,19);
 // Soft-top tonneau behind the rear seats, cut away from the window seal.
 B.patch(this.cloth,L?20:36,9,(u,v)=>{
  const q=u*2-1,r=abs(q);
  const z=interp(-1.595+.219*q*q,-1.023-.139*r*r,v);
  return [q*(.765-.048*v),.968+.041*sin(PI*v)-.017*r*r+.005*cos(q*PI),z]
 });
 B.wire(this.piano,list(23,u=>{let q=2*u-1;return [.763*q,.963-.015*q*q,-1.595+.219*q*q]}),.008,6,26);
 B.box(this.felt,[0,.741,-1.227],[1.521,.371,.293],.061);
};
SLRoadster.prototype.setOpen=function(a,which=0){
 for(const d of this.doors)d.node.rotation.y=!which||which===d.side?-d.side*a*1.06:0
};
SLRoadster.prototype.light=function(opts={}){
 const {parked,beams,brake,reversing,indicator}=opts;
 this.beam.emissiveIntensity=beams?2.49:.143;
 this.drl.emissiveIntensity=parked?.04:beams?1.45:.83;
 this.stop.emissiveIntensity=brake?3.14:beams?.79:.053;
 this.redLed.emissiveIntensity=parked?.129:brake?2.7:beams?1.81:.93;
 this.reverse.emissiveIntensity=reversing?2.41:.032;
 for(let i=0;i<2;i++)this.turn[i].emissiveIntensity=indicator===2||indicator===i*2-1?2.9:.02
};
SLRoadster.prototype.airflow=function(v,dt){
 const dest=Math.min(1,Math.max(0,(Math.abs(v)-10)/9));
 this.spoiler+=(dest-this.spoiler)*(1-Math.exp(-dt*3.7));
 this.aero.position.y=.912+.069*this.spoiler;
 this.aero.rotation.x=-.1745*this.spoiler
};
