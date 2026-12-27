'use strict';
// Quiet common spaces adjacent to the COM3 rotunda and a two-storey
// glass observation bay. See the public LAUD project gallery and NUS SoC.
const SeaCommons=(()=>{
 const {axis,shellBox:box}=ArtsLink;
 const B=4.322,F=8.63,M=12.887,R=17.325;
 const plaster=0xe6e5dc,cream=0xfff8ec,ivory=0xf2f1ec,grey=0xb8b6ac,
  steel=0x4c5558,dark=0x2a373d,ink=0x203346,tan=0xcca377,oak=0x80563d,teak=0xad7c53;
 // This overlay follows the complete collision plate. Only the finish
 // covers it. It must not be placed over the circular opening.
 function top(r,x,z,X,Z,y,col,k='tile'){
  r.part(k,(x+X)*.5,y+.003,(z+Z)*.5,Math.abs(X-x),.014,Math.abs(Z-z),col)
 }
 function plank(r,y,x,z,X,Z,k=1,thin=false){
  const h=y+(thin?3.382:3.546),w=X-x,d=Z-z,n=Math.ceil((k?w:d)/.197);
  r.box(x+w/2,h+.132,z+d/2,w,.192,d,thin?0x4e4841:0x3d3429);
  for(let j=0;j<n;j++){
   let i=(j+.5)/n;
   r.wood(x+w*(k?i:.5),h,z+d*(k?.5:i),k?.075:w,.133,k?d:.075,j%3?0xbb915f:0x967250)
  }
  for(let v of [-1,1]){
   const u=x+w*(v===1?.972:.028);
   r.lamp(u,h-.018,z+d/2,.138,.084,d-.008,0xffe1ad)
  }
  for(let j=1;j<4;j++)for(let i=1;i<=4;i++){
   const u=x+w*j/4,v=z+d*i/5;
   r.round(u,h-.084,v,.137,.091,steel);
   r.lamp(u,h-.127,v,.136,.034,.124,0xfff2d9)
  }
 }
 function panel(r,x,z,X,Z,y,h,tone=plaster,doors=0){
  const {q,t,w}=axis(x,z,X,Z);
  r.part('stone',...q(w*.5,y+h/2),w,h,.278,tone,-t);
  r.hit(...q(w*.5,y),w,h,.28,false,t);
  r.box(...q(w*.5,y+.108),w,.177,.316,0x727875,-t);
  const n=Math.ceil(w/1.419);
  for(let j=1;j<n;j++)r.box(...q(w*j/n,y+h*.5),.019,h,.292,0xc1bdb3,-t);
  for(let j=0;j<doors;j++){
   let i=w*(j+.512)/doors;
   r.box(...q(i,y+1.223,.14),1.325,2.478,.156,steel,-t);
   r.wood(...q(i,y+1.188,.209),1.181,2.379,.078,teak,-t);
   r.box(...q(i-.173,y+1.421,.269),.287,.94,.034,0x3a4e57,-t);
   r.box(...q(i+.454,y+1.017,.295),.051,.41,.063,grey,-t);
   r.box(...q(i+.952,y+1.589,.167),.524,.31,.067,blueChip(j),-t)
  }
  function blueChip(j){return j%2?0x236071:0x1d2b48}
 }
 function glass(r,x,z,X,Z,y,h=3.396,gold=false){
  const {q,t,w}=axis(x,z,X,Z),n=Math.round(w/1.613)||1;
  r.hit(...q(w*.5,y),w,h,.107,false,t);
  r.part('glass',...q(w*.5,y+h/2),w,h,.042,0x96b2b6,-t);
  for(let j=0;j<=n;j++)r.box(...q(w*j/n,y+h/2),.052,h,.101,0x353e43,-t);
  for(let v of [h-.084,.077])r.box(...q(w*.5,y+v),w,.132,.105,steel,-t);
  if(gold){
   for(let j=0;j<w;j+=.221)r.box(...q(j+.046,y+1.457),.16,.054,.061,Math.floor(j/.221)%2?0x98412d:0xb55f2e,-t)
  }
 }
 function core(s,r){
  // Four stops above the valley. The top opens directly to a trellis
  // under the clouds. The doors remain on the same side at every stop.
  const x=10.828,z=-16.766;
  for(let k of [-1,1])r.wall(x+2.058*k,z-1.946,.268,4.106,B,16.817,plaster);
  r.wall(x,z-3.955,4.294,.24,B,16.819,plaster);
  for(let y of [B,F,M,R]){
   r.box(x,y+3.638,z,4.066,.676,.358,plaster);
   for(let k of [-1,1])r.box(x+1.995*k,y+1.778,z+.282,.073,3.51,.45,0x86776b)
  }
  r.box(x,R+3.976,z-1.677,4.587,.213,4.835,cream);
  new GalleryLift(r,x,z,0,'COM3',['B1','L1','L2','Roof'],[B,F,M,R],[3.214,3.222,3.182,3.741],[.085,-.347,-.369,.29],
   [['下客区','入口门牌、螺旋楼梯'],['The Terrace','COM1 连廊、餐厅及中央楼梯'],['共享休息区','弧形玻璃与采光井'],['屋顶花园','花架、两座玻璃天窗和观景台']])
 }
 function face(s,r){
  const dim=0x7c8382;
  for(let y of [B,F,M]){
   let lo=y===B?-18.62:-20.453;
   // Columns sit just clear of the guarding and are mirrored between
   // floors. Round lobbies have no hidden collision in the open bays.
   for(let [x,z]of [[-7.756,-13.387],[-.172,-13.664],[1.063,-5.347],[-10.728,-16.544]]){
    r.round(x,y+1.997,z,.282,4.122,ivory);r.hit(x,y,z,.546,4.118,.548)
   }
   if(y!==F)panel(r,lo,-20.285,-1.123,-20.285,y,4.204,0xe7e1db,3);
   glass(r,-1.123,-20.242,4.592,-20.242,y,3.797,true);
   panel(r,4.682,-20.236,4.682,-15.293,y,4.228,dim,1);
   if(y!==F)glass(r,-12.37,-20.08,-12.424,-14.321,y,3.735,true);
   // The outside of the ring is mostly glazed with a warm white soffit.
   for(let j=0;j<56;j++){
    const a=tau*j/56,b=tau*(j+1)/56;
    const {q,t,w}=axis(-3.864+3.61*Math.cos(a),-10.925+3.61*Math.sin(a),-3.864+3.61*Math.cos(b),-10.925+3.61*Math.sin(b));
    r.box(...q(w/2,y+3.728),w+.019,.228,1.512,ivory,-t);
    if(j%7===0)r.lamp(...q(w/2,y+3.598),.192,.048,.185,0xfffaeb)
   }
   top(r,-18.404,-8.036,5.134,-3.171,y,0xc8bdad);
   top(r,-18.412,-19.959,-6.68,-8.038,y,0xdbd4ca);
   top(r,-6.682,-19.955,5.131,-13.756,y,0xd1ccbd);
   top(r,-1.041,-13.753,5.125,-8.049,y,0xd6d3ca)
  }
  // Basement bulletin boards and a wood-panelled return to the stair.
  panel(r,-18.831,-10.211,-18.831,-19.908,B,4.019,plaster,2);
  for(let k=0;k<24;k++)r.wood(-18.362,B+1.878,-9.85+k*.423,.254,3.79,.336,k%3?0xaa7652:0x9d694b);
  panel(r,5.939,-23.215,5.939,-7.569,B,4.074,plaster,2);
  panel(r,5.939,-3.565,5.939,1.394,B,4.074,plaster,1);
  plank(r,B,-18.219,-7.62,4.975,.772,1,true);
  for(let i=0;i<6;i++){
   const u=-16.144+i*2.848;
   r.box(u,B+1.847,.726,2.736,2.881,.19,0x708684);
   r.box(u,B+1.845,.578,2.589,2.752,.21,0x88a1a0);
   for(let j=0;j<7;j++)r.box(u,B+.663+j*.378,.446,2.568,.051,.108,j%2?0x627376:0x546466)
  }
  for(let u of [-13.881,-4.244,1.682]){
   r.wall(u,-2.126,3.721,.673,B,.428,teak,'wood');
   r.box(u,B+.641,-1.831,3.612,.547,.104,oak);
   for(let i of [-1,0,1])r.action(u+i*1.111,B,-2.069,1.512,'在楼梯厅坐下',()=>Venues.sit(r.v(u+i*1.111,B+1.283,-2.171),r.site.angle),.171,.119)
  }
  r.buttonSign('B1    /    COM 3','COMMON SPACE',-18.231,B+1.745,-4.299,2.26,.569,PI*.5)
 }
 function lounge(r){
  // Soft seats gathered around the curved glass in the architects'
  // reading-space photo. Low-poly pear cross-sections, tipped onto a side.
  const y=M;
  function bag(x,z,a,col){
   r.part('bean',x,y+.061,z,.91,.953,.931,col,-a);
   r.part('bean',x+.101*Math.sin(a),y+.303,z-.101*Math.cos(a),.866,.592,.677,col,-a,-.183);
   r.hit(x,y,z,1.188,.722,1.086,false,a);
   r.action(x,y,z,1.591,'倚在窗边看书',()=>Venues.sit(r.v(x,y+1.134,z),r.site.angle+a,true),.126,.175)
  }
  function nook(x,z,a){
   const u=x+.364*Math.sin(a),v=z-.364*Math.cos(a);
   r.round(u,y+.047,v,.343,.076,slate);
   r.round(u,y+.294,v,.078,.556,dark);
   r.round(u,y+.524,v,.548,.068,tan);r.hit(u,y,v,.955,.587,.972);
   EducationCentre.cup(r,u-.141,y+.561,v);
   for(let k of [-1,1]){
    let t=x+1.429*k*Math.cos(a)-.148*Math.sin(a),w=z+1.429*k*Math.sin(a)+.148*Math.cos(a);
    bag(t,w,a-.766*k,k===1?0x618e84:0x686158)
   }
  }
  const slate=0x404549;
  for(let j=0;j<22;j++){
   let u=1.784+(j%6)*1.187,v=-13.618+Math.floor(j/6)*1.279;
   r.box(u,y+.028,v,1.191,.04,1.277,[0xafa18b,0xc59735,0x958673,0xcbaf72,0xa3a093][j%5])
  }
  nook(3.409,-11.388,-PI*.5);
  nook(-4.379,-16.967,PI);
  r.deck=M;
  for(let [x,z]of [[-16.461,-17.229],[-14.481,1.887],[-2.234,2.12],[12.778,-1.337]]){
   ComputingFoyer.table(r,x,z,2,null,M)
  }
  // Close off study rooms with a low sill, a gridded glass screen,
  // oak acoustic panels and a separate view to the roof light.
  panel(r,-18.431,5.624,-21.134,-3.653,y,4.034,plaster,2);
  glass(r,-17.291,-12.036,-10.619,-12.053,y,3.786,true);
  glass(r,-10.613,-12.047,-10.604,-9.184,y,3.781,true);
  panel(r,6.55,-.941,6.55,-7.158,y,3.942,0x7a766d,1);
  r.buttonSign('←    L2    /    COM 3','COMMON SPACE     •     LIFT    →',-10.579,y+1.652,-10.646,1.944,.758,PI*.5);
  panel(r,19.732,-16.228,34.712,-16.239,y,4.319,plaster,3);
  panel(r,34.696,-16.291,34.696,2.521,y,4.345,plaster,3);
  glass(r,19.664,2.487,19.664,-16.258,y,4.033,true);
  for(let j=0;j<6;j++)r.wood(15.06+j*.282,y+1.947,-19.624,.087,3.887,.063,oak);
  plank(r,y,-17.733,-5.46,5.265,4.73,1,true);
  plank(r,y,6.897,-16.608,19.733,2.764,0,true)
 }
 function bean(){
  const f=[.01,.314,.625,.743,.793,.697,.672,.642,.51,.379,.163,.03],N=f.length;
  const a=new T.LatheGeometry(f.map((z,i)=>new T.Vector2(z,i/(N-1))),16);
  const p=a.attributes.position;
  for(let j=0;j<p.count;j++){
   let y=p.getY(j),x=p.getX(j),z=p.getZ(j),k=1+.042*Math.sin(x*31+y*9-z*6.2);
   p.setX(j,x*.982*k);
   p.setY(j,y*(.496+.26*y+.32*z)*k);
   p.setZ(j,.829*z+.51*y*y)
  }
  a.computeVertexNormals();return a
 }
 function build(s,r){core(s,r);face(s,r);lounge(r)}
 return {build,bean,glass,panel,plank,top}
})();
