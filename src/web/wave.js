'use strict';
// The Wave. Seven timber arches share a column-free 72 m span. Envelope
// height is an estimate fitted to the published oblique views, not a survey.
function waveProfile(x){
 const a=Math.abs(x);
 return a<32?18.64-.0062*x*x:10.194+.021*(a-42)**2
}
function gymTimberRoof(s){
 const iron=0x777d80,silver=0xd2d4d5,timber=0xcf934f,lacquer=0xbe8552;
 const piece=(a,b,z,y,w,h,col)=>{
  let l=waveProfile(a)-y,r=waveProfile(b)-y;
  const angle=Math.atan2(r-l,b-a);
  let p=([x,t,u])=>s.v((a+b)*.5+x*Math.cos(angle)-t*Math.sin(angle),(l+r)*.5+x*Math.sin(angle)+t*Math.cos(angle),z+u);
  let length=Math.hypot(b-a,r-l)*.5+.021;
  const face=i=>[[-length,-h*.5,i*w*.5],[length,-h*.5,i*w*.5],[length,h*.5,i*w*.5],[-length,h*.5,i*w*.5]].map(p);
  let A=face(-1),B=face(1);
  s.tops.quad(...A,col,1,1,s.i);s.tops.quad(...B,col,1,1,s.i);
  for(let i=0;i<4;i++)s.tops.quad(A[i],A[(i+1)%4],B[(i+1)%4],B[i],col,1,1,s.i)
 };
 // Zinc skin including both upturned lips, timber soffit and laminated beams.
 for(let i=0;i<48;i++){
  const a=-48+i*2,b=a+2;
  const v=(t,z,k=0)=>s.v(t,waveProfile(t)+k,z);
  s.tops.quad(v(a,-21.47),v(a,21.47),v(b,21.47),v(b,-21.47),0xbcbdb9,1,1,s.i);
  s.tops.quad(v(a,-21.47,-.47),v(a,21.47,-.47),v(b,21.47,-.47),v(b,-21.47,-.47),Math.abs(a+1)<34?0xc5beb1:0xe3b779,1,1,s.i);
  const lo=Math.min(waveProfile(a),waveProfile(b)),hi=Math.max(waveProfile(a),waveProfile(b));
  recordPrism(s,rectangle(a+1,0,2.03,42.93),lo-.53,hi+.076);
  for(let j=-3;j<=3;j++){
   piece(a,b,6.55*j,1.03,.43,1.22,timber);
   recordPrism(s,rectangle(a+1,6.55*j,2.03,.44),lo-1.66,hi-.48)
  }
  for(let j of [-1,1])piece(a,b,21.44*j,.47,.21,.96,lacquer);
  for(let j=-20;j<=20;j++)s.tops.quad(v(a,j+.02,.039),v(b,j+.02,.039),v(b,j+.09,.039),v(a,j+.09,.039),0x858c90,1,1,s.i)
 }
 for(let dir of [-1,1]){
  s.box(dir*47.96,waveProfile(48)-.22,0,.3,.56,43.03,timber);
  // Each pair of tilted posts meets a shared footing outside the hall.
  for(let j=-3;j<=3;j++){
   const z=j*6.55;
   let a=[dir*39.25,-.5,z];
   for(let end of [31.71,45.87]){
    let b=[dir*end,waveProfile(end)-1.41,z];
    brace(s,a,b,.287,silver,8);
    brace(s,b,[dir*(end+(end<34?.56:-.56)),waveProfile(end)-1.01,z],.344,iron,7);
    for(let r=0;r<8;r++){
     const t=(r+.5)/8;
     recordPrism(s,rectangle(lerp(a[0],b[0],t),z,1.22,.5),lerp(a[1],b[1],r/8),lerp(a[1],b[1],(r+1)/8))
    }
   }
   s.box(a[0],.11,z,1.01,1.42,.99,iron);
   s.box(a[0],.77,z,.81,.15,.8,0x878684)
  }
 }
 // Suspended light tracks follow the arc with interruption at each crossing.
 const fittings=new Batch();
 for(let z of [-10.35,-3.33,3.33,10.35])for(let x=-28;x<=28;x+=4){
  const h=waveProfile(x)-2.34;
  for(let u of [-1.14,1.14])s.box(x+u,h+.83,z,.048,1.81,.061,iron);
  s.box(x,h,z,3.08,.11,1.02,iron);
  for(let k of [-1,1]){
   let y=h-.09;
   fittings.quad(s.v(x-1.49,y,z+k*.28-.134),s.v(x+1.49,y,z+k*.28-.134),s.v(x+1.49,y,z+k*.28+.134),s.v(x-1.49,y,z+k*.28+.134),0xfff6d5)
  }
 }
 fittings.build(new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}),false,false);
}

// Keep the V braces and the approach to the entrance free of automatic tree rows.
function waveForecourt(x,z){
 let p=x-707,q=z+69.9;
 if(Math.abs(p)+Math.abs(q)>133)return false;
 let u=-.265*p+.964*q,w=-.964*p-.265*q;
 return Math.abs(u)<66&&w<-18&&w>-42
}
