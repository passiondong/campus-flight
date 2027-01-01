'use strict';
// NTU Learning Hub South. Twelve rounded stacks and four circulation cores.
// Heatherwick Studio's Nanyang Learning Hub gallery and the 2015 'Circles of
// Life' ground / level 4 / level 8 plans. Roof offsets and planting estimated.
const hiveAngle=-46*rad;
const precastPanel=SurfaceBake.prepare(['ntu'],function(){
 // Four precast panels per repeat. Rounded ribs, keyed vertical seams and irregular
 // strip ends follow the off-form concrete seen in Heatherwick Studio's details.
 const w=1024,h=512,c=canvas(w,h),img=c.createImageData(w,h);
 let seed=76,random=()=>((seed=seed*16807%2147483647)/2147483647);
 const rows=[0,26,59,80,116,135,153,190,224,254,267,304,336,375,393,432,471,488,512];
 let off=rows.map((v,i)=>({a:random()*4,b:.327+random()*1.54,d:.58+random()*.38,k:i%3!==1,l:random()}));
 const base=[.981,1.036,1.008,.951];
 for(let y=0,j=0;y<h;y++){
  if(y>=rows[j+1])j++;
  let t=(y-rows[j])/(rows[j+1]-rows[j]),k=off[j];
  const organic=1.134*Math.sin(y*.611)+1.62*Math.sin(y*.149);
  const top=Math.exp(-t*(j%3===1?8.8:15));
  const tooth=.884+.134*Math.sin(PI*(t*.911-.217))-.336*top+.145*Math.exp(-(1-t)*8.8);
  for(let x=0;x<w;x++){
   let z=x*4/w,p=Math.floor(z),v=(z-k.a+4)%4;
   let lip=.47+.138*Math.sin((z+k.l)*1.571+j*4);
   let q=k.k?clamp((k.b-v)*143,0,1)*clamp(v*121,0,1):0;
   const groove=q*k.d*(t<lip?-.361:.133)*Math.exp(-Math.abs(t-lip)*4.4);
   let g=(.168+.83*tooth+groove)*base[p];
   let seam=Math.min(z-p,1.-z+p)*256;
   if(seam<1.47)g*=.252;
   else if(seam<2.61)g*=.81;
   else if(seam<4.19)g*=1.107;
   const line=2.598*Math.sin(.085*x+.021*y)+1.81*Math.cos(.067*y-.216*x);
   const grain=(random()-.506)*48+organic+line+(random()<.028?-48:0);
   const u=(x+y*w)*4;
   const clay=top*11-(groove<0?groove*25:0);
   g*=.977+.023*Math.cos(z*tau);
   img.data[u]=242*g+grain;img.data[u+1]=230*g+grain-clay;img.data[u+2]=213*g+grain-clay*.822;img.data[u+3]=255
  }
 }
 c.putImageData(img,0,0);return c
});
// Keep a round silhouette and soft continuous lighting across panel joints.
// The original UV seam and the narrow shadow reveals between floors stay separate.
function fairPanels(m){
 const g=m.geometry,{position:p,normal:n}=g.attributes,averages=new Map();
 for(let i=0;i<p.count;i++){
  let key=[p.getX(i),p.getY(i),p.getZ(i)].map(q=>Math.round(q*950)).join();
  if(!averages.has(key))averages.set(key,[]);
  averages.get(key).push(i)
 }
 const N=new V();
 for(let list of averages.values()){
  if(list.length<2)continue;
  N.set(0,0,0);
  for(let i of list)N.add(new V(n.getX(i),n.getY(i),n.getZ(i)));
  N.normalize();
  for(let i of list)n.setXYZ(i,N.x,N.y,N.z)
 }
 n.needsUpdate=true
}
function hive(s){
 s.z+=3;
 const rangeGroup=HiveRange.begin(s);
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
 const study=HiveCourt.lobby(s),detail=new HiveDetail(s,study);
 const panel=new Batch(),rails=new Batch(),green=new Batch(),heights=[0,4.95,9.52,14.09,18.66,23.23,27.8,32.37,36.94];
 const metal=0x493934,sill=0xe3d8c7,edge=0xc7baaa,soil=0x625442,shade=0x958979;
 const at=(pt,y)=>s.v(pt[0],y,pt[1]);
 const between=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)];
 const distance=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
 const level=([x,z])=>HiveCourt.level(s,x,z);
 // Arc-length UVs keep vertical joints about two metres apart, even on the
 // broad lift stack. Return the back of each room as a glazed atrium front.
 function skin(lo,hi,y1,y2,start=0,n=lo.length){
  const mid=lo.reduce((m,p)=>[m[0]+p[0]/lo.length,m[1]+p[1]/lo.length],[0,0]);
  const round=start!==0,ts=round?[0,.048,.133,.48,.808,.951,1]:[0,1];
  const point=(i,t)=>{
   let a=between(lo[i],hi[i],t),h=lerp(y1,y2,t);
   let rim=round?.207*(Math.pow(Math.sin(PI*t),.477)-.566):0;
   const v=distance(a,mid)||1;
   return at([a[0]+rim*(a[0]-mid[0])/v,a[1]+rim*(a[1]-mid[1])/v],h)
  };
  let u=.25*(Math.round(y1*3.16)%4);
  for(let i=start;i<start+n;i++){
   const a=i%lo.length,b=(i+1)%lo.length,v=u+distance(lo[a],lo[b])/8.67;
   for(let j=1;j<ts.length;j++){
    let t=ts[j-1],q=ts[j],A=point(a,t),B=point(b,t),C=point(b,q),E=point(a,q);
    panel.tri(A,B,C,0xffffff,[u,t,v,t,v,q],s.i);
    panel.tri(A,C,E,0xffffff,[u,t,v,q,u,q],s.i)
   }
   u=v
  }
 }
 function balcony(loop,y,phase,plants,atrium=false){
  // A solid timber cap remains at distance. The much finer iron pickets
  // share a single cutout sheet and follow each curved slab edge.
  const opened=phase===1&&!atrium&&!plants;
  if(!opened)s.belt(loop,loop,y+.97,y+1.12,metal);
  for(let j=0;j<loop.length;j++){
   const p=loop[j],q=loop[(j+1)%loop.length],len=distance(p,q);
   if(opened){
    if(HiveCourt.inDoor(p)||HiveCourt.inDoor(q))continue;
    s.tops.quad(at(p,y+.97),at(q,y+.97),at(q,y+1.12),at(p,y+1.12),metal,1,1,s.i)
   }
   rails.quad(at(p,y),at(q,y),at(q,y+.97),at(p,y+.97),0xffffff,Math.max(1,Math.round(len/.15))/8,1,s.i);
   if(atrium)HiveCourt.guard(s,p,q,y);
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
 function vine(p,lo,hi,r,k,rare=0){
  const n=Math.max(4,Math.ceil((hi-lo)/(.241+rare*.221)));
  const [x,z]=p;
  if(hi-lo>1.67)brace(s,[x,lo,z],[x,hi,z],.013,0x4a4831,4);
  for(let j=0;j<=n;j++){
   let a=k*1.271+j*2.523,m=.5+.37*Math.sin(j*1.77+k*2.89);
   const u=x+r*(.67+m*.413)*Math.cos(a),v=z+r*.54*Math.sin(a);
   if(m>.155||j===0||j===n)
    leaves([u,v],lerp(lo,hi,j/n),r*(.626+.55*m),k+j)
  }
 }
 // Fine vertical stems hang in the skylight, separate from the tiered
 // planter shelves. No collision proxies are needed for leaves.
 function curtains(){
  for(const [i,[p,low]]of [[[6.51,-4.61],14.316],[[6.29,-4.356],22.346],[[6.827,-4.565],24.721],[[4.189,-3.824],27.116],[[3.805,-3.533],28.141],[[-8.644,.713],21.227],[[-8.421,.246],18.401]].entries()){
   vine(p,low,36.599,.205+(i%3)*.037,i+496,1)
  }
 }
 function orchard(P,Q,f,y,j){
  const mid=between(P,Q,.5),len=distance(P,Q),r=Math.hypot(...mid);
  const amount=Math.min(4.517,len*.414),ribbon=[];
  const key=(x,b)=>[mid[0]+(Q[0]-P[0])*x+mid[0]/r*b,mid[1]+(Q[1]-P[1])*x+mid[1]/r*b];
  for(let i=0;i<=8;i++)ribbon.push(key(-.214+.0535*i,amount*(.873+.131*Math.sin(PI*i/8))));
  const rear=key(.241,-.08),end=key(-.241,-.08),plan=[...ribbon,rear,end];
  s.cap(plan,y+.163,0x554836);
  s.belt(plan,plan,y-.388,y+.168,0x6c655b);
  s.belt(plan,plan,y-.414,y-.366,0x41362c);
  recordPrism(s,plan,y-.376,y+.148);
  for(let i=0;i<8;i++){
   const A=ribbon[i],B=ribbon[i+1];
   s.f.bar(s.pt(...A),s.pt(...B),s.base+y+.993,.246,.17,0x54412f);
   rails.quad(at(A,y+.161),at(B,y+.161),at(B,y+.946),at(A,y+.946),0xf8f6f2,Math.max(1,Math.round(distance(A,B)/.111))/8,1,s.i);
   if(i%2===0)s.post(A[0],y+.569,A[1],.036,.923,0x5d5041);
   const b=between(A,B,.5),seed=j*7+f*53+i;
   leaves(b,y+1.245,.484+(seed%5)*.039,seed);
   if(seed%4<2){
    let m=key(-.187+i*.0535,amount+.146);
    vine(m,y-.52*(seed%3)-.274,y+1.164,.265,seed)
   }
  }
  // Warm pendant behind the leaves, recessed from the water drip edge.
  const [x,z]=key(.014,amount*.814);
  study.round(x,y-.464,z,.224,.144,0x3b3c34);
  study.lamp(x,y-.536,z,.293,.071,.298,0xffde86)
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
 rangeGroup.first=s.tops.p.length/3;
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
    const o=pos(l,b);
    if(idx===15)o[1]=Math.min(o[1],-12.19+Math.max(0,Math.abs(o[0]-.404)-2.226)*.764);
    return o
   })
  }
  HiveRange.tower(rangeGroup,s,contour,size,count,top,idx,level,heights);
  if(core){
   // Warm, faceted solid stair walls below the bronze screens. The artist's
   // original drawings on the cores are deliberately not reproduced.
   const base=contour(size(1));
   const bottom=Math.min(...base.map(level))-.16;
   recordPrism(s,base,-5,4.94);
   detail.wall(base,bottom,4.95,idx);
   detail.stair(base,mid,bottom,4.943,idx,0);
   s.cap(base,4.94,shade);s.belt(base,base,4.873,4.96,metal)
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
    if(idx!==8){
     let ring=base.map(([x,z])=>[x+(x-mid[0])*.03,z+(z-mid[1])*.03]);
     for(let h of [.134,.363])s.belt(ring,ring,y-h-.046,y-h,0x695844)
    }
    const centre=between(base[0],base[12],.5);
    for(const i of [0,9,18,27]){
     const p=between(centre,base[i],.76),q=between(mid,base[i],.945);
     column(p,q,y-.12,4.83,.292)
    }
    for(let j=0;j<steps;j+=2){
     leaves(between(centre,base[j],.83),y+.25,.73,j+idx);
     leaves(between(centre,base[j],.957),y+1.251,.661+.094*Math.cos(j*3.315),j+idx+551);
     if(j%3===0)leaves(between(centre,base[j],.862),y+.921,.686,j+idx+861);
     if(j<7||j>29){
      const p=between(centre,base[j],1.11);
      leaves(p,level(p)+.21,.55,j+idx+3)
     }
    }
    // Exposed conduits, cross-brackets and alternating linear lights.
    const truss=(u,v,h,w,t,d,color,turn=0,lit=false)=>{
     const [x,z]=pos(u,v);
     study.part(lit?'lamp':'stone',x,h,z,w,t,d,color,-angle-turn)
    };
    for(let side of [-1,1]){
     truss(0,side*radius*.349,4.541,length*1.062,.168,.157,0x645d55);
     truss(0,side*radius*.264,4.617,length*1.106,.073,.055,0x504737);
     for(let j=0;j<5;j++){
      truss((j-2)*1.325,side*radius*.309,4.507,.071,.25,.51,0x625e51)
     }
     for(let j=0;j<4;j++){
      const u=(j-1.5)*1.816,v=side*(.727+.331*Math.cos(1.24*j+idx)),turn=(j%2===0?.173:-.177)*side;
      truss(u,v,4.456,.043,.541,.043,0x645f4e);
      truss(u,v,4.166,1.415,.123,.118,0x514a3d,turn);
      truss(u,v,4.091,1.388,.061,.123,0xffedc9,turn,true)
     }
    }
   }else{
    const p=contour(size(1)*.91),h=Math.min(...p.map(level))-.18;
    detail.studio(p,p,0,p.length,h-.11,5.264,idx);
    s.belt(p,p,h,h+.074,0x594838)
    recordPrism(s,p,h,4.73)
   }
  }
  for(let j=1;j<count;j++){
   const y=heights[j],h=heights[j+1],k=size(j),t=size(j+1);
   const start=contour(k),finish=contour(t);
   if(core){
    if(j===1)detail.wall(start,y-.015,h-.16,idx+j+1);
    else facadeLoop(s,start,y-.015,h-.16,1,0x574537,5,1.6);
    detail.stair(start,mid,y,h,idx,j);
    const screen=contour(k+.012);
    if(j>1)for(let i=6;i<steps-6;i++){
     const p=screen[i],q=screen[(i+1)%steps],u=Math.ceil(distance(p,q)/.085)/8;
     rails.quad(at(p,y),at(q,y),at(q,h-.16),at(p,h-.16),0xffffff,u,1,s.i)
    }
    s.belt(start,finish,h-.16,h,metal);
    for(let i=6;i<=steps-6;i+=2){
     let [a,b]=start[i];s.post(a,y+2.26,b,.058,4.56,0xba9568)
    }
   }else{
    const inner=contour(k*.928),outward=contour(t*.928);
    if(j===1)s.cap(inner,y-.22,shade);
    if(idx===14&&j===1){
     s.belt(inner,start,y-.22,y+.008,edge);
     HiveCourt.tutorial(s,study,start,finish,mid,angle+PI*.5,y,h)
    }else s.belt(inner,start,y-.22,y+.065,0xa59888);
    skin(start,finish,y+.065,h-.673,24,24);
    s.belt(finish,outward,h-.673,h-.618,0x695946);
    detail.band(outward,h-.618,h-.202,idx+j*3);
    // Visible, curved glazing facing the open internal circulation.
    if(idx!==15&&!(idx===14&&j===1))detail.studio(start,finish,12,12,y-.067,h-.093,idx+3*j);
   }
   if(idx!==14||j!==1)recordPrism(s,finish,y-.22,h)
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
 rangeGroup.last=s.tops.p.length/3;
 const m=CampusLight.panel(new T.MeshLambertMaterial({map:texture(precastPanel(),true),side:T.DoubleSide}));
 m.name='Striated precast concrete';fairPanels(panel.build(m,true));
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
  if(j===15)outer.push([-1.349,p[1]],[-1.349,-8.878],[2.157,-8.878],[2.157,p[1]]);
  else outer.push(p);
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
 rangeGroup.outer=s.tops.p.length/3;
 for(let f=1;f<=7;f++){
  const y=heights[f];
  const a=s.tops.p.length/3;
  annulus(s,outer,insideRim,y-.41,y,0xb7aa97,0xac9e8e,0x8e8475,true);
  s.belt(insideRim,shrink(insideRim,.996),y,y+.089,sill);
  rangeGroup.decks.push([a,s.tops.p.length/3]);
  balcony(insideRim,y,f,true,true);balcony(outer,y,f,false);
  for(const loop of landings){
   for(let i=1;i<6;i++)if(f!==1||!HiveCourt.inDoor(loop[i]))leaves(loop[i],y+1.19,.47,i+f);
   if(f<7)for(const i of [1,5])if(f!==1||!HiveCourt.inDoor(loop[i]))s.post(loop[i][0],y+2.11,loop[i][1],.055,4.4,metal)
  }
 }
 curtains();
 for(const j of [1,4,5,8,9,12,13]){
  for(let f=1;f<=7;f++){
   if(j===13&&f===1)continue;
   orchard(spokes[j],spokes[j+1],f,heights[f],j)
  }
 }
 hubEntrance(s,study,leaves);
 detail.services(insideRim,heights);
 detail.finish();
 HiveCourt.build(s,corners,insideRim,outer,stackSpecs,fit,study);
 const leafMat=new T.MeshLambertMaterial({map:(foliageAtlas??=leafSheet()),vertexColors:true,side:T.DoubleSide,alphaTest:.36});
 leafMat.name='Hive hanging gardens';
 partition(green.build(leafMat,false,false),100,290);
 const c=canvas(256,128);
 c.fillStyle='#5a4536';c.fillRect(0,0,256,4);
 for(let i=0;i<8;i++)c.fillRect(32*i+9,0,6,128);
 const railMat=new T.MeshLambertMaterial({map:texture(c,true),side:T.DoubleSide,alphaTest:.36});
 railMat.name='Hive balcony pickets';
 partition(rails.build(railMat,false,false),100,190);
 rangeGroup.eaves=s.tops.p.length/3;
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
 HiveRange.finish(rangeGroup,s,m)
}
