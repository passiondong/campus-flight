'use strict';
function arterial(x,z){return [136.2+Math.cos(xduAxis)*x-Math.sin(xduAxis)*z,-169.8+Math.sin(xduAxis)*x+Math.cos(xduAxis)*z]}
function processionGround(c){
 c.save();c.translate(136.2,-169.8);c.rotate(xduAxis);
 c.fillStyle='#d5d4cf';c.fillRect(-97.7,-242.61,183,211.63);
 for(let j=0;j<53;j++)road(c,[[-97.6,-242.41+j*4.05],[85.44,-242.41+j*4.05]],.19,'#c1bfbd');
 for(let j=0;j<43;j++)road(c,[[-97.6+j*4.27,-242.5],[-97.6+j*4.27,-31.38]],.15,'#c3c2bf');
 // Use the surveyed lawn outlines in the square instead of repainting them as paving.
 c.save();
 c.rotate(-xduAxis);c.translate(-136.2,169.8);
 for(let [mode,ps,,,name,size] of D.areas){
  if(mode!=='grass'||size>700)continue;
  const [x,z]=ps[0][0];
  if(Math.hypot(x-199,z+291)<185)poly(c,ps,'#678947','#bbaa99',.49)
 }
 c.restore();
 for(let j of [-1,1]){
  let begin=j<0?-85.4:48.6;
  for(let i=0;i<13;i++){
   let z=-233.8+i*15;
   c.fillStyle=i%3===0?'#83a74c':'#74924d';
   c.fillRect(begin,z-4.3,28.34,8.6);
   for(let off of [3,14.13,25.3]){
    planted.push([...arterial(begin+off,z),96+8*(i%4),1])
   }
   for(let m=0;m<4;m++)road(c,[[begin-7,z-3.1+1.94*m],[begin+35.32,z-3.1+1.94*m]],.39,'#b0aa90')
  }
 }
 for(let i of [-18.16,12.23])road(c,[[i,-242.1],[i,-93]],.49,'#b2aeaa');
 // Alternating sets of bands frame the approach and stop at the lawn.
 for(let side of [-1,1]){
  for(let j=0;j<9;j++){
   const z=-94.22+5.72*j,p=-2.5+side*(j<4?16.52:24);
   road(c,[[p,z],[-2.5+side*50.3,z]],1.64,'#a39f98');
   road(c,[[p,z+.12],[-2.5+side*50.3,z+.12]],.56,'#c9c7c3')
  }
  for(let j=0;j<21;j++){
   const x=-2.5+side*(46.91+.368*Math.sin(j*9)),z=-237+j*8.88;
   planted.push([...arterial(x,z),128+(j*87)%36,1])
  }
 }
 c.restore()
}
function mast(s,x,z){
 const y=height(...s.pt(x,z))-s.base;
 for(let j=0;j<3;j++)deckSlab(s,x,z,11.4-j*1.34,6.24-j*1.11,y+.145*(j+1),1,0x938d86);
 s.post(x,y+10.72,z,.158,20.74,0xb3b6b6);s.post(x,y+21.16,z,.196,.39,0xe3cb83);
 plazaFlag(s,x,y+19.08,z)
}
function plazaCloth(design){
 const ctx=canvas(768,512);
 if(design)design(ctx);
 else{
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
 }
 return texture(ctx)
}
function plazaFlag(s,x,y,z,scale=1,turn=.21,design=null,drop=.27){
 const map=design?plazaCloth(design):campusSheet('flag',plazaCloth);
 const g=new T.PlaneGeometry(4.8,3.2,39,13);
 const flap=mesh(g,new T.MeshLambertMaterial({map,side:T.DoubleSide}),false,false);
 flap.position.set(...s.v(x,y,z));flap.rotation.y=-s.angle-PI+turn;flap.scale.setScalar(scale);
 const attr=g.attributes.position,uv=g.attributes.uv;
 let stamp=-200;
 function update(t){
  for(let i=0;i<attr.count;i++){
   let u=uv.getX(i),v=uv.getY(i),w=Math.sin(u*8.1-t*2.51+v*.53);
   let wind=.11*Math.sin(t*.72);
   attr.setXYZ(i,.1+4.58*u-.063*u*Math.cos(u*9.3-t*3.2+v*.73),3.2*(v-.5)-drop*u*u+u*.108*w,u*(.36*w+.094*Math.sin(u*17.5-t*4.21)+wind))
  }
  attr.needsUpdate=true;g.computeVertexNormals()
 }
 update(0);
 flap.onBeforeRender=()=>{if(phase.value-stamp>.026){stamp=phase.value;update(stamp)}};
 flap.name=D.k==='seu'?'Jiulonghu flag plaza':'Liyi Square flag';
 return flap
}
// The nine radial bays are split between broad limestone seating and
// stair aisles. Use precisely the same radial transfer for the walking
// surface and the mesh, including beside the seam at the top landing.
function fanSteps(s){
 const cx=-2.5,cz=-35.95,lo=20.72,span=21.7,r=lo+span;
 const bottom=-.64,top=4.69,levels=10,start=.241,sweep=PI-2*start,sector=sweep/9,run=span/levels,rise=(top-bottom)/levels;
 const marble=0xe6e2d8,shale=0x464d51,ash=0x898780,edge=0xb3aca2;
 const point=(a,l)=>[cx+l*Math.cos(a),cz-l*Math.sin(a)];
 const pos=(a,l,y)=>s.v(cx+l*Math.cos(a),y,cz-l*Math.sin(a));
 const cut=(a,b,j)=>j===3?(a+b)*.5-.027:j===4?(a+b)*.5+.027:j<3?a+j*sector*.14:b-(7-j)*sector*.14;
 function annulus(p,q,a,b,y,col){
  s.tops.quad(pos(p,a,y),pos(q,a,y),pos(q,b,y),pos(p,b,y),col,1,1,s.i)
 }
 function step(p,q,a,b,y,dy,seat){
  const ledge=seat?.145:.095,underside=y-.067;
  annulus(p,q,a,b-ledge,y,seat?0xc9c1b2:0xd1cabc);
  annulus(p,q,b-ledge,b,y,seat?0xd9cfbe:0xddd6c6);
  const bevel=(hi,lower,col)=>s.tops.quad(pos(p,b,hi),pos(q,b,hi),pos(q,b,lower),pos(p,b,lower),col,1,1,s.i);
  bevel(y,underside,edge);bevel(underside,y-dy,seat?0x797162:ash)
 }
 // Survey photographs show an inlaid semicircular pattern expanding
 // towards the seats, and a pale square landing behind it.
 const arc=Array.from({length:64},(_,i)=>point(PI*i/63,lo));
 s.cap(arc,top,marble);
 for(let i=0;i<63;i++){
  const p=PI*i/63,q=PI*(i+1)/63;
  for(let j=1;j<=7;j++)annulus(p,q,j*2.609,j*2.609+.194,top+.026,0xa69582);
  if(i%3===1)annulus(p,p+.00164,1.07,lo,top+.02,0xbfb4a3)
 }
 // Three small steps up the middle of each tier. Keep sight lines
 // open between the hall, the flag and the columns across the atrium.
 for(let k=0;k<9;k++)for(let g=0;g<7;g++){
  const p=cut(start+k*sector,start+(k+1)*sector,g),q=cut(start+k*sector,start+(k+1)*sector,g+1),n=g===3?3:1;
  for(let j=0;j<n*levels;j++)step(p,q,lo+j*run/n,lo+(j+1)*run/n,top-j*rise/n,rise/n,g!==3)
 }
 for(let j=0;j<=9;j++){
  const a=start+sector*j,u=Math.cos(a),v=Math.sin(a);
  const at=(l,d,h)=>s.v(cx+l*u+d*v,h,cz-l*v+d*u);
  const y=top+.543,y2=bottom+.546,w=.486;
  for(let d of [w,-w]){
   s.tops.quad(at(lo,d,y),at(lo,d,y-.74),at(r+.34,d,y2-.8),at(r+.34,d,y2),shale,1,1,s.i);
   s.tops.quad(at(lo,d,y),at(lo,d,y-.041),at(r+.34,d,y2-.044),at(r+.34,d,y2),ash,1,1,s.i)
  }
  s.tops.quad(at(lo,-w,y),at(lo,w,y),at(r+.34,w,y2),at(r+.34,-w,y2),0x5f6468,1,1,s.i);
  for(const [a,h]of [[lo,y],[r+.34,y2]])s.tops.quad(at(a,-w,h),at(a,w,h),at(a,w,h-.55),at(a,-w,h-.55),shale,1,1,s.i)
 }
 const origin=s.pt(cx,cz),end=[s.pt(...point(0,lo)),s.pt(...point(start,lo)),...Array.from({length:64},(_,i)=>s.pt(...point(start+i*sweep/63,r))),s.pt(...point(PI-start,lo)),s.pt(...point(PI,lo))];
 addShape(end,s.base-1.27,s.base+top,(x,z)=>{
  const u=x-origin[0],v=z-origin[1],l=Math.hypot(u,v),angle=Math.atan2(u*s.s-v*s.c,u*s.c+v*s.s);
  const n=Math.abs((angle-start)%sector-sector*.5)<.027?3:1;
  return s.base+top-clamp(Math.floor((l-lo)*n/run),0,n*levels)*rise/n
 });
 deckSlab(s,cx,cz+6.14,lo*2,12.37,top,.75,marble);
 for(let i=-9;i<=9;i++)s.f.box(...s.v(cx+i*2.14,top+.023,cz+6.12),.029,.02,12.26,0xbfbcb2,-s.angle);
 s.stairs(cx,cz+12.46,20.44,top,32,.45,0);
 for(const side of [-1,1])lecturePavilions(s,cx,cz,side,top);
 XidianSquare.stair(s,cx,cz,start,sector,lo,top,run,rise);
 mast(s,-3.21,-88.49)
}
// D lecture rooms on both sides of the ceremonial landing. The blue
// glazing in each gap has its own lower sill and recessed rooflight.
function lecturePavilions(s,cx,cz,side,top){
 const x=a=>cx+a*side,trim=0xf0f0ea,panel=0xc9d3db,steel=0x5d686e;
 const at=(a,y,z,w,h,d,c)=>s.f.box(...s.v(x(a),y,z),w,h,d,c,-s.angle);
 for(const [a,b,front,H] of [[11.48,32.66,cz,13.14],[38.55,60.08,cz+1.82,12.87]]){
  const w=b-a,mid=(a+b)/2,z=(front-17)*.5,d=-front-17;
  s.block(x(mid),-22.52,w,11.33,-1.21,6.12,1,0xb6c8cc,steel,2);
  s.box(x(mid),4.83,z,w+.15,.66,d,0x868e97);
  s.block(x(mid),z,w,d,5.12,H-5.12,0,panel,0xdde2de);
  for(const k of [a+.32,mid-3.57,mid+3.57,b-.32]){
   // All columns stay outside the 5 m carriageway under the cantilever.
   const col=front+.208;
   s.box(x(k),1.81,col,.48,5.72,.49,0xc3c7c9);
   for(let band=0;band<3;band++)
    at(k,.39+band*.28,col,.511,.14,.516,band===1?0x384048:0xe0aa43);
   at(k,4.4,front+3.54,.66,.28,6.94,0xb1babf);
   at(k,4.21,front+3.94,.24,.084,3.14,0xfff4d8)
  }
  // Recessed horizontal seams are much darker on the skirting.
  for(let i=0;i<=6;i++){
   const h=5.14+i*(H-5.16)/6;
   at(mid,h,front-.006,w+.086,i===0?.164:.048,.076,i===0?steel:0x89959f);
   for(const u of [a-.019,b+.019])at(u,h,z,.077,.051,d,0x8e9ca8)
  }
  for(let i=0;i<=10;i++)at(a+w*i/10,(H+5.14)/2,front-.032,.041,H-5.08,.068,0x8c99a1);
  for(let k=0;k<10;k++)for(let u of [a-.024,b+.024])at(u,(H+5.15)/2,front+(k+.12)*d/10,.065,H-5.08,.046,0x8c979f);
  for(let i=0;i<=14;i++)at(a+w*i/14,H+.05,z,.066,.136,d,0xf3f3eb);
  for(let v of [front,-17.04])at(mid,H+.109,v,w+.24,.21,.34,trim)
 }
 // The previous glazed infill sealed both portals on Inner Ring North.
 // Preserve the roof and silhouette; model the service spine behind the
 // same setback as the neighbouring ground-floor rooms.
 s.block(x(35.6),-22.52,6.26,11.33,-1.14,5.65,1,0xb6cbd1,steel,2);
 s.block(x(35.6),-25.86,6.26,17.54,4.51,7.57,2,0xb6cbd1,steel,2);
 at(35.6,4.52,-31.46,6.29,.326,6.68,0xd2d2cb);
 at(35.6,4.323,-31.36,.355,.075,3.76,0xffedba);
 for(const i of [32.845,38.335])at(i,4.266,-31.46,.181,.218,6.66,0x727f83);
 for(let i=-2;i<=2;i++){
  at(35.6+i*1.225,8.37,-34.65,.086,7.41,.18,0x4a5258);
  at(35.6+i*1.225,12.17,-25.95,.076,.198,17.8,0x8ba3ae)
 }
 for(let j=2;j<=5;j++)at(35.6,2.4*j,-34.62,6.18,.11,.25,0x545b5f);
 at(35.6,12.145,-25.86,5.81,.057,17.6,0x658695);
 // A pair of open pergolas over recessed ground-level passages.
 const reach=4.73,mid=27.12;
 for(let j=0;j<11;j++){
  const a=19.68+j*1.486;
  at(a,top-.165,cz-reach*.5+.22,.335,.506,reach+.85,trim);
  at(a,top+.098,cz-reach*.5+.22,.41,.085,reach+.91,0xfffcf3)
 }
 for(let v of [cz-reach,cz-.14,cz-reach*.52]){
  s.box(x(mid),top-.434,v,15.48,.53,.386,0xc7cdd2);
  for(let a of [19.56,34.64])s.box(x(a),1.68,v,.54,5.11,.52,0xc6cace)
 }
 // The western and eastern end walls are stepped as in the photographs.
 for(let j=0;j<10;j++){
  const a=20.52+(j+.5)*2.11,h=top+.253-.533*j;
  s.box(x(a),(h-1.3)*.5,cz-2.02,2.123,h+1.3,5.43,0x687179);
  at(a,h+.028,cz-2.02,2.154,.094,5.47,0xacaea9)
 }
 // Low curb, evergreen screen and benches beyond the lecture rooms.
 for(let j=0;j<3;j++){
  const a=44.59+j*6.4,z=cz-6.75;
  planter(s,x(a),-.05,z,6.06,2.62,.57,0xb9b2a4,0x42663a,19);
  planted.push([...s.pt(x(a),z),108+j*6,4]);
  for(let t of [-1.49,1.49])at(a+t,.319,z-2,.18,.55,.52,steel);
  for(let k=0;k<4;k++)at(a,.611,z-2.18+k*.146,3.7,.094,.125,0x946447)
 }
 if(side<0){
  for(let a of [39.9,44.12])s.post(x(a),1.62,cz-26.6,.12,4,steel);
  s.box(x(42),3.14,cz-26.6,6.94,3.24,.33,0x4a555b);
  at(42,3.14,cz-26.8,6.56,2.93,.073,0x293a47);
  s.sign('礼 仪 广 场',x(42),3.43,cz-26.86,5.22,1.25,'#f0e4cc',PI);
  s.sign('LIYI  SQUARE',x(42),2.40,cz-26.86,4.45,.54,'#e6c99c',PI)
 }
}
