'use strict';
// BIZ2 / 5-11. Low, broad classroom with a light wood floor. The
// chevrons, radius desks and two rows of equipment follow the public
// NUS Teaching & Learning Facilities images. Seating plan is approximate.
const BbaClass=(()=>{
 const {V:y,H}=BizTwo;
 const h=H-y-.452,top=y+h,x=65.41,z=-2.071,far=-9.379;
 const {bent,place,projector,diffuser,light,monitor,exit}=SeminarKit;
 const oak=0xd8b792,pale=0xe1c7ab,grey=0x747982,iron=0x34363b,white=0xeeeae2;
 function panels(g,w,h){
  const t=g.createLinearGradient(0,0,0,h);
  t.addColorStop(0,'#a0978d');t.addColorStop(.162,'#d8c8b6');t.addColorStop(.76,'#d5c5b3');t.addColorStop(1,'#b39e88');
  g.fillStyle=t;g.fillRect(-2,-2,w+4,h+4);
  for(let j=0;j<w;j+=3){
   g.fillStyle='rgba(83,59,33,'+(.02+.053*Math.abs(Math.sin(j)))+')';g.fillRect(j,0,1.58,h)
  }
  for(let k of [-1,1]){
   g.save();g.translate(w/2,0);g.scale(k,1);
   g.beginPath();g.moveTo(-.5,-2);g.lineTo(w*.077,-2);g.lineTo(w*.436,h+2);g.lineTo(-.5,h+2);g.closePath();g.clip();
   const s=g.createLinearGradient(0,0,0,h);
   s.addColorStop(0,k===1?'#634b40':'#ac886a');s.addColorStop(.12,k===1?'#946955':'#cba17a');s.addColorStop(1,k===1?'#765346':'#b78d69');
   g.fillStyle=s;g.fillRect(-3,-4,w,h+6);
   for(let j=-w*.5;j<w;j+=2){
    const l=Math.abs(Math.sin(j*4.4));
    g.strokeStyle=j%14===0?'rgba(59,31,18,.36)':'rgba(249,214,174,'+l*.159+')';
    g.beginPath();g.moveTo(j,-2);g.lineTo(j+w*.359,h+2);g.stroke()
   }
   g.restore()
  }
  const bulb=g.createRadialGradient(.5*w,-h*.187,.002,.5*w,-h*.187,h*.716);
  bulb.addColorStop(0,'rgba(255,251,217,.42)');bulb.addColorStop(1,'rgba(255,244,205,0)');
  g.fillStyle=bulb;g.fillRect(-1,-1,w+2,h+2)
 }
 function enclosure(r){
  r.fresh();
  const left=53.937,right=76.883,width=right-left,depth=z-far;
  SeminarKit.roomBounds(r,left,right,far,z,y,top,[-1,1].map(d=>[x+9.768*d-1.174,z,x+9.768*d+1.174,z]));
  r.part('ashFloor',x,y-.018,(z+far)*.5,width,.063,depth,0xc1ab91);
  r.part('stone',x,top+.043,(z+far)*.5,width,.087,depth,0xc9c7be);
  r.wall(x,far,width,.144,y,h,white);
  for(let u of [left,right]){
   r.wall(u,(z+far)*.5,.162,depth,y,h,white);
   r.graphic('biz2-chevron',548,297,panels,u+(u===left?.094:-.094),y+h/2,(z+far)*.5,depth-.09,h,u===left?PI/2:-PI/2)
  }
  for(let i=0;i<4;i++){
   r.graphic('biz2-chevron',548,297,panels,left+(i+.5)*width/4,y+h/2,far+.089,width/4+.012,h,0)
  }

  r.wall(x,z,17.326,.188,y,h,white);
  for(let d of [-1,1]){
   const u=x+9.768*d;
   r.wall(x+11.19*d,z,.59,.188,y,h,white);
   r.wall(u,z,2.263,.192,y+2.353,h-2.27,white);
   for(let k of [-1,1])r.box(u+1.101*k,y+1.174,z,.084,2.347,.237,iron);
   r.box(u,y+2.364,z,2.265,.073,.231,iron);
   exit(r,u,y+2.527,z-.154,PI);
   r.wood(u+.672*d,y+1.171,z-.52,.079,2.264,1.146,oak,.862*d);
   r.box(u+.677*d,y+1.427,z-.51,.084,.825,.278,grey,.862*d);
   r.part('glass',u+.672*d,y+1.41,z-.52,.098,.772,.197,0xa7c3ca,.862*d);
   r.hit(u+.687*d,y,z-.525,.084,2.277,1.119,false,-.862*d);
   r.buttonSign('BIZ2    /    5-11','SEMINAR ROOM',u,y+2.689,z+.148,2.532,.512);
   r.box(u-d*1.347,y+1.266,z-.141,.167,.271,.106,iron);
   r.lamp(u-d*1.347,y+1.266,z-.208,.119,.087,.032,0x83bdc7)
  }
  // Two dark piers sit in recesses between the banks.
  for(let d of [-1,1]){
   const u=x+d*3.592;
   r.wall(u,far+.438,.753,.723,y,h,grey);
   r.box(u,y+.057,far+.444,.784,.124,.764,iron)
  }
  monitor(r,x,y+2.109,far+.112,-1);
  for(let j=0;j<5;j++)for(let i=-6;i<=6;i++){
   const u=x+i*1.744,v=-2.699-j*1.489;
   if((j===1||j===3)&&i%3===0)diffuser(r,u,top-.012,v);
   else if(j!==2||Math.abs(i)!==2)light(r,u,top-.012,v)
  }
 }
 function stage(r){
  r.wood(x,y+.433,z-.136,16.337,.862,.103,pale);
  r.box(x,y+1.757,z-.143,16.361,1.829,.096,grey);
  r.box(x,y+1.759,z-.204,16.231,1.769,.055,0xd6d7d6);
  r.box(x,y+.859,z-.218,16.261,.059,.181,grey);
  for(let j=0;j<4;j++)r.box(x+3.879+j*.221,y+.91,z-.262,.146,.027,.031,[0x883433,iron,0x16477a,grey][j]);
  r.box(x,y+2.827,z-.145,16.513,.267,.184,0xd3cfc2);
  const slides=[];
  for(let d of [-1,1]){
   const u=x+d*3.958;
   r.lamp(u,y+2.687,z-.274,3.078,.055,.049,0xfffcea);
   projector(r,u,top,-6.216,-1);
   r.box(x+d*8.012,y+2.564,z-.304,.208,.479,.24,white);
   r.box(x+d*8.012,y+2.574,z-.441,.186,.443,.046,0xb3b3ad);
   const c=canvas(648,346);
   c.scale(1.5,1.4);HonSeminar.slide(c,432,246,HonBuilding.U,d<0);
   const m=new T.Mesh(new T.PlaneGeometry(3.589,1.735),new T.MeshBasicMaterial({map:texture(c),toneMapped:false}));
   m.position.set(u,y+1.752,z-.244);m.rotation.y=PI;m.visible=false;r.root.add(m);slides.push(m)
  }
  const b=x-1.854,v=-3.029;
  r.wall(b,v,1.837,.63,y,.982,oak,'wood');
  r.wood(b,y+1.009,v,1.944,.057,.73,pale);
  r.box(b,y+1.066,v+.17,.373,.03,.132,iron);
  r.box(b-.183,y+1.182,v-.097,.069,.281,.062,iron);
  r.part('stone',b-.183,y+1.332,v-.123,.58,.332,.067,iron,0,-.237);
  r.part('stone',b+.583,y+1.107,v,.292,.03,.23,grey,0,.343);
  r.beam([b-.761,y+1.041,v],[b-.761,y+1.347,v+.006],.021,iron,'rod');
  r.beam([b-.761,y+1.347,v+.006],[b-.689,y+1.43,v+.149],.022,iron,'rod');
  SeminarKit.chair(r,b-1.472,y+.016,v-.047,1.327,true);
  r.hit(b-1.472,y,v-.043,.427,.871,.473,false,1.327);
  const toggle=()=>{const on=!slides[0].visible;for(let m of slides)m.visible=on;notice(on?'双屏投影已打开 · 咖啡店的排队时间':'投影已关闭 · 已恢复白板')};
  for(let i of [-1,1])r.action(b,y,v+i*.356,1.693,'5-11 · 开关双屏投影',toggle,-.23,.55)
 }
 function desks(r){
  for(let i=0;i<4;i++)for(let j=-1;j<=1;j++){
   const mid=x+j*6.459;
   for(let k=0;k<6;k++){
    const dx=(k-2.5)*.83,u=mid+dx,d=u-x;
    const front=-4.835-i*1.168;
    const v=front+.0102*d*d+.018*dx*dx,t=Math.atan(.0204*d+.036*dx);
    const a=PI+t,span=.835/Math.cos(t);
    const seat=bent(r,u,y+.018,v,a,span,k===0?1:k===5?-1:0);
    const person=i===1&&j===0&&k===3?['Glen','hiker']:i===2&&j===1&&k===2?['Kris','walker']:null;
    if(person||!k||k===5||i===3)place(r,seat,a,'BIZ2 5-11 · '+('ABCD'[i])+(7-k+6*(1-j)-1),'bba511-'+i,person);
    if(k===2&&i===1&&j===1)r.wood(u,y+.814,v,.218,.029,.239,0x325d65,-a);
    r.hit(u,y,v,span,.849,.587,false,a);
    r.hit(...seat,.445,.871,.409,false,a)
   }
  }
 }
 function build(r){
  enclosure(r);stage(r);desks(r)
 }
 return {build}
})();
