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
 if(b.k!=='res'||!/^梅园|^桃园|^橘园/.test(b.n)||b.l!==6||b.p[0].length!==4)return false;
 const newer=b.id>=1056927515&&b.id<=1056927518;
 const ps=b.p[0],edges=ps.map(([x,z],i)=>{let [a,c]=ps[(i+1)%4];return [Math.hypot(x-a,z-c),Math.atan2(c-z,a-x)]}).sort((a,b)=>b[0]-a[0]);
 const w=edges[0][0],d=edges[3][0],a=(edges[0][1]+2.5*PI)%PI-PI/2;
 if(w<27)return false;
 GardenHalls.build(site(a),b,w,d,newer);return true
}
// The three residential gardens share a plan, but their stairwells, solar
// shading, parapets and roof profiles differ. Keep the measured footprints.
const GardenHalls=(()=>{
 let units=[];
 function build(s,b,w,d,modern){
  const h=b.h,plum=b.n.startsWith('梅园'),citrus=b.n.startsWith('橘园');
  const plaster=modern?0xf1f1ec:citrus?0xe4d8c3:plum?0xe6ddcd:0xf0e9da;
  const beam=modern?0xbcc4c4:citrus?0xaea498:0xd1cabe;
  const tile=modern?0x607b83:citrus?0x456372:plum?0x43787c:0x436e82;
  const base=modern?0x5b6065:citrus?0x847867:0x857f76;
  const glass=0x47616c,shade=0x4d5758,white=0xf6f1e7;
  const body=w-(modern?12.89:14.92),wing=(w-body)/2,fl=h/6;
  const trim=(x,y,z,W,H,D,c)=>{const [a,b,f]=s.v(x,y,z);s.f.box(a,b,f,W,H,D,c,-s.angle)};
  const eave=(x,z,y,W,D,H)=>{
   const lower=rectangle(x,z,W+1.05,D+1.03),upper=rectangle(x,z,Math.max(1.01,W-D*.66),1.1);
   s.box(x,y-.329,z,W+.986,.418,D+.972,plaster);
   s.box(x,y-.041,z,W+1.117,.191,D+1.1,beam);
   s.belt(lower,upper,y+.043,y+H,tile);
   s.cap(upper,y+H,0x61818a);
   s.box(x,y+H+.04,z,Math.max(1.122,W-D*.66)+.121,.177,1.142,0x7e8e8b)
  };
  s.block(0,0,w,d,-2.24,2.349,0,base,null);
  s.block(0,0,w,d,.079,h-.076,6,0xeee8de,0xa7afa9,citrus?0:1);
  trim(0,.341,0,w+.225,.721,d+.336,base);
  if(modern){
   for(let j of [-1,1])solarRoof(s,j*body*.25,0,h+.32,body*.467,d-1.56,16,5);
   s.box(0,h,0,body,.39,d+1.45,plaster)
  }else eave(0,0,h+.364,w+.618,d+1.13,1.978);
  for(let q of [-1,1]){
   const x=q*(body+wing)*.5,X=q*(w/2+.41),Z=d*.5+.516;
   const H=h+(modern?2.96:plum?2.28:citrus?1.59:2.06);
   // Tall end of the stair tower with an overhanging cap.
   s.box(x,H/2-.777,0,wing+.741,H+1.653,d+.889,plaster);
   s.box(x,.801,0,wing+.82,1.835,d+.963,base);
   if(modern){
    s.box(x,H,0,wing+1.751,.52,d+1.959,white);
    s.box(x,H+.345,0,wing+1.89,.16,d+2.105,0x859192)
   }else eave(x,0,H+.138,wing+.759,d+.9,1.51);
   for(let j of [-1,1]){
    const mid=x+q*(citrus?.735:.229),V=j*Z;
    trim(x,H-2.563,V,wing+.911,.214,.446,beam);
    trim(x,H-.822,V,wing+.857,.146,.348,beam);
    if(modern){
     trim(mid+1.523*q,H*.51,V,1.109,H-1.6,.281,glass);
     trim(mid-q*1.823,H*.521,V,.394,H-.622,.544,0xced1cb)
    }else{
     trim(mid,H-.99,V,1.299,.962,.196,glass);
     trim(mid,H-.99,V+j*.107,.079,1.041,.106,0xbfc8bf)
    }
    for(let k=0;k<6;k++){
     const y=(k+.525)*fl,W=modern?3.333:2.712;
     trim(mid,y,V,W,modern?1.14:citrus?1.714:1.48,.201,glass);
     trim(mid-.48*q,y,V+j*.128,.078,1.38,.109,0xd9d8ca);
     trim(mid+.366*q,y,V+j*.128,.066,1.38,.109,0xd0cebf);
     trim(mid,y-(modern?.592:.78),V+j*.182,W+.23,.112,.514,beam)
    }
   }
   // A quiet solid return, stair lights and slits facing the cross street.
   trim(X,H*.511,0,.177,H-.068,.946,beam);
   trim(X,H-1.34,0,.316,.14,d+.852,beam);
   for(let k=0;k<6;k++){
    const y=(k+.51)*fl,z=q*(citrus?1.86:-1.72);
    trim(X,y,z,.176,1.395,1.118,glass);
    trim(X+.097*q,y+.757,z,.499,.122,1.388,beam);
    trim(X+.073*q,y+.234,z,.241,.061,1.205,0xa9b3af);
    trim(X,y,-z*1.858,.212,.607,.917,0x4f6167)
   }
   // A continuous lower plinth and dark gray reveal at each cornice.
   trim(0,h-.861,q*(d/2+.214),body,.137,.565,0x847f72);
   trim(0,2.853,q*(d/2+.251),body,.185,.739,beam)
  }
  const bays=Math.max(6,Math.round(body/(modern?4.464:4.979)));
  const south=d/2,north=-d/2;
  balconyRows(s,0,.14,south,body-.22,h-.184,6,bays,plaster);
  for(let j=0;j<=bays;j++){
   const x=body*(j/bays-.5);
   trim(x,h*.505,north-.174,.423,h,.62,plaster);
   if(j===bays)break;
   const u=x+body/(2*bays);
   if(j%2===0||citrus){
    for(let i=1;i<6;i++){
     const [X,Y,Z]=s.v(u+body*.313/bays,i*fl+.889,north-.103);
     units.push([X,Y,Z,1,1,1,(i+j)%4===0?0xe0dbce:0xf1ece1,PI-s.angle])
    }
   }
  }
  for(let i=1;i<=6;i++){
   const y=i*fl;
   trim(0,y,north-.189,body,.34,.64,i===6?beam:plaster);
   trim(0,y-.171,north-.32,body,.114,.361,beam)
  }
  // A small sheltered public entrance (rooms are exterior-only).
  const gate=setAxis(s,0,0,PI),y=height(...gate.pt(0,d/2+2))-gate.base;
  lobby(gate,0,d*.5+.584,y+.069,5.261,2,beam,0x3a505d,2.8);
  gate.box(0,y+3.048,d*.5+1.5,7.422,.266,2.617,plaster);
  gate.box(0,y+3.223,d*.5+1.5,7.552,.146,2.784,tile);
  for(let j of [-1,1])gate.box(j*3.422,y+1.33,d*.5+2.474,.404,3.245,.414,beam);
  gate.box(0,y+2.781,d*.5+2.741,4.39,.359,.089,modern?0x9d5236:0x536d68)
 }
 function finish(){
  if(!units.length)return;
  const g=new ModelParts(),gray=0x8f999b;
  g.cuboid(0,0,.29,.811,.545,.512,0xefeee8);
  g.cuboid(-.097,0,.552,.516,.413,.046,gray);
  for(let i=-2;i<=2;i++)g.cuboid(-.098,i*.077,.58,.492,.018,.028,0xdadcd7);
  g.cuboid(.28,.04,.55,.133,.054,.03,0x79929c);
  g.cuboid(0,-.314,.244,1.004,.086,.715,gray);
  const mat=new T.MeshLambertMaterial({vertexColors:true});
  tileRows(units,g.geometry(),mat,{max:105,span:84,cast:false});units=[]
 }
 return {build,finish,reset(){units=[]}}
})();
