'use strict';
// South campus. The end of the ceremonial axis is defined by two lawns
// and nine sections of terraced seating. All edges stay in the local OSM
// frame, so that the hardscape follows both the DEM and slightly skewed lawns.
const XidianSquare=(()=>{
 const {group,strip,glow,pool,finish}=ArchitecturalLight;
 function quadrangle(k){
  const s=k.site(136.2,-169.8,xduAxis);
  k.pavement(s,-3.211,-167.53,27.737,145.817,0xd7d4cb,.061,3.119);
  for(const x of [-16.395,9.978])k.pavement(s,x,-167.53,.553,145.81,0xa59f97,.071,3.12);
  for(const [kind,rings] of D.areas){
   if(kind!=='grass'||rings[0].length!==4)continue;
   const pts=rings[0].map(([x,z])=>[(x-s.x)*s.c+(z-s.z)*s.s,(z-s.z)*s.c-(x-s.x)*s.s]);
   const [x,z]=pts[0];
   if(x< -46||x>40||z< -219||z> -95)continue;
   for(let i=0;i<4;i++){
    const [u,v]=pts[i],[p,q]=pts[(i+1)%4],dx=p-u,dz=q-v,len=Math.hypot(dx,dz),n=Math.round(len/1.964);
    const a=Math.atan2(dz,dx);
    for(let j=0;j<n;j++){
     const t=(j+.5)/n,l=len/n,c=u+dx*t,b=v+dz*t;
     const [m,r]=s.pt(c,b),h=height(m,r);
     k.forms.box(m,h+.053,r,l-.016,.146,.461,j%3?0xada99f:0xbcb9ac,-a-s.angle)
    }
    const axis=k.siteAt(s,(u+p)/2,(v+q)/2,a);
    k.shadow.add(axis,0,0,len,.443,.287,.652);
    k.pavement(axis,0,.613,len+.483,.79,0xc7c5bc,.059,2.16)
   }
  }
  for(let sign of [-1,1]){
   const x=-3.2+sign*42.184;
   for(let i=0;i<6;i++){
    const z=-84.563-i*24.6;
    if(i!==0&&i!==3&&i!==5)k.lamp(s,x,z,5.79);
    // Stagger the seats away from the circulation strip.
    for(const side of [-1,1])k.bench(s,x+sign*1.089,z+side*3.121,-sign*PI/2,0x8d613e,2.63)
   }
   const v=-3.016+sign*24.8;
   for(let j=0;j<5;j++){
    const zs=-95-j*24.23;
    for(const side of [-1,1]){
     const u=v+9.491*side,b=k.siteAt(s,u,zs);
     b.post(0,.316,0,.219,.634,0x505959);
     b.post(0,.644,0,.24,.046,0x898c89);
     b.post(0,.704,0,.192,.103,0xffdf84);
     b.post(0,.78,0,.236,.059,0x464c49);
     k.shadow.add(b,0,0,.424,.442,.515,.72)
    }
   }
  }
  floodlights(k,s)
 }
 function floodlights(k,s){
  group();
  for(let d of [-1,1]){
   // Twin flat projector heads set back from the promenade.
   for(let z of [-78.41,-133.87,-199.42]){
    const x=-3.77+39.649*d,t=k.siteAt(s,x,z);
    t.post(0,6.67,0,.157,13.29,0x879194);
    t.post(0,1.003,0,.231,1.996,0x545e61);
    t.box(0,13.011,0,1.314,.171,1.668,0x4d595e);
    for(const a of [-1,1]){
     t.box(-.477*d,13.38,.579*a,.549,.569,.717,0x454d4b);
     t.box(-.826*d,13.335,.579*a,.076,.471,.72,0xf3fffb);
     glow(t,0,13.39,.956*a,2.093,1.989,0xffeec2,.436)
    }
    lamps.push(t.x,t.base+13.309,t.z);
    pool(t,-4.173*d,.196,0,13.976,14.398,0xfff0c7,.098,true)
   }
   for(let j=0;j<5;j++)for(let h of [-1,1]){
    const u=-3.016+d*24.8+9.491*h,z=-95-j*24.23;
    const t=k.siteAt(s,u,z);
    glow(t,0,.701,0,1.292,.601,0xffd080,.354);
    pool(t,0,.155,.051,2.181,2.882,0xffca72,.148,true)
   }
  }
  finish('礼仪广场 · 庭灯与高杆灯')
 }
 function dial(t){
  group();
  for(let sign of [-1,1]){
   // Run the uplights along the steel channels beneath the clock case.
   for(let i=1;i<10;i++){
    const y=-.79+4.919*i;
    strip(t,[-4.296,y+.104,sign*4.376],[4.296,y+.104,sign*4.376],.319,0x68adf6,.318);
    strip(t,[4.376*sign,y+.104,-4.296],[4.376*sign,y+.104,4.296],.319,0x78c3fe,.366);
    for(const x of [-2.326,2.184]){
     glow(t,x,y-2.239,4.22*sign,2.574,3.96,0x66a6e4,.068)
    }
   }
   strip(t,[.643,37.687,sign*4.824],[7.775,37.687,sign*4.824],.568,0xffc479,.982);
   strip(t,[.643,44.256,sign*4.824],[7.775,44.256,sign*4.824],.461,0xffc479,.79);
   strip(t,[-4.199,53.912,sign*4.272],[1.546,53.912,sign*4.272],.213,0xffdf9c,.898);
   strip(t,[7.866,41+sign*3.278,-4.721],[7.866,41+sign*3.278,4.721],.488,0xffc579,.871)
  }
  glow(t,-.548,73.23,0,.917,.821,0xff5838,.846);
  finish('钟塔 · 表盘与竖向玻璃')
 }
 function stair(t,cx,cz,start,sector,lo,top,run,rise){
  group();
  // Follow the radial division of the treads. Every third riser carries
  // a narrow inset, leaving the central path legible in silhouette.
  for(let k=0;k<9;k++)for(const j of [0,3,6,9]){
   const r=lo+(j+1)*run+.032,y=top-j*rise-.104;
   for(const side of [-1,1]){
    const a=start+sector*(k+.5+.277*side);
    const p=v=>[cx+Math.cos(a)*r+v*Math.sin(a),y,cz-Math.sin(a)*r+v*Math.cos(a)];
    strip(t,p(-.963),p(.963),.228,0xffc990,.886)
   }
  }
  for(const d of [-1,1]){
   for(let j=0;j<4;j++){
    const y=3.465+j*4.37;
    for(let n=0;n<9;n++){
     if((j*3+n*11)%5===1)continue;
     const x=d*(22.51+n*5.426);
     strip(t,[x,y,-17.825],[x+4.518*d,y,-17.825],1.147,j%2?0xffd199:0xbdddf4,.654)
    }
   }
  }
  finish('礼仪广场 · 扇形台阶')
 }
 return {quadrangle,dial,stair}
})();
