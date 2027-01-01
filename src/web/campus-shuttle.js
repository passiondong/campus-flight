'use strict';
// A short low-floor shuttle within the game's 9 m traffic envelope. A single
// small atlas for service signs, shared geometry and three untextured layers.
// The decorative loop near CLB follows open map streets. It is not a timetable.
const CampusShuttle=(()=>{
 const ink=0x151f26,glass=0x314958,slate=0x476474,dark=0x293e49,
  silver=0xb8bfbd,white=0xffffff,lamp=0xfff4ce,yellow=0xf4b237;
 function model(){
  const body=new ModelParts(),trim=new ModelParts(),light=new ModelParts();
  const nus=D.k==='nus',cap=nus?0x115089:0x0955bc,skirt=nus?0xe75318:0x173f95;
  const row=(front,h,r=1.17,b=.17)=>[[-4.52+b,h,-r],[front-b,h,-r],[front,h,b-r],
   [front,h,r-b],[front-b,h,r],[-4.52+b,h,r],[-4.52,h,r-b],[-4.52,h,b-r]];
  const sill=row(4.53,.28,1.146),low=row(4.55,.49),mid=row(4.55,1.272),
   top=row(4.486,2.86),lip=row(4.38,2.984,1.133),roof=row(4.23,3.077,1.053);
  trim.loft(sill,low,nus?skirt:0x2154ac);body.loft(low,mid,white);
  trim.loft(mid,top,[ink,ink,glass,ink,ink,ink,dark,ink]);trim.loft(top,lip,[cap,ink,ink,ink,cap,cap,cap,cap]);
  trim.loft(lip,roof,cap);
  for(let j=1;j<6+1;j++){
   trim.tri(roof[0],roof[j+1],roof[j],silver);
   trim.tri(sill[0],sill[j],sill[j+1],ink)
  }
  trim.cuboid(-1.378,3.14,0,4.273,.22,1.849,cap);
  trim.cuboid(-1.598,3.256,0,2.717,.02,1.571,0x596773);
  for(let i=0;i<10;i++)trim.cuboid(-2.87+.281*i,3.278,0,.058,.024,1.55,silver);
  for(const a of [-1,1]){
   const side=(x,y,w,h,c,z=1.179,kit=trim)=>{
    const p=(u,v)=>[x+u*w*.5,y+v*h*.5,z*a];
    kit.quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),c)
   };
   const slant=(pts,c,z=1.184)=>trim.quad(...pts.map(([x,y])=>[x,y,z*a]),c);
   side(-.067,.389,8.503,.096,skirt);
   if(nus){
    slant([[-4.3,.47],[-1.14,1.296],[-2.17,1.296],[-4.3,.762]],cap);
    slant([[-4.3,.788],[-2.243,1.302],[-2.404,1.302],[-4.3,.865]],white);
    side(-.012,1.262,8.588,.048,0xffb04a)
   }else{
    slant([[-4.268,.912],[-1.16,.304],[.61,.304],[-4.268,1.24]],0x479ed8);
    slant([[-4.268,1.192],[-.3,.312],[.763,.31],[-4.026,1.268]],0x64cef1,1.19);
    slant([[-4.336,1.714],[-3.729,1.285],[-2.359,1.286],[-4.323,2.521]],0x209cde);
    slant([[1,.303],[3.564,1.07],[3.582,1.264],[.478,.303]],0x205cc7)
   }
   for(let j=0;j<7;j++){
    const x=-3.684+j*1.137;
    side(x,2.053,1.072,1.294,j%2?glass:dark,1.191);
    side(x,2.499,1.072,.396,j%3?slate:0x3b5965,1.195);
    side(x,2.283,1.086,.027,ink,1.198);
    side(x+.405,1.572,.068,.322,0x617173,1.196)
   }
   slant([[2.839,1.354],[4.345,.882],[4.305,2.799],[2.828,2.771]],ink,1.199);
   slant([[3.153,1.446],[4.245,1.218],[4.214,2.641],[3.15,2.641]],glass,1.204);
   // Left-hand traffic. The two fully glazed doors face the kerb.
   if(a<0)for(let x of [3.72,-1.036]){
    side(x,1.536,1.229,2.486,ink,1.213);
    for(let dx of [-.286,.286]){
     side(x+dx,1.578,.488,2.18,glass,1.217);
     side(x+dx,2.463,.488,.416,slate,1.221);
     side(x+dx,1.391,.492,.068,yellow,1.222)
    }
    side(x,.346,1.18,.043,silver,1.221)
   }
   for(let x of [-2.723,2.332]){
    side(x,.503,1.089,.392,ink,1.198);
    tire(trim,x,a,.469,.244,1.224,12)
   }
   for(let x of [-4.019,.14,4.239])side(x,.57,.143,.079,yellow,1.225,light);
   trim.cuboid(4.197,2.704,a*1.243,.121,.075,.407,ink);
   trim.cuboid(4.199,2.459,a*1.399,.158,.495,.147,ink);
   trim.cuboid(4.113,2.459,a*1.399,.019,.441,.129,slate);
   const front=(pts,col,kit=trim,x=4.573)=>kit.quad(...pts.map(([z,h])=>[x,h,z*a]),col);
   // Sky bands, windscreen frame and paired blade arms.
   front([[0,1.42],[1.022,1.42],[1.022,1.74],[0,1.53]],dark,trim,4.561);
   front([[0,2.143],[1,2.288],[1,2.478],[0,2.478]],slate,trim,4.544);
   front([[0,1.472],[.307,1.472],[.951,1.652],[.922,1.671]],0x192730,trim,4.566);
   front([[.841,1.638],[.879,1.648],[.645,1.434],[.564,1.432]],ink,trim,4.569);
   front([[.968,1.355],[1.02,1.355],[1.02,2.47],[.977,2.47]],ink,trim,4.568);
   front([[0,.521],[.455,.521],[1.148,1.202],[0,1.211]],ink);
   front([[0,.486],[.407,.486],[1.15,1.127],[1.15,.468]],nus?skirt:0xd32a46,trim,4.584);
   front([[.565,.595],[1.044,.595],[1.051,.915],[.624,.709]],ink,trim,4.594);
   front([[.63,.65],[1.023,.638],[1.025,.712],[.672,.705]],lamp,light,4.604);
   front([[.791,.765],[1.023,.76],[1.022,.848],[.881,.787]],yellow,light,4.604);
   trim.cuboid(-4.539,.938,a*.908,.055,1.184,.168,ink);
   light.cuboid(-4.573,1.073,a*.908,.029,.691,.095,0xec382c);
   light.cuboid(-4.574,.572,a*.908,.031,.102,.097,lamp);
  }
  trim.cuboid(4.567,1.441,0,.024,.096,2.017,0x1c2c37);
  trim.cuboid(4.568,1.288,0,.036,.221,2.117,ink);
  trim.cuboid(4.577,1.21,0,.028,.042,1.891,silver);
  trim.cuboid(4.592,.838,0,.029,.148,.484,0xd2d9dd);
  trim.cuboid(-4.544,.925,0,.056,.58,1.49,ink);
  for(let i=0;i<4;i++)trim.cuboid(-4.591,.724+i*.131,0,.027,.044,1.417,silver);
  trim.cuboid(-4.56,.473,0,.043,.142,.504,yellow);
  return {body:body.geometry(),trim:trim.geometry(),light:light.geometry()}
 }
 function panel(){
  const c=canvas(512,176),g=new Batch(),nus=D.k==='nus';
  c.fillStyle='#101a21';c.fillRect(0,0,512,96);
  c.textAlign='center';c.textBaseline='middle';
  c.fillStyle='#f9ed98';c.font='bold 42px sans-serif';
  c.fillText(nus?'KENT RIDGE':'CAMPUS LOOP',199,36,344);
  c.font='bold 21px sans-serif';c.fillStyle='#efcf7f';
  c.fillText(nus?'CENTRAL LIBRARY':'NANYANG',202,73);
  c.fillStyle=nus?'#b9a8fe':'#80dafa';c.font='bold 71px sans-serif';
  c.fillText(nus?'D1':'B',442,49,110);
  c.font='bold 58px sans-serif';c.fillStyle='#ffffff';
  c.fillText(nus?'NUS':'NTU',95,138);
  c.font='bold 31px sans-serif';c.fillText('CAMPUS BUS',339,139,277);
  function face(a,b,h,y,d){
   const v=1-(y+d)/176,V=1-y/176;
   const high=([x,k,z])=>[x,k+h,z];
   g.tri(a,b,high(b),white,[0,v,1,v,1,V]);
   g.tri(a,high(b),high(a),white,[0,v,1,V,0,V])
  }
  face([4.538,2.489,1.002],[4.538,2.489,-1.002],.377,1,94);
  face([-4.548,2.538,-.721],[-4.548,2.538,.721],.267,1,94);
  for(const a of [-1,1]){
   face([.834-a*.917,.759,a*1.206],[.834+a*.917,.759,a*1.206],.289,97,79);
   face([.901-a*.802,2.405,a*1.214],[.901+a*.802,2.405,a*1.214],.299,1,94)
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(g.p,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(g.uv,2));geo.computeVertexNormals();
  return {geo,mat:new T.MeshBasicMaterial({map:texture(c),alphaTest:.42})}
 }
 function loop(){
  // The westbound lane is separate from the existing eastbound traffic.
  // Round both junctions and preserve the centre of the two single lanes.
  const road=i=>D.roads[i][2];
  const pts=[...road(1400),...road(3284).slice(1),...road(3285).slice(1),
   [-453,194.48],[-491,192.563],[-501.7,191.931],[-505.21,191.07],
   [-507.92,189.07],[-508.8,186.41],[-508.64,183.39],[-507.61,180.49],
   [-505.37,178.28],[-502.49,177.21],...road(567).slice(1),...road(1393).slice(1),
   [-350.6,141.3],[-341.8,129.9],[-337.88,126.3],[-335.72,124.55],[-333.09,124.32],
   [-331.05,125.43],[-329.57,126.79],[-322.23,135.24],[-320.38,137.59],
   [-320.9,140.01],[-322.06,142.79],...road(3286).slice(1)];
  const route=trafficRoute(pts),stop=segments(road(1400)).length+3.7;
  return {route,stop,v:0,d:stop,dwell:8,speed:6.12,shuttle:true,color:shuttleLivery.nus}
 }
 function approach(t,dt){
  if(t.dwell>0){
   t.dwell=Math.max(0,t.dwell-dt);t.v=0;
   if(t.dwell===0)t.depart=true;
   return
  }
  const to=(t.stop-t.d+t.route.total)%t.route.total;
  if(t.depart){
   if(to>25&&to<t.route.total-14)t.depart=false;
   return
  }
  if(to>=17||t.v<0)return;
  t.v=Math.min(t.v,Math.sqrt(3.6*to));
  if(to<=Math.max(.032,t.v*dt)){t.d=t.stop;t.v=0;t.dwell=6.2}
 }
 return {model,panel,loop,approach}
})();
