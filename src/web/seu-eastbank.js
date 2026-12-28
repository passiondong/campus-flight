'use strict';
// The view across Shuanglong from the Meiyuan stands and East Gate.
// Use the roof pattern and the four driveway alignments. These outlying
// buildings are context only. No tenants or through streets are inferred.
const SEUEastBank=(()=>{
 const plans=new WeakMap();
 const brick=0xc4765f,blue=0x657ca5,light=0x8ca3b9,red=0x894f41,dark=0x474f5d;
 // Stock footprints on the east side. Heights at eaves, then ridge rise.
 const roofs={
  346885003:[11.8,brick,2.584,0,15],1006192202:[10.36,light,1.11,0,11],
  1006192205:[10.13,red,1.143,0,12],1006192206:[10.13,blue,1.185,11,11],
  1006192207:[10.13,blue,1.185,11,11],1006192204:[10.15,red,1.18,0,6],
  1006192208:[10.13,blue,1.185,11,11],1006192209:[10.13,blue,1.185,11,11],
  1006192210:[9.738,blue,1.027,6,6],1006192211:[9.724,light,1.074,0,7],
  1006192212:[9.724,light,1.074,0,7],1006192213:[9.724,light,1.074,0,7]
 };
 const rectangle=(x,z,w,d)=>[[x-w/2,z-d/2],[x-w/2,z+d/2],[x+w/2,z+d/2],[x+w/2,z-d/2]];
 const gateZ=-559.51;
 function prepare(d){
  if(d.k!=='seu'||plans.has(d))return;
  const groups=[],ids=new Set();
  const shape=(id,p,h,n,roof,style=0,cap=null)=>{
   if(ids.has(id))throw Error('Duplicate east-bank outline');
   ids.add(id);groups.push({id,p,h,n,roof,style,cap})
  };
  const front=(id,x,z,w,a,h,l,col=0xa59e8d,style=0,cap=null)=>
   shape('seu-eb-'+id,rectangle(x,z,w,a),h,l,col,style,cap);
  for(const b of d.b){
   const spec=roofs[b.id];if(!spec)continue;
   b.eastRoof=spec;b.h=spec[0];b.l=2;b.roofRGB=spec[1];b.k='industrial';
   b.sourceLabel='燕湖路附近 · 参照航片修正坡顶，标高估计'
  }
  // Retain the source rings on the far side of the same courts.
  d.backdrop=d.backdrop.filter(([id,h,n,s,p])=>{
   const a=roofs[id];if(!a)return true;
   shape(id,p,a[0],2,a[1],6,{slope:a});return false
  });
  // Jiyin corner. The paired long roofs carry stepped rows of dark panels.
  front('jy-west',1016.7,-721.69,31.642,150.4,12.16,2,0x8b897c,6,{rows:2,split:2});
  front('jy-nw',1067.35,-764.48,41.393,61.72,12.23,2,0x999589,6,{rows:6});
  front('jy-na',1117.63,-782.68,57.483,24.84,12.12,2,0x999385,6,{rows:2});
  front('jy-nb',1117.63,-746.7,57.483,25.177,12.14,2,0x999385,6,{rows:2});
  front('jy-ne',1165.18,-764.48,29.486,61.72,14.94,3,0xa39d8c,0,{vents:2});
  front('jy-sw',1113.92,-678.14,138.713,64.183,12.746,2,0x9b9386,6,{rows:6,whiteTop:true});
  for(const [i,z]of [-764.42,-678.14].entries())
   front('jy-e'+i,1305.61,z,165.071,62.11,12.33,2,0xc9bfac,6,{seams:11});
  // Two crescents open out onto separate circular approaches. The centre
  // court is deliberately unfilled between the two end links.
  for(const side of [-1,1]){
   const cx=1144.318+side*81.595;
   const arc=(a,r)=>[cx-side*r*Math.cos(a),gateZ+r*Math.sin(a)];
   const curve=r=>Array.from({length:25},(_,i)=>arc((i-12)*1.034/12,r));
   const outer=curve(50.18),inner=curve(42.26);
   shape('seu-eb-arc'+side,outer.concat(inner.slice().reverse()),19.636,4,0xe8dfc8,2,{arc,side});
   // Two lightly recessed links run from each arc to the court.
   for(const i of [-1,1]){
    const strip=Array.from({length:5},(_,j)=>arc(i*(j+4)*1.034/12,50.188));
    const edge=1144.318+side*30.891;
    const ring=[...strip,[edge,strip[4][1]],[edge,strip[0][1]]];
    shape('seu-eb-join'+side+'-'+i,ring,13.83,3,0x9d9886,4)
   }
   front('arc-return'+side,1144.318,gateZ+side*30.351,37.12,11.75,15.48,4,0xaaa496,4,{rows:2});
   front('arc-side'+side,1144.318+side*24.728,gateZ,12.324,67.053,15.32,4,0x8b887b,4)
  }
  front('store',1050.87,-406.424,57.284,81.88,15.42,3,0xb1a790,6,{seams:8,vents:2});
  front('store-west',1015.485,-406.248,9.54,81.34,9.16,2,0x908574,6);
  for(const [i,z]of [-325.88,-297.76,-267.64,-236.05].entries())
   front('hall-west'+i,1121.1,z,i?45.95:52.552,i===3?12.38:16.98,i===3?5.836:19.272,i===3?1:4,i===3?0x9f9582:0x999283,4,{vents:1});
  // Buildings on the north side of Yanhu. The two large roofs connect
  // above the service passage. The gate court faces an opening in the
  // parking line, approximately 160 metres east of East Gate.
  front('lot',1031.41,-188.75,58.946,7.03,4.179,1,0x69aeaa,6);
  front('yan-n1',1100.49,-140.26,180.537,58.189,12.72,3,0x878781,6,{rows:5,split:4});
  front('yan-n2',1250.11,-140.262,86.93,58.208,12.74,3,0x888583,6,{rows:5,split:2});
  front('yan-house',1167.26,-79.13,46.972,25.18,14.443,3,0x696967,4,{vents:1});
  front('yan-a',1218.46,-81.36,23.61,48.26,11.58,3,0x989384,0,{vents:2});
  front('yan-b',1267.85,-72.617,37.14,11.984,9.3,2,0x9c9588,0);
  front('yan-c',1264.83,-97.524,43.14,12.73,12.815,3,0xa0998b,0);
  // The lower western headhouse, then the two-by-two blue/brown group.
  for(const [i,z]of [46.831,142.57].entries())
   front('low'+i,1021.24,z,46.4,i?28.1:24.38,11.972,3,0x9b9382,4,{vents:1});
  front('low-link',1021.24,93.97,25.11,66.41,10.386,2,0x91897b,4);
  parking();plans.set(d,groups)
 }

 // Parameterize each four-sided footprint independently. The ridges
 // follow the long edges, even in the slightly skewed western shed.
 function folded(sheet,id,p,h,spec){
  if(p.length!==4)return;
  const [,colour,rise,lights,count]=spec;
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const off=dist(p[0],p[1])>dist(p[1],p[2])?0:1;
  const [a,b,c,d]=p.map((_,j)=>p[(j+off)%4]);
  const at=(u,v,y=0)=>{
   const coord=i=>lerp(lerp(a[i],b[i],u),lerp(d[i],c[i],u),v);
   return [coord(0),h+.026+rise*(1-Math.abs(2*v-1))+y,coord(1)]
  };
  const band=(x,z,w,d,dy,col)=>sheet.quad(at(x,z,dy),at(x+w,z,dy),at(x+w,z+d,dy),at(x,z+d,dy),col,1,1,id);
  // The default collision margin is 1.5 m above the eave.
  if(rise>1.37)for(const [v,e]of [[.22,.78],[.31,.69],[.40,.60]]){
   const q=[[0,v],[0,e],[1,e],[1,v]].map(t=>{const [x,,z]=at(...t);return [x,z]});
   addShape(q,h-.268,h+Math.min(1,2*v+.232)*rise+.169)
  }
  for(const s of [0,.5]){
   for(let i=0;i<count;i++){
    band(i/count,s,1/count,.5,.01,i%3===0?new T.Color(colour).multiplyScalar(.936):colour);
    band((i+.021)/count,s,.02/count,.5,.063,0x8d8c82)
   }
   for(let i=0;i<lights;i++){
    const u=(i+.5)/lights;
    band(u-.016,s+.088,.032,.328,.093,0x454b52);
    band(u-.011,s+.101,.022,.302,.145,0xe4e6df)
   }
  }
  for(const u of [0,1])sheet.tri(at(u,0),at(u,.5),at(u,1),0xcbc9bb,undefined,id);
  for(const v of [0,1]){
   let a=at(0,v),b=at(1,v);
   const down=([x,y,z])=>[x,y-.372,z];
   sheet.quad(a,b,down(b),down(a),0xe0dcd0,1,1,id)
  }
 }
 function top(sheet,p,hi,cap){
  if(!cap)return;
  if(cap.slope)return folded(sheet,-1,p,hi,cap.slope);
  if(cap.arc){
   const {arc}=cap;
   // Central transparent section of the curving canopies and narrow fins.
   const pt=(t,r,h)=>{const [x,z]=arc(t,r);return [x,hi+h,z]};
   for(let i=-4;i<=4;i++){
    const t=.0625*i;
    if(i!==4)sheet.quad(pt(t,42.35,.091),pt(t,50,.091),pt(t+.0625,50,.091),pt(t+.0625,42.35,.091),0x677477);
    sheet.quad(pt(t-.011,42.232,.179),pt(t-.011,50.1,.179),pt(t+.011,50.1,.179),pt(t+.011,42.232,.179),0xd5d2be)
   }
   for(let i=-12;i<=12;i++){
    const a=i*1.034/12;
    sheet.quad(pt(a-.0034,42.116,-19.507),pt(a+.0034,42.116,-19.507),
     pt(a+.0034,42.116,.01),pt(a-.0034,42.116,.01),0xdecfb4);
    if(i===12)continue;
    for(const h of [-15.17,-10.29,-5.396,-.35])
     sheet.quad(pt(a,42.152,h),pt(a+1.034/12,42.152,h),pt(a+1.034/12,42.152,h+.391),pt(a,42.152,h+.391),0xc3bca6)
   }
   return
  }
  const [[left,north],,[right,south]]=p,W=right-left,L=south-north;
  const pad=(x,z,w,d,y,c)=>sheet.quad([x,hi+y,z],[x,hi+y,z+d],[x+w,hi+y,z+d],[x+w,hi+y,z],c);
  for(let j=1;j<cap.seams;j++)pad(left+.31,north+j*L/cap.seams-.131,W-.62,.262,.067,0xe9e5d6);
  for(let j=0;j<cap.vents;j++){
   const u=(left+right)/2,v=north+L*(j+.5)/cap.vents,w=Math.min(10,W*.365),d=Math.min(12,L*.246);
   pad(u-w*.5-.45,v-d*.5-.45,w+.9,d+.9,.123,0xd7d0ba);pad(u-w*.5,v-d*.5,w,d,.221,0x646363);
   for(let i=1;i<4;i++)pad(u-w*.5+.25*i*w-.097,v-d*.5,.194,d,.294,0x9d998e)
  }
  if(!cap.rows)return;
  const cols=cap.split||1,w=(W-2.081)/cols,d=(L-2.47)/cap.rows;
  for(let j=0;j<cap.rows;j++)for(let i=0;i<cols;i++){
   const x=left+1.045+i*w,z=north+1.235+j*d;
   pad(x,z,w-.695,d-.855,.048,0x363e47);
   for(let m=0;m<4;m++)
    pad(x+.165,z+.173+(d-1.202)*m*.25,w-1.017,(d-1.569)*.25,.132,m%2?dark:0x4b5660);
   pad(x+.075,z+d-1.025,w-.813,.235,.201,0x7c8691)
  }
  if(cap.whiteTop)pad(left+W*.301,north+.46,W*.378,19.628,.275,0xe5dcca)
 }
 function draw(f,sheet){
  const list=plans.get(D);if(!list)return;
  const walls={},tops=new Batch();
  for(const {id,p,h,n,roof,style,cap}of list){
   const ys=p.map(([x,z])=>height(x,z)),hi=h+Math.max(...ys),lo=Math.min(...ys)-.46;
   const flat=p.map(([x,z])=>[x,hi,z]);
   for(const [i,j,k]of T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[]))tops.tri(flat[k],flat[j],flat[i],roof);
   const wall=walls[style]??=new Batch();
   p.forEach(([x,z],i)=>{
    const [a,b]=p[(i+1)%p.length],len=Math.hypot(a-x,b-z);
    const c=style===2?0xe4ebe7:style===4?0xf5e9ce:0xdddcd1;
    const bays=cap?.arc ? .25 : Math.max(1,Math.round(len/(style===6?5.628:3.86)))*.25;
    wall.quad([x,lo,z],[a,lo,b],[a,hi,b],[x,hi,z],c,bays,n*.25)
   });
   top(tops,p,hi,cap);
   outskirts.push({id,p:[p],h,y:hi,k:'background'})
  }
  for(const [style,batch]of Object.entries(walls)){
   const part=batch.build(wallMaterials[style],false,false);
   part.name='East bank · facades';partition(part,241,805)
  }
  const canopy=tops.build(roofMat,false,false);
  canopy.name='East bank · roofs';partition(canopy,241,915);
  courts(f,sheet)
 }

 // The short paved areas terminate at the site, and are intentionally
 // excluded from street navigation. Heights follow the existing terrain.
 const yards=[
  [1093.42,-718.731,202.37,177.11],[1319.89,-722.955,213.427,184.33],
  [1199.524,-725.416,23.12,225.122],[1089.892,-721.17,229.4,11.4],
  [1044.765,-404.82,109.614,104.842],[1002.842,-504.205,8.173,113.73],
  [1037.553,-342.92,108.266,11.546],[1086.19,-301.474,9.518,131.473],
  [1014.62,-342.844,47.852,3.223],[1036.87,-216.976,80.365,64.483],
  [994.73,-201.4,37.622,19.735],[1124.23,-283.661,72.12,131.346],
  [1281.39,-282.19,252.442,133.2],[1162.76,-139.387,314.34,76.273],
  [1171.1,-78.43,58.272,44.638],[1263.21,-81.395,123.361,61.727],
  [1100.194,-76.6,20.74,95.19],[1129.984,-68.703,51.28,14.742],
  [1139.714,94.688,309.46,135.42],[1224.656,95.192,360.111,10.482],
  [1152.154,210.163,183.985,95.613],[1072.858,311.621,163.031,78.116],
  [1120.46,267.711,255.581,9.414],[1063.713,207.258,10.431,110.277],
  [1144.318,gateZ,106.17,76.317],[1134.138,gateZ,58.974,41.328]
 ];
 const asphalt='#858788',stone='#c3bba9';
 const lots=[
  [1008.67,-237.016,'1101101100111110110110',false],
  [1008.67,-223.82,'0111101000001000101101',false],
  [1008.67,-211.322,'0111011111110010111110',false],
  [998.12,-440.178,'10010111001110111100111101101',true],
  [1083.523,-441.721,'11100110001101011111001010011',true]
 ];
 function parking(){
  if(typeof streetData==='undefined'||!streetData.seu)return;
  const cars=streetData.seu.parking;
  if(cars.some(p=>p[4]==='east-bank'))return;
  for(const [x,z,arr,side]of lots)for(let j=0;j<arr.length;j++){
   const n=2.937*j;
   cars.push([x+(side?0:n),z+(side?n:0),side?0:Math.PI*.5,+arr[j],'east-bank'])
  }
 }
 function paint(c){
  const list=plans.get(D);if(!list)return;
  c.save();
  for(const [i,[x,z,w,l]]of yards.entries()){
   c.fillStyle=i===2||i===4||i===12||i===13||i===15||i===19?asphalt:stone;
   c.fillRect(x-w*.5,z-l*.5,w,l)
  }
  road(c,[[1199.381,-637.757],[1210.731,-616.357],[1210.731,-591.113]],17.131,asphalt);
  const oval=(x,z,w,l,colour)=>{
   c.fillStyle=colour;c.beginPath();c.ellipse(x,z,w,l,0,0,2*Math.PI);c.fill()
  };
  oval(1058.389,gateZ,40.256,40.256,'#b38e70');
  oval(1058.389,gateZ,14.818,14.818,'#687652');
  oval(1210.51,gateZ,28.994,39.131,stone);
  oval(1210.51,gateZ,24.307,31.72,'#70854d');
  c.fillStyle='#a8a898';c.fillRect(1200.12,gateZ-40.278,15.754,80.888);
  c.fillStyle='#77904d';c.fillRect(1132.443,gateZ-12.57,23.749,25.14);
  oval(1101.7,-77.57,28.943,18.405,'#999681');
  oval(1101.7,-77.57,21.473,11.617,'#6f8651');
  oval(1101.7,-78,14.137,3.448,'#b2a997');
  for(const {p} of list)poly(c,[p],stone,'#3e37333c',3.972);
  c.restore()
 }
 function courts(f,b){
  const plate=(x,z,w,l,c,a=0,h=.029)=>groundPatch(b,x,z,w,l,a,h,c);
  // Ring joints on the brick fan. Sample across the true terrain so
  // the surface meets the road and avoids a flat, floating plane.
  const circle=(x,z,r,a,h)=>{const u=x+r*Math.cos(a),v=z+r*Math.sin(a);return [u,height(u,v)+h,v]};
  for(let j=0;j<64;j++){
   const pt=(r,a,h)=>circle(1058.389,gateZ,r,(j+a)*Math.PI/32,h);
   for(const [r,w,col]of [[14.1,1.094,0xe1cfaa],[25.93,.243,0xcba98d],[38.936,.876,0xbfac98]]){
    b.quad(pt(r,0,.049),pt(r,1,.049),pt(r+w,1,.049),pt(r+w,0,.049),col)
   }
   if(j%4===0)for(let r=16;r<38;r+=2)
    b.quad(pt(r,0,.041),pt(r,.038,.041),pt(r+2,.038,.041),pt(r+2,0,.041),0xcea285)
  }
  plate(1044.431,gateZ,62.725,11.714,0xd9cbb0,0,.095);
  plate(1011.873,gateZ,14.58,16.413,0xbcad96,0,.076);
  for(const q of [-1,1]){
   plate(1046.167,gateZ+q*5.23,59.144,.319,0xb4a08b,0,.113);
   plate(1207.435,gateZ+q*16.291,3.481,24.307,0x77874d,0,.026)
  }
  plate(1040.293,-342.909,118.563,10.73,0xa99e8d);
  plate(1001.169,-201.402,40.089,19.902,0xb1ab9d);
  for(const [x,z,n]of [[995.8,-559.52,21.55],[994.91,-201.4,21.95],[986.89,-342.921,12.02]]){
   for(const s of [-1,1]){
    const a=z+s*(.5*n+.415),y=height(x,a);
    addShape(rectangle(x,a,1.512,1.477),y-.177,y+2.119);
    f.box(x,y+.874,a,1.379,1.971,1.372,0xa29080);
    f.box(x,y+1.931,a,1.515,.173,1.48,0xe6dbbf);
    f.box(x,y+2.056,a,1.157,.137,1.097,0x656b67);
    plate(x+4.114,a,6.524,.272,0xe7d8b8)
   }
  }
  // Shallow side entrances below the open middle bays. Retain a
  // continuous strip of glazing under each pale edge of the canopy.
  for(const sign of [-1,1]){
   const x=1144.318+sign*39.335,z=gateZ,h=height(x,z);
   f.box(x+sign*1.864,h+3.592,z,4.997,.371,15.56,0xb3b1a3);
   f.box(x+sign*4.352,h+3.463,z,.164,.49,15.592,0xe7e2d2);
   for(let i=-5;i<=5;i++){
    const a=x+.293*sign,c=z+1.178*i;
    f.box(a,h+1.671,c,.181,3.363,1.171,0x2b3e44);
    f.box(a+.094*sign,h+1.873,c,.117,3.116,.056,0xbbc3bd);
    if(i===-5||i===5){
     f.post(a+3.59*sign,h+1.654,c,.13,3.755,0x9ca6aa);
     addShape(rectangle(a+3.59*sign,c,.262,.262),h-.261,h+3.47)
    }
   }
   f.box(x+.447*sign,h+2.759,z,.279,.18,13.335,0xb4b7af);
   addShape(rectangle(x+sign*1.864,z,4.997,15.56),h+3.391,h+3.821);
   addShape(rectangle(x+.244*sign,z,.671,12.861),h-.382,h+3.871)
  }
  const H=height(1198.72,-138.883);
  addShape(rectangle(1198.72,-138.883,19.211,4.938),H+4.841,H+8.8);
  f.box(1198.72,H+6.723,-138.883,19.111,3.753,4.829,0x63777e);
  f.box(1198.72,H+8.681,-138.883,19.211,.238,4.938,0xd7d1ba);
  for(let i=0;i<6;i++)f.box(1191.406+i*2.882,H+6.719,-138.883,.19,3.684,4.906,0xd5c9b2)
 }
 function clear(x,z){
  if(x<984||x>1428||z< -849||z>365)return false;
  if(Math.hypot(x-1058.389,z-gateZ)<42.94||Math.hypot(x-1210.51,z-gateZ)<40.9||
     Math.hypot(x-1101.7,z+77.57)<30.117)return true;
  return yards.some(([u,v,w,d])=>Math.abs(x-u)<w*.5+1.946&&Math.abs(z-v)<d*.5+1.946)
 }
 function trees(add){
  if(!plans.has(D))return;
  const row=(x,z,u,v,n,base)=>{
   for(let i=0;i<n;i++){
    const a=lerp(x,u,i/(n-1)),b=lerp(z,v,i/(n-1));
    if(visibleTrees.some(([X,Z])=>Math.abs(X-a)<4&&Math.abs(Z-b)<4))continue;
    add(a,b,base+(Math.round(Math.abs(a+b)*7.531)%21),4,undefined,true)
   }
  };
  row(991.838,-795.91,992.157,-586.448,28,81);
  row(992.981,-534.117,993.07,-466.675,11,80);
  row(1025,-612.478,1180,-612.711,19,87);
  row(1024.12,-502.718,1190.54,-503.28,21,76);
  row(1112.91,-457.571,1113.53,-362.09,13,83);
  row(1049.08,-324.191,1050.24,-257.728,9,72);
  row(994.91,-177.93,996.131,-54.113,17,87);
  row(979.186,30.17,983.421,329.885,35,72);
  for(const side of [-1,1]){
   row(1049.57,gateZ+side*9.861,1065.478,gateZ+side*9.948,3,55)
  }
  row(1008,-48.809,1077.291,-52.641,9,71);
  row(1122.71,-54.438,1194.123,-58.79,10,69)
 }
 return {prepare,folded,paint,draw,clear,trees}
})();
