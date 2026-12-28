'use strict';
// School transport photographs, 2021-11-11 and 2023-09. The SEU fleet uses
// the original traffic envelopes, lane spline, headlamps and collision logic.
// The lay-by is represented by a single stationary instance of the same model.
const SEUCoach=(()=>{
 const ink=0x1b242c,smoke=0x1d303d,blue=0x364f59,glass=0x466877,steel=0x78858a,
  white=0xffffff,rim=0xe6e8e4,drab=0xb4bcbc,blind=0x9fafa8,amber=0xfdb32d;
 const bay=[-675.78,1137.46,.300,.95394];
 function model(){
  const body=new ModelParts(),trim=new ModelParts(),light=new ModelParts();
  const ring=(l,r,b,h,k=.18)=>[[l+k,h,-b],[r-k,h,-b],[r,h,k-b],[r,h,b-k],
   [r-k,h,b],[l+k,h,b],[l,h,b-k],[l,h,k-b]];
  const skirt=ring(-4.482,4.51,1.124,.246),lower=ring(-4.54,4.55,1.169,.387),
   ledge=ring(-4.54,4.55,1.169,1.278),belt=ring(-4.54,4.549,1.169,2.052),
   eaves=ring(-4.481,4.348,1.168,2.975,.205),roof=ring(-4.425,4.235,1.099,3.087,.21);
  const close=(p,col)=>{for(let i=1;i<p.length-1;i++)trim.tri(p[0],p[i+1],p[i],col)};
  close(skirt,ink);trim.loft(skirt,lower,0xe4e3df);
  body.loft(lower,ledge,white);
  trim.loft(ledge,belt,[white,ink,smoke,ink,white,white,rim,white]);
  trim.loft(belt,eaves,[ink,ink,glass,ink,ink,ink,smoke,ink]);
  trim.loft(eaves,roof,[white,ink,ink,ink,white,white,white,white]);close(roof,rim);
  // Windshield. Straight lower light shelf and shallow sloping glass above.
  trim.cuboid(4.556,1.884,0,.016,.346,1.919,blue);
  for(const a of [-1,1]){
   const face=(x,y,z,w,h,d,c,kit=trim)=>kit.cuboid(x,y,z*a,w,h,d,c);
   const side=(x,y,w,h,c,z=1.18)=>face(x,y,z,w,h,.018,c);
   const strip=(p,q,u,v,col,z=1.193)=>trim.quad(...[p,q,u,v].map(([x,y])=>[x,y,z*a]),col);
   // Dark glass surrounds, pale curtains, a high split luggage door.
   const bars=[-4.296,-3.19,-1.98,-1.32,-.595,.552,1.72,2.854,3.277];
   for(let j=1;j<bars.length;j++){
    const l=bars[j-1],r=bars[j],x=(l+r)*.5,w=r-l-.069;
    side(x,2.512,w,.762,j%3?blue:glass);
    side(x,2.73,w,.265,j%3?glass:0x4d707f,1.184);
    if(j===4&&a>0||j===8)continue;
    strip([l+.036,2.159],[l+.119,2.159],[l+.186,2.847],[l+.036,2.847],blind);
    if(j%2)strip([r-.153,2.159],[r-.039,2.159],[r-.039,2.85],[r-.105,2.85],0x99a7a3);
    side(x,2.221,w*.57,.134,0x263c47,1.19)
   }
   strip([2.36,2.063],[4.372,1.091],[4.375,2.098],[2.36,2.109],ink,1.194);
   strip([3.311,2.151],[4.235,2.151],[4.107,2.829],[3.312,2.829],glass,1.188);
   strip([3.298,1.815],[4.215,1.435],[4.235,2.066],[3.298,2.066],blue,1.207);
   side(.023,1.331,8.596,.021,0x7d8c92,1.177);
   for(let x of [-3.818,-3.513,-2.021,-.6,.446,1.486,3.226]){
    side(x,.819,.023,1.011,0x9da9ab);
    side(x+.14,.622,.122,.066,ink)
   }
   if(a>0){
    for(let x of [-1.31,-.6,3.281,4.248])side(x,1.651,.033,2.677,ink,1.217);
    side(-.965,.344,.695,.052,ink,1.213);
    side(-1.182,1.026,.112,.152,ink,1.2)
   }
   strip([3.425,.529],[4.176,.501],[4.204,.644],[3.425,1.073],ink,1.2);
   strip([3.496,.601],[4.045,.582],[4.045,.634],[3.496,.916],smoke,1.206);
   for(let j=0;j<6;j++)side(-4.091,.7+j*.083,.395,.032,0x788388);
   for(let x of [-3.595,-1.683,1.658,3.112])face(x,.503,1.202,.093,.055,.024,amber,light);
   for(let x of [-2.455,2.486]){
    const arc=(i,R)=>[x+R*Math.cos(i*PI/12),.456+R*Math.sin(i*PI/12),1.198*a];
    for(let j=0;j<12;j++)trim.quad(arc(j,.453),arc(j,.496),arc(j+1,.496),arc(j+1,.453),ink);
    tire(trim,x,a,.452,.286,1.214,16);
    const hub=(i,R,h)=>[x+R*Math.cos(i*PI/8),.452+R*Math.sin(i*PI/8),h*a];
    for(let k=0;k<16;k++){
     trim.quad(hub(k,.24,1.24),hub(k+1,.24,1.24),hub(k+1,.284,1.238),hub(k,.284,1.238),0xb1b7bb);
     trim.tri(hub(k,.226,1.249),hub(k+1,.226,1.249),[x,.452,1.252*a],k%2?0x677075:0x8c969a);
     trim.tri(hub(k,.102,1.26),hub(k+1,.102,1.26),[x,.452,1.281*a],0xbac2c5)
    }
   }
   // Hinged mirror arms and the visible white teardrop covers.
   face(4.102,2.938,1.263,.136,.092,.358,ink);
   face(4.293,2.925,1.369,.425,.11,.115,ink);
   face(4.523,2.68,1.365,.148,.475,.191,rim);
   face(4.447,2.684,1.365,.017,.386,.174,smoke);
   face(4.60,2.542,1.365,.018,.052,.175,amber,light);
   // Swept lamp clusters and two-piece rear lights.
   const panel=(x,h,z,H,Z,D,col,kit=trim)=>kit.quad(
    [x,h-D,z*a],[x,H-D,Z*a],[x,H,Z*a],[x,h,z*a],col);
   panel(4.56,.908,.022,1.16,.965,.096,ink);
   panel(4.569,1.038,.467,1.166,.958,.168,steel);
   panel(4.579,1.026,.524,1.123,.904,.103,0xfff7d8,light);
   panel(4.57,.621,.625,.671,.899,.087,smoke);
   panel(4.575,.616,.721,.644,.869,.046,0xfff7dd,light);
   face(-4.551,1.063,.918,.037,.821,.132,ink);
   for(const y of [.81,1.048,1.291])face(-4.58,y,.919,.021,.182,.103,y===1.048?amber:0xeb4230,light)
  }
  const pane=(u,y)=>[4.555-(y-2.052)*.2168,y,u];
  trim.quad(pane(-.953,2.387),pane(.952,2.518),pane(.94,2.921),pane(-.942,2.921),0x557381);
  trim.quad(pane(-.94,2.85),pane(.94,2.85),pane(.931,2.94),pane(-.931,2.94),0x265367);
  for(let z of [-.916,.916])trim.quad(pane(z,2.065),pane(z*.91,2.065),pane(z*.859,2.91),pane(z,2.91),0x273641);
  trim.cuboid(4.569,.945,0,.038,.158,.171,steel);
  trim.cuboid(4.597,.94,0,.021,.107,.112,ink);
  trim.cuboid(4.568,1.342,0,.043,.112,1.901,ink);
  for(const z of [-.47,.411])trim.cuboid(4.591,1.472,z,.032,.039,.725,ink);
  for(const x of [-4.553,4.559])trim.cuboid(x,.6,0,.046,.142,.432,0xeec64c);
  trim.cuboid(-4.553,1.916,0,.026,.053,1.75,drab);
  for(let i=0;i<7;i++)trim.cuboid(-4.559,1.009+i*.081,0,.034,.044,1.417,steel);
  trim.cuboid(-.736,3.182,0,2.64,.2,1.581,rim);
  for(let i=0;i<11;i++)trim.cuboid(-1.844+.218*i,3.285,0,.137,.017,1.252,steel);
  for(let i of [-3.524,2.664])trim.cuboid(i,3.118,0,.574,.096,.686,drab);
  return {body:body.geometry(),trim:trim.geometry(),light:light.geometry()}
 }
 // Two faces, with the beginning of the name toward the front axle.
 // Draw on clear film so panel joins remain visible. The small circular
 // badge on the coach is a geometric approximation, not the school seal.
 function panel(){
  const c=canvas(1024,328),g=new Batch(),w=4.747,h=.641;
  for(const a of [1,-1]){
   c.save();c.translate(0,a===1?0:139);
   for(let [i,q] of [...'东南大学'].entries())StoneNames.letter(c,q,512+a*([.688,-.033,-1.736,-2.369][i]+.326)*1024/w,70,103,111,'#075da2');
   c.translate(512+a*(1.54+.326)*1024/w,69);
   for(const [r,col] of [[61,'#495631'],[57,'#d2c17e'],[53,'#405335'],[40,'#f5efe2']]){
    c.beginPath();c.arc(0,0,r,0,tau);c.fillStyle=col;c.fill()
   }
   c.fillStyle='#293e31';c.beginPath();c.moveTo(-32,-17);c.lineTo(32,-17);c.lineTo(0,33);c.fill();
   c.fillStyle='#f6e290';for(let i=-1;i<2;i++)c.fillRect(10*i-2,-9,4,16);
   c.restore();
   const x=-.326-w*.5*a,X=-.326+w*.5*a,z=1.21*a;
   const u=1-(a===1?137:276)/328,U=1-(a===1?1:140)/328;
   g.tri([x,1.376,z],[X,1.376,z],[X,1.376+h,z],white,[0,u,1,u,1,U]);
   g.tri([x,1.376,z],[X,1.376+h,z],[x,1.376+h,z],white,[0,u,1,U,0,U])
  }
  c.fillStyle='#f5db72';c.fillRect(0,279,267,49);c.fillStyle='#203443';
  c.textAlign='center';c.textBaseline='middle';c.font='bold 30px "Microsoft YaHei UI",sans-serif';
  c.fillText('苏源 · 橘园 · 苏源',134,304,248);
  const p=(z,y)=>[4.582,y,z];
  g.tri(p(.878,1.526),p(-.008,1.526),p(-.008,1.696),white,[0,0,.26,0,.26,.145]);
  g.tri(p(.878,1.526),p(-.008,1.696),p(.878,1.696),white,[0,0,.26,.145,0,.145]);
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(g.p,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(g.uv,2));geo.computeVertexNormals();
  return {geo,mat:new T.MeshLambertMaterial({map:texture(c),alphaTest:.4})}
 }
 function parked(o,count){
  const [x,z,dx,dz]=bay;
  const m=vehiclePose(new T.Object3D(),x,z,dx,dz,height(x,z)+.103);
  o.setMatrixAt(count,m)
 }
 return {model,panel,parked,bay}
})();
