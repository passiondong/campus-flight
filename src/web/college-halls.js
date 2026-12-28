'use strict';
// Two neighbouring multipurpose buildings, in different configurations.
// Tembusu is set for a forum. Chua Thian Poh Hall has sports markings.
const CollegeHalls=(()=>{
 const {ivory,white,linen,clay,steel,grey,silver,walnut,coal,oak,teal,navy,J,U,glazing,steps,rail,edges}=CollegeSouth;
 const {floor,wall,pier,garden,sign,path}=CollegeGarden,{volume,plant,schoolArt}=CollegeRooms;
 const wood=0xaf7c53,scarlet=0x8f2434;
 function building(s,r,y,h,x,z,ac){
  const b=y+h;
  floor(r,-x,x,-z,z,y,ac?0xd6b17e:0xce9965,'wood',.337);
  wall(r,-x+.168,x-.168,-z+.166,z-.166,y-7.26,6.935,0xaca59b);
  floor(r,-x-.226,x+.226,-z-.214,z+.217,b,0xd7d5cc,'stone',.58);
  for(let i=-1;i<=1;i+=2){
   // End walls, eaves and slim turquoise panels. The slatted
   // overhang reads as a continuous frame from the footpath.
   for(let j of [-1,1]){
    if(!ac&&i<0||ac&&i>0){
     const w=(x-2.292)*.5;
     wall(r,j*(w+2.291)-w,j*(w+2.291)+w,z*i-.124,z*i+.124,y,4.711,ivory);
     if(j>0)wall(r,-x,x,z*i-.124,z*i+.124,y+4.713,h-4.713,ivory)
    }else if(j<0)wall(r,-x,x,z*i-.124,z*i+.124,y,h,ivory)
   }
   wall(r,i*x-.128,i*x+.128,-z,z,y,h,ivory);
   for(let face=0;face<2;face++){
    const d=face?z:x,x1=face?x:z;
    const q=(u,V,v,w,H,D,col)=>{
     const px=i*(x1+v);
     if(face)r.box(px,V,u,D,H,w,col);else r.box(u,V,px,w,H,D,col)
    };
    for(let j=-4;j<5;j++){
     const v=j*(d-1.849)*.25;
     const high=j%3===0,lower=high?.495:1.463;
     if(!face&&Math.abs(v)<3.464&&(i<0&&!ac||i>0&&ac))continue;
     q(v,y+h/2,.179,1.411,h-lower, .088,0x40575c);
     for(let k=0;k<4;k++){
      q(v,y+lower*.5+(k+.5)*(h-lower)*.25,.232,1.32,(h-lower)*.24,.045,(k+j)%2?0x4d8082:0x518387);
      q(v,y+lower*.5+k*(h-lower)*.25,.273,1.42,.077,.125,steel)
     }
     for(let k of [-1,1]){
      q(v+k*.801,y+h*.5,.34,.196,h,.542,white);
      q(v+k*.818,b-.242,.692,.104,.36,1.36,grey)
     }
    }
    for(let j=0;j<44;j++)q(d*(2*j-43)/44,b-.039,.574,.086,.094,1.449,grey)
   }
   r.box(x*i,b+.132,0,.384,.73,2*z+.506,white);r.box(0,b+.168,z*i,2*x+.254,.755,.39,white);
   // Interior acoustic strips, crest banners and uplights.
   for(let k=-4;k<5;k++){
    const u=z*.212*k;
    r.wood(i*(x-.193),y+1.186,u,.181,2.36,z*.21,walnut);
    r.box(i*(x-.251),y+4.242,u,.177,3.742,z*.209,ac?(k%2?0xeee4ce:0xe1d6c2):k%2?0x3c3836:0x433b38);
    r.box(i*(x-.197),y+6.421,u,.199,.674,z*.207,0xb0a596);
    if(k%2===0)r.box(i*(x-.278),y+4.332,u,.301,8.544,.169,white)
   }
   for(let j=-4;j<=4;j++)r.box(x*i*.84,b-.216,z*j*.217,.153,.412,.133,steel)
  }
  // The venue facing the Tembusu entrance is rotated independently
  // of the attached learn lobe.
  const side=ac?1:-1,d=z*side;
  r.door(0,y,d,2.763,3.003,side,ac?'CHUA THIAN POH HALL':'TEMBUSU COLLEGE','MULTI-PURPOSE HALL');
  r.box(0,y+4.311,d,4.63,.799,.218,0xcec9c1);
  r.box(0,y+4.521,d+side*1.702,11.304,.284,3.879,white);
  r.print.sign(ac?'Chua Thian Poh Hall':'Tembusu College',0,y+5.871,d+.184*side,8.727,1.222,ac?0:PI,'#ecedeb','#2e313a','MULTI-PURPOSE HALL');
  for(let j of [-1,1]){
   pier(r,j*5.317,y,d+3.291*side,4.632,.389);
   plant(r,j*3.584,y,d-side*1.481,2.117);
   r.lamp(j*2.816,y+4.369,d+side*1.56,1.272,.076,.225)
  }
  for(let i=-3;i<=3;i++){
   const u=i*x*.273;
   r.box(u,b-.918,0,.231,.776,z*2,0x625956);
   for(let j=-2;j<=2;j++){
    r.box(u,b-1.44,j*z*.379,.852,.277,1.451,0x22292b);
    r.lamp(u,b-1.597,j*z*.379,.806,.085,1.338,0xffebbb)
   }
  }
  for(let i=-3;i<=3;i++){
   const v=z*.266*i;
   r.box(0,b-.891,v,2*x,.241,.169,0x6c6562)
  }
  // Pale roof, dark little plant bays and downpipes.
  s.block(0,0,2*x+.147,2*z+.253,b-.164,.466,0,grey,0xa8aba5);
  for(let i of [-1,1]){
   s.block(7.987*i,-.681,5.481,7.037,b+.301,.849,0,grey,0xa6a8a2);
   for(let j=-4;j<=4;j++)r.box(7.987*i,b+1.173,-.681+.697*j,5.163,.108,.392,0x727673)
  }
 }
 function lampFrame(r,y,z){
  for(let i=-4;i<=4;i++){
   const x=1.67*i;
   r.part('rod',x,y+6.514,z,.124,.51,.124,0x1f2528,0,0,i*.048);
   r.part('disc',x,y+6.256,z,.113,.014,.113,0xffd975)
  }
  r.box(0,y+6.796,z,16.772,.223,.138,steel)
 }
 function forum(s,r){
  const y=J,x=12.862,z=14.027;building(s,r,y,12.319,x,z,false);
  // This site uses the short dimension as +X, so the door faces -Z.
  floor(r,-x+.46,x-.46,9.181,13.946,y+.676,0x594234,'wood',.676);
  steps(r,-.017,7.623,-.017,9.211,y+.019,y+.688,3.618,4,false,0x865c44);
  r.box(0,y+4.12,13.449,23.991,7.897,.547,0x362a27);
  for(let i=0;i<89;i++)r.wood(-11.64+i*.265,y+4.085,13.149,.171,7.895,.14,0x744534);
  TembusuForum.arrange(r);
  lampFrame(r,y+1.884,9.73);
  for(let i of [-1,1]){
   r.wood(i*6.016,y+1.282,10.267,1.06,1.224,.896,walnut);
   r.hit(i*6.016,y+.676,10.267,1.04,1.25,.922);
   r.print.sign('TEMBUSU',i*6.016,y+1.453,9.806,.81,.516,PI,'#323348','#fffddb','COLLEGE');
   r.beam([i*6.016,y+1.88,10.131],[i*5.96,y+2.184,10.523],.022,coal,'rod')
  }
  for(let row=0;row<12;row++)for(let side of [-1,1]){
   const v=5.228-row*1.127;
   for(let j=0;j<11;j++){
    const u=side*(1.597+j*.817);
    TembusuForum.row(r,u,y,v,row,side,j)
   }
   r.hit(side*5.728,y,v,8.757,.765,.441);
   for(let i of [0,10]){
    const u=side*(1.597+i*.817);
    r.action(u+(i?1:-1)*side*.452,y,v,1.108,'论坛入座　'+String(row+1)+' 排',()=>Venues.sit(r.v(u,y+1.226,v),r.site.angle+PI),.24,.441)
   }
  }
  floor(r,-10.943,10.984,-18.943,-14.014,y,clay,'frWalk',.324);
  wall(r,-10.932,10.943,-18.827,-14.011,y-6.1,5.768,0xc4bfb2);
  for(let i of [-1,1]){
   rail(r,[[9.614*i,-18.58],[3.381*i,-18.58]],y);
   garden(r,8.184*i,y,-16.862,4.198,1.793,.442,1)
  }
  const h=height(...s.pt(0,-31.833));
  steps(r,0,-31.833,0,-18.853,h+.035,y,6.221,29,true,0xb99376);
  for(let i of [-1,1]){
   r.beam([3.243*i,h+.048,-31.834],[3.243*i,y+.041,-18.827],.241,ivory);
   for(let k=0;k<9;k++){
    let v=-31.833+(k+.5)*1.434,H=lerp(h,y,(k+.55)/9);
    r.box(3.22*i,H-2.771,v,.31,5.743,1.478,0xcac4ba);
    r.hit(3.22*i,H-2.771,v,.31,2.782,1.465)
   }
  }
  const q=height(...s.pt(-5.953,-32.74));
  sign(r,-6.191,q+.139,-32.23,PI,'Tembusu College','MULTI-PURPOSE HALL',5.224)
 }
 function sports(s,r){
  const y=U,z=13.784,x=14.778;building(s,r,y,8.403,x,z,true);
  floor(r,-10.963,10.963,13.724,18.461,y,linen,'frWalk',.344);
  wall(r,-10.937,10.936,13.801,18.361,y-5.1,4.762,clay);
  for(let a of [-1,1]){
   garden(r,8.194*a,y,16.352,3.907,2.674,.379);
   if(a<0){
    r.box(0,y+2.451,-12.848,28.63,4.963,.42,0x624634);
    r.box(0,y+3.686,-12.618,28.231,1.773,.186,0x634439);
    r.hit(0,y,-12.64,28.34,4.885,.33)
   }else{
    for(let j of [-1,1]){
     r.wood(j*8.832,y+2.416,12.885,10.788,4.773,.203,0x724e39);
     r.hit(j*8.832,y,12.885,10.768,4.763,.202)
    }
   }
  }
  r.box(0,y+3.587,-12.527,26.768,1.998,.191,0x9f826a);
  r.print.sign('ACACIA COLLEGE',0,y+3.618,-12.413,6.752,1.746,0,'#253450','#fff1da','CHUA THIAN POH HALL');
  // Two taped courts, folding bleachers and tournament benches.
  for(let k of [-1,1]){
   const u=k*5.117;
   for(let i of [-1,1]){
    for(let v of [2.091,6.058,6.729])r.box(u,y+.012,v*i,6.44,.021,.046,white);
    for(let w of [2.527,3.201])r.box(u+i*w,y+.017,0,.048,.02,13.417,white);
    r.box(u,y+.019,i*4.316,.046,.022,4.781,white);
    r.box(u+i*3.231,y+.766,0,.057,1.553,.058,0x254d52);
    r.box(u+i*3.242,y+.075,0,.358,.159,.477,0x293e40)
   }
   for(let n=0;n<=10;n++)r.box(u,y+1.546-.081*n,0,6.391,n?.008:.034,.011,n?0x646a64:white);
   for(let n=0;n<=48;n++)r.box(u-3.213+n*.134,y+1.146,0,.009,.812,.013,0x465051);
   r.hit(u,y,0,6.587,1.539,.169);
   for(let n=0;n<3;n++){
    const w=k*(11.33+n*.886);
    r.wood(w,y+.214*(n+1),0,.891,.428*(n+1),16.713,0xa96d3d);
    r.hit(w,y,0,.891,.428*(n+1),16.713);
    r.wood(w,y+.438*(n+1),0,.891,.046,16.758,oak)
   }
   for(let n=-3;n<=3;n++){
    r.action(k*10.308,y,n*2.222,1.416,'坐上场边木台',()=>Venues.sit(r.v(k*11.069,y+1.209,n*2.222),r.site.angle-k*PI/2))
   }
  }
 }
 function build(s,ac=false){
  s.base=0;
  const y=ac?U:J;
  const r=new CollegeSouth.Commons(s,ac?'Acacia · Chua Thian Poh Hall':'Tembusu · Multi-Purpose Hall',0,0,y,38,4.126,42);
  r.contains=p=>p.y>y-.25&&p.y<y+(ac?8.22:11.87)&&Math.abs(p.x)<(ac?14.821:12.928)&&Math.abs(p.z)<14.145;
  if(ac)sports(s,r);else forum(s,r);
  r.finish();return true
 }
 return {build}
})();
