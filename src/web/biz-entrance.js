'use strict';
// Two flights on the main approach. The lower twelve treads wrap around
// the outside corner below the pair of inclined structural members.
const BizEntrance=(()=>{
 const {axis,ground,shellBox:box}=ArtsLink;
 const {F,M}=BusinessSchool;
 const J=F*12/23,B=.013,P=5.847,L=6.054,K=14.261,U=9.918,W=10.397,V=11.234,E=14.776;
 const metal=0xa3a9a9,charcoal=0x393b41,iron=0x6b7378,black=0x292e35,
  grey=0xb6b5af,light=0xf2efe5,tan=0xd1c5b7,slate=0x686b70,silver=0xcfcecb;
 function plate(s,r){
  const apron=[[-4.223,19.788],[-3.871,19.881],[1.769,16.789],[5.326,15.199],[10.836,14.774],
   [16.686,17.035],[19.271,19.243],[20.368,20.859],[28.899,20.24],
   [28.511,6.442],[21.432,5.147],[4.474,5.143],[-3.956,5.143]];
  walkPlate(s,apron,-.684,B,0x52585a,0x777676,0x686868);
  for(let j=0;j<12;j++){
   const x=2.451+.637*j;
   box(s,x,B+.004,10.198,.01,.011,8.249,0x595d60)
  }
  r.part('tile',3.859,B+.001,9.974,6.324,.02,8.844,0x777473);
  for(let j=0;j<7;j++)r.box(10.625+j*.024+.19,B+.008,14.377,.013,.012,.148,slate);
  for(let a of [-1,1]){
   const x=4.673+a*.058;
   r.box(x,B+.02,12.712,.027,.013,.837,iron)
  }
  function run(j,n,lo,hi,l,u,south,north,east,corner){
   const dl=(u-l)/n,dh=(hi-lo)/n;
   const a=l+dl*j,b=l+dl*(j+1),y=lo+dh*(j+1),v=south-(corner?j*dl:0),w=v-(corner?dl:0);
   const col=j%3===1?0x555459:0x505054;
   const vertical=(p,q,ang)=>{
    const len=q-p;
    const face=r0=>ang?[r0,y-.117,v-.121]:[a+.121,y-.117,r0];
    const turn=ang?PI/2:0;
    r.part('granite',...face((q+p)*.5),.242,.217,len,col,turn);
    r.part('granite',...(ang?[(q+p)*.5,y-.083,v+.001]:[a-.001,y-.083,(q+p)*.5]),.014,dh,len,0x48474b,turn);
    r.part('granite',...(ang?[(q+p)*.5,y-.005,v-dl*.5]:[a+dl*.5,y-.005,(q+p)*.5]),dl+.002,.018,len+.001,0x68676b,turn);
    const num=Math.round(len/.897);
    for(let i=0;i<num;i++){
     const k=p+len*(i+.31)/num;
     if(k<q-.09)r.box(...(ang?[k,y-.071,v+.011]:[a-.01,y-.071,k]),.011,dh,.008,0x6c6d71,turn)
    }
   };
   // Single closed tread, including the hipped return on the right.
   const rim=corner?[[a,north],[b,north],[b,w],[east,w],[east,v],[a,v]]:
    [[a,north],[b,north],[b,south],[a,south]];
   s.cap(rim,y,0x55545a);
   vertical(north,v,false);
   box(s,a+.032,y+.002,(north+v)*.5,.051,.018,v-north,0x919193);
   for(let d=north+.287;d<v-.07;d+=.919)r.box((a+b)/2,y+.009,d,dl,.006,.009,0x757477);
   if(corner){
    vertical(b,east,true);
    box(s,(b+east)*.5,y+.002,v-.031,east-b,.018,.05,0x919193);
    for(let d=b+.176;d<east;d+=.914)r.box(d,y+.009,(w+v)*.5,.009,.006,dl,0x737477)
   }
   const span=rim.map(pt=>s.pt(...pt));
   addShape(span,s.base-.316,s.base+y,(x,z)=>{
    let [m,k]=BusinessSchool.point(x,z);
    let t=clamp((corner?Math.min(m-a,v-k):m-a)/dl+.438,0,1);
    return s.base+y-dh*(1-t)
   })
  }
  for(let i=0;i<12;i++)run(i,12,B,J,L,U,K,P,V,true);
  r.floor((U+V)*.5,(W+P)*.5,V-U+.022,W-P+.043,J,J+.547,0x494a50,'granite');
  for(let i=0;i<11;i++)run(i,11,J,F,V,E,W,P,E,false);
  // Complete the outside of the corner with an independent flight.
  const t=(F-J)/11;
  for(let j=0;j<11;j++){
   let x=V+(E-V)*(j+.5)/11,y=J+t*(j+1);
   r.part('granite',x,y*.5-.17,W-.015,(E-V)/11+.002,y+.304,.126,0x4b4d53);
   r.box(x,y-.098,W+.041,.318,.198,.027,0x717275)
  }
  r.wall(V-.029,(W+K)*.5,.068,K-W,-.517,.533,charcoal);
  for(let j=0;j<12;j++){
   let z=K-(j+.5)*(K-W)/12;
   let h=(j+1)*J/12;
   r.part('granite',V-.084,(h-.312)*.5,z,.166,h+.289,(K-W)/12+.004,0x505056)
  }
  const terrace=[[E,4.891],[21.438,4.891],[21.438,W],[E,W]];
  walkPlate(s,terrace,F-.426,F,grey,0x484a4e,0x585959);
  r.part('tile',17.973,F-.004,7.891,6.323,.036,4.898,0x5b5b60);
  r.wall(18.296,(W+5.032)*.5,.448,W-4.947,-.316,F+.239,0xa6a5a0);
  for(let i of [20.391,16.001]){
   r.round(i,1.974,W-.528,.307,4.167,0xafb2b1);
   r.hit(i,-.112,W-.528,.58,F,.587)
  }
 }
 function handrails(s,r){
  const tube=(a,b,w=.05)=>{
   r.beam(a,b,w*.473,0x787b80,'rod');
   if(Math.abs(a[0]-b[0])+Math.abs(a[2]-b[2])>.419)r.beam([a[0],a[1]+w*.368,a[2]],[b[0],b[1]+w*.368,b[2]],w*.137,0xd1d2d3,'rod')
  };
  const run=(z,h,wall=false)=>{
   const p=(x,y)=>[x,y+h,z];
   let v=[p(L-.134,B),p(U,J),p(V,J),p(E+.048,F)];
   for(let j=1;j<v.length;j++)tube(v[j-1],v[j],.068);
   tube(v[3],p(E+.441,F),.067);
   for(let j of [0,2]){
    for(let i=0;i<4;i++){
     const k=(i+.133)/3.28,a=v[j],b=v[j+1];
     const t=lerp(a[0],b[0],k),y=lerp(a[1],b[1],k);
     tube([t,y-.036,z],[t,wall?y-.131:y-h-.092,wall?z-.169:z],wall?.042:.056);
     if(!wall)r.round(t,y-h+.02,z,.049,.044,iron)
    }
   }
   if(!wall){
    r.hit((L+U)/2,.29,z,U-L+.08,J+.643,.054);
    r.hit((U+V)/2,J,z,V-U,.97,.054);
    r.hit((V+E)/2,J,z,E-V+.09,F-J+.902,.055);
    tube(p(L-.137,B),p(L-.134,B-h),.056);
    tube(p(E+.436,F),p(E+.429,F-h),.056)
   }
  };
  run(P+.152,.965,true);run(8.106,.966);
  for(let j=0;j<4;j++){
   let z=lerp(K-.048,W+.043,j/3),y=lerp(B,J,j/3);
   tube([V-.332,y-.026,z],[V-.332,y+.95,z],.061)
  }
  tube([V-.332,B+.96,K],[V-.332,J+.969,W],.069);
  tube([V-.33,J+.97,W],[V,J+.969,W],.068);
  tube([V,J+.969,W],[E,F+.968,W],.069);
  for(let j=0;j<=3;j++){
   let x=lerp(V,E,j/3),y=lerp(J,F,j/3);
   tube([x,y-.041,W],[x,y+.965,W],.058)
  }
  EducationCentre.rail(r,[[E,W],[21.397,W]],F,false,true);
  tube([E,F+.986,W],[21.399,F+.986,W],.061)
 }
 function wallSign(s,r){
  const x0=5.412,x1=14.791,z=P-.031,h=4.008;
  r.wall((x0+x1)/2,z-.304,x1-x0,.557,-.314,h+.173,0xb7ab99);
  for(let j=0;j<8;j++){
   const y=h*(j+.5)/8,w=(x1-x0)/6;
   for(let i=0;i<6;i++){
    r.part('limestone',x0+(i+.5)*w,y,z-.055,w-.006,h/8-.006,.107,
     [0xddd6c7,0xdcd3c0,0xdbd5c8,0xe5dfd3,0xd5ceba][(i+3*j+i*j)%5]);
   }
   r.part('limestone',x0-.044,y,z-.281,.099,h/8-.004,.556,0xddd5c5)
  }
  r.part('limestone',(x0+x1)/2,h-.086,z-.281,x1-x0+.11,.204,.561,0xf1e9d9);
  r.part('limestone',6.482,h-.103,z-.151,1.934,1.177,.317,0xeae6df);
  r.part('limestone',13.689,h-.082,z-.174,2.197,1.232,.348,0xede7df);
  BizType.raised(s,7.598,h,z,0,[['NUS BUSINESS SCHOOL',5.951,.537,-.012,.033,.154],['MOCHTAR RIADY BUILDING',5.797,.353,-.442,.071,.109]]);
  // A small engraved identity plate sits flush to the left of the
  // raised words. It is drawn locally rather than fetching an image.
  r.graphic('mrbplate',356,159,(g,w,h)=>{
   g.fillStyle='#e7e4de';g.fillRect(-2,-2,w+4,h+4);
   g.strokeStyle='#48494c';g.lineWidth=4;
   g.beginPath();g.moveTo(7,39);g.lineTo(59,39);g.bezierCurveTo(60,83,56,94,33,106);g.bezierCurveTo(9,93,7,81,7,39);g.closePath();g.stroke();
   g.fillStyle='#393e43';g.fillRect(6,37,54,19);g.fillRect(10,68,47,6);
   g.fillStyle='#e0ddcf';g.fillRect(17,41,11,10);g.fillRect(38,41,11,10);
   g.fillStyle='#393e43';g.font='bold 46px Arial';g.textAlign='left';g.fillText('NUS',70,77);g.fillText('NUS',194,76);
   g.fillRect(182,39,2,74);g.fillRect(196,81,151,2);g.font='bold 19px Arial';g.fillText('B U S I N E S S',196,102);
   g.font='bold 17px Arial';g.fillText('S C H O O L',237,122);
   g.font='11px Arial';g.fillText('National University',72,93);g.fillText('of Singapore',72,106)
  },6.507,3.993,z+.017,1.76,.838);
  for(let k=0;k<10;k++){
   let u=7.989+k*.584;
   box(s,u,h+.099,z-.017,.034,.087,.139,0x6a7172)
  }
 }
 function envelope(s,r){
  // The dark underside turns inward over the sign. Flush lights and
  // fine acoustic slots lead to the recessed two-storey lobby.
  const lip=[[-3.721,19.239],[6.781,15.895],[10.167,5.447],[-3.721,5.447]];
  walkPlate(s,lip,8.115,8.619,0x687681,0xa5acad,0x3c4147);
  for(let i=0;i<164;i++){
   let z=5.51+i*.082,x=Math.min(10.129-.326*(z-5.54),6.806-(z-15.891)*3.011);
   if(x< -3.656)continue;
   r.box((x-3.709)*.5,8.099,z,x+3.725,.032,.047,0x767b7b)
  }
  for(let x of [-2.15,1.368,4.997,7.721])for(let z of [7.022,10.616,14.226]){
   r.round(x,8.066,z,.157,.091,black);
   r.lamp(x,8.025,z,.119,.031,.115,0xfff3e3)
  }
  const y=F;
  const frame=0xc3cacb;
  for(let [a,b]of [[-3.963,14.387],[17.737,21.343]]){
   EducationCentre.glazing(r,[[a,5.182],[b,5.182]],y,12.813,1.714,frame,null,false);
   CampusWindow.veil(r,a,b,5.246,y,12.786,0,0x93c1d7,.396);
   for(let h of [F+.214,F+2.833,F+4.103,M+1.911,M+3.987]){
    r.box((a+b)/2,h,5.216,b-a+.018,.125,.153,frame)
   }
   for(let h of [M-.437,M-.382])box(s,(a+b)/2,h,5.276,b-a+.014,.411,.29,0x969fa8)
  }
  r.deck=F;r.slider(16.072,5.178,3.31,2.838);
  for(let k of [12.044,14.268,17.887,20.152]){
   let z=5.262;r.box(k,F+2.145,z,.248,4.311,.246,0xabb6ba);
   r.box(k,F+1.455,z+.12,.278,.065,.107,0xec8632)
  }
  for(let z of [5.076,5.298]){
   r.box(16.077,F+2.985,z,3.622,.264,.129,frame);
   r.box(16.077,F+4.186,z,3.621,.778,.112,frame)
  }
  r.part('glass',16.076,F+3.439,5.183,3.36,.817,.047,0x8eb0b8);
  r.box(16.077,F+3.477,5.196,.125,1.166,.317,metal);
  r.buttonSign('BIZ 1   /   ATRIUM','MOCHTAR RIADY BUILDING',16.07,F+3.455,5.415,2.181,.466);
  r.print.sign('EXIT   /   KENT RIDGE DRIVE',16.06,F+3.391,4.983,2.648,.37,PI,'#213741','#f4f3eb');
  // Planted tunnel open on the left of the wall.
  r.box(1.331,3.528,5.112,8.631,.594,.234,0x627579);
  r.box(1.331,3.062,5.152,8.621,.311,.181,0x333b3d);
  r.wall(4.788,5.332,.657,.638,-.441,8.721,0xa1a8a6);
  r.wall(-2.366,6.118,.815,.814,-.237,8.342,metal);
  for(let i=0;i<3;i++){
   let u=-1.339+.931*i;
   r.part('disc',u,.319,5.661,.331,.624,.332,light);
   r.round(u,.617,5.661,.351,.068,grey);
   r.hit(u,0,5.661,.601,.842,.597);
   for(let j=0;j<17;j++){
    let a=j*2.397,k=.58+.895*r.rand(),h=.188+.32*r.rand();
    r.part('soft',u+h*Math.sin(k)*Math.cos(a),.626+h*Math.cos(k),5.663+h*Math.sin(k)*Math.sin(a),
     .109,h+.073,.064,[0x607533,0x496228,0x799a3e][j%3],-a,0,-k)
   }
  }
 }
 function build(s,r){plate(s,r);handrails(s,r);wallSign(s,r);envelope(s,r)}
 return {build}
})();
