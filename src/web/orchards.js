'use strict';
// The long residential ranges form courts. Each balcony and service unit uses
// the same near/far mesh library as Xidian, with its own width and rotation.
function balconyRows(s,x,y,z,w,h,levels,slots,frame,back=false){
 const bay=w/slots;
 for(let j=0;j<=slots;j++){
  const u=x-w*.5+bay*j;
  if(j%2===0||j===slots)s.box(u,y+h*.5,z+.51,.231,h+.28,1.35,frame);
  if(j===slots)break;
  let [X,Z]=s.pt(u+bay*.5,z+.013);
  for(let k=0;k<levels;k++)dormRows.push([X,s.base+y+k*h/levels,Z,bay/5.92,.98,1.08,0xfffdf7,-s.angle])
 }
 for(let k=1;k<=levels;k++)s.box(x,y+h*k/levels,z+.49,w+.18,.23,1.47,frame);
 if(back)s.box(x,y+h+.22,z,w+.46,.72,1.12,pearl)
}
function setAxis(s,x,z,angle=0){
 let d=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle+angle);
 [d.x,d.z]=s.pt(x,z);
 return d
}
// Lan Yuan is one retained parcel in the map. The five groups share a
// grid of recessed balconies. Frame widths and courtyard paths are estimates
// from the two 2025 completion photographs, not dimensions from a floor plan.
function lanCourt(c){
 const b=D.b.find(b=>b.id===1056927550);
 c.save();c.translate(b.x,b.z);c.rotate(-.097);
 const plot=(p,fill)=>poly(c,[p],fill,'#dfdace',1.18);
 plot([[-74,-70],[65,-67],[77,-60],[78,30],[51,70],[19,78],[-51,79],[-63,46]],'#cecac1');
 for(const p of [
  [[-60,-34],[-40,-34],[-32,-28],[-32,-5],[-61,-5]],
  [[6,-32],[24,-32],[24,-13],[18,-7],[6,-7]],
  [[31,-33],[55,-33],[55,-13],[50,-8],[31,-8]],
  [[41,37],[57,37],[54,44],[49,48.5],[41,45]],
  [[4,43],[22,46],[21,53],[5,53]],
  [[-31,46],[-12,45],[-7,50],[-9,54],[-31,54]],
  [[-64,20],[-57,20],[-57,56],[-63,54]]
 ])plot(p,'#7a9b51');
 road(c,[[35,93],[34,62],[32,50],[24,38],[-1.66,28.44],[-1.66,-4.11],[1,-33],[-6,-73]],6.23,'#e0dfd6');
 road(c,[[62,53],[69,36],[70,1],[47,-2],[-13,-2],[-40,1]],5.11,'#ded9d1');
 road(c,[[-65,77],[-66,-37],[-33,-41],[14,-40],[42,-40],[76,-65]],5.89,'#ded9d1');
 c.restore()
}
function lanStones(k){
 const b=D.b.find(b=>b.id===1056927550),s=k.site(b.x,b.z,-.097);
 const slab=(x,z,w,d,c=0xdddcd6,y=.047)=>k.pavement(s,x,z,w,d,c,y,2);
 slab(-3.61,32.92,64.26,18.33);
 slab(1.03,17.44,23.86,13.22,0xd7d6d1);
 slab(-1.62,3.71,8.34,20.51,0xcecdc6,.058);
 slab(41.36,-1.72,58.77,9.91,0xdedcd7);
 slab(31.72,58.31,11.16,70.35,0xd4d3cd,.064);
 slab(29.45,32.08,22.82,13.53,0xd6d5cf,.074);
 slab(38.06,30.58,5.88,14.17,0xd3d1c8,.081);
 slab(52.23,55.97,30.58,9.11,0xd2d2cc);
 slab(34.31,51.18,14.18,24.54,0xd8d7d3,.055);
 slab(-14.99,1.21,18.18,14.06);
 for(const q of [-1,1]){
  slab(-1.58+q*2.81,11.41,.166,41.62,0x9d9d9b,.091);
  slab(31.41+q*3.34,60.44,.144,56.78,0xa4a4a2,.096);
  slab(-4.02,32.06+q*3.45,61.87,.161,0xa4a4a2,.088)
 }
 for(const [x,z] of [[24.3,47.24],[23.8,76.02],[43.4,65.33],[-19.5,43.38],[-30.6,-4.78],[38.71,-10.07]]){
  k.lamp(s,x,z,3.91)
 }
}
function lanYuan(s){
 const white=0xf2f2f0,grey=0xb4bcbf,ochre=0xf4a729,dark=0x354650,glass=0x657b88;
 const trim=(t,x,y,z,w,h,d,c)=>t.f.box(...t.v(x,y,z),w,h,d,c,-t.angle);
 const line=(t,a,b,y,H,c,depth=.14)=>{
  const [x,z]=a,[u,v]=b;
  t.box((x+u)*.5,y,(z+v)*.5,Math.hypot(x-u,z-v)+.026,H,depth,c,Math.atan2(v-z,u-x))
 };
 Object.assign(s.b,{sourceLabel:'兰园宿舍 · 2025 年竣工照，最高 18 层',sourceUrl:'https://jbjsc.seu.edu.cn/2025/0829/c44715a537566/page.htm'});
 function slab(x,z,w,d,n,turn=0,role=''){
  const t=setAxis(s,x,z,turn),tall=n===18,open=['inner','east','south','end'].includes(role);
  const H=tall?57.19:n*3.184,lo=4.067,rise=H-lo,levels=n-1,dy=rise/levels;
  const W=w*.5,Z=d*.5,mid=(H+lo)*.5;
  t.block(0,0,w,d,lo,rise,levels,0xcfd8de,0xdadbd6,2);
  t.cap(rectangle(0,0,w,d),lo-.02,0xdadbd6);
  const lobbyZ=open?Z-1.792:Z+.031,podium=open?w*.647:w;
  t.block(0,open?-.618:0,podium,open?d-2.348:d,-2.03,lo+2.04,1,0x687984,0x959992,2);
  if(open)for(const u of [-1,1])for(const v of [-1,1]){
   t.box(u*(W-1.057),1.134,v*(Z-1.231),.781,5.967,.853,0xa3a5a1)
  }
  // Deep white frame in front of each recessed room. The orange panels
  // occur in narrow groups rather than covering a whole storey.
  const span=w-2.14,bays=Math.round(span/3.627),dx=span/bays;
  balconyRows(t,0,lo,Z,span,rise,levels,bays,white,true);
  t.box(0,lo-.118,Z+.66,w+.044,.412,1.622,white);
  for(let j=0;j<=bays;j++){
   const x=j*dx-span/2;
   if(j%2&&j<bays)trim(t,x,mid,Z+.678,.204,rise,1.36,white);
   if(j===bays)continue;
   trim(t,x+dx*.548,mid,Z+.149,.085,rise,.205,grey);
   for(let k=0;k<levels;k++){
    const y=lo+k*dy;
    const paint=(k+j*3)%7;
    elevationPanel(t,x+dx*.169,y+.232,Z+.291,.589,dy-.326,paint<2?0xd9a263:paint===5?0xc6bfae:0x687c84);
    elevationPanel(t,x+dx*.698,y+1.776,Z+.301,.958,.689,paint<3?0x415b6a:0x587380)
   }
  }
  for(let k=1;k<=levels;k++)trim(t,0,lo+k*dy-.044,Z+1.22,span,.339,.27,white);
  for(let u of [-1,1]){
   t.box(u*(W-.603),mid,Z+.544,1.25,rise+.36,1.731,white);
   trim(t,u*(W-1.528),mid,-Z-.054,3.13,rise,.52,white);
   const r=setAxis(t,0,0,-u*PI/2),end=role==='end'&&u>0;
   // A high recessed strip on the 18-storey block and a different
   // projecting stair volume at the east corner of the low range.
   const inset=tall||end,cut=inset?d*.464:1.119;
   const gap=(d-cut)*.5;
   for(const q of [-1,1])t.box(u*(W+.367),mid,q*(cut+gap)*.5,1.071,rise+.168,gap+.043,white);
   if(inset){
    trim(r,0,mid,W+.094,.48,rise,.336,white);
    for(let k=1;k<levels;k++){
     trim(r,0,lo+k*dy,W+.179,cut+.1,.371,.675,white);
     trim(r,0,lo+k*dy-1.744,W+.134,cut+.1,.075,.377,grey)
    }
   }else{
    for(let k=0;k<levels;k++){
     trim(r,0,lo+(k+.133)*dy,W+.558,1.17,.927,.474,grey);
     if(role==='east'||role==='west')elevationPanel(r,-3.537,lo+(k+.581)*dy,W+.914,2.189,.379,dark)
    }
   }
   for(let k=1;k<levels;k++)for(let q of [-1,1])trim(r,q*(cut+gap)*.5,lo+k*dy+.177,W+.911,gap,.027,.032,0xc7cace)
  }
  // Opposite the balconies the rear wall presents alternating rows of
  // punched windows. Keep the openings narrow on the inner court.
  const rear=setAxis(t,0,0,PI);
  trim(t,0,mid,-Z-.024,w+.074,rise,.247,white);
  const count=Math.round((w-2.3)/1.57),step=(w-2.3)/count;
  for(let k=0;k<levels;k++){
   const y=lo+(k+.287)*dy;
   for(let j=0;j<count;j++){
    const x=step*(j-(count-1)*.5),slot=j%5;
    if(slot===4&&((k+1+j)%3===0||role==='west'&&k%3===0))continue;
    const paint=slot===4?0x718594:slot===1?0x586b76:0x415663;
    elevationPanel(rear,x,y,Z+.356,step*(slot===4?.29:.469),1.824,paint)
   }
   if(role==='west'&&k%3===0)trim(rear,0,y-.231,Z+.591,w*.64,.33,1.17,grey)
  }
  // Raised crowns with open service wells, two solar banks and exhaust caps.
  const crown=tall?3.436:role==='inner'?2.846:1.214;
  for(const q of [-1,1]){
   t.box(q*(W+.427),H+crown*.5-.197,.36,.982,crown+.681,d+2.04,white);
   t.box(0,H+crown*.5-.193,q*(Z+.481)+.361,w+1.279,crown+.654,1.23,white);
   trim(t,0,H+crown+.127,.35+q*(Z+.458),w+1.867,.147,1.364,grey)
  }
  t.block(role==='east'?-W+4.173:W-4.173,-1.12,6.845,d*.546,H,2.571,0,white,0xe7e8e4);
  if(role==='north'||role==='south'){
   solarRoof(t,-3.398,-1,H+.779,w-11.91,d*.497,Math.round((w-11)/1.91),4)
  }else if(role==='east'){
   for(let i=0;i<9;i++)for(let q of [-1,1]){
    const u=-W+9.65+i*(w-12.3)/8;
    t.box(u,H+.578,q*3.489,.64,1.17,.71,white);
    trim(t,u,H+1.19,q*3.489,.796,.135,.851,grey)
   }
  }else{
   for(let j=0;j<Math.min(8,bays-3);j++)roofUnit(t,-W+2.835+j*2.682,-1.23,H,2.381)
  }
  if(role==='east'||role==='inner'||role==='south'||tall){
   t.box(0,1.943,lobbyZ-.052,podium-.24,4.09,.239,0x566673);
   for(let i=0;i<=8;i++)trim(t,podium*.976*(i/8-.5),1.944,lobbyZ+.081,.088,4.18,.171,0x8b9999);
   t.box(0,3.724,lobbyZ+.153,podium+.17,.783,.408,role==='east'?grey:ochre);
   lobby(t,0,lobbyZ+.183,.025,6.756,3,0x687582,0x3c535d,3.07)
  }else if(role!=='west'&&role!=='end')lobby(t,0,lobbyZ+.232,.02,5.82,3,grey,0x344751,3.223)
 }
 slab(-36.2,-49.9,46.1,23.8,18);
 slab(31.6,-54.97,61.25,16.67,11,0,'north');
 slab(69.3,-36,49.59,15.86,11,-PI/2,'return');
 slab(29.3,16.04,55.18,16.11,12,0,'east');
 slab(-46.89,31.06,50.61,16.32,11,PI/2,'west');
 slab(-21.22,13.66,32.13,16.76,10,0,'inner');
 slab(-31.59,66.8,43.71,16.24,10,-.085,'south');
 slab(8.53,63.48,36.97,16.24,8,-.085,'end');
 // Ochre glass-fronted podium turns around the low eastern court. The
 // folded canopy at the opposite end connects the short return to the wing.
 function podium(p,h){
  s.mass(p,-1.124,h+1.124,0,0x34434c,0x8f928e);
  s.belt(p,p,h-.738,h+.199,ochre);
  for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length];
   const n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/1.98));
   line(s,a,b,h+.132,.356,0xf5af38,.264);
   line(s,a,b,h-.259,.883,ochre,.374);
   line(s,a,b,h-.751,.088,0x8e631c,.247);
   line(s,a,b,.169,.32,grey,.193);
   line(s,a,b,h-1.31,.069,0x172a31,.145);
   for(let j=0;j<n;j++){
    const x=lerp(a[0],b[0],j/n),z=lerp(a[1],b[1],j/n);
    const width=j===0?.321:.083;
    s.box(x,1.53,z,width,3.501,width,j===0?0xeb9325:dark)
   }
  }
 }
 podium([[39.55,31.12],[59.51,31.12],[59.51,17.68],[56.84,17.68],[56.84,12.27],[64.11,12.27],[65.16,25.67],[60.97,36.57],[39.55,36.57]],3.82);
 lobby(s,46.36,36.714,.014,5.56,3,0x526267,0x475d65,2.763);
 for(let j=0;j<5;j++)s.box(46.06+2.42*j,3.928,33.653,1.894,.322,1.447,0x797d7c);
 podium([[-39.51,21.78],[-22.17,21.78],[-22.17,25.69],[-33.69,25.69],[-38.71,30.35]],3.774);
 // Tall near side walls conceal the equipment at the recessed end bays.
 for(const [u,v,W,D] of [[-45,-36.99,1,2.94],[-28.2,24.716,7.27,.369],[57.29,13.38,1.34,2.61]]){
  s.box(u,1.924,v,W,4.146,D,ochre)
 }
 for(const [u,v,W,D] of [[-50,-9,17.12,5.85],[-18,49,19,5.14],[15,-17,13.47,12.086],[42,-18,12.27,11.34],[46.52,43.24,11.72,6.3],[14.72,49.61,11.82,5.07]]){
  const h0=height(...s.pt(u,v))-s.base;
  s.block(u,v,W,D,h0-.297,.446,0,0xb8b5ad,0x739747);
  for(let i of [-1,1]){
   const x=u+i*W*.286;
   planted.push([...s.pt(x,v+.35*i),36+Math.floor(Math.abs(u+i))%26,1,s.base+h0+.153])
  }
 }
 for(let j=0;j<4;j++)s.post(53.71+j*2.067,.484,38.15,.123,1.074,0x85868a)
}
function dormitorySEU(b,site){
 if(D.k!=='seu')return false;
 if(GardenHalls.court(b,site))return true;
 const frame=GardenHalls.axis(b);if(!frame)return false;
 const [a,w,d]=frame;
 GardenHalls.build(site(a),b,w,d,b.id>=1056927515&&b.id<=1056927518);return true
}
// The three residential gardens share a plan, but their stairwells, solar
// shading, parapets and roof profiles differ. Keep the measured footprints.
const GardenHalls=(()=>{
 let units=[],levels=[],labels=[];
 function axis(b){
  if(b.k!=='res'||!/^(梅园|桃园|橘园)/.test(b.n)||b.l!==6||b.p[0].length!==4)return;
  const p=b.p[0],edges=p.map(([x,z],i)=>{
   const [u,v]=p[(i+1)%4];return [Math.hypot(x-u,z-v),Math.atan2(v-z,u-x)]
  }).sort((a,b)=>b[0]-a[0]);
  if(edges[0][0]<27)return;
  // The balconies face the garden. The letters on the eastern pair
  // run in the opposite order at Mei Yuan and Tao Yuan.
  const reverse=/^梅园\d[BC]$/.test(b.n)||/^桃园\d[BD]$/.test(b.n)||
                b.id===1056927516||b.id===1056927518;
  return [(edges[0][1]+2.5*PI)%PI-PI/2+(reverse?PI:0),edges[0][0],edges[3][0]]
 }
 // Orange Garden has no mapped cross paths in the imported street set.
 // Follow the gaps between rows. The two spines stop at the lanes flanking
 // the dining hall, so the existing courtyard, delivery route and steps stay clear.
 function citrusPaths(runs){
  const join=(x,z,u,v,w=3.02,t=.035)=>runs.push([x,z,Math.atan2(v-z,u-x),Math.hypot(u-x,v-z),w,t]);
  const spine=p=>{
   for(let i=1;i<p.length;i++)join(...p[i-1],...p[i],3.74,i%2?.043:.032)
  };
  spine([[-728.65,219.51],[-727.7,289],[-719,336],[-718.2,370],[-716.51,398.37]]);
  spine([[-675.83,494.89],[-674.5,552],[-664.3,563],[-658.72,610.3],[-647,628],[-644.2,672],[-639.3,691],[-638.16,755.26]]);
  for(const p of [
   [-806.31,238.388,-728.5,234.4],[-728.1,232.1,-651.5,226.5],
   [-815.2,268.67,-727.85,265.56],[-727.85,265.56,-648.31,261.096],
   [-813.4,297.9,-646.51,292.16],[-808.65,330.1,-643.23,324.744],
   [-803.61,364.64,-718.4,358.97],[-718.4,358.97,-639.17,355.736],
   [-762.31,529.12,-586.14,521.064],[-753.91,563.51,-589.41,552.545],
   [-744.34,594.22,-586.37,582.925],[-735.87,624.83,-582.96,616.946],
   [-727.3,656.48,-579.88,647.866],[-718.17,689.12,-576.44,681.136],
   [-708.25,721.83,-572.86,714.51]
  ])join(...p)
 }
 // Terminate the short lobby branches at the nearest transverse path.
 // Use the actual footprint normal, including slightly rotated buildings.
 function doorPaths(d,runs){
  const cross=runs.map(([x,z,a,l,w])=>[x,z,x+Math.cos(a)*l,z+Math.sin(a)*l,w/2]);
  for(const [kind,w,p,flag] of d.roads){
   if(flag===1||kind!=='road'&&kind!=='walk')continue;
   for(let i=1;i<p.length;i++)cross.push([...p[i-1],...p[i],w/2+(kind==='road'?(w>=6.5?1.38:1.086):0)])
  }
  for(const b of d.b){
   const frame=axis(b);if(!frame)continue;
   const [a,,depth]=frame,c=Math.sin(a),s=-Math.cos(a),p=depth/2-.1;
   let end=p+23;
   for(const [x,z,u,v,r] of cross){
    if(b.x<Math.min(x,u)-12||b.x>Math.max(x,u)+12||Math.abs(b.z-z)>Math.abs(v-z)+36)continue;
    const X=x-b.x,Z=z-b.z,A=u-x,B=v-z,den=c*B-s*A;
    if(Math.abs(den)<.76*Math.hypot(A,B)||!den)continue;
    const t=(X*s-Z*c)/den,l=(X*B-Z*A)/den;
    if(t<0||t>1||l<=p||l>=end+r)continue;
    end=Math.min(end,l-r+.24)
   }
   const len=end<p+22?Math.max(2.99,end-p):5.43;
   runs.push([b.x+c*p,b.z+s*p,a-PI/2,len,4.34,.051])
  }
 }

 // Existing east and west returns of the student courts. Local +Z faces
 // the street. Use the way itself for both the size and the orientation.
 // Opposing returns and distance from each portal to its outside verge.
 // The middle of the lane follows both measured centres. Surface treatment
 // and the short links between courts are estimates, not new motor roads.
 const pairs=[
  [630136429,630136434,7.23,18.22],[630136431,630136433,7.50,15.31],
  [630136449,630136445,6.22,18.42],[630136456,630136459,6.33,15.48],
  [630136466,630136463,15.78,12.53],[630136472,630136475,11.24,9.70],
  [630136482,630136479,14.31,14.76],[630136489,630136492,10.13,9.67],
  [630141864,630141867,10.4,7.57],[630141873,630141870,10.4,8.66],
  [630141878,630141881,10.4,7.96],[630141884,630141908,9.10,19.47],
  [630141891,630141896,9.69,16.95],[630141900,630141904,10.08,14.32],
  [630141911,630141913,17.59,13.66],
  [1056927519,1056927521,38.67,15.37],[1056927520,1056927522,33.43,15.79]
 ];
 const west=new Set(pairs.map(p=>p[0])),east=new Set(pairs.map(p=>p[1]));
 const lanes=new WeakMap();
 function prepare(d){
  if(d.k!=='seu'||lanes.has(d))return;
  const runs=[],sites=new Map(d.b.map(b=>[b.id,b]));
  for(const [w,e,l,r] of pairs){
   const a=sites.get(w),b=sites.get(e);
   if(!a||!b)continue;
   const u=b.x-a.x,v=b.z-a.z,n=Math.hypot(u,v),angle=Math.atan2(v,u);
   const strip=(lo,hi)=>runs.push([a.x+lo*u/n,a.z+lo*v/n,angle,hi-lo,3.52]);
   if(w<1056927519)strip(-l,n+r);
   else{
    // Enclosed new lobbies only have an exterior approach.
    const depth=t=>Math.hypot(t.p[0][2][0]-t.p[0][1][0],t.p[0][2][1]-t.p[0][1][1])/2;
    strip(-l,-depth(a)+.11);strip(n+depth(b)-.11,n+r)
   }
  }
  // West edge of Plum Garden: collect all three portals along the wood.
  // Set the short east return back from the live T-junction.
  runs.push([454.68,420.55,1.5095,162.56,2.78],[454.7,421.715,-.04636,17.83,2.78]);
  citrusPaths(runs);
  runs.push([371.6,-412.1,-.291,55.46,3.16,.037]);
  doorPaths(d,runs);
  lanes.set(d,runs);
  // Move generated lawn trees off the stone, retaining the same population
  // and random sequence. Only run once, even on repeated campus changes.
  for(const [X,Z,a,len,w] of runs){
   const c=Math.cos(a),s=Math.sin(a),edge=w/2+.36;
   const U=X+len*c,V=Z+len*s,pad=edge+.5;
   const minX=Math.min(X,U)-pad,maxX=Math.max(X,U)+pad,minZ=Math.min(Z,V)-pad,maxZ=Math.max(Z,V)+pad;
   for(const t of d.trees){
    if(t[0]<minX||t[0]>maxX||t[1]<minZ||t[1]>maxZ)continue;
    const x=t[0]-X,z=t[1]-Z,l=c*x+s*z,h=c*z-s*x;
    if(l<-.21||l>len+.2||Math.abs(h)>edge)continue;
    const delta=Math.sign(h||1)*(edge+.86)-h;
    t[0]-=s*delta;t[1]+=c*delta
   }
  }
 }
 // The original Tao Yuan photographs show short-stay bicycle rows and
 // globe lights. Keep racks on the verge, away from doors and through lanes.
 let cycles=[];
 function furnish(k){
  const colors=[0x9ac0ca,0xd3d5cb,0x63869e,0xf5bf55,0x70bfc2,0xca7252,0x91bdae];
  for(const [i,[w,e]] of pairs.entries()){
   if(w>=1056927519)continue;
   const a=D.b.find(b=>b.id===w),b=D.b.find(b=>b.id===e);
   if(!a||!b)continue;
   const g=k.site(a.x,a.z,Math.atan2(b.z-a.z,b.x-a.x));
   const gaps=D.trees.filter(t=>t[0]>a.x+20&&t[0]<b.x-21&&Math.abs(t[1]-a.z)<32)
    .map(([x,z])=>[(x-a.x)*g.c+(z-a.z)*g.s,(z-a.z)*g.c-(x-a.x)*g.s]);
   for(const end of [-1,1]){
    const n=6+(i+end+3)%4,l=n*.812+.41,z=(i%3===1?end:-end)*3.23;
    const u=[17.52,13.12,21.59,10.04].map(off=>54.6+off*end)
     .find(x=>!gaps.some(([X,Z])=>Math.abs(X-x)<l/2+.71&&Math.abs(Z-z)<1.58));
    if(!u)continue;
    const h=k.y(g,u,z),p=0x535b59;
    k.ink(g,u,z,l+.27,2.43,'#88867d');
    k.pavement(g,u,z,l+.25,2.41,0xc7c2b7,.046);
    k.shadow.add(g,u,z,l-.5,1.12,.46,.45);
    const bar=z+Math.sign(z)*.746;
    g.box(u,h+.187,bar,l,.066,.089,p);
    for(const side of [-1,1]){
     const j=u+side*l*.473;
     g.box(j,h+.186,bar,.082,.413,.094,p);
     g.box(j,h+.106,bar,.128,.084,.562,p)
    }
    addShape(rectangle(u,z,l,1.86).map(p=>g.pt(...p)),g.base+h-.32,g.base+h+1.16);
    for(let j=0;j<n;j++){
     const t=i*11+j*3+end;
     const [x,y]=g.pt(u+.812*(j-(n-1)/2),z+.061*Math.sin(t));
     const r=.944+(j%3)*.023;
     cycles.push([x,height(x,y)+.052,y,r,r,r,colors[(t+7)%7],
      -g.angle-Math.sign(z)*PI/2+.139+.058*Math.cos(j+t)])
    }
    const pole=u+end*(l/2+.577);
    k.lamp(g,pole,z,3.4)
   }
  }
 }
 function parked(){
  if(cycles.length){
   // Reuse the same low-detail cycle geometry as the passing riders.
   tileRows(cycles,people.cycle.geometry,people.cycle.material,{max:72,span:72,cast:false});
   cycles=[]
  }
 }
 function paths(k){
  furnish(k);NortheastGate.fixtures(k,cycles);ValleyLayout.garden(k,cycles);
  for(const [x,z,a,l,w,h=.036] of lanes.get(D)||[]){
   const g=k.site(x,z,a);
   k.ink(g,l/2,0,l,w,'#bdb8aa');
   k.pavement(g,l/2,0,l,w-.38,0xe0dfd6,h,1.93);
   for(let side of [-1,1])k.pavement(g,l/2,(w-.19)*side/2,l,.19,0xadafa8,h,1.93)
  }
 }
 // Two low end bays set between the gables of 7 and 8. Footway
 // 267 crosses the south bay but ends at the northern one.
 function endBay(b,site){
  const [p,q,r]=b.p[0],a=Math.atan2(r[1]-q[1],r[0]-q[0]);
  const N=b.id===998738586,g=site(a+(N?0:PI));
  const w=Math.hypot(r[0]-q[0],r[1]-q[1]),d=Math.hypot(p[0]-q[0],p[1]-q[1]);
  const X=w/2,Z=d/2,W=(w-5.974)*.5,frame=0x475859,light=0xe9e3d6;
  Object.assign(b,{h:4.896,y:g.base+4.896,l:1,sourceLabel:'桃园宿舍端部连接体 · 门洞推定',
   sourceUrl:'https://jbjsc.seu.edu.cn/2012/0530/c18724a202534/page.htm'});
  for(const q of [-1,1]){
   const u=q*(X-W*.5);
   g.block(u,0,W,d,-1.663,5.114,1,0xe4ddd1,0xc1c0b9,1);
   g.box(u,3.623,0,W+.28,.241,d+.541,light);
   for(let j of [-1,1]){
    g.box(u,1.66,j*(Z+.049),W-.294,2.821,.086,frame);
    for(let k=-1;k<=1;k++)g.box(u+k*.705,1.71,j*(Z+.17),.085,2.928,.117,0xb9b8ac);
    g.box(u,2.683,j*(Z+.151),W-.293,.082,.118,light)
   }
   for(let j=-2;j<=2;j++){
    g.box(q*3.075,1.779,j*(Z-.179)*.5,.477,4.215,.54,light);
    g.box(q*3.075,.36,j*(Z-.179)*.5,.536,1.012,.592,0x867766)
   }
  }
  if(N){
   g.block(0,-1.02,6.132,d-2.168,-1.68,5.4,1,0xdbe1de,0xb8b8ab,1);
   lobby(g,0,Z-1.824,height(...g.pt(0,Z+.666))-g.base+.02,4.881,2,frame,0x415863,2.927)
  }
  // Short tiled roof and a band above the outer opening.
  const roof=rectangle(0,0,w+.867,d+.982),ridge=rectangle(0,0,w-2.993,.716);
  g.box(0,3.583,0,w+.372,.371,d+.687,light);
  g.belt(roof,ridge,3.765,4.804,0x426779);g.cap(ridge,4.804,0x567480);
  g.box(0,4.823,0,w-2.772,.16,.742,0x74919c);
  g.box(0,3.449,Z+.258,6.588,.831,.281,frame);
  for(let j=-2;j<=2;j++)g.box(0,3.393,j*2.86,5.79,.114,.201,light);
  labels.push([N?'桃园 8 舍':'桃园 7 舍',g,3.449,Z+.412]);
  return true
 }
 function court(b,site){
  const id=b.id;
  if(id===998738586||id===998738587)return endBay(b,site);
  if(!west.has(id)&&!east.has(id))return false;
  const [a,p,q]=b.p[0],angle=Math.atan2(p[1]-a[1],p[0]-a[0]);
  const t=site(angle+(Math.sin(angle)*(east.has(id)?1:-1)>0?PI:0));
  const w=Math.hypot(a[0]-p[0],a[1]-p[1]),d=Math.hypot(q[0]-p[0],q[1]-p[1]),z=d*.5;
  const modern=id>1056927518,plum=id>=630141864&&!modern;
  const steel=0x4b5e6b,white=modern?0xe8eaeb:plum?0xe6d9c2:0xebe6d8,gray=modern?0x515158:0x71685f;
  const trim=(x,y,z,w,h,d,c)=>t.f.box(...t.v(x,y,z),w,h,d,c,-t.angle);
  const url=modern?'2019/0902/c18325a284542':plum?'2012/0530/c18724a202533':'2012/0530/c18724a202534';
  const roof=modern?7.03:6.34;
  Object.assign(b,{l:modern?2:1,h:roof,y:t.base+roof,
   sourceLabel:(plum?'梅园':'桃园')+'宿舍连接体 · 层高估算',sourceUrl:'https://jbjsc.seu.edu.cn/'+url+'/page.htm'});
  if(modern){
   // Shallow two-storey return with a recessed strip of windows and red reveals.
   t.block(0,.79,w,d-1.59,-2.26,9.08,2,0xd6dee2,0x9ea8a6,2);
   t.box(0,6.797,.074,w+.146,.345,d+.319,white);
   t.box(0,6.969,0,w-.47,.153,d-.387,0x979b99);
   for(let k=1;k<6;k++)trim(0,7.059,d*(k/6-.5),w-.539,.051,.066,0xb3b8b3);
   t.box(0,3.337,z+.369,w+.23,.282,1.013,gray);
   t.box(0,3.154,z+.868,w+.27,.09,.133,0xbd492e);
   t.box(0,6.381,z+.15,w+.097,.873,.323,gray);
   for(let x of [-1,1])t.box(x*(w/2-1.064),3.66,z+.148,2.12,6.33,.476,gray);
   for(let j=-2;j<=2;j++){
    const X=(w-3.949)*j/4;
    trim(X,4.753,z+.207,.172,2.845,.231,steel);
    t.box(X,1.511,z+.121,.302,3.317,.438,0xc1492b)
   }
   lobby(t,0,z+.426,height(...t.pt(0,z+.774))-t.base+.096,4.11,2,gray,0x3f5261,2.789);
   // Gallery overlooking the open courtyard.
   t.box(0,3.364,-z+.662,w,.251,1.911,white);
   t.box(0,3.808,-z-.13,w,.703,.19,white);
   t.box(0,4.445,-z-.144,w,.061,.063,steel);
   for(let i=-5;i<=5;i++)trim(w*i/10,4.282,-z-.144,.042,.311,.053,steel);
   for(let k of [-1,1])t.box(k*(w/2-.333),2.786,-z+.192,.456,7.617,.523,white);
   t.box(0,6.523,-z,w+.139,.751,.26,white);
   // Parapet and small vent groups on the low roofs in the 2019 aerial.
   for(const q of [-1,1]){
    t.box(0,7.186,q*(z-.213),w,.39,.187,white);
    t.box(q*(w*.5-.11),7.17,0,.182,.36,d,gray)
   }
   for(let i=-1;i<=1;i++)for(let j of [-1,1]){
    const x=i*1.145+w*.124,v=j*1.182;
    t.box(x,7.364,v,.733,.706,.629,0x737676);
    t.box(x,7.728,v,.834,.162,.764,0xb3b6b2);
    trim(x,7.816,v,.55,.041,.472,0x384446)
   }
   if(west.has(id)){
    t.box(w*.368,4.711,z+.471,.813,2.401,.163,0xa92a22);
    t.sign('桃园',w*.368,4.91,z+.576,.777,.435,'#fff0bb')
   }
   return true
  }
  // A low tiled portal, with glazed bays on either side of a clear passage.
  const aisle=3.946,width=(w-aisle)/2;
  for(const k of [-1,1]){
   const u=(w+aisle)*k*.25;
   t.block(u,0,width,d,-2.714,6.472,1,0xbbcfdb,gray,2);
   for(const l of [-1,1]){
    const v=l*(z+.135);
    t.box(u,.072,v,width,.91,.337,gray);
    trim(u,3.348,v,width,.651,.296,gray);
    trim(u,1.383,v+l*.133,width,.106,.141,0xaec6bc);
    for(let j=-2;j<=2;j++)trim(u+j*(width-.371)/4,1.755,v,.101,3.612,.282,0x464a48);
    t.box(k*(aisle*.5+.136),1.728,v,.51,4.282,.627,gray);
    t.box(k*(w*.5-.356),1.68,v,.487,4.334,.63,white)
   }
  }
  t.box(0,3.951,0,w+.075,.731,d+.264,gray);
  t.box(0,4.305,0,w+.493,.149,d+.888,white);
  const hip=rectangle(0,0,w+.646,d+1.419),ridge=rectangle(0,0,w-.643,.531);
  t.belt(hip,ridge,4.367,6.293,plum?0x3f6667:0x416377);t.cap(ridge,6.298,0x6c8186);
  t.box(0,6.337,0,w-.483,.144,.582,0x536875);
  t.box(0,3.836,z+.427,8.138,.717,.209,0x395953);
  labels.push([plum?'梅 园':'桃 园',t,3.838,z+.548]);
  for(let i=-2;i<=2;i++)trim(0,3.632,1.598*i,aisle+.32,.19,.098,white);
  trim(0,3.562,0,.65,.055,4.683,0xefe4ba);
  addShape(rectangle(0,0,w,d*.747).map(p=>t.pt(...p)),t.base+4.303,t.base+5.653);
  return true
 }

 // Earlier halls with raised ends and side landings.
 function gardenDetail(s,gate,w,d,h,body,fl,bays,trim,y,plum){
  const white=plum?0xede9db:0xeae8de;
  const grey=plum?0xc1bbab:0xbcb9b0,frame=0x3c4d50;
  const ground=0x776e60,hall=7.46;
  const H=h+(plum?2.28:2.06);
  const z=d*.5+.579,u=w*.5+.492;
  const page=plum?'2012/0530/c18724a202533':'2012/0530/c18724a202534';
  s.b.sourceLabel=(plum?'梅园':'桃园')+'学生宿舍 · 东南大学基本建设处';
  s.b.sourceUrl='https://jbjsc.seu.edu.cn/'+page+'/page.htm';
  const name=s.b.n;
  const g=d*.5+2.88;
  gate.box(0,y+2.723,g-.097,4.019,.613,.127,0x344f47);
  labels.push([name,gate,y+2.705,g]);
  trim(0,fl*.452,0,w+.314,fl+1.002,d+.614,ground);
  trim(0,fl*.948,0,w+.417,.288,d+.831,0x817567);
  for(const q of [-1,1]){
   const X=(w*.5-hall*.5)*q;
   trim(X,fl*.377,0,hall+.851,fl+1.247,d+1.055,ground);
   trim(X,fl*.962,0,hall+.983,.245,d+1.254,grey);
   trim(q*u,H-.463,0,.349,.229,d+1.19,grey);
   for(const side of [-1,1]){
    trim(X,h-fl+.117,side*z,hall+.81,.323,.443,grey);
    trim(X,h-.061,side*z,hall+.974,.136,.522,white);
    trim(X+q*(hall*.45-.332),h*.561,side*(z+.059),.152,h*.84,.129,0xece6cf)
   }
   {
    const Z=q*(-1.72);
    for(let k=1;k<6;k++){
     const Y=(k+.493)*fl;
     trim(q*(u+.053),Y,Z,.152,2.267,1.176,frame);
     trim(q*(u+.142),Y-.043,Z,.091,1.955,.929,0x6a8189);
     trim(q*(u+.211),Y-.057,Z,.138,2.263,.086,grey);
     trim(q*(u+.19),Y+.522,Z,.087,.071,1.194,grey);
     if(k>=5)continue;
     trim(q*(u+.39),Y-1.197,Z,.852,.176,1.576,grey);
     levels.push([...s.v(q*(u+.803),Y-1.121,Z),1,1,1,0xffffff,-s.angle+(q<0?PI:0)])
    }
    trim(q*u,H-1.185,Z,.266,1.213,1.407,frame);
    trim(q*(u+.119),H-1.156,Z,.124,1.274,.092,white);
    trim(q*u,H-2.147,0,.272,.151,d+.925,grey)
   }
  }
  const X=body*.5,bay=body/bays;
  trim(0,h-.11,-z+.121,body+.187,.444,.592,white);
  trim(0,h-fl-.117,-z+.126,body+.118,.182,.602,grey);
  trim(0,h-fl+.031,z+.471,body+.123,.294,.654,grey);
  for(let k=0;k<bays;k++){
   const x=-X+bay*(k+.5);
   for(const q of [-1,1]){
    if(q<0&&Math.abs(x)<3.1)continue;
    trim(x,fl*.519,q*(d*.5+.344),bay*.571,1.656,.112,frame);
    trim(x,fl*.512,q*(d*.5+.424),.081,1.66,.117,grey)
   }
   // Narrow ribs bind the paired windows into four-storey vertical bays.
   trim(x,3.041*fl,-z+.317,.218,fl*3.89,.592,white);
   for(const j of [-1,1])trim(x+j*.277*bay,3.051*fl,-z+.303,.094,fl*3.923,.289,0x706d65);
   trim(x,h-.644,-z+.441,bay,.177,.51,white)
   if(k%2===0)trim(x-bay*.492,h*.516,z+.871,.084,h*.93,.166,white)
  }
 }
 // A six-storey range may face either way. Both sides of a court
 // still carry the PV racks on the south pitch. Use two ranks with
 // a narrow step between them as in the 2026 roof photograph.
 function solarBanks(s,x,width,edge,y,rise,z=0){
  const face=s.c<0?-1:1,run=edge-.55;
  const n=Math.max(5,Math.round(width/1.166)),dx=width/n;
  const cell=Math.min(2.54,(run-1.117)*.476);
  const lo=.55+(run-cell*2-.26)*.46;
  const corner=(u,v,lift)=>s.v(x+face*u,y+rise-(v-.55)*(rise-.043)/run+lift,z+face*v);
  const plate=(u,v,U,V,a,b,col)=>{
   s.tops.quad(corner(u,v,a),corner(u,V,b),corner(U,V,b),corner(U,v,a),col,1,1,s.i)
  };
  const half=width/2;
  for(let j=0;j<2;j++){
   const v=lo+j*(cell+.26),V=v+cell;
   plate(-half-.074,v-.059,half+.074,V+.056,.097,.036,0x939faa);
   for(let i=0;i<n;i++){
    const u=dx*i-half+.022;
    plate(u,v,u+dx-.044,V,.127,.068,[0x2f435e,0x304564,0x304061,0x354970][(i*3+j*13)%4])
   }
   plate(-half-.074,v-.064,half+.074,v+.033,.126,.131,0xa3aeb2);
   // Underside of the leading edge and a central bus ribbon.
   plate(-half,v+cell*.485,half,v+cell*.503,.115,.114,0x66738a);
   plate(-half,V,half,V+.029,.075,.009,0x243548)
  }
 }

 // The four newer rows at Tao Yuan have divided ridges. The final row
 // also steps down to a glazed common room between two pitched wings.
 // Keep the existing footprint, entrance slots and two low side returns.
 function modernRange(s,b,w,d){
  const shell=0xf0f0ec,base=0x55545b,tile=0x50789f,cap=0x9ea9ae,glass=0x435768;
  const z=d/2,X=w/2,level=3.122,H=level*6+.071,front=b.id===1056927518;
  const gap=front?17.155:.23;
  const mid=front?.058:b.id===1056927515?-w*.188:s.c>0?-w*.099:w*.112;
  const trim=(x,y,v,W,h,D,col)=>s.f.box(...s.v(x,y,v),W,h,D,col,-s.angle);
  const sideway=s.c>0?-1:1;
  Object.assign(b,{sourceLabel:'桃园 9–10 舍 · 东南大学基本建设处',sourceUrl:'https://jbjsc.seu.edu.cn/2019/0902/c18325a284542/page.htm'});
  const hip=(x,v,y,W,D,h,edge=0)=>{
   const e=(D+1.1)/2,low=rectangle(x,v,W+.619,e*2),top=rectangle(x,v,W-Math.min(D*.621,W*.633),1.1);
   s.box(x,y-.138,v,W+.486,.383,D+.894,0xfaf9f3);
   s.box(x,y+.001,v,W+.642,.102,D+1.127,cap);
   s.belt(low,top,y+.043,y+h,tile);s.cap(top,y+h,0x678593);
   trim(x,y+h+.034,v,top[1][0]-top[0][0]+.114,.14,1.185,0x93a3ab);
   if(edge)solarBanks(s,x-edge*1.117,W-11.531,e,y,h,v)
  };
  for(const side of [-1,1]){
   const L=side<0?-X:mid+gap/2,R=side<0?mid-gap/2:X,W=R-L,x=(L+R)/2;
   const bath=side===sideway,shift=bath?.496:0;
   s.block(x,shift,W,d,-2.31,level+2.319,0,base);
   s.block(x,shift,W,d,level,H-level,5,shell,0x999da1,1);
   hip(x,shift,H,W,d,1.377,side);
   const a=L+(side<0?3.965:.092),l=W-4.057;
   const bays=Math.max(4,Math.round(l/3.526)),bay=l/bays;
   const street=shift-z,patio=shift+z;
   trim(x,level-.031,street-.161,W,.241,.577,0x8e8888);
   trim(x,H-1.377,street-.141,W,2.24,.455,0xd5d6d5);
   trim(x,H-1.142,street-.364,W,.175,.222,shell);
   for(let i=0;i<=bays;i++){
    const u=a+i*bay;
    trim(u,(H+level)/2,street-.305,.26,H-level,.657,shell);
    if(i===bays)break;
    const c=u+bay/2;
    trim(c,(H+level)/2,street-.102,bay-.204,H-level,.366,i%4===1||i%4===2?0xc1c0ba:0xdedfdc);
    trim(c,1.497,street-.119,bay*.601,1.291,.267,glass);
    trim(c,H-.708,street-.403,bay-.554,.579,.089,0x2e3c44);
    for(let j=1;j<=5;j++){
     const y=(j+.533)*level;
     trim(c,y,street-.319,bay*.755,1.504,.162,glass);
     trim(c,y+.339,street-.431,bay*.773,.07,.113,0xced1cd);
     for(const k of [-1,1])trim(c+k*.129*bay,y,street-.436,.061,1.508,.126,0xc5c8c5);
     trim(c,y-.778,street-.395,bay*.831,.096,.444,0xf3f0e6)
    }
   }
   balconyRows(s,a+l/2,.057,patio,l-.283,H-.165,6,Math.max(4,Math.round(l/4.65)),shell);
   for(let i=0;i<bays;i++){
    const c=a+bay*(i+.5);
    trim(c,1.421,patio+.078,bay*.492,1.225,.19,glass);
    if(i%3===0){
     trim(c,H*.498,patio+.748,.212,H-.631,1.111,shell);
     for(let j=1;j<=5;j++)trim(c,(j+.185)*level,patio+.845,bay*1.088,.839,.588,0xa09e9b)
    }
   }
   // Stair tower: narrow dark lights, a blank return and a raised hip.
   const t=side*(X-2.233),v=shift+1.68;
   s.box(t,H*.54,v,4.703,H*1.093,d*.572,shell);
   s.box(t,level*.46,v,4.785,level*1.081,d*.583,base);
   hip(t,v,H+1.559,4.751,d*.605,1.11);
   const U=side*(X+.16),line=shift-d*.204;
   trim(U,H*.486,shift,.492,H+1.152,d+.181,shell);
   trim(U+side*.039,.831,shift,.567,4.634,d+.237,base);
   trim(U+side*.28,H*.51,line,.218,H,1.25,0x344658);
   trim(U+side*.352,H*.51,line-.06,.19,H,.071,0xb0b4b1);
   for(let j=1;j<6;j++){
    trim(U+side*.314,j*level,line,.229,.581,1.334,cap);
    trim(t,(j+.493)*level,street-.143,2.647,1.417,.354,glass);
    trim(t,(j+.49)*level,street-.34,.1,1.43,.147,shell);
    trim(t,(j+.513)*level,patio+.079,2.163,1.584,.452,glass)
   }
   trim(U+side*.37,H+1.082,v,.165,.784,2.831,0x354449);
   trim(U+side*.34,H-.087,shift,.182,.293,d+.94,shell);
   trim(t+side*2.366,H-1.048,v,.238,.146,d*.518,cap)
  }
  if(front){
   s.block(0,.2,gap+.244,d-.414,-2.46,17.514,0,0xaaa8a2,0x85837c);
   for(const k of [-1,1]){
    const v=.2+k*(z-.167);
    trim(0,1.53,v,gap,3.073,.349,0x364e5a);
    for(let i=-4;i<=4;i++)trim(i*gap/9,1.56,v+k*.241,.111,3.142,.174,0x9eacae);
    for(let j=1;j<=3;j++){
     trim(0,level*(j+.622),v,gap,1.894,.381,glass);
     for(let i=-6;i<=6;i++)trim(i*gap/13,level*(j+.622),v+k*.218,.107,1.928,.19,0xc7c7c4);
     trim(0,level*j+.557,v+k*.196,gap,1.279,.242,0xb6b2ac)
    }
    for(let i=-1;i<=1;i++)trim(i*gap/3.175,8.389,v+k*.257,.297,10.738,.444,0xe7e6e0);
    s.box(0,14.917,v,gap+.262,.52,.588,0xdcdcd6)
   }
   s.box(0,15.127,0,gap+.43,.292,d+.391,0xbab8af);
   for(let j=-2;j<=2;j++)trim(j*gap/5,15.318,0,.158,.097,d-.322,0x86847e);
   for(let j=-1;j<=1;j++)trim(0,15.352,j*d*.33,gap,.115,.181,0x8e887e)
  }
  const g=setAxis(s,0,0,PI),y=height(...g.pt(0,z+1.56))-g.base;
  g.box(0,y+1.178,z-.083,5.766,3.652,1.136,base);
  lobby(g,0,z+.464,y+.033,5.336,2,cap,0x3a505d,2.746);
  g.box(0,y+3.103,z+1.47,7.654,.286,2.831,shell);
  g.box(0,y+3.263,z+1.47,7.853,.1,2.94,cap);
  for(const k of [-1,1])g.box(k*3.586,y+1.257,z+2.493,.29,3.423,.295,0xb14332);
  g.box(0,y+2.692,z+2.775,4.058,.601,.143,0x385753);
  labels.push(['桃园 9–10 舍',g,y+2.681,z+2.898])
 }


 function build(s,b,w,d,modern){
  if(modern)return modernRange(s,b,w,d);
  const h=b.h,plum=b.n.startsWith('梅园'),citrus=b.n.startsWith('橘园');
  const plaster=citrus?0xe6decb:plum?0xf2f1e9:0xf3f2ea;
  const beam=citrus?0xaea498:0xd1cabe;
  const tile=citrus?0x486577:plum?0x477b7c:0x4c7696;
  const base=citrus?0x847867:0x857f76;
  const glass=0x47616c,shade=0x4d5758,white=0xf6f1e7;
  const body=w-14.92,wing=(w-body)/2,fl=h/6;
  const trim=(x,y,z,W,H,D,c)=>{const [a,b,f]=s.v(x,y,z);s.f.box(a,b,f,W,H,D,c,-s.angle)};
  const eave=(x,z,y,W,D,H)=>{
   const lower=rectangle(x,z,W+1.05,D+1.03),upper=rectangle(x,z,Math.max(1.01,W-D*.66),1.1);
   s.box(x,y-.329,z,W+.986,.418,D+.972,plaster);
   s.box(x,y-.041,z,W+1.117,.191,D+1.1,beam);
   s.belt(lower,upper,y+.043,y+H,tile);
   s.cap(upper,y+H,0x61818a);
   s.box(x,y+H+.04,z,Math.max(1.122,W-D*.66)+.121,.177,1.142,0x7e8e8b)
  };
  s.block(0,0,w,d,-2.24,2.349,0,base,null);
  s.block(0,0,w,d,.079,h-.076,6,plaster,0xa7afa9,citrus?0:1);
  trim(0,citrus?-.806:.341,0,w+.225,citrus?3.015:.721,d+.336,base);
  eave(0,0,h+.364,w+.618,d+1.13,1.978);
  // Aerials resolve the south banks of the paired blocks and the
  // west run of Ju Yuan. Leave the shaded northern roofs uncertain.
  if(!citrus||/^橘园(?:[1-4][A-D]|[5-8]舍)$/.test(b.n))
   solarBanks(s,0,body-2.46,d*.5+1.08,h+.364,1.978);
  for(let q of [-1,1]){
   const x=q*(body+wing)*.5,X=q*(w/2+.41),Z=d*.5+.516;
   const H=h+(plum?2.28:citrus?1.59:2.06);
   // Tall end of the stair tower with an overhanging cap.
   s.box(x,H/2-.777,0,wing+.741,H+1.653,d+.889,plaster);
   s.box(x,citrus?-.141:.801,0,wing+.82,citrus?3.719:1.835,d+.963,base);
   eave(x,0,H+.138,wing+.759,d+.9,1.51);
   for(let j of [-1,1]){
    const mid=x+q*(citrus?.735:.229),V=j*Z;
    trim(x,H-2.563,V,wing+.911,.214,.446,beam);
    trim(x,H-.822,V,wing+.857,.146,.348,beam);
    {
     trim(mid,H-.99,V,1.299,.962,.196,glass);
     trim(mid,H-.99,V+j*.107,.079,1.041,.106,0xbfc8bf)
    }
    for(let k=0;k<6;k++){
     const y=(k+.525)*fl,W=2.712;
     trim(mid,y,V,W,citrus?1.714:1.48,.201,glass);
     trim(mid-.48*q,y,V+j*.128,.078,1.38,.109,0xd9d8ca);
     trim(mid+.366*q,y,V+j*.128,.066,1.38,.109,0xd0cebf);
     trim(mid,y-.78,V+j*.182,W+.23,.112,.514,beam)
    }
   }
   // A quiet solid return, stair lights and slits facing the cross street.
   trim(X,H*.511,0,.177,H-.068,.946,beam);
   trim(X,H-1.34,0,.316,.14,d+.852,beam);
   for(let k=0;k<6;k++){
    const y=(k+.51)*fl,z=q*(citrus?1.86:-1.72);
    trim(X,y,z,.176,1.395,1.118,glass);
    trim(X+.097*q,y+.757,z,.499,.122,1.388,beam);
    trim(X+.073*q,y+.234,z,.241,.061,1.205,0xa9b3af);
    trim(X,y,-z*1.858,.212,.607,.917,0x4f6167)
   }
   // A continuous lower plinth and dark gray reveal at each cornice.
   trim(0,h-.861,q*(d/2+.214),body,.137,.565,0x847f72);
   trim(0,2.853,q*(d/2+.251),body,.185,.739,beam)
  }
  const bays=Math.max(6,Math.round(body/4.979));
  const south=d/2,north=-d/2;
  balconyRows(s,0,.14,south,body-.22,h-.184,6,bays,plaster);
  for(let j=0;j<=bays;j++){
   const x=body*(j/bays-.5);
   trim(x,h*.505,north-.174,.423,h,.62,plaster);
   if(j===bays)break;
   const u=x+body/(2*bays);
   if(j%2===0||citrus){
    for(let i=1;i<6;i++){
     const [X,Y,Z]=s.v(u+body*.313/bays,i*fl+.889,north-.103);
     units.push([X,Y,Z,1,1,1,(i+j)%4===0?0xe0dbce:0xf1ece1,PI-s.angle])
    }
   }
  }
  for(let i=1;i<=6;i++){
   const y=i*fl;
   trim(0,y,north-.189,body,.34,.64,i===6?beam:plaster);
   trim(0,y-.171,north-.32,body,.114,.361,beam)
  }
  // A small sheltered public entrance (rooms are exterior-only).
  const gate=setAxis(s,0,0,PI),y=height(...gate.pt(0,d/2+2))-gate.base;
  lobby(gate,0,d*.5+.584,y+.069,5.261,2,beam,0x3a505d,2.8);
  gate.box(0,y+3.048,d*.5+1.5,7.422,.266,2.617,plaster);
  gate.box(0,y+3.223,d*.5+1.5,7.552,.146,2.784,tile);
  for(let j of [-1,1])gate.box(j*3.422,y+1.33,d*.5+2.474,.404,3.245,.414,beam);
  gate.box(0,y+2.781,d*.5+2.741,4.39,.359,.089,0x536d68);
  if(citrus)citrusDetail(s,gate,w,d,h,bays,body,fl,trim,y);
  else gardenDetail(s,gate,w,d,h,body,fl,bays,trim,y,plum)
 }
 // The narrow landings, roof steps and service pipes distinguish the
 // orange garden from the later residential groups across the campus.
 function citrusDetail(s,gate,w,d,h,bays,body,fl,trim,y){
  const pale=0xe5dac2,plinth=0xb2a891,tile=0x556976,frame=0x3c4c53;
  const H=h+1.59,top=H-2.47;
  s.b.sourceLabel='橘园学生宿舍 · 东南大学基本建设处';
  s.b.sourceUrl='https://jbjsc.seu.edu.cn/2012/0530/c7402a68832/page.htm';
  for(const q of [-1,1]){
   const X=q*(w/2+.433),z=1.86*q;
   // A very shallow gable recess with metal landings at the intermediate levels.
   trim(X,top*.5,z,.194,top-.25,1.618,0xd2cbb9);
   for(const side of [-1,1]){
    trim(X+.056*q,top*.51,z+side*.858,.223,top,.146,pale);
    const U=q*(body*.5+.059),V=side*(d*.5+.695);
    trim(U,H*.5,V,.157,H-.376,.164,0xccc8b7);
    trim(U+q*.118,H*.5,V,.051,H-.356,.074,0x827f74);
    trim(X,top+.038,side*d*.25,.362,.182,d*.5+.536,plinth);
    trim(X,H-.391,side*d*.25,.588,.211,d*.5+.846,pale);
    trim(X,top+1.216,side*1.75,.18,1.48,1.086,frame);
    trim(X+q*.087,top+1.216,side*1.75,.099,1.48,.071,0xc6c2ac);
    trim(q*(w*.5-2.841),H-1.268,V,5.647,1.524,.17,0xd4cbb8);
    trim(q*(w*.5-3.473),H-1.268,V+side*.102,1.772,1.448,.172,frame);
    trim(q*(w*.5-3.473),H-1.268,V+side*.198,.094,1.461,.066,plinth);
    trim(q*(w*.5-3.414),top-.551,V+.113*side,1.97,.121,.462,plinth)
   }
   for(let k=0;k<6;k++){
    const v=(k+.505)*fl;
    trim(X+q*.103,v,z,.168,2.164,1.122,frame);
    trim(X+q*.191,v-.116,z,.076,1.653,1.007,0x607785);
    trim(X+q*.222,v,z,.088,2.153,.072,plinth);
    trim(X+q*.22,v+.536,z,.081,.066,1.136,plinth);
    trim(X,v+.411,-z*1.858,.221,.378,.907,0x4e5a60);
    for(let side of [-1,1])trim(X,v+1.436,side*d*.25,.183,.047,d*.5+.819,0xaaa391);
    if(k===0||k===5)continue;
    trim(X+q*.486,v-1.114,z,.952,.157,1.597,plinth);
    const [a,b,c]=s.v(X+.921*q,v-1.037,z);
    levels.push([a,b,c,1,1,1,0xffffff,-s.angle+(q===-1?PI:0)])
   }
   const D=d*.5+.713;
   if(q===1)for(let j=0;j<=bays;j++){
    const x=body*(j/bays-.5);
    trim(x,h-fl*.511,-D+.284,.262,fl-.19,.328,pale);
    if(j===bays)continue;
    const u=x+body/(bays*2);
    trim(u,h*.535,-D+.425,.117,h*.911,.349,plinth);
    trim(u,h*.523,-D+.327,.17,h*.923,.171,pale);
    if(j%2===1){
     trim(x+.28,h*.51,D+.488,.136,h-.78,.166,0xccc5b4);
     trim(x+.28,h*.516,-D+.147,.098,h-.666,.115,0xcdc7b6)
    }
   }
   trim(0,h-fl+.18,q*(D-.439),body+.196,.41,.692,pale);
   trim(0,h-fl-.088,q*(D-.361),body+.347,.104,.714,plinth);
   trim(0,h-.196,q*(D-.311),body+.406,.243,.857,pale);
   trim(0,h+.323,q*(D+.317),w+.943,.118,.187,tile);
   // Paired ridges return from the eave to the raised caps of the end rooms.
   for(let side of [-1,1]){
    const U=q*(w*.5-3.724);
    brace(s,[U+4.64*q,H+.226,side*(d*.5+.935)],[U+.54*q,H+1.682,.556*side],.083,0x73838b,5)
   }
  }
  gate.box(0,y+2.755,d*.5+2.804,4.03,.668,.138,0x355b56);
  gate.box(0,y+3.251,d*.5+2.799,7.696,.081,.283,0xa19680);
  for(let q of [-1,1]){
   gate.box(q*3.399,y+.333,d*.5+2.461,.521,.861,.548,0x8b8173);
   gate.box(q*2.741,y+2.718,d*.5+2.567,.605,.167,.363,0xf3eccf)
  }
  labels.push([s.b.n,gate,y+2.751,d*.5+2.885])
 }
 // One small atlas for every block number, shared by the three residential gardens.
 function numberPlates(){
  const rows=Math.ceil(labels.length/4),ctx=canvas(1024,rows*48),face=new Batch();
  ctx.fillStyle='#315b56';ctx.fillRect(0,0,1024,rows*48);
  ctx.font='bold 32px "Microsoft YaHei UI",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff9e8';
  labels.forEach(([name,g,y,z],k)=>{
   const col=k%4,row=Math.floor(k/4),x=col*256,r=row*48;
   ctx.fillText(name,x+128,r+25,219);
   for(const sign of [-1,1])ctx.fillRect(x+128+sign*105-9,r+24,18,1.65);
   const u=(x+1)/1024,U=(x+255)/1024,v=1-(r+47)/(rows*48),V=1-(r+1)/(rows*48);
   const [a,b,c,d]=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>g.v(i*1.843,y+j*.32,z));
   face.tri(a,b,c,0xffffff,[u,v,U,v,U,V]);face.tri(a,c,d,0xffffff,[u,v,U,V,u,V])
  });
  face.build(new T.MeshBasicMaterial({map:texture(ctx)}),false,false);labels=[]
 }
 function finish(){
  if(labels.length)numberPlates();
  if(levels.length){
   const rails=new ModelParts(),metal=0x575f65;
   for(const v of [-1,1]){
    rails.cuboid(0,.493,v*.717,.068,1.017,.058,metal);
    rails.cuboid(-.351,1.005,v*.717,.761,.056,.065,metal)
   }
   rails.cuboid(0,.492,0,.047,1.016,.057,metal);
   for(let i=1;i<=4;i++)rails.cuboid(.014,.248*i,0,.058,i===4?.069:.041,1.48,metal);
   tileRows(levels,rails.geometry(),new T.MeshLambertMaterial({vertexColors:true}),{max:89,span:79,cast:false});levels=[]
  }
  if(!units.length)return;
  const g=new ModelParts(),gray=0x8f999b;
  g.cuboid(0,0,.29,.811,.545,.512,0xefeee8);
  g.cuboid(-.097,0,.552,.516,.413,.046,gray);
  for(let i=-2;i<=2;i++)g.cuboid(-.098,i*.077,.58,.492,.018,.028,0xdadcd7);
  g.cuboid(.28,.04,.55,.133,.054,.03,0x79929c);
  g.cuboid(0,-.314,.244,1.004,.086,.715,gray);
  const mat=new T.MeshLambertMaterial({vertexColors:true});
  tileRows(units,g.geometry(),mat,{max:105,span:84,cast:false});units=[]
 }
 // The 2022 aerial looks down the red paths between two paired
 // blocks. Space the trees either side of the transverse route.
 // Use the actual landing centres, not a cardinal grid.
 function shade(add){
  for(const [w,e] of pairs){
   if(w>=1056927519)continue;
   const a=D.b.find(b=>b.id===w),b=D.b.find(b=>b.id===e);
   if(!a||!b)continue;
   const len=Math.hypot(b.x-a.x,b.z-a.z),c=(b.x-a.x)/len,s=(b.z-a.z)/len;
   const put=(u,v,size)=>{
    const x=a.x+c*u-s*v,z=a.z+s*u+c*v;
    if(D.trees.some(([X,Z])=>Math.abs(X-x)<3.62&&Math.abs(Z-z)<3.62))return;
    add(x,z,size,1)
   };
   for(const k of [-1,1]){
    for(let i=0;i<5;i++)put(len/2+k*(12.886+i*7.694),3.866*(i%2?1:-1),109+(w+i*7)%22);
    for(let i=0;i<6;i++){
     if(i===3)continue;
     put(len/2+k*(8.913+i*7.482),26.467+(i%2)*.461,114+(w+i*13)%23)
    }
   }
  }
 }
 return {build,court,finish,prepare,paths,axis,parked,shade,reset(){units=[];levels=[];labels=[];cycles=[]}}
})();
