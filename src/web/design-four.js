'use strict';
// SDE4 · National University of Singapore. Axes follow the mapped long elevation.
// The level change is towards the eastern end. The roof falls gently to
// the service side, and the high southern eave looks out to the trees.
const DesignFour=(()=>{
 const aligned=new WeakSet(),mist=0xe7e6e2,chalk=0xf2f3ee,ash=0xafaaa2,shade=0x96938b,soot=0x474942;
 const pitch=.0518,yRoof=z=>23.972+pitch*z;
 function level(map){
  if(map.k!=='nus'||aligned.has(map))return;
  aligned.add(map);
  const n=map.g,cell=map.r*2/(n-1),c=Math.cos(.327),s=Math.sin(.327);
  for(let j=0;j<n;j++){
   let Z=j*cell-map.r-132.4;
   if(Z< -42||Z>66)continue;
   for(let i=0;i<n;i++){
    let X=i*cell-map.r+572.7,x=X*c+Z*s,z=Z*c-X*s;
    if(x< -54||x>8||z< -16||z>46)continue;
    // Smooth back into Kent Ridge well before either vehicle approach.
    let t=clamp(Math.min((x+54)/15,(8-x)/16,(z+16)/16,(46-z)/23),0,1);
    let g=7.701-.014*(z-11)-.002*(x+26);
    let k=i+j*n;map.ht[k]=Math.round(lerp(map.ht[k],Math.max(map.ht[k],10*g),t*t*(3-2*t)))
   }
  }
 }
 function canopy(s){
  const b=Nantah.facade(s),grid=new Batch(),sheet=new Batch(),cornice=new Batch();
  const p=(x,z,y=0)=>s.v(x,yRoof(z)+y,z),base=(x,z,u,v)=>[p(x,z),p(u,z),p(u,v),p(x,v)];
  let arch=base(-39.096,-19.392,39.076,20.261);
  for(let e=-19.392;e<20.24;e+=1.672){
   const f=Math.min(e+1.672,20.261);
   let q=base(-39.096,e,39.076,f);
   sheet.quad(...q,0xe8e3d6,44,1,s.i);
   let l=yRoof(e);
   b(0,l-.019,e,78.173,.048,.016,0xafa99d)
  }
  // Photovoltaic modules share a light-weight cell pattern. NUS reports
  // 1,225 panels. The row layout and the maintenance zone are estimated.
  const C=70,R=18,dx=1.072,dz=2.019;
  let top=arch.map(([x,y,z])=>[x,y+.718,z]);
  for(let i=0;i<4;i++)cornice.quad(arch[i],arch[(i+1)%4],top[(i+1)%4],top[i],chalk);
  cornice.quad(...top,0xb6bdc2);
  const swatch=[0x3d5269,0x304459,0x415972,0x364c61,0x39526a];
  for(let i=0;i<C;i++)for(let j=0;j<R;j++){
   if(i>=20&&i<27&&j<5)continue;
   let x=(i-35)*dx+(i<35?-.244:.244),z=(j-9)*dz+.374+(j<6?-.4:j<12?0:.4);
   grid.quad(p(x,z,.798),p(x+dx-.058,z,.798),p(x+dx-.058,z+dz-.064,.822),p(x,z+dz-.064,.822),swatch[(i*7+j*3+i*j)%5])
  }
  for(let j=0;j<17;j++){
   let z=j*39.41/16-19.247;
   b(-38.46,yRoof(z)+.761,z,1.19,.103,.046,shade);
   b(38.46,yRoof(z)+.761,z,1.19,.103,.046,shade)
  }
  // A simple parallel light-and-shadow grid gives the underside its
  // characteristic skin, including the pin lights in the cantilever.
  for(let i=-21;i<=21;i++){
   const x=i*1.801;
   if(i%3===0)for(let z of [7.29,11.73,16.72]){
    s.f.post(...p(x,z,-.027),.087,.04,shade);s.f.post(...p(x,z,-.049),.056,.022,0xffecc0)
   }
   for(let j=0;j<3;j++){
    let z=12.091+j*2.756;
    s.tops.quad(p(x-.017,z-1.378,-.015),p(x+.017,z-1.378,-.015),p(x+.017,z+1.378,-.015),p(x-.017,z+1.378,-.015),0xbcb8ad)
   }
  }
  for(let j=0;j<20;j++){
   let z=-18.53+j*2;
   recordPrism(s,[[-39.076,z-1],[39.076,z-1],[39.076,z+1],[-39.076,z+1]],yRoof(z)-.053,yRoof(z)+.887)
  }
  let access=-12.788;
  for(let i=0;i<3;i++){
   let x=access+2.357*(i-1),z=-14.213,l=yRoof(z);
   s.box(x,l+.939,z,2.174,.991,7.047,0xcaccce);
   for(let j=0;j<6;j++)b(x,l+1.436,z-2.87+j*1.142,1.836,.077,1.053,0x7f959d)
  }
  for(let j of [-19.296,20.167])b(0,yRoof(j)+.75,j,78.205,.134,.187,chalk);
  const c=canvas(256,512);c.fillStyle='#fbfaf9';c.fillRect(0,0,256,512);
  c.strokeStyle='#9399a6';c.lineWidth=2.64;c.strokeRect(.4,1,255,510);
  c.fillStyle='#d8dbe1';
  for(let i=1;i<12;i++){
   c.fillRect(0,i*42.667,256,1.191);
   if(i<6)c.fillRect(i*42.667,0,1.141,512)
  }
  c.fillStyle='#c0c9cf';for(let i=1;i<4;i++)c.fillRect(i*64,0,2.037,512);
  const panel=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,map:texture(c),metalness:.424,roughness:.33});
  grid.build(panel,false,false).name='SDE4 · 1,225 photovoltaic modules';
  const off=canvas(196,196);off.fillStyle='#fefcf7';off.fillRect(0,0,196,196);
  off.fillStyle='#e6e2dc';off.fillRect(0,0,1,196);off.fillRect(0,0,196,1);
  sheet.build(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,map:texture(off,true)}),false,false);
  cornice.build(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),false,true)
 }
 function glazing(h){
  const a=new Batch();
  function skin(x,z,u,v,y,r,f=.843){
   a.quad(h.v(x,y,z),h.v(u,y,v),h.v(u,y+r,v),h.v(x,y+r,z),0xccede7);
   const L=Math.hypot(u-x,v-z),n=Math.ceil(L/1.6),alpha=Math.atan2(v-z,u-x),b=Nantah.facade(h);
   b((u+x)/2,y+r,(v+z)/2,L+.016,.055,.071,0x6f7876,alpha);
   for(let i=0;i<=n;i++)b(lerp(x,u,i/n),y+r*.5,lerp(z,v,i/n),.046,r,.037,0x818785,alpha);
   if(f>0){
    const w=Math.abs(u-x)+.072,d=Math.abs(z-v)+.072;
    recordPrism(h,[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[(u+x+i*w)/2,(z+v+j*d)/2]),y,y+r)
   }
  }
  function finish(){
   a.build(new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.193,side:T.DoubleSide,depthWrite:false}),false,false)
  }
  return {skin,finish}
 }
 function studioRoute(s,plate,slab,box,rail,panes){
  const y4=7.339,y5=12.383,y6=17.04,b=Nantah.facade(s),t=glazing(s);
  // Two diagonal flights over the exhibition plaza. Cut genuine openings
  // in the slabs, including at the low end where the camera needs headroom.
  slab(-37.52,-16.841,37.52,-6.881,y5);
  plate(-37.521,-6.881,37.53,-3.489,y5,.411,mist);
  plate(-37.524,-3.489,-9.294,-.094,y5,.411,mist);
  plate(2.553,-3.489,37.521,-.094,y5,.411,mist);
  plate(-37.53,-.094,37.535,10.683,y5,.411,mist);
  const inward=setAxis(s,0,0,PI);
  sdeFlight(inward,-2.553,1.792,2.822,y4,y5,30,.39);
  for(let z of [-3.444,-.129])t.skin(-9.283,z,2.546,z,y5,1.048);
  t.skin(-9.311,-3.414,-9.311,-.14,y5,1.048);
  // Glazed studios either side of the internal stair. Continuous mullions
  // on the south edge, including the clear bay in the middle.
  box(-36.664,-15.603,-12.866,9.13,y5,4.271,1.216,0x968f81);
  box(9.126,-15.62,36.704,9.13,y5,4.271,1.216,0x968f81);
  box(-12.789,-15.613,9.141,-6.751,y5,4.27,.363,0x968f81);
  t.skin(-12.88,9.146,9.151,9.146,y5,4.334);
  for(let j=0;j<5;j++)b(-1.911,y5+3.079+.214*j,9.185,22.007,.115,.298,0x918876);
  b(-1.91,y5+.106,9.188,22.021,.22,.102,ash);
  // L5 to the planted studio terrace. The second return is slightly
  // shorter and set towards the windows.
  sdeFlight(s,-9.453,2.31,2.798,y5,y6,28,.391);
  plate(-37.54,-15.972,37.589,.687,y6,.427,0xdedbd3);
  plate(-37.54,.687,-9.454,3.942,y6,.427,0xdedbd3);
  plate(1.643,.687,37.59,3.942,y6,.427,0xdedbd3);
  plate(-37.54,3.942,37.59,10.654,y6,.427,0xdedbd3);
  for(let z of [.728,3.898])t.skin(-9.423,z,1.694,z,y6,1.066);
  t.skin(1.691,.701,1.691,3.902,y6,1.064);
  // The plan of the top floor is recessed in three bays. The balcony
  // remains continuous along the full frontage.
  box(-36.744,-14.647,-19.066,6.118,y6,5.172,.635,0x9e9989);
  box(18.657,-14.648,36.614,6.273,y6,5.172,.632,0x9e9989);
  box(-19.054,-14.65,18.657,-7.631,y6,5.177,.887,0x9e9989);
  for(let [x,u] of [[-19.079,-14.871],[-12.328,11.068],[13.477,18.722]]){
   t.skin(x,5.423,u,5.423,y6,5.018);
   const length=u-x;
   for(let j=0;j<7;j++)b((x+u)/2,y6+3.361+.184*j,5.525,length,.067,.272,0xa39885);
   b((x+u)/2,y6+3.201,5.429,length,.112,.159,shade)
  }
  for(let x of [-13.616,12.279]){
   b(x,y6+3.2,5.439,2.553,.165,.217,0x877d6e);
   t.skin(x-1.216,5.433,x+1.216,5.433,y6+3.277,1.727,0)
  }
  // Crossed acoustic baffles and linear lights above the drafting studio.
  const white=0xf0f0e9;
  b(-.302,y6+5.118,-.877,38.244,.223,13.69,0xc5c2bc);
  for(let j=-8;j<=8;j++){
   const x=j*2.189;
   for(let k=-1;k<=1;k++){
    let z=-1.227+k*4.031;
    for(let side of [-1,1])b(x,y6+4.488,z,4.586,.368,.084,0xe4e7e3,side*1.069);
    b(x,y6+4.311,z,3.945,.031,.034,white,(k+j)%2?-1.071:1.071)
   }
  }
  for(let j=-3;j<=3;j++){
   b(j*4.85,y6+4.832,-.887,.096,.132,12.576,soot);
   b(j*4.85,y6+4.692,-.887,.062,.051,12.354,0x8b887f)
  }
  for(let x of [-10.721,0,10.73]){
   s.post(x,y6+2.442,-2.863,.291,5.361,0xcac8c4);
   b(x,y6+.029,-2.863,.712,.044,.719,0xb7b3ac)
  }
  for(let k=0;k<6;k++){
   let x=-15.897+k*6.411;
   b(x,22.465,-2.016,6.372,.177,20.551,0xcac6bc)
  }
  // Avoid placing a mullion or planter in front of either balcony door.
  t.skin(-37.361,10.565,37.364,10.565,y6,1.138);
  for(let side of [-1,1])t.skin(37.364*side,9.115,37.364*side,10.562,y6,1.124);
  for(let [x,u] of [[-34.468,-22.076],[-18.657,-15.317],[-11.712,-4.371],[-2.871,8.762],[14.193,17.688],[19.824,29.785],[31.573,35.731]]){
   const c=(x+u)/2,z=x< -19||x>18?7.482:6.739;
   s.box(c,y6+.298,z,u-x,.591,1.504,0xd4d0c6);
   b(c,y6+.586,z,u-x+.069,.105,1.617,chalk);
   b(c,y6+.652,z,u-x-.211,.05,1.318,0x766757);
   SlopeGarden.bed(s,x+.103,z-.287,u-.125,z-.287,.756,1.336,1,y6+.622);
   SlopeGarden.bed(s,x+.127,z+.479,u-.12,z+.479,.552,1.013,0,y6+.644);
   for(let j=0;j<(u-x)/2.51;j++)SlopeGarden.tuft(s,x+.716+j*2.41,y6+.472,z-.155,1.681,1.893+.461*Math.cos(x+j),3,.807)
  }
  for(let j=0;j<43;j++){
   let x=-36.97+j*1.745;
   b(x,y6+.03,9.39,.031,.018,2.321,0xb0a99e);
   if(j%4===0){
    b(x,y6+.086,10.462,.117,.077,.174,0x85796b);
    b(x,y6+.164,10.467,.097,.068,.142,0xfff4cd)
   }
  }
  studio(s,y6);t.finish()
 }
 function studio(s,y){
  const b=Nantah.facade(s);
  for(let [x,z,i]of [[-15.42,-4.539,0],[-7.121,-4.711,1],[-2.834,-4.64,2],[4.388,-4.245,3],[8.133,-4.512,4],[14.83,-4.327,5],[6.91,1.469,6],[15.912,1.615,7]]){
   const w=2.661;
   s.box(x,y+.719,z,w,.12,1.271,0xf2f0e5);
   for(let j of [-1,1])for(let side of [-1,1]){
    let u=x+1.043*j,v=z+.411*side;
    brace(s,[u+.092*j,y+.028,v+.072*side],[u,y+.686,v],.039,0xac8e72,6);
    let d=x+j*.633,q=z+.922*side,mat=[0x6d7554,0x646755,0x343d43,0x979080][(i+j+side+4)%4];
    b(d,y+.461,q,.481,.096,.447,mat);
    b(d,y+.681,q+side*.204,.472,.428,.079,mat);
    s.f.post(...s.v(d,y+.261,q),.031,.378,0x61605e);
    for(let k=0;k<4;k++){
     let a=k*PI/2+.537;
     brace(s,[d,y+.171,q],[d+Math.cos(a)*.248,y+.066,q+Math.sin(a)*.248],.026,0x767574,5);
     s.f.post(...s.v(d+Math.cos(a)*.248,y+.041,q+Math.sin(a)*.248),.037,.062,0x434547)
    }
   }
   let u=x-.653;
   if(i%3){
    b(u,y+.797,z+.217,.491,.022,.351,0x969a9d);b(u,y+.968,z+.066,.492,.356,.023,0x394047);
    b(u,y+.98,z+.079,.449,.312,.021,0x82999f);
    for(let k=0;k<4;k++)b(u-.121+.091*k,y+.986,z+.099,.056,.097+.083*Math.sin(k*2.016),.009,chalk)
   }else{
    b(u,y+.807,z,.801,.048,.598,0xbaa07e);
    for(let a=0;a<4;a++)for(let k of [-1,1])b(u-.27+.178*a,y+.886,z+k*.147,.127,.133,.243,whitePaper(i+a+k))
   }
   b(x+.454,y+.791,z,.462,.034,.328,0xb5c4c8,-.25);
   b(x+.384,y+.815,z+.026,.424,.026,.291,chalk,-.175);
   s.f.post(...s.v(x+.891,y+.901,z-.289),.069,.246,0x746b5a);
   for(let k of [-1,1])s.f.post(...s.v(x+.891+.029*k,y+1.05,z-.271),.012,.161,0x3d4645);
   s.f.post(...s.v(x-.7,y+3.76,z),.016,1.178,0x2e302f);
   s.f.post(...s.v(x-.7,y+3.136,z),.176,.181,0xd9d7d2);
   s.f.post(...s.v(x-.7,y+3.04,z),.168,.036,0xfff3da)
  }
  function whitePaper(i){return i%3===1?0xceaf84:i%3===2?0xadbfc4:0xf7efe1}
  s.sign('06',-15.666,y+2.284,5.522,.988,.597,'#fffdf3');
  s.sign('Design Studio',-17.423,y+2.269,5.523,2.246,.458,'#f7f1dd')
 }
 function west(k,s){
  // The west end of the sheltered garden starts at a round drain. A curved
  // edging returns to the teaching rooms, with a large shade tree inside it.
  let c=k.halo,g=k.garden;
  c.save();c.translate(s.x,s.z);c.rotate(s.angle);c.lineCap='round';
  c.fillStyle='#77a54e';c.beginPath();c.moveTo(-42,9.34);c.lineTo(-9.5,9.34);
  c.quadraticCurveTo(-2.78,13.176,1.399,29.634);c.lineTo(-4.839,33.237);c.lineTo(-41.235,26.73);c.fill();
  c.fillStyle='#85ad5d';c.beginPath();c.moveTo(-42.633,23.52);c.lineTo(-34.77,20.55);
  c.lineTo(-9.428,21.94);c.quadraticCurveTo(.388,23.48,1.664,38.348);
  c.lineTo(-44.073,43.619);c.fill();
  for(let j=0;j<4;j++)road(c,[[-40.361+j*.51,34.13+j*2.68],[-20.317,31.715+j*2.688],[-5,33.7+j*2.55]],1.583,'#618d4229');
  c.restore();
  const shade=(u,z)=>.842+.137*Math.min(1,Math.abs(z-9)/3);
  k.pavement(s,-21.078,9.772,33.021,3.716,0xc4c9bd,.069,1.54,shade);
  k.pavement(s,-33.732,13.501,7.929,4.972,0xd4d3c9,.086,1);
  k.pavement(s,-31.46,16.425,6.415,2.396,0xb7beb4,.088,1.28);
  k.pavement(s,-7.223,18.211,3.915,14.929,0xd4d0c4,.077,1.41);
  k.pavement(s,-19.44,16.747,21.181,1.632,0xc5c7bb,.072,1.078);
  for(let j=0;j<7;j++){
   k.pavement(s,-37.118+j*1.047,13.196,.172,5.871,0xafb6ae,.099,1.17)
  }
  let geo=k.areas;
  const line=(x,z,r1,r2,a,b,c,h=.106)=>{
   let n=Math.max(14,Math.ceil((b-a)*r2*4)),pt=(i,f)=>{
    let t=lerp(a,b,i/n),u=x+Math.cos(t)*f,v=z+Math.sin(t)*f,[X,Z]=s.pt(u,v);
    return [X,height(X,Z)+h,Z]
   };
   for(let i=0;i<n;i++)geo.quad(pt(i,r1),pt(i+1,r1),pt(i+1,r2),pt(i,r2),c,.07,.036)
  };
  for(let j=0;j<6;j++){
   const r=j*.39;
   line(-31.989,15.861,r,r+.393,0,tau,j===0?0x5d665d:j%2?0xb5bcaf:0xd1d3c9);
   line(-31.989,15.861,r+.332,r+.369,0,tau,0x758376,.115)
  }
  line(-10.841,13.817,2.364,2.621,-PI/2,PI/2,0xd4d7cb,.095);
  line(-27.725,13.817,2.346,2.569,PI/2,3*PI/2,0xd7d9cd,.114);
  line(-31.989,15.861,5.144,5.344,.118,PI*.882,0xe5dfcd,.101);
  k.pavement(s,-18.784,19.418,16.025,.227,0xd6d7cc,.102,1.02);
  k.pavement(s,-19.337,11.842,17.071,.248,0xdcded1,.121,1.214);
  k.pavement(s,-19.34,15.895,17.046,.207,0xe0e0d9,.099,1.227);
  for(let z of [13.817,14.541])g.bed(s,-12.091,z,4.279,.896,.581,'sedge',0x5f853c,.036);
  for(let [u,v,w,d]of [[-28.631,7.996,9.925,.904],[-13.946,8.349,7.661,.547],[-12.217,22.64,4.72,1.407],[-21.637,19.214,6.481,.587]]){
   g.bed(s,u,v,w,d,.577,'sedge',0x54734b,.062);
   g.bed(s,u+.06,v-.093,w*.91,d*.782,.323,'hedge',0x658241,.05)
  }
  const group=[[-20.119,13.932,.747,1],[-6.161,31.449,1.038,-1],[.87,23.439,.745,1],[31.987,25.662,.928,1],[-43.991,5.024,.851,-1]];
  for(let t of group){
   t.push(k.y(s,t[0],t[1]));
   k.shadow.add(s,t[0],t[1],1.126,1.062,2.47,.37)
  }
  ReflectionCourt.rainFrames(s,0,()=>{},group);
  for(let [x,z] of [[-29.924,12.437],[-8.793,11.423],[-22.531,18.993]]){
   let y=k.y(s,x,z);
   s.box(x,y+.462,z,.321,.942,.245,0x312b29);
   s.box(x,y+.939,z,.329,.085,.254,0xf5efdc);
   s.box(x,y+.971,z,.352,.043,.269,0x342b2a)
  }
 }
 return {level,canopy,studioRoute,yRoof,west}
})();
