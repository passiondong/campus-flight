'use strict';
// The long residential ranges face south. Each balcony and service unit uses
// the same near/far mesh library as Xidian, with its own width and rotation.
function balconyRows(s,x,y,z,w,h,levels,slots,frame,back=false){
 const bay=w/slots;
 for(let j=0;j<=slots;j++){
  const u=x-w*.5+bay*j;
  if(j%2===0||j===slots)s.box(u,y+h*.5,z+.51,.231,h+.28,1.35,frame);
  if(j===slots)break;
  let [X,Z]=s.pt(u+bay*.5,z+.013);
  for(let k=0;k<levels;k++)dormRows.push([X,s.base+y+k*h/levels,Z,bay/5.92,.98,1.08,0xfffdf7,-s.angle])
 }
 for(let k=1;k<=levels;k++)s.box(x,y+h*k/levels,z+.49,w+.18,.23,1.47,frame);
 if(back)s.box(x,y+h+.22,z,w+.46,.72,1.12,pearl)
}
function setAxis(s,x,z,angle=0){
 let d=new Site(s.b,s.i,s.walls,s.tops,s.f,s.angle+angle);
 [d.x,d.z]=s.pt(x,z);
 return d
}
function lanCourt(c){
 const b=D.b.find(b=>b.id===1056927550);
 c.save();c.translate(b.x,b.z);c.rotate(-.097);
 const flower=(p,colour)=>poly(c,[p],colour,'#eee9d9',1.68);
 flower([[0,29.1],[27.3,29.1],[24.8,47.4],[17.9,52.5],[8.2,42.2]],'#81a455');
 flower([[33.8,32.55],[62,27.6],[43.7,50.66],[32.56,54.18]],'#587c52');
 flower([[-7.2,35.7],[3.51,52.88],[-18.81,54.26]],'#6a854b');
 flower([[-40,27.5],[-23,28],[-14.8,32.1],[-29,54.16],[-37.7,54.5]],'#9c9a88');
 flower([[0,-30],[34,-30],[24,1],[0,3.9]],'#749452');
 flower([[42,-33.9],[56,-31.1],[56,1],[35,0]],'#a0ac62');
 flower([[-62,-28],[-18,-30],[-29,-3.7],[-64,-2.84]],'#6e9041');
 road(c,[[27,85],[25,55],[29.3,28],[-6.44,24.1],[-14,6.3],[-6.9,-21.5],[.64,-78]],5.72,'#e0ded4');
 road(c,[[64,40],[69,-.42],[39,-5],[18,-1],[-5,2.4]],4.38,'#e6e5df');
 c.restore()
}
function lanYuan(s){
 const white=0xecebed,grey=0xbdc7cb,ochre=0xe4a341;
 function slab(x,z,w,d,n,turn=0,raised=false){
  const t=setAxis(s,x,z,turn),height=n===18?57.2:n*3.24,lo=raised?4.01:0,levels=n-(raised?1:0);
  t.block(0,0,w,d,raised?lo:-3,height-(raised?lo:-3),levels,0xf0efea,0xc1c3c4,1);
  if(raised){
   t.cap(rectangle(0,0,w,d),lo-.02,0xd9d9da);
   t.block(0,-.43,w*.63,d*.87,-2,6,1,0x9babad,grey,2);
   for(let sign of [-1,1])for(let side of [-1,1])t.box(sign*(w/2-1.43),1.37,side*(d/2-1.64),.91,5.61,.86,white)
  }
  balconyRows(t,0,lo,d/2,w-2,height-lo,levels,Math.round((w-1)/4.25),white,true);
  for(let dir of [-1,1]){
   t.box(dir*(w*.5-.69),(height+lo)*.5,d*.5+.48,1.46,height-lo+1.61,1.67,white);
   t.box(dir*w*.5,(height+lo)*.5,0,1.04,height-lo+1.77,d-.98,white);
   for(let e of [-1,1])t.box(dir*(w/2+.542),(lo+height)/2,e*d*.27,.22,height-lo-2,.67,0x4f646f);
   for(let k=0;k<levels;k++)t.box(dir*(w/2+.572),lo+(k+.53)*(height-lo)/levels,0,.21,1.04,2.93,0x657b8a);
   t.box(dir*(w/2-3.28),height*.5,-d*.5,6.42,height,.84,white);
   t.box(dir*(w/2-3.2),height*.5,-d*.5-.53,1.28,height-.72,.42,0x748692)
  }
  for(let j=1;j<levels;j++)t.box(0,lo+j*(height-lo)/levels,-d*.5,w+.1,.32,.73,grey);
  terraceBorder(t,0,0,w+.66,d+.41,height+.27,false);
  t.block(-w*.19,-.54,Math.min(13.8,w*.43),d*.46,height,3.13,1,white,0xe9e6e1,6);
  for(let j=0;j<3;j++)roofUnit(t,1.88+w*.093*j,-1.33,height);
  if(!raised)lobby(t,.38,d*.5+1.39,.1,6.2,3,0xbcb8a5);
  if(raised){
   const ps=[[-w*.42,-d*.4],[w*.44,-d*.4],[w*.58,d*.18],[w*.52,d*.74],[w*.27,d*.91],[-w*.36,d*.91],[-w*.51,d*.56]];
   t.mass(ps,-2.5,2.72,0,grey,0x969b9c);
   t.belt(ps,ps,.14,.45,ochre);
   for(let i=1;i<ps.length;i++){
    let [a,b]=ps[i],[u,v]=ps[(i+1)%ps.length];
    t.box((u+a)/2,2.93,(v+b)/2,Math.hypot(a-u,v-b)+.08,.99,.65,ochre,Math.atan2(v-b,u-a));
    t.post(u,1.51,v,.287,3.21,ochre)
   }
   lobby(t,0,d*.435+.07,.23,7.81,3,ochre)
  }
 }
 // Five residential groups. Short returns form the L-shaped court edges.
 slab(-36.2,-49.9,46.1,23.8,18);
 slab(31.6,-54.97,61.25,16.67,11);
 slab(69.3,-36,49.59,15.86,11,-PI/2);
 slab(29.3,16.04,55.18,16.11,12,0,true);
 slab(-46.89,31.06,50.61,16.32,11,PI/2);
 slab(-21.22,13.66,32.13,16.76,10,0,true);
 slab(-31.59,66.8,43.71,16.24,10,-.085);
 slab(8.53,63.48,36.97,16.24,8,-.085);
 const ground=[[1.58,18.42],[3.74,-23.1],[51.3,-24.1],[51.3,-14],[20.14,-6.6],[19.3,8],[7,26.5],[24.7,42.4],[17.1,52.8],[-14,49.3],[-26,31.42],[-35.5,-12.52],[-17.09,-38.38],[-5.13,-34.11],[-19.3,-7.63]];
 for(let [x,z] of [[10,-12],[20,-17],[49,-21],[-33,-9],[-48,-9],[-57,-19],[38,36],[45,33]]){
  let y=height(...s.pt(x,z))-s.base;
  planter(s,x,y-.07,z,6.6,6.6,.83,0xc7c5b2,0x759c38,23);
  s.post(x,y+2.68,z,.143,3.64,0x765840);
  for(let j=0;j<4;j++){
   let q=4.9+.73*Math.cos(j);
   s.band(x,z,1.1,2.8,y+q-2.13,y+q-.19,j%2?0x658833:0x6a974e,8);
   s.band(x,z,2.8,.04,y+q-.19,y+q+1.83,j%2?0x648e41:0x839c49,8);
   x+=.63*Math.cos(j*2.4);z+=.83*Math.sin(j*2.4)
  }
 }
 for(let j=0;j<4;j++){
  planter(s,7.8+j*5,.06,34+j*.77,4.72,4.21,.56,0xc5b691,0x6f8c42,23);
  planter(s,12.22+j*6,.04,-35.1,5.89,4.2,.55,stone,0x678747,24)
 }
}
function dormitorySEU(b,site){
 if(D.k!=='seu')return false;
 const old=(b.id>=630136421&&b.id<=630136492)||(b.id>=630141862&&b.id<=630141914),newer=b.id>=1056927515&&b.id<=1056927522;
 if(!old&&!newer||b.p[0].length!==4)return false;
 const ps=b.p[0],edges=ps.map(([x,z],i)=>{let [a,c]=ps[(i+1)%4];return [Math.hypot(x-a,z-c),Math.atan2(c-z,a-x)]}).sort((a,b)=>b[0]-a[0]);
 const w=edges[0][0],d=edges[3][0],a=(edges[0][1]+2.5*PI)%PI-PI/2;
 const s=site(a),h=b.h;
 if(w<27){
  s.block(0,0,w,d,-1.95,h+1.95,b.l,0xc6d3da,0x547785,2);
  s.box(0,h+.16,0,w+.38,.29,d+.38,0x496777);
  return true
 }
 let white=0xe7e9e6,slate=0x3e6576;
 s.block(0,0,w,d,-1.86,h+1.86,b.l,newer?0xf2c4bd:0xe7edef,0xb8b7b4,1);
 const half=w*.5-3.79;
 if(old){
  solarRoof(s,0,0,h+.23,w-15.87,d-.97,20,7);
  for(let sign of [-1,1]){
   const x=half*sign,side=d*.5;
   s.box(x,h*.5,0,8.17,h+.5,d+.81,white);
   for(let j of [-1,1]){
    s.box(x,h*.5,j*(side+.45),5.17,h-.21,.26,0x526f82);
    for(let z=-1;z<=1;z++)s.box(x+1.35*z,h*.5,j*(side+.67),.13,h,.19,0xb3bbbb);
    for(let i=1;i<=6;i++)s.box(x,h*i/6,j*(side+.59),7.92,.72,.29,white)
   }
   for(let i=-1;i<=1;i++)s.box(x+sign*4.12,h*.5,i*2.17,.197,h-1.17,.95,slate);
   s.box(x,h+.06,0,8.86,.41,d+1.91,white);
   s.belt(rectangle(x,0,9.1,d+2),rectangle(x,0,.47,5.3),h+.24,h+2.87,slate);
   s.box(x,h+2.88,0,.44,.21,5.53,0x8fa29c)
  }
  balconyRows(s,0,.22,d*.5,w-16.23,h-.37,6,7,white);
  for(let j=-3;j<=3;j++)s.box(j*(w-15.73)/6,h*.5,-d*.5,.32,h,1.25,white);
  for(let j=1;j<=6;j++)s.box(0,h*j/6,-d*.5,w-14.8,.23,.94,white)
 }else{
  balconyRows(s,0,.23,d*.5,w-1.16,h-.33,6,Math.round(w/4.28),white);
  for(let x of [-half,0,half]){
   s.box(x,h*.5,-d*.5,5.31,h,.7,0xb55b4a);
   s.box(x,h*.53,-d*.5-.47,2.66,h-.83,.36,0x627a86)
  }
  for(let j of [-1,1])solarRoof(s,j*w*.25,0,h+.32,w*.45,d-1.56,19,6)
 }
 let gate=setAxis(s,0,0,PI);
 lobby(gate,0,d*.5+.69,.04,5.4,2,0xa8b3b1);
 gate.box(0,3.13,d*.5+1.5,6.6,.26,2.37,0xaeb9bc);
 return true
}
