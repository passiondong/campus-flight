'use strict';
// Ground-level details read from the AVA and Bestal Metal construction
// photographs. The retaining walls are stepped to meet the mapped street.
const ArtsCorner=(()=>{
 function lettering(s,x,y,z,angle,h,tint,batch){
  const uv=(u,v,depth)=>s.v(x+Math.cos(angle)*u-Math.sin(angle)*depth,v,z+Math.sin(angle)*u+Math.cos(angle)*depth);
  const A=new T.Shape();
  A.moveTo(0,0);A.lineTo(.389,1);A.lineTo(.515,1);A.lineTo(.898,0);
  A.lineTo(.773,0);A.lineTo(.67,.268);A.lineTo(.224,.268);A.lineTo(.121,0);A.closePath();
  const hole=new T.Path();
  hole.moveTo(.261,.366);hole.lineTo(.625,.366);hole.lineTo(.447,.853);hole.closePath();A.holes.push(hole);
  const S=new T.Shape();
  S.moveTo(.621,.867);S.bezierCurveTo(.493,1.039,.178,1.079,.052,.845);
  S.bezierCurveTo(-.059,.585,.182,.479,.317,.445);
  S.bezierCurveTo(.621,.366,.566,.125,.349,.111);
  S.bezierCurveTo(.212,.102,.132,.168,.077,.253);
  S.lineTo(-.008,.17);S.bezierCurveTo(.098,-.021,.513,-.148,.63,.16);
  S.bezierCurveTo(.741,.449,.523,.497,.344,.565);
  S.bezierCurveTo(.053,.636,.103,.876,.312,.898);
  S.bezierCurveTo(.421,.907,.488,.85,.532,.792);S.closePath();
  const eight=new T.Shape();
  eight.moveTo(.304,1.009);
  eight.bezierCurveTo(.593,1.006,.674,.669,.451,.54);
  eight.bezierCurveTo(.718,.427,.675,-.01,.302,-.012);
  eight.bezierCurveTo(-.066,-.017,-.113,.432,.147,.54);
  eight.bezierCurveTo(-.059,.685,.007,1.002,.304,1.009);eight.closePath();
  for(let [v,w,d]of [[.748,.153,.157],[.294,.186,.197]]){
   const p=new T.Path();p.absellipse(.303,v,w,d,0,tau,false,0);eight.holes.push(p)
  }
  for(let [g,a]of [[A,-1.258],[S,-.183],[eight,.648]]){
   const geo=new T.ExtrudeGeometry(g,{depth:.107,curveSegments:9,bevelEnabled:true,bevelSize:.007,bevelThickness:.006,bevelSegments:1});
   const p=geo.attributes.position,n=geo.attributes.normal;
   const v=i=>uv((a+p.getX(i))*h,y+h*p.getY(i),h*(p.getZ(i)+.015));
   for(let i=0;i<p.count;i+=3){
    batch.tri(v(i),v(i+1),v(i+2),n.getZ(i)>.72?tint:n.getZ(i)>.295?0xb7b9ba:0x6a7276,undefined,s.i)
   }
   geo.dispose()
  }
 }
 function side(s,r,stairs,guard,trim){
  const sage=0x536369,stone=0xbcb9af,white=0xe6e7e1,slate=0x343c40,L=.186,B=6.626,t=PI*.5;
  const local=(x,z)=>height(...s.pt(x,z))-s.base;
  const letters=new Batch();
  // Sign above the street planting, on the graphite cheek of the podium.
  lettering(s,-34.851,-2.407,-14.776,t,1.188,0xffffff,letters);
  // A second free-standing sign faces the planted forecourt across the ramp.
  const cx=6.98,cz=-26.021,cy=local(cx,cz);
  lettering(s,cx,cy+1.262,cz,PI+.126,1.624,0xd4d5c8,letters);
  letters.build(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.414,metalness:.239,envMapIntensity:.347,emissive:0x272529}),true,true).name='AS8 · podium and lawn letters';
  for(let i of [-1,0,1]){
   const x=cx+1.447*i;
   r.round(x,cy+.728,cz+.182+i*.182,.041,1.823,0x6c6b5a)
  }
  r.print.sign('10  KENT RIDGE CRESCENT',cx,cy+.746,cz-.07,5.438,.513,PI-.126,'#546459','#ebe5d1');
  // Corner bay.
  s.box(-34.452,L-3.099,-10.858,.706,6.184,13.02,sage);
  s.box(-31.468,L-3.224,4.077,.363,6.408,16.831,sage);
  s.box(-33.091,L-3.145,-4.374,3.346,6.315,.333,sage);
  s.box(-29.421,L-3.171,12.374,4.511,6.336,.271,0x8e9491);
  s.box(-27.127,L-3.239,15.072,.344,6.547,5.32,0xc8c7bf);
  for(let [x,z]of [[-34.136,-16.536],[-34.055,-9.675],[-33.629,-2.061],[-33.107,5.277],[-24.191,-16.537],[-28.254,-16.523]]){
   let bottom=z> -4.32?-2.987:L;
   s.post(x,(bottom+B)*.5,z,.334,B-bottom,0xf7f5ea);
   s.post(x,B-.651,z,.401,.437,white)
  }
  guard(r,-34.568,-17.041,-34.566,-4.477,L,L,true,.168);
  guard(r,-34.603,-4.502,-31.431,-4.503,L,L,true,.167);
  guard(r,-34.616,-17.171,-21.623,-17.166,L,L,true,.159);
  for(let i of [0,1]){
   const x=-33.816+i*.583;
   r.beam([x,L+1.537,-17.024],[x-.128,L+1.706,-17.32],.089,0xa1a8a4);
   r.part('stone',x-.133,L+1.706,-17.444,.191,.151,.337,white,-.248,-.326)
  }
  // Broad side stair, looking north-west from the sheltered walk.
  const near=-35.91,top=-27.23,z=14.967,lo=local(near,z)+.052,width=4.716;
  stairs(r,near,z,top,z,lo,L,width,28,true,0xc2b8ae);
  for(let k of [-1,1]){
   let w=z+k*width*.5;
   r.beam([near,lo-.19,w],[top,L-.19,w],.456,white)
  }
  for(let i=0;i<28;i++){
   let u=lerp(near,top,(i+.5)/28),v=lerp(lo,L,(i+1)/28);
   trim(s,u,(lo+v)*.5-.373,z,(top-near)/28+.012,v-lo+.223,width-.189,0x9d9990)
  }
  // Stepped planters cover the grade behind the stair. Pale risers
  // alternate with narrow strips of shrubs, terminating at the AS8 letters.
  const greenery=courtNursery(s);
  for(let j=0;j<6;j++){
   const x=-35.68+.741*j,y=-4.428+.686*j,w=16.113-j*.287;
   s.box(x,(y-5.932)*.5,3.801,.802,y+5.932,w,j%2?0xd4c9b7:0xb2ab9e);
   for(let i=0;i<Math.floor(w/.693);i++){
    const z=i*.689-w*.5+4.228;
    if(j>0&&j<5&&i>3&&i<14)continue;
    greenery.shrub(x,y+.169,z,.384,.404+(i%5)*.047,.391,i%3?0x79933c:0x617a35,i*2.391)
   }
  }
  for(let i=0;i<19;i++){
   const z=-15.371+.532*i,x=-35.358;
   const v=local(x,z);
   greenery.shrub(x,v+.327,z,.397,.471,.43,i%2?0xaba637:0x899a34,i*.231);
   trim(s,x-.361,v+.102,z,.071,.171,.539,0xada695)
  }
  for(let j=0;j<17;j++)greenery.shrub(cx-3.954+j*.498,cy+.249,cz+.647,.329,.427,.398,j%3?0x57773f:0x758444,j*1.946);
  // Alternating kerb paint follows the curved median on the actual road.
  function marker(x,z,X,Z,n,offset=0){
   const a=Math.atan2(Z-z,X-x),w=Math.hypot(X-x,Z-z)/n;
   for(let j=0;j<n;j++){
    const t=(j+.5)/n,u=lerp(x,X,t),v=lerp(z,Z,t);
    // Leave the full mapped bus lane and its new continuous kerb clear.
    if(motorRoad(...s.pt(u,v),null,.988))continue;
    trim(s,u,local(u,v)-.037,v,w+.007,.347,.293,(j+offset)%2?0xf6f4e8:0x2e3033,a)
   }
  }
  marker(-20.911,-30.336,-39.785,-17.812,21);
  marker(-39.785,-17.812,-55.761,-7.823,18,1);
  marker(-42.808,-11.814,-42.929,8.282,18);
  marker(-18.246,-30.193,-12.592,-37.649,9);
  // The inner wall is set back far enough to reveal a second row of
  // supports under the overhang from the other side of the bend.
  for(let [x,z,w,d]of [[-34.197,-9.811,.061,10.329],[-31.14,-15.367,5.9,.051]]){
   const v=d>w,dist=v?d:w;
   trim(s,x,L+2.69,z,w,5.352,d,0x223139);
   r.part('glass',x-(v?.052:0),L+2.69,z-(v?0:.052),w,5.231,d,0x30524f);
   for(let i=0;i<=8;i++){
    const k=(i/8-.5)*dist;
    trim(s,v?x-.096:x+k,L+2.689,v?z+k:z-.096,.072,5.341,.088,0x1f2226)
   }
   for(let y of [L+.148,L+2.901,L+5.316])trim(s,x-.064,y,z-.057,w+.163,.094,d+.15,0x1e2427)
  }
  // The approach lawn is gently pitched on the same DEM as the footpath.
  for(const [i,[x,z]] of [[1.324,-24.367],[6.289,-23.139],[10.536,-25.185],[14.964,-24.673],[18.252,-26.169],[-1.243,-23.957]].entries()){
   let y=local(x,z),h=3.219+1.009*Math.sin(4.2*i);
   trim(s,x,y+h*.451,z,.089,h*.906,.074,0x887450);
   for(let j=0;j<11;j++){
    const a=j*2.839+i,u=Math.sin(a),v=Math.cos(a),H=h*(.574+.043*j),w=1.19-j*.065;
    r.beam([x,y+H-.383,z],[x+.607*w*u,y+H,z+.607*w*v],.037,0x83724b);
    greenery.shrub(x+w*u*.646,y+H,z+w*v*.651,w*.51,.291,w*.416,j%3===1?0x92a547:0x637c34,a)
   }
  }
  for(let j=0;j<21;j++){
   let v=-33.415+j*.467,x=2.554-j*.186;
   greenery.shrub(x,local(x,v)+.493,v,.448,.541,.468,j%3===1?0x416729:0x4e7134,.387*j);
   if(j>7)continue;
   let z=-33.416+j*1.093;
   trim(s,x-2.021,local(x-2.021,z)+.013,z,.904,.068,.758,0xc9c6b3,-.327)
  }
  greenery.bind(132);
  // Near-edge glazing rails, diagonal cleats and the fine ribs in the
  // canopy. The first bay ends above the short flight at the CLB stop.
  const a=-.669,axis=(x,y,z)=>[-28.932+Math.cos(a)*x-Math.sin(a)*z,y,-16.813+Math.sin(a)*x+Math.cos(a)*z];
  const topEdge=L+3.662;
  for(let i=0;i<13;i++){
   const u=1.503*i;
   r.beam(axis(u,topEdge-.601,-.108),axis(u,topEdge-2.521,.283),.077,white);
   r.beam(axis(u,topEdge-2.517,.326),axis(u,topEdge-2.52,-.452),.091,white);
   r.beam(axis(u,topEdge-.521,.162),axis(u,topEdge-.126,1.946),.111,white);
   r.beam(axis(u,topEdge-.173,-.058),axis(u,topEdge-.176,4.082),.107,0xbfc3ba)
  }
  for(let i=0;i<26;i++)r.beam(axis(0,topEdge-.034,.169*i),axis(18.103,topEdge-.03,.169*i),.039,0xc3cec2);
  for(let i=0;i<17;i++)r.beam(axis(.031,topEdge-.142*i,-.104),axis(17.934,topEdge-.142*i,-.104),.021,0x91abac);
  // Keep the visible roof well above the top ribbon on the longer side.
  for(let z of [-11.861,12.736]){
   const w=26.27;
   trim(s,14.521,33.419,z,w,.111,1.372,slate);
   for(let i=0;i<22;i++)trim(s,1.67+i*1.223,32.702,z,.143,1.538,.278,0x55504c);
   trim(s,14.5,32.733,z+.041,w,1.167,.076,0x6b8691);
   trim(s,14.543,32.522,z-.179,w,.089,.236,slate)
  }
 }
 return {side}
})();
