'use strict';
// Poolside walk at NUSS. Pool frame u runs from 0 to 50 m, v from
// -17.5 to 0. Keep the yellow lines, two ladders and the gates clear.
const GuildPoolside=(()=>{
 const {pool,TN:Y}=KentGuild,{q,p,t}=pool;
 const {axis,shellBox:box}=ArtsLink;
 const inox=0x938c80,warm=0xf6edd9,red=0x982733,grey=0x857e70,teak=0x956744,
  stone=0xd2c9b2,rust=0xa05138,greyblue=0x4d6374,paper=0xeae9de;
 function parasol(s,r,x,z,w=1.576,c=red){
  const h=2.176,top=h+.384;
  const a=(i,D,y)=>q(x+D*Math.sin(i*PI/4+.386),Y+y,z+D*Math.cos(i*PI/4+.386));
  const tip=s.v(...q(x,Y+top,z)),hub=q(x,Y+h-.393,z);
  box(s,...q(x,Y+h*.573,z),.065,h*1.139,.065,0x634732,t);
  r.round(...q(x,Y+top+.026,z),.069,.134,teak);
  r.round(...q(x,Y+.062,z),.312,.134,0x635c54);
  r.hit(...q(x,Y,z),.292,top,.292,false,t);
  for(let j=0;j<8;j++){
   const col=j%2?c:c===red?0xae3443:0xb3493a;
   const A=a(j,w,h),B=a(j+1,w,h),R=a(j,w,h-.121),S=a(j+1,w,h-.121);
   s.tops.tri(tip,s.v(...A),s.v(...B),col,undefined,s.i);
   s.tops.quad(s.v(...A),s.v(...B),s.v(...S),s.v(...R),col);
   r.beam(q(x,Y+top-.034,z),A,.018,0xd59f84,'rod');
   r.beam(hub,a(j,w*.644,h+.112),.013,0x847358,'rod')
  }
 }
 function lounge(s,r,u,v,e=1,fabric=greyblue){
  const a=(x,y,z)=>q(u+x,Y+y,v+e*z);
  for(let k of [-1,1]){
   for(let side of [-.627,.611]){
    r.beam(a(k*.312,.018,side*1.107),a(k*.291,.361,side),.026,inox,'rod');
    r.round(...a(k*.314,.035,side*1.107),.044,.06,grey)
   }
   r.beam(a(k*.319,.344,-.337),a(k*.321,.344,1.014),.031,inox,'rod');
   r.beam(a(k*.322,.35,-.297),a(k*.324,.896,-.927),.032,inox,'rod')
  }
  box(s,...a(0,.35,.352),.637,.088,1.333,fabric,t);
  r.part('fabric',...a(0,.624,-.615),.621,.071,.858,fabric,-t,e*.703);
  r.part('fabric',...a(0,.833,-.797),.612,.113,.224,paper,-t,e*.703);
  for(let k=0;k<6;k++)r.box(...a(0,.401,.097+.157*k),.599,.008,.015,0x8aa1aa,-t);
  r.hit(...a(0,.006,.031),.684,.755,1.922,false,t);
  r.action(...a(0,0,.638),1.296,'在池边休息',()=>Venues.sit(r.v(...a(0,1.183,-.064)),t+(e>0?PI:0),true),.267,.027)
 }
 function safety(s,r,u,v,e){
  const a=(x,y,z)=>q(u+x,Y+y,v+e*z),col=0xba4b23;
  const ring=(j,rad,y=1.33,d=.118)=>a(Math.cos(j*PI/12)*rad,y+Math.sin(j*PI/12)*rad,d);
  r.round(...a(0,.777,0),.043,1.537,grey);
  r.box(...a(0,1.759,0),.852,.479,.073,0xb43826,-t);
  r.print.sign('LIFEBUOY',...a(0,1.765,.042),.845,.45,-t+(e===1?0:PI),'#9d3318','#fcf8ed','POOL   /   NUSS');
  for(let j=0;j<24;j++){
   r.beam(ring(j,.357,.966),ring(j+1,.357,.966),.081,j%6<2?paper:col,'rod');
   r.beam(ring(j,.474,.966),ring(j+1,.474,.966),.011,teak,'rod')
  }
  r.hit(...a(0,0,.063),.95,1.62,.267,false,t)
 }
 function planter(s,r,n,u,v,h,w=1.862,lean=.12,tree=true){
  const y=Y+.467;
  r.part('dish',...q(u,Y+.243,v),.565,.511,.565,0xc7bba5);
  r.round(...q(u,y+.066,v),.572,.083,0xe6dfcf);
  r.round(...q(u,y+.112,v),.508,.038,0x51422e);
  r.hit(...q(u,Y,v),.884,h,.882,false,t);
  if(tree)n.palm(...q(u,y+.083,v),h,w,lean);
  for(let j=0;j<6;j++)n.shrub(...q(u+.337*Math.sin(j*PI/3),y+.237,v+.337*Math.cos(j*PI/3)),.281,.254,.257,[0x63913d,0x47783b,0x87a856][j%3],j)
 }
 function ridge(s,r,n){
  // The angular difference with The Ridge makes this walkway narrower
  // at the east end. Staggered furniture keeps both lane ends connected.
  for(let [x,w]of [[-.697,1.217],[6.925,1.472],[15.721,1.451],[35.889,1.394],[45.68,1.37]]){
   parasol(s,r,x,-20.923,w);
   lounge(s,r,x-.876,-20.765);
   lounge(s,r,x+.913,-20.732,1,0x405563)
  }
  for(let [x,h,k]of [[-1.989,5.028,1.311],[4.262,4.057,1.481],[10.52,5.568,2.077],[12.961,8.244,2.364],[20.121,4.263,1.457],[38.422,4.069,1.585],[43.372,6.168,1.628],[48.727,5.458,1.778]]){
   planter(s,r,n,x,-21.401,h,k,-.112+x*.006)
  }
  for(let u of [1.451,18.22,29.984,41.258]){
   const v=-21.843;
   r.round(...q(u,Y+2.153,v),.06,4.318,grey);
   for(let side of [-1,1]){
    const x=u+.37*side;
    r.beam(q(u,Y+4.286,v),q(x,Y+4.573,v),.034,grey,'rod');
    r.box(...q(x,Y+4.566,v),.416,.198,.322,grey,-t);
    r.part('lamp',...q(x,Y+4.452,v),.349,.039,.293,0xffefc4,-t)
   }
  }
  safety(s,r,22.622,-21.802,1);safety(s,r,39.886,-21.661,1);
  const [x,z]=p(25.989,-21.916);
  r.box(x,Y+1.197,z,3.131,.867,.082,0xac9979,-t);
  r.print.sign('THE   RIDGE',...q(25.989,Y+1.197,-21.866),3.124,.855,-t,'#ebdfbf','#604735','NATIONAL  UNIVERSITY  OF  SINGAPORE');
  for(let x of [24.817,27.194])r.round(...q(x,Y+.473,-21.948),.031,.955,inox);
  // Provide a contrasting depth line near the low wall.
  for(let x=1;x<50;x+=4.283)box(s,...q(x,Y+.011,-20.587),.016,.018,3.435,0xad967a,t)
 }
 function end(s,r,n){
  // Preserve 2.4 m along the short edge of the main lap pool.
  for(let h of [1,-1])for(let j=0;j<3;j++){
   const v=-6.147+h*(4.023+2.918*j),u=54.248;
   if(v>3.876||v<-18.411)continue;
   planter(s,r,n,u,v,4.582+Math.cos(v)*.91,1.551,.177);
   r.part('limestone',...q(55.211,Y+.336,v),1.153,.678,2.831,stone,-t);
   for(let k=0;k<4;k++)n.shrub(...q(55.253,Y+.957,v+(k-1.55)*.647),.523,.354,.548,0x457544,-t)
  }
  safety(s,r,55.387,-6.172,1);
  for(let x of [37.718,41.873,44.263,47.352])planter(s,r,n,x,4.019,4.391+1.38*Math.cos(x),1.866,.085);
  for(let x of [25.634,31.856]){
   parasol(s,r,x,4.392,1.656,0xa03233);
   for(let e of [-1,1])lounge(s,r,x+e*.987,4.647,-1,0x8a9ba6)
  }
  for(let x of [22.261,28.855,35.126]){
   planter(s,r,n,x,4.843,x===28.855?7.48:4.775,2.244,.257)
  }
  const x=49.108,z=4.276;
  for(let j=0;j<6;j++)box(s,...q(x,Y+.449,z+j*.077),2.556,.056,.068,teak,t);
  r.box(...q(x,Y+.683,z+.436),2.577,.382,.087,teak,-t);
  for(let d of [-.865,.872])r.box(...q(x+d,Y+.222,z+.197),.104,.432,.469,grey,-t);
  r.hit(...q(x,Y,z+.195),2.446,.778,.496,false,t);
  r.action(...q(x,Y,z+.112),1.49,'在长椅上看泳池',()=>Venues.sit(r.v(...q(x,Y+1.264,z+.197)),t))
 }
 function terrace(s,r,n){
  const wood=0x664c37,steel=0x54524b,chair=0x584636,sand=0xc7b59a;
  // Low timber screens, fan palms and the outdoor café, as viewed
  // from the treadmills in the NUSS clubhouse photo.
  function bed(x,z,w,d,h){
   r.wood(...q(x,Y+h*.5,z),w,h,d,wood,-t);
   box(s,...q(x,Y+h-.056,z),w+.081,.114,d+.084,0x957651,t);
   r.hit(...q(x,Y,z),w,h+.422,d,false,t);
   for(let j=0;j<6;j++){
    let a=(j-2.5)/6;
    n.shrub(...q(x+w*a,Y+h+.161,z+.24*d*Math.sin(j)),w*.188,.345,d*.419,j%2?0x669745:0x476532,-t)
   }
  }
  for(let x of [1.717,7.388,13.235]){
   const z=4.252+.397*Math.sin(x);
   bed(x,z,3.435,1.298,.725);
   n.palm(...q(x,Y+.787,z),x<7?8.332:7.269,2.313,.27*Math.sin(x));
  }
  for(let h of [-1,1])for(let [x,z]of [[2.071,8.752],[7.566,8.117],[12.969,8.708]]){
   const X=x+h*.964;
   if(h>0){
    parasol(s,r,x,z,2.099);
    r.round(...q(x,Y+.771,z),.689,.074,0x7b5a38);
    r.round(...q(x,Y+.371,z),.071,.729,steel);
    r.round(...q(x,Y+.117,z),.325,.126,steel);
    r.hit(...q(x,Y,z),1.196,.798,1.201,false,t)
   }
   for(let sign of [-1,1]){
    const Z=z+sign*.531;
    r.box(...q(X,Y+.475,Z),.497,.071,.509,chair,-t);
    for(let e of [-1,1]){
     for(let d of [-1,1])r.beam(q(X+e*.213,Y+.016,Z+d*.215),q(X+e*.182,Y+.474,Z+d*.197),.021,steel,'rod');
     r.beam(q(X+.206*h,Y+.448,Z+e*.216),q(X+.278*h,Y+.943,Z+e*.214),.023,steel,'rod')
    }
    for(let i=0;i<4;i++)r.box(...q(X+(.245+.007*i)*h,Y+.681+i*.078,Z),.045,.066,.476,chair,-t);
    r.hit(...q(X,Y,Z),.496,.866,.538,false,t);
    r.action(...q(X+h*.182,Y,Z),1.294,'坐在露天茶座',()=>Venues.sit(r.v(...q(X,Y+1.275,Z)),t-h*PI/2),.233,.109)
   }
  }
  for(let [u,v,h,w]of [[-3.577,-2.123,7.88,2.296],[-3.59,-9.933,8.949,2.488],[-3.62,-15.223,5.631,1.972],[-3.52,7.245,5.821,1.775],[16.033,4.973,5.334,1.672],[16.038,11.599,6.742,1.773]]){
   planter(s,r,n,u,v,h,w,.056)
  }
  for(let [x,z]of [[-3.608,8.639],[16.047,6.164],[16.073,10.626]])r.round(...q(x,Y+.733,z),.066,1.46,steel);
  for(let x of [3.658,10.435,16.679]){
   const z=11.139;
   bed(x,z,1.578,1.032,.536)
  }
  const arc=axis(...p(19.7,8.156),...p(19.7,18.544));
  for(let j=0;j<4;j++){
   const X=1.212+j*2.479;
   r.box(...arc.q(X,Y+.368),2.422,.742,1.148,sand,-arc.t);
   r.hit(...arc.q(X,Y),2.422,.741,1.161,false,arc.t);
   for(let k=-2;k<=2;k++)n.shrub(...arc.q(X+k*.452,Y+.928),.393,.35,.604,k%2?0x598435:0x43692f,-arc.t)
  }
  for(let x of [-2.092,5.278,11.912,16.83])for(let k=1;k<5;k++)
   box(s,...q(x+k*.033,Y+.014,7.631),.014,.019,8.944,0x97816e,t)
 }
 function build(s,r){
  const n=courtNursery(s);ridge(s,r,n);end(s,r,n);terrace(s,r,n);n.bind(166)
 }
 return {build,parasol,planter}
})();
