'use strict';
function arterial(x,z){return [136.2+Math.cos(xduAxis)*x-Math.sin(xduAxis)*z,-169.8+Math.sin(xduAxis)*x+Math.cos(xduAxis)*z]}
function processionGround(c){
 c.save();c.translate(136.2,-169.8);c.rotate(xduAxis);
 c.fillStyle='#d5cebe';c.fillRect(-97.7,-242.61,183,211.63);
 for(let j=0;j<53;j++)road(c,[[-97.6,-242.41+j*4.05],[85.44,-242.41+j*4.05]],.19,'#bbb8ad');
 for(let j=0;j<43;j++)road(c,[[-97.6+j*4.27,-242.5],[-97.6+j*4.27,-31.38]],.15,'#b3ad9e');
 // Use the surveyed lawn outlines in the square instead of repainting them as paving.
 c.save();
 c.rotate(-xduAxis);c.translate(-136.2,169.8);
 for(let [mode,ps,,,name,size] of D.areas){
  if(mode!=='grass'||size>700)continue;
  const [x,z]=ps[0][0];
  if(Math.hypot(x-199,z+291)<185)poly(c,ps,'#85a759','#bbaa99',.49)
 }
 c.restore();
 for(let j of [-1,1]){
  let begin=j<0?-85.4:48.6;
  for(let i=0;i<13;i++){
   let z=-233.8+i*15;
   c.fillStyle=i%3===0?'#83a74c':'#74924d';
   c.fillRect(begin,z-4.3,28.34,8.6);
   for(let off of [3,14.13,25.3]){
    planted.push([...arterial(begin+off,z),70+4*(i%4),1])
   }
   for(let m=0;m<4;m++)road(c,[[begin-7,z-3.1+1.94*m],[begin+35.32,z-3.1+1.94*m]],.39,'#b0aa90')
  }
 }
 for(let i of [-18.16,12.23])road(c,[[i,-242.1],[i,-93]],.66,'#b79980');
 c.restore()
}
function mast(s,x,z){
 const y=height(...s.pt(x,z))-s.base;
 for(let j=0;j<3;j++)deckSlab(s,x,z,11.4-j*1.34,6.24-j*1.11,y+.145*(j+1),1,0x938d86);
 s.post(x,y+10.72,z,.158,20.74,0xb3b6b6);s.post(x,y+21.16,z,.196,.39,0xe3cb83);
 const ctx=canvas(768,512);
 ctx.scale(25.6,25.6);ctx.fillStyle='#e32218';ctx.fillRect(0,0,30,20);
 ctx.fillStyle='#ffde00';
 for(let [cx,cy,r] of [[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){
  let a=r===3?-PI/2:Math.atan2(5-cy,5-cx);
  ctx.beginPath();
  for(let j=0;j<10;j++){
   let L=j%2?r*.381966:r;
   ctx.lineTo(cx+L*Math.cos(a+j*PI*.2),cy+L*Math.sin(a+j*PI*.2))
  }
  ctx.closePath();ctx.fill()
 }
 const g=new T.PlaneGeometry(4.8,3.2,39,13);
 const flap=mesh(g,new T.MeshLambertMaterial({map:texture(ctx),side:T.DoubleSide}),false,false);
 flap.position.set(...s.v(x,y+19.08,z));flap.rotation.y=-s.angle-PI+.21;
 const attr=g.attributes.position,uv=g.attributes.uv;
 let stamp=-200;
 function update(t){
  for(let i=0;i<attr.count;i++){
   let u=uv.getX(i),v=uv.getY(i),w=Math.sin(u*8.1-t*2.51+v*.53);
   let wind=.11*Math.sin(t*.72);
   attr.setXYZ(i,.1+4.58*u-.063*u*Math.cos(u*9.3-t*3.2+v*.73),3.2*(v-.5)-.27*u*u+u*.108*w,u*(.36*w+.094*Math.sin(u*17.5-t*4.21)+wind))
  }
  attr.needsUpdate=true;g.computeVertexNormals()
 }
 update(0);
 flap.onBeforeRender=()=>{if(phase.value-stamp>.026){stamp=phase.value;update(stamp)}};
 flap.name=D.k==='seu'?'Jiulonghu flag plaza':'Liyi Square flag'
}
function fanSteps(s){
 // The semi-circle was classified as water in the base map. University
 // photographs show an amphitheatre, broad landing and a pair of lecture rooms.
 const cx=-2.5,cz=-35.95,grey=0xbdb7a9,dark=0x514e49,marble=0xdedbd2;
 const point=(a,r)=>[cx+r*Math.cos(a),cz-r*Math.sin(a)];
 const pos=(a,r,y)=>s.v(cx+r*Math.cos(a),y,cz-r*Math.sin(a));
 const base=-.45,lo=22.62,span=19.8,steps=33,rise=.155,top=base+rise*steps;
 const slice=(a,b,y,y0,col)=>{
  for(let i=0;i<52;i++){
   let m=i*PI/52,n=(i+1)*PI/52;
   s.tops.quad(pos(m,a,y),pos(n,a,y),pos(n,b,y),pos(m,b,y),col,1,1,s.i);
   if(y!==y0)s.tops.quad(pos(m,b,y),pos(n,b,y),pos(n,b,y0),pos(m,b,y0),0x948976,1,1,s.i)
  }
 };
 s.cap([point(0,lo),...Array.from({length:52},(_,i)=>point(PI*(i+1)/52,lo))],top,marble);
 for(let i=0;i<10;i++)slice(1.82+i*2.18,2.06+i*2.18,top+.028,top+.028,0xa19384);
 for(let j=0;j<steps;j++){
  let a=lo+span*j/steps,b=lo+span*(j+1)/steps,y=top-j*rise;
  slice(a,b,y,y-rise,j%3===0?0xd4c8b4:0xc5bdaf)
 }
 for(let j=0;j<=11;j++){
  let a=PI*j/11;
  const pair=(r,o,h)=>s.v(cx+r*Math.cos(a)+o*Math.sin(a),h,cz-r*Math.sin(a)+o*Math.cos(a));
  for(let sign of [-1,1]){
   let d=sign*.32;
   s.tops.quad(pair(lo,d,top+.16),pair(lo,d,top-.48),pair(lo+span,d,base-.35),pair(lo+span,d,base+.2),dark,1,1,s.i)
  }
  s.tops.quad(pair(lo,-.32,top+.16),pair(lo,.32,top+.16),pair(lo+span,.32,base+.2),pair(lo+span,-.32,base+.2),dark,1,1,s.i)
 }
 let r=lo+span;
 for(let sign of [-1,1]){
  const at=(x,y,z)=>s.v(cx+sign*x,y,cz+z);
  for(let j=0;j<27;j++){
   let x=lo+span*j/27,w=span/27,h=top-j*rise*33/27;
   s.tops.quad(at(x,h,0),at(x+w,h,0),at(x+w,h,1.81),at(x,h,1.81),grey,1,1,s.i);
   s.tops.quad(at(x+w,h,0),at(x+w,h-.22,0),at(x+w,h-.22,1.81),at(x+w,h,1.81),dark,1,1,s.i);
   s.tops.quad(at(x,h,1.81),at(x+w,h,1.81),at(x+w,-1.84,1.81),at(x,-1.84,1.81),0xb1aaa0,1,1,s.i);
   s.tops.quad(at(x,h,0),at(x+w,h,0),at(x+w,-1.84,0),at(x,-1.84,0),0xb7aea1,1,1,s.i);
   s.box(cx+sign*(x+w*.5),(h-1.85)*.5,cz+.905,w,h+1.85,1.81,grey)
  }
 }
 const fan=Array.from({length:53},(_,i)=>s.pt(...point(i*PI/52,r)));
 addShape(fan,s.base-1.08,s.base+top,(x,z)=>{
  let a=Math.hypot(x-origin[0],z-origin[1]);
  return s.base+top-clamp(Math.floor((a-lo)*steps/span),0,steps)*rise
 });
 const origin=s.pt(cx,cz);
 deckSlab(s,cx,cz+6.16,lo*2,12.34,top,.71,marble);
 s.stairs(cx,cz+12.46,20.48,top,32,.45,0);
 // Flanking boxes, metal skin and fine panel joints.
 for(let side of [-1,1]){
  let x=cx+side*29.66;
  s.block(x,-21.54,35.3,9.33,-1.56,7.51,1,0xd6dde1,0x808e92,2);
  s.box(x,4.99,-27.51,35.44,2.04,17.67,0xe6e7e6);
  for(let j=-2;j<=2;j++)s.box(x+j*8.5,1.47,-35.52,.83,5.72,1.01,0xc4c8cc);
  s.block(x,-26.47,35.6,18.96,5.95,7.93,0,0xc7cccf,0xb4babc);
  s.box(x,13.96,-26.48,36,.28,19.08,0xe0e1dc);
  for(let y=6.88;y<13.92;y+=1.39){
   s.box(x,y,-36,35.74,.057,.14,0x899091);
   s.box(x+side*17.89,y,-26.47,.1,.064,19,0x8f999b)
  }
  for(let i=-8;i<=8;i++)s.box(x+2.03*i,9.94,-36,.046,7.91,.09,0x8b9396);
  for(let i=-4;i<=4;i++)s.box(x+i*3.62,14.16,-26.51,.11,.17,18.45,0xdfe0d9)
 }
 for(let j=-6;j<=6;j++){
  const x=j*7.13;
  s.box(x,3.92,-31.37,.68,.11,8.48,0x83837f);
  s.box(x,3.83,-31.37,.35,.08,3.11,0xffedc8);
  s.box(x,1.42,-26.38,.48,5.41,.37,0x959997)
 }
 mast(s,-3.21,-88.49)
}

