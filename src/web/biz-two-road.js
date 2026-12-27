'use strict';
// Through Business Link. Keep three playable car lines and the two
// covered kerbs separate. Paint a low refuge at the road centre so
// the steering model can still cross the crown in a tight turn.
const BbaRoad=(()=>{
 const {M,F,L,U,V,H,T:roof,road,uv}=BizTwo;
 const {shellBox:box,ground,axis}=ArtsLink;
 const white=0xf1efe7,cream=0xe5dfd8,iron=0x363a3a,dark=0x2d3031,slate=0x656864,
  silver=0x8f9599,zinc=0x84888a,rail=0x656963,amber=0xe7b428,yellow=0xeec63c,blue=0x213956;
 function ramp(s,r,x,z,X,Z,y,b,width,tint=0xc3bfb2){
  const a=axis(x,z,X,Z),{q,t,w}=a,n=Math.max(1,Math.ceil(w/.892));
  for(let j=0;j<n;j++){
   const k=(j+.5)/n,h=lerp(y,b,k);
   r.hit(...q(w*k,Math.min(y,b)-.445),w/n+.033,.441+Math.abs(y-b),width,(u,v)=>{
    const [m,p]=uv(u,v);
    return s.base+lerp(y,b,clamp(((m-x)*a.c+(p-z)*a.s)/w,0,1))
   },t);
   box(s,...q(w*k,h-.232),w/n+.025,.429,width,tint,t)
  }
  r.part('tile',...q(w/2,(y+b)/2-.043),Math.hypot(w,b-y)+.019,.089,width,tint,-t,0,Math.atan2(b-y,w))
 }
 function lane(s,r){
  const t=-Math.atan(.08339),c=road(.216);
  for(let k of [-1,1]){
   const x=road(0)+k*(k>0?6.71:6.964);
   const a=axis(x-.831,-9.997,x+.866,10.388);
   for(let [l,v]of [[0,8.163],[11.849,a.w]]){
    const m=(l+v)*.5,h=M-.298;
    box(s,...a.q(m,h*.5),v-l,h,.253,white,a.t);
    r.hit(...a.q(m,0),v-l,h,.278,false,a.t);
    r.box(...a.q(m,.132),v-l,.284,.32,slate,-a.t);
    r.box(...a.q(m,h-.414,-k*.135),v-l,.442,.039,0xc4bcab,-a.t)
   }
   box(s,x,3.346,.072,.278,.711,3.892,white,t);
   r.print.sign('BIZ2    /    1',x-k*.166,3.317,.044,3.194,.551,-k*PI/2-t,'#223956','#f9f7e6');
   for(let [z,d]of [[-5.845,8.31],[5.934,8.879]]){
    const u=road(z)+k*5.638;
    r.part('tile',u,-.173,z,3.073,.342,d,0xc0b5a2,-t);
    r.hit(u,-.351,z,3.096,.359,d+.015,true,t);
    r.box(road(z)+k*4.126,-.238,z,.134,.436,d,white,-t)
   }
   r.part('tile',c+6.184*k,-.174,-.098,2.009,.344,3.24,0xc0b5a2,-t);
   r.hit(c+6.184*k,-.351,-.098,2.018,.359,3.275,true,t);
   for(let v of [-9.582,-5.765,5.612,9.955]){
    const u=road(v)+k*5.961;
    r.wall(u,v,.59,.61,-.178,M,cream);
    r.box(u,.221,v,.646,.459,.653,silver);
    r.box(u,M-.547,v,.841,.478,.947,white);
    for(let f of [-1,1])for(let i=-1;i<=1;i++){
     r.box(u+i*.174,.731,v+f*.331,.132,.487,.033,i===0?iron:amber,0,0,-k*.292)
    }
   }
   for(let v of [-8.291,-3.951,.181,4.653,8.927]){
    const a=road(v)+k*2.517;
    box(s,a,M-.334,v,.734,.126,.407,rail,t);
    r.lamp(a,M-.407,v,.689,.033,.337,0xfff4d9,-t)
   }
   ramp(s,r,c+k*5.171,-.127,c+k*3.627,-.127,.009,-.387,3.255);
   // Flush transverse strips and a curbside reflective marker.
   for(let v of [-9.867,10.191]){
    const x=road(v)+k*4.257,y=ground(s,x,v);
    r.part('stone',x,y+.236,v,.583,.467,1.267,0xddb343,-t);
    for(let i=-1;i<=1;i++)r.box(x+i*.165,y+.238,v+.62*Math.sign(v),.079,.468,.066,iron,-t,0,k*.275)
   }
  }
  for(let i=0;i<10;i++){
   const z=-9.218+i*2.1;
   if(Math.abs(z)<1.831)continue;
   const x=road(z),y=ground(s,x,z);
   r.box(x,y+.095,z,.353,.159,1.972,0xcbc3a5,-t);
   for(let j=0;j<8;j++){
    const v=z-.884+j*.251;
    r.box(road(v),ground(s,road(v),v)+.171,v,.355,.023,.227,j%2?yellow:dark,-t)
   }
  }
  for(let z of [-9.588,-4.737,4.757,9.944]){
   const x=road(z);
   box(s,x,M-.367,z,13.394,.285,.383,white,t);
   if(Math.abs(z)>8){
    r.box(x,M-.623,z,2.873,.405,.115,iron,-t);
    for(let j=-8;j<=8;j++)r.box(x+j*.16,M-.599,z-.014*j,.088,.411,.145,amber,-t,0,.292)
   }
  }
  // Short inside walks from the two bus platforms and CP11A.
  for(let k of [-1,1]){
   const x=road(-10)+k*5.454,z=-18.991;
   const u=road(z)+k*5.472;
   ramp(s,r,x,-9.916,u,z,.011,ground(s,u,z)+.128,2.876);
   for(let j=1;j<=7;j++){
    const v=lerp(-9.916,z,j/7),f=road(v)+k*6.782,y=ground(s,f,v);
    r.round(f,y+.538,v,.034,1.071,rail);
    if(j<7){
     const v1=lerp(-9.916,z,(j+1)/7),u1=road(v1)+k*6.782;
     r.beam([f,y+1.073,v],[u1,ground(s,u1,v1)+1.073,v1],.059,silver)
    }
   }
  }
  r.floor(30.629,11.586,12.912,2.507,.014,.482,0xb7b3a7,'tile');
  r.floor(24.093,11.624,5.174,2.699,.011,.456,0xbbad9c,'tile');
  r.floor(46.433,11.537,3.442,2.321,.011,.324,0xbfb7a7,'tile');
  for(let i=0;i<11;i++){
   const x=22.282+i*.398;
   r.box(x,.024,10.501,.049,.024,.753,0xb09672)
  }
 }
 function bench(r,x,y,z,k,guest){
  // Three slats and the cantilevered tubular supports on the wall side.
  for(let i=0;i<3;i++)r.box(x+(i-1)*.153*k,y+.443,z,.138,.062,3.456,0x9c8e74);
  for(let a of [-1,1]){
   const u=x+k*.181,v=z+1.184*a;
   r.box(u,y+.218,v,.096,.448,.086,silver);
   r.box(x,y+.385,v,.54,.079,.08,slate);
   r.beam([u,y+.431,v],[u-.442*k,y+.664,v],.032,silver);
   r.box(x,y+.662,v,.441,.045,.053,rail)
  }
  r.hit(x,y,z,.473,.698,3.453);
  for(let d of [-1,0,1]){
   const v=z+d*1.043;
   if(guest&&d===0){
    r.npcAt(k>0?'bbtowest':'bbtoeast',x,y-.027,v,-k*PI/2,k>0?'walker':'hiker',k<0?'Kai':'Alia','候车的学生','reading');
    Object.assign(r.npc.at(-1),{seated:true,sofa:true,desk:false,shadowHeight:.036});
    continue
   }
   r.action(x-k*.359,y,v,1.337,'在车站坐下',()=>Venues.sit(r.v(x,y+1.236,v),r.site.angle-k*PI/2,true),.147,.294);
   r.actions.at(-1).bySeat=true
  }
 }
 function sign(r,x,y,z,k,stop){
  const a=k<0?PI/2:-PI/2,col=0x17436d;
  r.round(x,y+1.602,z,.048,3.183,rail);
  r.box(x,y+2.221,z,.119,.953,2.795,col);
  r.print.sign(stop,x-k*.078,y+2.212,z,2.763,.939,a,'#193c65','#fffdeb','NUS  /  BUSINESS LINK');
  r.print.sign(stop,x+k*.078,y+2.212,z,2.76,.934,a+PI,'#193c65','#fffdeb','NUS  /  BUSINESS LINK');
  r.box(x,y+1.353,z,.183,.628,.646,iron);
  r.print.sign('NUS',x-k*.104,y+1.354,z,.621,.599,a,'#f4f0db','#193c65','CAMPUS SHUTTLE');
  r.hit(x,y,z,.212,2.138,.212)
 }
 function stop(s,r,k){
  const near=k<0,first=10.479,last=near?31.782:49.198,count=near?5:9;
  const step=(last-first)/count;
  const cx=z=>near?34.852+.082*(z-first):46.411+(z-first)*.079-Math.max(0,z-31.993)*.1751;
  const grade=z=>near?lerp(.037,-.216,clamp((z-22.14)/9.641,0,1)):
   z<21.9?lerp(.018,.638,(z-first)/11.421):lerp(.638,-.173,(z-21.9)/(last-21.9));
  const seatZ=near?16.928:37.967;
  for(let i=0;i<=count;i++){
   const z=first+i*step,y=grade(z),x=cx(z);
   const u=x+k*1.367;
   r.round(u,y+1.516,z,.093,3.075,0x67766f);
   r.hit(u,y,z,.199,2.969,.199);
   r.round(u,y+.197,z,.156,.438,silver);
   r.beam([u,y+2.394,z],[u-k*1.721,y+3.15,z],.116,silver);
   r.beam([x-2.008*k,y+2.975,z],[x-.561*k,y+3.308,z],.121,silver);
   r.beam([x+2.091*k,y+3.047,z],[x-.562*k,y+3.306,z],.126,silver);
   if(i===count)continue;
   const v=z+step,b=grade(v),m=z+step*.5,f=cx(m),h=(y+b)*.5,t=-Math.atan2(cx(v)-x,step);
   ramp(s,r,x,z,cx(v),v,y,b,3.714,0xc1b8aa);
   box(s,f+k*1.728,h+.017,m,.298,.193,step+.122,0xb2afa7,t);
   if(k>0){
    const wall=f+k*1.973;
    r.part('granite',wall,h+.538,m,.362,4.557,step+.086,0xaaa69d,-t);
    r.box(wall,h+2.827,m,.438,.074,step+.105,white,-t);
    r.hit(wall,h-.824,m,.341,3.651,step+.08,false,t);
    r.box(wall-.211,h+1.534,m,.017,.018,step-.059,slate,-t);
    for(let j=-1;j<=1;j++)r.box(wall-.2+.079*j,h+1.42,m+j, .043,2.853,.011,0x817b74)
   }
   const arch=u=>.279-.064*(u+.329)**2;
   for(let j=0;j<6;j++){
    const d=-2.23+j*.746,e=d+.746,g=(d+e)*.5;
    const dh=arch(e)-arch(d),a=arch(g),p=f+g*k;
    r.part('stone',p,h+3.014+a,m,.754,.114,step+.128,j%2?0xd0d2c7:0xcdcfc5,-t,-Math.atan2(b-y,step),k*Math.atan2(dh,.746));
    if(j===0||j===5){
     const band=j===0?d:e;
     r.beam([x+band*k,y+3.036+arch(band),z],[cx(v)+band*k,b+3.036+arch(band),v],.157,0xb4bab8)
    }
   }
   if(i%2===1)r.lamp(f,h+3.135,m,.201,.079,1.085,0xfff6e1,-t);
   if(i===0||i===count-1)r.box(f,h+.016,m,3.451,.026,.064,amber,-t)
  }
  sign(r,cx(near?13.667:41.729)+k*1.137,grade(near?13.667:41.729),near?13.667:41.729,k,near?'BIZ2':'OPP HSSML');
  for(let z of [seatZ,seatZ-4.281*k])bench(r,cx(z)+k*1.193,grade(z),z,k,z===seatZ-4.281*k);
  const v=near?25.387:44.813,y=grade(v),u=cx(v)+k*1.131;
  for(let i=0;i<3;i++){
   const z=v+.602*i;
   const c=[0x788afa,0xe3a732,0x466454][i];
   r.box(u,y+.493,z,.511,.914,.54,c);
   r.box(u,y+.968,z,.556,.118,.58,iron);
   r.box(u-k*.262,y+.819,z,.041,.113,.354,dark);
   r.hit(u,y,z,.523,1.041,.561)
  }
 }
 function build(s,r){
  lane(s,r);stop(s,r,-1);stop(s,r,1)
 }
 return {build,lane,stop,ramp}
})();
