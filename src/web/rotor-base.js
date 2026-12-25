'use strict';
class RotorBase{
 constructor(zone){
  this.zone=zone;
  const home=zone.home;
  this.form=new VehicleForm.Form('Survey • temporary landing stage',quality===0);
  const f=this.form,B=f.body;
  this.root=f.root;this.root.position.set(home.x,home.y,home.z);
  const steel=f.material('Paved ramp',0x474f50,.726,.191);
  const curb=f.material('Apron edge',0xceb987,.519,.225);
  this.beacons=f.material('Pad rim',0xb5faec,.243,.17,{emissive:0x86ffe4,emissiveIntensity:.34});
  const n=quality===0?44:72;
  const top=f.decal('Temporary landing mark',quality?1024:512,quality?1024:512,(c,w,h)=>{
   c.scale(w/1024,h/1024);
   const grad=c.createRadialGradient(512,512,66,512,512,516);
   grad.addColorStop(0,'#4b5d60');grad.addColorStop(.734,'#3b5356');grad.addColorStop(1,'#344247');
   c.fillStyle=grad;c.fillRect(0,0,1024,1024);c.save();
   for(let i=0;i<13;i++){
    c.fillStyle='#151d222f';c.fillRect(84*i,0,2,1024);c.fillRect(0,84*i,1024,2);
    c.fillStyle='#d9ded533';c.fillRect(84*i+2,0,1,1024);c.fillRect(0,84*i+2,1024,1)
   }
   c.translate(512,512);
   const ring=(r,color,b)=>{c.beginPath();c.arc(0,0,r,0,tau);c.strokeStyle=color;c.lineWidth=b;c.stroke()};
   ring(485,'#e7b953',7);ring(369,'#eec463',17);ring(354,'#1e3836',2);ring(333,'#eed796',3);
   for(let i=0;i<24;i++){
    c.save();c.rotate(tau*i/24);c.fillStyle=i%6===0?'#edbb56':'#b8c7bf';
    c.fillRect(-6,445,12,i%6===0?31:14);
    if(i%6===3){c.font='bold 28px Consolas';c.textAlign='center';c.fillText(school.en+'    /    01',0,-411)}
    c.restore()
   }
   c.fillStyle='#eff0dc';c.fillRect(-142,-155,64,310);c.fillRect(78,-155,64,310);c.fillRect(-115,-32,230,64);
   c.font='bold 27px Consolas';c.textAlign='center';c.fillText('CAMPUS    •    SURVEY',0,238);c.restore();
   let random=63;
   const snap=c.getImageData(0,0,w,h);
   for(let i=0;i<snap.data.length;i+=4){
    random=Math.imul(16807,random);
    const delta=(random>>>28)-7;
    for(let j=0;j<3;j++)snap.data[i+j]+=delta
   }
   c.putImageData(snap,0,0)
  },{roughness:.826,metalness:.063});
  B.add(top,new T.CircleGeometry(10.286,n),[0,.002,0],[-PI/2,0,0]);
  const ramp=(u,v)=>{
   const t=u*tau,r=10.249+v*3.235,x=Math.cos(t)*r,z=Math.sin(t)*r;
   const h=height(home.x+x,home.z+z);
   return [x,this.zone.deck(home.x+x,home.z+z,h)-home.y-(v>.99?.061:.007),z,.684+.316*v]
  };
  B.patch(steel,n,5,ramp,false,true);
  B.ring(curb,[0,.002,0],10.267,.051,[PI/2,0,0],n,6);
  for(let j=0;j<24;j++){
   const a=j*tau/24,x=10.042*Math.cos(a),z=10.042*Math.sin(a);
   B.tube(steel,[x,.004,z],[x,.056,z],.148,.127,9);
   B.tube(this.beacons,[x,.053,z],[x,.114,z],.087,.084,10)
  }
  f.finish();f.compact();
  this.root.traverse(o=>{if(o.isMesh)o.castShadow=false});
  scene.add(this.root);this.update()
 }
 update(){
  this.beacons.emissiveIntensity=lights==='night'?3.19:lights==='gold'?1.69:.219
 }
 dispose(){this.form.release()}
}
