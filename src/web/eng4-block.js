'use strict';
// Block E4. Mapped shell in its long south-facing axis. The 8 occupied
// storeys, pleated screens and gallery finish follow the AR43 project
// photographs. The level offsets, joins and walkable interiors are designed
// for the game. This is not a floor plan of the actual offices.
const E4Block=(()=>{
 const axis=.345,xc=-376.5,zc=-65.7,c=Math.cos(axis),sn=Math.sin(axis);
 const datum=.61,H=3.84,y=n=>datum+(n-4)*H,top=y(9),low=y(1);
 const shell=0xe8e6df,white=0xf1f0eb,gun=0x48525a,ink=0x40484c,shadow=0xa9a8a5,ocre=0xefbc32;
 const loc=(x,z)=>[(x-xc)*c+(z-zc)*sn,(z-zc)*c-(x-xc)*sn];
 function prepare(D){
  if(D.k!=='nus')return;
  const b=D.b.find(b=>b.id===139970613);
  if(!b)return;
  CDEArcade.grade(D,b);
  b.l=8;b.h=+top.toFixed(2);b.zh='工程四号楼 E4';b.n='Engineering 4 (E4)';
  b.s=4;b.sourceUrl='https://www.ar43.com/en/projects/faculty-of-engineering-e4-nus/';
  b.sourceLabel='立面参考 AR43，四层公共区据 NUS CDE 摄影，层高估算';
  b.method='Mapped footprint. The public terrace follows NUS CDE photographs of E4 level 4 and the finishes follow AR43. Level spacing, below-grade circulation, lifts and E4-07-06 are interpreted for play.';
  b.alias='E4 E40706 E4-07-06 Engineering 4 Engineering Block E4 工程学院 工程楼 7层 七楼 办公室';
 }
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x-xc)>113||Math.abs(z-zc)>89)return false;
  const [u,v]=loc(x,z);
  return CDEArcade.clear(u,v)||u>-39&&u<16&&v> -8&&v<48||u>-11&&u<33&&v> -35&&v<=-8||u>16&&u<83&&v> -13&&v<35
 }
 // A folded aluminium blade has a bright outer face and a perforated
 // return. Silhouette changes at each landing, with real sight lines
 // through to the railing. Dots are faded at sub-pixel size.
 function veil(s){
  const blades=new Batch(),returns=new Batch();
  // Three ribbons to a structural bay. Their narrow hems leave actual
  // gaps. The alternating rake and triangular ends follow AR43 / C9C4137.
  function row(f,x0,x1,z,lo,n,step=2.483){
   const N=Math.max(1,Math.round((x1-x0)/step)),pitch=(x1-x0)/N;
   const v=(x,y,d)=>f.v(x,lo+H*y,z+d);
   for(let k=0;k<N;k++){
    const x=x0+pitch*(k+.5),w=.241*pitch;
    const section=(j,y)=>{
     // Parallel long edges keep the screen folded, with the same
     // handedness on both levels. The oblique faces retreat in depth.
     const sign=j%2?1:-1,mid=x+sign*.199*pitch,depth=1.063-.086*sign;
     return [v(mid-w,y,depth+.292),v(mid+w,y,depth-.292)]
    };
    let tip=v(x+.709,-.018,.328),prev;
    const face=(a,b,h,col)=>{
     const [l,r]=a,[L,R]=b;
     blades.quad(l,r,R,L,col,1.284,h,f.i);
     // The folded edge is a short return, not a web to the balcony.
     const hem=p=>[p[0]+f.s*.103,p[1],p[2]-f.c*.103];
     returns.quad(l,L,hem(L),hem(l),0x71797f,h,.103,f.i);
     returns.quad(R,r,hem(r),hem(R),0x858c90,h,.103,f.i)
    };
    for(let j=0;j<n;j++){
     const a=section(j,j+.259),b=section(j,j+.866);
     if(j===0)blades.tri(tip,a[1],a[0],0xc2c6c8,[1.1,0,1.28,1.41,0,1.41],f.i);
     else face(prev,a,H*.393,j%2?0xd4d4d0:0xc3c8c6);
     face(a,b,H*.607,j%2?0xe2e1dc:0xdededd);
     prev=b;
     // Bracket fixed to the slab edge, with a short vertical carrier.
     const u=x+(j%2?1:-1)*.199*pitch;
     f.box(u,lo+j*H+.044,z+.336,.078,.093,.817,gun);
     f.box(u,lo+(j+.167)*H,z+.723,.069,H*.37,.092,0x737e83)
    }
    tip=v(x-.521,n+.133,1.477);
    blades.tri(prev[0],prev[1],tip,0xd1d3d2,[0,0,1.28,0,.12,1.47],f.i);
    f.box(x,lo+n*H-.165,z+.428,.078,.086,.966,gun)
   }
  }
  function finish(){
   const mat=new T.MeshStandardMaterial({color:0xffffff,side:T.DoubleSide,vertexColors:true,roughness:.406,metalness:.443,envMapIntensity:.32});
   mat.customProgramCacheKey=()=> 'engineering-perf-4';
   mat.onBeforeCompile=g=>{
    g.vertexShader='varying vec2 foldUV;\n'+g.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfoldUV=uv;');
    g.fragmentShader='varying vec2 foldUV;\n'+g.fragmentShader.replace('#include <color_fragment>',String.raw`
     #include <color_fragment>
     vec2 pitchUV=foldUV*48.;
     float aa=max(fwidth(pitchUV.x),fwidth(pitchUV.y));
     float small=1.-smoothstep(.16,.792,aa);
     float dist=length(fract(pitchUV)-.5);
     float disk=1.-smoothstep(.155,.226+min(aa,.81)*.38,dist);
     float hole=mix(.244,disk,small);
     float edgeDist=min(foldUV.x,abs(1.284-foldUV.x));
     hole*=smoothstep(.008,.038,edgeDist+min(.08,aa*.01));
     if(hole>.76)discard;
     float rim=1.-smoothstep(.001,.012+min(.073,aa*.012),edgeDist);
     float seam=1.-smoothstep(.0003,.006+aa*.008,abs(foldUV.y));
     diffuseColor.rgb*=1.-hole*.652-.207*seam-.185*rim;
    `)
   };
   const o=blades.build(mat,true,true);o.name='E4 · bent aluminium';
   const m=mat.clone();m.onBeforeCompile=mat.onBeforeCompile;m.customProgramCacheKey=mat.customProgramCacheKey;
   const r=returns.build(m,true,false);r.name='E4 · folded return'
  }
  return {row,finish}
 }
 function screenSide(f,veil,w,z,h=top,levels=5,panels=true){
  const start=h-H*levels;
  const rear=z-1.08;
  for(let j=0;j<=levels;j++){
   const lo=start+j*H;
   f.box(0,lo-.15,rear,w+.12,.32,2.27,shell);
   if(j>=2&&j<levels){
    f.box(0,lo+.51,z-.18,w,.946,.13,0x596469);
    f.box(0,lo+1.055,z-.155,w,.085,.106,0xb7c0bf)
   }
  }
  if(panels)veil.row(f,-w*.5,w*.5,z,start+2*H,levels-2)
 }
 function main(s){
  EngineSection.establish(s);
  const half=34.3,core=3.9,edge=18.68;
  const veilMesh=veil(s);
  const front=setAxis(s,core,0),rear=setAxis(s,core,0,PI);
  const trim=0x929a9d;
  // Solid laboratory wings are omitted where the stair, elevator and
  // furnished room occupy space. Nothing is laid across their openings.
  for(let [l,r] of [[-30.4,.072],[7.248,38.2]])s.block((l+r)/2,1.2,r-l,7.08,low,8*H,8,0xc0c8cf,0xbfc1bc,2);
  s.block(3.66,1.2,7.176,7.08,low,H*6,6,0xc0c8cf,0xbfc1bc,2);
  s.block(3.66,1.2,7.176,7.08,y(8),H,1,0xc0c8cf,0xbfc1bc,2);
  s.block(core,3,half*2,11.15,low-1.821,1.821,0,shadow,shadow);
  s.block(-27.06,9.055,6.68,8.63,low,H*8,8,shell,0xb9bdbd,2);
  s.block(-16.14,8.271,1.93,7.12,low,H*8,0,shell,0xb9bdbd);
  // At level 4 the three glazed E-Cubes occupy the whole depth of
  // three structural bays. Leave the seventh floor office intact.
  for(let [a,b] of [[low,y(4)-.446],[y(5)-.26,top]]){
   s.block(-4.388,8.274,8.676,7.11,a,b-a,Math.round((b-a)/H),0xbbcbd0,shadow,2);
   s.block(22.7,9.049,31.01,8.618,a,b-a,Math.round((b-a)/H),0xc0c9cc,shadow,2)
  }
  s.block(26.988,9.049,22.421,8.618,y(4)-.204,H,1,0xc0c9cc,shadow,2);
  for(let [a,b] of [[low,y(4)-.446],[y(5)-.26,y(7)-.26],[y(8),top]])s.block(3.567,9.049,7.252,8.618,a,b-a,Math.round((b-a)/H),0xb9c0c0,0xbcbdbb,2);
  // Window reveal facing the pocket garden at the back of the office.
  // Extend the air well through the north wall with glazed scenery.
  for(let j=0;j<9;j++){
   const level=y(j+1);
   s.box(core,level-.156,edge-.129,half*2,.281,.524,j===0?shadow:shell);
   s.box(core,level-.153,15.915,half*2,.277,5.51,j===0?shadow:0xd8d8d2);
   for(const [a,b] of [[-30.4,-23.66],[-17.14,-14.58],[-9.42,38.19]])
    s.box((a+b)/2,level-.189,11.99,b-a,.26,2.83,j===4?ocre:0xd3d5d3);
   if(j===8)continue;
   if(j===3||j===4)for(let i of [0,4,6,8]){
    const X=-30.05+i*7.543;
    s.box(X,level+H*.5,18.075,.76,H,.815,shell)
   }
  }
  // Local support to the sloping approach; open colonnade to the south.
  s.block(core,13.895,half*2,9.52,low-1.481,1.481,0,0xb2afa6,0xcbc8c1);
  // Carry the ledger at both sides of the open lift lobby, behind
  // the stair returns. Keep clear of the two ground-level thresholds.
  for(let x of [-20.633,-3.742,22.852]){
   s.box(x,datum+H,17.824,.884,H*2,.848,0xd8d8d1);
   s.box(x,datum+.149,17.824,.964,.298,.896,0xadaea7)
  }

  // Recessed, glazed first gallery over the open pilotis. Solid sill,
  // amber beam and the name all belong to the same recessed plane.
  for(const [a,b] of [[-24.6,22.65],[23.07,37.85]]){
   const x=(a+b)*.5,w=b-a,lo=y(5);
   s.box(x,lo-.394,17.214,w,.574,.721,0xe9b221);
   s.box(x,lo+.514,17.163,w,1.139,.473,white);
   s.box(x,lo+2.973,17.163,w,1.167,.473,shell);
   s.box(x,lo+1.73,17.163,w,1.328,.123,0x354e55);
   for(let side of [-1,1])s.box(x,lo+1.739+side*.675,17.29,w,.074,.364,gun);
   const bays=Math.round(w/1.735);
   for(let k=0;k<bays;k++){
    const u=a+w*k/bays;
    s.box(u,lo+1.73,17.169,.059,1.371,.271,0x283b43);
    s.box(u+w/(2*bays),lo+2.134,17.235,w/bays-.075,.443,.021,k%4===0?0x527076:0x46656e)
   }
  }
  // Keep the exposed west stair landing and the link at the east end open.


  for(let j=5;j<=8;j++){
   const h=y(j+1);
   s.box(core,h-.178,18.881,68.571,.436,.116,0x848888);
   s.box(core,h-.386,18.825,68.554,.041,.196,0x454f52)
  }
  // A clear two-flight staircase is visible through the lower colonnade.
  // Side wings and junction to the West. Local axes match the angle in plan.
  // The light screen turns the corner continuously over the stair.
  // The west wing is rotated by 45 degrees, leaving a triangular slab
  // at this joint which is visible from both the court and the rear.
  veilMesh.row(front,-half-7.114,half,edge,y(6),3);
  screenSide(rear,veilMesh,68.6,3.96,top,6);
  const E=setAxis(s,63.03,10.45);
  E.block(0,0,49.681,15.38,-5.5,top+5.5,6,0xc0c8cb,0xb4b7b0,2);
  screenSide(E,veilMesh,49.7,9.94);
  screenSide(setAxis(E,0,0,PI),veilMesh,49.7,9.97);
  screenSide(setAxis(E,0,0,-PI*.5),veilMesh,19.847,25.23);
  const W=setAxis(s,-50.68,-10.153,PI*.25);
  CDEArcade.shell(s,W);
  screenSide(W,veilMesh,58.52,10.477);
  screenSide(setAxis(W,0,0,PI),veilMesh,56.73,10.516);
  const joint=[[-38.258,16.619],[-34.871,8.511],[-30.602,6.381],[-29.549,7.044],[-29.552,18.571],[-37.221,18.571]];
  for(let j=0;j<=8;j++){
   const z=y(j+1);
   s.mass(joint,z-.318,.308,0,j>4?0x889091:0xdad8ce,0x9f9686);
   if(j>4&&j<8){
    s.box(-33.716,z+.587,18.342,7.178,1.132,.105,0x53595a);
    s.box(-33.716,z+1.152,18.347,7.2,.044,.102,0xb5bdbe);
    for(let k=0;k<9;k++)s.box(-37.204+.85*k,z+.586,18.436,.047,1.145,.063,0x777d7b)
   }
  }
  s.box(-36.924,top/2,17.224,.91,top,.928,0xebece5);
  s.box(-36.949,y(6)-.192,17.379,1.06,.336,1.059,0xf5f5ee);
  // Steel joint and a thin roof fascia along the two roof decks.
  for(let i=0;i<=8;i++){
   const h=y(i+1);
   if(i<8){
    s.box(38.363,h+H/2,18.879,1.13,H,.88,shell);
    if(i>=2)s.box(-30.023,h+H/2,18.116,.56,H,.655,shell)
   }
  }
  s.block(3.9,8.185,68.65,21.29,top-.29,.3,0,trim,0xb2b2ae);
  for(let x of [-20.31,-4.1,12.1,28.32,46.22,62.48])roofUnit(s,x,6.33,top+.03);
  s.block(-12.051,8.02,5.85,6.1,top+.01,2.4,0,0xbfc5c2,0xd7d7d3);
  veilMesh.finish();
  approach(s);deepCourt(s);
  new EngineeringHouse(s);
  CampusCubes.add(s);EngineeringLawn.sign(s);CourtVerge.work(s)
 }

 function deepCourt(s){
  // Recessed transoms, frames and glazed highlights in the long band
  // above the yellow beam. These do not close the approach to the lift.
  const bar=(x,y,z,w,h,d,t)=>s.f.box(...s.v(x,y,z),w,h,d,t,-s.angle);
  const shade=new Batch(),base=y(5)+1.127;
  for(let [l,r] of [[-24.54,-.731],[.556,14.836],[15.884,22.604],[23.219,29.877],[30.782,37.899]]){
   let n=Math.round((r-l)/1.557),width=(r-l)/n;
   for(let i=0;i<n;i++){
    const a=l+i*width,b=a+width,Y=base+1.218;
    const t=[0x385956,0x2f5653,0x366764,0x244644,0x28524d][Math.abs(Math.floor(a*17.717)%5)];
    bar((a+b)*.5,base+.61,17.268,b-a-.038,1.261,.053,t);
    bar(a,base+.593,17.384,.048,1.373,.137,0x2d3c42);
    const A=a+.026,B=b-.025;
    shade.quad(s.v(A,base,17.34),s.v(B,base,17.34),s.v(B,Y,17.34),s.v(A,Y,17.34),0x6595a2)
   }
   bar((l+r)*.5,base-.023,17.44,r-l,.062,.393,0x94a09b);
   bar((l+r)*.5,base+1.212,17.41,r-l,.064,.449,0x354242)
  }
  glassPanelMesh(shade,'Engineering 4 · 深窗带',.235);
  const txt=canvas(1536,160);
  txt.textBaseline='middle';txt.textAlign='center';
  txt.font='bold 125px "Times New Roman",serif';
  for(let [j,ch] of Array.from('ENGINEERING 4').entries()){
   const x=768+(j-6)*112;
   txt.fillStyle='#634b395e';txt.fillText(ch,x+3,86,112);
   txt.fillStyle='#202523';txt.fillText(ch,x,81,112)
  }
  const sign=mesh(new T.PlaneGeometry(6.6,.68),new T.MeshBasicMaterial({map:texture(txt),transparent:true,depthWrite:false}),false,false);
  sign.name='Engineering 4';sign.position.set(...s.v(-12,y(5)+.697,17.48));sign.rotation.y=-s.angle;
  for(let u of [-30.029,-.044,15.191,30.278]){
   bar(u,4.042,18.134,1.078,8.14,1.148,0xdedfd8);
   bar(u,.799,18.143,1.126,.355,1.176,0xb6bab6);
   bar(u,7.709,18.132,1.147,.483,1.221,0xeceae5)
  }
  for(let k=0;k<9;k++){
   const x=-30.04+(k+.5)*7.543;
   bar(x,7.675,18.583,7.576,.431,1.493,0xe0dfd7);
   bar(x,7.478,19.338,7.566,.071,.142,0xc3c7c5);
   bar(x,7.578,18.124,7.591,.106,.08,0xa4543c);
   bar(x-3.751,7.703,17.855,.342,.464,3.08,0xe3e4df);
   bar(x,3.714,17.493,7.533,.573,.379,0xf3b729);
   bar(x,3.411,17.485,7.499,.071,.328,0x956927)
  }
  // The forward roof edge is in shade. Two horizontal seams separate
  // the fascia from the lower datum of the first line of screens.
  for(let i=5;i<8;i++){
   let C=y(i+1);
   bar(3.866,C-.123,18.996,68.721,.541,.139,0x737d7b);
   bar(3.866,C-.374,19.059,68.679,.058,.111,0x4f5b5a);
   for(let x=-29.19;x<38.1;x+=2.521)bar(x,C+.666,18.719,.093,1.323,.433,0x5e6668)
  }
  // Tree crown at the grass verge of the court, kept out of the free
  // space beside the stairs and cropped by the top of the courtyard view.
  for(const [x,z,h] of [[-2.782,52.019,131],[-14.37,58.623,115]]){
   const [a,b]=s.pt(x,z);
   planted.push([a,b,h,1,height(a,b)+.034])
  }
 }
 function approach(s){
  const z=18.617,x=-12;
  const y0=s.stairs(x,z+.114,9.11,datum,6,.417,.16);
  for(let i of [-1,1]){
   const v=x+4.34*i;
   brace(s,[v,datum+.85,z-.023],[v,y0+.95,z+2.786],.042,gun,9);
   for(let j=0;j<=4;j++)s.post(v,lerp(datum,y0,j/4)+.404,z+j*.687,.039,1.06,gun)
  }
  // One thin lip and recessed drip course, leaving the lobby legible.
  s.box(3.89,y(6)-.353,19.156,68.61,.136,.636,white);
  s.box(3.89,y(6)-.431,19.392,68.61,.048,.051,gun);
  // Landscape follows the current local heightfield. The approach meets
  // the Engineering Drive 4 grove, with alternate exits at both sides.
  function point(a,b,h=.046){return s.v(a,height(...s.pt(a,b))-s.base+h,b)}
  const quad=(a,b,c,d,col)=>s.tops.quad(a,b,c,d,col,1,1,s.i);
  const leafGreen=0x84956f;
  for(let j=0;j<55;j++){
   const v=20.94+j*.589,w=lerp(4.569,2.469,clamp((j-8)/17,0,1));
   for(let k=-6;k<6;k++){
    const a=x+k*w/6,b=x+(k+1)*w/6;
    quad(point(a,v),point(b,v),point(b,v+.589),point(a,v+.589),(j+37*k)%7===0?0xaea89e:(k+j)%3?0xc6beb4:0xbcb6ac)
   }
   for(let d of [-1,1]){
    let px=x+w*d;
    quad(point(px,v),point(px+d*.22,v),point(px+d*.22,v+.589),point(px,v+.589),0x777570)
   }
  }
  for(let j=0;j<5;j++){
   const v=21.2+j*.727;
   for(let k=-19;k<=26;k++){
    const u=x+k*.91;
    if(k>=-5&&k<=4||k>=25)continue;
    quad(point(u,v),point(u+.895,v),point(u+.895,v+.708),point(u,v+.708),j===3&&k%2===0?leafGreen:0xb8b1a6)
   }
  }
  // Brick grids continue between the grass and the sheltered apron.
  for(const [l,r] of [[-6.418,10.535]]){
   for(let j=0;j<8;j++){
    let z=26.32+.36*j;
    for(let u=l+(j%2)*.288;u<r-.48;u+=.618){
     quad(point(u,z,.073),point(u+.542,z,.073),point(u+.542,z+.278,.073),point(u,z+.278,.073),(u+7*j)%3>1.4?0xc2bdad:0xbbbaab)
    }
   }
  }
  // Palm clumps flank the rectangular entry lawn. Each crown has
  // separate arched fronds and alternating leaflets, no image billboards.
  for(let [a,b,size] of [[-38.934,27.43,.943],[-4.313,23.741,1.219],[3.772,24.359,.932],[20.306,26.131,1.08]]){
   palm(s,a,b,size);
   SlopeGarden.bed(s,a-1.64,b+1,a+1.64,b+1,1.35,1.01,0)
  }
  SlopeGarden.bed(s,-7.935,30.61,-7.23,32.6,1.51,.84,1);
  SlopeGarden.bed(s,-5.14,20.43,8.95,20.43,1.37,1.11,0);
  const g=setAxis(s,-18.67,24.796,.075),h=height(g.x,g.z)-s.base;
  for(let i of [-1,1])g.post(i*.644,h+1.24,0,.052,2.57,0x374f66);
  g.box(0,h+1.59,0,1.321,2.143,.193,0x214161);
  g.box(0,h+2.648,.101,1.322,.091,.028,0xe98a38);
  g.sign('E4',0,h+2.253,.119,.739,.66,'#fffdf5');
  for(let [j,label] of ['ENGINEERING','4 ENGINEERING DR 3','↑  LIFTS   /   L7','←  STAIRS','E4-07-06'].entries())g.sign(label,0,h+1.74-.213*j,.117,1.162,.178,'#f5faf9');
  // White glass globes set into a low metal socket on the lawn.
  for(let [a,v] of [[-33.663,53.616],[7.42,31.6],[19.113,30.15]]){
   const ground=height(...s.pt(a,v))-s.base;
   s.post(a,ground+1.843,v,.062,3.776,0x50544c);
   s.post(a,ground+.271,v,.128,.603,0x586057);
   s.post(a,ground+3.669,v,.204,.112,0x515354);
   for(let i=0;i<8;i++){
    const A=lerp(-1.162,1.56,i/8),B=lerp(-1.162,1.56,(i+1)/8);
    s.band(a,v,.31*Math.cos(A),.31*Math.cos(B),ground+3.986+.31*Math.sin(A),ground+3.986+.31*Math.sin(B),0xfffce7,12)
   }
  }
 }
 function palm(s,x,z,m){
  const v=height(...s.pt(x,z))-s.base;
  for(let k=0;k<3;k++){
   let a=k*2.362+x,y=v+(7.019-.918*k)*m,dx=Math.sin(a),dz=Math.cos(a);
   const cx=x+dx*.94,cz=z+dz*.94;
   const lo=[x+.253*dx,v-.1,z+.253*dz],mi=[x+.729*dx,lerp(v,y,.62),z+.729*dz];
   brace(s,lo,mi,.133,0x897b68,9);brace(s,mi,[cx,y,cz],.122,0x938772,9);
   for(let i=0;i<15;i++){
    let b=i*2.395+a,c=Math.cos(b),d=Math.sin(b),e=i/14;
    const pt=(t,r=0,f=0)=>{
     const l=m*t*(2.67-e*.83),rise=m*((1.93+1.71*e)*t-(3.069-1.039*e)*t*t);
     return s.v(cx+c*l-r*d,y+rise-f,cz+d*l+r*c)
    };
    for(let j=0;j<11;j++){
     const f=j/11,t=f+1/11,w=(.107+.42*Math.sin(PI*t))*m;
     for(let d of [-1,1]){
      const col=[0x32643c,0x507938,0x638644,0x67933e,0x40733b][(k*7+2*i+(j&1))%5];
      s.tops.tri(pt(f),pt(t),pt(t+.146,d*w,.193+f*.414),col,undefined,s.i);
      s.tops.tri(pt(f+.021),pt(t+.045),pt(t+.153,d*w*.796,.151+f*.311),col,undefined,s.i)
     }
    }
   }
  }
 }
 function neighbour(s,id){
  // Satellite footprints have several roofed links encoded as solid
  // buildings. Replace them with open, supporting piers and sunshades.
  function anchor(){
   const f=new Site(s.b,s.i,s.walls,s.tops,s.f,axis);
   f.x=xc;f.z=zc;f.base=D.b.find(b=>b.id===139970613)?.y-top;
   if(!isFinite(f.base))f.base=30.35;return f
  }
  const t=anchor();
  if(CDEArcade.neighbour(t,id))return true;
  if(id===139974638||id===139974766||id===140074798){
   const rear=id===139974638,link=id===139974766;
   const x=rear?12.763:link?74.364:13.074,z=rear?-7.423:link?30.793:28.488,w=rear?8.64:link?5.192:4.033,d=rear?9.51:link?20.731:19.39;
   const h=rear?3.459:link?4.051:3.533;
   // Assign the roof to its own mapped way for picking and GLB editors.
   // Under the canopy the open sides and actual post spacing stay clear.
   const b=s.b,roof=t.base+h+.1515,grade=b.y-b.h;
   b.l=1;b.y=roof;b.h=+(roof-grade).toFixed(3);
   b.zh=rear?'E4 北侧雨棚':link?'E4A 连廊':'E4 庭院连廊';
   b.sourceLabel='按地图轮廓和场景坡度估算的开放式连廊';
   b.method='Covered walkway, roof height adapted to the in-game ground and adjoining blocks.';
   t.block(x,z,w,d,h-.1515,.303,0,0xe9e4db,0xe9e4db);
   const under=(dx,dz)=>t.v(x+dx*w*.5,h-.1515,z+dz*d*.5);
   t.tops.quad(under(-1,-1),under(1,-1),under(1,1),under(-1,1),0xd9d4cb,1,1,t.i);
   for(let i of [-1,1]){
    t.box(x+i*w*.5,h+.071,z,.095,.431,d,gun);
    for(let j=-1;j<=1;j++){
     let a=x+i*(w*.5-.38),b=z+j*(d*.5-.54),v=height(...t.pt(a,b))-t.base;
     t.box(a,(v+h)/2,b,.27,h-v,.27,shell)
    }
   }
   // Cast channels and a slim rounded cap on the existing mapped canopy.
   for(const side of [-1,1]){
    brace(t,[x+side*(w*.5-.24),h+.25,z-d*.5],[x+side*(w*.5-.24),h+.25,z+d*.5],.081,0xc7ccca,8);
    for(let i=-1;i<=1;i++){
     const v=z+i*(d*.5-.54);
     t.box(x+side*(w*.5-.38),h-.312,v,.301,.329,1.63,0xb4b8b6)
    }
   }
   if(!rear&&!link)EngineeringWay.ramp(t,x);
   if(rear)t.box(16.331,3.507,-14.56,5.97,.284,9.27,white,.79);
   return true
  }
  if(id===139960333){
   const mass=[[23.29,-35.48],[10.87,-25.249],[24.25,-11.174],[79.437,-11.174],[79.207,-28.35],[31.74,-28.51]];
   const h=-4.187;
   t.mass(mass,-9.695,h+9.695,0,0xabaeac,shadow);
   t.mass(mass,h,28.7,7,0xb0b9b9,0xb5b8b6,2);
   for(let j=0;j<mass.length;j++){
    const [x,z]=mass[j],[u,v]=mass[(j+1)%mass.length],L=Math.hypot(u-x,v-z),A=Math.atan2(v-z,u-x);
    const n=Math.ceil(L/4);
    for(let k=0;k<n;k++){
     const p=k/n;
     t.box(lerp(x,u,p),h+14.27,lerp(z,v,p),.438,28.913,1.615,0x626e71,A)
    }
    for(let k=0;k<=7;k++)t.box((x+u)*.5,h+4.1*k,(z+v)*.5,L,.517,.693,0x929994,A)
   }
   
   t.box(31.72,h+19.72,-29.06,6.13,5.36,.95,0x304551);
   t.sign('E4A',31.72,h+19.7,-29.58,5.05,2.69,'#f4fbfc',PI);
   for(let k=0;k<4;k++)roofUnit(t,36.13+k*9.427,-22.1,h+28.772);
   for(let i of [0,1]){
    const z=-5.59,h=i?19.33:3.74;
    t.box(74.48,h,z,6.27,.45,12.84,shell);
    for(let x of [71.518,77.52]){
     t.box(x,h+1.55,z,.124,3.08,12.34,0x485960);
     for(let k=0;k<9;k++)t.box(x+(x<74?-.092:.092),h+1.55,z-6.067+1.506*k,.124,3.13,.13,0xcac6c0);
     t.box(x,h+.95,z,.18,.119,12.66,0xb7c1bb)
    }
    t.box(74.48,h+3.21,z,6.391,.332,12.78,white)
   }
   return true
  }
  if(id===54583929){EngineeringWay.hall(t);return true}
  return false
 }
 return {axis,top,datum,H,y,loc,main,clear,prepare,neighbour}
})();
