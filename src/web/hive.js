'use strict';
// NTU Learning Hub South. Twelve rounded stacks and four circulation cores.
// Heatherwick Studio's Nanyang Learning Hub gallery and the 2015 'Circles of
// Life' ground / level 4 / level 8 plans. Roof offsets and planting estimated.
const hiveAngle=-46*rad;
function hiveSkin(){
 // Four precast panels per repeat. The recessed bands stop independently at
 // each panel's edge. Keep the texture and grain deterministic across visits.
 const c=canvas(512,256),rows=[0,23,52,68,92,116,129,144,159,175,196,218,240,256];
 for(let i=1;i<rows.length;i++){
  const a=rows[i-1],b=rows[i],g=c.createLinearGradient(0,a,0,b);
  for(let [t,col] of [[0,'#a79a86'],[.18,'#f5e7d4'],[.52,'#e3d4c2'],[.94,'#c0ac94'],[1,'#998370']])g.addColorStop(t,col);
  c.fillStyle=g;c.fillRect(0,a,512,b-a);
  if(i%3!==1){
   const x=(i*191)%512;
   for(const dx of [x-512,x]){
    c.fillStyle='#70574583';c.fillRect(dx,a+1,176+(i*19)%174,.43*(b-a));
    c.fillStyle='#f8ead8aa';c.fillRect(dx,a+1+.43*(b-a),176+(i*19)%174,1)
   }
  }
 }
 for(let j=0;j<23500;j++){
  const v=(j*83891)%131071;
  c.fillStyle=j%2?'#6d41241c':'#fff6d839';c.fillRect(v%512,Math.floor(v/512),1,1)
 }
 for(let u=0;u<512;u+=128){
  c.fillStyle='#46372ce6';c.fillRect(u,0,1.45,256);
  c.fillStyle='#fff3d89c';c.fillRect(u+1.5,0,.85,256)
 }
 return texture(c,true)
}
function hive(s){
 s.z+=3;
 const fit=(x,z)=>[(x-511)*.0673,(z-377)*.0673];
 // Inboard end, outboard end, half-width, levels and top treatment.
 // Gaps at ground level follow the two pedestrian and flight approaches.
 const stackSpecs=[
  [680,177,790,59,52,8,'core'],
  [741,249,926,136,63,7,'shelter'],
  [794,329,983,331,61,8],
  [767,392,931,449,34,8,'core'],
  [761,461,928,565,53,7],
  [690,538,850,725,63,7,'shelter'],
  [628,560,644,755,55,7],
  [566,534,531,703,34,8,'core'],
  [489,511,436,687,54,7],
  [406,466,295,603,55,7],
  [309,413,101,492,54,8],
  [252,346,90,393,35,8,'core'],
  [248,266,65,292,56,7],
  [297,214,138,82,62,7,'shelter'],
  [409,209,302,58,56,8],
  [517,241,517,46,90,8]
 ];
 const panel=new Batch(),rails=new Batch(),green=new Batch(),heights=[0,4.95,9.52,14.09,18.66,23.23,27.8,32.37,36.94];
 const metal=0x493934,sill=0xe3d8c7,edge=0xc7baaa,soil=0x625442,shade=0x958979;
 const at=(pt,y)=>s.v(pt[0],y,pt[1]);
 const between=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)];
 const distance=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
 const level=([x,z])=>height(...s.pt(x,z))-s.base;
 // Arc-length UVs keep vertical joints about two metres apart, even on the
 // broad lift stack. Return the back of each room as a glazed atrium front.
 function skin(lo,hi,y1,y2,start=0,n=lo.length){
  let u=0;
  for(let i=start;i<start+n;i++){
   const a=i%lo.length,b=(i+1)%lo.length;
   const v=u+distance(lo[a],lo[b])/8;
   const l=at(lo[a],y1),q=at(lo[b],y1),r=at(hi[b],y2),t=at(hi[a],y2);
   panel.tri(l,q,r,0xffffff,[u,0,v,0,v,1],s.i);
   panel.tri(l,r,t,0xffffff,[u,0,v,1,u,1],s.i);u=v
  }
 }
 function balcony(loop,y,phase,plants,atrium=false){
  // A solid timber cap remains at distance. The much finer iron pickets
  // share a single cutout sheet and follow each curved slab edge.
  s.belt(loop,loop,y+.97,y+1.12,metal);
  for(let j=0;j<loop.length;j++){
   const p=loop[j],q=loop[(j+1)%loop.length],len=distance(p,q);
   rails.quad(at(p,y),at(q,y),at(q,y+.97),at(p,y+.97),0xffffff,Math.max(1,Math.round(len/.15))/8,1,s.i);
   if(plants&&(j+phase*3)%9<4){
    const k=j+phase,pt=between(p,q,.5);
    s.f.bar(s.pt(...p),s.pt(...q),s.base+y+.965,.244,.207,0x564231);
    leaves(pt,y+1.19,.44+.082*(k%3),k);
    if(k%4===1){
     const tip=atrium ? .986 : 1;
     for(let v=0;v<3;v++)leaves([pt[0]*tip,pt[1]*tip],y+.918-.247*v,.32-v*.049,k+v)
    }
   }
  }
 }
 // Reuse the game's seeded leaf atlas. Crossed sprays also read from the
 // ground looking up. Their UVs stay inside one of the four atlas cells.
 function leaves([x,z],y,r,seed){
  for(let i=0;i<4;i++){
   const a=seed*.6+i*2.4,u=Math.cos(a)*r,v=Math.sin(a)*r;
   const rise=i===3 ? .12 : .71,lean=i===3 ? .88 : .28;
   const point=(l,w)=>s.v(x+u*(.25+w*lean)-v*l,y+r*rise*w,z+v*(.25+w*lean)+u*l);
   const k=i+seed,U=.25+.5*(k%2),V=.25+.5*(Math.floor(k/2)%2);
   const A=point(-.94,-1),B=point(.94,-1),C=point(.94,1),D=point(-.94,1);
   const tint=[0x678e40,0xafd755,0x518047,0x8eb349][k%4];
   green.tri(A,B,C,tint,[U-.244,V-.244,U+.244,V-.244,U+.244,V+.244],s.i);
   green.tri(A,C,D,tint,[U-.244,V-.244,U+.244,V+.244,U-.244,V+.244],s.i)
  }
 }
 function column(p,q,lo,hi,r){
  brace(s,[p[0],lo,p[1]],[q[0],hi,q[1]],r,0xc8c1b4,8);
  // Vertical contact slices follow the rake closely at player height.
  const n=Math.max(1,Math.ceil(distance(p,q)/.22));
  for(let j=0;j<n;j++){
   const pt=between(p,q,(j+.5)/n);
   recordPrism(s,s.ring(...pt,r+.025,8),lerp(lo,hi,j/n),lerp(lo,hi,(j+1)/n))
  }
 }
 for(let [idx,[ax,az,bx,bz,w,count,top]] of stackSpecs.entries()){
  const [x,z]=fit(ax,az),[u,v]=fit(bx,bz);
  const angle=Math.atan2(v-z,u-x),c=Math.cos(angle),d=Math.sin(angle);
  const mid=[(x+u)*.5,(z+v)*.5],length=Math.hypot(u-x,v-z)*.5,radius=w*.0673;
  const pos=(l,b)=>[mid[0]+c*l-d*b,mid[1]+d*l+c*b];
  const core=top==='core',end=heights[count],steps=core?24:36;
  const size=f=>core ? .966+.034*f/count : 1-.26*(1-f/count)**1.65;
  function contour(k,shift=0){
   return Array.from({length:steps},(_,i)=>{
    const a=tau*i/steps,t=Math.cos(a),l=length*(Math.sign(t)*Math.abs(t)**.86*k+shift);
    const b=Math.sin(a)*(core ? .96 : 1+.14*t)*radius*k;
    return pos(l,b)
   })
  }
  if(core){
   // Warm, faceted solid stair walls below the bronze screens. The artist's
   // original drawings on the cores are deliberately not reproduced.
   const base=contour(size(1));
   s.mass(base,-5,9.935,0,0xb58169,shade);
   for(let i=0;i<steps;i+=2){
    const [a,b]=base[i],lo=level(base[i])-.18;
    s.post(a,(lo+4.91)/2,b,.089,4.91-lo,0x985f4d)
   }
  }else{
   const open=idx>=1&&idx<=10;
   if(open){
    // Leave the centre of the cluster open at grade. Recess the garden
    // plinths under the overhang and anchor them into the sampled slope.
    const base=contour(idx===8 ? .37 : .52,.19);
    if(idx===8)for(const p of base){p[0]-=.81;p[1]-=.33}
    const y=Math.max(...base.map(level))+.61;
    skin(base,base,Math.min(...base.map(level))-.18,y);
    recordPrism(s,base,-5,y+1.06);
    s.cap(base,y,soil);balcony(base,y,idx,true);
    const centre=between(base[0],base[12],.5);
    for(const i of [0,9,18,27]){
     const p=between(centre,base[i],.76),q=between(mid,base[i],.945);
     column(p,q,y-.12,4.83,.292)
    }
    for(let j=0;j<steps;j+=2){
     leaves(between(centre,base[j],.83),y+.25,.73,j+idx);
     if(j<7||j>29){
      const p=between(centre,base[j],1.11);
      leaves(p,level(p)+.21,.55,j+idx+3)
     }
    }
    // Short linear luminaires and paired services on the exposed soffit.
    for(const side of [-1,1]){
     const [a,b]=pos(0,side*radius*.34);
     s.box(a,4.63,b,length*1.04,.18,.095,0x635d55,angle);
     const [i,j]=pos(-length*.18,side*radius*.34);
     s.box(i,4.525,j,1.48,.088,.128,0xfff0d0,angle)
    }
   }else{
    const p=contour(size(1)*.91),h=Math.min(...p.map(level))-.18;
    facadeLoop(s,p,h,4.73,1,0x9d9d95,2,2.2);
    recordPrism(s,p,h,4.73)
   }
  }
  for(let j=1;j<count;j++){
   const y=heights[j],h=heights[j+1],k=size(j),t=size(j+1);
   const start=contour(k),finish=contour(t);
   if(core){
    facadeLoop(s,start,y-.015,h-.16,1,0x85674e,5,1.6);
    const screen=contour(k+.012);
    for(let i=0;i<steps;i++){
     const p=screen[i],q=screen[(i+1)%steps],u=Math.ceil(distance(p,q)/.085)/8;
     rails.quad(at(p,y),at(q,y),at(q,h-.16),at(p,h-.16),0xffffff,u,1,s.i)
    }
    s.belt(start,finish,h-.16,h,metal);
    for(let i=0;i<steps;i+=2){
     let [a,b]=start[i];s.post(a,y+2.26,b,.058,4.56,0xc19469)
    }
   }else{
    const inner=contour(k*.91),outward=contour(t*.91);
    if(j===1)s.cap(inner,y-.22,shade);
    s.belt(inner,start,y-.22,y+.34,edge);
    skin(start,finish,y+.34,h-.64,24,24);
    s.belt(finish,outward,h-.64,h-.54,shade);
    facadeLoop(s,outward,h-.54,h-.22,1,0x5c5651,2,2);
    // Visible, curved glazing facing the open internal circulation.
    for(let i=12;i<24;i++){
     const a=start[i],b=start[i+1],q=finish[i+1],p=finish[i];
     s.walls[2].quad(at(a,y+.34),at(b,y+.34),at(q,h-.64),at(p,h-.64),0xaba89d,.125,.25,s.i)
    }
   }
   recordPrism(s,finish,y-.22,h)
  }
  const cap=contour(1.005);
  s.belt(cap,cap,end-.29,end+.36,sill);
  s.cap(cap,end-.29,shade);
  s.cap(cap,end+.19,core?0x818587:0xbab3a9);
  if(core){
   s.mass(contour(.69),end+.21,1.14,0,0xbeb4a6,0xa3a4a1);
   s.box(mid[0],end+1.38,mid[1],length,.1,1.82,0x55646a,angle)
  }else if(count===7){
   // Open sky gardens and higher, sheltered terraces alternate at L8.
   const garden=contour(.935);
   balcony(garden,end+.2,idx,true);
   for(let i=0;i<steps;i+=3){
    const p=between(mid,garden[i],.83);
    leaves(p,end+.45,.96,idx+i)
   }
   if(top==='shelter'){
    for(const i of [2,9,16,20,27,34]){
     const [a,b]=between(mid,garden[i],.83);
     s.post(a,end+2.26,b,.135,4.34,metal)
    }
    const cover=contour(.963);
    s.cap(cover,36.46,shade);skin(cover,cover,36.46,37.31);s.cap(cover,37.31,edge);
    recordPrism(s,cover,36.46,37.31)
   }else{
    s.cap(contour(.8),end+.23,0x647448);
    for(const j of [3,14,24]){
     const p=between(mid,garden[j],.57);
     s.post(p[0],end+1.13,p[1],.093,1.9,0x715741);
     leaves(p,end+1.97,1.34,j+idx)
    }
   }
  }
 }
 const m=CampusLight.panel(new T.MeshLambertMaterial({map:hiveSkin(),side:T.DoubleSide}));
 m.name='Striated precast concrete';panel.build(m,true);
 // Scalloped landings leave a tall, continuous atrium inside the ring of rooms.
 const corners=[[301,279],[351,254],[429,291],[646,260],[699,257],[752,292],[721,354],[714,421],[718,488],[660,528],[571,476],[474,451],[383,387],[322,343]].map(p=>fit(...p));
 const insideRim=[];
 for(let i=0;i<corners.length;i++){
  const p=corners[i],q=corners[(i+1)%corners.length],a=Math.atan2(q[1]-p[1],q[0]-p[0]);
  const len=distance(p,q),n=Math.max(4,Math.ceil(len/1.44));
  for(let j=0;j<n;j++){
   const t=j/n,bulge=.205*len*4*t*(1-t);
   insideRim.push([lerp(p[0],q[0],t)-Math.sin(a)*bulge,lerp(p[1],q[1],t)+Math.cos(a)*bulge])
  }
 }
 // Project the small garden balconies between neighbouring rooms. Their
 // railings turn back into the flanks instead of crossing the glass fronts.
 const outer=[],landings=[];
 const spokes=stackSpecs.map(([ax,az,bx,bz])=>fit(lerp(ax,bx,.3),lerp(az,bz,.3)));
 for(let j=0;j<spokes.length;j++){
  const p=spokes[j],q=spokes[(j+1)%spokes.length];
  outer.push(p);
  if(stackSpecs[j][6]==='core'||stackSpecs[(j+1)%spokes.length][6]==='core')continue;
  const middle=between(p,q,.5),r=Math.hypot(...middle),loop=[];
  for(let i=0;i<=6;i++){
   const a=PI*i/6,pt=between(p,q,.5-.19*Math.cos(a)),b=2.12*Math.sin(a)/r;
   loop.push([pt[0]+b*middle[0],pt[1]+b*middle[1]])
  }
  outer.push(...loop);landings.push(loop)
 }
 for(const p of corners){
  const q=[p[0]*1.11,p[1]*1.11],r=[p[0]*1.035,p[1]*1.035];
  column(r,q,level(r)-.21,4.9,.37);
  column(q,r,4.85,36.72,.31)
 }
 for(let f=1;f<=7;f++){
  const y=heights[f];
  annulus(s,outer,insideRim,y-.41,y,0xd4c9b5,0xc6beb2,0xbaa99c);
  s.belt(insideRim,shrink(insideRim,.996),y,y+.089,sill);
  balcony(insideRim,y,f,true,true);balcony(outer,y,f,false);
  for(const loop of landings){
   for(let i=1;i<6;i++)leaves(loop[i],y+1.19,.47,i+f);
   if(f<7)for(const i of [1,5])s.post(loop[i][0],y+2.11,loop[i][1],.055,4.4,metal)
  }
 }
 const leafMat=new T.MeshLambertMaterial({map:(foliageAtlas??=leafSheet()),vertexColors:true,side:T.DoubleSide,alphaTest:.36});
 leafMat.name='Hive hanging gardens';
 partition(green.build(leafMat,false,false),100,290);
 const c=canvas(256,128);
 c.fillStyle='#5a4536';c.fillRect(0,0,256,4);
 for(let i=0;i<8;i++)c.fillRect(32*i+9,0,6,128);
 const railMat=new T.MeshLambertMaterial({map:texture(c,true),side:T.DoubleSide,alphaTest:.36});
 railMat.name='Hive balcony pickets';
 partition(rails.build(railMat,false,false),100,190);
 // Recessed glass skylight. The guided flight enters below, never through glass.
 const rim=shrink(insideRim,1.12);
 annulus(s,spokes,rim,36.3,36.82,sill,0xc6beb3,0xa7947e);
 let glassTop=new Batch();
 const vg=rim.map(([x,z])=>s.v(x,36.77,z));
 for(let [i,j,k] of T.ShapeUtils.triangulateShape(rim.map(v=>new T.Vector2(...v)),[])){
  glassTop.tri(vg[i],vg[k],vg[j],0x9bbdc7);
  recordPrism(s,[rim[i],rim[j],rim[k]],36.65,36.82)
 }
 let gm=new T.MeshLambertMaterial({side:T.DoubleSide,transparent:true,opacity:.33,depthWrite:false,vertexColors:true});
 gm.name='Atrium skylight';gm.userData.translucent=true;
 glassTop.build(gm,false,false);
 for(let i=0;i<rim.length;i+=3){
  const [x,z]=rim[i];
  s.f.bar(s.pt(x,z),s.pt(0,0),s.base+36.8,.071,.13,0xaab3ae)
 }
}
