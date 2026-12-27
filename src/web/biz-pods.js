'use strict';
// Two types of high-backed acoustic booths from the NUS Business tour.
// Each bay can be entered from the central path, with a pair of facing
// seats, a cantilevered table and an individual reading light.
const BizPods=(()=>{
 const {F,M,H,levels}=BusinessSchool;
 const {plant}=BizFoyer;
 const C=0x443e41,grey=0x5f5a59,berry=0x98213e,ink=0x2b2a2c,
  paper=0xe8e6d7,white=0xe1e2dd,amber=0xe29934,dust=0x958574;
 function booth(r,X,Z,y,a,k,j,occupant=null){
  const c=Math.cos(a),d=Math.sin(a),A=j===0,B=j===1;
  const tone=(A?[0x494546,berry,C,0xaf2136,grey]:[berry,0x137da3,0x6e8738,amber,0x386680])[k%5];
  const w=2.226,u=w*.5,h=1.638,back=-.928;
  const p=(x,Y,z)=>[X+c*x-d*z,y+Y,Z+d*x+c*z];
  const part=(kind,x,h,z,w,b,l,col,t=0)=>r.part(kind,...p(x,h,z),w,b,l,col,-a-t);
  const hit=(x,z,w,l,h)=>r.hit(...p(x,0,z),w,h,l,false,a);
  const soft=(...args)=>part('fabric',...args);
  soft(0,h*.5,back,w,h,.139,C);
  hit(0,back,w,.176,h);
  part('wood',0,.73,-.456,.857,.049,.86,0xcf9c68);
  part('disc',0,.729,-.062,.424,.052,.421,0xcb9761);
  part('stone',0,.356,-.389,.092,.709,.081,0x434040);
  part('lamp',0,1.136,-.849,.587,.046,.029,0xffe8c4);
  hit(0,-.263,.826,1.193,.752);
  part('stone',.012,1.341,-.844,.323,.133,.041,0x829f85);
  for(let side of [-1,1]){
   const x=side*(u-.083),v=side*.711;
   soft(x,.828,-.155,.143,1.631,1.652,tone);
   part('rod',x,.828,.668,.076,1.633,.076,tone);
   hit(x,-.155,.162,1.679,h);
   soft(side*.956,.634,-.233,.137,.583,1.071,0x373337);
   soft(side*.73,.411,-.207,.473,.117,1.111,0x4a4145);
   part('stone',v,.201,-.217,.412,.326,.922,0x262425);
   part('stone',v,.038,-.217,.458,.077,.982,ink);
   hit(v,-.203,.458,1.067,.459);
   const who=side===1&&occupant;
   const [l,b,t]=p(v,0,-.132),f=a-side*PI/2;
   if(who){
    r.npcAt('bizpod'+j+k,l,b,t,f,k%2?'hiker':'walker',who,'自习的同学','reading');
    Object.assign(r.npc.at(-1),{seated:true,desk:'book',deskTop:.756,bookZ:.566})
   }else{
    const [m,q,n]=p(v,.0,.433);
    r.action(m,q,n,1.55,'自习隔间 '+(A?'I':'II')+' · 入座',()=>{
     Venues.sit(r.v(l,b+1.246,t),f+r.site.angle);
     Object.assign(Venues.seat,{booth:side,desk:'book'});Avatar.boothView()
    },.052,.333)
   }
  }
  const orient=-a,sgn=k%2?1:-1;
  if(k%2===1)soft(u*sgn,.831,.662,.413,1.618,.115,tone);
  else soft(-u+.158,.84,.653,.367,1.637,.123,tone);
  const x=(k%2===1?u:u-.147)*sgn;
  r.graphic('biz-quiet',86,121,(g,w,h)=>{
   g.fillStyle='#ece7dd';g.fillRect(-2,-2,w+4,h+4);
   g.fillStyle='#678069';g.fillRect(1,1,w-2,27);
   g.font='bold 12px Arial';g.textAlign='center';g.fillStyle='#fff';g.fillText('STUDY POD',43,19);
   for(let i=0;i<8;i++){g.fillStyle=i%4?'#878885':'#98686e';g.fillRect(8,38+i*9,i%4===3?42:68,2)}
  },...p(x,1.318,.741),.253,.376,orient);
  r.shade(X,y,Z,w-.035,1.586,.753,.457);
  if(!occupant){
   const pageCol=[0xebe3cb,0xeae2d1];
   for(let side of [-1,1]){
    const v=-.158+.127*side;
    part('stone',0,.764,v,.343,.019,.244,pageCol[side>0?1:0]);
    for(let j=0;j<8;j++)part('stone',-.139+j*.034,.776,v,.004,.004,j%4===3?.128:.197,0x867e72)
   }
   part('stone',.036,.779,.182,.243,.012,.012,0x163a61,.118)
  }
  if(!occupant&&k%2===1)EducationCentre.cup(r,...p(.238,.763,-.537),false)
 }
 function studyOne(r){
  const y=M;
  r.deck=y;
  r.wall(-10.906,13.274,13.723,.198,y,4.138,0xd8d6ce);
  r.wall(-4.177,11.313,.232,3.95,y,4.017,0xd8d6ce);
  r.wall(-17.756,10.164,.19,6.482,y,4.128,0xe7e6df);
  EducationCentre.glazing(r,[[-4.172,5.343],[-4.172,9.395]],y,y+3.943,1.382,0xc1c2ba,null,false);
  r.part('floor',-10.94,y+.008,9.238,13.501,.017,7.874,0x555353);
  r.part('soffit',-10.886,y+3.472,9.227,13.573,.217,7.995,0xb3997d);
  for(let i=0;i<5;i++){
   let x=-5.871-i*2.312;
   booth(r,x,11.282,y,PI,i,0,({1:'Wai',3:'Cheryl'})[i]);
   for(let z of [6.44,9.018,11.698]){
    r.round(x,y+3.36,z,.119,.073,0x624d40);
    r.lamp(x,y+3.317,z,.139,.013,.143,0xffefce)
   }
   r.box(x,y+3.343,7.591,.622,.046,.436,0x575759);
   for(let j=0;j<6;j++)r.box(x,y+3.313,7.428+j*.062,.596,.024,.022,0xbab4a4)
  }
  plant(r,-16.841,y,12.174,1.714,0xc7b699);
  r.box(-17.603,y+1.829,9.183,.178,.56,1.04,0x252323);
  r.print.sign('STUDY PODS   /   I',-17.501,y+1.841,9.166,.979,.413,PI/2,'#303136','#f0e9d6');
  r.box(-5.289,y+1.73,13.147,1.232,.634,.077,0x242424)
 }
 function studyTwo(r){
  const y=levels[3];r.deck=y;
  r.wall(-10.871,-12.723,.145,7.132,y,4.043,0xbcb6aa);
  r.wall(4.132,-13.39,.159,8.762,y,4.043,0xdddcd6);
  r.wall(-5.449,-9.453,10.805,.188,y,4.086,0xded9c8,'limestone');
  r.wall(3.331,-9.446,1.727,.176,y,4.022,0xcfcbbb);
  r.part('soffit',-3.049,y+3.425,-12.635,14.994,.22,6.386,0xe7e5de);
  r.part('floor',-3.417,y+.002,-12.664,14.961,.031,6.323,0x565057);
  // The roller shades hang at slightly different levels and leave a
  // narrow band of daylight between the headrail and the pod backs.
  for(let i=0;i<9;i++){
   let x=-9.751+i*1.592,h=1.204+.279*Math.cos(2.186*i);
   r.part('lamp',x,y+2.186,-15.543,1.612,2.336,.137,0xc6dbe4);
   r.part('fabric',x,y+3.231-h*.5,-15.41,1.526,h,.058,0xcac3ae);
   r.box(x,y+3.253-h,-15.413,1.525,.039,.086,0x6c6e65);
   r.box(x,y+3.278,-15.448,1.557,.083,.117,0x9c9e99)
  }
  for(let i=0;i<5;i++){
   let x=-8.873+2.504*i;
   booth(r,x,-13.862,y,0,i,1,({1:'盈盈',2:'Imran'})[i]);
   for(let z of [-13.736,-11.153]){
    r.round(x,y+3.307,z,.151,.122,0x827e78);
    r.lamp(x,y+3.24,z,.17,.041,.174,0xfff4dd)
   }
  }
  r.print.sign('STUDY PODS   /   II',-1.079,y+1.576,-9.309,1.453,.447,0,'#31333b','#faf2e3');
  r.box(-1.077,y+1.576,-9.365,1.518,.463,.074,ink);
  r.buttonSign('STUDY PODS   /   II','L4    ·    QUIET AREA',1.257,y+2.913,-9.366,2.428,.449);
  r.wall(1.174,-9.453,2.518,.206,y+2.546,1.404,0xeae6db);
  plant(r,3.415,y,-10.198,1.144,0xdee3db)
 }
 function build(s,r){studyOne(r);studyTwo(r)}
 return {build}
})();
