'use strict';
// South side of Mozhou East Road. Five towers and a five-storey podium in two
// staggered rows. The completed aerial and the photos from across the road
// take priority over the generic boxes in the skyline data and the proposal.
const NetworkCentre=(()=>{
 const slab=22.50,anchor=.984,ink=0x32526b,blue=0x649acc,brushed=0x9cb1bd,stone=0xe0ded5;
 const source='https://finance.jschina.com.cn/pic/202308/t20230802_3259517.shtml';
 const trim=(s,x,y,z,w,h,d,c,a=0)=>s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle-a);
 function prepare(b){
  b.sourceUrl=source;b.sourceLabel='未来网络产业创新综合体 · 竣工照片和招商资料，层高及室外标高估算';
  b.zh='未来网络科技中心 · '+(b.z<2100?'临街':'后排')+'科研办公楼';
  if(b.x===358)b.alias='悠谷二期 紫金山金融街区 未来网络科技中心 未来网络产业创新综合体 U Park'
 }
 function clear(x,z){
  return D.k==='seu'&&((x>189&&x<230.01&&z>2023&&z<2098)||x>230&&x<483.4&&z>2011.51&&z<2159.6&&(z<2112.4||x>280&&x<438))
 }
 function paint(c){
  poly(c,[[[236,2016],[477.7,2016.8],[477.7,2104],[439.3,2136.3],[428,2159.2],[283.84,2159.2],[234.5,2101]]],'#c3c2ba');
  road(c,[[225.3,2027],[228.65,2081],[234.2,2099],[252,2118],[272,2130]],5.922,'#91918b');
  road(c,[[239.2,2012],[239.2,2054],[239.25,2097.91],[255,2106.1],[462.46,2106.1],[473.899,2098.16],[473.899,2012]],6.154,'#8e9598');
  road(c,[[249.517,2038.2],[462.11,2038.2]],6.29,'#9d9fa0');
  road(c,[[279.381,2011.5],[279.381,2038.2]],7,'#929798');
  road(c,[[436.201,2011.5],[436.201,2038.2]],7,'#929798')
 }
 function build(s,w,d){
  s.base=anchor;s.b.y=anchor+s.b.h;
  const h=s.b.h,front=s.z<2100,core=s.x===358;
  s.block(0,0,2*w,2*d,-2.14,h+2.14,0,0x284557,0xc0c2be);
  // A change of scale in the mullions across the twenty-two metre datum
  // ties the corner bays into the lower volume. The vertical composite
  // blades are most conspicuous on the short faces looking along the road.
  for(const [side,X,Z] of [[0,w,d],[1,d,w],[2,w,d],[3,d,w]]){
   const f=setAxis(s,0,0,side*PI/2),k=side%2,L=2*X;
   const frame=(u,y,width,height,c,out=.134,deep=.226)=>trim(f,u,y,Z+out,width,height,deep,c);
   const n=Math.round(L/(k?1.305:1.472));
   WirelessValley.pane(f,0,Z+.04,L,-.346,h,Math.round(L/2.921),19,0xb1e2ff);
   for(let i=0;i<=n;i++){
    const u=L*(i/n-.5),r=i%9;
    frame(u,h*.492,i===n||!i?.31:.114,h+1.69,r?ink:brushed,.193,.208);
    if(k&&i>0&&i<n){
     frame(u,(slab+h)*.5,.159,h-slab,r===4?0x75929e:0x456070,.398,.46);
     frame(u,(slab+h)*.5,.073,h-slab,0x93adb6,.649,.085)
    }
    if(i%5===1||!k&&i%8===3){
     frame(u,(slab+h)*.5,.464,h-slab,0x89a1ab,.209,.297);
     frame(u+.092,(slab+h)*.5,.127,h-slab,0xb1c4c8,.388,.143)
    }
    frame(u,h+1.152,.119,2.697,0x778f9c,.283,.232)
   }
   for(let j=0;j<19;j++){
    const y=j?5.7+4.2*(j-1):.18;
    frame(0,y,L+.245,j?1.124:.623,j%5===0?0x5788ba:blue,.139,.135);
    frame(0,y+.489,L+.189,.126,0x8fb5ce,.167,.159);
    if(j<5)frame(0,y+.949,L+.294,.052,0x406078,.208,.232);
    if(quality<1||!j)continue;
    for(let i=0;i<n;i++){
     const q=(i*43+j*57+side*13+(s.x|0)*3)%71;
     if(q>22||i%9===0)continue;
     const u=L*((i+.5)/n-.5);
     frame(u,y+2.218,L/n-.173,q<6?.91:q<11?2.784:1.805,
      [0x6597b5,0x607c99,0x7da7b4,0x8eafca,0x78a1b9][q%5],.086,.066)
    }
   }
   frame(0,h-.235,L+.269,.671,blue,.152,.239);
   frame(0,h+1.201,L+.059,2.558,0x92aebb,.027,.153);
   frame(0,h+2.464,L+.354,.14,0xc9d2d1,.285,.329);
   frame(0,h+.467,L-.65,.196,ink,.26,.284);
   frame(0,h+2.721,L-1.793,.156,0xc8cfc9,-1.531,.149);
   for(let j=0;j<=12;j++)frame((j/12-.5)*(L-1.721),h+1.39,.097,2.678,0x829599,-1.534,.146)
  }
  if(s.x===268)s.sign('紫金山金融街区',.743,h-.009,-d-.578,27.16,3.396,'#e3edf4',PI);
  roof(s,w,d,h);
  if(front){
   const t=setAxis(s,0,0,PI);
   lobby(t,0,d,core?10.64:9.682);
   if(s.x===448)eastEnd(s,w,d,h);
   if(s.x!==448)bridge(s,53.004,36,true)
  }else if(s.x===313)bridge(s,54.024,35,false);
  if(core)axis(s);
 }
 function roof(s,w,d,h){
  const lid=0xe2e4e1;
  s.box(-1.821,h+1.944,-.112,13.714,3.774,14.66,0xc0c5c4);
  s.box(-1.843,h+3.914,-.113,14.172,.239,15.036,lid);
  s.box(4.227,h+1.585,4.795,6.578,3.44,6.313,0xccd0ce);
  s.box(-3.432,h+4.416,-2.712,5.66,.835,3.096,0xbfc5c3);
  for(const dir of [-1,1]){
   for(let j=-3;j<=3;j++){
    const u=dir*(w-5.353),v=j*3.667;
    trim(s,u,h+.762,v,2.704,1.434,3.303,lid);
    s.post(u,h+1.521,v,.935,.152,0x657681);
    s.post(u,h+1.611,v,.224,.083,0xd4d6d8);
    trim(s,j*3.739,h+.967,dir*(d-4.98),3.291,1.846,2.369,0xd0d5d5)
   }
   for(const off of [.476,2.716,3.437]){
    const c=off<1?brushed:0xb2b9b9;
    trim(s,0,h+.896,dir*(d-off),2*w-2*off,off<1?1.776:.345,.258,c);
    trim(s,dir*(w-off),h+.928,0,.277,off<1?1.833:.287,2*d-2*off,c)
   }
  }
 }
 // Lower mullions turn the eastern corner by the service lane. The street
 // photo looks back toward the southern twin with Chinasoft on its crown.
 function eastEnd(s,w,d,h){
  const f=setAxis(s,0,0,-PI/2),north=setAxis(s,0,0,PI),glazing=new Batch();
  const frame=0x1f3347,slate=0x3b4b5b,aluminium=0x688195;
  const sky=canvas(512,768);
  sky.fillStyle='#485e81';sky.fillRect(0,0,512,768);
  for(let j=0;j<19;j++){
   for(let i=0;i<26;i++){
    const y=j*40.32,x=i*512/26;
    sky.fillStyle=['#596f90','#546687','#5c7590','#7a8da8','#536485'][(j*3+i*19+5*i*j)%5];
    sky.fillRect(x,y,19.393,38.226);
    if((i*j+5*j+i)%10===3){
     sky.fillStyle='#a1b4bd';sky.fillRect(x+3,y+7,13,23)
    }
   }
  }
  // Silver-blue folded return with a cylindrical strip on each corner.
  for(let side of [-1,1]){
   const X=w-.228,Z=side*(d-.228),R=1.277;
   for(let k=0;k<10;k++){
    const pt=(a,y)=>s.v(X+R*Math.cos(a*PI/20),y,Z+side*R*Math.sin(a*PI/20));
    glazing.quad(pt(k,.203),pt(k+1,.203),pt(k+1,h),pt(k,h),k%3===0?0xa0bad1:0xc9e0fa,.083,1,s.i);
    if(k%5===0){
     const a=k*PI/20;
     trim(s,X+R*Math.cos(a),h/2,Z+side*R*Math.sin(a),.083,h,.092,frame)
    }
   }
   for(let j=0;j<19;j++){
    const y=5.7+j*4.2;
    for(let k=0;k<4;k++){
     const a=PI*(k+.5)/8;
     trim(s,X+R*Math.cos(a),y,Z+side*R*Math.sin(a),.076,.081,.514,frame,side*a)
    }
   }
  }
  for(const [t,Z,L,n]of [[f,w,2*d,26],[north,d,2*w,26]]){
   // The north spandrels continue across the street elevation. Stronger
   // vertical silver covers distinguish the short face over the side entry.
   const east=t===f,stop=east?h:slab;
   for(let i=0;i<n;i++){
    const x=L*(i/n-.5),a=L/n;
    const pt=(u,y)=>t.v(x+a*u,y,Z+.626);
    glazing.quad(pt(.018,.304),pt(.982,.304),pt(.982,stop),pt(.018,stop),i%4===2?0x95b7d3:0xb2cce1,.038,stop/h,s.i)
   }
   for(let i=0;i<=n;i++){
    const x=L*(i/n-.5);
    trim(t,x,stop/2,Z+.757,.145,stop,.446,i%6?frame:0x263e54);
    trim(t,x+.041,stop/2,Z+.986,.064,stop,.092,i%4?aluminium:0x95aabd)
   }
   const bands=east?19:5;
   for(let j=0;j<bands;j++){
    const y=j===0?.419:5.7+(j-1)*4.2;
    trim(t,0,y,Z+.69,L-.055,east?.092:.939,.143,east?frame:0x557ea9);
    trim(t,0,y+(east?1.592:1.207),Z+.699,L-.055,.042,.137,0x4b566a)
   }
   if(east)trim(t,0,h-.143,Z+.712,L+.248,.253,.573,frame)
  }
  const face=glazing.build(CampusLight.theatre(new T.MeshLambertMaterial({
   map:texture(sky),vertexColors:true,side:T.DoubleSide})),true,false);
  face.name='Future Network · east corner';
  // The dropped canopy is suspended on pairs of steel ties.
  const xx=2.984;
  for(let j=-4;j<=4;j++){
   const x=xx+1.171*j;
   trim(f,x,2.239,w+1.032,1.196,4.773,.14,j%2?0x283e51:0x3c5365);
   trim(f,x+.548,2.289,w+1.143,.095,4.977,.164,frame);
   if(j%2)trim(f,x-.461,1.349,w+1.318,.057,1.071,.122,0xb6babc)
  }
  for(let y of [.284,2.737,4.337])trim(f,xx,y,w+1.169,10.45,.14,.191,frame);
  f.box(xx,4.894,w+2.238,12.573,.296,3.927,slate);
  trim(f,xx,4.721,w+4.183,12.604,.123,.179,aluminium);
  for(let j=-4;j<=4;j++){
   const x=xx+1.431*j;
   trim(f,x,4.707,w+2.483,.138,.113,3.432,frame);
   if(j%2===0)brace(f,[x,5.045,w+4.021],[x,7.494,w+.911],.048,frame,5)
  }
  // Flush paved path along the short face. Leave the existing access
  // road at x = 473.899 clear, including its southern turning circle.
  const flags=new Batch();
  groundPatch(flags,468.746,2075.626,3.731,39.236,0,.079,0xc5c5c0);
  for(let i=0;i<16;i++)groundPatch(flags,468.684,2057.718+i*2.357,3.657,.06,0,.093,0x959fa1);
  for(let z of [2048.379,2052.388,2056.39,2086.365,2090.383,2094.404]){
   const y=height(470.02,z)-anchor;
   s.box(22.02,y+.329,z-s.z,.661,.653,.661,0x3c4448);
   trim(s,22.02,y+.701,z-s.z,.705,.108,.706,0x556164)
  }
  flags.build(seasonal(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),'paving'),false,false)
 }
 function eastMarker(s,hedge){
  const t=setAxis(s,103.847,-21.567,-PI+.296);
  const y=height(t.x,t.z)-anchor;
  const ring=t.ring(0,0,5.883,40,.361);
  t.mass(ring,y-.241,.724,0,0x434a51,0x4a5838);
  t.belt(ring,ring,y+.439,y+.496,0xafbbc2);
  t.floor=()=>y+.449;
  for(let i=0;i<47;i++){
   const a=i*2.4,r=Math.sqrt((i+1)/47)*.882;
   const x=5.853*r*Math.cos(a),z=1.944*r*Math.sin(a);
   hedge.ball(t,x,z,.712,.49+.112*Math.cos(i),x<-.783?0x904b4b:x>2?0x608939:0x8a9d3e)
  }
  for(let q of [-1,1])hedge.ball(t,q*4.013,-.933,.977,1.337,0x405c35);
  trim(t,0,y+1.073,.62,7.283,.449,.278,0xd7dbdb);
  const c=canvas(1376,287);
  // Paint only the public place name. No advertisement or phone number.
  c.textAlign='center';c.textBaseline='middle';
  c.fillStyle='#3b494f';c.font='58px Arial';c.fillText('FUTURE TECHNOLOGY CENTER',784,244,1058);
  c.font='900 144px "Microsoft YaHei UI",sans-serif';
  c.fillStyle='#697a8c';c.fillText('未来网络科技中心',807,133,1132);
  c.fillStyle='#f2f4f5';c.fillText('未来网络科技中心',801,126,1131);
  c.lineJoin='round';c.lineCap='round';
  for(let [x,y]of [[117,107],[138,114]]){
   c.strokeStyle=x===117?'#fffdf4':'#d3aa53';c.lineWidth=x===117?54:23;
   c.beginPath();c.moveTo(43,y+8);c.quadraticCurveTo(84,261,147,98);c.bezierCurveTo(194,-31,261,101,x,169);c.stroke()
  }
  c.strokeStyle='#356398';c.lineWidth=21;
  c.beginPath();c.moveTo(31,98);c.quadraticCurveTo(78,265,121,129);c.quadraticCurveTo(180,-25,196,78);c.stroke();
  const g=mesh(new T.PlaneGeometry(7.235,1.51),new T.MeshBasicMaterial({map:texture(c),alphaTest:.369,side:T.DoubleSide}),false,false);
  g.position.set(...t.v(0,y+1.639,.789));g.rotation.y=-t.angle;
  g.name='未来网络科技中心';
  for(const u of [-3.694,3.786]){
   const x=u+1.884;
   t.post(x,y+2.269,-1,.071,4.363,0x4b5259);
   trim(t,x,y+4.452,-1,.966,.061,.08,0x303d44);
   for(const q of [-1,1])trim(t,x+q*.317,y+4.574,-.958,.206,.196,.292,0x29313d)
  }
 }


 function lobby(t,x,z,w){
  t.box(x,2.335,z+.231,w,5.119,.614,0x233846);
  for(let j=-2;j<=2;j++){
   trim(t,x+j*w*.183,2.248,z+.61,w*.166,3.521,.182,0x426273);
   trim(t,x+j*w*.183,2.24,z+.726,.087,3.561,.134,brushed)
  }
  trim(t,x,4.417,z+.691,w,.477,.57,ink);
  trim(t,x,1.413,z+.855,w-.195,.083,.078,0xbd684c);
  t.box(x,5.115,z+2.298,w+3.933,.439,4.874,0x9fb5b9);
  for(let j=0;j<3;j++)trim(t,x,5.39,z+1.199+j*1.708,w+3.991,.113,.141,0xe1e6df);
  for(let j=-4;j<=4;j++){
   trim(t,x+j*(w+3.789)/8,5.191,z+2.4,.116,.606,5.026,0xd6e0d8);
   trim(t,x+j*(w+3.789)/8,4.856,z+2.397,.114,.077,4.897,0xe2e3dc);
   if(j%2)brace(t,[x+j*1.553,5.25,z+4.669],[x+j*1.553,8.568,z+.396],.044,0x889aa1,4)
  }
  for(const q of [-1,1]){
   trim(t,x+q*(w*.5+.08),2.364,z+.809,.156,5.044,.233,0x92aab0);
   trim(t,x+q*w*.272,1.453,z+.903,.099,1.138,.094,0xc4c9bb);
   trim(t,x+q*w*.345,4.291,z+.863,w*.291,.091,.092,0xabbaaf)
  }
  trim(t,x,5.037,z+4.77,w+3.994,.48,.152,0xd3dacf);
  deckSlab(t,x,z+2.476,w+2.712,4.252,.344,1.178,0xbabdbd);
  t.stairs(x,z+4.76,w+2.642,.344,4,.358)
 }
 function bridge(s,len,depth,front){
  const z=depth*.5,t=setAxis(s,45,0,front?PI:0);
  t.block(0,0,len,depth,-2.729,slab+2.723,0,0x345061,0xc9cbca);
  for(const dir of [-1,1]){
   const f=setAxis(t,0,0,dir===1?0:PI);
   WirelessValley.pane(f,0,z+.046,len,.051,slab-.162,Math.round(len/2.77),5,0x9bd5ed);
   for(let j=0;j<=35;j++)trim(f,len*(j/35-.5),slab*.5,z+.131,.092,slab,.214,ink);
   for(let j=0;j<5;j++){
    const y=5.693+j*4.194;
    trim(f,0,y-.157,z+.179,len,.902,.24,blue);
    trim(f,0,y+.308,z+.232,len,.136,.267,0x648899)
   }
   if(front&&dir===-1){
    rail(f,-len*.5+.22,-8.988,z-.161,slab);
    rail(f,8.988,len*.5-.22,z-.161,slab)
   }else rail(f,-len/2+.22,len/2-.22,z-.161,slab)
  }
  lobby(t,0,z,15.378);
  deck(t,0,0,len,depth-.114);
  for(const side of [-1,1]){
   trim(t,side*21.248,slab+.319,1.136,6.569,.546,22.233,0xe2e2dd);
   for(let k=-4;k<=4;k++){
    const u=side*20.898,v=1.16+k*2.183;
    trim(t,u,slab+1.073,v,4.822,.985,1.927,0xa7b3b1);
    trim(t,u,slab+1.643,v,4.608,.179,1.904,brushed)
   }
   recordPrism(t,rectangle(side*21,1.139,6.474,22.584),slab,slab+1.721);
   for(let j=0;j<3;j++)trim(t,side*(15.372+j*.77),slab+.184,0,.396,.192,24,0xafbab9);
   if(front)for(let j=-4;j<=4;j++){
    const x=side*20.898,v=1.16+j*2.183;
    for(const q of [-1,1]){
     t.post(x+q*1.152,slab+1.768,v,.721,.085,0x616f73);
     t.post(x+q*1.152,slab+1.845,v,.186,.083,0xd5d7d5)
    }
    trim(t,x,slab+.975,v+.983,4.357,.088,.092,0xdfdfd5)
   }
  }
  for(let j=-6;j<=6;j++)trim(t,j*2.316,slab+.025,0,.044,.019,depth-.239,0x999ea1);
  for(let j=-6;j<=6;j++)trim(t,0,slab+.024,j*2.462,29.973,.027,.041,0x959ea3);
  if(front){
   // Oblique joints and the curved inset along the podium garden.
   // Keep the deck behind the middle lobby clear for the two links.
   const bay=t.x<358?1:-1;
   const band=(u,v,x,z,w,c,h=.059)=>trim(t,(x+u)*.5,slab+h,(v+z)*.5,Math.hypot(x-u,z-v),.036,w,c,Math.atan2(z-v,x-u));
   for(let q of [-1,1]){
    band(q*11.87,-17.616,q*11.87,17.609,.718,0x777c78);
    band(-17.258,q*12.976,17.258,q*12.976,.238,0xa1a39d,.106)
   }
   t.cap([[bay*10.667,-2.35],[bay*11.261,10.021],[-bay*6.147,10.021]],slab+.092,0xabaeab);
   band(-bay*14.227,16.116,bay*14.328,-5.226,.46,0x989b97,.123);
   band(-bay*7.735,-16.13,bay*12.342,-1.059,.243,0x666f71,.114);
   for(let i=0;i<15;i++){
    const p=j=>[bay*(5.184+7.34*Math.cos(j*.177)),7.932+6.735*Math.sin(j*.177)];
    band(...p(i),...p(i+1),1.965,0xbfa997,.134)
   }
   for(const dir of [-1,1]){
    const u=dir*bay*8.112,v=dir*10.772;
    planter(t,u,v,dir>0?4.898:4.316,dir>0?3.123:2.486,slab,dir===1);
    for(let i=0;i<11;i++){
     const u0=u+Math.cos(i*2.398)*Math.sqrt(i)*.875,v0=v+Math.sin(i*2.398)*Math.sqrt(i)*.564;
     const col=dir<0?(i%4?0x884433:0x678436):i%2?0x6e8d43:0x497138;
     t.band(u0,v0,.956,.893,slab+.66,slab+1.057+.086*(i%4),col,8);
     t.band(u0,v0,.893,.307,slab+1.057+.086*(i%4),slab+1.414+.087*(i%4),col,8)
    }
   }
  }else planter(t,-6.84,7.182,4.53,2.81,slab,false)
 }
 function rail(t,u,v,z,y){
  const n=Math.ceil((v-u)/2.059);
  trim(t,(u+v)/2,y+.226,z,v-u,.455,.21,0xaeb5b6);
  trim(t,(u+v)/2,y+1.14,z,v-u,.081,.089,0x607176);
  for(let i=0;i<=n;i++)trim(t,lerp(u,v,i/n),y+.718,z,.056,.799,.073,0x63737a);
  recordPrism(t,rectangle((u+v)/2,z,v-u,.149),y-.2,y+1.165)
 }
 function deck(t,u,v,w,d){
  const q=rectangle(u,v,w,d);
  t.cap(q,slab+.012,0xc9ccca);
  addShape(q.map(p=>t.pt(...p)),t.base+slab-.948,t.base+slab+.011,()=>t.base+slab+.011)
 }
 function planter(t,u,v,rx,rz,y,dark){
  const points=t.ring(u,v,rx,24,rz/rx);
  t.mass(points,y,.531,0,0xeeeae0,0x6f553e);
  t.cap(t.ring(u,v,rx-.23,24,(rz-.23)/(rx-.23)),y+.562,dark?0x486335:0x89443f);
  const n=quality===0?20:38;
  for(let j=0;j<n;j++){
   const a=j*2.399,dist=.836*Math.sqrt((j+1)/n),x=u+rx*dist*Math.cos(a),z=v+rz*dist*Math.sin(a);
   const h=.888+.379*(1-dist)+.208*Math.sin(j*8.23),r=Math.min(rz*.314,rx*.148)+.19*j%3*.051;
   const c=dark?j%2?0x73864a:0x456237:j%3?0x934d45:0xa44844;
   t.band(x,z,r*.793,r,y+.549,y+h-.08,c,7);
   t.band(x,z,r,.046,y+h-.08,y+h+.187,j%5?c:0x566936,7)
  }
 }
 function link(s,q){
  // The east-west service drive passes *below* two links. Keep both
  // ground clearance and the continuation of each upper walking surface.
  const t=setAxis(s,q*45,30.25),h=6.19,w=18.316,d=24.625;
  t.box(0,(slab+h)/2,0,w,slab-h,d,0x35556b);
  for(const side of [-1,1]){
   const f=setAxis(t,0,0,-side*PI/2);
   WirelessValley.pane(f,0,w*.5+.029,d,h+.278,slab-.38,9,4,0x97c3d9);
   for(let k=0;k<15;k++)trim(f,(k-7)*1.662,(h+slab)*.5,w*.5+.112,.134,slab-h,.192,ink);
   for(let j=0;j<=4;j++)trim(f,0,lerp(h+.257,slab-.412,j/4),w*.5+.135,d,.659,.221,j===4?brushed:blue);
   rail(f,-12.281,12.281,w*.5-.152,slab);
   if(side===1)for(let j=-2;j<=2;j++)trim(f,j*4.936,h-.155,.056,.471,.336,w,0xbcc2c3);
   if(q===-side){
    // Return at the high edge against the back row.
    const r=setAxis(t,0,12.269);
    trim(r,0,slab-.201,.12,w,.293,.318,0xc6cece)
   }
  }
  for(let j=-4;j<=4;j++)trim(t,j*1.932,h-.081,0,.13,.149,d,0xc8ced2);
  deck(t,0,0,w,d+.167);
  for(const side of [-1,1]){
   trim(t,side*6.024,slab+.106,0,4.598,.168,22.843,0xb6bcb6);
   for(let i=0;i<12;i++)trim(t,side*6.024,slab+.269,i*1.711-9.489,4.407,.157,1.513,i%3?0xc5c9c4:0xb1b8b8)
  }
 }
 function shade(add){
  for(const q of [-1,1]){
   for(let j=0;j<5;j++)add(358+q*(40.7+j*5.311),2018.678+(j%2)*1.422,72+(j*4+q*9)%18,4);
   for(let j=0;j<4;j++)add(358+q*(30.345+j*3.962),2020.414+j*2.193,29+(j*3+q*4)%11,4);
   for(let j=0;j<5;j++)add(358+q*(89.92+j*4.981),2019.538,85+(j*8+q*6)%16,4);
   for(let j=0;j<4;j++)add(358+q*(49.173+j*4.085),2024.653,57+j*6,4);
   for(let j=0;j<3;j++)add(358+q*(3.597+j*1.771),2030.376+j*.339,28+4*j,4)
  }
 }
 function arc(s,q,glass,hedge){
  // The descending opening turns ninety degrees at the west/east end
  // of the two glazed roofs. Cap the visible ramp at grade. No garage
  // layout is assumed beyond the covered mouth.
  const floor=height(s.x+q*44,2029.1)-s.base,bluegrey=0x657f85,pale=0xe5e0d1;
  const path=(t,k)=>{
   const r=13.947+k;
   if(t>1)return [q*(47.917+(t-1)*22.648),-57.813+r,0];
   const a=t*PI/2;
   return [q*(47.917-r*Math.cos(a)),-57.813+r*Math.sin(a),a]
  };
  const flat=(t,k,y)=>{const [x,z]=path(t,k);return [x,floor+y,z]};
  const pos=(t,k)=>flat(t,k,3.864+.463*(1-k*k/12)+.051*k+.366*Math.min(1,t));
  const steel=(p,r,col,size)=>brace(s,p,r,size,col,5);
  const n=20,point=j=>j<12?j/12:1+(j-12)/12;
  // The opaque bands are on the edge and at the last segment of each roof.
  for(const k of [-3.366,3.366])for(let j=3;j<n;j++){
   const a=point(j),b=point(j+1);
   steel(pos(a,k),pos(b,k),0xb3c7c7,.117)
  }
  for(let j=0;j<n;j++){
   const a=point(j),b=point(j+1),avg=(a+b)*.5;
   const [x,z,u]=path(avg,0),[x0,z0]=path(a,0),[x1,z1]=path(b,0);
   const len=Math.hypot(x0-x1,z0-z1);
   trim(s,x,floor+.091,z,len+.127,.162,6.397,[0x586267,0x4d595d,0x394448,0x313839,0x293135,0x253034][Math.min(5,Math.floor(j/2))],q*(PI/2-u));
   for(const side of [-1,1]){
    const k=side*3.479;
    const [X,Z]=path(avg,k);
    s.box(X,floor+.037,Z,len*(j<12?1+k/13.947:1)+.07,1.396,.367,pale,q*(PI/2-u));
    steel(flat(a,k,.733),flat(b,k,.733),0xe8e9e1,.121);
    if(j>=3&&j%2){
     s.post(X,floor+2.498,Z,.153,3.811,bluegrey);
     steel([X,floor+3.346,Z],pos(b,k),bluegrey,.093);
     steel([X,floor+3.346,Z],pos(a,k),bluegrey,.093)
    }
   }
   if(j<3)continue;
   if(j>=12&&j%2===0){
    steel(pos(a,-3.346),pos(a,3.346),0x7d9094,.061);
    for(let sign of [-1,1])
     steel(flat(a,3.471*sign,3.449),pos(a,2.166*sign),0x819399,.053)
   }
   for(let l=-2;l<=2;l++){
    const k=l*1.707;
    steel(pos(a,k),pos(b,k),l%2?0x718d91:0x73919a,Math.abs(l)===2?.122:.063);
    if(l===2)break;
    const h=k+1.707;
    for(const f of (j===n-1?[a,b]:[a]))steel(pos(f,k),pos(f,h),0x5f757d,.058);
    glass.quad(s.v(...pos(a,k)),s.v(...pos(b,k)),s.v(...pos(b,h)),s.v(...pos(a,h)),0xb5e6ed);
    if(!(j%2))steel(pos(a,k),flat(a,h,3.886),0x7f979b,.033)
   }
  }
  // A low cross rail prevents the player disappearing through the end.
  const [u,v]=path(point(n),0);
  s.box(u,floor+.822,v,.328,2.971,7.118,0x44525a);
  for(let k=-3;k<=3;k++)trim(s,q*(59.781+k*.409),floor+.187,-43.883,.142,.019,5.751,0xc2c0aa);
  const line=(k,j)=>path(point(j),k).slice(0,2);
  hedge.line(s,Array.from({length:20},(_,j)=>line(4.454,j)),1.217,.811,0x667c36);
  hedge.line(s,Array.from({length:14},(_,j)=>line(5.238,j+1)),.58,.529,0x853531);
  hedge.line(s,Array.from({length:13},(_,j)=>line(-4.131,j+1)),.971,.626,0x73903b);
  for(let j=2;j<19;j++){
   const [u,v]=line(4.793,j);
   hedge.ball(s,u,v,.57+.183*Math.sin(j*5.47),.911+.298*Math.cos(j*7),
    j%3?0x829542:0x794136)
  }
 }
 // The stone field, crossing fans and drop-off are one surface. Keeping
 // the bands in a single UV space also avoids coplanar strips at the bends.
 function paving(s){
  const W=228,L=46,scale=quality?13:7,c=canvas(W*scale,L*scale);
  const stamp=canvas(336),tints=['#bfc3c4','#cccfcf','#bac1c3','#c1c4c3','#cacbc7','#b2b9be'];
  let seed=3861;
  const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  stamp.fillStyle='#8c9599';stamp.fillRect(0,0,336,336);
  for(let i=0;i<12;i++)for(let j=0;j<12;j++){
   const x=i*28,z=j*28;
   stamp.fillStyle=tints[Math.floor(rnd()*6)];stamp.fillRect(x+1,z+1,27,27);
   stamp.fillStyle='#fff7d955';stamp.fillRect(x+1,z+1,26,1);
   for(let k=0;k<67;k++){
    stamp.fillStyle=k%3?'#f6f3e72c':'#4653662b';
    stamp.fillRect(x+1+rnd()*26,z+1+rnd()*26,1.64,1.3)
   }
  }
  c.scale(scale,scale);c.translate(W*.5,64);
  const finish=(x,z,w,d,col)=>{c.fillStyle=col;c.fillRect(x,z,w,d)};
  const grid=(size,tint)=>{
   c.save();c.scale(size/336,size/336);c.fillStyle=c.createPattern(stamp.canvas,'repeat');
   c.fillRect(-126*336/size,-69*336/size,252*336/size,60*336/size);
   c.restore();if(tint)finish(-120,-66,240,59,tint)
  };
  grid(14,'#ecdfc657');
  for(const z of [-35.012,-32.072,-27.386])finish(-110,z,220,.145,'#dbd1bf');
  finish(-105,-27.81,210,.638,'#cab684');
  c.lineJoin='round';
  const lane=[[-114,-37.96],[114,-37.96]];
  road(c,lane,7.111,'#999c9b');road(c,lane,6.712,'#a7a8a6');
  finish(-114,-61.56,228,.438,'#cea759');
  for(const q of [-1,1]){
   c.save();c.scale(q,1);
   // A fan of checkerboard granite out from both side canopies.
   const angled=(u,v,x,z,w)=>{
    c.save();const a=Math.atan2(z-v,x-u),n=Math.hypot(x-u,z-v);
    c.translate(u,v);c.rotate(a);c.beginPath();c.rect(0,-w/2,n,w);c.clip();
    for(let i=0;i<n/.763;i++)for(let j=-7;j<7;j++)
     finish(i*.763,j*.763,.752,.752,[(i+j)%2?'#e1e1d9':'#adafaf','#cfceca','#bfc0bd'][rnd()<.73?0:1+(i+j+11)%2]);
    c.restore()
   };
   angled(42.747,-23.877,26.275,-40.331,6.681);
   angled(75.898,-48.706,92.913,-31.7,5.678);
   const lane=[[15.539,-64],[15.569,-48.117],[16.517,-44.945],[19.821,-41.523],[26.724,-38.2],[35.59,-37.969],[62.18,-37.961],[68.935,-38.72],[74.195,-42.23],[77.913,-48.73],[77.913,-64]];
   road(c,lane,7.851,'#8b9291');
   road(c,lane,7.381,'#a8afae');
   c.setLineDash([2.97,4.816]);
   road(c,[[33.848,-37.933],[65.577,-37.933]],.141,'#eceddf');c.setLineDash([]);
   for(let i=0;i<6;i++)finish(74.497,-56.343+.9*i,6.843,.26,'#e2e1d6');
   for(let j=0;j<=8;j++){
    const u=44.11+2.681*j;
    finish(u,-42.671,.089,3.72,'#eee6d6')
   }
   finish(44.11,-38.986,21.53,.078,'#eee6d6');
   finish(24.884,-61.392,48.074,.41,'#cfb36d');
   c.restore()
  }
  // The centre walk is flush with both drop-off lanes. The main door
  // is framed by a gold line and a finer, lighter field of stone.
  c.save();c.beginPath();c.moveTo(-21.781,-64);
  for(const [x,z]of [[-21.781,-42.24],[-32.82,-37.41],[-13.215,-26.634],[-7.212,-18.64],[7.212,-18.64],[13.215,-26.634],[32.82,-37.41],[21.781,-42.24],[21.781,-64]])c.lineTo(x,z);
  c.closePath();c.clip();grid(8.794,'#f4f6f536');
  for(let q of [-1,1]){
   const lane=[[q*10.567,-63.991],[q*10.567,-42.715],[q*11.851,-40.513],[q*20.718,-35.584]];
   road(c,lane,.364,'#d9dcdb');road(c,lane,.146,'#939fa2');
   for(let j=0;j<5;j++)finish(q>0?5.714:-8.469,-59.171+j*2.283,2.755,.211,'#e6ebeb')
  }
  finish(-7.527,-32.849,15.054,12.211,'#e1e1ce77');
  finish(-34,-31.811,68,.779,'#d0b786');
  for(let j=-2;j<=2;j++)finish(j*1.737,-31.792,.071,7.981,'#a9a99e');
  c.restore();
  // Fine grain is only needed at pedestrian distance.
  if(quality)for(let i=0;i<25021;i++)
   finish(W*(rnd()-.5),-64+L*rnd(),.093,.083,i%2?'#ffffff33':'#4f504426');
  const map=texture(c);map.anisotropy=8;
  const p=new Batch();groundPatch(p,s.x,s.z-41,W,L,0,.076);
  const mat=seasonal(new T.MeshLambertMaterial({map,side:T.DoubleSide}),'paving');
  const o=p.build(mat,false,true);o.name='Future Network · forecourt stonework'
 }
 function axis(s){
  const sheet=new Batch(),glass=new Batch(),tile=(x,z,w,d,c,h=.065,a=0)=>groundPatch(sheet,s.x+x,s.z+z,w,d,a,h,c);
  const dark=0x8b969b,hedge=new SEUHedges();
  s.floor=(x,z)=>height(...s.pt(x,z))-s.base;
  paving(s);
  for(const q of [-1,1]){
   const u=q*45,y=height(s.x+u,2025)-s.base;
   link(s,q);
   tile(q*51.796,-53.347,39.4,13.514,0x99b553,.11);
   tile(q*98.43,-55.22,30.96,10.125,0x85924d,.112);
   tile(q*65.681,-47.51,10.935,8.953,0x8a9c50,.111);
   arc(s,q,glass,hedge);
   // Slim stems in the two grass islands and a low kerb in the gap.
   for(let i=0;i<4;i++){
    const x=q*(21.396+1.823*i),z=-47.935+.354*i,H=s.floor(x,z);
    s.post(x,H+.473,z,.088,.914,0x737c7b);
    s.post(x,H+.928,z,.108,.141,0xfff7d9);
    s.post(x,H+1.036,z,.113,.068,0x60686c)
   }
   for(const [dx,dz,h]of [[38.984,-56.114,1.582],[40.092,-52.513,1.844],[43.851,-51.743,1.419],[51.178,-50.972,1.977],[57.197,-52.228,1.616],[59.872,-55.643,2.627],[65.968,-51.747,2.138]])
    hedge.ball(s,q*dx,dz,h*.737,h,0x678d39);
   hedge.bed(s,q*53.671,-60.081,34.615,.769,.684,0x6b913c);
   for(let k=0;k<3;k++){
    const x=q*(33.79+k*15.911),z=-61.728,H=s.floor(x,z);
    trim(s,x,H+.141,z,2.247,.047,.29,0x948a77)
   }
   for(const x of [q*13.685,q*76.617,q*101.986]){
    if(x>101)continue;
    const y=height(s.x+x,2055.46)-s.base;
    const t=setAxis(s,x,-21.336,-Math.sign(x)*.312);
    const base=y-.168;
    t.mass(t.ring(0,0,8.241,32,.356),base,.529,0,0xdbd5c9,0x71553b);
    t.cap(t.ring(0,0,8.095,32,.34),base+.541,0x4f612e);
    t.floor=()=>base+.455;
    for(let j=0;j<25;j++){
     const k=j*2.398,dist=Math.sqrt((j+1)/25)*.88;
     hedge.ball(t,Math.cos(k)*dist*7.8,Math.sin(k)*dist*2.3,.76+.21*Math.sin(7*j),.57+.31*(1-dist),
      j%8<2?0x8d4036:j%3?0x698432:0x728c41)
    }
    for(let j=0;j<5;j++)hedge.ball(t,-5.551+j*2.711,.785*Math.sin(j*1.21),1.055,
     1.54+.57*Math.cos(j*2.876),j%3?0x60883d:0x9eb84d)
   }
   for(let j=-3;j<=3;j++){
    const x=q*(88.439+j*1.365),z=-24.667;
    s.post(x,height(s.x+x,s.z+z)-s.base+.345,z,.106,.83,0x757e82)
   }
  }
  eastMarker(s,hedge);
  const y=height(358,2025)-s.base;
  const pad=[];
  for(let k=0;k<4;k++)for(let i=0;i<=6;i++){
   const a=(k+i/6)*PI/2;
   pad.push([(k===0||k===3?7.1:-7.1)+2.24*Math.cos(a),-50.11+(k<=1?5.72:-5.72)+2.24*Math.sin(a)])
  }
  s.mass(pad,y-.571,.866,0,0xa8a499,0x929a57);
  const raised=setAxis(s,0,0);
  raised.floor=()=>y+.263;
  for(const [k,h,col,w]of [[-52.565,.506,0xa1a044,1.521],[-50.991,.68,0xa23231,1.906],[-49.183,.742,0x708d2e,2.02],[-47.476,.814,0x5b752d,1.961]]){
   const spine=Array.from({length:19},(_,i)=>[(i-9)*.958,k+.961*Math.sin((i-9)*.349)]);
   hedge.line(raised,spine,w,h,col)
  }
  hedge.bed(raised,0,-44.603,15.862,2.514,.625,0x628339);
  hedge.bed(raised,0,-55.466,16.283,3.862,.337,0xb9b351);
  for(let j=-1;j<2;j++)hedge.ball(raised,j*3.216,-45.976,1.51,1.139,0x425a2a);
  const t=setAxis(s,0,-55.207,PI);
  t.box(0,y+.759,0,7.369,.89,.712,0x938469);
  // Short, sunlit relief. The name on the low panel is partly obscured.
  for(let j=-5;j<6;j++)trim(t,j*.577,y+.806,.394,.412,j%2?.437:.633,.124,j<-2?0xf2b34e:0xe2e6db);
  hedge.finish();
  tile(-111.758,.49,5.636,34.181,dark,.051);
  for(let i=0;i<=12;i++)tile(-111.685,-15.936+i*2.752,5.569,.124,0xe6e7df,.085);
  // Two low, narrow roofs beside Shangqinhuai Avenue in the overhead
  // image, on a parcel previously covered by a single 46 m block.
  for(const [x,z,w,d]of [[196.538,2052.31,7.69,33.634],[215.984,2053.145,9.162,48.119]]){
   const f=setAxis(s,x-s.x,z-s.z,-.018);
   f.block(0,0,w,d,-1.43,5.232,0,0xb4afa3,0xc4c2b9);
   for(let j=-1;j<=1;j+=2){
    trim(f,j*w*.49,3.921,0,.188,.199,d+.274,brushed);
    for(let k=1;k<d/3.93;k++){
     const u=(k*3.93-d*.5);
     trim(f,j*w*.5,1.848,u,.141,1.759,2.849,0x546772)
    }
   }
   for(let k=0;k<20;k++)trim(f,0,3.84,(k/19-.5)*d,w-.041,.082,.093,0xadb2b2)
  }
  sheet.build(seasonal(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),'paving'),false,false);
  glass.build(new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.74,side:T.DoubleSide,depthWrite:false,shininess:33}),false,false)
 }
 return {prepare,paint,clear,shade,build}
})();
