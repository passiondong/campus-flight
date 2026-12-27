'use strict';
// Unit yaw follows the player's convention: zero looks toward -Z.
// Timber ledges are segmented into chords. The stepped
// side aisles have two half steps per bleacher rather than one big one.
const ScienceLecture=(()=>{
 const graphite=0x34363b,black=0x232327,alloy=0x939491,walnut=0x98674a;
 function axis(x,y,z,a){
  const c=Math.cos(a),s=Math.sin(a);
  return (u,v,w)=>[x+c*u-s*w,y+v,z+s*u+c*w]
 }
 function tread(r,x,y,z,a,width,deep,rise,c,tactile=false,k='carpet'){
  r.part(k,x,y-rise*.5-.014,z,width+.041,rise+.027,deep+.026,c,-a);
  r.hit(x,y-rise-.077,z,width+.049,rise+.077,deep+.042,true,a);
  if(tactile){
   const pt=axis(x,y,z,a);
   r.box(...pt(0,-.021,-deep*.5),width+.038,.071,.062,graphite,-a);
   r.box(...pt(0,.014,-deep*.5+.047),width-.038,.009,.037,alloy,-a);
   r.part('lamp',...pt(-.32*width,-.068,-deep*.5-.016),.126,.027,.054,0xffc76e,-a)
  }
 }
 function seat(r,number,idx,i,x,y,z,a,tone,space,out,desk=true){
  const p=axis(x,y,z,a),turn=-a;
  const q=(k,u,v,w,width,h,d,c,tip=0)=>r.part(k,...p(u,v,w),width,h,d,c,turn,tip);
  const lt31=number!==27;
  if(number===27){
   // Paired side cheeks in bent maple, with a graphite folding tablet.
   // The upholstered insert sits in front of the timber frame.
   q('wood',0,.723,.239,space*.938,.627,.083,0xe5c995,.085);
   q('mould',0,.711,.135,space*.846,.58,.838,tone);
   q('felt',0,.446,-.031,space*.831,.102,.439,tone,-.061);
   q('stone',0,.379,-.032,space*.857,.069,.437,black);
   for(let d of [-1,1]){
    const u=d*space*.446;
    q('wood',u,.396,-.011,.049,.507,.488,0xe4c796,.058);
    q('stone',u,.147,-.122,.055,.281,.197,black);
    q('stone',u,.419,-.286,.047,.488,.118,black,.034);
    q('wood',u,.671,-.027,.056,.042,.513,0xf3d5a4)
   }
   if(out)q('stone',out*space*.488,.516,.021,.012,.077,.106,0x565452);
   const open=!out&&(idx*13+i*7+Math.floor(Math.abs(x*3)))%7===1;
   if(open){
    q('stone',-.066,.689,-.297,.362,.032,.259,0x49484a);
    q('stone',-.218,.637,-.276,.052,.128,.134,black)
   }else q('stone',-.229,.322,-.091,.039,.451,.239,0x302e2d)
  }else{
   q('mould',0,.721,.179,space*.896,.641,1,tone);
   q('felt',0,.453,-.03,space*.803,.122,.393,lt31?tone:0x64473b,-.092);
   q('stone',0,.346,-.024,space*.821,.079,.447,graphite);
   q('stone',0,.198,.062,.096,.317,.124,black);
   q('stone',0,.062,.065,.296,.054,.271,graphite);
   if(!lt31)q('wood',0,.702,.226,space*.852,.492,.056,0xc6a37b,.071);
   for(let j of out<0?[-1,1]:[1]){
    q('stone',j*space*.492,.499,.058,.051,.395,.308,graphite);
    q('stone',j*space*.492,.691,-.023,.077,.062,.402,0x484743)
   }
  }
  if(desk){
   q('wood',0,.751,-.451,space+.007,.057,.333,lt31?0xb78854:0xc19b6c);
   q('stone',0,.565,-.562,space+.007,.346,.058,lt31?0xb69165:0x463932);
   if(i%2===0)q('stone',.187,.354,-.54,.053,.692,.078,graphite)
  }
  if(out){
   q('stone',out*.484*space,.536,.023,.031,.14,.135,0xc59858);
   const row=String.fromCharCode(idx+65),title='LT'+number+' · 入座  '+row+' 排';
   r.action(...p(out*space*.809,0,.047),1.176,title,()=>{
    const [u,v,w]=p(0,1.248,.008),t=r.projectorAt;
    const dist=Math.hypot(u-t[0],w-t[2]);
    Venues.sit(r.v(u,v,w),r.site.angle+Math.atan2(t[0]-u,w-t[2]),true);
    Object.assign(Venues.seat,{theatre:true,lectureRoom:number});
    pitch=Math.atan2(t[1]-v,dist)
   },-.116,.35)
  }else if((idx*29+i*13+Number((x*2.138).toFixed(0)))%11<=(number===31?1:0)){
   r.crowd.push([...p(0,.014,.014),-1,(idx+i)%4,-a+PI]);
   if(desk){
    q('stone',.006,.793,-.437,.315,.02,.221,0xf1eddc);
    q('stone',-.089,.809,-.445,.015,.012,.194,0x41566c)
   }
  }
  r['lecture'+number]++
 }
 function stack(r,x,y,z,a,screenW,screenH,number){
  const p=axis(x,y,z,a);
  const t=r.projectorAt=[x,y,z];
  const slab=(u,v,w,W,h,d,c=black)=>r.box(...p(u,v,w),W,h,d,c,-a);
  slab(0,0,-.087,screenW+.36,screenH+.34,.171);
  slab(0,0,.013,screenW+.056,screenH+.058,.042,0xdcdedb);
  slab(0,screenH*.5+.183,0,screenW+.62,.157,.289,0x585b61);
  for(let i of [-1,1]){
   for(let j=0;j<3;j++){
    slab(i*(screenW/2+1.23),screenH*.419-j*.494,.317,.713,.479,.712);
    slab(i*(screenW/2+1.23),screenH*.419-j*.494,.68,.651,.421,.038,0x383b3d)
   }
  }
  return t
 }
 function podium(r,x,y,z,a){
  const p=axis(x,y,z,a);
  const q=(u,v,w,W,h,d,c,k='stone',tip=0)=>r.part(k,...p(u,v,w),W,h,d,c,-a,tip);
  q(0,.511,0,1.863,1.011,.863,walnut,'wood');
  q(0,.16,.351,1.808,.31,.267,graphite);
  q(0,1.035,0,2.146,.113,1.022,black);
  q(.277,1.319,.174,.617,.417,.047,black,'stone',-.183);
  q(.277,1.327,.132,.557,.365,.014,0x5d889c,'stone',-.183);
  q(.271,1.113,-.228,.494,.026,.192,graphite);
  q(-.555,1.108,.014,.184,.027,.147,alloy);
  r.beam(p(-.553,1.101,.091),p(-.553,1.584,-.027),.019,black);
  r.beam(p(-.553,1.584,-.027),p(-.553,1.649,-.311),.026,black);
  q(-.554,1.648,-.309,.073,.067,.122,black);
  r.hit(x,y,z,1.973,1.117,.968,false,a)
 }
 return {axis,tread,seat,stack,podium}
})();
