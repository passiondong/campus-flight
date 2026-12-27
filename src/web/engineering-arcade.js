'use strict';
// E3-06 ↔ E4-04. Set out on the diagonal of the CDE map. At the two
// changes in block number the floor stays level. The covered walkways
// to the E1 canopies and LT2 are individual mapped features.
const CDEArcade=(()=>{
 const Y=.61,deck=30.35,side=Math.SQRT1_2;
 const white=0xeae9e4,ivory=0xe3e1db,bright=0xf2f3ec,ochre=0xf6b91d,pewter=0x616f70,red=0xaa332c,navy=0x143752,smoke=0x535b62;
 const toWest=(u,v)=>[(u+50.68+v+10.153)*side,(v+10.153-u-50.68)*side];
 function clear(u,v){
  const [x,z]=toWest(u,v);
  return x>-118&&x<21&&z>=20&&z<55||x>-51&&x<34&&z>-16.1&&z<11.992||x>12&&x<21&&z>11&&z<54
 }
 function grade(d,b){
  if(d.cdeGround)return;
  d.cdeGround=true;b.cdeDatum=deck;
  // In this block the digital elevation model includes one side
  // of the podium. Leave a slight recess for the continuous tile bed.
  const n=d.g,step=2*d.r/(n-1);
  for(let j=0;j<n;j++){
   const z=j*step-d.r;
   if(z< -166||z> -13)continue;
   for(let i=0;i<n;i++){
    const x=i*step-d.r;
    if(x< -536||x> -355)continue;
    const [u,v]=toWest(...E4Block.loc(x,z));
    const distance=Math.max(-44-u,u-34,-11.2-v,v-10.74);
    const k=i+j*n;
    const exposure=1-T.MathUtils.smoothstep(distance,7.5,14.7);
    if(exposure>0)d.ht[k]=Math.round(lerp(d.ht[k],Math.min(d.ht[k],305),exposure))
   }
  }
 }
 function axis(t){
  const w=setAxis(t,-50.68,-10.153,PI*.25);w.base=deck;return w
 }
 function shell(s,w){
  const end=E4Block.top,h=E4Block.y(5)-.35;
  // Step back at the bakery and honour the change in alignment where
  // E4 meets the south office gallery. Neither opening has a threshold.
  const wall=0xb6bfc2,shadow=0xaeafad;
  w.block(.825,-.771,55.598,18.138,h,end-h,4,wall,shadow,2);
  w.block(-37.19,-5.078,21.419,11.391,h,end-h,4,0xbfc4c7,shadow,2);
  w.block(-6.246,-11.096,30.111,2.234,-3.174,end+3.174,6,0xb0b9b7,shadow,2);
  w.block(-6.357,4.684,38.627,7.253,-2.57,h+2.57,1,0xb4bbbe,shadow,2);
  w.block(21.681,4.684,2.292,7.253,h-.497,.497,0,ivory,white);
  w.block(-8.222,-10.077,62.548,1.44,-3.612,3.901,0,0xbdbdbd,shadow);
  w.block(-47.741,-4.979,.312,11.54,-3.811,h+3.811,0,0xbbb8ac,ivory);
  s.mass([[-40.4,11.1],[-30.61,-7.49],[-25.26,-2.11],[-27.12,13.39],[-31.1,16.17]],h,end-h,4,0xe3e4df,0xb3b1a9,2);
  // Turn the descending access route around the lab, not through the
  // office walls. Extra corners keep the paving flush at the bevel.
  w.mass([[23.09,-8.331],[23.11,-9.518],[27.63,-9.491],[31.23,1.603],[28.51,1.172],[23.14,-2.795]],-3.832,h+3.832,0,0xe3dfd5,white);
  const r=new CDECommons(w,'E4 · CDE Club',119,-2.939,-3.497,Y);
  r.floor(-11.417,-4.783,68.916,10.998,Y+.012,.258,0x9f9c94,'tile');
  r.floor(-6.601,.946,40.427,1.982,Y+.011,.293,0xbdb7ae,'tile');
  r.floor(17.168,4.644,6.988,9.114,Y+.021,.254,0xaaa69c,'tile');
  r.floor(25.636,4.818,5.152,10.838,Y+.017,.221,0xb3aaa2,'tile');
  walkPlate(w,[[20.36,-2.905],[23.577,-2.927],[31.24,2.155],[35.164,6.15],[30.044,10.431],[20.34,10.402]],Y-.261,Y+.026,0xbdb6ad,0xb1aca3,0xadaba5);
  walkPlate(w,[[20.37,1.019],[22.938,1.043],[23.026,8.921],[20.413,8.893]],Y+.001,Y+.014,0xc4bbae,0xbaaea4,0xbcb4ab);
  r.panel(-11.406,-4.719,68.801,10.027,Y+3.224,.271,white);
  r.panel(-13.068,-2.383,65.615,4.152,Y+2.902,.284,0xeeb122,'soffit');
  r.box(-13.081,Y+3.112,-4.449,65.644,.506,.139,ochre);
  r.box(-13.068,Y+2.858,-4.464,65.679,.031,.157,0xde9926);
  for(let i=0;i<66;i++)r.box(-45.677+i,Y+3.106,-4.526,.013,.492,.021,0xc48b29);
  for(let i=0;i<=9;i++){
   const x=-44.626+i*7.289;
   r.wall(x,-8.663,.881,.852,-1.15,5.306,white);
   r.box(x,Y+3.092,-6.474,.557,.662,4.133,white);
   r.box(x,Y+3.107,-9.27,7.206,.314,.649,ivory);
   if(i<9)r.lamp(x+2.276,Y+3.205,-6.658,1.734,.057,.409,0xfff6e8);
   r.lamp(x+.931,Y+2.875,-3.638,.581,.045,.594,0xfff1d8);
   r.lamp(x-1.837,Y+2.881,-1.681,.549,.053,.572,0xfff1d2);
   if(i&&i<9){
    r.beam([x-7.294,Y+2.937,-7.87],[x,Y+2.937,-7.87],.067,red,'round');
    r.box(x-2.26,Y+3.127,-7.871,.021,.42,.024,smoke)
   }
  }
  r.panel(17.213,4.901,6.838,10.92,Y+3.087,.408,ochre,'soffit');
  r.panel(25.717,4.254,10.441,11.173,Y+3.187,.351,white);
  r.panel(20.913,-.071,5.397,3.677,Y+3.062,.394,ivory);
  for(let j=0;j<5;j++)for(let k=0;k<5;k++){
   const x=21.002+2.109*j,z=.911+1.951*k;
   r.box(x,Y+3.039,z,2.16,.281,.238,ivory);
   r.box(x+.966,Y+3.14,z-1.047,.229,.367,1.958,white);
   if(k===3&&j%2===0)r.lamp(x,Y+3.151,z-.946,.516,.087,.49)
  }
  r.box(22.119,Y+2.71,1.782,.061,.063,15.34,red);
  for(let i=0;i<5;i++)r.box(22.119,Y+2.941,-4.828+i*3.127,.027,.454,.032,pewter);
  r.wall(22.713,8.927,.747,.729,-1.128,5.572,bright);
  r.wall(13.031,8.927,.741,.754,-1.138,5.591,bright);
  r.box(22.673,Y+2.845,5.886,.421,.444,6.482,white);
  details(r,w);
  r.finish()
 }
 function link(w,west){
  const x=west?-47.127:17.324;
  const name=west?'E4 · LT2 link':'E4 · E1 link';
  const A=west?.442:8.96,B=west?21.414:52.896;
  const r=new CDECommons(w,name,112,x,(A+B)/2,Y);
  // The route guide shows a gently graded passage with double rails,
  // a yellow panel ceiling, narrow strip at the edge and open sides.
  const lo=Y+.025,hi=west?.653:1.584;
  const width=west?5.945:4.794;
  const C=west?B:27.007;
  const at=v=>lerp(lo,hi,clamp((v-A)/(C-A),0,1));
  let n=Math.ceil((B-A)/1.152);
  for(let i=0;i<n;i++){
   const z=lerp(A,B,i/n),v=lerp(A,B,(i+1)/n),h=at(z),k=at(v);
   const mid=(z+v)/2,angle=-Math.atan2(k-h,v-z),span=Math.hypot(k-h,v-z);
   r.part('tile',x,(h+k)/2-.143,mid,width,.286,span+.003,i%3?0xbab3aa:0xb5b3ae,0,angle);
   const deck=(a,b)=>w.base+lerp(h,k,clamp((-(a-w.x)*w.s+(b-w.z)*w.c-z)/(v-z),0,1));
   r.hit(x,h-.376,mid,width,k-h+.377,v-z+.004,deck);
   for(const side of [-1,1]){
    if(!west&&(side<0&&(z>41.15||z>26.12&&z<33.37)||side>0&&z>48.245))continue;
    const u=x+side*(width*.5-.126);
    r.beam([u,h-.074,z],[u,k-.074,v],.302,ivory);
    for(let y of [.395,.902])r.beam([u,h+y,z],[u,k+y,v],.041,pewter,'round');
    r.round(u,h+.479,z,.026,.913,pewter);
    r.hit(u,h,mid,.153,k-h+1.02,v-z+.012)
   }
  }
  const ceiling=hi+3.075;
  r.panel(x,(A+B)/2,width+.32,B-A+.207,ceiling,.183,0xeeb52b,'soffit');
  w.block(x,(A+B)*.5,width+.48,B-A+.232,ceiling+.173,.314,0,0xdcdcd7,0xa0a09f);
  for(let side of [-1,1]){
   const u=x+side*(width*.5+.141);
   r.box(u,ceiling+.271,(A+B)/2,.241,.712,B-A+.361,white);
   r.box(u,ceiling+.647,(A+B)/2,.246,.072,B-A+.374,smoke);
   const count=west?3:6;
   for(let i=0;i<=count;i++){
    const v=lerp(A+.727,B-.471,i/count);
    r.wall(u,v,.427,.438,-2.61,ceiling+2.924,white);
    if(side>0)r.lamp(x+.22,ceiling-.033,v,.646,.041,.611)
   }
  }
  if(!west){
   r.panel(12.536,18.173,5.082,6.21,-2.312,6.596,0xd3d2cb);
   r.hit(12.512,-2.311,18.183,4.972,6.571,6.164);
   for(let i=0;i<5;i++)r.box(15.08,2.727,15.823+1.168*i,.098,1.871,1.084,i%2?0x384f55:0x43585c);
   r.box(15.197,3.812,18.129,.148,.159,6.204,red);
   r.box(15.196,1.641,18.124,.197,.117,6.307,white);
   r.buttonSign('↑    E1    /    E2A','PITSTOP    •    CDE    →',x,3.32,A+2.461,2.594,.551,PI);
   r.buttonSign('E4      /      E-CUBES   →','←    ARISE & SHINE     •    E3',x,3.32,A+2.582,2.694,.531);
   for(let side of [-1,1])r.box(x+side*1.039,4.012,A+2.512,.026,1.109,.027,smoke)
  }
  r.finish()
 }
 function neighbour(t,id){
  if(DesignLink.add(axis(t),id))return true;
  if(id===139971771){EngineeringThree.campus(axis(t));return true}
  if(id===139974600||id===139978478){EngineeringThree.join(axis(t),id===139974600);return true}
  if(id!==139979278&&id!==139974601)return false;
  const w=axis(t),west=id===139974601;
  link(w,west);
  const b=t.b;
  b.zh=west?'E4 至 LT2 连廊':'E4 至 E1 连廊';
  b.sourceLabel='CDE 2025 自助导览及地图轮廓，地面坡度为游戏估算';
  const base=b.y-b.h;b.l=1;b.y=deck+(west?4.584:5.169);b.h=b.y-base;
  return true
 }
 // Redraw the student wall as part of the 3-D fit-out. The small
 // cards use original fictitious artwork, never student photos or names.
 function clubImage(c,w,h,life){
  c.save();c.scale(w/1200,h/536);
  const bg=c.createLinearGradient(0,0,0,536);
  for(const [q,color] of [[0,'#28212d'],[.19,'#534757'],[.44,'#3d394c'],[.73,'#393d5c'],[1,'#404f75']])bg.addColorStop(q,color);
  const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  const label=(str,x,y,size,ink='#f4f0e4',width=1180,weight=600)=>{
   c.font=weight+' '+size+'px "Segoe UI", sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.fillText(str,x,y,width)
  };
  const edge=(x,y,w,h)=>{c.strokeStyle='#9c917a';c.lineWidth=1.37;c.strokeRect(x,y,w,h)};
  rect(-3,-3,1206,542,bg);cdeLines(c,1200,536,'rgba(241,237,236,.3)');
  rect(0,108,1200,306,'#3b363b');
  for(let u of [9,199,399,609,799,998,1190])for(let v of [115,406]){
   c.fillStyle='#bbb7ab';c.beginPath();c.arc(u,v,3.4,0,tau);c.fill()
  }
  edge(17,121,1166,59);
  label(life?'STUDENT LIFE':'CDE CLUB',524,55,40,'#faf3e9',384,650);
  label('College of Design and Engineering Club',life?823:625,149,life?28:33,'#ead2a7',life?706:933,650);
  c.save();c.translate(121,150);c.strokeStyle='#e5d1ae';c.lineWidth=3.5;
  for(let rad=9;rad<26;rad+=5.5){c.beginPath();c.arc(0,0,rad,.27,5.87);c.stroke()}
  c.restore();
  if(!life){
   const cream='#ebd7b2';
   for(let i=0;i<3;i++){
    let x=19+i*159;
    edge(x,193,148,26);
    label(i===2?'SUMMER':'SEMESTER '+(i+1),x+74,206,13,cream);
    for(let j=0;j<(i===2?2:5);j++){
     const v=224+(i===2?82:34)*j;
     edge(x,v,i===2?91:52,27);
     label('AUG SEP OCT NOV DEC JAN FEB MAR APR MAY JUN JUL'.split(' ')[5*i+j],x+(i===2?46:26),v+13,12,cream);
     rect(i===2?x:x+55,i===2?v+29:v,i===2?148:92,i===2?46:27,'#dbdcd5')
    }
   }
   edge(502,193,434,205);label('MANAGEMENT COMMITTEE',719,211,16,cream);
   rect(515,234,408,151,'#c6c8ca');
   for(let j=0;j<17;j++){
    const x=513+j%7*62,y=226+Math.floor(j/7)*53;
    const col=['#846984','#415470','#69816d','#9a7255','#635770'][j%5];
    rect(x,y,35,51,'#322f40');rect(x+3,y+9,29,33,col);
    c.beginPath();c.arc(x+16,y+21,7,0,tau);c.fillStyle='#c2b3a7';c.fill();
    c.beginPath();c.arc(x+16,y+40,12,PI,tau);c.fillStyle='#484453';c.fill();
    rect(x+4,y+4,25,1.6,'#d9d6bf');rect(x+6,y+45,22,1.6,'#d9d6bf')
   }
   edge(953,193,228,205);label('SUB CLUBS',1066,211,15,cream);
   for(let j=0;j<12;j++){
    const x=961+73*(j%3),y=225+Math.floor(j/3)*42;
    rect(x,y,65,37,j?'#ebe9e5':'#bb4a72');
    c.save();c.translate(x+32,y+18);
    c.strokeStyle=['#ffffff','#333147','#464779','#419688','#2d4557','#e28864'][j%6];c.lineWidth=2.3;
    c.beginPath();
    for(let k=0;k<=11+j;k++){
     const t=tau*k/(11+j),r=10+5*Math.sin(t*(j%4+3));
     c.lineTo(r*Math.cos(t),r*Math.sin(t))
    }
    c.stroke();c.restore()
   }
  }else{
   label('UPCOMING EVENT DETAILS',299,150,18,'#f2d592',276);
   rect(0,186,1200,228,'#c2d6cc');
   for(let i=0;i<4;i++){
    const x=106+i*85;
    c.save();c.translate(x,210);c.rotate((i-1.5)*.061);
    rect(-2,-1,76,106,'#749289');rect(0,0,76,103,'#f2f2e4');
    rect(4,4,68,48,['#a85854','#e1a251','#285786','#488875'][i]);
    label(['DESIGN','TECH','RUN','LIFE'][i],38,27,14);
    for(let j=0;j<7;j++)rect(6,61+j*5.33,57-j%3*11,1.24,'#746e6b');
    c.restore()
   }
   const light=c.createLinearGradient(0,189,1128,419);
   light.addColorStop(0,'#ffffff18');light.addColorStop(.6,'#e8e9cd2c');light.addColorStop(1,'#fff2c612');
   rect(0,186,1200,228,light)
  }
  ['EXCELLENCE','ADAPTABILITY','INCLUSIVITY','CREATIVITY'].forEach((str,i)=>label(str.split('').join(' '),146+286*i,i%2?462:495,16));
  c.restore()
 }
 function boards(r){
  for(const [u,life] of [[-7.317,false],[.416,true]]){
   const w=6.468,d=1.793,h=2.801;
   r.wall(u,.202,w,d,Y,h,0x474451);
   r.graphic(life?'student':'club',1192,544,(c,w,h)=>clubImage(c,w,h,life),u,Y+1.508,-.704,w,2.73,PI);
   r.box(u,Y+.082,-.686,w,.167,.064,0xb2ac9e);
   r.box(u,Y+2.834,-.032,w,.077,1.381,0x4a4651);
   for(let i of [-1,1]){
    const x=u+i*(w/2+.006);
    r.graphic('edge',313,472,(c,w,h)=>{c.fillStyle='#484553';c.fillRect(-3,-3,w+6,h+6);cdeLines(c,w,h)},x,Y+1.509,.171,1.751,2.729,i*PI/2);
    r.box(x,Y+.082,.213,.048,.166,d,0xb2ac9e)
   }
   // Thin acrylic notice-case stand-offs along the black metal rim.
   for(let y of [.787,2.324])r.box(u,Y+y,-.724,w,.027,.054,0x8f8571);
   for(let i=-2;i<=2;i++){
    r.round(u+i*1.271,Y+2.851,-.948,.037,.069,0x85827c);
    if(i%2===0)r.lamp(u+i*1.271,Y+2.816,-.947,.063,.009,.055,0xffe4bb)
   }
  }
  for(const [u,x] of [[5.913,'04'],[10.437,'05'],[-12.984,'06']]){
   r.wall(u,.804,2.994,.373,Y,2.883,smoke);
   r.panel(u,.563,1.368,.15,Y,2.482,0xa66d45,'wood');
   r.panel(u,.477,1.251,.068,Y+.028,2.411,0xc08955,'wood');
   r.box(u+.416,Y+1.635,.419,.171,.873,.061,0x8b572e);
   r.box(u+.416,Y+1.635,.389,.119,.812,.038,0x504e43);
   r.box(u+.416,Y+1.887,.365,.101,.281,.019,0x788280);
   r.box(u+.516,Y+.988,.374,.042,.213,.097,pewter);
   r.box(u+.466,Y+1.076,.308,.164,.031,.029,0xbfb8ad);
   r.box(u-.444,Y+2.373,.399,.316,.118,.091,0xb0b1ae);
   r.print.sign('Active Learning Room',u,Y+1.749,.434,.596,.191,PI,'#153652','#f1efe5','E4-04-'+x,.71);
   r.box(u,Y+1.635,.437,.591,.039,.016,0xe57539);
   r.box(u+.101,Y+.103,.434,1.028,.182,.024,0x9a724a)
  }
 }
 function seating(r,w){
  // The outer tables stand against a planted light well. The line
  // through the centre follows the small kink of the mapped walkway.
  const garden=courtNursery(w);
  r.floor(-9.112,-10.146,60.109,1.957,Y+.018,.217,0x8c8a81,'tile');
  r.box(-9.11,Y+.12,-10.444,60.212,.221,.196,white);
  for(let y of [.393,1.019,1.123])r.box(-9.113,Y+y,-10.439,60.312,.044,.053,pewter);
  r.hit(-9.102,Y,-10.434,60.237,1.159,.176);
  for(let i=0;i<60;i++)r.box(-38.617+i,Y+.58,-10.424,.037,1.113,.047,pewter);
  const windows=[[-38.71,-34.13],[-33.929,-27.996],[-13.38,-10.245],[4.802,11.882],[16.221,21.157]];
  for(const [a,b]of windows){
   const x=(a+b)*.5,w=b-a;
   r.wall(x,-9.586,w,.599,Y,2.993,ivory);
   r.panel(x,-9.217,w-.191,.112,Y+.699,1.923,smoke,'metal');
   r.panel(x,-9.136,w-.231,.036,Y+.761,1.788,0x4f7478,'glass');
   r.box(x,Y+.699,-9.088,w-.179,.074,.281,0x9caba8);
   r.box(x,Y+2.099,-9.089,w-.207,.038,.132,0x536565);
   const n=Math.round(w/1.197);
   for(let j=0;j<n;j++)r.box(a+.132+j*(w-.233)/n,Y+1.637,-9.107,.042,1.898,.119,pewter)
  }
  for(const [x,z]of [[-27.176,-8.136],[-18.225,-8.229],[-4.073,-8.165],[5.335,-8.077],[15.986,-7.986],[23.012,8.003]]){
   r.round(x,Y+.313,z,.364,.634,0x686b65);
   r.round(x,Y+.607,z,.394,.081,0x808378);
   r.round(x,Y+.654,z,.356,.033,0x392d22);
   r.hit(x,Y,z,.712,.726,.713);
   r.shade(x,Y,z,.707,.739,.545,.563);
   for(let i=0;i<8;i++){
    const a=i*2.4,dx=.292*Math.cos(a),dz=.29*Math.sin(a);
    const v=1.451+(i%3)*.331;
    r.beam([x,Y+.543,z],[x+dx,Y+v,z+dz],.031,0x62663e,'round');
    garden.shrub(x+dx,Y+v,z+dz,.428,.441,.347,[0x306339,0x56803a,0x34663f][i%3],a)
   }
  }
  // Tall black study tables. The lower tables have sit and stand
  // interactions, with a few readers spread along the gallery.
  for(const x of [-30.916,-28.239,-25.643,-22.638,-18.475,-15.936])r.station(x,-1.787,1.881);
  for(const x of [-34.13,-30.459,-21.536,-16.068,-9.344,-6.592,-.457,7.69,12.662]){
   const z=-7.687;
   r.desk(x,z,1.976,.827,.739,0x464339,true);
   r.hit(x,Y,z,1.963,.729,.991);
   for(let d of [-1,1]){
    let u=x+d*.508,v=z+.651;
    r.chair(u,v,.057*d,0x292b29);
    if(d<0&&[-34.13,-9.344,7.69].includes(x)){
     const j=[-34.13,-9.344,7.69].indexOf(x);
     r.npcAt('cdeGallery'+j,u,Y+.036,v,0,j===1?'walker':'hiker',['Jia','Tariq','Mei'][j],'自习中的同学','reading');
     Object.assign(r.npc.at(-1),{seated:true,face:['ye','shen','lin'][j],desk:'book',bookZ:.513,deskTop:.779});
     r.box(u,Y+.749,z+.141,.368,.018,.232,0x653728);
     for(let i of [-1,1])r.box(u+i*.091,Y+.764,z+.148,.178,.014,.22,0xe1dfd6);
     r.round(u+.344,Y+.837,z-.037,.055,.187,0x8b6a51);
     r.round(u+.344,Y+.929,z-.037,.057,.016,0xe8d9bf)
    }else{
     r.hit(u,Y,v,.427,.471,.402);
     r.action(u,Y,v,1.338,'入座 · 西翼自习桌',()=>Venues.sit(r.v(u,Y+1.257,v),r.site.angle),.278,.254)
    }
   }
  }
  for(const x of [-25.643,-22.638,-18.475]){
   r.box(x,Y+1.116,-1.624,.181,.129,.069,0x272933);
   r.box(x,Y+1.196,-1.626,.231,.263,.052,0x353845);
   r.print.sign('CDE',x,Y+1.203,-1.67,.224,.187,PI,'#33455c','#faf8e4')
  }
  for(const x of [-37.092,-32.254]){
   r.box(x,Y+1.485,.878,4.317,2.897,.318,white);
   r.panel(x,.616,3.776,.201,Y+.79,1.658,0x445267,'metal');
   for(let i=0;i<4;i++)r.box(x-1.491+i*.859,Y+1.603,.513,.029,1.613,.078,pewter)
  }
  for(const x of [-19.832,-14.722,11.789]){
   r.wall(x,-.185,.62,1.988,Y,2.904,white);
   r.box(x,Y+1.424,-1.274,.601,.656,.257,0xb42a32);
   r.print.sign('FIRE',x,Y+1.414,-1.409,.559,.476,PI,'#b1282f','#ffffff','HOSE REEL');
   r.box(x,Y+1.404,-1.125,.061,2.881,.08,red)
  }
  garden.bind(122)
 }
 function details(r,w){
  boards(r);seating(r,w);EngineeringBakery.build(w);
  // Public gallery details.
 }
 return {grade,clear,axis,shell,neighbour}
})();
