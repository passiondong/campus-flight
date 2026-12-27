'use strict';
// Tiled rotunda in The Terrace, under the large light on the COM2 side.
// Separate curved leaves, not a crossed pair of transparent planes.
const TerraceTree=(()=>{
 const X=-39.234,Z=29.496,F=8.63,L=15.515,R=17.325;
 const at=(a,d,y)=>[X+d*Math.cos(a),y,Z+d*Math.sin(a)];
 function crown(s,r){
  const g=new Batch(),light=[0x567444,0x467638,0x416736,0x405e2a,0x254626,0x3a592e],dark=[0x29442a,0x344d25,0x284925,0x213f23,0x2f461e];
  let seed=48398;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  function leaf(x,y,z,a,size,pitch){
   const c=Math.cos(a),m=Math.sin(a),step=size*.76;
   const pt=(f,k)=>{
    const w=size*k,d=step*f;
    return s.v(x+d*c-w*m,y+size*(.27*Math.sin(f*PI)+f*pitch+.275*Math.abs(k)),z+d*m+w*c)
   };
   let V=[pt(0,0),pt(.42,0),pt(.75,0),pt(1,0)];
   for(let k of [-1,1]){
    const A=pt(.31,.167*k),B=pt(.667,.219*k),C=pt(.829,.163*k),col=(k>0?light:dark)[Math.floor(rand()*5)];
    g.tri(V[0],V[1],A,col);g.tri(V[1],B,A,col);g.tri(V[1],V[2],B,col);g.tri(V[2],C,B,col);g.tri(V[2],V[3],C,col)
   }
  }
  for(let j=0;j<18;j++){
   let a=j*2.389,c=Math.cos(a),m=Math.sin(a),h=1.096+.192*j,u=.832+.669*rand()-.278*j/18;
   let from=[X,F+h-.096,Z],fork=[X+c*u*.628,F+h+.317,Z+m*u*.627];
   r.beam(from,fork,.047,0x604833);
   for(let i=0;i<3;i++){
    let t=a+.46*(i-1),x=X+Math.cos(t)*u,z=Z+Math.sin(t)*u,y=F+h+.474+rand()*.51;
    r.beam(fork,[x,y,z],.026,0x5c4e30);
    for(let k=0;k<13;k++){
     const p=y+.033*k,A=t+k*2.376;
     leaf(x+Math.cos(A)*.124,p,z+Math.sin(A)*.135,A,.283+rand()*.425,.193+k*.046-.663*rand())
    }
    leaf(x,y+.44,z,t+.165,.583,.668)
   }
  }
  for(let i=0;i<77;i++)leaf(X+(rand()-.5)*.784,F+4.639+rand()*.754,Z+(rand()-.5)*.74,rand()*tau,.435+rand()*.317,.286);
  let o=g.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x081206}),true,true);
  o.name='COM3 · tree under the oculus';
  for(let [h,d]of [[2.158,.118],[3.802,.079],[4.792,.054]])r.round(X,F+h-.83,Z,d,1.844,0x4f3927);
  r.round(X,F+.716,Z,.132,1.433,0x514432);
  r.hit(X,F,Z,.386,4.835,.394);
  r.shade(X,F,Z,.676,.622,.873,1.163);
  r.box(X,F+.034,Z,.852,.066,.873,0x392c21);
  for(let j of [-1,1]){
   r.box(X+.473*j,F+.038,Z,.085,.075,1.037,0x78746d);
   r.box(X,F+.038,Z+.473*j,.838,.075,.076,0x78746d)
  }
 }
 function roundel(s,r){
  // Clip each checker tile to the rim and keep the grout continuous.
  const rad=6.641,w=.618,bias=.346;
  for(let i=-11;i<=11;i++)for(let j=-11;j<=11;j++){
   if(Math.hypot(i,j)*w>rad+.261)continue;
   const v=(u,t)=>{
    let x=w*i+u*(w-.006)/2,z=w*j+t*(w-.006)/2,a=Math.min(1,rad/(.0001+Math.hypot(x,z)));
    return s.v(X+a*(x*Math.cos(bias)-z*Math.sin(bias)),F+.026,Z+a*(z*Math.cos(bias)+x*Math.sin(bias)))
   };
   const tone=(i+j)%2?0xf2eddf:(i%2?0x738481:0xc4c0b2);
   s.tops.quad(v(-1,1),v(1,1),v(1,-1),v(-1,-1),tone,1,1,s.i)
  }
  s.band(X,Z,rad-.032,rad+.032,F+.027,F+.027,0xaa997b,64);
  // Recessed circular soffit, full-height piers, junction ring and
  // pendant fittings. The light well is open as far as the glass roof.
  const lid=[[-51.63,17.257],[-43.381,11.294],[-19.413,10.207],[-12.534,16],
    [-23.686,29.354],[-30.489,47.395],[-51.678,47.494]];
  seaPlate(s,[lid,s.ring(X,Z,5.055,64)],L,L+.276,0xe5e5e1,0xc0bfb8,0xf4f2eb,false);
  s.band(X,Z,5.045,5.124,L-.044,R-.542,0xf1f0e8,64);
  for(let j=0;j<64;j++){
   let a=j*tau/64,b=a+tau/64;
   s.tops.quad(s.v(...at(a,5.047,L-.065)),s.v(...at(a,7.168,L-.065)),s.v(...at(b,7.168,L-.065)),s.v(...at(b,5.047,L-.065)),[0x965e3d,0x986643,0x955f3e,0x996040][j%4],1,1,s.i)
  }
  s.band(X,Z,7.147,7.172,L-.079,L+.034,0x704d35,64);
  for(let i=0;i<6;i++){
   const a=.119+i*PI/3,point=(d,h)=>at(a,d,F+h),[x,,z]=point(6.023,0);
   r.round(x,(L+F)*.5,z,.417,L-F,0xd6d4ca);
   r.hit(x,F,z,.785,L-F,.785);
   r.shade(x,F,z,.882,.873,.638,.786);
   r.round(x,F+.195,z,.426,.386,0xe3dfd9);
   for(let k of [-1,1]){
    let p=a+k*.311;const [u,,v]=at(p,6.143,L);
    r.round(u,L-.319,v,.116,.571,0xc5bba3);r.lamp(u,L-.616,v,.156,.031,.157)
   }
  }
  for(let j=0;j<23;j++){
   const a=j*2.397,d=7.73+r.rand()*2.841,[x,,z]=at(a,d,L),h=.121+(j%5)*.476;
   if(x>-26||z>41.932||x< -51.281)continue;
   r.round(x,L-h*.5,z,.012,h+.061,0xb1aba2);
   r.round(x,L-h-.104,z,.109,.262,0xe5e4dc);
   r.lamp(x,L-h-.244,z,.162,.036,.164,0xffe9c1)
  }
  crown(s,r)
 }
 return {roundel}
})();
