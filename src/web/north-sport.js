'use strict';
// Multi-purpose halls. College Avenue East pair. Court markings and blank
// notice cards are an interpretation, the banners use original artwork.
const NorthSport=(()=>{
 const {white,ivory,linen,clay,grey,steel,coal,navy,walnut,oak,silver,glazing,steps,rail}=CollegeSouth;
 const {cap,rc,at,on}=CollegeNorth;
 const {floor,wall,pier,link,garden,path}=CollegeGarden;
 const {plant,volume,uplight}=CollegeRooms;
 const banner=[
  ['AQUILA','#e8ad3c'],['NOCTUA','#af6297'],['URSA','#57983d'],['LEO','#ce6742'],['DRACO','#4575bf']
 ];
 function pennant(r,x,y,z,i){
  let [name,col]=banner[i];
  r.graphic('rc-house-'+i,127,542,(c,w,h)=>{
   c.save();c.scale(w/127,h/542);
   const g=c.createLinearGradient(0,0,0,389);
   g.addColorStop(0,col);g.addColorStop(.764,'#f7eedc');g.addColorStop(1,'#fff9ed');
   c.fillStyle=g;c.fillRect(0,0,127,542);
   c.fillStyle=col;c.beginPath();c.moveTo(0,370);c.lineTo(127,292);c.lineTo(127,542);c.lineTo(0,542);c.fill();
   c.fillStyle='#292328';c.font='bold 32px Georgia';c.textAlign='center';
   for(let [k,ch]of [...name].entries())c.fillText(ch,63,45+39*k,57);
   c.strokeStyle='#fff6d8';c.lineWidth=2.2;
   for(let j=0;j<9;j++){
    c.beginPath();c.moveTo(j*21-52,549);
    for(let k=0;k<12;k++)c.lineTo(j*19-32+Math.sin(k*.45+i)*41,550-k*15);
    c.stroke()
   }
   c.fillStyle='#fff6e4';c.font='bold 33px Arial';c.fillText('04',66,376,98);
   c.beginPath();c.arc(64,364,36,0,Math.PI*2);c.stroke();c.restore()
  },x,y,z,1.472,5.903,PI/2);
  r.box(x-.084,y+3.013,z,.134,.148,1.788,silver)
 }
 function sportsWall(r,p){
  const {y,d,h,west,east,rc4}=p;
  const bright=0x2049a0,dark=0x10397f,W=east-west,mid=(east+west)*.5;
  for(let j of [-1,1]){
   const x=j>0?east:west;
   r.wall(x,0,.226,2*d-.214,y,h,rc4?0xeeece4:0xf4f4eb);
   const n=rc4?17:15,w=(2*d-.172)/n;
   for(let i=0;i<n;i++){
    let z=(i-(n-1)*.5)*w;
    if(rc4){
     r.box(x-j*.162,y+4.051,z,.147,2.536,w-.009,j<0?dark:bright);
     for(let m=0;m<5;m++){
      const k=(i*7+m*5+i*m*3)%11;
      r.box(x-j*.157,y+5.941+m*1.161,z,.136,1.158,w-.009,k<4?0xecece8:k===10?0x3862ba:bright)
     }
     if(i%3===2){
      r.box(x-j*.259,y+9.26,z,.147,1.739,w*.954,white);
      r.box(x-j*.342,y+9.244,z,.047,1.666,w*.873,0x2e615c)
     }
    }else{
     r.box(x-.176*j,y+2.137,z,.13,4.18,w-.018,0xc39668);
     if(i%4===1)r.box(x-.189*j,y+8.543,z,.129,2.248,w-.057,0x486577)
    }
   }
   if(rc4&&j<0){
    r.wood(x+.244,y+1.497,0,.181,2.974,2*d-.471,0x6a4b39);
    for(let i=0;i<5;i++)pennant(r,x+.774,y+7.225,5.537-i*2.781,i);
    r.print.sign('R C 4',x+.362,y+1.647,0,4.981,1.208,PI/2,'#654435','#ffcd83','HOUSE   FAIR')
   }else{
    r.print.sign(rc4?'RESIDENTIAL COLLEGE 4':'C A P T',x-j*.348,y+5.722,0,9.162,1.981,-j*PI*.5,rc4?'#0d337b':'#822737','#fff1cf','MULTI-PURPOSE SPORTS HALL')
   }
   r.box(x-j*.351,y+10.46,0,.513,.57,d*2-.016,ivory);
   for(let k of [-1,1])r.box(x-j*.334,y+4.81,k*(d-1.055),.481,9.61,.706,white)
  }
  // Acoustic tiles turn the corner and finish above the timber bench line.
  for(let j of [-1,1]){
   const z=j*(d-.251);
   for(let i=0;i<30;i++){
    let x=west+W*(i+.5)/30,w=W/30;
    if(rc4){
     for(let k=0;k<6;k++){
      const b=(i*17+k*13+i*k)%9;
      r.box(x,y+4.417+k*1.086,z,w-.01,1.091,.094,b<3?0xf1f1ee:b<8?bright:dark)
     }
    }else{
     r.box(x,y+4.911,z,w-.019,1.327,.084,0xf2f4ef);
     if(i%3===0)r.box(x,y+8.457,z,w-.19,2.05,.137,0x3b655e);
     if(i%9===0)r.print.sign('CAPT',x,y+6.431,z-j*.099,2.346,.953,j>0?PI:0,'#843532','#ffdfbf')
    }
   }
   for(let k=0;k<6;k++){
    let x=west+W*(k+.081)/6.164;
    r.box(x,y+7.248,z-j*.178,.774,6.532,.532,ivory);
    for(let h of [4.876,6.451,8.023]){
     r.part('disc',x,y+h,z-j*.496,.274,.135,.271,0xb3b3a6,0,PI*.5);
     r.part('disc',x,y+h,z-j*.591,.191,.065,.189,0x848075,0,PI*.5)
    }
   }
  }
 }
 function roof(r,p){
  const {d,y,h,west,east,rc4}=p,H=y+h;
  r.floor(0,0,50.436,2*d+.149,H,.38,0xbdc3bd,'stone');
  for(let i=0;i<24;i++){
   const x=-24.105+i*2.094;
   r.box(x,H+.041,0,.049,.079,d*2+.041,0x899499)
  }
  for(let j of [-1,1]){
   const a=j*25.118;
   r.box(a,H-.179,0,.431,1.194,d*2+.181,ivory);
   r.box(0,H-.183,j*d,50.58,1.221,.411,ivory)
  }
  for(let i=0;i<7;i++){
   let x=lerp(west+.73,east-.73,i/6);
   r.box(x,H-.921,0,.703,1.091,d*2-.197,white);
   for(let j=0;j<5;j++){
    const z=(j-2)*(d*.398);
    r.box(x+.866,H-.396,z,1.48,.161,2.61,clay);
    r.lamp(x+.866,H-.493,z,1.376,.074,2.283,0xffedca)
   }
   for(let j of [-1,1]){
    const z=j*(d-1.316);
    r.box(x,H-1.642,z,.533,.367,.562,coal);
    r.lamp(x,H-1.833,z,.276,.057,.318,0xfff9d7)
   }
  }
  if(!rc4)return;
  const x=west+2.861;
  for(let i of [-1,1])r.box(x,H-1.213+i*.182,0,.106,.09,13.51,steel);
  for(let i=-7;i<=7;i++){
   let z=i*.816;
   r.box(x,H-1.296,z,.131,.642,.082,steel);
   r.part('stone',x,H-1.772,z,.413,.546,.436,coal,0,0,.293);
   r.lamp(x+.042,H-2.025,z,.231,.06,.267,0xffeec3)
  }
 }
 function court(r,p){
  const {west,east,rc4,y,d}=p;
  const ctr=rc4?-1.046:5.348;
  const mark=rc4?0xfde184:0xf9f4e4;
  floor(r,west,east,-d,d,y+.027,0xd6a36a,'wood',.12);
  for(let k=0;k<32;k++)r.wood(ctr,y+.029,(k-15.5)*.504,30.914,.009,.012,0x916242);
  for(let j of [-1,1]){
   const m=ctr+j*14.489;
   r.box(m,y+.038,0,.058,.013,15.174,0xf0eee8);
   r.box(ctr,y+.038,j*7.567,28.964,.015,.049,0xf0eee8);
   // Taped court lines and arcs for school sports.
   for(let k of [-1,1])r.box(m-2.887*j,y+.042,k*2.255,5.813,.013,.049,white);
   r.box(m-5.798*j,y+.044,0,.046,.016,4.521,white);
   for(let i=0;i<22;i++){
    const t=PI*(i+.5)/22;
    r.box(m-j*(5.798+1.827*Math.sin(t)),y+.042,1.817*Math.cos(t),.268,.014,.043,white,-j*t);
    r.box(ctr+j*1.821*Math.sin(t),y+.043,1.822*Math.cos(t),.268,.017,.042,white,j*t)
   }
   const x=ctr+5.214*j;
   for(let k of [-1,1]){
    for(let q of [2.036,5.997,6.717])r.box(x,y+.053,q*k,6.257,.017,.056,mark);
    for(let u of [2.562,3.102])r.box(x+u*k,y+.058,0,.044,.017,13.462,mark);
    r.box(x,y+.063,4.337*k,.043,.018,4.71,mark)
   }
   if(!rc4){
    r.box(x,y+1.598,0,6.174,.051,.043,white);
    for(let k=0;k<12;k++)r.box(x,y+.81+.066*k,0,6.182,.011,.028,0x45565a);
    for(let k=-28;k<=28;k++)r.box(x+k*.108,y+1.179,0,.011,.783,.028,0x3c4747);
    for(let k of [-1,1]){
     r.box(x+k*3.142,y+.854,0,.076,1.645,.074,0x304857);
     r.box(x+k*3.142,y+.137,0,.343,.232,.64,coal)
    }
    r.hit(x,y,0,6.302,1.609,.13)
   }
  }
  r.box(ctr,y+.044,0,.069,.015,15.143,white)
 }
 function bleacher(r,x,y,z,s,n=6){
  for(let i=0;i<3;i++){
   const u=x+i*.881*s,h=(i+1)*.417;
   r.wood(u,y+h*.5,z,.892,h,n*.855,0x90502f);
   r.wood(u,y+h,z,.926,.063,n*.856,0xce9258);
   r.hit(u,y,z,.88,h+.028,n*.855);
   for(let k of [-1,1])r.box(u,y+h*.5,z+k*n*.415,.962,h+.04,.073,steel)
  }
  for(let i=0;i<n;i++){
   let v=z+(i-(n-1)/2)*.849;
   r.action(x-s*.751,y,v,1.182,'坐在场边看台',()=>Venues.sit(r.v(x-s*.242,y+1.229,v),r.site.angle-s*PI*.5),.134,.181)
  }
 }
 function basket(r,x,y,z,a){
  const u=x+a*.827,q=x+a*1.526;
  r.box(x,y+.29,z,1.023,.527,1.275,0x193762);
  r.hit(x,y,z,1.146,2.421,1.355);
  r.beam([x-.124*a,y+.511,z],[u,y+3.781,z],.173,steel);
  r.part('glass',u,y+3.574,z,.053,1.203,1.912,0xc1d8df);
  for(let j of [-1,1]){
   r.box(u,y+3.569+.581*j,z,.098,.079,1.966,white);
   r.box(u,y+3.566,z+.922*j,.095,1.187,.076,white);
   r.box(u,y+3.419+.23*j,z,.086,.051,.652,white);
   r.box(u,y+3.417,z+.291*j,.079,.48,.042,white)
  }
  r.box(u+a*.265,y+3.102,z,.537,.054,.159,0xd37643);
  const X=q-.168*a,pt=(i,h=0,k=.263)=>[X+k*Math.cos(i*PI/8),y+3.098+h,z+k*Math.sin(i*PI/8)];
  for(let i=0;i<16;i++){
   r.beam(pt(i),pt(i+1),.032,0xd66935,'rod');
   r.beam(pt(i),pt(i+3,-.435,.196),.009,white);
   r.beam(pt(i),pt(i-3,-.435,.196),.009,white)
  }
 }
 function fair(r,p){
  const {y,west,d}=p;
  for(let j of [-1,1]){
   const x=west+4.259,z=j*3.973;
   basket(r,west+2.324,y,j*7.393,1);
   r.box(x,y+.421,z,1.033,.763,5.672,0x254e9b);
   r.box(x,y+.841,z,1.146,.089,5.773,ivory);
   r.hit(x,y,z,1.076,.859,5.654);
   r.print.sign(j>0?'HOUSE   FAIR':'WELCOME',x+.531,y+.536,z,3.269,.492,PI*.5,'#254d99','#fae5b9','RC4    /    CLUBS');
   for(let k=-2;k<=2;k++){
    const w=z+k*.938;
    r.box(x-.221,y+1.148,w,.104,.578,.736,0x284990);
    r.box(x-.103,y+1.198,w,.154,.211,.518,k%2?0x98afcb:0xe5c072);
    volume(r,x+.131,y+.893,w,0xecd9b9)
   }
   // Portable net & information panels, leaving a walk-through centre.
   let u=-8.391;
   const v=j*5.393;
   r.box(u,y+1.226,v,.101,1.485,3.96,0x734434);
   for(let k of [-1,1]){
    r.box(u,y+.753,v+k*1.641,.098,1.517,.091,steel);
    r.box(u,y+.064,v+k*1.641,.659,.117,.083,coal);
    r.part('disc',u,y+2.178,v+k*1.664,.189,.223,.184,j>0?0x4b84af:0xd78045)
   }
   r.print.sign(j>0?'INTEREST GROUPS':'RC4   /   SPORTS',u+.061,y+1.537,v,3.861,.754,PI/2,'#764536','#fff7e2','HOUSE FAIR');
   for(let i=-4;i<=4;i++){
    r.box(u+.092,y+.874,v+.397*i,.057,.44,.343,i%2?0xf9efd4:0xdba963);
    for(let k=0;k<4;k++)r.box(u+.132,y+1.011-.039*k,v+.397*i,.021,.019,.241,steel)
   }
   r.hit(u,y,v,.511,1.917,3.994)
  }
  for(let [i,a] of [
   [-16.842,4.106,PI/2,'Nia'],[-16.747,-4.142,PI/2,'Glen'],[-13.724,5.614,-PI/2,'Hua'],
   [-13.826,-2.978,-1.413,'Yee'],[-5.208,-4.341,-1.856,'Rene'],[-6.898,3.933,-1.512,'Ivy'],
   [-10.866,2.247,-1.958,'Arin'],[1.849,-2.981,-.83,'Eli']
  ].entries()){
   r.npcAt('rcfair'+i,a[0],y+.033,a[1],a[2],i%2?'hiker':'walker',a[3],'迎新活动的同学')
  }
  bleacher(r,13.647,y,0,1,12)
 }
 function seminar(r,p){
  const {y,d}=p;
  const end=-16.682;
  r.wall(-24.966,0,.281,2*d,y,3.977,white);
  for(let j of [-1,1]){
   const v=j*1.352;
   r.wall(end,5.387*j,.221,8.073,y,3.936,ivory);
   r.wall(-23.829,v,2.147,.211,y,3.963,white);
   r.wall(-17.844,v,2.354,.211,y,3.902,ivory);
   r.door(-20.834,y,v,2.241,2.764,-j,j<0?'SEMINAR ROOM 1':'SEMINAR ROOM 2','CAPT');
   floor(r,-24.796,end,Math.min(v,j*9.71),Math.max(v,j*9.71),y+.029,j>0?0xaa9f88:0xae9682,'fabric',.046);
   r.wall(-20.667,j*9.546,8.229,.203,y,3.956,ivory);
   r.box(-20.837,y+2.021,j*9.404,5.678,1.916,.096,steel);
   r.box(-20.846,y+2.027,j*9.338,5.592,1.819,.061,0xecf2f0);
   for(let k of [-1,1])for(let b of [0,1]){
    const x=-20.681+2.311*k,z=j*(4.893+2.359*b);
    AcaciaWorkshop.table(r,x,y+.033,z,2.406,.812,linen);
    for(let a of [-1,1])AcaciaWorkshop.seat(r,x+a*.617,y+.038,z-.679*j,-j,'在讨论课上入座',b===1&&a>0)
   }
   uplight(r,-20.655,y,5.38*j,8.122,8.369,3.833);
   r.print.sign('SR   '+(j>0?2:1),-16.557,y+1.894,j*3.973,2.511,1.024,PI*.5,'#7a2f3e','#fff9da','C A P T');
   plant(r,-13.663,y,j*8.569,1.644)
  }
  r.floor(-18.846,0,12.462,2*d,y+4.183,.337,grey,'stone');
  floor(r,-17.971,-12.67,-d-3.521,-d+.038,y+.009,clay);
  r.buttonSign('SEMINAR ROOMS','SR   1     /     SR   2',-14.95,y+3.177,-d-.137,3.239,.618,PI);
  for(let k of [-17.606,-12.94])pier(r,k,y,-d-2.984,3.743,.311);
  r.box(-15.24,y+3.852,-d-1.453,5.391,.307,3.785,ivory)
 }
 function chassis(r,p){
  const {d,y,h,west,east,rc4}=p,H=y+h;
  wall(r,-25.068,25.091,-d+.05,d-.053,y-10.154,9.83,0xcdc4b4);
  floor(r,-25.169,25.128,-d,d,y,clay,'tile',.369);
  if(rc4){
   wall(r,-25.084,west-.107,-d,d,y,h,ivory);
   wall(r,east+.106,25.098,-d,d,y,h,ivory)
  }else{
   wall(r,-25.083,west-.112,-d,d,y+4.201,h-4.148,ivory);
   seminar(r,p)
  }
  const z=p.side*d;
  for(let j of [-1,1]){
   const f=j*d,side=j===p.side,turn=j===1?0:PI;
   if(side){
    wall(r,rc4?-25.171:west,p.gate-2.299,f-.114,f+.136,y,3.867,ivory);
    wall(r,p.gate+2.298,25.161,f-.124,f+.129,y,3.866,ivory);
    wall(r,p.gate-2.36,p.gate+2.359,f-.132,f+.119,y+3.351,.537,ivory);
    r.buttonSign(rc4?'RC4   MPSH':'CAPT   MPSH','MULTI-PURPOSE SPORTS HALL',p.gate,y+3.361,f+j*.24,4.553,.647,turn);
    r.buttonSign(rc4?'RC4   LOBBY':'CAPT   LOBBY','LIFT   /   DINING HALL',p.gate,y+3.31,f-j*.358,4.286,.552,turn+PI)
   }else wall(r,-25.14,25.114,f-.106,f+.164,y,3.862,ivory);
   r.wall(0,f,50.211,.214,y+3.857,h-3.961,ivory);
   for(let i=0;i<15;i++){
    const x=-23.402+i*3.341;
    if(!rc4&&side&&x<west)continue;
    const skip=side&&Math.abs(x-p.gate)<3.789;
    r.box(x,y+8.144,f+j*.211,2.326,3.398,.173,0x557675);
    for(let k=-1;k<=1;k++)r.box(x+k*.77,y+8.149,f+j*.317,.071,3.475,.172,silver);
    for(let k=0;k<2;k++)r.box(x,y+7.474+k*1.411,f+j*.362,2.312,.068,.09,silver);
    if(skip)continue;
    r.wood(x,y+1.874,f+j*.194,3.202,3.489,.118,0xa4805e);
    r.box(x,y+1.948,f+j*.289,2.942,2.688,.116,0x4a655f);
    for(let k of [-1,0,1])r.box(x+.936*k,y+1.95,f+j*.359,.092,2.719,.114,steel);
    r.box(x,y+2.813,f+j*.394,3.039,.097,.108,steel)
   }
   r.box(0,y+4.138,f+j*.247,50.862,.536,1.236,white);
   r.box(0,y+10.021,f+j*.239,50.661,.089,1.176,white);
   for(let i=-2;i<=2;i++){
    r.box(i*9.517,y+7.837,f+j*.244,.487,6.951,.584,ivory)
   }
   r.box(0,H-.778,f+j*.241,50.665,.382,.408,0xfdfdf8);
   const x=j*25.15;
   r.box(x,y+h*.5,0,.261,h-.385,2*d+.182,ivory);
   // End grilles and slim vertical slot windows.
   for(let i=-4;i<=4;i++){
    const v=1.972*i;
    r.box(x+j*.213,y+7.041,v,.191,5.341,1.218,0x536c71);
    for(let k=0;k<11;k++)r.box(x+j*.328,y+4.62+k*.488,v,.352,.114,1.308,silver)
   }
  }
  r.box(p.gate,y+3.772,z,6.137,.306,2.414,ivory);
  if(rc4)floor(r,-1.065,5.225,9.678,11.137,y+.012,clay);
  else floor(r,15.358,20.632,-11.524,-10.183,y+.017,clay);
  sportsWall(r,p);roof(r,p)
 }
 function build(s,rc4){
  on(s);
  const name=rc4?'RC4':'CAPT';
  const p={y:rc4?rc:cap,d:rc4?9.839:10.946,h:11.962,west:rc4?-20.117:-12.791,east:rc4?19.467:24.801,side:rc4?1:-1,gate:rc4?2.036:17.957,rc4};
  const r=new CollegeSouth.Commons(s,name+' · Multi-Purpose Sports Hall',0,0,p.y,57,11.761,29);
  r.viewBounds=[0,p.y+3.916,0,25.266,p.d+.44];
  r.contains=q=>Math.abs(q.z)<p.d&&Math.abs(q.x)<25.1&&q.y>p.y-.26&&q.y<p.y+p.h-.021;
  chassis(r,p);court(r,p);
  if(rc4)fair(r,p);
  else{
   for(let j of [-1,1]){
    bleacher(r,j>0?21.211:-8.853,p.y,0,j,14);
    basket(r,j>0?21.913:-6.539,p.y,-7.592,-j)
   }
  }
  r.finish();return true
 }
 return {build}
})();
