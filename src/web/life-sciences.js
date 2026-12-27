'use strict';
// At Nanyang Drive: the College of Science forecourt and the two long wings
// of SBS. Map edges establish the rotations. The forecourt and bridge bays
// follow NTU's exterior photographs. No floor plan is needed at runtime.
const LifeSciences=(()=>{
 const grey=0xb5b6b2,ivory=0xf4f4ef,white=0xf8f7f1,frame=0x445358,sky=0x669bb4,
   deep=0x193a56,blue=0x24669b,sand=0xccbfaa,steel=0x8f9c9c,black=0x26343a;
 function clear(x,z){
  if(D.k!=='ntu'||x> -294||x< -557||z<342||z>554)return false;
  const a=x+403.9,b=z-416.7,dx=x+499.6,dz=z-453.4,P=.934123*dx-.356949*dz,Q=.356949*dx+.934123*dz;
  return a>=-52&&a<86&&b> -16&&b<21||P>10.8&&P<38.1&&Q> -59.2&&Q<81||Q>52&&Q<72&&P> -15&&P<11
 }
 function site(s,x,z,a=0){
  const t=setAxis(s,x,z,a);t.base=s.base;return t
 }
 function bar(s,x,y,z,w,h,d,c,a=0){s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle-a)}
 function run(s,x,z,u,v,y,h,d,c){
  bar(s,(x+u)/2,y,(z+v)/2,Math.hypot(x-u,z-v)+.012,h,d,c,Math.atan2(v-z,u-x))
 }
 function panel(s,x,y,z,l,b,top,w=1,n=1,c=sky){
  s.walls[2].quad(s.v(x,y,z),s.v(l,y,b),s.v(l,top,b),s.v(x,top,z),c,w*.25,n*.25,s.i)
 }
 function edges(p,f){for(let i=0;i<p.length;i++)f(...p[i],...p[(i+1)%p.length],i)}
 function spandrels(s,p,y,h,n,pitch=1.716,c=ivory){
  // Recessed horizontal panes between the white ceramic spandrels.
  const o=edgeOffset(p,.101),d=edgeOffset(p,.035);
  const rise=h/n;
  recordPrism(s,p,y,y+h);
  s.cap(o,y,0xc9c9c3);s.cap(o,y+h,0xb5b5ae);
  for(let j=0;j<n;j++){
   let b=y+j*rise,lo=b+.296*rise,hi=b+.802*rise;
   s.belt(o,o,b,lo,c);s.belt(o,d,lo,lo+.054,grey);s.belt(d,o,hi,hi+.05,frame);
   s.belt(o,o,hi+.05,b+rise,c);
   edges(p,(x,z,u,v)=>{
    let count=Math.max(1,Math.round(Math.hypot(u-x,v-z)/pitch));
    panel(s,x,lo-.011,z,u,v,hi+.05,count,1,0x90bed1);
    run(s,x,z,u,v,lo,.086,.296,0x898b84);
    for(let i=0;i<count;i++){
     let along=i/count,width=i%4===0?.668:.072;
     bar(s,lerp(x,u,along),.5*(lo+hi),lerp(z,v,along),width,hi-lo+.096,.191,width>.1?c:frame,Math.atan2(v-z,u-x))
    }
   })
  }
 }
 function louvre(s,p,lo,hi){
  s.mass(p,lo,hi-lo,0,0xb8b5ae,0xaba9a4);
  edges(p,(x,z,u,v)=>{
   const count=Math.max(1,Math.round(Math.hypot(x-u,z-v)/4.873));
   for(let i=0;i<=count;i++)bar(s,lerp(x,u,i/count),(lo+hi)*.5,lerp(z,v,i/count),.532,hi-lo,.477,white);
   for(let k=0;k<=18;k++){
    let strong=k%9===0;
    run(s,x,z,u,v,lerp(lo,hi,k/18),strong?.546:.097,strong?.469:.259,strong?white:0x828581)
   }
  })
 }
 function scienceCourt(s){
  const t=site(s,8.817,2.457,-PI/2);
  const apron=[[-16.593,-.14],[15.182,-.14],[15.181,46.369],[-10.773,46.369],[-14.315,38.051]];
  const west=[[-48.957,-13.531],[9.055,-13.482],[11.517,17.688],[-25.683,25.486],[-46.587,24.107],[-48.747,5.263]];
  // The doors fold into the portico on either side of an open passage.
  walkPlate(s,west,-6.527,0,grey,0xd4c9b5,grey);
  walkPlate(t,apron,-6.312,.012,0xb6aea0,0xb8aa8d,grey);
  const terrace=site(t,1.487,46.582);
  const low=terrace.stairs(0,0,18.946,.012,23,.411,.454);
  for(let d of [-1,1]){
   let x=d*9.246;
   for(let j=0;j<9;j++)terrace.post(x,lerp(.477,low+.498,j/8),j*1.146,.04,1.089,frame);
   brace(terrace,[x,1.023,-.165],[x,low+1.063,9.329],.06,steel)
  }
  // The brass and stone compass in the paving is visible in the
  // College of Science's court photographs.
  for(let [r,c]of [[10.327,0xebdfcc],[10.148,0x5b544b],[9.624,0xcdb99e],[9.287,0x887361],[6.392,0xb9a387],[6.261,0x755d44],[1.708,0x504943],[1.511,0xdeba86]]){
   t.cap(t.ring(.318,20.833,r,76),.03+(.004*(11-r)),c)
  }
  let rose=(a,r,h=.086)=>t.v(.318+r*Math.sin(a),h,20.833+r*Math.cos(a));
  for(let i=0;i<16;i++){
   const a=i*tau/16,d=i%2?6.067:9.176;
   t.tops.tri(rose(a-.191,1.583),rose(a,1.583),rose(a,d),0x5e5146,undefined,s.i);
   t.tops.tri(rose(a+.191,1.583),rose(a,1.583),rose(a,d),0xcbbb99,undefined,s.i)
  }
  for(let i=0;i<16;i++){
   const z=1.453+i*2.868,ext=Math.abs(z-20.833);
   if(ext>10.36)bar(t,1.183,.026,z,27.432,.022,.137,0xe4d6ba);
   else for(let d of [-1,1]){
    let e=Math.sqrt(107.3-ext*ext),l=12.756-e;
    if(l>.08)bar(t,.318+d*(e+.5*l),.028,z,l,.026,.086,0xe4d6ba)
   }
  }
  // Curved ends of the stair/planting strip abutting the lower footpath.
  const back=site(s,-48.604,3.839,PI/2);
  back.stairs(0,.303,8.238,0,6,.449,.582);
  for(let d of [-1,1])for(let z of [-43.467,-31.82,-19.713,-8.519]){
   t.box(13.486*d,3.981,z,.529,8.173,.553,ivory);
   bar(t,12.133*d,.006,z,1.917,.043,9.1,0xbeb4a2)
  }
  // Lower glass lobby front. A clear opening leads into the public court.
  for(let d of [-1,1]){
   let a=1.997*d,b=14.725*d;
   panel(t,a,.04,.196,b,.196,3.461,7,1,0x73aab2);
   t.box((a+b)*.5,1.762,.123,Math.abs(b-a),3.459,.109,0x6b8583);
   panel(t,b,.04,.052,a,.052,3.461,7,1,0x69b4bf);
   for(let i=0;i<=6;i++)bar(t,lerp(a,b,i/6),1.776,.013,.062,3.536,.046,steel);
   for(let y of [.497,1.817,3.252])bar(t,(a+b)*.5,y,.021,Math.abs(b-a),.066,.061,grey);
   for(let i=0;i<=7;i++)bar(t,lerp(a,b,i/7),1.798,.271,.082,3.548,.097,grey);
   for(let y of [.366,1.289,2.636,3.359])bar(t,.5*(a+b),y,.271,Math.abs(b-a),.082,.094,0xb4c4b9);
   bar(t,d*2.063,1.429,.396,.144,2.858,.142,ivory)
  }
  t.box(0,4.328,.025,29.728,1.852,.81,white);
  bar(t,0,3.681,1.994,19.387,.275,3.675,steel);
  bar(t,0,3.511,3.817,19.534,.152,.13,ivory);
  for(let i=-7;i<=7;i++)bar(t,i*1.351,3.556,2,.058,.156,3.617,frame);
  for(let z of [7.91,16.33,28.66,38.52]){
   let x=-10.064-(z-7.91)*.033;
   t.post(x,2.216,z,.066,4.453,0xb6b2a7);
   t.post(x,.289,z,.126,.568,frame);
   for(let d of [-1,1]){
    brace(t,[x,3.886,z],[x+d*.59,4.279,z],.044,ivory,6);
    bar(t,x+d*.614,4.285,z,.653,.121,.278,0x9d9d91);
    bar(t,x+d*.693,4.217,z,.423,.037,.21,0xf8f3db)
   }
  }
  // A two-storey through truss in blue glass above the landscaped void.
  const ps=rectangle(0,-3.763,30.686,9.167);
  t.mass(ps,8.533,9.571,0,0x376589,slate);
  for(let d of [-1,1]){
   const z=-3.763+d*4.736;
   for(let k=0;k<2;k++){
    let y=8.477+4.774*k;
    panel(t,-15.417,y+.084,z,15.417,z,y+4.715,19,1,0x4997bc);
    for(let i=-9;i<=9;i++){
     bar(t,i*1.642,y+2.431,z+.023*d,.043,4.865,.081,0x183547)
    }
    for(let i=0;i<6;i++){
     const x=-14.736+i*4.912;
     brace(t,[x,y+(i%2?.713:4.14),z+.056*d],[x+4.905,y+(i%2?4.14:.713),z+.056*d],.081,0x22455f,4)
    }
    for(let i=0;i<4;i++)bar(t,0,y+.292+i*1.206,z+.058*d,30.166,.084,.098,i%3?0x436a83:0xa8b9bb);
    bar(t,0,y+4.186,z+.079*d,30.087,1.296,.139,iBlue);
    bar(t,0,y+.427,z+.101*d,30.2,.687,.164,0x1e7097)
   }
  }
  t.sign('School of Biological Sciences',0,17.421,1.185,13.011,1.064,'#f0f6ed');
  for(let x of [-11.674,10.313])for(let z of [18.536,31.823,41.277]){
   const [a,b]=t.pt(x,z);planted.push([a,b,((x<0?108:57)+.334*z),x<0?2:1,s.base+.027])
  }
  for(let z of [10.664,21.278,34.107]){
   const x=11.926;
   t.box(x,.255,z,2.843,.49,8.736,ivory);
   SlopeGarden.bed(t,x,z-4.275,x,z+4.362,2.529,1.024,z===21.278?2:1,.463)
  }
 }
 const iBlue=0x0e598c,slate=0x61717b;
 function college(s){
  const right=[[-47.774,-44.795],[28.669,-44.68],[28.669,-12.431],[-48.883,-13.518]];
  // High laboratory wing and its two-storey perforated plant-room screen.
  spandrels(s,right,9.947,13.791,6,1.459);
  louvre(s,right,23.755,6.32+23.761);
  s.block(-15.473,-32.641,62.043,23.778,-8.533,18.474,3,0xc2cccd,0xaeaea2,2);
  s.block(-51.775,-28.919,8.644,13.248,-5.754,23.041,0,ivory,grey);
  for(let x of [-42.867,-30.613,-18.317,-6.411,5.48,16.836,27.72]){
   const y=height(...s.pt(x,-13.444))-s.base-1.165;
   s.box(x,.5*(10.177+y),-13.572,1.302,10.177-y,1.128,ivory);
   bar(s,x,9.561,-16.993,1.082,.875,7.873,white)
  }
  for(let z of [-42.379,-37.52,-31.077,-25.437])s.box(27.477,1.274,z,1.253,17.119,1.428,white);
  const tail=[[28.67,-44.633],[89.331,-44.491],[89.305,-24.46],[72.28,-24.117],[72.19,-15.621],[39.469,-15.061],[39.469,-23.863],[28.698,-23.852]];
  spandrels(s,tail,-3.1,13.211,3,1.936);
  louvre(s,tail,10.129,15.17);
  s.mass(tail,-9.723,6.613,0,0xa1a19b,0x9da19e);
  // Sheltered south classroom wing. A sloping masonry return opens to
  // the ground-floor exhibition entrance in the connecting corridor.
  const t=site(s,0,0,-.197);
  let main=[[-48.569,17.952],[15.021,18.666],[13.546,26.917],[26.912,28.801],[26.911,30.692],[31.491,30.734],[31.449,45.391],[16.679,45.322],[16.707,55.416],[-48.542,56.117]];
  spandrels(t,main,8.994,13.843,3,1.893);
  const low=[[-48.569,29.671],[26.911,29.711],...main.slice(4)];
  spandrels(t,low,-5.221,14.213,3,1.917);
  t.block(-16.014,39.913,64.748,22.916,-10.777,5.627,0,grey,grey);
  t.block(-53.586,37.324,8.147,14.314,-4.616,23.086,0,ivory,grey);
  for(let i=0;i<5;i++)roofUnit(t,-39.81+i*7.412,46.192,22.927);
  // Eastern lift core, narrow glazing on either side and its floating roof.
  const F=site(s,8.817,2.457,-PI/2);
  F.block(-17.526,3.17,7.54,16.098,9.263,9.477,0,ivory,grey);
  for(let k=0;k<2;k++){
   let y=10.513+k*4.271;
   panel(F,-21.389,y,11.372,-13.526,11.372,y+2.256,7,1,0x8dbac2);
   for(let j=0;j<7;j++)bar(F,-21.324+j*1.296,y+1.111,11.408,.064,2.284,.09,frame);
   bar(F,-17.54,y+2.393,11.562,8.371,.237,.643,frame)
  }
  F.box(-14.265,4.726,10.588,1.047,9.364,1.119,ivory);
  F.box(-18.012,18.253,11.456,8.212,1.972,.394,white);
  F.sign('College of Science',-18.008,18.328,11.718,7.63,1.066,'#133763');
  const shaft=rectangle(-25.481,24.813,8.592,8.497);
  F.mass(shaft,-5.75,29.64,0,0xe2e6e5,steel);
  for(let a of [-1,1]){
   const x=-25.48+a*3.27;
   panel(F,x-.559,1.972,29.178,x+.559,29.178,23.694,1,7,0x668291);
   bar(F,x,12.756,29.212,.066,22.004,.078,frame);
   for(let j=0;j<11;j++)bar(F,x,2.971+j*2.014,29.23,1.164,.071,.089,frame)
  }
  F.box(-25.413,24.353,25.245,11.782,.277,12.861,grey);
  for(let z of [20.102,25.521,30.041])bar(F,-25.292,24.182,z,12.114,.094,.248,frame);
  F.box(-23.066,12.082,29.979,.336,24.317,.337,ivory);
  // Switchback external stair behind the shaded colonnade.
  for(let i=0;i<19;i++){
   const u=1-i/18;
   bar(F,-16.927,1.622+u*2.816,1.571+i*.243,2.991,.196,.262,grey);
   bar(F,-19.462,4.518+(1-u)*3.219,1.571+i*.243,1.969,.21,.287,white)
  }
  F.box(-17.116,4.304,1.297,6.977,.315,1.623,white);
  for(let x of [-14.967,-18.361])brace(F,[x,5.341,1.557],[x,2.631,5.93],.062,frame);
  // Open through the middle. A thin deck carries the west office floors.
  const over=[[-48.753,-13.577],[.773,-13.118],[-1.049,18.14],[-45.391,26.332]];
  spandrels(s,over,8.631,9.327,2,2.047);
  walkPlate(s,[[-48.929,-13.524],[7.776,-12.444],[7.773,18.225],[-45.97,27.308]],5.437,5.768,0xcdceca,0xcfccc0,0xe5ded4,false);
  for(let i=0;i<16;i++)for(let j of [0,1,2]){
   let x=-46.06+3.329*i;
   bar(s,x,5.39,-6.945+j*8.749,1.497,.08,.173,0xfff4cd)
  }
  for(let x of [-43.156,-35.714,-28.272,-22.417,-13.388,-5.946,1.496]){
   s.box(x,2.719,-8.884,.41,5.449,.522,ivory);
   s.box(x,2.719,13.351,.41,5.449,.522,ivory)
  }
  // Low garden immediately above the covered court. Do not create an
  // artificial floor here when a visitor is underneath on the plaza.
  SlopeGarden.bed(s,4.411,-10.576,4.664,13.775,2.017,1.644,1,5.768);
  for(let z of [-8.214,1.783,9.211]){
   s.f.post(...s.v(3.875,6.73,z),.098,1.971,0x78604b);
   SlopeGarden.tuft(s,3.928,6.201,z,3.811,2.372,0)
  }
 }
 class GalleryFront extends RoomKit{
  constructor(s){
   super(s,'南大中医诊所门廊',95);
   this.contains=p=>Math.abs(p.x)<8.07&&p.z>=-.15&&p.z<7.32&&p.y<4.279&&p.y>.05;
   this.build();this.finish()
  }
  surface(key){
   const m=super.surface(key);
   if(key!=='glass'&&key!=='lamp')m.customProgramCacheKey=()=>'sbs-foyer-'+key;return m
  }
  illuminate(key){
   return super.illuminate(key)+'\noutgoingLight+=diffuseColor.rgb*vec3(.301,.253,.198)*(1.-smoothstep(-3.5,2.7,roomPos.z));'
  }
  build(){
   const dark=0x17212a,plaster=0xebe8d9,steel=0xb0b3af,cedar=0xb76b35;
   this.hit(0,0,-.123,11.689,4.939,.131);
   this.hit(0,4.079,-1.151,11.788,.247,10.89);
   this.part('floor',0,-.051,2.717,11.643,.14,6.886,0xc4b9a6);
   this.wood(0,-.017,-4.124,11.814,.056,8.308,0xb67348);
   this.box(0,3.934,-2.475,11.747,.361,12.145,plaster);
   this.wood(0,3.176,-.03,11.766,1.307,.219,cedar);
   for(let d of [-1,1]){
    this.wood(4.032*d,1.245,-.035,3.666,2.58,.23,cedar);
    this.box(4.032*d,.368,.067,3.682,.711,.103,0x38403e);
    this.box(2.213*d,1.271,.113,.079,2.58,.125,steel);
    this.box(1.131*d,1.265,.094,.041,2.544,.074,steel);
    this.part('glass',1.121*d,1.278,.093,2.159,2.567,.046,0xb4c3bd);
    this.box(.592*d,.991,.133,1.021,.124,.021,0xe1cfc2);
    this.box(1.611*d,.991,.128,.868,.119,.019,0xdfcbc0);
    for(let i=0;i<12;i++){
     const f=j=>[d*(.111+.046*Math.cos(j*PI/6)),.844+j*.045,.179];
     this.beam(f(i),f(i+1),.024,steel)
    }
    this.box(5.649*d,1.824,-4.397,.155,3.767,8.775,plaster);
    for(let k=0;k<3;k++){
     const x=d*(2.776+k*1.529);
     this.box(x,2.229,.103,.016,3.121,.018,0x96582a)
    }
    for(let j=0;j<5;j++){
     const v=.82+1.366*j;
     this.lamp(1.022*d,3.731,-v,.621,.041,.621);
     this.box(2.153*d,3.733,-v,3.422,.024,.018,grey)
    }
   }
   for(let u of [-2.208,2.208])this.box(u,2.152,.162,.021,3.136,.03,0x855125);
   for(let y of [2.546,3.361])this.box(0,y,.114,11.709,.022,.021,0x8e4b25);
   this.box(0,1.27,.085,.034,2.545,.062,steel);
   this.box(0,.041,.137,4.502,.052,.14,steel);
   this.box(0,2.514,.12,4.476,.045,.089,steel);
   this.box(0,2.914,.136,3.932,.703,.091,dark);
   this.label('南大中医诊所',0,2.923,.196,3.176,.576,0,'#ffdb8b');
   this.label('NTU CHINESE MEDICINE CLINIC',0,2.672,.202,2.791,.131,0,'#e6ba70');
   this.box(2.452,1.298,.129,.143,.329,.047,steel);
   this.box(2.454,1.309,.168,.087,.206,.033,dark);
   this.lamp(2.455,1.33,.188,.011,.013,.008,0x95e948);
   for(let i=-3;i<4;i++){
    this.lamp(i*1.532,3.737,1.398,.518,.06,.516);
    this.box(i*1.532,3.724,2.736,.017,.018,1.427,grey)
   }
   // An abstract display of books and colour panels glimpsed through glass.
   this.box(0,1.87,-7.968,11.811,3.904,.121,0xede1ba);
   const palette=[0x9e3128,0xe9a126,0xb6b8a9,0xe8c857,0x236293,0x582a26,0xf6e1b1];
   for(let i=0;i<13;i++)for(let j=0;j<4;j++){
    this.box(-4.078+i*.682,.913+j*.643,-7.793,.677,.637,.146,palette[(i*5+j*3+i*j)%7])
   }
   this.wood(.326,.521,-5.125,5.609,1.016,.682,0xcf9054);
   this.box(.322,1.062,-5.121,5.696,.072,.863,plaster);
   this.wood(-3.625,.574,-2.862,.541,.531,1.807);
   for(let i=-3;i<4;i++)this.box(.334+i*.726,.526,-4.775,.025,.978,.061,0x6c4f36);
   for(let i of [-1,0,1]){
    this.box(.173+i*1.274,1.256,-5.223,.076,.347,.063,dark);
    this.box(.173+i*1.274,1.436,-5.229,.513,.278,.067,0x303539)
   }
   for(let d of [-1,1]){
    this.box(d*1.811,1.744,.117,.515,.741,.023,plaster);
    for(let j=0;j<6;j++)this.box(d*1.811,2.023-j*.11,.133,.402-.048*(j%3),j===0?.079:.016,.016,j===0?0x256fa2:0x506781);
    this.box(d*1.247,1.715,.166,.128,.743,.023,0xa1251b);
    for(let j=0;j<6;j++)this.box(d*1.247,1.994-j*.116,.182,.043,.046,.021,0xe7bc59);
    this.box(d*.696,1.741,.14,.349,.224,.026,plaster);
    for(let j=0;j<4;j++)this.box(d*.701,1.82-.048*j,.16,.287-.024*j,.012,.008,j===0?0x3e91a4:0x4b6476)
   }
   // A pair of paper notices on the fixed side panel, no personal data.
   this.shade(0,0,.051,10.051,.123,.713,1.443)
  }
 }
 function sbs(s){
  s.base=31.73;
  scienceCourt(s);college(s);
  const t=site(s,0,0,-.197),clinic=site(t,-21.961,19.898,PI);
  for(let d of [-1,1]){
   const x=-21.961+d*14.884;
   t.box(x,2.43,20.216,17.994,5.168,.452,0xb5b1a7);
   bar(t,x,.478,19.951,17.997,.96,.181,0x737878);
   for(let i=-3;i<=3;i++){
    bar(t,x+i*2.271,2.333,19.938,2.047,2.529,.157,0x5a757e);
    bar(t,x+i*2.271,2.338,19.791,.073,2.535,.109,grey);
    bar(t,x+i*2.271,3.563,19.742,2.157,.072,.13,ivory)
   }
  }
  t.box(-21.957,4.665,20.26,11.938,1.675,.679,ivory);
  new GalleryFront(clinic);
  for(let d of [-1,1]){
   let x=d*3.26;
   clinic.post(x,.186,.735,.212,.383,0x5c4a35);
   SlopeGarden.tuft(clinic,x,.316,.735,.976,1.161,d>0?0:1)
  }
 }
 // Experimental Medicine Building. The projecting southeast lecture wing
 // is distinct from its recessed entrance and the three upper sun rails.
 const flint=0x232932,soot=0x1b2431,alum=0x878e94;
 function screen(s,p,lo,hi,rows,n=1,spacing=1.593,div=.044){
  recordPrism(s,p,lo,hi);
  s.cap(p,lo,0xb3aea6);s.cap(p,hi,alum);
  edges(p,(x,z,a,b)=>{
   let L=Math.hypot(x-a,z-b),turn=Math.atan2(b-z,a-x);
   if(L<.037)return;
   let count=Math.max(1,Math.round(L/spacing));
   panel(s,x,lo,z,a,b,hi,count,n,0x879eb1);
   for(let i=0;i<count;i++){
    const width=i===0?.135:div;
    bar(s,lerp(x,a,i/count),(lo+hi)*.5,lerp(z,b,i/count),width,hi-lo+.111,i?.103:.167,soot,turn)
   }
   for(let j=0;j<=rows;j++){
    let endpoint=j===0||j===rows;
    run(s,x,z,a,b,lerp(lo,hi,j/rows),endpoint?.162:div,endpoint?.181:.102,soot)
   }
  })
 }
 function band(s,p,y,top=false){
  let outside=edgeOffset(p,top?.811:.484),inner=edgeOffset(p,-.06);
  s.belt(inner,outside,y-.307,y-.309,flint);
  s.belt(outside,outside,y-.309,y-.023,0x20262c);
  s.belt(outside,inner,y-.023,y+.023,0x535c66);
  s.belt(inner,inner,y-.04,y+.492,soot);
  edges(outside,(x,z,u,v)=>run(s,x,z,u,v,y-.044,.059,.061,0x89959a))
 }
 function emblem(s,x,y,z){
  bar(s,x,y,z,5.273,2.606,.121,0x202934);
  bar(s,x-1.309,y,z+.086,2.528,2.453,.087,0x505c6a);
  const p=[[x-.362,y-.345],[x+.47,y+1.206],[x+2.439,y+1.191],[x+2.439,y-.967],[x+.081,y-.946]];
  for(let i=2;i<p.length;i++)s.tops.tri(s.v(...p[0],z+.172),s.v(...p[i-1],z+.172),s.v(...p[i],z+.172),0x72c3be,undefined,s.i);
  for(let [word,dy,w] of [['Lee Kong Chian',.782,1.873],['School of',.44,1.131],['Medicine',.083,1.138]])s.sign(word,x-2.23+w*.5,y+dy,z+.184,w,.397,'#fafafa');
  s.sign('NTU Singapore',x+1.23,y-.591,z+.209,1.799,.261,'#edf8ef')
 }
 function emb(s){
  s.base=32.58;
  let ground=[[-12.685,-56.761],[-12.675,-42.423],[-14.618,-42.415],[-14.624,-26.998],[-8.739,-26.965],[-8.732,-19.524],[-14.33,-20.206],[-14.826,11.582],[-8.567,11.378],[-8.451,14.555],[-17.264,14.371],[-17.589,45.239],[-9.24,44.88],[-9.778,56.292],[-1.041,56.199],[-1.039,51.904],[10.914,52.101],[11.737,22.38],[12.522,-26.37],[14.977,-32.34],[14.476,-56.629]];
  ground.reverse();
  const P=[[-12.775,-56.743],[14.458,-56.62],[14.951,-30.116],[13.768,23.378],[14.423,56.043],[-9.742,56.334],[-9.201,44.873],[-17.577,45.234],[-17.268,14.363],[-8.513,14.558],[-8.557,11.442],[-14.801,11.606],[-14.363,-20.264],[-8.729,-19.543],[-8.736,-26.994],[-14.643,-26.98],[-14.627,-42.424],[-12.743,-42.429]];
  // The north end of the site is almost one storey lower than the south.
  s.mass(ground,-9.215,4.304,0,0x9c9c96,grey);
  screen(s,ground,-4.917,4.627,5,2,1.601,.057);
  screen(s,P,4.64,17.024,8,3,1.559);
  // Light-coloured plinth under the recessed entrance on the high side.
  const baseWall=[[-.924,56.125],[-.927,51.796],[10.993,51.969],[11.742,22.317],[12.481,-26.092]];
  for(let i=1;i<baseWall.length;i++){
   const [x,z]=baseWall[i-1],[u,v]=baseWall[i];
   if(i===2){
    run(s,6.284,51.978,u,v,1.129,2.742,.347,grey);
    run(s,x,z,.789,51.919,1.168,2.734,.396,white);
    bar(s,3.597,2.782,52.113,6.236,.395,.375,flint);
    s.sign('FRONT LIFT LOBBY',3.512,2.817,52.38,2.567,.283,'#f4f3e6');
    for(let x of [1.565,2.788,4.01,5.241])bar(s,x,1.096,52.086,.063,2.629,.116,steel);
    for(let d of [-1,1])bar(s,3.44+d*.239,1.142,52.212,.045,.629,.044,white)
   }else{
    run(s,x,z,u,v,.061,5.019,.301,0xa6a8a7);
    run(s,x,z,u,v,2.532,.131,.418,0xcbc9bc)
   }
  }
  // Distinctive long unbroken silver soffit at level two.
  const under=[[-1.19,56.281],[14.459,56.104],[13.921,23.32],[15.081,-30.45],[11.561,-29.345],[10.848,51.871],[-1.137,51.684]];
  s.cap(under,4.603,0xe0ddd2);
  for(let i=0;i<3;i++){
   let x=12.76+i*.573;
   run(s,x,55.472,x-.074,-28.292,4.574,.058,.045,steel)
  }
  for(let v=54.081;v> -28.624;v-=3.887)bar(s,12.778,4.537,v,.482,.034,.314,0xfff4cb);
  const upper=edgeOffset(P,-.138);
  // Set the tower back behind the lower three-floor projection.
  for(let i of [2,3,4])upper[i][0]-=1.382;
  for(let i of [4,5])upper[i][1]-=1.427;
  for(let j=0;j<3;j++){
   const y=16.908+j*4.211;
   screen(s,upper,y+.095,y+4.223,3,1,1.54,.051);
   band(s,upper,y+.199)
  }
  band(s,upper,29.722,true);
  s.belt(upper,upper,29.632,30.029,0x344557);
  s.belt(edgeOffset(upper,.091),upper,30.073,30.079,alum);
  s.cap(upper,29.543,0x788080);
  let r=site(s,0,0,-.011);
  emblem(r,7.181,27.591,54.647);
  emblem(site(s,.18,0,PI),6.453,27.591,56.76);
  // Roof plant behind the screen.
  for(let v of [-38,-18,16,37]){
   s.block(-1.261,v,12.636,15.286,29.531,1.831,0,0x919594,0x8a9294);
   for(let i=0;i<3;i++)for(let j=0;j<2;j++)roofUnit(s,-5.241+i*3.937,v-3.637+7.381*j,31.417,2.952)
  }
  // White granite landing and the dark kerb on the uphill corner.
  walkPlate(s,[[-1.531,51.718],[10.843,51.911],[15.155,56.493],[15.918,60.159],[8.419,60.403],[-1.468,60.371]],-1.347,-.192,0xaca99f,0xb4b0a4,0xbbbbb1);
  const steps=site(s,7.092,60.49);
  steps.stairs(0,.038,15.11,-.19,4,.439,.202);
  for(let i=0;i<7;i++)bar(s,-.364+2.145*i,-.177,56.145,.024,.022,8.269,0x767b77);
  for(let i=0;i<3;i++)bar(s,7.223,-.181,55.21+1.713*i,15.538,.013,.027,0x696d6f);
  for(let d of [-1,1]){
   let x=3.514+3.714*d;
   bar(s,x,.416,54.172,.131,1.246,.132,flint);
   bar(s,x,.925,54.166,.143,.115,.144,grey)
  }
  for(let z of [33.045,41.862,51.061]){
   let x=13.409+(z-32)*.019;
   let g=height(...s.pt(x,z))-s.base;
   SlopeGarden.bed(s,x,z-3.958,x+.152,z+3.912,1.737,.736,1,g-.127)
  }
  // Planting at the recessed entrance. Set it beside the clear pedestrian
  // path, preserving the kerb and the sightline from the pavement corner.
  SlopeGarden.bed(s,13.722,54.24,13.788,59.744,2.035,.757,1,-.151);
  for(let i=0;i<3;i++){
   let z=58.048+i*1.571;
   SlopeGarden.bed(s,-12.614,z,-1.609,z,1.643,1.216-.213*i,1)
  }
  let x=-1.121;
  const side=[s.v(x,-.514,56.019),s.v(x,-.514,61.843),s.v(x,.092,61.843),s.v(x,2.553,56.097)];
  s.tops.quad(...side,0xb7b8b3,1,1,s.i);
  brace(s,[x,2.552,56.063],[x,.131,61.87],.094,0xcccac7,5);
  planted.push([...s.pt(13.214,58.744),27,1,s.base-.127]);
  for(let z of [19.777,39.431,60.141]){
   const x=30.271+.072*z;
   planted.push([...s.pt(x,z),z>42?141:104,1,height(...s.pt(x,z))])
  }
  for(let z=47.1;z> -19.991;z-=5.297){
   const x=11.279-(z-47.1)*.022;
   if(z>14.72)for(let j=0;j<5;j++)bar(s,x,1.271+j*.08,z,.171,.04,1.27,0x626565);
   bar(s,x,.166,z,.219,4.476,.016,0x676a6a)
  }
  highLinks(s)
 }
 function highLinks(s){
  // The mapped polygon spans both roads, then turns to meet SBS. Set the
  // bottom of the glazed link above the full width of the carriageway.
  const joint=[[14.887,-30.172],[21.245,-29.337],[29.156,-30.418],[34.153,-41.368],[62.034,-30.055],[64.178,-38.837],[-1.755,-64.492],[-1.741,-56.648],[14.379,-56.465]];
  const edge=edgeOffset(joint,.096),top=edgeOffset(joint,.273);
  const y=4.721,b=5.047,d=10.697,h=15.871;
  walkPlate(s,edge,y,b,alum,flint,0xd4d3cc,false);
  screen(s,joint,b+.024,d-.083,3,1,1.694,.052);
  walkPlate(s,edge,d-.118,d+.331,flint,0x717779,0xa6a6a6,false);
  walkPlate(s,top,h-1.228,h+.073,0x505a6b,0x868b91,0xb5b4ad,false);
  edges(joint,(x,z,u,v,i)=>{
   let a=Math.atan2(v-z,u-x),width=Math.hypot(u-x,v-z);
   if(width<.2)return;
   const n=Math.ceil(width/2.816);
   for(let j=0;j<n;j++){
    let tx=lerp(x,u,j/n),tz=lerp(z,v,j/n);
    bar(s,tx,h-.562,tz,.054,1.279,.631,alum,a);
    bar(s,tx,d+.851,tz,.054,1.136,.078,ivory);
    bar(s,tx,y+.754,tz,.036,1.137,.217,steel,a)
   }
   run(s,x,z,u,v,y+.748,1.211,.206,0x353e48);
   run(s,x,z,u,v,d+.733,.793,.192,0x29333e);
   run(s,x,z,u,v,d+1.337,.073,.15,steel);
   run(s,x,z,u,v,h+.102,.109,.693,alum);
   if(i===3||i===5||i===2){
    let dx=(u-x)/width,dz=(v-z)/width;
    SlopeGarden.bed(s,x-.37*dx+.315*dz,z-.37*dz-.315*dx,u-.37*dx+.315*dz,v-.37*dz-.315*dx,.811,.632,1,d+.895)
   }
  });
  for(let [x,z]of [[15.455,-30.461],[22.385,-30.223],[28.785,-31.058],[34.325,-42.31],[39.341,-40.098],[49.132,-36.261],[59.211,-32.183],[15.321,-32.677],[28.288,-34.641],[34.973,-44.774],[47.652,-38.692],[56.493,-35.601],[6.621,-58.167],[18.124,-53.273],[30.812,-49.397],[45.139,-44.015],[56.465,-40.683]]){
   const g=height(...s.pt(x,z))-s.base-.558;
   s.post(x,.5*(d+.322+h-1.116),z,.245,h-d-1.338,ivory);
   if((x>28&&z< -40&&x!==34.325)||x===15.321||x===6.621||x>52||x===28.288){
    s.post(x,.5*(g+y),z,.433,y-g+.124,ivory);
    bar(s,x,y-.087,z,1.366,.254,2.873,grey,-.267)
   }
  }
  // Tapered lower face at the turn. The sign is on both approaches.
  function title(x,z,angle,len){
   const t=site(s,x,z,angle);
   const a=len*.48;
   bar(t,0,y+.757,.156,len,1.304,.201,0x353e4c);
   for(let j=0;j<2;j++)bar(t,-a+.24+j*.441,y+.729,.308,.391,.572,.047,j?0xc3babe:0xf8f7f1);
   t.sign('EXPERIMENTAL MEDICINE BUILDING',.557,y+.763,.325,len-1.291,.693,'#f6f5e9')
  }
  title(21.785,-29.294,-.015,13.617);
  title(17.971,-56.805,PI+.372,16.366);
  for(let x of [16.443,19.011,21.511,24.072,26.651,29.106])bar(s,x,y-.073,-42.836,.128,.155,24.306,grey);
  for(let i=0;i<8;i++){
   let z=-32.34-i*2.621;
   for(let x of [18.182,24.067])bar(s,x,y-.16,z,.472,.033,.641,0xe5e6dc)
  }
 }
 return {sbs,emb,clear}
})();
