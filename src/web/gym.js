'use strict';
// Xidian South Campus sports complex, main hall architectural height 23.6 m.
// The curvature, cladding pattern, skylights and stair dimensions are visual estimates.
const arenaEntries=[[44,-86],[-83,58]];
function courtsClear(x,z){
 if(D.k!=='xdu'||x<260||x>540||z<200||z>505)return false;
 const u=x-409.1,v=z-363.1,X=u*Math.cos(.48)+v*Math.sin(.48),Z=v*Math.cos(.48)-u*Math.sin(.48);
 return arenaEntries.some(([a,c])=>Math.hypot(X-a,Z-c)<17||
  Math.abs(X*c-Z*a)<1750&&X*a+Z*c>2900&&X*a+Z*c<9100)
}
function arenaGround(c){
 if(D.k!=='xdu')return;
 c.save();c.translate(409.1,363.1);c.rotate(.48);
 poly(c,[[[-55,-12],[56,-35],[56,90],[-59,90],[-59,62]]],'#d8d3c5');
 for(let [x,z] of arenaEntries){
  c.save();c.rotate(Math.atan2(-x,z));let d=Math.hypot(x,z);
  poly(c,[[[-26,34],[26,34],[18,d-6],[-18,d-6]]],'#dfdaca');
  c.translate(0,d);
  for(let r of [16.2,13,8,4.2]){
   c.beginPath();c.arc(0,0,r,0,tau);if(r>16){c.fillStyle='#e0dbd2';c.fill()}
   c.strokeStyle='#a29e92';c.lineWidth=.6;c.stroke()
  }
  for(let i=0;i<16;i++){c.rotate(PI/8);road(c,[[0,4.1],[0,16]],.38,'#b7b2a8')}
  c.restore()
 }
 c.restore()
}
function basketWeave(){
 const c=canvas(512);c.fillStyle='#97663c';c.fillRect(0,0,512,512);
 for(let j=-2;j<=10;j++){
  const y=j*64;
  for(let i=-2;i<=4;i++){
   let x=i*128+(j%2)*64;
   c.save();c.translate(x,y);c.transform(1,0,-.49,1,0,0);
   const g=c.createLinearGradient(0,0,0,64);
   g.addColorStop(0,'#ffdf99');g.addColorStop(.08,'#e1b86d');
   g.addColorStop(.82,(i+j)%2?'#c3924c':'#ce9b54');g.addColorStop(1,'#9e6d3a');
   c.fillStyle=g;c.fillRect(0,0,126,62);
   c.fillStyle='#693e2188';
   for(let u=6;u<124;u+=6)for(let v=8;v<58;v+=6)c.fillRect(u,v,2,2);
   c.restore()
  }
 }
 return texture(c,true)
}
function bowl(s){
 const r=t=>43.6+11.4*(1-(1-t)**1.63),panels=new Batch(),n=128;
 s.mass(s.ring(0,0,44,96),-2,11.35,3,0xaec6cf,0xbfc4bf,2);
 s.band(0,0,44,53.3,4.25,5.35,pearl,96);
 s.band(0,0,53.3,53.3,5.35,5.9,stone,96);
 s.band(0,0,53.3,44,5.9,5.9,pearl,96);
 for(let i=0;i<72;i++){
  const a=i*tau/72;
  s.post(44.15*Math.sin(a),2.16,44.15*Math.cos(a),.19,4.7,0x998267);
  if(i%4===0)s.post(49*Math.sin(a),2.34,49*Math.cos(a),.37,5.4,stone)
 }
 for(let i=0;i<5;i++)recordPrism(s,s.ring(0,0,r((i+1)/5),64),9.1+2.46*i,11.56+2.46*i);
 recordPrism(s,s.ring(0,0,55.2,64),21.4,22.5);
 recordPrism(s,s.ring(0,0,32.5,48),22,23.7);
 const v=(i,j)=>s.v(r(j/16)*Math.sin(tau*i/n),9.1+12.3*j/16,r(j/16)*Math.cos(tau*i/n));
 for(let i=0;i<n;i++)for(let j=0;j<16;j++){
  const u=i/4,v0=j/4,x=u+.25,w=v0+.25;
  panels.tri(v(i,j),v(i+1,j),v(i+1,j+1),0xffffff,[u,v0,x,v0,x,w],s.i);
  panels.tri(v(i,j),v(i+1,j+1),v(i,j+1),0xffffff,[u,v0,x,w,u,w],s.i)
 }
 let screen=new T.MeshLambertMaterial({map:basketWeave(),side:T.DoubleSide});
 screen.name='Perforated bronze';panels.build(screen,true);
 s.band(0,0,55,55.34,21.4,21.55,0x726c65,128);
 s.band(0,0,55.34,55.34,21.55,21.86,pearl,128);
 const white=0xf7f5f0;
 for(let [r1,r2,y1,y2] of [[55.34,44,21.86,22.16],[44,26,22.16,22.9],[26,13.5,22.9,23.35],[13.5,4,23.35,23.6]]){
  s.band(0,0,r1,r2,y1,y2,white,128);
  s.band(0,0,r1,r1-.32,y1+.04,y1+.065,0xa8aba9,128)
 }
 s.cap(s.ring(0,0,4,48),23.6,0xc6cdcf);
 for(let [rad,y] of [[24,23.16],[12,23.49]]){
  let point=(i,r,h)=>s.v(r*Math.cos(i*tau/144),h,r*Math.sin(i*tau/144));
  for(let i=0;i<144;i++){
   if(i%12===0)continue;
   let inner=rad-(rad===24?3.8:3.2),a=point(i,rad,y),b=point(i+1,rad,y),c=point(i+1,inner,y+.07),d=point(i,inner,y+.07);
   s.tops.quad(a,b,c,d,i%2?0x466073:0x516e7d,1,1,s.i);
   s.tops.quad(a,b,point(i+1,rad,y-.21),point(i,rad,y-.21),iron,1,1,s.i)
  }
 }
 for(let [x,z] of arenaEntries){
  const turn=Math.atan2(-x,z),g=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle+turn);
  g.box(0,2,52,32,7.8,16,0xcac5b8);
  g.box(0,5.96,53,33,.2,15,pearl);
  const low=g.stairs(0,60.7,28,6,32,.48,16.9);
  // Treads, high-contrast nosings and centre rails.
  for(let j=0;j<32;j++){
   let h=lerp(6,low,j/32),l=60.7+j*.48;
   for(let a of [-5,5]){
    if(j%4===0)g.post(a,h+.48,l,.04,.96,iron);
    g.box(a,h+.96,l,.082,.08,.52,iron)
   }
  }
  for(let i=-3;i<=3;i++){
   let x=i*3.45,z=Math.sqrt(44.1**2-x*x);
   g.box(x,7.35,z,3.35,2.62,.34,0x284357,-Math.asin(x/43.7));
   g.post(x,7.35,z+.28,.055,2.62,0xc4cccb)
  }
  for(let i of [-1,1]){
   g.box(15*i,6.46,53.2,1.16,1.2,15,stone);
   for(let j=0;j<32;j++){
    let h=lerp(6.9,low+.9,j/32);g.box(i*15,(h+low-1.2)/2,60.7+j*.48,2,h-low+1.2,.49,0xded7c6)
   }
  }
  const c=canvas(1024,160);
  c.font='bold 114px "Microsoft YaHei",sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillStyle='#ffffff';c.shadowColor='#46392e';c.shadowBlur=9;c.shadowOffsetY=7;
  for(let [i,ch] of [...'远望谷体育馆'].entries())c.fillText(ch,112+i*160,80);
  let geo=new T.PlaneGeometry(1,1,36,10),p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
   const h=17.6+p.getY(i)*4.8,a=.543*p.getX(i),d=r((h-9.1)/12.3)+.18;
   p.setXYZ(i,...g.v(Math.sin(a)*d,h,Math.cos(a)*d))
  }
  geo.computeVertexNormals();
  mesh(geo,new T.MeshBasicMaterial({map:texture(c),transparent:true,depthWrite:false}),false,false)
 }
}
function trainingHall(s){
 s.block(0,0,89.4,37.4,-2,14.55,2,0xebbe95,0xe3e4df,2);
 for(let i=-4;i<=4;i++){
  s.box(i*9.6,12.84,0,3.3,.49,27,0x82a4b0);
  for(let j=-3;j<=3;j++)s.box(i*9.6,13.13,j*4,3.5,.1,.12,pearl)
 }
 for(let side of [-1,1]){
  s.box(0,12.54,18.8*side,91,.77,1.1,pearl);
  for(let i=-8;i<=8;i++)s.box(i*5.35,6.2,18.9*side,.54,12.4,.96,0xcca679)
 }
 s.box(0,5.8,-22,35,.62,7,pearl);
 for(let i=-2;i<=2;i++)s.post(i*8,2.4,-24.6,.35,6.5,stone)
}
