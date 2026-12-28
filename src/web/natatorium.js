'use strict';
// Seven transverse barrel vaults intersect one long vault. Their seam coordinates
// come from the same angle. The two western bays contain the public entrance wing.
// The west lobby is the main entrance. A secondary opening is in the
// third bay from the west, just east of its solid spandrel. Keep the
// visitor map, route, wall cuts and the automatic door on the same axis.
const natSouth=-10.172;
function natatorium(s){
 s.b.sourceUrl='https://www.archiposition.com/items/3fbf85fae4';
 s.b.sourceLabel='东南大学游泳馆 · 东大设计院周琦工作室';
 const rx=6.15,rz=20,y0=.48,dy=10.57,wall=0xd4d4d0,frame=0x95a4aa;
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
 function rib(a,b){
  // Cap each diagonal valley with a silver flashing and a narrow raised
  // return. This is visible over the red tiles in the vertical photograph.
  const at=(p,x,h)=>[p[0]+x,p[1]+h,p[2]];
  face(at(a,-.161,.14),at(b,-.161,.14),at(b,.161,.14),at(a,.161,.14),0xe4e9e9,soffit);
  for(const q of [-.16,.16])face(at(a,q,.14),at(b,q,.14),at(b,q,-.022),at(a,q,-.022),0xb8bdc1,soffit)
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
   glazing.quad(s.v(x,bot,z),s.v(u,bot,v),s.v(u,h,v),s.v(x,y,z),0x628da4,1,1);
   const X=Math.min(x,u)-.053,U=Math.max(u,x)+.053,Z=Math.min(z,v)-.053,W=Math.max(z,v)+.053;
   recordPrism(s,[[X,Z],[X,W],[U,W],[U,Z]],bot,Math.max(y,h))
  }
 }
 const steps=36;
 // Only the outside returns touch the ground. The inner valleys feed
 // half-round scuppers at the first transom above the V-shaped shoes.
 const rise=(sn,end=false)=>y0+dy*Math.sqrt(Math.max(0,1-(end?1:.864)*sn*sn));
 const pier=rise(1);
 const trim=(x,y,z,w,h,d,k)=>s.f.box(...s.v(x,y,z),w,h,d,k,-s.angle);
 const deck=new Batch();
 const patchOnGround=(x,z,w,d,l,col)=>groundPatch(deck,...s.pt(x,z),w,d,s.angle,l,col);
 for(let i=-3;i<=3;i++){
  const x=i*rx*2;
  for(let side of [-1,1]){
   const edge=i===3*side;
   const south=i===-1&&side>0;
   const cut=south?[[natSouth-1.252,natSouth+1.252,3.898]]:[];
   const endOpen=side>0?[[-16.55,-12.49,3.98],[12.49,16.55,3.98]]:[[-3.81,3.81,4.32]];
   const sample=t=>{
    const a=PI*t/steps-PI/2,sn=Math.sin(a),cs=Math.cos(a);
    const h=rise(sn,i*sn>0&&Math.abs(i)===3),g=rise(sn,edge);
    return {arch:[x+rx*sn,h,side*rz*Math.abs(sn)],
     edge:[x+rx*sn,h,side*(rz+1.218+1.702*cs)],
     face:[x+rx*sn,h-.26,side*19.76],
     field:[x+side*rx*Math.abs(sn),g,rz*sn],
     ridge:[x+side*(rx+(edge?1.25+5.12*cs:0)),g,rz*sn],
     end:[x+side*rx,g-.29,rz*sn]}
   };
   for(let j=0;j<steps;j++){
    const p=sample(j),q=sample(j+1);
    patch(p.arch,q.arch,q.edge,p.edge,0xbd6552);
    patch(p.field,q.field,q.ridge,p.ridge,0xca6c57);
    cornice(p.edge,q.edge,.394);rib(p.arch,q.arch);
    if(edge){cornice(p.ridge,q.ridge,.349);windowBay(p.end,q.end,2,endOpen)}
    windowBay(p.face,q.face,0,cut)
   }
   const z=19.76*side;
   const g=side*19.977;
   // Five tall bays, the larger head beam and two low awning windows.
   for(const y of [.514,1.38,2.456,3.36,4.313,5.178,6.258,7.109,7.861,8.439,9.465,10.178]){
    const left=i===-3?1:.864,right=i===3?1:.864;
    const limit=k=>rx*Math.min(1,Math.sqrt(Math.max(0,(1-((y+.375-y0)/dy)**2)/k)));
    const a=x-limit(left),b=x+limit(right);
    const wide=y===4.313||y===.514;
    const stripe=(a,b)=>{if(b>a)trim((a+b)/2,y,z,(b-a),wide?.294:.072,wide?.359:.141,wide?0xc6c8c8:frame)};
    if(south&&y<3.887){stripe(a,natSouth-1.235);stripe(natSouth+1.235,b)}
    else stripe(a,b)
   }
   for(const j of [-2.5,-1.5,-.5,.5,1.5,2.5]){
    const dx=j*2.135,k=rise(dx/rx,i*dx>0&&Math.abs(i)===3)-.315;
    const bot=south&&Math.abs(x+dx-natSouth)<1.27?3.883:.192;
    const w=Math.abs(j)===2.5?.166:.263;
    s.box(x+dx,(k+bot)*.5,z,w,k-bot,.313,0xc6cac9);
    trim(x+dx,(k+bot)*.5,g-.055*side,.046,k-bot,.046,0xe4e6e4)
   }
   trim(x,2.262,g,1.857,3.438,.194,0xa9b0b2);
   for(const y of [1.52,2.463,3.114])trim(x,y,g+.108*side,1.83,.028,.042,0x818887);
   for(let n=0;n<9;n++)trim(x,3.295+n*.094,g+.141*side,1.832,.044,.081,0x737e82);
   for(const q of [-1,1]){
    if(south&&q===1)continue;
    for(let j=-1;j<=1;j++)trim(x+q*2.141+j*.404,1.963,z+.105*side,.049,1.023,.121,0xcfd3d3);
    trim(x+q*2.14,1.461,z+.122*side,1.949,.071,.117,0xb7bdbf)
   }
   // Ground strips follow the actual gradient of Nangong North Road.
   if(!south){
    patchOnGround(x,side*22.143,10.054,3.922,.049,0x628647);
    for(const v of [20.061,24.105])patchOnGround(x,side*v,10.023,.127,.06,0xb3b6aa)
   }
   if(side>0){
    for(let j=0;j<12;j++){
     const u=x+(j-5.5)*.814;
     if(Math.abs(u-natSouth)<2.037)continue;
     const v=23.676,bot=height(...s.pt(u,v))-s.base;
     trim(u,bot+.195,v,.836,.48,.829,0x53723e);
     for(let k=0;k<3;k++){
      const l=(j+1)*(k+1)+x;
      s.f.post(...s.v(u+.21*Math.sin(l),bot+.433+.06*Math.cos(3.41*l),v+.261*Math.cos(l)),.268,.264,
       k===1?0x839445:0x688641)
     }
    }
    if(!south)for(const u of [x-3.18,x+3.18]){
     const v=22.228,y=height(...s.pt(u,v))-s.base;
     trim(u,y+.244,v,.116,.598,.145,0x485251);
     trim(u,y+.464,v+.085,.083,.141,.022,0xe9daab)
    }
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
   // Cast forks receive a short projecting rainwater channel.
   if(i!==-3){
    const px=x-rx,Y=pier-.397;
    for(const q of [-1,1]){
     const outside=[px+.487*q,.18,z+.476*side],top=[px+1.217*q,pier+1.754,z+.476*side];
     const inside=[px+.329*q,pier-.472,z+.476*side],root=[px+q*.048,1.633,z+.476*side];
     face(outside,top,inside,root,wall,soffit);
     const back=p=>[p[0],p[1],p[2]-.955*side];
     face(outside,top,back(top),back(outside),0xb0b4b2,soffit);
     face(back(outside),back(top),back(inside),back(root),0xc7c8ca,soffit);
     face(root,inside,back(inside),back(root),0xb6babe,soffit)
    }
    s.box(px,.57,z,.946,2.165,.944,wall);
    R.hit(px,.12,z,.978,4.327,1.168);
    const t=(j,r,d)=>[px+r*Math.sin(PI*j/16-PI/2),Y+.642-r*Math.cos(PI*j/16-PI/2),side*d];
    for(let j=0;j<16;j++){
     for(const r of [.751,.911])face(t(j,r,19.771),t(j+1,r,19.771),t(j+1,r,21.701),t(j,r,21.701),r<.8?0x8c908f:wall,soffit);
     face(t(j,.751,21.701),t(j+1,.751,21.701),t(j+1,.911,21.701),t(j,.911,21.701),0xefefea,soffit)
    }
    patchOnGround(px,21.921*side,2.197,3.875,.058,0xc8cdc8);
    for(const t of [-1,1])patchOnGround(px+t*1.118,21.921*side,.094,3.876,.061,0x545b5c)
   }
  }
 }
 patchOnGround(-51.01,0,15.126,11.741,.066,0xc2beb2);
 patchOnGround(natSouth,24.751,3.194,6.474,.059,0xbdbbb0);
 patchOnGround(0,26.025,86.25,2.719,.055,0xc2c1b6);
 const stone=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 deck.build(stone,false,false).name='游泳馆 · 西入口与檐下绿地';
 seasonal(stone,'paving');
 const gm=new T.MeshStandardMaterial({vertexColors:true,transparent:true,depthWrite:false,opacity:.367,
  roughness:.108,metalness:.47,envMapIntensity:.87,side:T.DoubleSide});
 gm.name='Natatorium glazing';gm.userData.translucent=true;
 glazing.build(gm,false,false);
 R.shell(tiles,soffit);
 poolDeck(s,R);
 R.complete()
}
