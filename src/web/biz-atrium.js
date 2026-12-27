'use strict';
// The tall opening in BIZ1 has three roof lights. On the bottom two levels
// the main stair and the study cubicles share the south gallery. The upper
// flights turn out over the atrium, leaving the ground floor clear for tables.
const BizAtrium=(()=>{
 const {levels,F,M,H,R,hall}=BusinessSchool;
 const {axis,shellBox:box}=ArtsLink;
 const {steps,rail,glazing}=EducationCentre;
 const west=-17.642,east=18.164,north=-5.954,south=5.163;
 const chalk=0xedece5,brass=0x998264,taupe=0xb4aea4,stone=0x92908f,smoke=0x444345,
  seal=0x78786e,wood=0xad8869,glass=0xa8c2c9,navy=0x243343,light=0xfff5d6;
 function canopy(s,r){
  // Raised zinc curbs surround each of the three glazed wells.
  const x0=west,x1=east,z0=north,z1=south,cz=-.497;
  const b=R+.469;
  function stoneRoof(l,u,f,t){
   if(u<=l)return;
   s.box((l+u)/2,R-.238,(f+t)/2,u-l,.464,t-f,0xbdbab2);
   r.part('wood',(l+u)/2,R-.644,(f+t)/2,u-l,.46,t-f,0x9b836f)
  }
  stoneRoof(x0,x1,z0,cz-2.669);
  stoneRoof(x0,x1,cz+2.669,z1);
  let u=x0;
  for(let cx of [-11.287,.315,11.917]){
   const l=cx-3.651,v=cx+3.651;
   stoneRoof(u,l,cz-2.671,cz+2.671);u=v;
   for(const i of [-1,1]){
    box(s,cx,b-.519,cz+i*2.678,7.467,1.076,.271,0xc4caca);
    box(s,cx,b+.07,cz+i*2.677,7.621,.107,.37,0xb5b9b9);
    box(s,cx+i*3.672,b-.519,cz,.262,1.073,5.221,0xc0c8c9);
    box(s,cx+i*3.673,b+.078,cz,.408,.108,5.433,0xbdc4c4);
    for(let j=0;j<3;j++)r.box(cx,R-.829,cz+i*(2.939+.179*j),7.525,.102,.034,0x594537)
   }
   r.part('glass',cx,b,cz,7.24,.081,5.346,0xa9c2cb);
   r.hit(cx,b-.084,cz,7.35,.136,5.472,true);
   for(let j=0;j<=6;j++){
    const x=l+j*(v-l)/6;
    box(s,x,b+.034,cz,.09,.126,5.44,0xdadfdb);
    if(!(j%2)){
     box(s,x,b-.303,cz,.137,.536,5.436,0xc2c8c9);
     box(s,x,b-.588,cz,.28,.057,5.449,0xe8e9e3)
    }
   }
   for(let j=1;j<4;j++)box(s,cx,b+.029,cz-2.627+1.317*j,7.367,.084,.097,0xd6dce3);
   r.lamp(cx,b-.162,cz-2.5,7.121,.035,.039,light);
   r.lamp(cx,b-.162,cz+2.5,7.121,.035,.039,light)
  }
  stoneRoof(u,x1,cz-2.672,cz+2.672);
  // Shallow pitched table arrays leave a central path and service access.
  for(const [x,z,w,d,m,n]of [
   [-16.606,12.073,24.022,4.211,16,3],[10.779,10.918,26.798,3.827,17,3],
   [-1.142,-10.645,33.064,4.283,20,3],[-28.117,2.614,9.589,8.379,6,6],
   [26.79,-.494,11.711,8.321,7,6],[36.138,1.353,4.06,6.995,3,5]
  ]){
   const w0=w/m,d0=d/n;
   for(let j=0;j<n;j++){
    const u=z-d/2+(j+.5)*d0;
    box(s,x,R+.275,u,w+.053,.133,d0-.072,0xbfc1b9);
    for(let i=0;i<m;i++){
     const v=x-w/2+(i+.5)*w0;
     const t=(i+j*7)%5;
     const col=[0x354759,0x323f50,0x26374a,0x354455,0x2e4052][t];
     const m=(w0-.054)/2,l=(d0-.058)/2;
     s.tops.quad(s.v(v-m,R+.461,u-l),s.v(v-m,R+.367,u+l),s.v(v+m,R+.367,u+l),s.v(v+m,R+.461,u-l),col,1,1,s.i)
    }
   }
   for(let i=0;i<=m;i+=2)box(s,x-w*.5+w*i/m,R+.188,z,.128,.352,d-.374,0x828b8c);
   r.hit(x,R,z,w,.49,d,true)
  }
  // Roof access rooms and paired fan housings at the rear.
  for(let [x,z]of [[-23.061,-7.511],[21.132,-10.207]]){
   s.block(x,z,6.581,5.654,R,2.479,0,0xabaead,0xb2b0a7);
   box(s,x,R+2.54,z,6.79,.139,5.804,0xd2d2c6);
   for(const v of [-1,1]){
    box(s,x+v*1.568,R+1.29,z+2.837,2.293,1.261,.05,0x393e43);
    for(let j=0;j<8;j++)box(s,x+v*1.568,R+.721+j*.157,z+2.911,2.31,.066,.13,0x7f898d);
    const X=x+v*1.455;
    r.part('disc',X,R+2.982,z,1.105,.785,1.105,0xb5b8b7);
    r.part('disc',X,R+3.368,z,.944,.049,.944,0x32383a);
    for(let j=0;j<8;j++)r.box(X,R+3.411,z,1.987,.051,.042,0x80898f,PI*j/8);
    r.round(X,R+3.492,z,.261,.153,0x919698)
   }
  }
 }
 // Each return follows the same structural lines. The white fascias,
 // ventilation slots, dark ceiling and glass balustrade are separate.
 function edge(r,x,z,u,v,y,duct=false,guard=true,d=2.359){
  const {w,t,p,q}=axis(x,z,u,v);
  if(w<.071)return;
  const put=(i,h,j,l,k,f,c,type='stone')=>r.part(type,...q(i,h,j),l,k,f,c,-t);
  if(guard)rail(r,[[x,z],[u,v]],y);
  const fascia=duct?1.327:.938;
  put(w/2,y-fascia*.5,.006,w+.027,fascia,.189,chalk);
  put(w/2,y-.023,.077,w+.029,.049,.114,0xcac7bc);
  put(w/2,y-fascia+.028,.093,w+.033,.046,.063,taupe);
  put(w/2,y-.047,-d*.5,w+.024,.091,d,0x878383,'granite');
  put(w/2,y-fascia+.273,-d*.5,w+.025,.435,d,0x97816b,'wood');
  r.hit(...q(w/2,y-fascia+.065,-.141),w+.011,fascia-.134,.319,false,t);
  const n=Math.max(1,Math.round(w/2.574));
  for(let j=0;j<n;j++){
   const e=(j+.5)*w/n;
   put(e,y-fascia+.024,-.849,.276,.124,.276,0x74695b);
   put(e,y-fascia-.046,-.849,.189,.031,.189,light,'lamp');
   if(duct){
    const l=Math.min(1.864,w/n-.209);
    put(e,y-.683,.11,l,.322,.048,0x757a76);
    for(let i=0;i<5;i++)put(e,y-.796+i*.057,.142,l+.012,.023,.047,0xbabcb7)
   }
  }
 }
 function posts(s,r){
  const xs=[-17.674,-10.512,-3.351,3.818,10.987,18.154];
  for(const z of [north,south])for(let x of xs){
   if(z===south&&x===-3.351)x=-3.584;
   const c=z<0?.173:-.136,v=z+c;
   r.wall(x,v,.679,.572,F-.053,R-F-.309,0xdeddd5);
   for(let j=0;j<6;j++){
    let y=levels[j];
    r.box(x,y+.093,v,.703,.203,.594,0xb5b1a6);
    for(let k of [-1,1])r.box(x+.298*k,y+H*.5,v+(z<0?.286:-.286),.011,H,.031,0xbdbeb9);
    if(j<=2){
     let d=z<0?1:-1;
     r.box(x,y+2.631,v+d*.392,.243,.441,.201,0xc1bfb5);
     r.lamp(x,y+2.858,v+d*.419,.235,.034,.143,light);
     r.lamp(x,y+2.414,v+d*.419,.235,.022,.133,light)
    }
   }
   r.shade(x,F,v,.652,.555,.941,.416)
  }
  for(let j=1;j<=5;j++){
   const y=levels[j];
   const row=(a,b)=>edge(r,a,north,b,north,y,j===1,true,j<=1?2.591:2.943);
   if(j===1){row(west,2.377);edge(r,2.377,north,11.046,north,y,true,true,.223);row(11.046,east)}
   else if(j===3){row(west,-15.758);row(-13.425,14.196);row(16.652,east)}
   else if(j===5){row(west,11.048);row(13.456,east)}
   else row(west,east);
   for(let [x,z,d,w]of [[west,south,-1,4.576],[east,north,1,5.238]]){
    const t=d<0?north:south;
    edge(r,x,z,x,t,y,j===1,true,w)
   }
   const inner=(x,u)=>edge(r,u,south,x,south,y,false,true,3.82);
   if(j===1){
    inner(west,-6.152);
    edge(r,-3.952,2.412,-6.164,2.412,y,false,true,2.776);
    // Opening directly into the first bay of study cubicles.
   }else if(j===2){
    inner(west,-15.781);inner(-13.388,east)
   }else if(j===4){inner(west,11.034);inner(16.582,east)}
   else inner(west,east)
  }
 }
 function stairs(s,r){
  function tread(j,x,z,u,v,w,n){
   const l=levels[j],h=levels[j+1],A=axis(x,z,u,v);
   steps(r,x,z,u,v,l,h,w,n,true,0x5f6063);
   const {t,q}=A;
   const L=Math.hypot(A.w,h-l),a=Math.atan2(h-l,A.w);
   r.part('metal',...q(A.w*.5,(l+h)*.5-.303),L+.15,.314,w+.058,0xbcc1c4,-t,0,a);
   r.part('stone',...q(A.w*.5,(l+h)*.5-.477),L+.044,.07,w-.111,0x858b8f,-t,0,a);
   for(const k of [-1,1]){
    const d=k*(w/2-.024);
    r.part('glass',...q(A.w*.5,(l+h)*.5+.484,d),L-.107,.793,.029,0xb5cccc,-t,0,a);
    r.part('metal',...q(A.w*.5,(l+h)*.5+.045,d),L+.062,.117,.095,0xc5c5c5,-t,0,a);
    r.beam(q(0,l+1.06,d),q(A.w,h+1.06,d),.041,0xc7caca,'rod');
    for(let i=0;i<n;i++){
     const y=lerp(l,h,(i+1)/n);
     r.box(...q(A.w*(i+.5)/n,y+.003,d-k*.119),A.w/n-.039,.013,.126,0xccbba3,-t)
    }
   }
   for(let j=0;j<14;j++){
    const f=j/14,y=lerp(l,h,f);
    r.hit(...q((j+.5)*A.w/14,y-.443),A.w/14+.018,.377,w,false,t)
   }
  }
  const landing=(l,u,z,Z,y)=>{
   r.floor((l+u)/2,(z+Z)/2,u-l,Z-z,y,.397,0x797b7d,'granite');
   r.box((l+u)/2,y-.453,(z+Z)/2,u-l+.048,.148,Z-z+.021,0xa5a6a4)
  };
  tread(0,4.663,3.677,-3.971,3.677,2.261,27);
  landing(-6.167,-3.947,2.435,5.189,M);
  tread(1,-6.152,3.677,-13.361,3.677,2.272,26);
  landing(-16.339,-13.322,2.426,5.203,levels[2]);
  rail(r,[[-16.281,5.112],[-16.281,2.56],[-15.708,2.56]],levels[2]);
  tread(2,-14.595,2.449,-14.595,-5.988,2.255,26);
  tread(3,15.412,-5.986,15.412,2.511,2.276,26);
  landing(11.054,16.644,2.449,5.203,levels[4]);
  rail(r,[[11.104,2.523],[11.104,5.077]],levels[4]);
  rail(r,[[16.585,2.523],[16.585,5.075]],levels[4]);
  rail(r,[[13.384,2.49],[14.34,2.49]],levels[4]);
  tread(4,12.252,2.467,12.252,-5.988,2.287,26)
 }
 function lifts(s,r){
  const x=-21.894,z=.124;
  const floors=[
   ['中庭 · 正门','Atrium · The Spread · BIZCareers'],
   ['校史长廊 · 研讨教室 · 连桥','Heritage Wall · Seminar 2-4 · Library'],
   ['模拟交易室','Trading lab'],
   ['彩色自习隔间 · 校友楼天桥','Study Pods II · Alumni House link'],
   ['上层回廊','Upper corridor'],
   ['顶层回廊','Upper gallery']
  ];
  const ys=levels.slice(0,-1),tag=ys.map((v,i)=>'L'+(i+1));
  new GalleryLift(r,x,z,-PI/2,'BIZ1',tag,ys,ys.map(()=>2.684),ys.map(()=>0),floors);
  // The companion lift remains accessible from every gallery.
  new GalleryLift(r,x,z-3.977,-PI/2,'MRB',tag,ys,ys.map(()=>2.538),ys.map(()=>0),floors);
  for(let y of ys){
   let h=y===F?M-F:H;
   r.wall(x-.128,-1.786,.284,8.315,y+3.319,h-3.325,0xb3b2a5);
   r.wall(x-.078,3.619,.297,3.099,y,h-.396,0xb9b7aa);
   r.box(x+.086,y+2.323,3.518,.148,.946,1.801,0x181c20);
   r.buttonSign('NUS BUSINESS SCHOOL','MOCHTAR RIADY BUILDING',x+.178,y+2.315,3.532,1.804,.773,PI/2);
   r.part('soffit',x+2.077,y+h-1.076,-.419,4.259,.179,11.069,0xb49573);
   for(let i=0;i<4;i++){
    const u=-4.662+2.859*i;
    r.round(x+1.492,y+h-1.198,u,.145,.122,0x625950);
    r.lamp(x+1.492,y+h-1.27,u,.197,.033,.198,light)
   }
  }
  r.floor(-20.967,-.379,2.083,11.123,F,.404,0x6e6b67,'floor');
  r.box(-19.832,F+.001,-.36,4.188,.027,11.193,0x696568);
  for(let z of [north,south]){
   r.wall(-19.866,z+.038,4.169,.209,F,4.392,0xbfbfb6);
   r.shade(-19.711,F,z,3.821,.119,.853,.546)
  }
  // Full-height shaft wraps. Door planes face east.
  for(let z of [-5.989,2.134])r.wall(-23.547,z,3.454,.215,F-.159,R-F,0xa5a59e);
  r.wall(-25.181,-1.908,.166,8.134,F-.185,R-F,0xb9b9b2)
 }
 function build(s,r,form){
  canopy(s,r);posts(s,r);stairs(s,r);lifts(s,r)
 }
 return {build,west,east,north,south}
})();
