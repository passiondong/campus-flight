'use strict';
// A conjectural ensemble within the surveyed rectangular site, informed by
// SEU's five numbered structures, the two-pine court and seasonal roof tones.
function slateRoof(s,w,d,y,rise){
 const rim=0x48505a,slate=0x566068,ridge=Math.max(2,w-d*.83);
 const points=(q=0)=>rectangle(0,0,lerp(w,ridge,q),lerp(d,.19,q));
 let extend=points();
 s.cap(extend,y-.209,0x88694f);
 s.belt(extend,extend,y-.212,y,rim);
 for(let i=0;i<4;i++){
  let lo=i/4,hi=(i+1)/4;
  s.belt(points(lo),points(hi),y+Math.pow(lo,1.31)*rise,y+Math.pow(hi,1.31)*rise,i%2?slate:0x4f5966);
  recordPrism(s,points(lo),y-.28,y+Math.pow(hi,1.31)*rise)
 }
 const n=Math.ceil(w/.48);
 for(let side of [-1,1]){
  for(let i=0;i<n;i++){
   let f=(i+.05)/n-.5,g=(i+.37)/n-.5,col=i%5===0?0x59656f:0x62707b;
   const pt=(q,t)=>s.v(q*lerp(w,ridge,t),y+Math.pow(t,1.31)*rise+.053,side*lerp(d/2,.095,t));
   for(let k=0;k<4;k++)s.tops.quad(pt(f,k*.25),pt(g,k*.25),pt(g,(k+1)*.25),pt(f,(k+1)*.25),col,1,1,s.i)
  }
  for(let end of [-1,1]){
   const U=t=>[end*lerp(w*.5,ridge*.5,t),y+rise*Math.pow(t,1.31)+.071,side*lerp(d/2,.095,t)];
   for(let i=0;i<4;i++)brace(s,U(i*.25),U((i+1)*.25),.187,rim)
  }
 }
 s.box(0,y+rise+.13,0,ridge+.66,.34,.41,rim);
 s.box(0,y-.445,0,w-1.41,.47,d-1.32,0xf2eee5)
}
function academyWing(s,w,d,h,rise,floors=2,gate=0){
 const white=0xe7e3d7,slate=0x555b5e,oak=0x816142,ledger=0xb8936f;
 const H=h-.52;
 if(!gate)s.block(0,0,w,d,0,H,floors,0xb4c0c3,slate,2);
 else{
  for(let side of [-1,1])s.block(side*(w+gate)*.25,0,(w-gate)*.5,d,0,H,floors,0xc0ced1,slate,2);
  s.block(0,0,gate+.16,d,5.51,H-5.51,1,0xabbabc,slate,2);
  s.cap(rectangle(0,0,gate,d),5.49,oak);
  for(let x of [-1,1])for(let z of [-1,1])s.box(x*(gate/2-.31),2.78,z*(d/2-1),.61,5.63,.61,white)
 }
 for(let side of [-1,1]){
  const W=w*.5,Z=d*.5;
  s.box(side*W,H/2,0,.96,H,d+.17,white);
  s.box(side*(W-.21),H*.5,0,1.56,H+.54,d*.89,white);
  for(let i=0;i<3;i++)s.box(side*(W+.61),H-.77-i*.28,0,.48,.16,d*.62,slate);
  const n=Math.max(4,Math.round(w/3.38));
  for(let i=0;i<=n;i++){
   const u=lerp(-W,W,i/n);
   let start=Math.abs(u)<gate/2?5.61:0;
   s.box(u,(H+start)/2,side*(Z+.52),.26,H-start+.1,.53,oak);
   if(i<n){
    for(let m=1;m<4;m++){
     let x=u+w/n*(m/4);
     let lo=Math.abs(x)<gate/2?5.61:0;
     s.box(x,(H+lo)/2,side*(Z+.12),.093,H-lo,.19,ledger)
    }
   }
   if(Math.abs(u)>gate/2+.5&&i%2===0){
    s.box(u,2.49,side*(Z+1.19),.36,5.03,.39,0x705139);
    s.box(u,.37,side*(Z+1.19),.52,.72,.54,slate)
   }
  }
  for(let k=1;k<=floors;k++){
   const level=H*k/floors;
   s.box(0,level-.29,side*(Z+.32),w+.25,.49,.84,white);
   s.box(0,level-.13,side*(Z+.91),w+.49,.18,1.93,slate);
   if(k<floors&&!gate)balustrade(s,[[-W,side*(Z+1.26)],[W,side*(Z+1.26)]],level,1.06,oak,true)
  }
  for(let other of [-1,1])s.box(other*(w*.25+gate*.25),.43,side*(Z+.23),(w-gate)*.5,.88,.66,0x8a867e)
 }
 slateRoof(s,w+4.67,d+4.68,h,rise)
}
function academy(s){
 const slate=0x52626c,white=0xded9ca,brick=0x864826,deep=0x4c5946,glaze=0x5b8c9b;
 walkPlate(s,rectangle(-.22,0,100.84,90.17),-1.45,.45,0x858886,0xc3bfb1,stone);
 // North assembly pavilion, west wing, two smaller halls and the open entrance range.
 const north=setAxis(s,-6,-33.14);
 const entries=[[-35,-4.41,PI/2,49.55,15.14,9.67,3.21],[26.64,-33.67,0,23.26,15.33,9.41,2.97],[31.45,-5.92,PI/2,27.49,16.69,9.14,3.06]];
 academyWing(north,34.16,17.53,10.46,3.89);
 for(let [x,z,a,w,d,h,r] of entries)academyWing(setAxis(s,x,z,a),w,d,h,r);
 const gate=setAxis(s,-6,25.51);academyWing(gate,64.35,13.6,9.72,3.46,2,10.52);
 gate.box(0,6.82,7.87,9.81,1.85,.36,0x3e443e);
 gate.sign('钟 山 书 院',0,6.81,8.12,8.76,1.73,'#f7d790');
 const forum=setAxis(north,0,8.78);
 forum.box(0,6.11,.84,12.08,1.68,.28,0x3b3935);
 forum.sign('东 大 论 坛',0,6.11,1.07,9.59,1.45,'#ffc971');
 lobby(forum,0,.72,.46,10.56,4,0xc79e74,0x385362,4.06);
 // Connecting galleries have continuous perimeter walkways under the eaves.
 for(let [x,z,w,a] of [[-23.4,-18.8,9.51,0],[15.16,-20.33,18.65,0],[19.27,-7.19,22.99,PI/2],[-23.17,-2,32.18,PI/2],[-24.1,14.13,9.72,0],[19.41,12,17.04,PI/2],[32,12,25,0]]){
  const link=setAxis(s,x,z,a);
  link.box(0,4.14,0,w,.36,4.18,0x777676);
  link.box(0,3.82,0,w-.12,.39,3.98,0x977054);
  for(let side of [-1,1])for(let j=0;j<=Math.ceil(w/4);j++){
   let u=(w-1.6)*(j/Math.ceil(w/4)-.5);
   link.box(u,2.11,side*1.52,.27,3.44,.27,brick);
   link.box(u,.72,side*1.52,.45,.54,.45,0x73736f)
  }
 }
 // Courtyard. The trees stay evergreen in the winter scene.
 for(let i of [-1,1]){
  let x=-6+i*10.34,z=i*3.12-2.1;
  const pit=easedCorners(rectangle(x,z,9.77,14.13),2.44,4);
  s.mass(pit,.46,.33,0,slate,0x6c804e);
  twinPine(s,x,z,i);
  for(let j=0;j<7;j++){
   const t=j*.977,a=x+Math.cos(t)*3.13,b=z+Math.sin(t)*4.89,r=.43+.137*(j%3);
   let ps=s.ring(a,b,r,7,.68),cap=shrink(ps,.6,a,b);
   s.belt(ps,cap,.73,1.11+r*.62,0x797c74);s.cap(cap,1.11+r*.62,0x9b9a88)
  }
  for(let j=0;j<4;j++){
   let u=x+i*3.79,v=z-5.2+j*3.43;
   planter(s,u,.8,v,1.52,2.85,.12,0x737962,0x617d3e,11)
  }
  for(let j=0;j<5;j++)s.box(-6+i*4.18,.498,-22.65+j*9.05,.126,.06,9.28,0x777970)
 }
 for(let j=0;j<25;j++)s.box(-6,.49,-21.72+2.66*j,8.15,.05,2.52,j%3===0?0xd7d5c8:0xbfbcb1);
 for(let x of [-1,1]){
  for(let j=0;j<7;j++){
   s.box(-6+x*25.79,.5,36.82+j*.85,32.41,.074,.51,0xb7b1a3)
  }
  planter(s,-6+x*20.22,.46,39.41,21,3.44,.45,white,0x668044,60)
 }
 gate.stairs(0,19.82,18.64,.45,5,.53,7.71);
 const pond=easedCorners(rectangle(36.16,28.51,15.28,22.46),3.84,5);
 s.mass(pond,.45,.29,0,slate,glaze);
 s.cap(edgeOffset(pond,-.4),.78,0x679997);
 for(let j=0;j<5;j++)s.box(33.35+j*1.65,.83,29+Math.sin(j*.79)*2.05,1.34,.13,2.22,white);
 for(let x of [29.25,43.63])for(let z of [17.36,39.91])planted.push([...s.pt(x,z),56,1,s.base+.46]);
 for(let i=0;i<8;i++){
  const u=-47.5+93*i/7;
  for(let j of [-1,1])if(Math.abs(u+6)>11)planted.push([...s.pt(u,51.67*j),62+(i*7)%36,1])
 }
 for(let u of [-14.58,2.68]){
  s.post(u,1.51,17,.14,2.21,slate);
  s.box(u,2.52,17,.94,.2,.94,slate);s.box(u,2.12,17,.71,.67,.71,0xf3d59e)
 }
}
