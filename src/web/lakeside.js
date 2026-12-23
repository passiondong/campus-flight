'use strict';
// The outer walls are a stepped cross under a low circular metal roof.
// Local +z leads back to the memorial lawn, -z faces the lake.
function pavilionClear(x,z,extra=0){
 const a=x-198.23,b=z-495.51;
 if(Math.abs(a)+Math.abs(b)>51)return false;
 const u=Math.abs(.645*a+.764*b),v=.645*b-.764*a;
 return u<12.8+extra&&v>=-13.4-extra&&v<=12.4+extra||u<3.26+extra&&v>11&&v<30
}
function lakePavilion(s){
 const slate=0x434d4d,al=0xcdcec8,oak=0xb39476,linen=0xe8e6d9,sage=0xa3adb0;
 const c=4.86,h=-1.02,top=h+4.44,r=11.66,glasswork=new Batch(),bulbs=new Batch();
 const T0=(x,z)=>s.pt(c+x,z);
 const rim=s.ring(c,0,r,80);
 s.cap(rim,top,linen);
 s.band(c,0,r,r,top,top+.15,al,80);
 s.band(c,0,r,.72,top+.15,top+.95,sage,80);
 s.cap(s.ring(c,0,.74,32),top+.95,al);
 recordPrism(s,rim,top-.04,top+.76);
 for(let j=0;j<80;j++){
  let co=Math.cos(j*tau/80),si=Math.sin(j*tau/80);
  const v=(r,y,a)=>s.v(c+r*co-si*a,top+y,r*si+co*a);
  s.tops.quad(v(.72,.97,-.024),v(.72,.97,.024),v(r,.18,.024),v(r,.18,-.024),0xe1e4df,1,1,s.i)
 }
 const patio=[[-12,-9.48],[12,-9.48],[12,6],[9.94,6],[8.3,8.34],[5.1,10.51],[2.99,11.37],[-3.05,11.28],[-5.81,10.14],[-8.56,7.98],[-12,5.06]];
 function platform(p,y,thick,col){
  let pp=p.map(([x,z])=>[x+c,z]);
  s.mass(pp,y-thick,thick,0,0xd2d5c9,col);s.cap(pp,y-thick,0xaaaaa1);
  addShape(p.map(p=>T0(...p)),s.base+y-thick,s.base+y,()=>s.base+y)
 }
 platform(patio,h,.3,0xafa392);
 platform([[-6.3,-12.8],[6.3,-12.8],[6.3,-9.45],[-6.3,-9.45]],h,.29,oak);
 for(let j of [-1,1])platform([[j*9.96,5.98],[j*12,5.98],[j*12,-9.5],[j*9.96,-9.5]],h+.012,.21,oak);
 for(let j of [-1,1])for(let x of [6,10.14])for(let z of [-8.42,0,5])s.post(c+j*x,h-1.22,z,.21,2.35,0xb3b1a7);
 for(let x=-5.8;x<=5.81;x+=5.8)s.post(c+x,h-1.27,-12.38,.17,2.06,al);
 for(let x=-6.2;x<=6.23;x+=.21)s.box(x+c,h+.005,-11.16,.013,.012,3.23,0x756052);
 const glazing=(a,b,lo,hi,color=0x5c898b)=>glasswork.quad(s.v(c+a[0],lo,a[1]),s.v(c+b[0],lo,b[1]),s.v(c+b[0],hi,b[1]),s.v(c+a[0],hi,a[1]),color,1,1,s.i);
 const rail=(a,b)=>{
  let [x,z]=a,[u,v]=b,L=Math.hypot(u-x,v-z);
  glazing(a,b,h+.085,h+1.1,0x7cb8b6);
  for(let j=0,n=Math.ceil(L/1.64);j<=n;j++)s.post(c+lerp(x,u,j/n),h+.57,lerp(z,v,j/n),.036,1.17,al);
  for(let y of [.1,1.12])s.f.bar(T0(...a),T0(...b),s.base+h+y,.068,.07,al)
 };
 rail([-6.24,-12.73],[6.24,-12.73]);
 for(let j of [-1,1]){
  rail([j*6.24,-12.73],[j*6.24,-9.38]);
  rail([j*6.24,-9.38],[j*11.97,-9.38]);
  rail([j*11.97,-9.38],[j*11.97,5.89]);
  for(let x of [6.9,11.56]){
   s.post(c+x*j,h+1.5,-9.1,.063,2.98,al);s.post(c+x*j,h+1.5,5.7,.063,2.98,al)
  }
  s.box(c+j*9.2,h+2.99,-8.02,6.5,.16,3.27,0xb9bcb7);
  s.box(c+j*9.2,h+2.99,5.83,6.5,.16,4.04,0xb9bcb7)
 }
 const loop=[[-5.85,10.14],[5.85,10.14],[5.85,6.38],[9.08,6.38],[9.08,-4.73],[6.15,-4.73],[6.15,-7.98],[2.98,-7.98],[2.98,-11.14],[-5.85,-11.14],[-5.85,-7.98],[-9.08,-7.98],[-9.08,-4.73],[-10.03,-4.73],[-10.03,6.38],[-5.85,6.38]];
 for(let i=0;i<loop.length;i++){
  let [x,z]=loop[i],[u,v]=loop[(i+1)%loop.length];
  let L=Math.hypot(u-x,v-z),n=i===0?5:Math.round(L/1.92);
  let angle=Math.atan2(v-z,u-x),pt=t=>[lerp(x,u,t),lerp(z,v,t)];
  for(let k=0;k<n;k++){
   let a=pt(k/n),b=pt((k+1)/n),[tx,tz]=pt((k+.5)/n);
   let door=i===0&&k===2;
   glazing(a,b,h+3.13,top,0x325967);
   if(!door){
    glazing(a,b,h+.05,h+3.08);
    let width=.075,C=Math.cos(angle)*width,S=Math.sin(angle)*width;
    recordPrism(s,[[c+a[0]+S,a[1]-C],[c+a[0]-S,a[1]+C],[c+b[0]-S,b[1]+C],[c+b[0]+S,b[1]-C]],h,top)
   }else{
    for(let side of [-1,1]){
     let at=tx+side*1.19;
     s.box(c+at,h+1.47,tz,.1,2.97,.14,slate);
     s.box(c+at,h+1.32,tz+.13,.06,.61,.07,0xc29c6f)
    }
   }
   s.box(c+a[0],h+2.22,a[1],.087,4.44,.087,slate);
  }
  for(let y of [.068,3.09])if(i||y>1)s.f.bar(T0(x,z),T0(u,v),s.base+h+y,.108,.1,slate)
 }
 for(let t=0;t<12;t++){
  let a=tau*(t+.5)/12;
  s.post(c+Math.cos(a)*7.38,h+2.19,Math.sin(a)*7.38,.1,4.47,slate);
  s.post(c+Math.cos(a)*5.8,h+4.02,Math.sin(a)*5.8,.017,.85,iron)
 }
 s.band(c,0,6.15,6.15,h+3.44,h+3.71,0x816550,88);
 s.band(c,0,5.53,5.53,h+3.44,h+3.71,0xe8c594,88);
 s.belt(s.ring(c,0,5.53,88),s.ring(c,0,6.15,88),h+3.71,h+3.71,0xe8ddca);
 for(let i=0;i<88;i++){
  const at=(j,r)=>s.v(c+r*Math.cos(j*tau/88),h+3.44,r*Math.sin(j*tau/88));
  bulbs.quad(at(i,5.53),at(i+1,5.53),at(i+1,6.15),at(i,6.15),0xffe5ba)
 }
 bulbs.build(new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),false,false);
 // Recessed entrance apron and canopy.
 s.box(c,h+3.22,11.39,6.45,.17,3.89,0xe4e5de);
 for(let j of [-1,1]){
  s.post(c+j*2.59,h+1.62,12.78,.072,3.24,0xa5acaa);
  s.box(c+j*2.6,h+.21,13.8,.4,.59,.43,slate);s.box(c+j*2.6,h+.33,13.8,.41,.21,.44,0xffe5af)
 }
 s.stairs(c,11.36,5.68,h,7,.44,1.38);
 s.block(-11.77,6.27,7.35,7.93,-1.6,4.95,0,0xbfbcae,0xdfdcd0);
 s.box(-11.7,3.21,6.27,7.83,.25,8.48,al);
 s.block(-18.27,-6.37,7.96,8.08,-1.2,5.41,0,0xdadcd4,0xc4c7bc);
 s.box(-12.22,3.02,-1.94,8.4,.29,8.8,al);
 s.box(-8.2,2.93,1.47,6.56,.22,5.91,al);
 for(let j=0;j<3;j++)s.box(-10.67-j,1.42,10.29,.74,2.09,.06,0x596f70);
 const gm=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.42,depthWrite:false});
 gm.name='Nanyang Lake Pavilion glass';gm.userData.translucent=true;
 glasswork.build(gm,true,false);
 for(let j of [-1,1]){
  let xx=c+j*7.22;
  for(let f=0;f<4;f++)s.box(xx,1.91+.11*f,j<0?-6.96:-5.01,2.6,.049,.21,iron);
  const u=c+j*7.62;
  s.box(u,-1.18,7.73,2.42,2.32,2.42,0xb8b6a4);s.box(u,.02,7.73,2.67,.15,2.74,0xece6db);
  for(let i=-2;i<=2;i++){
   let r=Math.sin(i*1.95);
   for(let n=0;n<11;n++){
    let a=tau*n/11+i,co=Math.cos(a),si=Math.sin(a),stem=u+i*.42,v=7.66+.53*r;
    let reach=.44+.17*Math.sin(i+n*1.43),rise=1.9-reach*2+.27*(i%2);
    const point=(t,g,y)=>s.v(stem+co*t-si*g,y,v+si*t+co*g);
    let m=point(reach*.59,.105,rise*.8),q=point(reach*.55,-.105,rise*.78),
        tip=point(reach,.05,rise),foot=point(0,0,.05);
    s.tops.quad(foot,m,tip,q,n%3===1?0x498447:0x769746,1,1,s.i)
   }
  }
 }
 for(let j=0;j<32;j++)s.box(-15.53,1.65,2.91+.22*j,.2,3.25,.09,0xa48e6b);
 for(let j=0;j<11;j++){
  const z=14.53+j*.34,y=height(...s.pt(c,z))-s.base;
  s.box(c,y+.048,z,5.08,.1,.33,oak)
 }
 s.b.zh='南洋湖畔展厅'
}

