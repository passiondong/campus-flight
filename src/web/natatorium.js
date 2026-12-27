'use strict';
// Seven transverse barrel vaults intersect one long vault. Their seam coordinates
// come from the same angle. The two western bays contain the public entrance wing.
function swimPorch(k){
 const s=k.site(664.8,-131.2,-.03986);
 k.pavement(s,0,25.118,77.9,3.493,0xb7b6a7,.086,1.253);
 k.pavement(s,0,25.823,9.421,5.879,0xc8c4b9,.126,1.57);
 for(const j of [-1,1]){
  let p=k.siteAt(s,18.845*j,0);
  k.ink(p,0,26.964,21,.739,'#7e944f');
  for(let i of [-1,1]){
   const u=j*(19.73+i*7.368);
   k.garden.bed(s,u,26.953,13.902,1.1,.558,'hedge',0x52783a);
   k.border(s,u,27.577,14.122,.166,.113,.229,0x9e9e8c);
   k.border(s,u,26.32,14.148,.165,.119,.242,0xa3a69a);
   for(let d of [-1,1]){
    const a=k.siteAt(s,u+4.613*d,26.924);
    a.box(0,.421,0,.171,.854,.174,0x444944);
    a.box(0,.964,0,.153,.231,.154,0xffe6ba);
    a.box(0,1.093,0,.19,.048,.204,0x4a4e4c);
    k.strip(a,0,.946,.085,.139,.19,0xffe2b2)
   }
  }
 }
}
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
  const u=(p,d)=>s.v(p[0]+d*dx,p[1]+.219,p[2]+d*dz);
  // The raised seam follows the diagonal intersections of the vaults.
  // Its cap is wide enough to remain visible across the whole roof.
  s.tops.quad(u(a,-1),u(a,1),u(b,1),u(b,-1),0xe6e4da,1,1,s.i);
  for(let d of [-1,1])s.tops.quad(u(a,d),u(b,d),Vtx(b),Vtx(a),d>0?0xb1b4b4:0x868c91,1,1,s.i)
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
   // The gutters spring from a point well above the deck on every
   // interior bay. Only the four end corners come down to grade.
   function crown(f){
    const full=i===Math.sign(f)*3,r=full?1:.948;
    return y0+dy*Math.sqrt(Math.max(0,1-f*f*r*r))
   }
   const sample=t=>{
    const a=PI*t/steps-PI/2,sn=Math.sin(a),cs=Math.cos(a),h=crown(sn),m=crown(side*Math.abs(sn));
    return {arch:[x+rx*sn,h,side*rz*Math.abs(sn)],
     edge:[x+rx*sn,h,side*(rz+.81+1.398*cs)],
     face:[x+rx*sn,h-.26,side*19.76],
     field:[x+side*rx*Math.abs(sn),m,rz*sn],
     ridge:[x+side*(rx+(edge?1.25+3.221*cs:0)),m,rz*sn],
     end:[x+side*rx,m-.29,rz*sn]}
   };
   for(let j=0;j<steps;j++){
    const p=sample(j),q=sample(j+1);
    patch(p.arch,q.arch,q.edge,p.edge,0xb55042);
    patch(p.field,q.field,q.ridge,p.ridge,0xc45843);
    cornice(p.edge,q.edge,.32);rib(p.arch,q.arch,.151,-.052*side*(j<steps/2?-1:1));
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
    const y=crown(dx/rx)-.24,bot=south&&Math.abs(dx)<3.45?4.15:.19;
    s.box(x+dx,(y+bot)*.5,z,.076,y-bot,.17,frame);
    if(!(j%2))s.box(x+dx,(y+4.42)*.5,z+.069*side,.125,y-4.42,.31,wall)
   }
   // Split fanlights, outer reveals and recessed louvred service doors.
   const outer=z+.168*side,deep=0x4a5a66;
   for(let sign of [-1,1]){
    const u=x+sign*3.056;
    s.box(u,(crown(.497)+.16)*.5,outer,.217,crown(.497)-.461,.257,deep);
    for(let j=0;j<4;j++){
     let dx=sign*(.413+j*1.259),low=4.39,h=crown(dx/rx)-.383;
     s.box(x+dx,(h+low)/2,outer,.057,h-low,.091,0x829299)
    }
    if(!south){
     const u=x+sign*1.106;
     s.box(u,2.288,outer,.211,4.277,.247,deep)
    }
   }
   s.box(x,4.463,outer+.014*side,11.399,.291,.285,0x526067);
   if(!south){
    s.box(x,2.177,outer,2.126,4.21,.183,0x395568);
    s.box(x,3.891,outer+.09*side,2.035,.921,.074,0x8c959b);
    for(let j=0;j<9;j++)s.box(x,3.546+j*.085,outer+.149*side,1.941,.036,.081,0x535f68);
    for(let j=0;j<3;j++)s.box(x,.985+j*.961,outer+.095*side,1.992,.047,.027,0x344853)
   }
   if(i<3){
    const px=x+rx;
    s.box(px,1.713,z,.869,3.346,1.431,0x869097);
    s.box(px,.908,z,.404,1.715,1.497,0xb3babd);
    for(let t of [-1,1]){
     const p=(u,y,v)=>s.v(px+u*t,y,z+side*v);
     s.tops.quad(p(.396,2.129,.751),p(1.223,4.934,1.316),p(.05,3.515,1.086),p(0,2.132,.782),0x405160,1,1,s.i);
     s.tops.quad(p(.394,2.119,.766),p(.646,2.894,.921),p(1.287,5.118,1.287),p(.957,4.894,1.371),0x798793,1,1,s.i)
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
