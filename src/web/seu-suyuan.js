'use strict';
// Qingshui Xiyuan, west of Suyuan Avenue. The 2022 street photograph
// identifies B1 and the parking fin; the 2023 school notice only identifies
// the estate. None of these 14 blocks is assigned a dorm number or tenant.
const SEUSuyuan=(()=>{
 const active=new WeakSet(),photo='https://js.cri.cn/20220701/91b871f1-c300-ba79-1ecf-92b3d16440e5.html';
 const white=0xf3f2eb,sage=0xb6c0b1,slate=0x556268,leaves=0x6f8856,
  blue=0x274775,brick=0xc0784d,ink=0x2d393e,aluminium=0xb2bcbf,green=0x768783;
 // Estimated at the foot of each wall. Roof positions shift SE in the
 // oblique view. Keep the high stair cores separate from the floor plates.
 const towers=[
  [-1099,1210,44,21,18],[-1019,1207,43,21,18],[-945,1204,43,21,18],
  [-1065,1269,43,22,18],[-983,1266,43,22,18],[-903,1262,43,22,18],
  [-829,1243,44,19,26],[-758,1249,43,19,27],[-706,1232,44,19,26],
  [-1026,1332,44,20,18],[-944,1326,43,21,18],
  [-846,1321,44,19,27],[-786,1310,44,19,26],[-713,1290,44,19,27]
 ];
 const courts=[[-1127.5,1122,98,49],[-1014,1119,72,51],[-923,1112,76,51],[-830,1109,81,51]];
 const plaza=[[-870,1168.7],[-734.58,1164.72],[-713.2,1144.69],[-685.38,1172.68],
  [-685.03,1199.42],[-869.1,1204.58]];
 const streetLine=plaza.slice(0,4);
 const sideStreet=[[-697.51,1120.196],[-708.12,1111.57],[-711.405,1105.671],[-720.21,1076.06],[-728.667,1052.548]];
 const box=(x,z,w,d,a)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>
  [x+(u*w*Math.cos(a)-v*d*Math.sin(a))*.5,z+(u*w*Math.sin(a)+v*d*Math.cos(a))*.5]);
 function prepare(d,paths,info,junctions){
  if(active.has(d)||d.k!=='seu'||d.roads[143]?.[5]!=='residential')return;
  active.add(d);
  const put=(key,title,x,z,h,l,a,p,n,extra={})=>{
   let t=0;
   for(let i=0;i<p.length;i++){const [X,Z]=p[i],[u,v]=p[(i+1)%p.length];t+=X*v-Z*u}
   d.b.push({id:'seu-sy-'+key,n:title,suyuan:key,x,z,h,l,az:a,p:[p],a:Math.abs(t*.5),k:'edu',s:0,i:1,roof:'',
    sourceLabel:n,sourceUrl:photo,...extra})
  };
  put('b1','清水西苑 · B1 沿街商业',-778.171,1181.583,16.638,4,0,plaza,
   '国际在线江苏 · 2022 年清水西苑入口照片。台阶、进深及背街建筑估绘',
   {alias:'B1 苏源研究生公寓 东南大学苏源接驳 清水西苑东口'});
  for(const [j,[x,z,w,v,l]] of towers.entries()){
   const a=j>=9?-.088:j>5?-.026:-.043;
   put('ap'+j,'清水西苑 · '+(j<3?'北排':j<9?'中排':'南排')+'公寓（自西向东第'+(j<3?j+1:j<9?j-2:j-8)+'栋）',
    x,z,3.033*l+1.12,l,a,box(x,z,w,v,a),'清水西苑外观 · 层数与颜色为估算。位置按行列描述，未核定楼号及使用单位',{bank:j})
  }
  for(const [j,[x,z,w,v]] of courts.entries()){
   put('ct'+j,'清水西苑 · 北侧院落（自西向东第'+(j+1)+'组）',x,z,24.51,7,-.0356,box(x,z,w,v,-.0356),
    '清水西苑北侧轮廓据影像估算，层数、立面和用途未核实',{court:j})
  }
  const off=new Set([5362,5379,5380,5360,5369,5372,5370,5366,5025,5390,5375,5422,5402,5393,5423,5374,5429,
   5024,5384,5045,5389,5368]);
  d.backdrop=d.backdrop.filter(([id])=>!/^glob-146\d{4}$/.test(id)||!off.has(+id.slice(-4)));
  // Both original endpoints are preserved. Join the parking approach
  // at the centreline rather than leaving an isolated driveable strip.
  const ps=d.roads[143][2];
  ps.splice(2,0,[-737.041,1154.036],[-730.19,1150.753],[-701.979,1123.839],sideStreet[0],[-691.25,1117.748],
   [-683.91,1116.062],[-671.283,1115.44]);
  info.set(ps,{i:143,active:true,one:0,name:'',asphalt:'seuEmpty'});
  const i=d.roads.length;
  d.roads.push(['road',6.914,sideStreet,0,'','residential']);junctions[i]=[0,0,null];
  info.set(sideStreet,{i,active:true,one:0,name:'',asphalt:'seuEmpty'});
  const path=(w,ps)=>{
   d.roads.push(['walk',w,ps,0,'','footway']);paths.set(ps,'seuStone')
  };
  path(3.664,[[-1170,1178],[-1113,1176.31],[-887,1168.501],[-875,1166.101],[-868,1163.511],[-735.401,1159.837],
   [-714.686,1138.87],[-704,1132],[-695,1128],[-688.51,1127.77]]);
  path(3.425,[[-690.62,1118.325],[-688.51,1127.77],[-682.06,1146.557],[-673.55,1175.82],
   [-665.77,1200.13],[-663.41,1215.929],[-663.042,1250.017],[-669.133,1261.87],
   [-698,1267.761],[-729,1273.22],[-760,1284],[-839.591,1293.324],[-884.173,1294.18],
   [-926.312,1292.38],[-1008.186,1294.488],[-1054.201,1301.022]]);
  path(3.81,[[-1082.91,1175.334],[-1064.166,1201.794],[-1051.802,1221.08],[-1034.913,1244.025],[-1019.346,1277.46],
   [-1008.186,1294.488],[-987.618,1339.533]]);
  path(4.18,[[-999.11,1172.31],[-981.412,1203.61],[-966.24,1224.79],[-950.44,1250.024],[-926.312,1292.38],
   [-905.872,1335.911]]);
  path(3.68,[[-898.457,1168.81],[-898.31,1200.81],[-872.174,1240.794],[-869.126,1285.46],[-884.173,1294.18],
   [-883.491,1345.87]]);
  path(3.55,[[-779,1161.197],[-778.27,1154.1],[-780.002,1146.122],[-781.276,1103.183],
   [-793.71,1056.44]]);
  d.trees=d.trees.filter(([x,z])=>!clear(x,z))
 }
 function clear(x,z){
  return x> -1207&&x< -633&&z>1038&&z<1355&&x< -672+.312*(z-1113)&&x> -1210+.568*(z-1120)
 }
 function housing(s){
  const j=s.b.bank,[,,w,d,floors]=towers[j],h=s.b.h,H=h-1.11;
  const tone=j===6||j===7||j===11?0xabb9aa:j%4?0xc5cfca:0xcecebf;
  // Repeated horizontal window bands and the offset orange stair slot
  // on the northern elevations, behind a grey and a white end blade.
  s.block(0,0,w,d,-3.7,4.016,0,0x919e9c,0x969c92);
  s.block(0,0,w,d,.316,H-.316,floors,tone,0xb6b4a4,4);
  const u=w*.146;
  s.block(-u,-d*.5,6.881,2.947,-1,H+1.612,0,brick,0xb0a38d);
  for(let y=1.215;y<H;y+=3.033){
   s.box(-u,y+.563,-d*.5-1.489,5.575,1.116,.079,0x455659);
   s.box(-u,y+.42,-d*.5-1.553,5.575,.068,.107,aluminium)
  }
  for(let a of [-1,1]){
   s.box(-u+a*3.649,(H+1.319)*.5,-d*.5-.965,.806,H+2.916,2.36,a===1?0xc4885b:0xad684b);
   s.box(w*.36*a,H*.5,-d*.5-.263,.829,H+1.465,.807,green);
   s.box(w*.36*a,H*.5,d*.5+.224,.683,H+1.6,.652,white);
   s.box(w*.489*a,H*.5,0,.657,H+1.433,d+.821,0xdadfdc);
   s.box(w*.5*a,H*.5,0,.766,H+.16,3.42,green);
   for(let k of [-1,1])s.box(w*.5*a,H*.5,k*(d*.5-1.004),.818,H+.764,2.36,white);
   s.box(0,H+.417,a*d*.511,w+.654,.875,.643,white);
   s.box(w*.5*a,H+.435,0,.488,.84,d+.323,white);
   s.block(a*(w*.5-5.65),-d*.5+4.12,7.485,6.213,H,2.141,0,0xc3c8bc,0x97978c);
   s.box(a*(w*.5-5.65),H+2.367,-d*.5+4.12,7.942,.558,6.49,white);
   for(let k=-1;k<=1;k++)s.box(a*10+k*1.656,H+.581,5.323,1.392,1.021,2.57,aluminium)
  }
  s.box(-u,.865,-d*.5-1.556,4.46,3.267,.381,ink);
  s.box(-u,3.865,-d*.5-2.928,6.712,.444,3.433,white);
  s.block(-u,-d*.5+2.527,9.557,8.913,H+.129,3.265,0,0xadb8b4,0x999589)
 }
 function yard(s){
  const k=s.b.court,[,,w,d]=courts[k],h=s.b.h;
  const wing=(x,z,w,d,t)=>{
   s.block(x,z,w,d,-3.035,3.42,0,0x8f9283,green);
   s.block(x,z,w,d,.385,t-.385,Math.round(t/3.411),0xcad6cc,0x959789,4);
   s.box(x,t+.315,z,w+.363,.696,d+.611,white);
   s.box(x,t+.68,z,w-1.56,.325,d-1.367,0x92988f)
  };
  wing(0,-d*.5+7.67,w,15.34,h);
  const end=k===0?w*.52:k===3?w*.827:w;
  wing((end-w)*.5,d*.5-6.38,end,12.76,h-3.268);
  for(let a of [-1,1])wing(a*(end*.5-5.1)+(end-w)*.5,1.29,10.2,d-28.1,a<0?h-1.974:h-5.19);
  for(let x=-w*.5+2;x<w*.5;x+=16.2)s.box(x,h+1.132,-d*.5+7.86,4.225,2.455,6.112,0xc3c6c2)
 }
 // The street wall changes direction twice. All entrances face *out*
 // from the elbows. Step the long western wing with the sloping pavement.
 function shops(parent){
  function unit(x,z,a){
   const s=setAxis(parent,x-parent.x,z-parent.z,a);
   s.base=height(x,z);return s
  }
  for(const [i,e] of segments(streetLine).out.entries()){
   const n=i===0?4:1,w=e.l/n;
   for(let j=0;j<n;j++){
    const m=w*(j+.5),s=unit(e.x+e.c*m,e.z+e.s*m,Math.atan2(e.s,e.c)+PI);
    const N=i?i===1?5:7:6,a=w/N,t=15.786;
    s.block(0,-6.633,w,10.322,-2.112,2.462,0,0x938e80,0xaaa89f);
    s.block(0,-6.633,w,10.322,.35,11.956,3,0xd3d8d8,0x969b93,4);
    s.block(0,-6.633,w,10.322,12.307,2.946,1,0xd0d6d0,0xa9adab,4);
    s.box(0,-.794,-.701,w,2.388,1.94,0xb3aea4);
    for(let k=0;k<3;k++)s.box(0,.348-k*.159,.039+k*.342,w,.26,.438,0xd4ccc0);
    for(let k=0;k<=N;k++){
     const X=k*a-w*.5;
     s.box(X,8.085,-.342,k===0||k===N?.79:.586,15.72,.826,white);
     if(k===N)continue;
     const u=X+a*.5;
     s.box(u,2.045,-1.438,a-.224,3.377,.211,0x4c6873);
     for(let r of [-1.5,-.5,.5,1.5])s.box(u+r*a*.216,1.951,-1.263,.077,3.094,.189,slate);
     s.box(u,2.833,-1.289,a-.183,.114,.18,aluminium);
     s.box(u,4.281,.112,a-.196,1.193,.178,blue);
     s.box(u,4.282,.21,a-.396,1.011,.095,(k+j*2)%4===1?blue:0xe9e8df);
     if(i===0&&j===3&&k===1){
      s.box(u,4.27,.285,a-.08,1.222,.129,blue);
      s.sign('公安  POLICE',u,4.277,.402,a-.69,.75);
     }else{
     const alt=(j+k*2)%7;
     // Colour panels for unreadable or changed commercial signs.
     const band=(k+j*2)%4===1?white:alt%2?0x6f4539:0x3a5984;
     s.box(u-a*.253,4.309,.284,.456,.47,.052,band,.785);
     s.box(u+.329,4.39,.282,a*.49,.13,.052,band);
     s.box(u+.321,4.174,.282,a*(.317+.064*Math.sin(alt)),.062,.052,band);
     }
     // Open galleries and slim handrails, visible at the two upper levels.
     for(let y of [5.237,8.896,12.499]){
      for(let v of [.384,.924])s.box(u,y+v,-.259,a,.057,.103,green);
      for(let l=1;l<7;l++)s.box(X+l*a/7,y+.501,-.275,.051,.941,.063,green)
     }
    }
    for(let y of [5.005,8.62,12.24,15.377])s.box(0,y,-.726,w+.153,.561,1.942,white);
    for(let y of [15.56,t+.251])s.box(0,y,-5.783,w,.128,11.967,white);
    for(let y of [1.46,2.815])s.box(0,y,-11.816,w,.142,.213,aluminium);
    if(i===0&&j===3){
     s.box(.202,8.714,-.12,5.364,17.995,2.675,slate);
     for(let k=1;k<4;k++)s.box(.204,2.515+3.765*k,1.241,2.213,.668,.154,0x344750)
    }
    if(i===2){
     s.box(-w*.5+.326,7.912,-5.672,.908,16.377,11.636,white);
     s.box(-w*.5+1.351,8.156,-.476,2.664,15.34,1.18,white);
     s.box(-w*.5+1.514,13.676,.181,2.079,1.98,.146,blue);
     s.sign('B1',-w*.5+1.514,13.649,.289,1.66,1.623);
     s.box(-w*.5-.164,13.646,-4.46,.224,1.99,2.806,blue);
     s.sign('B1',-w*.5-.31,13.656,-4.469,2.127,1.759,'#e8efed',-PI*.5)
    }
   }
  }
  // Join the two wings behind the arcade. These areas are visual masses,
  // with no claim of a surveyed floor plan or specific retail tenants.
  const s=unit(-713.191,1144.759,-.02);
  s.mass([[0,2.22],[6.899,9.109],[-6.534,9.061]],-.674,16.332,0,white,0x9ba7a2);
  s.box(.002,8.162,-.153,.821,16.317,.863,white);
  for(let [x,z,w,v,h]of [[-834.5,1194.6,67,11.443,11.9],[-732.754,1190.17,88.54,10.44,11.6],[-785.5,1203.4,134.636,4.66,4.72]]){
   const a=unit(x,z,-.0356);
   a.block(0,0,w,v,-2.163,h+2.163,Math.ceil(h/4),0xd5d4c5,0x9da9aa,0);
   a.box(0,h+.246,0,w+.422,.491,v+.284,0xd3d6c8)
  }
 }
 function build(s){
  if(s.b.bank!=null)housing(s);
  else if(s.b.court!=null)yard(s);
  else shops(s);
  return true
 }
 const r=-.30494,pt=(x,z)=>[-675.78+Math.cos(r)*x-Math.sin(r)*z,1137.46+Math.sin(r)*x+Math.cos(r)*z];
 // Avoid oversized UVs in the pull-out, and carry every stripe over
 // height-field seams with the same patch clipping used for the courts.
 function patch(g,x,z,w,d,a,h,col=0xffffff){
  const n=Math.ceil(w/9.84),m=Math.ceil(d/9.84),c=Math.cos(a),s=Math.sin(a);
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const u=w*((i+.5)/n-.5),v=d*((j+.5)/m-.5);
   groundPatch(g,x+u*c-v*s,z+u*s+v*c,w/n+.006,d/m+.006,a,h,col)
  }
 }
 function apron(x,z,b){
  if(x< -684-b||x> -647+b||z<1113-b||z>1163+b)return false;
  const a=x+675.78,t=z-1137.46,u=.95386*a-.30024*t,v=.95386*t+.30024*a;
  return u>5.84-b&&u<13.8+b&&v> -17.062-b&&v<23.94+b
 }
 function surface(mk){
  if(!active.has(D))return;
  const road=mk('seuEmpty'),stone=mk('seuStone'),walk=mk('seuWalk');
  patch(stone,...pt(-9.18,1.176),13.295,30.169,r,.076);
  // Taper the south end into the original lane and continue the edge of
  // the waiting apron without a strip of grass across the boarding line.
  const row=(v,min,max,h)=>{
   const pt3=(u,t)=>{const [x,z]=pt(u,t);return [x,height(x,z)+h,z]};
   for(let i=0;i<3;i++){
    const x=lerp(min,11.502,i/3),u=lerp(min,11.502,(i+1)/3);
    const y=lerp(max,11.502,i/3),q=lerp(max,11.502,(i+1)/3);
    const a=pt3(x,v),b=pt3(y,v+1),c=pt3(q,v+1),d=pt3(u,v);
    road.tri(a,b,c,white,[x/10,v/10,y/10,(v+1)/10,q/10,(v+1)/10]);
    road.tri(a,c,d,white,[x/10,v/10,q/10,(v+1)/10,u/10,v/10])
   }
  };
  for(let v=-20;v<26;v++){
   const l=t=>-2.696+Math.max(t-12,0)*.869;
   row(v,l(v),l(v+1),.098)
  }
  patch(road,-684.72,1116.278,16.3,8.191,-.161,.081);
  patch(road,-699.49,1119.79,11.17,8.442,-.535,.08);
  patch(road,-722.311,1071.066,27.799,53.611,r,.057);
  for(let a of segments(streetLine).out){
   const w=a.l/2,a0=Math.atan2(a.s,a.c);
   patch(stone,a.x+a.c*w+a.s*2.674,a.z+a.s*w-a.c*2.674,w*2+.029,6.26,a0,.046);
   patch(walk,a.x+a.c*w+a.s*5.817,a.z+a.s*w-a.c*5.817,w*2+.021,2.601,a0,.067)
  }
  // Sun-faded colour blocks directly northwest of B1.
  patch(stone,-757.893,1124.358,40.565,47.44,-.039,.046);
  patch(stone,-733.915,1117.084,23.47,52.707,-.039,.047)
 }
 function paint(g){
  if(!active.has(D))return;
  const stripe=(x,z,w,d,a,c=0xf6f2dc,h=.161)=>groundPatch(g,x,z,w,d,a,h,c);
  for(let j=-6;j<=6;j++){
   const p=j*.861;
   stripe(-717.785+p*.689,1138.818+p*.724,3.293,.403,-.758)
  }
  const curve=segments(D.roads[143][2]);
  for(let a of curve.out){
   if(a.x< -801)continue;
   for(let b of [-1,1])stripe(a.x+a.l*.5*a.c-a.s*b*3.076,a.z+a.l*.5*a.s+a.c*b*3.076,a.l+.032,.103,
    Math.atan2(a.s,a.c),b>0?0xe9bd61:white);
   if(a.x> -731&&a.x< -704)continue;
   for(let j=1.271;j<a.l-.88;j+=4.147)stripe(a.x+j*a.c,a.z+j*a.s,1.696,.116,Math.atan2(a.s,a.c))
  }
  for(let a of [-1,1]){
   stripe(...pt(a*1.897,.266),.104,17,r,0xd5af49);
   stripe(...pt(0,.266+8.5*a),3.85,.115,r,0xd5af49)
  }
  for(let j=-3;j<5;j++)stripe(...pt(10.89,j*4.288),.176,2.313,r,0xece7d8);
  stripe(...pt(-2.484,-2.991),.151,29.67,r,0xe1b547);
  stripe(...pt(3.242,18.541),.149,17.567,r-.716,0xe1b547);
  for(let a of [-1,1])for(let j=0;j<17;j++){
   const u=8.37*a,v=-20.219+2.564*j;
   stripe(-722.311+Math.cos(r)*u-Math.sin(r)*v,1071.066+Math.cos(r)*v+Math.sin(r)*u,5.427,.106,r)
  }
  stripe(-758.194,1124.614,39.29,46.086,-.039,0x68838a,.064);
  stripe(-758.61,1124.563,29.11,15.636,-1.61,0x89a693,.069);
  stripe(-734.076,1118.246,20.52,44.11,-.039,0x99aaa9,.071);
  for(let a of [-1,1]){
   stripe(-734.076+a*.24,1118.246+a*7.7,13.65,7.183,-.039,a>0?0xd39a62:0xb1b49e,.074);
   stripe(-758.61+a*7.392,1124.563-a*.292,.114,27.682,-.039,0xd4d8bd,.079)
  }
  for(let a of [-1,0,1])stripe(-758.61+.547*a,1124.563+13.784*a,14.93,.114,-.039,0xe0d9bd,.078)
 }
 function street(f,g){
  if(!active.has(D))return;
  const [x,z,dx,dz]=SEUCoach.bay,y=height(x,z);
  addShape(box(x,z,9.07,2.36,Math.atan2(dz,dx)),y-.28,y+3.19);
  // Waiting platform, slim steel posts and a roof with a central strip.
  const [U,V]=pt(-7.56,1.7),s=new Site({x:U,z:V,y:height(U,V),h:0},0,null,null,f,r);
  const at=(u,v)=>height(...s.pt(u,v))-s.base;
  for(let side of [-1,1]){
   s.box(side*2.281,3.401,0,1.182,.165,21.443,white);
   s.box(side*2.791,3.304,0,.136,.277,21.642,green);
   s.box(side*1.653,3.143,0,.098,.295,21.357,slate);
   for(let j=-2;j<=2;j++){
    if(j===0&&side===1)continue;
    const u=side*1.627,v=j*4.767;
    s.post(u,1.322,v,.097,3.878,slate);
    addShape(box(...s.pt(u,v),.202,.202,r),s.base-.636,s.base+3.214)
   }
  }
  s.box(0,3.393,0,3.397,.096,21.125,0x667b80);
  for(let j=-5;j<=5;j++)s.box(0,3.226,j*2.126,5.617,.152,.133,0xb1c2bc);
  for(let i=-1;i<2;i++){
   let a=4.751*i;
   s.box(-1.614,1.746,a, .163,2.045,4.148,slate);
   s.box(-1.509,1.723,a,.059,1.74,3.911,0xabc2c0);
   if(i===0)continue;
   for(let k=-1;k<=1;k++)s.box(-1.018+k*.19,at(-1.018,a)+.536,a,.174,.106,3.142,0xa87950);
   for(let k of [-1,1])s.box(-1.018,at(-1.018,a)+.204,a+k*1.22,.514,.658,.096,ink)
  }
  // Face the carriageway. No timetable, fare or operating hours are assumed.
  const label=setAxis(s,-1.359,0,-PI*.5);
  s.box(-1.407,1.97,0,.191,.67,3.121,0x206653);
  label.sign('苏源研究生公寓',0,1.97,.151,2.913,.527);
  s.box(-1.402,1.201,0,.181,.56,3.114,white);
  label.sign('橘园  ·  苏源  ·  无线谷',0,1.234,.151,2.899,.336,'#274e3e');
  const X=-711.89,Z=1123.46,A=-2.429,Y=height(X,Z);
  const u=new Site({x:X,z:Z,y:Y,h:0},0,null,null,f,A);
  const orange=0xf6a022;
  u.box(0,1.885,0,1.032,3.969,.113,orange);
  u.box(.038,1.836,-.17,.879,3.85,.304,0xe3851c);
  u.box(-.478,1.902,-.112,.096,4.116,.206,0xdd781e);
  u.box(0,1.638,.07,.908,.021,.036,white);
  u.sign('P →',0,3.402,.093,.904,.647);
  for(const [i,q]of [...'清水西苑'].entries())u.sign(q,.201,1.387-i*.287,.083,.267,.279);
  u.sign('←',-.213,2.731,.093,.344,.38);
  for(let j=0;j<3;j++)u.box(.211,2.292+j*.147,.073,.411-j*.07,.063,.015,white);
  addShape(box(X,Z,1.061,.315,A),Y-.12,Y+3.878)
 }
 function shade(add){
  if(!active.has(D))return;
  const near=[];
  const tree=(x,z,i,s=69)=>{
   if(near.some(([u,v])=>(x-u)**2+(z-v)**2<18)||motorRoad(x,z,null,1.712)||
      D.b.some(b=>Math.abs(b.x-x)<125&&Math.abs(b.z-z)<110&&inside(x,z,b.p)))return;
   near.push([x,z]);add(x,z,s+12*Math.sin(i*.71),i%6?1:4,undefined,true)
  };
  const e=segments(streetLine);
  for(let t=3.61;t<e.length-3;t+=8.434){
   const [x,z]=e.at(t,-4.395);
   if(x> -739&&x< -730||x> -711&&x< -706)continue;
   tree(x,z,t,62)
  }
  for(let i=0;i<11;i++){
   tree(-774+i*.334,1102.92+i*4.755,i,48);
   tree(-784+i*5.51,1083.132-i*.475,i,64)
  }
  tree(-697.171,1137.077,7,66);tree(-692.32,1140.071,11,64);
  for(let i=0;i<12;i++)tree(...pt(-6.524,16.26+i*6.93),i,81);
  for(let i of [-1,0,1,2,3,4])tree(-689.11-i*2.383,1100.5-i*7.771,i+4);
  for(let i=0;i<5;i++)tree(-744.37-i*6.37,1145.16+i*.326,3+i,54);
  for(const [i,[x,z,w,d]]of [...towers,...courts].entries()){
   for(let k=-2;k<3;k++){
    const u=x+w*.185*k,v=z+d*.5+6.11+2.04*Math.sin(i+k);
    if(v>1145&&v<1174||x> -900&&v>1336)continue;
    tree(u,v,i+3*k)
   }
  }
 }
 return {prepare,build,clear,apron,surface,paint,street,shade}
})();
