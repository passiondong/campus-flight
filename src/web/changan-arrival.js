'use strict';
// The box junction is part of the wet, snow-ready road, not a transparent
// overlay. Its texture coordinates follow the local north / east gate axes.
Object.assign(NWPU,{
 approach(kit,A,B,C,E){
  const uv=q=>{const [x,z]=this.local(q[0],q[2]);return [(x-386.5)/21,(24-z)/77]};
  const a=uv(A),b=uv(B),c=uv(C),d=uv(E);
  if((a[1]+c[1])*.5<0||(a[1]+c[1])*.5>1)return false;
  const g=kit('npuGateway');
  g.tri(A,B,C,0xffffff,[...a,...b,...c]);
  g.tri(A,C,E,0xffffff,[...a,...c,...d]);return true
 },
 gatePaint(){
  const ctx=canvas(512,1792);
  ctx.scale(512/21,1792/77);
  ctx.fillStyle='#63676b';ctx.fillRect(0,0,21,77);
  ctx.save();
  const edge=1.48,start=9.87,wide=18.04,span=56.82;
  ctx.strokeStyle='#d39f41ca';ctx.lineWidth=.176;
  ctx.strokeRect(edge,start,wide,span);ctx.beginPath();ctx.rect(edge,start,wide,span);ctx.clip();
  ctx.beginPath();
  for(let k=-5;k<22;k++){
   const z=start+k*4.35;
   ctx.moveTo(0,z);ctx.lineTo(21,z+21);
   ctx.moveTo(0,z);ctx.lineTo(21,z-21)
  }
  ctx.lineWidth=.107;ctx.stroke();ctx.restore();
  // Wheel wear and two rain inlets are baked into the junction, so they
  // share its filtered colour, rain and snow without additional decals.
  for(const x of [5.31,7.24,13.83,15.74]){
   const wear=ctx.createLinearGradient(x-.63,0,x+.63,0);
   wear.addColorStop(0,'#46494a00');wear.addColorStop(.51,'#46494a3e');wear.addColorStop(1,'#46494a00');
   ctx.fillStyle=wear;ctx.fillRect(x-.63,10,1.26,56.7)
  }
  for(const [x,y] of [[15.01,42.6],[6.47,18.31]]){
   ctx.beginPath();ctx.arc(x,y,.402,0,tau);ctx.fillStyle='#303539';ctx.fill();
   ctx.strokeStyle='#898886';ctx.lineWidth=.041;ctx.stroke();
   ctx.lineWidth=.021;
   for(let j=-4;j<=4;j++){
    const l=Math.sqrt(.105-j*j*.0049);
    ctx.beginPath();ctx.moveTo(x-l,y+j*.07);ctx.lineTo(x+l,y+j*.07);ctx.stroke()
   }
  }
  ctx.fillStyle='#edebe2';
  for(let j=0;j<21;j++)for(const z of [5.38,68.23])ctx.fillRect(.72+.948*j,z,.425,3.06);
  for(const x of [.55,20.31])ctx.fillRect(x,4,.15,68.9);
  for(const z of [4.44,72.08])ctx.fillRect(.62,z,19.69,.24);
  const map=texture(ctx);
  map.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),4);
  return map
 },
 fringe(f){
  const planting=new GardenKit(),beds={pt:this.world,angle:this.angle};
  const wall=(x,z,w,d,h,b,c,angle=0)=>{
   const [u,v]=this.world(x,z);f.box(u,height(u,v)+b,v,w,h,d,c,-this.angle-angle)
  };
  const addTree=(x,z,r,kind=1)=>planted.push([...this.world(x,z),r,kind]);
  const near=[0x6a853e,0x6d922e,0x789738,0x486b37];
  const back=[0x547032,0x3f6237,0x426137,0x516a3a];
  const flower=[0xffaf45,0xc72c17,0xe3371e,0xdd8a22];
  const green=(x,z,w,d,h,c=near,y=.06)=>planting.bed(beds,x,z,w,d,h,'hedge',c,y);
  // Keep the two vehicle openings, the inner footpaths, and the central
  // view of the bronze through the split lintel clear.
  for(const side of [-1,1]){
   const v=a=>-14+side*a;
   green(359.32,v(21.59),1.88,24.72,.91);
   green(353.1,v(21.49),3.04,25.1,1.12,back,.029);
   // The two broad bands seen through the lintels are trees in depth.
   // Keep trunks within the planted strips and off the crossing and lanes.
   for(const [span,size] of [[11.72,74],[16.49,97],[23.63,88],[27.52,77],[32.09,103]]){
    addTree(350.9,v(span),size+(side>0?3:-3),1);
    green(351.64,v(span),2.47,3.09,1.86+.43*Math.cos(span*2.32),back)
   }
   for(const [x,span,size] of [[323.8,14.8,94],[325.4,21.64,121],[329.62,10.25,80],
     [329.95,16.28,113],[338,10.9,75],[337.85,17.31,116],[328.81,30.57,131],
     [337.35,31.14,126],[352.53,30.61,114],[354.18,14.4,64],[354.7,22.48,59]]){
    addTree(x,v(span),size+side*3,1)
   }
   for(const [i,span] of [13.24,17.05,22.8,24.59,30.69].entries()){
    green(353.57+.64*Math.sin(i*2.1),v(span),2.24,2.87,1.84+.72*Math.cos(span),back,.25);
    green(359.24,v(span),1.72,1.88,1.36+.54*Math.sin(span),near,.19)
   }
   for(let j=0;j<3;j++){
    const x=360.04+j*.35;
    planting.bed(beds,x,v(7.86),.45,15.55,.43+j*.048,'bloom',j===2?near:flower,.074)
   }
   // The name wall is a stepped ring of alternating warm and white granite.
   wall(360.81,v(8.05),.19,16.12,.17,.13,0xb2aa9e);
   for(const offset of [12.8,22.4,30.2]){
    const q=v(offset);
    wall(361.14,q,.22,.22,.283,.191,0x383f40);
    wall(361.13,q,.235,.197,.074,.343,0xfee6ac)
   }
   for(const u of [15.32,28.79])for(const x of [370.32,379.48]){
    const z=v(u+12.93);
    wall(x,z,2.18,2.18,.13,.07,0xaca798);
    wall(x,z,1.94,1.94,.095,.125,0x6f7c4c);
    addTree(x,z,(u<19?57:95)+side*4)
   }
   for(const u of [14.1,25.6]){
    const [x,z]=this.world(357.94,v(u));lamps.push(x,height(x,z)+6.12,z)
   }
  }
  // Riprap and reeds follow the eastern inlet of Qizhen Lake. The bank
  // wanders independently of the radially paved library side.
  const water=D.areas.find(([k,p])=>k==='water'&&p[0].length===31&&this.local(...p[0][0])[0]>100);
  const r=()=>planting.random();
  if(water){
   const ring=water[1][0],rocks=[];
   for(let j=24;j<ring.length;j++){
    const [a,b]=ring[j],[x,z]=ring[(j+1)%ring.length];
    const dx=x-a,dz=z-b,len=Math.hypot(dx,dz),nx=dz/len,nz=-dx/len;
    const count=Math.ceil(len/.709);
    for(let i=0;i<count;i++){
     const t=(i+.46)/count,s=r()*.49-.262;
     const u=a+t*dx+nx*s,v=b+t*dz+nz*s;
     const radius=.622+.49*r(),h=.16+r()*.29;
     rocks.push([u,height(u,v)-.144,v,radius,h,radius*(.851+r()*.233),
      [0x94877a,0x858078,0x938974,0x605b51,0xb0a897][Math.floor(r()*5)],tau*r()]);
     if(r()>.279){
      const xx=u+.55*nx,zz=v+.55*nz;
      planting.add('sedge',xx,height(xx,zz)-.048,zz,.89+r()*.38,.224+r()*.457,.83+r()*.431,
       [0x7f9839,0x97a255,0x557636,0x718b3c][Math.floor(r()*4)],tau*r())
     }
    }
   }
   const stone=new T.DodecahedronGeometry(.687,0);
   const m=CampusLight.panel(new T.MeshLambertMaterial());m.name='Qizhen · fieldstones';
   tileRows(rocks,stone,m,{span:55,max:138,cast:false})
  }
  // Dense edge trees frame the lawn without closing off the east path.
  for(const [x,z,size]of [[113.01,72.7,84],[115.49,82.3,64],[112.96,91.92,83],[116.53,102.43,72],
    [112.95,53.64,69],[119.57,38,72],[122.46,19,64],[122.79,9,73],[106.77,-68.86,81],[97.08,-71.57,74],
    [81.3,-89.81,65],[70.16,-86.89,76],[63.42,-97.02,55],[41.7,-106.73,66],[21.45,-113.1,79],
    [45.82,47.56,41],[54.75,42.59,36],[68.83,27.96,42],[75.93,13.66,37],[78.67,5.51,31]]){
    addTree(x,z,size);
    if(z>38&&x>101){
     for(let n=0;n<5;n++){
      const [u,v]=this.world(x+.913*Math.cos(n*1.52),z+.73*Math.sin(n*1.52));
      planting.add('sedge',u,height(u,v),v,1.11+r()*.5,.53+.39*r(),1.08,near[n%4],r()*tau)
     }
    }else green(x,z,2.86,2.09,.52,back)
  }
  for(const [u,v,h] of [[107.77,64.977,104],[110.671,58.131,87],[111.67,51.943,94],
    [104.859,84.013,89],[107.667,92.327,83],[113.746,100.534,93],[79.293,114.471,101],
    [61.654,47.132,74],[53.375,53.123,68],[30.818,66.124,79],[41.227,61.124,92]]){
   planted.push([...this.world(u,v),h,1,null,true,'willow'])
  }
  // The two dark hedges stop at the exhibition apron. Keep the whole
  // route through the park accessible from the north and west.
  for(const [x,z]of [[-4,931],[34,1016],[112,979],[71,914]]){
   const [u,v]=this.world(x,z);lamps.push(u,height(u,v)+21.41,v)
  }
  for(let j=0;j<10;j++){
   const x=8+j*10.59,z=898.42+1.52*Math.cos(j*4);
   addTree(x,z,68+Math.floor(21*r()),j%4?1:2);
   green(x,z,9.7,2.96,.84+.4*r(),back)
  }
  planting.build()
 }
});
