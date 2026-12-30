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
 const white=0xf0f1f3,grey=0xb4bcbf,ochre=0xf7a52c,dark=0x354650,glass=0x657b88;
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
  // Two balcony doors to a bay, a sun-yellow divider and a tall grey
  // equipment screen. Bake the large shapes into the elevation too,
  // since the individual rails disappear well before the building does.
  const span=w-2.09,pairs=tall?6:role==='return'||role==='east'?7:Math.round(span/7.42);
  const bays=pairs*2,dx=span/bays;
  balconyRows(t,0,lo,Z,span,rise,levels,bays,white,true);
  t.box(0,lo-.118,Z+.66,w+.044,.412,1.622,white);
  for(let j=0;j<=bays;j++){
   const x=j*dx-span/2;
   if(j%2)trim(t,x,mid,Z+.683,.177,rise,1.49,white);
   if(j===bays)continue;
   const even=j%2===0,screen=x+(even?.892:.108)*dx,sign=even?1:-1;
   trim(t,screen,mid,Z+.216,.187,rise,.256,grey);
   for(let k=0;k<levels;k++){
    const y=lo+k*dy,v=dx*.229;
    const tint=(j+k*5)%6;
    elevationPanel(t,x+dx*.5,y+.116,Z+.235,dx-.086,dy-.201,tint===2?0x475c6d:tint===5?0x213744:0x334551);
    elevationPanel(t,x+dx*.5,y+.141,Z+.26,dx-.095,dy*.434,0xb3bec1);
    elevationPanel(t,screen,y+.089,Z+1.381,v,dy-.17,0x939fa8);
    if(!even){
     elevationPanel(t,x+dx*.932,y+.117,Z+1.31,.343,dy-.184,0xffb644);
     trim(t,x+dx*.931,y+dy*.51,Z+.948,.234,dy-.214,.754,0xef9f38)
    }
    if(quality){
     for(let r=0;r<6;r++)trim(t,screen,y+.409+r*(dy-.686)/5,Z+1.422,v,.041,.116,0x5f6c74);
     trim(t,screen-sign*v*.537,y+dy*.5,Z+1.431,.063,dy-.112,.203,white)
    }
   }
  }
  for(let k=1;k<=levels;k++){
   const y=lo+k*dy;
   trim(t,0,y-.044,Z+1.274,span,.361,.375,white);
   elevationPanel(t,0,y-.182,Z+1.469,span,.328,white);
   trim(t,0,y-.238,Z+1.327,span,.039,.226,0xb9c2c6)
  }

  for(let u of [-1,1]){
   t.box(u*(W-.603),mid,Z+.544,1.25,rise+.36,1.731,white);
   trim(t,u*(W-1.528),mid,-Z-.054,3.13,rise,.52,white);
   const r=setAxis(t,0,0,-u*PI/2),end=role==='end'&&u>0;
   // A high recessed strip on the 18-storey block and a different
   // projecting stair volume at the east corner of the low range.
   const cut=tall?d*.627:end?d*.464:1.119;
   const gap=(d-cut)*.5;
   for(const q of [-1,1])t.box(u*(W+(tall?1.414:.367)),mid,q*(cut+gap)*.5,tall?3.114:1.071,rise+.168,gap+.043,white);
   if(tall){
    trim(t,u*(W+1.27),mid,Z+.519,3.394,rise+.358,1.61,white);
    const begin=-u*cut*.145;
    const span=cut*.53;
    for(let k=0;k<levels;k++){
     const y=lo+k*dy;
     elevationPanel(r,0,y,W+.237,cut+.165,dy,0x768491);
     elevationPanel(r,begin,y+.071,W+.462,span,dy-.142,0x354756);
     for(let j=0;j<3;j++){
      const X=begin+(j-1)*span/3;
      elevationPanel(r,X,y+.117,W+.524,span*.311,1.25,0xafbbc0);
      trim(r,X,y+.647,W+.877,span*.317,1.167,.108,0xb4bcbf)
     }
     elevationPanel(r,-begin*2.667,y+.176,W+.604,1.121,dy-.26,0x394959);
     trim(r,-begin*2.667,y+.442,W+.702,1.21,.526,.348,grey);
     trim(r,begin,y+.053,W+.56,span+.198,.301,1.23,white);
     if(k%2===0){
      elevationPanel(r,u*(Z-.954),y+.758,W+3.016,.93,1.415,0x9ca9af);
      for(let j=0;j<4;j++)trim(r,u*(Z-.954),y+.911+j*.334,W+3.072,.913,.078,.109,0xcbcfd1)
     }
    }
    for(let j=0;j<=3;j++)trim(r,begin+(j/3-.5)*span,mid,W+.707,.189,rise,1.012,white);
    for(let q of [-1,1]){
     trim(r,begin+q*(span*.5+.77),mid,W+.863,1.407,rise,1.641,white)
    }
    trim(r,begin-u*(span*.5+1.98),mid,W+1.46,1.219,rise,2.85,white)
   }
   if(role==='east'||role==='return'||tall){
    const l=tall?1.823:1.41;
    for(let k=0;k<levels;k++)if(k%2===0){
     const X=u*(W-.617),Y=lo+(k+.5)*dy;
     elevationPanel(t,X,Y-l/2,Z+1.435,.601,l,0x86919b);
     for(let j=-2;j<=2;j++)trim(t,X,Y+j*.224,Z+1.476,.614,.042,.069,grey)
    }
   }
   if(end){
    // Deep oblong cut-out in the head of the tall block. Secondary
    // panes are set back from the projecting white end walls.
    for(let k=0;k<levels;k++){
     const y=lo+k*dy;
     elevationPanel(r,0,y+.187,W+.185,cut,dy-.29,0x344655);
     for(let h of [.526,1.02])trim(r,0,y+h,W+.639,cut+.116,.058,.151,dark);
     trim(r,0,y+.091,W+.578,cut+.097,.372,.984,white);
     for(let v=0;v<5;v++)trim(r,cut*(v/5-.4),y+.645,W+.626,.057,.971,.1,grey)
    }
    for(let side of [-1,1])trim(r,side*cut*.256,mid,W+.447,.221,rise,.714,white);
   }else if(tall){
    continue
   }else if(role==='return'){
    for(let k=0;k<levels;k++){
     const y=lo+k*dy;
     for(let j=0;j<3;j++){
      const x=-d*.306+1.636*j;
      elevationPanel(r,x,y+.451,W+.939,j===2?1.433:.684,1.976,0x314351);
      trim(r,x,y+1.717,W+.965,j===2?1.439:.687,.065,.109,grey)
     }
    }
   }else{
    for(let k=0;k<levels;k++){
     const y=lo+k*dy;
     elevationPanel(r,0,y+.089,W+.278,cut,dy-.128,0x445969);
     trim(r,0,y+.227,W+.58,1.236,.457,.74,grey);
     trim(r,0,y+1.234,W+.562,1.168,.089,.26,0x95a2a7);
     if(role==='east'||role==='west')elevationPanel(r,-3.537,y+dy*.62,W+.94,2.189,.307,dark)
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
  const crown=tall?4.193:role==='inner'?2.67:1.627;
  for(const q of [-1,1]){
   t.box(q*(W+(tall?1.401:.427)),H+crown*.5-.197,.36,tall?3.352:.982,crown+.681,d+2.04,white);
   if(tall)trim(t,q*(W+1.538),H+crown+.157,.36,3.318,.137,d+1.981,grey);
   t.box(0,H+crown*.5-.193,q*(Z+.481)+.361,w+1.279,crown+.654,1.23,white);
   trim(t,0,H+crown+.127,.35+q*(Z+.458),w+1.867,.147,1.364,grey)
  }
  t.block(role==='east'?-W+4.173:W-4.173,-1.12,6.845,d*.546,H,2.571,0,white,0xe7e8e4);
  if(tall){
   solarRoof(t,-3.53,-2.29,H+3.958,w-13.62,4.273,17,3);
   for(let j=0;j<6;j++)trim(t,-W+9.11+j*4.675,H+2.131,4.761,.9,4.668,.9,grey)
  }else if(role==='north'||role==='south'){
   solarRoof(t,-3.398,-1,H+.779,w-11.91,d*.497,Math.round((w-11)/1.91),4)
  }else if(role==='east'){
   for(let i=0;i<9;i++)for(let q of [-1,1]){
    const u=-W+9.65+i*(w-12.3)/8;
    t.box(u,H+.949,q*3.489,.64,1.858,.71,white);
    trim(t,u,H+1.928,q*3.489,.796,.135,.851,grey)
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
   for(let v=0;v<n;v++){
    const x=(v+.5)/n,angle=Math.atan2(b[1]-a[1],b[0]-a[0]),depth=.112;
    const p=lerp(a[0],b[0],x),r=lerp(a[1],b[1],x);
    const width=Math.hypot(a[0]-b[0],a[1]-b[1])/n;
    s.f.box(...s.v(p,1.604,r),width-.113,2.746,depth,v%3===0?0x46585c:0x35464c,-s.angle-angle)
   }
   // Segmented fascia and the recessed dark-grey reveal beneath it.
   line(s,a,b,h-.964,.134,0x424345,.291);
   for(let j=0;j<n;j++){
    const x=lerp(a[0],b[0],j/n),z=lerp(a[1],b[1],j/n);
    const width=j===0?.332:.103;
    s.box(x,1.539,z,width,3.444,width,j===0?0xeb9325:0x596468);
    if(j%2===0)s.f.box(...s.v(x,h-.144,z),.034,.814,.391,0xb9781c,-s.angle-Math.atan2(b[1]-a[1],b[0]-a[0]))
   }
  }
 }
 for(let k=0;k<3;k++){
  const x=41.664+k*2.11;
  s.box(x,1.455,36.733,.147,3.33,.148,ochre)
 }
 podium([[39.55,31.12],[59.51,31.12],[59.51,17.68],[56.84,17.68],[56.84,12.27],[64.11,12.27],[65.16,25.67],[60.97,36.57],[39.55,36.57]],3.82);
 lobby(s,46.36,36.714,.014,5.56,3,0x526267,0x475d65,2.763);
 for(let j=0;j<5;j++){
  const x=41.179+2.024*j;
  s.box(x,4.239,32.392,1.848,.921,1.546,0xb1b5b4);
  trim(s,x,4.718,32.396,1.615,.194,1.428,0x717b7e);
  trim(s,x,4.239,33.211,1.776,.712,.137,0x8a9393)
 }
 for(let [a,b] of [[[39.55,31.17],[57.91,31.17]],[[58.14,31.27],[60.06,22.9]],[[60.06,22.9],[60.06,17.417]]])
  line(s,a,b,4.317,.896,0xe3e3dc,.279);
 for(let [x,z] of [[63.23,28.79],[61.99,31.555],[60.009,34.371]]){
  s.box(x,1.637,z,1.741,3.374,1.154,ochre,-1.12)
 }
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
 let units=[],levels=[],labels=[],louvers=[];
 function axis(b){
  if(b.k!=='res'||!/^(梅园|桃园|橘园)/.test(b.n)||b.l!==6||b.p[0].length!==4)return;
  const p=b.p[0],edges=p.map(([x,z],i)=>{
   const [u,v]=p[(i+1)%4];return [Math.hypot(x-u,z-v),Math.atan2(v-z,u-x)]
  }).sort((a,b)=>b[0]-a[0]);
  if(edges[0][0]<27)return;
  // The balconies face the garden. The letters on the eastern pair
  // run in the opposite order at Mei Yuan and Tao Yuan.
  const reverse=/^梅园\d[BC]$/.test(b.n)||/^桃园\d[BD]$/.test(b.n)||
                b.id>=1056927515&&b.id<=1056927518;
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
 const portals=new WeakMap();
 function portal(x,z){
  if(x<340||x>803||z< -595||z>618)return false;
  if(Math.abs(x-404.7)<17&&Math.abs(z+403.9)<18){
   const u=(x-404.7)*.95795-(z+403.9)*.28694;
   const v=(x-404.7)*.28694+(z+403.9)*.95795;
   if(Math.abs(u)<9.84&&v>6.381&&v<15.93)return true
  }
  const points=portals.get(D);if(!points)return false;
  for(const [u,v,c,r] of points){
   const along=(x-u)*c+(z-v)*r;
   if(along>4.26&&along<(v>0&&u<490?37.28:31.19)&&Math.abs((z-v)*c-(x-u)*r)<5.58)return true
  }
  return false
 }
 const lanes=new WeakMap();
 function prepare(d){
  if(d.k!=='seu'||lanes.has(d))return;
  const entries=[],runs=[],sites=new Map(d.b.map(b=>[b.id,b]));
  portals.set(d,entries);
  for(const [w,e,l,r] of pairs){
   const a=sites.get(w),b=sites.get(e);
   if(!a||!b)continue;
   const u=b.x-a.x,v=b.z-a.z,n=Math.hypot(u,v),angle=Math.atan2(v,u);
   entries.push([a.x,a.z,-u/n,-v/n],[b.x,b.z,u/n,v/n]);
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
  // Forecourt of the 9–10 halls. Keep both rows behind the pavement.
  const b=D.b.find(p=>p.id===1056927518);
  if(b){
   const s=k.site(b.x,b.z,axis(b)[0]+PI);
   k.ink(s,0,10.791,19.36,9.118,'#b8b4aa');
   k.pavement(s,0,10.751,19.011,8.912,0xbdb8b0,.072,2.16);
   k.pavement(s,0,7.193,15.196,3.578,0xd9d7d0,.083,1.837);
   for(let q of [-1,1]){
    k.pavement(s,q*26.27,10.422,33.745,5.732,0xc2b7ad,.062,2.312);
    k.pavement(s,q*27.81,11.281,31.924,2.797,0xa16752,.078,2.559);
    for(let i=0;i<32;i++){
     const u=q*(12.395+i*.963),v=11.328+.122*Math.cos(i);
     const [x,z]=s.pt(u,v),r=.921+.043*(i%3);
     cycles.push([x,height(x,z)+.091,z,r,r,r,colors[(i+q+2)%7],-s.angle-q*PI/2+.176+.061*Math.cos(i)])
    }
    for(let j of [19.858,35.274]){
     k.shadow.add(s,q*j,11.318,15.621,1.783,.439,.472);
     addShape(rectangle(q*j,11.304,15.497,1.984).map(p=>s.pt(...p)),s.base-.64,s.base+1.224)
    }
   }
  }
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
  // The porch has a high glazed centre. Keep the wide central aisle
  // clear for walkers rather than laying a collision block across it.
  for(let q of [-1,1]){
   trim(q*1.759,1.664,z+.237,.081,3.351,.148,steel);
   trim(q*(aisle/2+1.531),1.691,z+.299,2.658,.083,.158,0x9ca8a8);
   trim(q*(aisle/2+2.938),1.773,z+.25,1.693,3.85,.544,gray);
   trim(q*(w/2-.834),1.792,z+.344,1.585,3.945,.438,gray);
   trim(q*(w/2-1.449),2.647,z+.619,1.271,.442,.183,0x384041)
  }
  trim(0,3.219,z+.233,10.377,.349,.231,steel);
  for(let i=-3;i<=3;i++)trim(i*1.288,3.179,z+.368,1.213,.247,.116,0x91a4a8);
  t.box(0,3.951,0,w+.075,.731,d+.264,gray);
  t.box(0,4.305,0,w+.493,.149,d+.888,white);
  const hip=rectangle(0,0,w+.646,d+1.419),ridge=rectangle(0,0,w-.643,.531);
  t.belt(hip,ridge,4.367,6.293,plum?0x3f6667:0x416377);t.cap(ridge,6.298,0x6c8186);
  t.box(0,6.337,0,w-.483,.144,.582,0x536875);
  for(let i=-16;i<=16;i++){
   const u=i*(w-.72)/32;
   brace(t,[u,4.407,z+.689],[u,6.341,.237],.036,plum?0x668383:0x5b7383,4)
  }
  t.box(0,3.853,z+.427,9.224,.842,.209,0x394f51);
  trim(0,3.413,z+.468,9.278,.059,.154,0xb09966);
  trim(0,4.282,z+.463,9.267,.046,.165,0xa08a62);
  labels.push([plum?'梅 园':'桃 园',t,3.838,z+.548]);
  for(let i=-2;i<=2;i++)trim(0,3.632,1.598*i,aisle+.32,.19,.098,white);
  trim(0,3.562,0,.65,.055,4.683,0xefe4ba);
  addShape(rectangle(0,0,w,d*.747).map(p=>t.pt(...p)),t.base+4.303,t.base+5.653);
  return true
 }

 // The broad face toward the public portal has four pairs of punched
 // lights around a narrower service bay. It is not the stair return
 // at the other, quieter end of the same block.
 function gateGable(s,q,w,d,h,fl,plum){
  const g=setAxis(s,q*w/2,0,-q*PI/2),a=d/13.84;
  const stone=plum?0xeee7d9:0xeae7d9,base=plum?0x77736b:0x706c65;
  const shade=0xb4b0a2,steel=0x485255,frame=0x5f7179;
  const F=(x,y,z,W,H,D,c)=>s.f.box(...g.v(-q*x*a,y,z),W*a,H,D,c,-g.angle);
  const top=h+.081,core=-.674;
  F(0,h*.5,.645,13.938,h+.276,.394,stone);
  F(0,1.408,.698,14.091,3.337,.507,base);
  F(0,fl+.156,.821,14.148,.192,.649,shade);
  F(0,fl+.327,.87,14.464,.142,.801,stone);
  F(0,h-fl+.173,.816,14.096,.344,.709,shade);
  F(0,h-fl+.399,.907,14.218,.154,.849,stone);
  F(0,h-.827,.837,14.019,.159,.469,shade);
  F(0,h-.151,1.002,14.602,.339,1.389,stone);
  F(0,top+.038,1.124,14.847,.131,1.62,shade);
  F(core,3.074*fl,.872,2.114,fl*4.039,.146,0xcac7b9);
  const groups=[-5.331,-2.903,1.593,4.088];
  for(let j=0;j<groups.length;j++){
   const x=groups[j];
   F(x,3.02*fl,.829,2.147,fl*4.03,.165,plum?0xe5decd:0xe3e0d2);
   F(x,1.503,.963,1.676,1.837,.121,0x3e494b);
   F(x,1.492,1.041,.089,1.768,.112,0xbcb7ad);
   F(x,h-1.602,.926,2.109,1.411,.191,frame);
   for(let k of [-1,0,1])F(x+.645*k,h-1.594,1.043,.064,1.482,.11,steel);
   for(let side of [-1,1]){
    F(x+side*1.097,3.047*fl,1.018,.141,fl*4.035,.461,stone);
    const X=x+side*.527;
    for(let k=1;k<5;k++){
     const y=fl*(k+.519);
     elevationPanel(g,-q*X*a,y-.819,1.008,.831*a,1.641,steel);
     elevationPanel(g,-q*X*a,y-.746,1.023,.71*a,1.497,(j+k)%4===2?0x788a92:0x546774);
     F(X,y+.389,1.084,.892,.058,.129,0x8f948e);
     F(X,y+.857,1.114,.965,.096,.304,plum?stone:shade);
     F(X,y-.853,1.132,.943,.102,.355,shade)
    }
   }
  }
  for(let k=1;k<6;k++){
   const y=(k+.568)*fl;
   F(core,y+.743,.964,2.064,.143,.277,shade);
   for(let v of [-1,1]){
    F(core+v*.48,y+.217,.963,.709,.709,.105,steel);
    F(core+v*.48,y+.192,1.037,.567,.57,.093,0x6b7678);
    const [u,h0,r]=g.v(-q*(core+v*.487)*a,y-.645,1.018);
    units.push([u,h0,r,.956,.968,.911,0xebe9dd,-g.angle])
   }
   F(5.971,y+.132,.976,.949,1.438,.171,steel);
   F(5.971,y+.441,1.103,.974,.074,.159,shade);
   units.push([...g.v(-q*5.941*a,y-.818,1.027),1.055,1.044,.979,0xf2eee5,-g.angle])
  }
  F(-.688,h-1.159,.92,1.733,.549,.154,steel);
  // The raised roof belongs to the inside corner alone.
  const x=-q*(d*.5-1.782),cap=h+(plum?2.64:2.35);
  g.box(x,h+.758,-2.908,4.472,3.119,6.698,stone);
  F(6.739,h*.56,.598,.618,h*.916,1.173,stone);
  for(let k=1;k<6;k++){
   const Y=(k+.533)*fl;
   F(6.156,Y-.711,.957,.09,1.476,.134,0xc3beb1);
   F(6.543,Y-1.188,.936,.961,.091,.822,shade)
  }
  F(5.064,h+1.106,.495,2.841,1.131,.17,0x4a5356);
  for(const j of [-1,0,1])F(5.061+.916*j,h+1.113,.573,.116,1.41,.282,shade);
  g.box(x,cap-.251,-2.7,5.487,.339,7.813,shade);
  g.box(x,cap,-2.669,5.968,.241,8.159,stone);
  g.box(x,cap+.174,-2.7,5.93,.112,8.105,0x85867e)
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
   if(q===(/[AB]$/.test(name)?-1:1)*(s.c<0?-1:1))continue;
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
 // The 2017 project page shows the south faces of all four wings.
 // Place a single service grille between each pair of room windows.
 // Model the white jambs and keep the broad lights on the main mesh.
 function taoLights(s,L,R,street,H,level,trim,side){
  const r=setAxis(s,0,0,PI),span=R-L,x=(L+R)*.5,v=-street;
  const n=Math.round((span-.692)/8.767),dx=(span-.73)/n;
  const shell=0xf8f7f2,frame=0x303d48,taupe=0xbebcbc;
  const p=(u,y,z,w,h,c)=>elevationPanel(r,-u,y,v+z,w,h,c);
  const bar=(u,y,z,w,h,d,c)=>trim(u,y,-v-z,w,h,d,c);
  p(x,-1.124,.137,span,level+1.156,0x77787c);
  p(x,level,.162,span,H-level,shell);
  bar(x,level+.023,.334,span+.057,.553,.731,0x94989e);
  bar(x,H-.13,.287,span+.253,.413,.843,shell);
  for(let i=0;i<n;i++){
   const c=L+.365+(i+.5)*dx,width=dx*.244,slot=width*.674;
   bar(c,(H+level)/2,.297,width,H-level-.147,.923,shell);
   bar(c,1.51,.281,width*.943,2.682,.634,0x55575d);
   p(c,level,.752,width,H-level-.289,shell);
   for(let k=1;k<=5;k++){
    const y=k*level,lo=y+(k===5?.822:.179),h=k===5?1.93:2.798;
    p(c,lo,.826,slot,h,0x4f6073);
    if(k!==5)p(c,lo+.083,.845,slot*.87,.81,0x344450);
    bar(c,lo+h/2,.792,slot+.166,h+.083,.088,0x818b99);
    louvers.push([...r.v(-c,lo,v+.858),slot,h,1,0xf1f1f1,-r.angle])
   }
   bar(c,level+.027,.695,width+.118,.394,.597,0xadb1b4);
   for(const q of [-1,1]){
    const w=(dx-width)*.5,u=c+q*(width+w)*.5;
    const light=w-.463;
    bar(u+q*w*.497,(H+level)*.5,.286,.289,H-level,.534,shell);
    p(u,.832,.181,light*.91,1.742,frame);
    p(u,.936,.212,light*.816,1.511,0x405562);
    bar(u,1.717,.288,.081,1.782,.097,0x959c9d);
    bar(u,2.237,.277,light*.921,.074,.098,0xc0c2c1);
    if(q===side)units.push([...s.v(c,1.965,street-.871),.956,.984,1,0xf3f0e9,PI-s.angle]);
    for(let k=1;k<=5;k++){
     const y=k*level,last=k===5;
     const tint=(i+5*k+q+2)%7;
     const col=[0x425763,0x304450,0x425760,0x1d313c,0x536571,0x465461,0x364a50][tint];
     p(u,y+.029,.205,w-.378,last?.895:1.224,last?shell:taupe);
     const lo=y+(last?.874:1.213),h=last?1.879:1.441;
     p(u,lo,.237,light+.056,h,0x293845);
     p(u,lo+.069,.25,light-.077,h-.116,col);
     if(tint===2||tint===4||tint===6)p(u+q*light*.306,lo+.073,.278,light*.313,h-.146,tint===4?0x98a6ab:0x71848c);
     if(tint===1||tint===3)p(u-q*light*.41,lo+.066,.275,light*.127,h-.113,0x768a94);
     for(const j of [-1,1])bar(u+j*light*.221,lo+h/2,.316,.057,h,.107,frame);
     if((i+k+q+side)%4===0)bar(u+q*light*.467,lo+h/2,.427,.085,h,.414,frame);
     bar(u,lo-.037,.281,light+.067,.072,.224,0x93999b)
    }
   }
  }
  bar(x,level*5+.484,.365,span+.056,.269,.955,shell);
  bar(x,level*5+.294,.484,span+.015,.102,.654,0xc8c8c1)
 }
 function entryCourt(s,gap,d,z,trim){
  const g=setAxis(s,0,0,PI),w=gap+.168,H=14.871;
  const y=height(...g.pt(0,z+1.159))-g.base;
  const wall=0xa1a09e,frame=0x333e48,grey=0x5c6265,porcelain=0xf5f4f1;
  const bar=(x,h,v,W,B,D,c)=>trim(-x,h,-v,W,B,D,c);
  // Glass set behind the projecting charcoal beam. No centre post
  // in front of the two door pairs. The public stop stays outdoors.
  g.block(0,-.622,w,d-1.219,-1.974,6.296,0,0x394651,grey);
  g.block(0,-.2,w,d-.43,4.314,H-4.314,0,wall,0x918d87);
  const v=z-1.15;
  for(let i=-6;i<=6;i++){
   const x=i*(w-.52)/13;
   bar(x,(4.112+y)/2,v,1.321,4.182-y,.22,i%3===1?0x4b747f:i%3===0?0x354d5e:0x4d6673);
   if(i>-6)bar(x-.64,(4.112+y)/2,v+.155,.099,4.214-y,.131,frame)
  }
  for(const h of [y+.174,y+2.429,y+3.411])bar(0,h,v+.212,w,.143,.174,frame);
  for(const q of [-1,1]){
   bar(q*(w*.5-.366),2.171,z-.217,.698,4.48,2.36,wall);
   bar(q*3.446,2.021,v+.271,.384,4.189,.412,0x25333b);
   bar(q*1.652,y+1.224,v+.182,2.864,2.31,.332,0x233440);
   for(let j of [-1,1]){
    const X=q*1.652+j*.709;
    bar(X,y+1.276,v+.385,1.277,2.072,.124,0x456775);
    bar(X-j*.521,y+1.137,v+.499,.059,.616,.153,0xb8b9ad)
   }
  }
  g.box(0,4.184,z+.116,w+.247,.878,2.569,grey);
  bar(0,4.652,z+.144,w+.252,.118,2.615,0x373b3e);
  labels.push(['桃园 9–10 舍',g,4.147,z+1.486]);
  for(const q of [-1,1]){
   const t=q===1?g:s,face=z+(q>0?-.285:.508);
   for(let j=0;j<3;j++){
    const lo=4.817+3.129*j;
    elevationPanel(t,0,lo+.361,face,w-.124,1.928,0x273843);
    for(let i=-6;i<=6;i++){
     const x=i*w/13;
     elevationPanel(t,x,lo+.471,face+.032,w/13-.123,1.747,i%3===2?0x617681:i%4===0?0x61737d:0x465965);
     bar(x,lo+1.254,(face+.084)*q,.064,1.805,.113,0x94a3a9)
    }
    bar(0,lo+2.918,(face+.231)*q,w,1.196,.851,0x999795);
    bar(0,lo+.285,(face+.191)*q,w,.127,.497,0x8e8f8b)
   }
   for(let j=-1;j<=1;j++){
    const x=6.589*j;
    bar(x,9.429,(face+.373)*q,1.926,9.71,.965,porcelain);
    for(let i=0;i<3;i++){
     const lo=4.793+i*3.134;
     elevationPanel(t,x,lo,face+.921,1.306,2.816,0x546473);
     louvers.push([...t.v(x,lo,face+.955),1.306,2.816,1,0xf0f0ef,-t.angle])
    }
   }
   g.box(0,H-.473,(z-.125)*q,w+.262,1.281,.783,wall);
   bar(0,H+.169,(z-.136)*q,w+.14,.125,.95,0xdcdcd9)
  }
  for(let i=-2;i<=2;i++)bar(i*w/5,H+.018,0,.159,.104,d-.67,0x504d49);
  for(let i=-1;i<=1;i++)bar(0,H+.085,i*d*.31,w,.087,.166,0x5b5855)
 }


 function modernRange(s,b,w,d){
  const shell=0xf0f0ec,base=0x55545b,tile=0x50789f,cap=0x9ea9ae,glass=0x435768;
  const z=d/2,X=w/2,level=3.122,H=level*6+.071,front=b.id===1056927518;
  const gap=front?17.155:.23;
  const mid=front?.058:b.id===1056927515?w*.188:b.id===1056927517?w*.099:w*.112;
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
   taoLights(s,L,R,street,H,level,trim,side);
   balconyRows(s,a+l/2,.057,patio,l-.283,H-.165,6,Math.max(4,Math.round(l/4.65)),shell);
   for(let i=0;i<bays;i++){
    const c=a+bay*(i+.5);
    trim(c,1.421,patio+.078,bay*.492,1.225,.19,glass);
    if(i%3===0){
     trim(c,H*.498,patio+.748,.212,H-.631,1.111,shell);
     for(let j=1;j<=5;j++)trim(c,(j+.185)*level,patio+.845,bay*1.088,.839,.588,0xa09e9b)
    }
   }
   // Recessed lights at the white end of each block.
   const t=side*(X-2.233),v=shift+1.68;
   s.box(t,level*.46,v,4.785,level*1.081,d*.583,base);
   const U=side*(X+.16),line=shift-d*.204;
   trim(U,H*.486,shift,.492,H+.352,d+.181,shell);
   trim(U+side*.039,.831,shift,.567,4.634,d+.237,base);
   trim(U+side*.28,H*.51,line,.218,H,1.25,0x344658);
   trim(U+side*.352,H*.51,line-.06,.19,H,.071,0xb0b4b1);
   for(let j=1;j<6;j++){
    trim(U+side*.314,j*level,line,.229,.581,1.334,cap);
    trim(t,(j+.513)*level,patio+.079,2.163,1.584,.452,glass)
   }
   trim(U+side*.34,H-.087,shift,.182,.293,d+.94,shell);
   trim(t+side*2.366,H-1.048,v,.238,.146,d*.518,cap)
  }
  if(front)return entryCourt(s,gap,d,z,trim);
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
  const out=(/[AB]$/.test(b.n)?-1:1)*(s.c<0?-1:1);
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
   const H=h+(citrus?1.59:q===out?.217:plum?2.28:2.06);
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
     if(citrus&&j<0)continue;
     const y=(k+.525)*fl,W=2.712;
     trim(mid,y,V,W,citrus?1.714:1.48,.201,glass);
     trim(mid-.48*q,y,V+j*.128,.078,1.38,.109,0xd9d8ca);
     trim(mid+.366*q,y,V+j*.128,.066,1.38,.109,0xd0cebf);
     trim(mid,y-.78,V+j*.182,W+.23,.112,.514,beam)
    }
   }
   if(!citrus&&q===out)gateGable(s,q,w,d,h,fl,plum);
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
  // SEU's oblique view of Orange Garden resolves the end room,
  // a narrow stair link behind it, and the pipe on the recessed joint.
  const v=d/2,stone=0xece1ca,brown=0x9d927d;
  const face=(u,lo,V,W,B,col)=>elevationPanel(gate,-u,lo,V,W,B,col);
  for(let q of [-1,1]){
   const x=q*(w/2-2.032),joint=q*(w/2-5.541);
   const X=q*(w/2+.433),z=1.86*q;
   trim(x,top*.5,-v-.647,4.936,top+.004,.729,pale);
   trim(x,H-.472,-v-.799,4.969,.77,.575,stone);
   trim(x,1.079,-v-.686,4.993,3.859,.799,0x897e6b);
   trim(x,fl+.072,-v-.965,5.073,.277,.438,brown);
   trim(joint,H*.501,-v-.589,1.992,H-.336,.389,0xada58f);
   trim(joint-q*.841,H*.514,-v-.918,.135,H-.635,.164,0xcac5ac);
   trim(joint-q*.753,H*.517,-v-.946,.054,H-.646,.071,0x827965);
   for(let k=0;k<6;k++){
    const y=fl*(k+.527),last=k===5,Y=last?H-1.362:y;
    face(joint,Y-.783,v+.822,1.075,1.571,0x344450);
    trim(joint,Y+.256,-v-.852,1.114,.087,.128,0x807866);
    trim(joint,Y,-v-.857,.067,1.63,.147,0xb1a28c);
    trim(joint,Y-1.094,-v-1.013,1.62,.125,.652,0xa8a090);
    const size=last?1.953:1.594;
    for(let j of [-1,1]){
     const center=x+q*j*1.163;
     face(center,Y-size/2,v+1.061,last?2.217:1.779,size,frame);
     for(let r of [-1,1]){
      face(center+r*(last?.526:.429),Y-size/2+.073,v+1.082,last?.961:.721,size-.141,(j+k+r)%4===1?0x6f7d7b:0x4f5c66)
     }
     trim(center,Y+size*.277,-v-1.118,last?2.217:1.799,.062,.106,0x4c4b44);
     trim(center,Y-size/2-.037,-v-1.133,last?2.291:1.881,.082,.361,brown)
    }
    if(k>0){
     units.push([...s.v(x+q*1.494,Y-size/2-.391,-v-1.082),.97,1,1,0xece5d8,PI-s.angle]);
     trim(x+q*1.742,Y-size/2-.591,-v-1.115,.069,.389,.064,0x938979)
    }
   }
   for(let u of [-2.168,0,2.168])trim(x+q*u,fl*3.017,-v-1.103,.167,fl*4.029,.266,stone);
   trim(x,top+.021,-v-1.112,5.093,.317,.357,stone);
   trim(x,H-.093,-v-1.019,5.616,.156,.791,0xbeb298);
   trim(x,H+.082,-v-1.032,5.673,.251,.944,stone);
   trim(x,H+.246,-v-1.018,5.669,.108,.979,0x556b75);
   // Tall stair lights on the return. Railings occur on intermediate
   // landings only, leaving the upper transom unobstructed.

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
    if(side<0)continue;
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
    if(k===0||k>=4)continue;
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
  if(louvers.length){
   const grille=new ModelParts(),grey=0x9caaba;
   for(let i=0;i<15;i++)grille.cuboid(0,(i+.5)/15,.038,1,.018,.123,grey);
   for(let q of [-1,1])grille.cuboid(q*.487,.5,.024,.041,1,.106,grey);
   tileRows(louvers,grille.geometry(),new T.MeshLambertMaterial({vertexColors:true}),{max:122,span:71,cast:false});
   louvers=[]
  }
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
 return {build,court,finish,portal,prepare,paths,axis,parked,shade,reset(){units=[];levels=[];labels=[];cycles=[];louvers=[]}}
})();
