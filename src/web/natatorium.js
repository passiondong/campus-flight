'use strict';
// Seven transverse barrel vaults intersect one long vault. Their seam coordinates
// come from the same angle. The two western bays contain the public entrance wing.
function natatorium(s){
 const rx=6.15,rz=20,y0=.48,dy=10.57,wall=0xb6b6b6,frame=0x566369;
 const R=Venues.pool=new AquaticHall(s);
 const glazing=new Batch(),soffit=new Batch(),tiles=new Batch();
 const Vtx=p=>s.v(...p);
 const face=(a,b,c,d,col,batch=tiles)=>batch.quad(Vtx(a),Vtx(b),Vtx(c),Vtx(d),col,1,1,s.i);
 function patch(a,b,c,d,tint){
  const below=p=>[p[0],p[1]-.276,p[2]];
  face(a,b,c,d,tint);
  face(below(a),below(b),below(c),below(d),0xeeeef3,soffit);
  recordPrism(s,[a,b,c,d].map(p=>[p[0],p[2]]),Math.min(a[1],b[1])-.276,Math.max(a[1],b[1]))
 }
 function cornice(a,b,thick){
  face(a,b,[b[0],b[1]-thick,b[2]],[a[0],a[1]-thick,a[2]],wall,soffit)
 }
 function rib(a,b,dx,dz){
  const off=p=>[p[0]+dx,p[1]+.16,p[2]+dz];
  face(a,b,off(b),off(a),0xc2b8ad,soffit)
 }
 // Split each mullion bay at the actual door opening. The collision volume is
 // produced from those same split rectangles, never from a solid building box.
 function windowBay(p,q,axis,openings){
  const lo=p[axis],hi=q[axis];
  if(hi-lo<.0001)return;
  let breaks=[lo,hi];
  for(const [a,b] of openings)for(const edge of [a,b])if(edge>lo&&edge<hi)breaks.push(edge);
  breaks.sort((a,b)=>a-b);
  const at=k=>p.map((v,i)=>lerp(v,q[i],(k-lo)/(hi-lo)));
  for(let j=1;j<breaks.length;j++){
   const [x,y,z]=at(breaks[j-1]),[u,h,v]=at(breaks[j]),mid=(breaks[j-1]+breaks[j])*.5;
   const bot=openings.find(([a,b])=>mid>a&&mid<b)?.[2]||.14;
   if(y<bot&&h<bot)continue;
   glazing.quad(s.v(x,bot,z),s.v(u,bot,v),s.v(u,h,v),s.v(x,y,z),0x7aa1ad,1,1);
   const X=Math.min(x,u)-.053,U=Math.max(u,x)+.053,Z=Math.min(z,v)-.053,W=Math.max(z,v)+.053;
   recordPrism(s,[[X,Z],[X,W],[U,W],[U,Z]],bot,Math.max(y,h))
  }
 }
 const steps=36;
 for(let i=-3;i<=3;i++){
  const x=i*rx*2;
  for(let side of [-1,1]){
   const edge=i===3*side;
   const south=i===0&&side>0;
   const cut=south?[[-3.45,3.45,4.15]]:[];
   const endOpen=side>0?[[-16.55,-12.49,3.98],[12.49,16.55,3.98]]:[[-3.81,3.81,4.32]];
   const sample=t=>{
    const a=PI*t/steps-PI/2,sn=Math.sin(a),cs=Math.cos(a),h=y0+dy*cs;
    return {arch:[x+rx*sn,h,side*rz*Math.abs(sn)],
     edge:[x+rx*sn,h,side*(rz+.81+2.2*cs)],
     face:[x+rx*sn,h-.26,side*19.76],
     field:[x+side*rx*Math.abs(sn),h,rz*sn],
     ridge:[x+side*(rx+(edge?1.25+5.12*cs:0)),h,rz*sn],
     end:[x+side*rx,h-.29,rz*sn]}
   };
   for(let j=0;j<steps;j++){
    const p=sample(j),q=sample(j+1);
    patch(p.arch,q.arch,q.edge,p.edge,0xbd6552);
    patch(p.field,q.field,q.ridge,p.ridge,0xca6c57);
    cornice(p.edge,q.edge,.32);rib(p.arch,q.arch,.12,.148*side);
    if(edge){cornice(p.ridge,q.ridge,.349);windowBay(p.end,q.end,2,endOpen)}
    windowBay(p.face,q.face,0,cut)
   }
   const z=19.76*side;
   for(const y of [3.08,4.35,6.47,8.55,10.06]){
    if(y<4.31&&south)continue;
    const w=2*rx*Math.sqrt(1-((y+.22-y0)/dy)**2);
    s.box(x,y,z,w,.107,.155,frame)
   }
   for(let j=-4;j<=4;j++){
    const dx=j*1.23;
    const y=y0+dy*Math.sqrt(1-(dx/rx)**2)-.24,bot=south&&Math.abs(dx)<3.45?4.15:.19;
    s.box(x+dx,(y+bot)*.5,z,.076,y-bot,.17,frame);
    if(!(j%2))s.box(x+dx,(y+4.42)*.5,z+.069*side,.125,y-4.42,.31,wall)
   }
   if(edge){
    const u=x+side*rx;
    for(let j=-8;j<=8;j++){
     const dz=2.21*j;
     const y=y0+dy*Math.sqrt(1-(dz/rz)**2)-.24,bot=endOpen.find(a=>dz>a[0]&&dz<a[1])?.[2]||.14;
     s.box(u,(y+bot)*.5,dz,.225,y-bot,.146,frame)
    }
    for(let y of [1.79,3.13,4.55,6.03,7.58,9.15]){
     const w=rz*Math.sqrt(1-((y+.25-y0)/dy)**2);
     if(y>=4.55)s.box(u,y,0,.177,.115,w*2,frame);
     else if(side<0){
      for(const t of [-1,1])s.box(u,y,(w+3.8)*.5*t,.18,.12,w-3.8,frame)
     }else{
      s.box(u,y,0,.18,.12,24.95,frame);
      for(const t of [-1,1])s.box(u,y,(w+16.55)*.5*t,.18,.12,w-16.55,frame)
     }
    }
   }
   // The two shells spring from tapered, paired shoes along each long side.
   for(const dx of (i===3?[-rx,rx]:[-rx])){
    const px=x+dx;
    s.box(px,.32,z,.77,.64,1.18,0x83878a);
    R.hit(px,.14,z,.68,1.1,1.17);
    for(let j of [-1,1]){
     const a=[px,.36,z],b=[px+j*.93,3.49,z];
     R.beam(a,b,.256,0xb7b9b8);
     R.beam(a,[px,.36+2.55,z-.85*side],.235,0xb7b9b8)
    }
   }
  }
 }
 const gm=new T.MeshStandardMaterial({vertexColors:true,transparent:true,depthWrite:false,opacity:.285,
  roughness:.108,metalness:.47,envMapIntensity:.87,side:T.DoubleSide});
 gm.name='Natatorium glazing';gm.userData.translucent=true;
 glazing.build(gm,false,false);
 R.shell(tiles,soffit);
 poolDeck(s,R);
 R.complete()
}
