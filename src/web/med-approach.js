'use strict';
// Two gradients meet at the library. The northeast door is level with
// Medical Drive. The other opens on a sheltered drop-off above LT29.
const MedApproach=(()=>{
 const {L,white,grey,steel,linen,walnut,coal,silver,support,steps,Y}=MedLibrary;
 const ivory=0xf2f0e9,dark=0x2d3436,slate=0x4b535c,gold=0xe6b947,pale=0xcfcebf;
 const ground=(s,x,z)=>height(...s.pt(x,z))-s.base;
 // Narrow markings follow the DEM, even on the incline. This is one
 // reusable strip, not a flattened rectangle hovering over the road.
 function mark(s,x,z,u,v,w,offset,c,surface=null,n=0){
  const dx=u-x,dz=v-z,d=Math.hypot(dx,dz),a=-dz*w/(2*d),b=dx*w/(2*d);
  if(d<.003)return;
  const m=n||Math.max(1,Math.ceil(d/1.373));
  function p(i,k){
   const X=lerp(x,u,i/m)+a*k,Z=lerp(z,v,i/m)+b*k;
   return s.v(X,offset+(surface?surface(X,Z):ground(s,X,Z)),Z)
  }
  for(let i=0;i<m;i++)s.tops.quad(p(i,-1),p(i,1),p(i+1,1),p(i+1,-1),c,1,1,s.i)
 }
 function slab(s,p,y,c,hit=true){
  const vert=q=>s.v(q[0],typeof y==='function'?y(...q):y,q[1]);
  let save=typeof y==='function'?y:()=>y;
  for(const t of T.ShapeUtils.triangulateShape(p.map(q=>new T.Vector2(...q)),[])){
   const v=t.map(i=>p[i]),m=v.map(vert);
   s.tops.tri(m[0],m[2],m[1],c,undefined,s.i);
   if(hit){
    const y=m.map(p=>p[1]);
    addShape(v.map(q=>s.pt(...q)),Math.min(...y)-.274,Math.max(...y),(x,z)=>s.base+save(...MedLibrary.uv(x,z)))
   }
  }
 }
 function post(r,x,y,z,h,col,top=false){
  r.round(x,y+h*.5,z,.069,h,col);
  r.round(x,y+.063,z,.096,.127,0x3f4544);
  for(let t of [h-.134,h-.081])r.round(x,y+t,z,.072,.03,0xe4b235);
  r.hit(x,y,z,.144,h,.144);
  if(top){
   r.round(x,y+h+.009,z,.075,.032,0x41413f);
   r.part('lamp',x,y+h+.21,z,.197,.214,.197,0xffd341)
  }
 }
 function forecourt(s,r){
  const line=[[-17.868,-39.834],[-9.627,-40.21],[-6.363,-40.328],[-1.458,-42.003],[6.411,-44.919],[13.422,-47.534],[22.625,-52.644]];
  const inside=[[22.558,-29.2],[17.581,-29.142],[12.832,-34.938],[10.099,-36.37],[-8.467,-36.369],[-11.52,-35.332],[-17.268,-29.33]];
  // A gently draining fan of pavers, raised only a few centimetres
  // above the outer edge. Keep a flush cut opposite the zebra crossing.
  const upper=(x,z)=>Math.min(.006,(z+36.41)*.014+.006)+.007*Math.max(0,x-6);
  const pad=[...line,...inside];
  slab(s,pad,upper,0xc5c1b7);
  for(let i=0;i<line.length-1;i++){
   const [x,z]=line[i],[u,v]=line[i+1],w=Math.hypot(u-x,v-z),n=Math.round(w/1.06);
   const t=Math.atan2(v-z,u-x);
   for(let j=0;j<n;j++){
    const a=lerp(x,u,(j+.5)/n),b=lerp(z,v,(j+.5)/n),tint=(j+i)%2?0xeeeae2:0x20252b;
    const cut=a> -6.492&&a< -2.498;
    const h=upper(a,b)+(cut?-.039:.097);
    support(s,a,h-.149,b,w/n+.017,.298,.264,tint,t)
   }
  }
  // The stripe direction follows Medical Drive rather than the building.
  function road(x,z){
   const a=-.273;return [-4.59+Math.cos(a)*x-Math.sin(a)*z,-45.78+Math.sin(a)*x+Math.cos(a)*z]
  }
  for(let i=-5;i<=5;i++){
   const z=i*.824;
   mark(s,...road(-2.04,z),...road(2.04,z),.411,.103,i%2?0xecece9:0xf6f3df)
  }
  for(let d of [-1,1]){
   let X=3.741*d;
   for(let i=-2;i<=2;i++)mark(s,...road(X,i*1.521-.326),...road(X,i*1.521+.33),.681,.108,0xddad3e);
   mark(s,...road(d*5.126,-3.017),...road(d*5.126,3.071),.162,.102,ivory);
   mark(s,...road(d*5.126,3.071),...road(d*11.105,3.071),.131,.103,ivory)
  }
  for(let [x,z]of [[-1.564,-41.619],[-6.729,-39.932]]){
   const y=upper(x,z);
   post(r,x,y,z,2.147,0x302f2e,true);
   for(let j=0;j<4;j++)r.round(x,y+.393*j+.381,z,.073,.205,white)
  }
  for(let u of [-9.512,-7.299,6.106,8.486])post(r,u,upper(u,-38.07),-38.07,.826,0x8e8c81);
  for(let v=0;v<2;v++)for(let i=0;i<10;i++){
   let [x,z]=road(-1.326+i*.265,5.036+v*.251);
   r.box(x,upper(x,z)+.018,z,.254,.033,.24,gold,.273)
  }
  // Courses of grey granite under the entrance canopy.
  for(let k=0;k<9;k++){
   let v=-36.776-.36*k;
   mark(s,-9.942,v,11.244,v,.017,.012,0x9b9992,upper)
  }
  for(let j=0;j<19;j++){
   let x=-9.782+j*1.043;
   mark(s,x,-36.561,x,-39.617,.016,.012,0x94918f,upper)
  }
  for(let x of [-9.76,11.464])BizFoyer.plant(r,x,-.008,-37.817,1.653,0x817e77)
 }
 const slope=(x,z)=>-.068-.096*Math.max(0,z-16.482)+.012*Math.max(0,x)-.012*Math.max(0,-x-6);
 const wall=v=>-9.276-(v-10.264)*.318;
 function pavers(s,r){
  const c=canvas(512),W=512;
  // Small staggered charcoal setts with a recessed light grey joint.
  c.fillStyle='#929599';c.fillRect(0,0,W,W);
  let v=307;const noise=()=>(v=v*48271%2147483647)/2147483647;
  for(let j=0;j<20;j++)for(let i=-1;i<10;i++){
   const x=(i+.5*(j%2))*51.2,y=j*25.6,t=53+Math.floor(16*noise());
   c.fillStyle='rgb('+t+','+(t+4)+','+(t+9)+')';
   c.fillRect(x+.9,y+.94,49.34,23.69);
   c.fillStyle='#f4f8ff23';c.fillRect(x+2,y+2,48.8,.91)
  }
  const im=c.getImageData(0,0,W,W);
  for(let i=0;i<im.data.length;i+=4){
   const k=noise()*26-13;
   for(let j=0;j<3;j++)im.data[i+j]+=k
  }
  c.putImageData(im,0,0);
  const b=new Batch();
  function make(i){
   let v=10.262+32.071*i/21;
   const x0=wall(v)+.127,x1=v<35.4?2.134:2.134+.137*(v-35.4);
   return [x0,x1].map(x=>[s.v(x,slope(x,v),v),x*.423,v*.423])
  }
  for(let i=0;i<21;i++){
   const [a,b0]=make(i),[c,d]=make(i+1);
   const tri=(p,q,t)=>b.tri(p[0],q[0],t[0],0xdedede,[p[1],p[2],q[1],q[2],t[1],t[2]]);
   tri(a,c,d);tri(a,d,b0);
   const m=[a,c,d,b0].map(p=>p[0]),y=m.map(t=>t[1]);
   addShape(m.map(v=>[v[0],v[2]]),Math.min(...y)-.252,Math.max(...y),(x,z)=>s.base+slope(...MedLibrary.uv(x,z)))
  }
  const m=new T.MeshLambertMaterial({map:texture(c,true),emissive:0x232630,side:T.DoubleSide});
  const mesh=b.build(m,false,false);
  mesh.name='MSL · covered drop-off';
  mark(s,-14.736,40.418,-9.486,23.176,.105,.065,ivory,slope);
  mark(s,-.474,23.334,.688,39.418,.102,.061,ivory,slope);
  for(let [x,z,d] of [[-.04,29.449,1],[-12.64,33.32,-1]]){
   mark(s,x,z-1.761*d,x+.326*d,z+1.162*d,.289,.069,linen,slope);
   for(let i of [-1,1])mark(s,x+.693*i,z+.333*d,x+.324*d,z+1.362*d,.272,.069,linen,slope)
  }
  const walk=[[1.891,10.138],[5.561,10.157],[5.574,34.241],[1.889,34.239]];
  slab(s,walk,.021,0x696e70);
  r.part('tile',3.731,.013,22.148,3.679,.046,24.16,0x666c73);
  r.box(1.872,-1.144,23.846,.233,2.326,20.861,0xb1ada5);
  r.floor(-3.151,12.831,12.295,5.434,0,.373,0x686e70,'tile');
  for(const x of [-8.046,-5.696,.663]){
   post(r,x,0,15.396,.991,0x818681);
   r.lamp(x,.923,15.396,.159,.046,.14,0xffd996)
  }
  steps(r,3.716,39.85,3.717,34.238,-2.48,.022,3.416,14,true,0x777e83);
  for(let x of [1.937,5.475]){
   let u=ground(s,x,39.904);
   support(s,x,-1.348,36.922,.171,2.631,5.51,0xa4a4a2);
   r.box(x,.103,34.058,.235,.292,.643,white)
  }
  for(let z of [19.464,30.966]){
   const x=2.344;
   r.round(x,4.599,z,.491,9.337,white);
   r.hit(x,0,z,.936,8.994,.94);
   r.round(x,.125,z,.531,.218,0xd4d3cc)
  }
  for(let z of [16.838,20.276,23.711,27.16,30.599,33.973]){
   r.box(1.958,.539,z,.053,1.031,.051,0x777876);
   r.hit(1.958,0,z+1.591,.096,1.117,3.267)
  }
  r.box(1.959,1.067,25.406,.067,.059,17.312,0x767b80);
  r.box(1.957,.443,25.406,.049,.04,17.317,silver);
  r.box(4.014,.051,23.764,.522,.032,19.697,gold);
  r.box(.078,.015,13.757,4.486,.03,.505,gold);
  r.box(3.072,.04,14.66,2.695,.034,.526,gold,-.752);
  r.box(-1.99,.022,12.169,.517,.035,3.746,gold);
  for(let j=0;j<72;j++)r.box(4.017,.071,14.413+.263*j,.502,.013,.031,0xffce58);
  for(let j=0;j<4;j++)for(let i=0;i<17;i++)r.part('disc',2.56+.147*i,.058,33.388+.16*j,.036,.023,.036,0xf1b83e);
  for(let v of [14.27,16.107,22.284,25.399,31.412]){
   let x=wall(v)+.855;
   r.wall(x,v,1.261,1.778,slope(x,v)-.144,.474,0xc4c6bd);
   for(let j=0;j<7;j++)r.part('soft',x+.203*Math.sin(j*2.79),slope(x,v)+.413,v+(j-3)*.232,.387,.264,.336,j%3?0x395f27:0x628332)
  }
  r.part('soffit',3.928,8.734,25.501,3.157,.108,28.524,0xd9dbd9);
  for(let i=0;i<7;i++)r.lamp(3.992,8.661,12.421+4.253*i,.19,.032,.189)
 }
 function verge(s,r){
  const garden=new GardenKit();
  let trees=[[-19.918,-34.483,13.155,6.031,-1],[-17.282,-51.577,14.137,10.162,1],
   [20.587,-62.825,14.848,10.08,-1],[23.616,-39.247,12.557,6.714,1],[26.127,-24.174,11.333,4.194,1],
   [-29.081,-7.219,12.715,5.29,1],[-36.707,11.418,14.176,5.923,-1],[-36.618,32.257,11.816,4.796,1],
   [-23.924,47.996,11.94,5.103,1],[16.744,48.458,12.623,4.081,-1]];
  RainTree.stand(s,trees.map(([x,v,h,d,k],i)=>[x,v,h,d,k,ground(s,x,v),3.14*i+.895]));
  for(const [x,v,w,d]of [[-14.899,-38.018,4.84,1.54],[13.483,-40.439,3.978,2.24],[-13.893,-51.452,12.86,2.369],[20.336,-62.882,8.17,2.43],[22.518,-39.587,2.297,6.744],[-34.686,30.341,1.923,9.241]]){
   garden.bed(s,x,v,w,d,.652,'hedge',[0x53672b,0x526b36,0x69803c],.143);
   garden.bed(s,x,v-.57*d,w,.816,.386,'sedge',[0x6e8136,0x738038],.11)
  }
  garden.build();
  // Medical Drive approach sign, as framed at the start of the tour.
  const u=-14.068,v=-50.436,h=ground(s,u,v);
  for(let k of [-1,1])r.box(u+1.334*k,h+1.602,v,.094,3.232,.134,0x475253);
  for(let [i,t] of ['Science','S11     S12     S13','LT27     LT28     LT29','Medicine+Science Library'].entries()){
   r.box(u,h+3.09-.427*i,v,2.744,.409,.11,i?white:gold);
   for(let k of [-1,1])r.print.sign(t,u,h+3.09-.427*i,v+.062*k,2.691,.392,k>0?0:PI,i?'#fafaf4':'#db9225',i?'#263743':'#fffaf1')
  }
 }
 function build(s,r){
  forecourt(s,r);pavers(s,r);verge(s,r)
 }
 return {build,mark,post}
})();
