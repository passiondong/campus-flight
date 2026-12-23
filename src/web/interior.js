'use strict';
// Reusable public-space details. Coordinates are relative to the host building.
function walkPlate(s,p,lo,hi,wall,top,under,walk=true){
 s.belt(p,p,lo,hi,wall);
 s.cap(p,hi,top);s.cap(p,lo,under);
 if(recording)addShape(p.map(pt=>s.pt(...pt)),lo+s.base,hi+s.base,walk?()=>s.base+hi:null)
}
function balustrade(s,points,y,h=1.09,colour=0x617477,open=false,vertical=true){
 for(let j=0;j<points.length-(open?1:0);j++){
  let [x,z]=points[j],[X,Z]=points[(j+1)%points.length];
  let L=Math.hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x),steps=Math.ceil(L/2.16);
  if(L<.04)continue;
  for(let b of [h,h*.4])s.box((x+X)/2,y+b,(z+Z)/2,L+.04,.072,.074,colour,a);
  if(vertical)for(let i=0;i<steps;i++)s.box(lerp(x,X,i/steps),y+h*.5,lerp(z,Z,i/steps),.063,h,.073,colour)
 }
}
function roundSkylight(s,x,z,r,lo,rise,pieces=30,tint=0x98d6d7){
 const transparent=new Batch();
 const v=(a,i)=>{
  let q=i*.2,d=r*Math.sqrt(1-q*q);
  return [x+d*Math.cos(a),lo+rise*q,z+d*Math.sin(a)]
 };
 for(let j=0;j<pieces;j++){
  let a=tau*j/pieces,b=tau*(j+1)/pieces;
  for(let i=0;i<5;i++){
   let A=v(a,i),B=v(a,i+1),C=v(b,i+1),F=v(b,i);
   if(i<4)transparent.quad(s.v(...A),s.v(...B),s.v(...C),s.v(...F),tint);
   else transparent.tri(s.v(...A),s.v(...B),s.v(...F),tint);
   if(j%2===0)brace(s,A,B,.057,0xc5cccc,4);
   if(i%2===0)brace(s,A,F,.068,0xc5cccc,4)
  }
 }
 for(let i=0;i<4;i++)recordPrism(s,s.ring(x,z,r*Math.sqrt(1-(i/4)**2),pieces),lo+i*rise/4-.04,lo+(i+1)*rise/4);
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,opacity:.39,depthWrite:false});
 const dome=transparent.build(mat,false,false);dome.name='Glass skylight'
}
function curtainPlants(s,path,y,count=3.8,depth=1.31,up=false){
 let k=0;
 for(let j=0;j<path.length-1;j++){
  const [x,z]=path[j],[u,v]=path[j+1],L=Math.hypot(x-u,z-v),a=Math.atan2(v-z,u-x);
  const step=Math.ceil(L*count),ux=Math.cos(a),uz=Math.sin(a);
  for(let i=0;i<step;i++){
   k++;
   let t=(i+.5)/step,dx=x*(1-t)+u*t,dz=z*(1-t)+v*t;
   let width=.157+.093*Math.cos(k*3.119),off=.25*Math.cos(2.85*k),h=depth*(.78+.13*Math.sin(k*.17)+.32*Math.cos(k*1.47));
   let H=up?y+h:y-h;
   let color=[0x607f35,0x6c903a,0x92aa4f,0x658141,0x457946,0x8da936][k%6];
   let A=s.v(dx-ux*width,y,dz-uz*width),B=s.v(dx+ux*width,y,dz+uz*width);
   let C=s.v(dx+ux*.08-uz*off,H+.21,dz+uz*.08+ux*off),D=s.v(dx-ux*.062-uz*off,H,dz-uz*.062+ux*off);
   s.tops.tri(A,B,C,color,undefined,s.i);s.tops.tri(A,C,D,color,undefined,s.i);
   s.tops.tri(s.v(dx+uz*.18,y,dz-ux*.18),s.v(dx-uz*.18,y,dz+ux*.18),s.v(dx-uz*off,H-.065,dz+ux*off),color,undefined,s.i)
  }
 }
}
function bistroChairs(rows){
 if(!rows.length)return;
 let kit=new ModelParts();
 const frame=0x514f4b;
 kit.cuboid(0,.461,0,.43,.052,.438,0xffffff);
 kit.cuboid(0,.741,.219,.431,.337,.047,0xf3e3cc);
 for(let side of [-1,1])for(let back of [-1,1]){
  kit.cuboid(side*.172,back>0?.376:.226,.181*back,.032,back>0?.735:.457,.035,frame)
 }
 tileRows(rows,kit.geometry(),new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),{max:210,cast:false})
}
function commonTable(s,x,z,y,arr,along=0,places=4,colour=0xd2ab7e){
 const t=setAxis(s,x,z,along),w=places*.417;
 t.box(0,y+.747,0,w,.06,.83,colour);
 for(let sign of [-1,1]){
  t.box(sign*w*.3,y+.362,0,.067,.72,.065,0x747573);
  t.box(sign*w*.3,y+.05,0,.39,.076,.47,0x535454);
  for(let j=0;j<places/2;j++){
   const [u,v]=t.pt(((j+.5)/(places/2)-.5)*w,sign*(.631+.071*Math.sin(x+z)));
   const tint=[0xefaf5e,0x64777c,0xe7e0c7,0xb2593a,0x728f85,0xad9153][arr.length%6];
   arr.push([u,s.base+y,v,1,1,1,tint,-t.angle+(sign<0?PI:0)+.08*Math.cos(u*1.46)])
  }
 }
}
