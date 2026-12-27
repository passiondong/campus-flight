'use strict';
// Nanyang Link. Same metal rails and curtain wall modules on differently
// shaped blocks. The centre of each axis is fixed to a mapped bend or pier.
const WestHill=(()=>{
 const agate=0x2e4651,powder=0xe7e6e1,porcelain=0xf8f7f2,blue=0x5793ad,glass=0x69a5b9,steel=0x939b9e,
  dark=0x243038,silver=0xc9cfce,pale=0xf3f3eb,concrete=0xc5c3bb,neutral=0xb6b3a7,tile=0xd8d3ca;
 const sp=.805796326795,cs=Math.cos(sp),sn=Math.sin(sp);
 function clear(x,z){
  if(D.k!=='ntu')return false;
  if(x> -39&&x<127&&z>417&&z<616){
   let dx=x-41.5,dz=z-521,u=.70809*dx-.70612*dz,v=.70612*dx+.70809*dz;
   if(u> -59.063&&u<66.19&&v> -24.86&&v<26.587)return true
  }
  if(x< -40&&x> -297&&z>617&&z<888){
   const u=(x+173.472)*cs+(z-739.9)*sn,v=(z-739.9)*cs-(x+173.472)*sn;
   if(u> -61&&u<67&&v> -63&&v<26||u> -43&&u<43&&v>24&&v<72)return true
  }
  if(x> -491&&x< -346&&z>515&&z<657){
   let a=x+395.9,b=z-580,u=.9953*a-.09685*b,v=.09685*a+.9953*b;
   if(u> -65&&u<11&&v> -42&&v<43)return true
  }
  if(x> -452&&x< -231&&z>626&&z<815){
   const a=x+353.6,b=z-701.1,u=.71155*a-.70259*b,v=.70259*a+.71155*b;
   if(u>=-91&&u<48&&v> -23&&v<26||u> -79&&u<11&&v>22&&v<59)return true
  }
  if(x> -277&&x< -92&&z>303&&z<504){
   let X=x+219.3,Z=z-444.6,u=.70809*X-.70612*Z,v=.70612*X+.70809*Z;
   if(u> -41&&u<39&&v> -13&&v<36)return true;
   X=x+211.6;Z=z-361.4;u=.0052*X-.999986*Z;v=.999986*X+.0052*Z;
   if(u> -34&&u<23&&v> -24&&v<43||u> -15&&u<16&&v>=43&&v<92)return true
  }
  return false
 }
 function place(s,x,z,a=0){let p=setAxis(s,x,z,a);p.base=s.base;return p}
 function raw(s,x,y,z,w,h,d,c,a=0){s.f.box(...s.v(x,y,z),w,h,d,c,-s.angle-a)}
 function seam(s,p,q,y,h,d,c){
  let [x,z]=p,[u,v]=q;
  raw(s,.5*(x+u),y,.5*(z+v),Math.hypot(x-u,z-v)+.014,h,d,c,Math.atan2(v-z,u-x))
 }
 function each(p,f,closed=false){
  for(let i=0;i<p.length-(closed?0:1);i++){
   let q=p[(i+1)%p.length],o=p[i],d=Math.hypot(q[0]-o[0],q[1]-o[1]);
   if(d>.025)f(o,q,d,Math.atan2(q[1]-o[1],q[0]-o[0]),i)
  }
 }
 function pane(s,p,lo,hi,cols=1.895,n=1,rows=3,col=blue,closed=false,edge=.064){
  each(p,([x,z],[a,b],L,turn)=>{
   const u=cols?Math.max(1,Math.round(L/cols)):1,r=[x,z],t=[a,b];
   s.walls[2].quad(s.v(x,lo,z),s.v(a,lo,b),s.v(a,hi,b),s.v(x,hi,z),col,u/4,n/4,s.i);
   for(let j=0;j<=u;j++){
    let d=j/u;raw(s,lerp(x,a,d),(lo+hi)*.5,lerp(z,b,d),edge,hi-lo+.053,.124,agate,turn)
   }
   for(let i=0;i<=rows;i++){
    let rail=i===0||i===rows;
    seam(s,r,t,lerp(lo,hi,i/rows),rail?.159:edge,rail?.191:.122,i%3?agate:steel)
   }
  },closed)
 }
 function facade(s,p,y,h,n,mat=powder,step=2.356){
  const o=edgeOffset(p,.146),k=edgeOffset(p,.252);
  recordPrism(s,p,y,y+h);
  s.cap(o,y,concrete);s.cap(o,y+h,0xbbbcb6);
  facadeLoop(s,p,y+.081,y+h-.201,n,glass,2,step);
  const pitch=h/n;
  for(let j=0;j<n;j++){
   const a=y+j*pitch,b=a+pitch;
   s.belt(o,o,a,a+pitch*.254,mat);
   s.belt(o,p,a+pitch*.254,a+pitch*.254,concrete);
   s.belt(o,o,b-pitch*.169,b,mat);
   s.belt(o,k,b-.151,b-.16,steel);s.belt(k,k,b-.159,b-.09,steel);
   s.belt(k,o,b-.088,b-.082,silver)
  }
  each(p,([x,z],[u,v],L,turn)=>{
   const count=Math.max(1,Math.round(L/(step*1.336)));
   for(let i=0;i<count;i++)raw(s,lerp(x,u,i/count),y+h*.5,lerp(z,v,i/count),i%3===0?.811:.161,h,.386,i%3===0?mat:steel,turn)
  },true)
 }
 function ramp(s,x,a,b,w,high,low,colour=tile,div=14){
  const yAt=z=>lerp(high,low,clamp((z-a)/(b-a),0,1)),p=(i,z)=>[x+i*w/2,z],at=(i,z,d=0)=>s.v(x+i*w/2,yAt(z)+d,z);
  addShape([p(-1,a),p(1,a),p(1,b),p(-1,b)].map(xz=>s.pt(...xz)),s.base+Math.min(low,high)-.61,s.base+Math.max(low,high),(u,v)=>s.base+yAt((v-s.z)*s.c-(u-s.x)*s.s));
  for(let i=0;i<div;i++){
   let z=lerp(a,b,i/div),v=lerp(a,b,(i+1)/div);
   s.tops.quad(at(-1,z),at(1,z),at(1,v),at(-1,v),colour,1,1,s.i);
   seam(s,p(-1,z),p(1,z),yAt(z)+.002,.009,.027,neutral)
  }
  for(let i of [-1,1])s.tops.quad(at(i,a),at(i,b),at(i,b,-.637),at(i,a,-.637),concrete,1,1,s.i)
 }
 function axis(s,p,y,dy,mat){
  each(p,([x,z],[a,b],L,turn)=>s.box((a+x)*.5,y+dy/2,(z+b)*.5,L+.075,dy,.243,mat,turn))
 }
 function sign(s,x,y,z,turn,w,h,text,c='#092344'){place(s,x,z,turn).sign(text,0,y,.037,w,h,c)}
 function spms(s){
  s.x=-173.472;s.z=739.9;s.base=14.168;
  const left=[[-54.872,-61.6],[-46.95,-61.75],[-46.896,-69.54],[-8.917,-69.624],[-8.957,-44.71],[-10.424,14.353],[-54.616,14.641]];
  const end=[[50.11,-137.32],[75.9,-143.22],[77.73,-135.824],[83.12,-136.435],[83.36,-113.62],[77.64,-113.82],[76.47,-106.93],[75.292,-100.64],[73.27,-93.662],[70.065,-85.866],[67.04,-80.394],[62.34,-73.894],[57.957,-77.577],[51.28,-70.546],[42.495,-86.053],[44.256,-89.045],[40.417,-91.622],[45.6,-99.943],[49.764,-109.997],[51.427,-118.284],[51.687,-127.639]];
  facade(s,end,-4.67,28.293,6,0xe6e6e0);
  const wing=[[62.36,-73.998],[67.024,-80.46],[70.089,-85.92],[73.17,-93.701],[75.241,-100.725],[76.431,-107.03]];
  const strip=wing.map(([x,z])=>[x+.441,z+.23]);
  pane(s,strip,9.831,22.685,1.576,3,9);
  s.block(78.462,-107.049,10.937,3.418,.392,19.463,4,blue,steel,2);
  s.post(83.27,10.055,-107.051,1.76,19.465,porcelain);
  const middle=[[-9.963,-69.485],[-1.437,-69.528],[-1.367,-68.746],[1.118,-68.744],[12.714,-70.646],[22.389,-74.692],[30.282,-80.252],[35.932,-86.048],[51.477,-70.512],[87.386,-34.082],[81.154,-29.128],[24.112,-19.229],[21.729,-48.493],[6.876,-48.619],[6.451,-49.962],[2.868,-49.769],[3.049,-60.856],[-9.933,-60.748]];
  facade(s,middle,-3.611,27.717,6);
  for(let q of [left,middle,end]){
   const l=edgeOffset(q,-.678),t=q===left?27.586:q===middle?24.171:23.697;
   s.belt(l,l,t,t+.558,0xa9aba7);s.belt(l,edgeOffset(q,-.936),t+.558,t+.588,pale)
  }
  for(let i of [0,1,2,3])for(let j of [0,1,2])roofUnit(s,-46.697+9.673*i,-54.98+9.988*j,27.675);
  for(let i of [0,1,2])for(let j of [0,1])roofUnit(s,54.439+i*8.419,-129.581+j*9.732,23.697);
  spLeft(s,left);spBay(s);spRight(s);spForecourt(s);
  veil(s,-7.548,7.533,-.413,1.693,7.363,'#195164',.737,'SPMS · reflection',1.21);
  const room=new Commons(s);room.build(s);room.finish()
 }
 function spLeft(s,p){
  // Six paired window bays in a scored white return under a projecting
  // roof. A glass band runs right across above and below the square bays.
  const t=place(s,-32.645,14.561,-.0067);
  let plinth=p.map(([x,z])=>[x,Math.min(z,11.929)]);
  facade(s,plinth,-6.173,33.681,7);
  raw(t,0,.059,-2.348,44.077,5.774,.236,0xdadbd5);
  for(let u of [-20.04,-11.754,-3.66,4.843,12.86,21.231])raw(t,u,.059,-2.219,.023,5.673,.023,0x989692);
  s.mass(p,2.826,24.744,0,0xe7e5e1,0xbec1ba);
  s.cap(p,2.839,0xc2bfb6);
  for(let [lo,hi] of [[2.93,8.17],[22.971,27.601]]){
   pane(t,[[-22.08,.314],[22.154,.314]],lo,hi,2.198,1,4);
   for(let j=1;j<4;j++)raw(t,0,lerp(lo,hi,j/4),.396,44.264,.044,.107,steel)
  }
  for(let j=0;j<3;j++){
   let y=8.345+j*4.633;
   for(let i=0;i<6;i++){
    let x=-18.256+7.295*i;
    raw(t,x,y+1.926,.251,4.599,3.046,.177,0x97a3a9);
    pane(t,[[x-2.188,.397],[x+2.188,.397]],y+.532,y+3.342,1.448,1,2,0x85acb8);
    raw(t,x,y+.466,.427,4.631,.139,.36,0xb4beba)
   }
   for(let k=0;k<4;k++)raw(t,0,y+.131+k*1.061,.194,44.174,.033,.125,0x969894)
  }
  for(let i=0;i<=20;i++)raw(t,-21.898+i*2.199,15.548,.241,.031,14.789,.11,0x9ca0a0);
  t.sign('School of Physical and Mathematical Sciences',2.066,22.479,.648,20.463,1.196,'#142448');
  raw(t,0,27.727,-2.435,44.522,.332,4.974,pale);
  t.box(-.542,29.671,.596,46.491,.277,13.376,pale);
  for(let i=0;i<=14;i++){
   const x=-23.308+i*3.256;
   raw(t,x,29.496,.559,.148,.204,13.376,steel);
   raw(t,x,28.647,-1.554,.158,2.031,.209,steel);
   brace(t,[x,27.684,-1.472],[x,29.428,1.577],.055,silver)
  }
  for(let i=0;i<8;i++){
   const x=-52.739+i*5.49;
   let y=height(...s.pt(x,12.596));
   planted.push([...s.pt(x,12.596),19+(i%3)*8,2,y]);
   s.post(x,(y-s.base+2.927)*.5,11.866,.222,2.927-y+s.base,powder)
  }
  const f=place(s,-10.416,1.023);
  for(let i=0;i<5;i++){
   let h=-1.984+i*5.622;
   pane(f,[[-2.109,4.1],[1.337,4.1]],h,h+3.681,1.139,1,3);
   raw(f,-.126,h+4.261,4.041,3.476,1.52,.423,powder)
  }
 }
 function spBay(s){
  const line=Array.from({length:9},(_,i)=>{
   let x=(i-4)*1.818;
   return [.144+x,9.611-.05919*x*x]
  });
  const box=[...line,[7.413,-16.47],[-7.316,-16.514]];
  recordPrism(s,box,7.378,25.658);
  s.cap(box,7.378,tile);s.cap(box,25.658,0x77929e);
  pane(s,line,7.37,25.651,1.817,4,13,0x6596ae,false,.069);
  for(let j=0;j<=16;j++)each(line,(p,q)=>seam(s,p,q,7.533+j*1.123,j%4?.05:.115,.214,j%4?0x597383:silver));
  for(let d of [-1,1]){
   const x=.144+d*7.272;
   pane(s,[[x,-16.434],[x,6.477]],7.366,25.67,2.069,4,13);
   s.box(x+.158*d,17.361,3.131,.299,21.867,4.797,pale);
   // Balcony slots on either side of the curved glass volume.
   for(let i=0;i<=5;i++){
    const y=3.198+i*4.451;
    s.box(d*8.48,y+.273,1.625,2.242,.739,3.697,porcelain);
    raw(s,d*8.48,y+.677,3.414,2.242,.111,.175,steel)
   }
   raw(s,d*8.561,11.23,.266,2.653,28.94,.461,agate);
   s.box(d*7.966,3.141,-6.225,.747,12.132,22.125,pale);
   for(let i=0;i<14;i++)raw(s,d*7.554,-2.664+i*.831,.886,.09,.033,8.14,0x929796)
  }
  for(let j=-3;j<=3;j++){
   const x=j*2.146,f=8.832-.063*x*x;
   raw(s,x,7.343,(f-.231)*.5,.546,.053,f+.195,0x232830);
   for(let i=0;i<4;i++)raw(s,x,7.318,1.111+i*1.723,.148,.04,.279,0xfff8df)
  }
  for(let j=0;j<=8;j++)raw(s,0,7.365,.434+j*.643,14.237,.021,.023,0x929287);
  // The double-height entry occupies the low side of the hill. An accessible
  // walk carries the player from the slip lane to the atrium deck.
  ramp(s,0,-16.691,-1.484,14.97,0,-2.327,0xc6bfb2,18);
  walkPlate(s,rectangle(0,-.457,14.97,2.187),-3.371,-2.326,neutral,0xbfb8ad,neutral);
  ramp(s,0,.601,4.286,14.87,-2.324,-3.411,0xc1bcb4,9);
  for(let d of [-1,1]){
   let x=5.817*d;
   for(let i=0;i<9;i++){
    let z=-16.54+i*1.868,h=-i*.285;
    raw(s,x,h+.451,z,.071,.962,.068,steel)
   }
   for(let y of [.545,.956])brace(s,[x,y,-16.54],[x,y-2.267,-1.604],.045,steel);
   s.box(7.761*d,2.605,-8.071,.644,11.708,17.484,powder);
   for(let j=0;j<4;j++)raw(s,d*4.459,6.58,-3.481-3.7*j,1.256,.408,.538,0xfffbeb)
  }
  const g=height(...s.pt(.144,11.408))-s.base;
  s.mass(s.ring(1.211,11.407,5.015,28,.312),g-.628,.904,0,neutral,0x465835);
  for(let i=-3;i<=3;i++){
   let x=1.217+i*1.366;
   let r=1.017*Math.sqrt(1-(i/3.7)**2);
   SlopeGarden.bed(s,x-.712,11.37,x+.739,11.37,2.39*r,.631,2,g+.238)
  }
  for(let i=0;i<4;i++){
   raw(s,-.812+i*1.287,g+1.179,11.678,.187,1.16,.094,silver)
  }
  s.sign('S P M S',1.113,g+1.331,11.811,5.528,1.786,'#bcbbb3');
  // Painted chevrons follow the actual surface, not the raised forecourt.
  for(let i=0;i<7;i++){
   let u=-6.062+i*2.368,z=12.414-i*.055;
   paint(s,u,z,u+1.691,z+2.269,.218,0xe7e3ca)
  }
  paint(s,-6.093,14.98,10.671,14.349,.127,porcelain)
 }
 function paint(s,x,z,u,v,w,c){
  const a=Math.atan2(v-z,u-x),dx=w*.5*Math.sin(a),dz=-w*.5*Math.cos(a);
  const n=Math.ceil(Math.hypot(x-u,z-v)/1.29);
  let at=(t,j)=>{const p=s.pt(lerp(x,u,t)+dx*j,lerp(z,v,t)+dz*j);return [p[0],height(...p)+.102,p[1]]};
  for(let i=0;i<n;i++)s.tops.quad(at(i/n,1),at(i/n,-1),at((i+1)/n,-1),at((i+1)/n,1),c,1,1,s.i)
 }
 function spRight(s){
  const curve=[[15.664,5.89],[24.417,4.473],[36.846,1.181],[47.859,-3.055],[56.552,-7.125],[66.836,-13.199],[76.923,-20.226],[85.927,-27.815]];
  const full=[[15.649,-17.082],...curve,[82.116,-31.483],[81.724,-36.142],[46.412,-71.016],[39.336,-62.218],[22.031,-46.941],[23.425,-27.176],[11.277,-22.66]];
  recordPrism(s,full,6.892,24.612);
  s.cap(full,6.899,concrete);s.cap(full,24.611,0x939894);
  pane(s,curve,6.893,24.58,1.817,4,12);
  const side=full.slice(curve.length).concat([[15.664,5.89]]);
  pane(s,side,6.893,24.58,2.985,4,5);
  each(curve,(p,q,L,a,i)=>{
   for(let j=0;j<5;j++){
    let y=6.984+4.371*j;
    seam(s,p,q,y,j===0||j===4?.18:.079,.188,j%4?agate:silver)
   }
   const [x,z]=p;
   let v=z-1.784,h=height(...s.pt(x,v))-s.base-.668;
   s.box(x,.5*(h+7.141),v,.802,7.141-h,.721,powder,a);
   let r=[p[0]-1.182,p[1]-2.44],t=[q[0]-1.182,q[1]-2.44];
   seam(s,r,t,2.341,1.581,3.41,powder);
   seam(s,r,t,5.842,1.596,3.233,agate);
   if(i<5){
    const u=[p[0]+.75,p[1]+2.534],v=[q[0]+.75,q[1]+2.534];
    seam(s,u,v,.421,.249,4.359,silver);
    seam(s,u,v,.525,.064,4.432,pale);
    const n=Math.ceil(L/2.84);
    for(let j=0;j<n;j++){
     let X=lerp(u[0],v[0],j/n),Z=lerp(u[1],v[1],j/n),base=height(...s.pt(X,Z))-s.base-.139;
     raw(s,X,.205,Z,.09,.188,4.811,agate,a);
     if(!(j%3)){
      s.post(X,.5*(base+.263),Z-1.387,.082,.263-base,steel);
      brace(s,[X,-.904,Z-1.396],[X,.27,Z+1.173],.048,agate)
     }
    }
   }
  });
  const back=curve.map(([x,z])=>[x-3.857,Math.max(z-6.197,z-9.763+x*.058)]);
  back.push([70.919,-38.786],[44.144,-74.832],[22.381,-42.611],[23.722,-29.361],[10.034,-19.67]);
  facade(s,back,-5.569,12.482,3);
  const pier=[[9.995,4.324],[15.38,3.553],[16.27,-12.8],[16.027,-23.372],[7.701,-22.886],[7.616,.067]];
  facade(s,pier,-5.661,29.947,6,porcelain,1.677);
  for(let j=0;j<6;j++){
   const y=-2.291+4.43*j;
   pane(s,[[10.799,4.435],[13.536,4.06]],y,y+3.703,2.937,1,3);
   raw(s,12.241,y+3.679,4.218,3.313,.218,.73,powder,-.138)
  }
  raw(s,14.657,10.483,3.632,2.011,27.981,.639,pale,-.116);
  raw(s,10.011,10.481,4.218,.697,28.612,.997,pale,-.134);
  raw(s,12.459,24.38,3.979,6.697,.452,.883,pale,-.134);
  // Letters above the vehicular approach, split over the measured facets.
  sign(s,25.887,19.421,4.513,-.208,11.279,1.047,'School of Physical and','#14254a');
  sign(s,36.472,19.421,1.631,-.312,10.558,1.039,'Mathematical Sciences','#14254a');
 }
 function spForecourt(s){
  // Raised lawn at the foot of the faculty. Only plant where it clears the
  // road, replacing the previous generic canopy across the entrance.
  SlopeGarden.bed(s,-49.527,12.626,-33.635,12.258,.686,.542,0);
  for(let [x,z,n]of [[-51.789,22.056,105],[-41.074,28.217,124],[-29.73,28.277,48],[46.513,16.352,115],[64.31,9.071,103],[37.689,41.563,141],[-8.818,5.594,73],[12.718,9.746,70],[40.417,1.487,53],[54.479,-.347,71]]){
   let y=height(...s.pt(x,z));
   planted.push([...s.pt(x,z),n,x===-8.818?2:1,y])
  }
  for(let [x,z]of [[-28.342,20.657],[-16.271,20.724],[23.055,16.831],[38.484,4.363]]){
   const g=height(...s.pt(x,z))-s.base;
   s.post(x,g+3.264,z,.068,6.568,0x767f7f);
   brace(s,[x,g+6.507,z],[x,g+6.923,z-.611],.054,steel);
   brace(s,[x,g+6.923,z-.611],[x,g+7.053,z-2.535],.057,steel);
   raw(s,x,g+7.047,z-2.14,.361,.129,1.014,0x686b68);
   raw(s,x,g+6.961,z-2.238,.294,.081,.662,0xf3ede1)
  }
 }
 class Commons extends RoomKit{
  constructor(s){
   super(s,'物理与数学科学院 · 采光中庭',121);
   this.contains=p=>p.y<24&&(p.z<-.43&&p.z> -48.247&&p.x> -8.14&&p.x<21.154)
  }
  surface(k){
   let m=super.surface(k);
   if(k==='glass'){m.opacity=.375;m.roughness=.151}
   if(k!=='glass'&&k!=='lamp')m.customProgramCacheKey=()=>'spms-commons-'+k;return m
  }
  illuminate(k){
   return super.illuminate(k)+[
    'vec2 cone=abs(roomPos.xz-vec2(5.33,-32.3));',
    'float diffuseRoof=1.-smoothstep(-2.1,4.9,max(cone.x-9.7,cone.y-11.));',
    'outgoingLight*=.73+.043*insideNight;',
    'outgoingLight+=diffuseColor.rgb*skyWarm*(.036+.27*diffuseRoof)*occlusion*(1.-insideNight);'
   ].join('\n')
  }
  build(s){
   const cream=0xf6f5ef,azure=0x34648a,navy=0x1f405f,black=0x273036;
   this.door(.157,-2.32,-.514,4.483,2.966,1,'School of Physical and Mathematical Sciences','NANYANG TECHNOLOGICAL UNIVERSITY');
   for(let d of [-1,1]){
    let x=d>0?5.716:-5.458;
    this.hit(x,-2.326,-.56,3.732,4.164,.184);
    this.part('glass',x,-.334,-.559,3.733,3.939,.117,0x205974);
    for(let j=-1;j<=1;j++)this.box(x+1.771*j,-.333,-.489,.092,4.074,.109,agate);
    for(let j=0;j<4;j++)this.box(x,-2.311+j*.97,-.493,3.795,.086,.094,steel);
    for(let j=0;j<4;j++){
     const z=-3.218-j*3.716;
     this.box(d*5.869,5.542,z,3.043,1.887,4.313,powder);
     this.lamp(d*5.775,4.565,z,1.543,.062,.477)
    }
   }
   this.hit(0,1.621,-.493,15.129,5.733,.175);
   this.part('glass',0,4.493,-.571,15.306,5.774,.122,0x254f68);
   for(let i=0;i<9;i++)this.box(-7.541+i*1.886,4.491,-.491,.074,5.854,.148,agate);
   for(let i=0;i<=5;i++)this.box(0,1.62+i*1.147,-.47,15.122,.064,.136,silver);
   // Long lights and a real opening from the glazed portico to the sky court.
   this.box(0,6.941,-8.312,15.733,.619,16.637,cream);
   for(let z of [-2.633,-6.387,-10.141,-13.895])for(let x of [-2.472,2.472]){
    this.lamp(x,6.619,z,.362,.081,1.683)
   }
   const hall=[[-8.627,-16.526],[8.323,-16.526],[8.382,-23.624],[21.061,-23.752],[21.081,-46.974],[-8.763,-46.992]];
   walkPlate(s,hall,-2.964,0,neutral,0xbba287,neutral);
   this.part('floor',-.27,-.033,-20.183,17.036,.104,7.386,0xbba788);
   this.part('floor',6.171,-.038,-35.365,29.652,.115,23.314,0xbbaa91);
   this.shade(-8.433,0,-31.776,.88,30.593,.69,1.438);this.shade(5.733,0,-46.886,28.815,.671,.684,1.475);
   this.shade(5.773,0,-23.921,28.311,.371,.477,1.647);
   // Three galleries with white parapets and open glass balustrades.
   const levels=3,step=4.417;
   const faces=[[-8.371,-46.719,20.73,-46.719],[20.811,-46.719,20.811,-23.946],[20.911,-23.9,8.199,-23.9],[8.157,-23.83,8.157,-16.529],[-8.388,-16.513,-8.388,-46.618]];
   for(let [x,z,u,v]of faces){
    let l=Math.hypot(u-x,v-z),a=Math.atan2(v-z,u-x),c=Math.cos(a),d=Math.sin(a);
    const block=(key,b,y,t,w,h,D,col)=>this.part(key,x+b*c-d*t,y,z+b*d+t*c,w,h,D,col,-a);
    const end=(b,y,t,w,h,D,col)=>block('stone',b,y,t,w,h,D,col);
    this.hit((x+u)*.5,0,(z+v)*.5,l,14.212,.514,false,a);
    for(let i=0;i<levels;i++){
     let y=i*step;
     end(l/2,y+step/2,-.21,l,step,.476,cream);
     end(l/2,y+4.176,1.371,l+.373,.48,3.504,cream);
     end(l/2,y+4.577,3.033,l+.593,.872,.137,cream);
     block('glass',l/2,y+5.243,3.033,l,.58,.065,0x8ab7c6);
     end(l/2,y+5.531,3.04,l,.053,.092,steel);
     for(let j=.563;j<l;j+=1.608)end(j,y+5.25,3.038,.039,.574,.082,steel);
     let panels=Math.round(l/6.671);
     for(let j=0;j<panels;j++){
      const unit=l/panels,b=(j+.5)*unit;
      end(b,y+1.754,.055,unit-.693,2.038,.169,agate);
      end(b,y+1.743,.151,unit-.856,1.934,.056,i===0?0xa99565:0x637b81);
      for(let k of [-1,0,1])end(b+(unit-.832)*.237*k,y+1.783,.187,.047,1.954,.023,silver);
      end(b-.405,y+.431,.119,unit*.44,.873,.152,neutral);
      block('wood',b-unit*.371,y+1.416,.212,1.26,2.827,.073,0xb6926d);
      end(b-unit*.37,y+1.757,.261,.789,.849,.057,0x426165);
      end(b-unit*.307,y+1.239,.273,.08,.084,.078,silver);
      for(let j of [-1,1])block('lamp',b+j*unit*.218,y+3.928,1.807,.683,.043,.717,0xfffced);
      end(b,y+3.92,2.683,.893,.049,.257,0x6a7873);
      for(let t=0;t<4;t++)end(b,y+3.899,2.593+.06*t,.893,.016,.018,0xa3b0ac);
      end(b,y+2.933,.08,1.317,.251,.132,i%2?0x3a8385:0x307b92);
      if(!i&&j%2)end(b+1.186,1.002,.183,1.814,.14,.09,navy)
     }
     for(let t=0;t<l-.1;t+=6.927)end(t,y+2.118,2.28,.412,4.222,.434,pale)
    }
   }
   // Clerestory and ridge glazing. Broad panels let the sky show through.
   const lo=13.295;
   for(let i=0;i<=13;i++){
    let z=-46.423+i*2.303;
    for(let d of [-1,1]){
     this.beam([5.036+14.067*d,lo,z],[5.036,lo+2.576,z],.175,pale);
     this.beam([5.036+14.067*d,lo-.527,z],[5.036,lo-.536,z],.121,silver)
    }
   }
   for(let d of [-1,1]){
    this.part('glass',5.036+d*7.136,lo+1.258,-31.525,14.373,.115,30.613,0xb5dce3,0,0,-d*.181);
    this.box(5.036+14.482*d,lo-1.528,-31.607,.511,3.734,30.68,pale)
   }
   this.box(5.036,lo+2.588,-31.519,.269,.141,31.522,steel);
   this.label('School of Physical and Mathematical Sciences',6.035,9.217,-43.473,15.824,.98,0,'#133659');
   for(let j=0;j<4;j++){
    const text=['EXPLORE','LEARN','GROW','DISCOVER'][j];
    let x=-2.07+j*5.296;
    this.box(x,5.081,-43.584,5.158,.957,.106,steel);
    this.label(text,x,5.095,-43.503,5.145,.952,0,'#fff9ef',['#26788c','#a7473b','#7da445','#4288a1'][j])
   }
   for(let i=0;i<2;i++){
    let x=i?1.479:-4.688;
    this.box(x,1.081,-45.812,2.331,.788,.182,0x426174);
    for(let j=0;j<4;j++){
     this.box(x-.874+j*.583,1.108,-45.713,.523,.622,.029,[0xdee7da,0xdb9259,0xe0d1b3,0xb8c7c1][(i+j)%4]);
     for(let k=0;k<4;k++)this.box(x-.875+j*.583,1.292-k*.091,-45.689,.38-k*.055,.018,.016,agate)
    }
   }
   this.tables();
  }
  tables(){
   for(let u of [-2.5,3.48,9.122,14.75])for(let v of [-29.647,-34.742,-39.836]){
    if(v===-34.742&&u===3.48)continue;
    this.wood(u,.812,v,2.107,.074,1.072,0xdfba82);
    if((u*v)%5>1){
     this.box(u+.475,.866,v,.326,.022,.257,0x344b58);
     this.box(u+.469,.881,v,.322,.013,.255,pale);
     this.box(u+.465,.891,v,.322,.018,.254,v< -32.447?0x889b99:0xbd6b47);
     this.round(u-.479,.959,v,.047,.209,0x939892);
     this.round(u-.475,1.062,v,.047,.023,0x293945)
    }
    this.round(u,.408,v,.088,.779,steel);this.round(u,.057,v,.469,.054,steel);
    this.shade(u,0,v,1.863,.916,.751,.886);this.hit(u,0,v,1.988,.813,.958);
    for(let d of [-1,1])for(let i of [-1,1]){
     let x=u+i*.486,z=v+.994*d;
     this.box(x,.476,z,.45,.048,.438,0x2a3133);
     this.box(x,.755,z+d*.202,.446,.441,.063,0x2c3233);
     for(let a of [-1,1])for(let b of [-1,1])this.beam([x+a*.224,.023,z+b*.211],[x+a*.168,.476,z+b*.148],.031,agate);
     this.shade(x,0,z,.401,.378,.792,.336);
     this.hit(x,0,z,.412,.85,.412);
     this.action(x,0,z,1.78,'在中庭坐下',()=>Venues.sit(this.v(x,1.272,z),this.site.angle+(d===1?0:PI)),.2,.418)
    }
   }
  }
 }
 // Research Techno Plaza. The lower four-storey wing turns and joins
 // a seven-storey square block. The entry faces the loop on Nanyang Drive.
 function whiteLab(s,p,lo,hi,levels,size=4.371){
  recordPrism(s,p,lo,hi);s.cap(p,lo,0xc8c4ba);s.cap(p,hi,0xbfc0bc);
  s.belt(p,p,lo,hi,powder);
  const dz=(hi-lo)/levels;
  const offset=edgeOffset(p,.067);
  each(offset,([x,z],[u,v],L,a)=>{
   const n=Math.max(1,Math.round(L/size)),m=L/n;
   for(let k=0;k<levels;k++){
    const y=lo+k*dz;
    seam(s,[x,z],[u,v],y+.015,.038,.066,0xabb0ac);
    seam(s,[x,z],[u,v],y+.843,.023,.054,0xb4b8b4);
    seam(s,[x,z],[u,v],y+dz-.732,.052,.065,0xacafae)
   }
   for(let j=0;j<n;j++){
    const t=(j+.5)/n,b=place(s,lerp(x,u,t),lerp(z,v,t),a);
    for(let dir of [-1,1]){
     raw(b,dir*m*.297,.5*(lo+hi),0,.028,hi-lo,.077,0xb3b3ad)
    }
    if(m<2.27)continue;
    let w=.573*m;
    for(let k=0;k<levels;k++){
     const y=lo+k*dz;
     pane(b,[[-w*.5,.034],[w*.5,.034]],y+.987,y+dz-.86,w*.49,1,1,glass,false,.049);
     raw(b,0,y+dz-1.491,.089,w,.066,.103,steel);
     raw(b,0,y+dz-1.183,.311,w+.209,.092,.773,0xb1b9bc);
     for(let d of [-1,1])raw(b,d*w*.52,y+dz-1.221,.47,.069,.161,.467,0x979e9f)
    }
   }
  },true)
 }
 function veil(s,x0,x1,z,lo,hi,tint,alpha,name,steps){
  // Transparent, front-facing solar glass. Only the street sees this
  // reflection layer. From the lobby the interior frame remains clear.
  const c=canvas(128,64);
  c.fillStyle=tint;c.fillRect(0,0,128,64);
  c.fillStyle='#0424393d';
  for(let i=0;i<4;i++)c.fillRect(0,16*i+2,128,2);
  const glass=new Batch(),m=CampusLight.theatre(new T.MeshLambertMaterial({
   map:texture(c,true),vertexColors:true,side:T.FrontSide,transparent:true,opacity:alpha,depthWrite:false
  }));
  glass.quad(s.v(x0,lo,z),s.v(x1,lo,z),s.v(x1,hi,z),s.v(x0,hi,z),0xa1d7de,steps,1);
  const o=glass.build(m,false,false);o.name=name;o.renderOrder=2
 }
 function rtp(s){
  s.base=23.822;
  const tower=[[-27.732,20.336],[3.503,20.111],[3.691,50.921],[-27.501,51.11]],lower=tower.map(([x,z])=>[Math.max(x,-23.77),z]);
  whiteLab(s,tower,4.859,28.073,6,4.953);
  facade(s,lower,-7.41,12.261,3,powder,2.746);
  const st=place(s,-12.116,35.614,-.0068);
  st.box(0,30.024,0,35.186,.412,34.644,0xecf0ef);
  for(let i=0;i<4;i++){
   let q=place(st,0,0,PI*.5*i);
   for(let j=0;j<=18;j++){
    let x=-15.188+j*1.689;
    raw(q,x,29.76,14.422,.173,.157,5.792,steel);
    if(j%3===0){
     raw(q,x,28.967,15.301,.248,2.023,.217,agate);
     brace(q,[x,28.219,15.323],[x,29.861,16.964],.073,silver,5)
    }
   }
   for(let j=0;j<=5;j++)raw(q,0,28.397+j*.214,15.317,30.837,.081,.19,0x687478);
   q.post(-15.291,.126,13.457,.423,9.754,powder)
  }
  for(let z of [21.093,27.175,33.248,39.364,45.396,50.513]){
   let g=height(...s.pt(-26.35,z))-s.base-.325;
   s.post(-26.35,(4.91+g)*.5,z,.455,4.91-g,silver)
  }
  const front=[[-29.932,-30.667],[-23.534,-35.853],[-26.719,-39.945],[-20.337,-45.053],[-17.273,-41.238],[-15.043,-43.167],[-25.716,-57.405],[-19.279,-61.299],[-11.953,-63.085],[-3.231,-62.384],[3.991,-58.483],[7.24,-54.409],[8.995,-48.924],[10.033,-43.939],[9.723,-38.175],[7.993,-24.458],[45.362,22.395],[27.443,38.026],[20.161,28.559],[3.588,41.418],[3.373,19.879],[15.348,17.596],[4.312,-15.394],[-17.956,-18.983]];
  whiteLab(s,front,4.92,12.187+4.92,3,4.576);
  facade(s,front,-11.294,16.206,3,0xd7dad9);
  // Slatted shade and a thin aluminium return at the tower roofline.
  const edge=edgeOffset(front,.192);
  s.belt(edge,edge,17.131,17.598,porcelain);s.belt(edge,front,17.596,17.597,silver);
  for(let [x,z]of [[-6.158,-36.946],[1.892,-31.839],[-5.411,-27.087],[14.678,-6.379],[22.417,3.634],[29.586,13.807],[34.193,22.715]])roofUnit(s,x,z,17.184);
  // A genuinely transparent floor-to-ceiling curtain and a coffered ceiling.
  const h=place(s,-18.077,.441,PI/2+.005);
  const plane=rectangle(.212,-11.047,39.019,22.365);
  walkPlate(h,plane,-7.191,0,neutral,0xaaa89e,neutral);
  walkPlate(h,edgeOffset(plane,.193),16.51,17.278,pale,silver,concrete,false);
  for(let i=-9;i<=9;i++){
   const x=2.001*i;
   raw(h,x,10.645,.095,.06,12.256,.118,steel);
   raw(h,x,2.331,.037,.08,4.813,.151,steel)
  }
  for(let y of [1.211,2.696,4.227,4.983,6.862,8.716,10.576,12.426,14.319,16.22])raw(h,0,y,.133,38.928,.069,.086,steel);
  veil(h,-19.452,19.452,.073,4.918,16.294,'#307080',.846,'Research Techno Plaza · reflection',3);
  raw(h,0,16.878,.175,39.286,1.284,.349,pale);
  for(let i=-8;i<=8;i++)raw(h,i*2.316,16.876,.351,.033,1.294,.036,0x9fa4a3);
  // Drop-off canopy and a recessed pair of sliding doors.
  const canopy=[[-17.983,-19.446],[-17.931,20.328],[-28.134,20.361],[-27.694,-28.348]];
  walkPlate(s,canopy,4.241,4.714,silver,pale,0xd1cabc,false);
  for(let z of [-17.622,-1.101,15.349]){
   s.post(-24.384,1.83,z,.387,5.028,0xbbc0bd);
   for(let j=0;j<6;j++)s.post(-24.384,.377+j*.746,z,.393,.024,agate)
  }
  for(let z=-19.03;z<19.61;z+=1.821){
   raw(s,-22.934,4.215,z,9.614,.066,.033,steel);
   for(let x of [-26.236,-20.363])raw(s,x,4.159,z,.318,.064,.282,0xf8f1cd)
  }
  const r=place(h,-3.583,0);
  ramp(r,0,-.342,10.016,11.738,0,-.494,0xb9a89a);
  ramp(h,11.779,0,9.187,15.642,0,-1.968,0xb6a598);
  ramp(h,-13.927,0,9.36,9.756,0,.847,0xb6a598);
  ramp(h,2.594,0,8.75,4.312,0,-1.194,0xb6a598);
  // Two separate name markers set within the island.
  let stone=place(h,-10.818,17.069,-.299);
  function plaque(t,name,w,blu){
   const col=blu?0x133974:0x394447,g=height(...t.pt(0,0))-t.base+.115,top=g+1.521;
   if(blu){
    for(let i of [-1,1])t.post(i*w*.506,g+.666,0,.059,1.729,silver);
    t.box(0,g+.935,.031,w,.955,.096,col);
    raw(t,0,g+.513,.095,w,.163,.051,0xb51f40)
   }else{
    t.box(0,g+.524,0,w,1.476,.249,col);
    raw(t,0,top-.275,.008,w+.04,.073,.272,0x526362)
   }
   t.sign(name,0,g+1.064,.165,w*.869,.316,'#edf3ef');
   t.sign('50 Nanyang Drive',0,g+.764,.166,w*.627,.221,'#e3e5d8')
  }
  plaque(stone,'Research Techno Plaza',4.324,false);
  plaque(place(h,9.763,17.219,.432),'Research Techno Plaza',3.168,true);
  for(let j=-1;j<=1;j++)for(let i=0;i<4;i++){
   let z=16.314+j*1.177,x=-20.116+i*7.713;
   SlopeGarden.bed(h,x,z,x+7.322,z-.123,1.284,j===0?.977:.694,i%2===0?0:2)
  }
  for(let u of [-19.466,3.826,7.76]){
   let z=16.196;
   SlopeGarden.tuft(h,u,height(...h.pt(u,z))-s.base-.06,z,2.325,2.276,0);planted.push([...h.pt(u,z),u>2?36:48,0,height(...h.pt(u,z))])
  }
  const court=new PlazaHall(h);court.build();court.finish()
 }
 class PlazaHall extends RoomKit{
  constructor(s){
   super(s,'研究科技广场 · 天井',112);
   this.contains=p=>Math.abs(p.x)<19.239&&p.z<.412&&p.z> -14.79&&p.y<16.531
  }
  surface(k){
   let m=super.surface(k);
   if(k==='glass'){
    m.color.set(0x7da8bc);m.opacity=.584;m.roughness=.174;m.metalness=.413
   }else if(k!=='lamp')m.customProgramCacheKey=()=>'techno-plaza-'+k;
   return m
  }
  illuminate(k){
   return super.illuminate(k)+'\noutgoingLight*=.812; outgoingLight+=.188*diffuseColor.rgb*skyWarm*(1.-insideNight)*smoothstep(-12.,-.2,roomPos.z);'
  }
  build(){
   const x=-3.583;
   this.door(x,.014,-.083,3.931,2.867,1,'Research Techno Plaza','50 NANYANG DRIVE    /    NTU');
   for(let d of [-1,1]){
    let w=19.523-d*x-3.321,c=x+d*(3.341+w*.5);
    this.hit(c,0,.018,w,4.261,.218);
    this.part('glass',c,2.193,0,w,4.421,.076,0x43859d)
   }
   this.part('glass',0,10.611,0,38.924,12.386,.082,0x3e92b6);
   this.part('glass',0,4.144,.086,38.926,.676,.087,0x397c8d);
   this.hit(0,4.153,0,39.056,12.947,.171);
   // At the glazed entrance the inside grid shows through the blue film.
   for(let i=-9;i<=9;i++){
    let t=i*2.062;
    this.box(t,10.14,-.184,.124,11.986,.272,0x9fa6a2);
    if(i%2===0)this.box(t,10.598,-.711,.247,11.486,.483,porcelain)
   }
   this.part('floor',0,-.049,-7.384,39.03,.131,14.507,0xbab6aa);
   // An array of folded reflectors with a light at each joint.
   this.box(0,16.421,-7.21,39.18,.249,15.144,pale);
   for(let j=0;j<4;j++)for(let i=-5;i<=5;i++){
    let u=i*3.737,v=-2.442-j*3.643;
    for(let n of [-1,1])this.part('stone',u+.913*n,16.184,v,1.861,.145,3.576,0xdcdfd9,0,0,-n*.219);
    this.lamp(u,15.792,v,.166,.116,.166,0xffebc4)
   }
   for(let [u,v,L,a]of [[.17,-14.338,39.021,0],[19.416,-7.319,14.248,-PI/2],[-18.896,-7.211,14.251,PI/2]]){
    const c=Math.cos(a),f=Math.sin(a),piece=(key,x,y,z,w,h,d,t)=>this.part(key,u+x*c+z*f,y,v+z*c-x*f,w,h,d,t,a);
    this.hit(u,0,v,L,16.425,.619,false,-a);
    const n=Math.max(1,Math.round(L/4.567));
    for(let k=0;k<4;k++){
     let y=k*4.147;
     piece('stone',0,y+2.129,0,L,4.302,.644,0xe6e7e1);
     for(let i=0;i<n;i++){
      let p=(i+.5)*L/n-L*.5;
      piece('stone',p,y+2.136,.36,2.819,2.336,.138,0x204160);
      for(let b of [-1,1])piece('stone',p+b*.566,y+2.136,.447,.032,2.339,.039,silver);
      piece('stone',p,y+2.746,.449,2.842,.054,.047,silver);
      for(let b of [-1,1])piece('stone',p+b*1.654,y+2.058,.321,.027,4.148,.043,0xb3b8b8)
     }
     piece('stone',0,y+.103,.342,L,.027,.042,0x9fa6a8)
    }
    for(let i=0;i<=n;i++){
     const t=i/n*L-L/2;
     piece('stone',t,2.224,.89,.518,4.453,.552,0xc9cac7);
     for(let j=0;j<4;j++)piece('stone',t,.39+j,.91,.537,.037,.561,0x999c9c)
    }
    piece('stone',0,4.142,.923,L,.439,1.722,0xcececb);
    for(let i=0;i<n;i++){
     let t=(i+.5)*L/n-L*.5;
     piece('stone',t,1.439,.502,2.461,2.836,.115,0x4c5962);
     for(let j of [-1,1])piece('glass',t+j*.565,1.468,.579,1.071,2.687,.031,0x80a4b1);
     piece('lamp',t,3.911,1.266,.838,.053,.412,0xffeed7)
    }
   }
   // Entry directory, abstract poster panels and loose seating.
   this.label('Research Techno Plaza',0,3.561,-13.531,8.028,.572,0,'#113559');
   for(let d of [-1,1])for(let i=0;i<3;i++){
    const u=8.081*d+2.137*i*d,v=-10.856;
    this.hit(u,0,v,2.102,2.143,.263);
    this.box(u,1.277,v,2.115,1.977,.192,0xb6b9b4);
    this.box(u,1.91,v+.096,1.957,.516,.042,[0x195273,0x903742,0x326966][i]);
    for(let q of [-1,1]){
     this.box(u+q*.482,1.122,v+.114,.883,.936,.039,0xe3e1d5);
     for(let j=0;j<6;j++)this.box(u+q*.483,1.474-j*.103,v+.147,.669-.056*(j%3),.032,.044,0x465053);
     this.box(u+q*.843,.416,v,.107,.844,.137,steel);
     this.box(u+q*.843,.056,v,.247,.062,.813,steel)
    }
    this.shade(u,0,v,1.969,.644,.767,.524)
   }
   for(let d of [-1,1]){
    let u=d*14.226;
    this.wood(u,.475,-3.625,4.9,.12,.764,0x956343);
    this.hit(u,0,-3.625,4.95,.618,.833);
    for(let dx of [-1.824,0,1.824]){
     this.box(u+dx,.261,-3.624,.222,.485,.632,steel);
     this.action(u+dx,0,-3.721,1.84,'在天井休息',()=>Venues.sit(this.v(u+dx,1.267,-3.631),this.site.angle),.23)
    }
    this.shade(u,0,-3.63,4.859,.889,.916,.594)
   }
  }
 }
 // Wee Kim Wee School. Follow the contemporary, deep blue version of
 // the glazed drum, with a recessed storey under the projecting white cap.
 function wkw(s){
  s.base=12.537;
  const front=place(s,-45.652,-4.051,PI/2);
  const wall=[[-45.657,-20.06],[46.41,-19.904],[46.428,-11.001],[-26.27,-10.72],[-32.447,-8.211],[-45.672,-8.208]];
  const second=[[-22.671,9.478],[46.571,9.284],[46.86,19.121],[-8.582,18.633],[-8.313,27.596],[-22.551,27.929],[-22.738,18.923]];
  for(let f of [wall,second]){
   const p=edgeOffset(f,.138);
   s.mass(p,-8.271,7.924,0,0xc4c0b5,concrete);
   whiteLab(s,f,-.363,16.737,4,5.381);
   s.belt(p,p,16.741,17.281,0xecebe7);
   s.belt(p,f,17.28,17.281,steel)
  }
  s.block(42.728,-.293,7.842,21.533,-5.572,22.315,3,porcelain,silver,2);
  for(let p of [[-3.348,-15.825],[16.114,14.331],[-29.351,-15.664],[41.474,.417]])roofUnit(s,p[0],p[1],16.863);
  // West-facing wall, with the two-line school name above the triple windows.
  front.block(-10.476,-3.693,11.623,7.964,-5.619,23.945,0,0xf3f2eb,concrete);
  for(let j=0;j<4;j++){
   const y=.351+3.762*j;
   for(let x of [-12.687,-9.74,-6.75]){
    pane(front,[[x-.917,.457],[x+.917,.457]],y,y+1.989,.896,1,2);
    raw(front,x,y-.048,.427,2.048,.088,.267,silver)
   }
   raw(front,-10.483,y+2.623,.314,11.53,.063,.064,0xbdbdb6)
  }
  front.sign('Wee Kim Wee School',-10.36,17.167,.364,8.297,1.154,'#203760');
  front.sign('of Communication and Information',-10.39,16.205,.386,8.573,.822,'#203760');
  let curve=[];
  const C=-24.419,Z=-7.517;
  for(let i=0;i<=20;i++){
   let u=i*PI*.5/20;
   curve.push([C-25.682*Math.cos(u),Z+26.281*Math.sin(u)])
  }
  const drum=[...curve,[-22.638,18.775],[-22.627,9.217],[-31.736,7.408],[-36.313,1.947],[-36.253,-8.728]];
  recordPrism(s,drum,5.711,13.938);
  s.cap(drum,5.71,0x9c9d99);s.cap(drum,13.824,0x9ca1a0);
  pane(s,curve,5.76,13.911,2.264,2,5,0x4e86a5);
  pane(s,[curve.at(-1),[-22.541,18.794]],-4.973,13.898,1.962,4,11);
  // Screen the intersection of the two wings behind an unbroken reveal.
  raw(s,-22.639,5.221,22.986,.406,20.682,9.784,0xe4e3e1);
  raw(s,-22.727,15.939,19.689,.44,2.888,2.841,pale);
  const low=[...curve.slice(5),[-22.537,18.754],[-22.557,9.945],[-32.194,8.337],[-36.153,2.241],[-37.811,2.251]];
  const under=low;
  recordPrism(s,under,-6.242,5.719);
  s.cap(under,5.721,0x747477);
  pane(s,curve.slice(5),-4.971,5.822,2.257,2,6,0x367091);
  s.belt(under,under,-9.616,-4.955,concrete);
  // Individual entry reveal, side returns and the recessed clerestory.
  pane(s,[curve[5],[-37.799,2.222]],-4.831,5.761,1.575,3,7);
  pane(s,[curve[0],[-45.711,-7.427]],5.737,13.891,1.536,2,5);
  const top=curve.map(([x,z])=>[lerp(C,x,.938),lerp(Z,z,.938)]);
  pane(s,top,13.848,16.241,2.161,1,2);
  for(let i=0;i<=20;i+=3){
   let [x,z]=curve[i];s.post(x,15.047,z,.203,2.534,porcelain)
  }
  const lip=curve.map(([x,z])=>[lerp(C,x,1.064),lerp(Z,z,1.064)]);
  const cap=[...lip,[-20.22,19.149],[-20.974,10.969],[-30.419,9.612],[-36.616,1.863],[-38.191,-9.357]];
  walkPlate(s,cap,16.237,16.777,pale,pale,pale,false);
  each(lip,(p,q)=>{seam(s,p,q,16.719,.132,.095,steel);seam(s,p,q,16.341,.062,.105,steel)});
  // White shafts and two pitches of translucent laminated glass supported
  // by the visibly crossed white tubes of the drop-off canopy.
  const canopy=new Batch(),glassMat=new T.MeshStandardMaterial({side:T.DoubleSide,color:0x96caca,roughness:.126,metalness:.247,transparent:true,opacity:.49,depthWrite:false});
  for(let d of [-1,1]){
   const X=4.443*d;
   for(let j=0;j<8;j++){
    let z=.197+j*1.754;
    canopy.quad(front.v(-.271,3.764,z),front.v(X-.271,3.053,z),front.v(X-.271,3.053,z+1.756),front.v(-.271,3.764,z+1.756),0xb3dfe4);
    brace(front,[-.271,3.717,z],[X-.271,3.003,z],.076,pale);
    brace(front,[X-.271,2.453,z],[X-.271,3.027,z+1.754],.043,pale);
    brace(front,[X-.271,3.027,z],[X-.271,2.453,z+1.754],.043,pale)
   }
   raw(front,X-.272,2.444,7.227,.125,.123,14.165,porcelain);
   raw(front,X-.272,3.063,7.227,.112,.127,14.169,porcelain);
   brace(front,[-.271,3.729,14.229],[X-.271,3.049,14.229],.101,porcelain);
   for(let z of [3.768,9.148]){
    let g=height(...front.pt(X-.272,z))-s.base-.481;
    front.post(X-.272,.5*(g+2.479),z,.226,2.479-g,pale);
    brace(front,[X-.272,1.737,z],[-.271,3.688,z],.069,pale)
   }
  }
  raw(front,-.271,3.708,7.211,.141,.169,14.467,pale);
  canopy.build(glassMat,false,false).name='Wee Kim Wee School · canopy';
  // Covered approach from the traffic circle to the four umbrellas.
  ramp(front,0,-17.632,-1.356,8.143,0,-2.686,0xaead9d,21);
  ramp(front,0,-1.356,3.638,8.214,-2.686,-3.069,0xaead9d,8);
  walkPlate(s,rectangle(7.074,-.435,70.567,20.353),-4.513,0,neutral,0xc5bfae,neutral);
  s.box(-37.731,.141,-8.314,17.449,8.853,.641,pale);
  s.box(-37.291,1.443,.342,16.659,7.568,.386,powder);
  for(let x of [-44.415,-41.384,-38.363,-35.347,-32.322,-29.341]){
   raw(s,x,5.431,-4.175,1.261,.221,8.265,0xd8d8d2);
   raw(s,x,5.241,-4.175,.253,.111,2.017,0xfff7d1)
  }
  for(let i=0;i<12;i++){
   let x=-44.974+1.418*i,h=-2.79+i*.232;
   raw(s,x,h+.451,-8.057,1.069,.904,.081,concrete);
   for(let z of [-7.587,-.464]){
    raw(s,x,h+.611,z,.073,1.196,.078,steel);
    if(i<11)brace(s,[x,h+1.157,z],[x+1.418,h+1.389,z],.046,steel)
   }
  }
  // Rectangular reveal above the shaded arcade, poster recesses and
  // twin stair ledges seen from the entry circle.
  s.box(-37.618,5.916,-4.216,17.482,.372,8.976,pale);
  for(let i=0;i<5;i++){
   let x=-43.417+3.176*i,y=-.813+i*.464;
   for(let d of [-1,1]){
    const z=d<0?-7.882:.056;
    raw(s,x,y+.11,z,1.888,1.451,.083,agate);
    raw(s,x,y+.11,z-d*.061,1.771,1.317,.046,[0x1d506c,0x88a182,0xbd816b,0x7c948c,0x766073][(i+(d+1))%5]);
    for(let j=0;j<5;j++){
     raw(s,x-.427,y+.387-.115*j,z-d*.096,.616-.055*(j%3),j?.029:.074,.017,0xd7e4d9);
    }
    raw(s,x+.449,y+.017,z-d*.101,.573,.815,.032,i%2?0x476379:0xc2bf9d)
   }
  }
  // Slim branches and dense shrubs behind the street sign.
  for(let [x,z,n]of [[-55.577,-17.168,102],[-75.459,-11.771,159],[-63.034,22.453,108],[-36.347,25.951,51],[-25.373,23.644,73],[-21.057,33.636,85],[-68.442,11.744,67]]){
   let py=height(...s.pt(x,z));
   planted.push([...s.pt(x,z),n,1,py])
  }
  SlopeGarden.bed(s,-40.613,16.658,-27.843,21.712,1.736,1.213,1);
  SlopeGarden.bed(s,-49.06,4.5,-41.294,16.181,1.478,1.07,0);
  SlopeGarden.bed(s,-70.304,-11.792,-48.942,-9.693,2.121,1.215,1);
  // The pavement is interrupted by the slip road on the map. A short
  // polygon follows the grade and keeps the main door on the same level.
  for(let i=0;i<8;i++)paint(s,-52.72+i*.477,-6.673,-52.72+i*.477,-.288,.485,0xb9b5ac);
  circle(s);wkwCourt(s);
 }
 function circle(s){
  const t=place(s,-59.342,.149,PI/2);
  // Ground-following concentric lines and plants in the little roundabout.
  for(let [r,w,c,y]of [[4.923,.168,0xaca68d,.189],[5.162,.107,0xe3b43a,.099],[5.448,.118,0xe3b339,.101]]){
   const pt=(i,r,h)=>{const [x,z]=t.pt(Math.sin(i*tau/60)*r,Math.cos(i*tau/60)*r);return [x,height(x,z)+h,z]};
   for(let i=0;i<60;i++){
    t.tops.quad(pt(i,r,y),pt(i+1,r,y),pt(i+1,r+w,y),pt(i,r+w,y),c,1,1,s.i);
    if(y>.15)t.tops.quad(pt(i,r+w,y),pt(i+1,r+w,y),pt(i+1,r+w,0),pt(i,r+w,0),0x9c9b96,1,1,s.i)
   }
  }
  for(let i=0;i<48;i++){
   const p=[3.941*Math.sin(i*tau/48),3.934*Math.cos(i*tau/48)];
   SlopeGarden.tuft(t,p[0],height(...t.pt(...p))-s.base+.02,p[1],1.98,.617,1)
  }
  for(let i=-2;i<=2;i++)SlopeGarden.bed(t,-2.93,i*1.047,2.816,i*1.047,1.218,i<2?1.405:.667,1);
  for(let [x,z,n]of [[-2.387,-1.716,44],[.855,-1.716,63],[2.913,.417,53]])planted.push([...t.pt(x,z),n,2,height(...t.pt(x,z))]);
  const b=height(...t.pt(0,2.751))-s.base+.066;
  t.box(.242,b+.867,2.97,4.489,1.838,.266,0x454940);
  raw(t,.242,b+1.09,3.115,4.113,.978,.066,0xe7e2d8);
  t.sign('Wee Kim Wee School',.242,b+1.274,3.172,3.945,.477,'#102143');
  t.sign('of Communication and Information',.242,b+.899,3.172,3.997,.361,'#102143');
 }
 function wkwCourt(s){
  const path=[[-27.317,1.271],[-26.616,4.452],[-24.18,6.963],[-19.52,8.913],[-12.232,9.628],[-2.316,9.56],[38.706,9.656]];
  const back=[[-27.147,-10.53],[-17.57,-10.514],[-8.641,-10.532],[.896,-10.527],[38.917,-10.45]];
  axis(s,path,-1.696,18.361,powder);
  axis(s,back,-2.663,19.129,powder);
  // Wrap the galleries around the court. A skylit corridor runs east.
  for(let [a,side] of [[path,1],[back,-1]])each(a,([x,z],[u,v],L,turn,j)=>{
   const t=place(s,(x+u)*.5,(z+v)*.5,turn),d=x>=-3?3.638:2.765;
   for(let i=0;i<4;i++){
    let y=i*4.13;
    t.box(0,y+4.049,-d*.5*side,L+.253,.284,d+.314,pale);
    raw(t,0,y+4.392,-d*side,L+.151,.775,.173,pale);
    raw(t,0,y+4.994,-d*side,L+.112,.064,.116,steel);
    const n=Math.ceil(L/1.516);
    for(let k=0;k<n;k++)raw(t,-L/2+k*L/n,y+4.879,-d*side,.041,.374,.072,steel);
    if(L>5.5){
     const w=Math.round(L/5.44);
     for(let k=0;k<w;k++){
      let mid=(k+.5)*L/w-L*.5;
      if(i===0&&k%2===0){
       raw(t,mid,1.353,-.202*side,2.798,2.707,.177,0x825c3b);
       for(let q of [-1,1]){
        raw(t,mid+q*.667,1.697,-.301*side,.715,.85,.085,agate);
        raw(t,mid+q*.113,1.183,-.301*side,.041,.736,.088,silver)
       }
       raw(t,mid,2.936,-.176*side,1.846,.259,.154,0x1c4669)
      }else{
       raw(t,mid,y+1.721,-.274*side,4.64,1.519,.162,0x1d323d);
       for(let k=-1;k<=1;k++)raw(t,mid+k*1.536,y+1.72,-.376*side,1.392,1.383,.079,i?0x416f80:0x7e9092);
       raw(t,mid,y+.931,-.281*side,4.831,.085,.426,silver)
      }
      raw(t,mid,y+3.91,-d*.48*side,.669,.061,.674,0xfff6d9)
     }
    }
   }
   const n=Math.max(1,Math.floor(L/6.311));
   for(let k=0;k<n;k++)t.post(-L/2+L*k/n,8.125,-(d-.386)*side,.22,16.422,pale)
  });
  for(let x of [-.513,14.837,30.19]){
   for(let n=1;n<=3;n++){
    const y=n*4.131;
    s.box(x,y,-.691,3.177,.23,13.534,pale);
    for(let d of [-1,1]){
     raw(s,x+1.51*d,y+.371,-.663,.109,.651,13.495,pale);
     raw(s,x+1.52*d,y+.985,-.691,.071,.072,13.435,steel);
     for(let i=0;i<9;i++)raw(s,x+1.521*d,y+.84,-6.707+i*1.561,.061,.382,.057,steel)
    }
   }
  }
  for(let x=1;x<40;x+=3.636){
   raw(s,x,16.303,-.597,.345,.723,15.198,pale);
   if(x>1&&x<38)raw(s,x,.024,-.322,.087,.023,14.157,0x827e73)
  }
  raw(s,20.946,16.492,-4.572,38.749,.19,6.857,powder);
  raw(s,20.856,16.492,4.21,38.839,.19,6.618,powder);
  // Dark round tables below four different canvas umbrellas.
  function set(x,z,r,col,index){
   const ring=(rad,h)=>Array.from({length:8},(_,i)=>s.v(x+Math.sin(i*PI/4+.12)*rad,h,z+Math.cos(i*PI/4+.12)*rad));
   s.post(x,1.479,z,.046,2.929,0x4d4236);
   let rim=ring(r,2.189),inner=ring(r*.29,2.739),tip=s.v(x,2.918,z),hem=ring(r,2.072);
   const dark=new T.Color(col).multiplyScalar(.79);
   for(let i=0;i<8;i++){
    const j=(i+1)%8,c=i%2?col:dark;
    s.tops.quad(rim[i],inner[i],inner[j],rim[j],c,1,1,s.i);
    s.tops.tri(inner[i],tip,inner[j],c,undefined,s.i);
    s.tops.quad(rim[i],rim[j],hem[j],hem[i],c,1,1,s.i);
    const a=i*PI/4+.12;
    brace(s,[x,2.444,z],[x+Math.sin(a)*r,2.145,z+Math.cos(a)*r],.016,0x4b4540,4)
   }
   const a=index*.62,t=place(s,x,z,a);
   for(let d of [-1,1]){
    t.box(0,.502,d*.771,1.657,.094,.358,0x564139);
    for(let u of [-.664,.664])raw(t,u,.238,d*.777,.071,.451,.24,0x393635)
   }
   t.box(0,.775,0,1.847,.088,.918,0x5b4233);
   for(let u of [-.58,.58])raw(t,u,.39,0,.112,.757,.548,0x362d27)
  }
  for(let [i,[x,z,c]]of [[-22.047,1.626,0xb31e31],[-16.638,.11,0xd3492b],[-12.016,-2.54,0x008681],[-6.71,-4.09,0x153e95]].entries())set(x,z,1.786,c,i);
  // A shallow semicircular platform and the planted return.
  for(let i=0;i<5;i++){
   const p=Array.from({length:27},(_,k)=>[-10.022+(5.054-i*.375)*Math.cos(k*PI/26),7.781-(5.054-i*.375)*Math.sin(k*PI/26)]);
   const y=i*.158;
   walkPlate(s,p,y-.078,y+.158,0x84817b,0xc7c4bc,neutral);
   each(p,(x,z)=>seam(s,x,z,y+.157,.028,.071,0x6e675c))
  }
  for(let j=0;j<3;j++){
   let z=4.972+j*1.043;
   SlopeGarden.bed(s,-21.619+j*1.748,z,-15.634,z,1.028,.671,0);
   raw(s,-18.636+j*.904,.128,z,6.049-j*1.671,.314,1.038,0x8c877d)
  }
  for(let j=0;j<4;j++){
   let p=-23.142+j*4.946;
   s.box(p,.108,-6.242,4.501,.214,.822,concrete);
   s.box(p,.222,-7.007,4.493,.371,.794,0xb5afa2)
  }
  for(let j=0;j<6;j++){
   let x=3.398+j*5.801;
   for(let d of [-1,1]){
    let z=-.457+d*4.032;
    s.box(x,.821,z,2.865,.11,1.087,0x694838);
    for(let v of [-.854,.854]){
     s.box(x,.484,z+v,2.847,.104,.359,0x4b3930);
     for(let u of [-1.197,1.197])raw(s,x+u,.243,z+v,.208,.451,.242,0x3c382f)
    }
    for(let u of [-.857,.857])raw(s,x+u,.384,z,.223,.786,.712,dark)
   }
  }
  // At the east end, an indoor gallery in blue glass follows the court.
  pane(s,[[38.531,-10.658],[38.531,9.385]],-.365,13.565,1.64,3,9);
  const signAt=place(s,38.311,-.621,PI/2);
  raw(signAt,0,2.64,0,7.423,1.271,.172,0x133556);
  signAt.sign('NTU Media coLab',0,2.639,.131,6.897,1.006,'#f4f4e1')
 }
 // The DEM includes a two-metre fall along the length of the reflecting
 // pool. Regrade one terrace with an apron out to the two original footpaths.
 function level(d){
  const area=d.areas.find(a=>a[0]==='water'&&a[1][0].some(([x,z])=>Math.abs(x+160.9)<.3&&Math.abs(z-363.2)<.3));
  if(!area)return;
  area[4]='Tan Chin Tuan fountain';
  const seat=d.gardens?.benches?.find(([x,z])=>Math.abs(x+192)<.1&&Math.abs(z-378.7)<.1);
  if(seat)seat.splice(0,3,-156.915,368.324,-3.13639);
  let grid=d.g,r=d.r,step=2*r/(grid-1);
  const mix=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
  for(let i=0;i<d.ht.length;i++){
   const x=i%grid*step-r,z=Math.floor(i/grid)*step-r;
   if(x< -268||x> -106||z<313||z>510)continue;
   const a=x+211.6,b=z-361.4,u=.0052*a-.999986*b,v=.999986*a+.0052*b;
   let f=mix((31-Math.abs(u-3))/16)*mix((v-22.6)/21)*mix((104-v)/14);
   if(f>0)d.ht[i]=Math.round(lerp(d.ht[i],278,f));
   let X=x+219.3,Z=z-444.6,t=.70809*X-.70612*Z,q=.70612*X+.70809*Z;
   let w=mix((41-Math.abs(t-3))/21)*mix((q-4)/8)*mix((38-q)/6);
   if(w>0)d.ht[i]=Math.round(lerp(d.ht[i],285-21*mix((q-16)/15),w))
  }
 }
 function tiled(c){
  c.save();c.translate(-211.6,361.4);c.rotate(.0052-PI/2);
  let court=[[-14.641,24.116],[13.89,24.01],[13.956,41.46],[9.861,55.407],[-7.019,38.936],[-14.64,34.451]];
  poly(c,[court],'#946e60','#967566',.152);
  let yard=[[-29.831,-18.033],[-13.828,-18.294],[-13.781,23.829],[-24.321,23.924],[-30.048,16.126]];
  poly(c,[yard],'#a98571','#82594b',.246);
  let island=[[-1.71,36.81],[-1.78,41.91],[8.97,52.05],[8.84,46.85]];
  poly(c,[island],'#78a442','#d6c7b1',.431);
  c.restore()
 }
 function registrar(s){
  // Blue unitised wall, splayed return, pale tiled cores and the dark
  // ventilation grilles between the parapet and the glazing.
  const p=[[-36.21,-7.87],[-20.14,8.44],[36.64,7.02],[21.27,-7.88]];
  s.base=29.39;
  recordPrism(s,p,-3.31,24.83);
  s.belt(p,p,-3.31,24.83,powder);s.cap(p,24.83,0xb9b9ae);
  const q=edgeOffset(p,.061);
  for(let j=1;j<8;j++){
   let y=-1.23+3.17*j;
   s.belt(q,q,y-.021,y+.02,neutral)
  }
  for(let [u,v]of [[0,1],[1,2],[2,3]]){
   const [x,z]=q[u],[a,b]=q[v],n=Math.round(Math.hypot(a-x,b-z)/2.97);
   for(let j=0;j<n;j++)raw(s,lerp(x,a,j/n),11.915,lerp(z,b,j/n),.047,25.578,.048,0xc3c5c1,Math.atan2(b-z,a-x))
  }
  const ring=edgeOffset(p,-.587);
  s.belt(ring,ring,24.807,25.168,pale);s.belt(ring,edgeOffset(p,-.894),25.168,25.189,porcelain);
  for(let i=0;i<4;i++)roofUnit(s,6.728+i*4.438,-.098,24.836);
  const plane=[[-22.835,6.729],[-18.214,11.109],[20.972,10.11]];
  const returns=[[-22.835,4.946],...plane,[20.972,7.077]];
  const inset=[[-21.525,6.344],[-17.914,9.375],[20.272,8.436]];
  const panel=(path,lo,hi,c,down=true)=>{
   each(path,([x,z],[a,b])=>s.tops.quad(s.v(x,lo,z),s.v(a,lo,b),s.v(a,hi,b),s.v(x,hi,z),c,1,1,s.i));
   if(down)s.cap(path,lo,steel);s.cap(path,hi,c)
  };
  panel(inset,-2.72,2.784,0x1b333b);
  panel(returns,2.329,4.147,porcelain);
  panel(returns,4.148,22.483,0x164b5e,false);
  const tiers=[4.175,5.046,7.593,8.342,10.885,11.633,14.175,14.924,17.466,18.211,20.754,21.502,22.768];
  each(returns,([x,z],[a,b],L,turn,i)=>{
   const m=place(s,x,z,turn),n=Math.max(1,Math.round(L/1.545)),pitch=L/n;
   pane(m,[[0,.054],[L,.054]],4.12,22.452,pitch,5,1,0x337f98,false,.029);
   for(let j=0;j<=n;j++)raw(m,j*pitch,13.361,.103,.057,18.302,.203,0xb5c1c3);
   for(let y of tiers)raw(m,L*.5,y,.152,L+.072,.058,.096,0xb9c6cb);
   raw(m,L*.5,23.128,.057,L,.01+1.47,.121,0x32424b);
   for(let j=0;j<=12;j++)raw(m,L*.5,22.468+j*.115,.155,L,.031,.089,j%6?0x617070:silver);
   for(let j=0;j<=n;j+=3)raw(m,j*pitch,23.126,.19,.131,1.632,.272,silver)
  });
  pane(s,inset.map(([x,z])=>[x,z+.053]),-.911,2.445,1.52,1,2,0x375962);
  panel(returns,23.829,25.157,powder);
  each(returns,(p,q)=>seam(s,p,q,25.158,.151,.34,silver));
  for(let x of [-17.98,-9.841,-1.708,6.429,14.568,20.807])s.box(x,.735,10.07-x*.025,.377,3.21,.746,powder,-.025);
  const rear=place(s,0,-7.958,PI);
  for(let j=0;j<6;j++){
   let y=-.721+j*4.12;
   pane(rear,[[-17.06,0],[32.516,0]],y+.784,y+3.343,1.687,1,2,0x5b8690);
   raw(rear,7.728,y+3.359,.331,50.04,.197,.892,pale);
   for(let i=0;i<8;i++)raw(rear,-17.073+i*7.09,y+1.832,.18,.517,4.119,.523,porcelain)
  }
  for(let x of [23.28,28.98]){
   raw(s,x,11.506,7.546,.786,16.529,.22,steel);
   for(let j=0;j<91;j++)raw(s,x,3.621+j*.175,7.71,.805,.082,.21,neutral)
  }
  // Keep the view of the main wall open from the sloping lawn.
  let crowns=[],plants=courtNursery(s),g=(x,z)=>height(...s.pt(x,z))-s.base;
  for(let [x,z,h]of [[-27.41,12.429,12.96],[-25.18,14.242,15.672],[-20.63,13.955,13.114],[22.811,12.814,11.407],[26.82,13.647,13.72],[27.61,10.538,11.14]]){
   plants.palm(x,g(x,z)-.072,z,h,4.176,Math.sin(x)*.41)
  }
  for(let j=0;j<15;j++){
   let x=-24.38+j*3.978,z=14.533+.79*Math.sin(j*1.225),h=1.717+.702*Math.cos(j*2.433),y=g(x,z);
   raw(s,x,y+h*.65,z,.138,h*1.45,.141,0x694937);
   crowns.push([...s.v(x,y+h*1.313,z),h*.879,h*.944,h*.868,[0x6a903a,0x60812c,0x608739][j%3],j]);
   for(let k=0;k<4;k++){
    let a=k*2.3999,r=.421+.09*Math.sin(a);
    plants.shrub(x+h*r*Math.cos(a),y+h*(k?1.186+.045*k:1.758),z+h*r*Math.sin(a),h*.657,h*(k?.626:.583),h*.641,[0x739142,0x557a39,0x6e8e38,0x657b39][(j+k)%4],j*.377+k)
   }
  }
  plants.bind(429);Understory.topiary(crowns);
  SlopeGarden.bed(s,-24.15,15.032,-11.546,15.484,1.413,.716,1);
  SlopeGarden.bed(s,-3.795,14.052,29.713,14.731,1.733,.612,0);
  SlopeGarden.bed(s,-17.51,29.912,-12.888,30.049,1.531,.721,1);
  for(let [x,z,h]of [[-31,18,115],[-30,14,91],[33,21,102],[31,15,113],[-23,22,87]]){
   let p=s.pt(x,z);planted.push([...p,h,1,height(...p)])
  }
 }
 function tct(s){
  // Two different frontages meet at the corner. A dark flight of steps
  // wraps the east entrance, with the longer south stairs under a truss roof.
  s.base=30.86;
  const q=place(s,0,0,PI/2),floor=1.162;
  s.box(.006,3.829,-1.653,25.191,10.184,36.092,pale);
  s.box(.302,9.246,-4.702,23.671,.718,27.725,concrete);
  const y=(x,z)=>height(...s.pt(x,z))-s.base;
  for(let i=0;i<4;i++)roofUnit(s,-7.12+i*4.605,-10.431,9.618);
  // The upturned parapets adjoin a higher core at the auditorium rear.
  const wedge=(b,x0,x1,z,low,high)=>{
   let p=(x,h,v)=>b.v(x,h,z+v);
   for(let v of [-.42,.42])b.tops.quad(p(x0,7.514,v),p(x1,7.514,v),p(x1,high,v),p(x0,low,v),porcelain,1,1,b.i);
   for(let [x,y]of [[x0,low],[x1,high]])b.tops.quad(p(x,7.514,-.42),p(x,7.514,.42),p(x,y,.42),p(x,y,-.42),powder,1,1,b.i);
   b.tops.quad(p(x0,low,-.42),p(x1,high,-.42),p(x1,high,.42),p(x0,low,.42),concrete,1,1,b.i);
   brace(b,[x0,low+.02,z+.415],[x1,high+.02,z+.415],.047,silver,5)
  };
  wedge(s,-12.42,12.41,16.368,7.862,11.607);
  wedge(q,-16.79,14.49,12.03,12.464,7.973);
  let c=s.ring(-6.629,12.008,3.181,32,1.29);
  s.belt(c,c,8.449,10.263,powder);s.cap(c,10.266,neutral);
  s.box(11.937,5.787,7.983,3.127,13.629,23.52,powder);
  for(let z of [7.044,18.967]){
   raw(s,11.977,6.53,z,.711,11.227,.413,steel);
   for(let i=0;i<92;i++)raw(s,11.976,.915+i*.123,z+.225,.751,.046,.178,0x7b8589)
  }
  function porch(t,south){
   t.box(0,5.725,0,26.442,2.41,8.382,porcelain);
   raw(t,0,6.971,.072,26.474,.091,8.343,silver);
   for(let j=0;j<13;j++)raw(t,-12.819+j*2.108,4.473,.194,.047,.086,7.799,0xc2c3bd);
   for(let j=0;j<13;j++)raw(t,-12.622+j*2.104,5.767,4.208,.026,2.365,.047,0xd5d4d2);
   raw(t,0,4.532,4.227,26.462,.11,.084,steel);
   t.sign('Tan Chin Tuan Lecture Theatre',.338,5.866,4.273,8.14,.686,'#203e61');
   let x=south?-8.84:9.463;
   t.box(x,1.477,3.782,4.636,6.172,.869,porcelain);
   for(let i=0;i<3;i++)raw(t,x,-.068+i*1.476,4.225,4.628,.027,.033,0xd2d3ce)
  }
  // soffits are measured from the entrance landing
  const a=place(s,-.494,20.522),b=place(q,2.8,14.683);
  a.base+=floor+1.145;b.base+=floor+1.145;
  porch(a,false);porch(b,true);
  function lobby(t,x0,x1,xdoor){
   const ze=-3.897;
   t.box(.5*(x0+x1),.752,ze-.153,x1-x0,7.301,.25,0x151e24);
   pane(t,[[x0,ze],[x1,ze]],-1.103,4.521,1.036,1,3,0x1b3949,false,.049);
   if(xdoor!=null){
    raw(t,xdoor,.371,ze+.14,3.437,3.387,.176,pale);
    raw(t,xdoor,.106,ze+.251,2.554,2.601,.116,0x6f6560);
    for(let i of [-1,1]){
     raw(t,xdoor+i*.629,.122,ze+.33,1.203,2.547,.045,0x978773);
     raw(t,xdoor+i*.173,-.044,ze+.389,.034,.594,.064,silver)
    }
    t.sign('Tan Chin Tuan',xdoor,1.857,ze+.302,1.738,.239,'#262423');
    t.sign('Lecture Theatre',xdoor,1.603,ze+.302,1.913,.233,'#262423')
   }
  }
  lobby(a,-12.04,11.365,2.636);
  lobby(place(b,0,1.871),-13.42,13.662,-.789);
  const tread=0x704b41;
  const landing=(t,x,z,w,h,d)=>{
   const p=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>t.pt(x+u*w*.5,z+v*d*.5));
   addShape(p,t.base-2.56,t.base+h,()=>t.base+h);
   raw(t,x,.5*(h-2.311),z,w,h+2.311,d,tread);
   raw(t,x,h-.065,z,w+.02,.126,d+.021,0xa07862)
  };
  const steps=(t,x,z,w,run,n)=>{
   const low=height(...t.pt(x,z+(n-.5)*run))-t.base+.086;
   recordStairs(t,x,z,w,floor,n,run,0,low);
   for(let j=0;j<n;j++){
    let v=z+j*run,h=lerp(floor,low,j/n);
    raw(t,x,(h-2.658)*.5,v,w,h+2.658,run+.022,tread);
    raw(t,x,h-.03,v,w+.003,.06,run+.024,0x916856);
    raw(t,x,h-.036,v+run*.5+.019,w,.026,.023,0xcab8a0)
   }
  };
  landing(s,.066,20.658,26.983,floor,9.022);
  landing(q,1.94,15.694,35.152,floor,7.811);
  steps(s,.064,25.371,26.997,.407,10);
  steps(q,1.94,19.786,35.121,.395,10);
  sideCanopy(s,q);
  let plants=courtNursery(s);
  // The sphere-trimmed shrubs sit in the small diagonal island keyed to
  // the mapped break in the square. The two rows of jets continue beyond.
  const round=[];
  const ox=(x,z,h,r,n)=>{
   const k=y(x,z),v=k+h;
   brace(s,[x,k-.165,z],[x-.218,v-.36,z],.095,0x665036,6);
   for(let [dx,dz,dy,g]of [[-.185,0,.112,1],[.544,.163,-.671,.781],[-.598,-.157,-.803,.716]]){
    brace(s,[x-.063,k+.484,z],[x+dx,v+dy,z+dz],.061,0x72563c,5);
    round.push([...s.v(x+dx,v+dy,z+dz),r*g,.792*r*g,r*g,[0xd7ed66,0xc7e85a,0xd3ea69][n%3],.534*dx+.014*z])
   }
  };
  for(let i=0;i<3;i++){
   let x=-.121+i*3.762,z=40.942+i*3.612;
   ox(x,z,1.864+.041*i,1.121+.051*i,i)
  }
  Understory.topiary(round);
  for(let x of [-11.977,-9.114,-6.445,8.991,10.932,12.337]){
   let w=1.697;
   s.box(x,1.332,24.678,w,.673,1.042,porcelain);
   for(let j=0;j<3;j++)plants.shrub(x-.613+j*.592,1.914,24.685,.474,.412+j*.067,.583,[0x486424,0x30592b,0x688e3b][j],x)
  }
  for(let [u,v,h] of [[-16.661,42.73,68],[-10.786,37.085,51],[-17.46,40.83,65],[-22.941,49.951,94],[21.429,24.61,105]])planted.push([...s.pt(u,v),h,1,y(u,v)+s.base]);
  SlopeGarden.bed(s,-15.21,31.331,-8.062,52.3,1.842,1.471,2);
  plants.bind(410);tctPool(s);winds(s)
 }
 function sideCanopy(s,q){
  const c=place(q,-11.306,17.514);
  c.box(0,12.004,0,17.769,.216,18.29,0xf9f5e4);
  for(let d of [-1,1])for(let k of [-1,1]){
   const x=d*7.348,z=k*5.255;
   c.box(x,.873,z,2.183,1.713,2.519,porcelain);
   for(let i of [-1,1])for(let j of [-1,1]){
    c.post(x+i*.184,6.867,z+j*.184,.058,10.251,silver);
    brace(c,[x+i*.161,10.663,z+j*.167],[x+i*1.473,11.812,z+j*1.061],.046,steel,5)
   }
   for(let j=0;j<10;j++)raw(c,x,1.906+j*1.066,z,.577,.093,.593,steel)
  }
  for(let i=0;i<=6;i++){
   let x=-8.784+i*2.928;
   for(let n of [0,1])raw(c,x,11.884-n*.832,0,.084,.076,18.22,0xd4d1c5);
   for(let j=0;j<14;j++)brace(c,[x,11.882-(j%2)*.821,-9.086+j*1.298],[x,11.882-((j+1)%2)*.821,-9.086+(j+1)*1.298],.032,steel,5)
  }
  for(let j=0;j<=7;j++)raw(c,0,11.838,-9.087+j*2.596,17.681,.126,.079,0xa9afac);
  // Narrow secondary awning over the lecture hall's doors.
  for(let x of [3.102,17.353]){
   q.post(x,2.993,23.966,.126,4.191,steel);
   brace(q,[x,4.133,23.969],[x,5.031,21.352],.069,steel,7)
  }
  for(let j=0;j<7;j++){
   let x=3.051+j*2.404;
   raw(q,x,5.054,21.466,.091,.11,6.091,silver);
   brace(q,[x,4.096,18.685],[x,5.008,23.966],.044,steel,6)
  }
  q.box(10.27,5.162,21.43,14.713,.104,6.179,porcelain)
 }
 // Yeo Chee Kiong, The Wind and Wings. The NTU Museum records a
 // 6.6 m stainless-steel work on the strip of lawn beside the fountain.
 function winds(s){
  const t=place(s,-16.981,65.836,-.734);
  t.base=height(t.x,t.z)+.01;
  const p=new T.Shape();
  p.moveTo(-.432,-.191);p.lineTo(.384,-.191);
  p.bezierCurveTo(.198,1.634,-.014,3.794,.233,4.059);
  p.bezierCurveTo(.416,4.303,.858,4.337,.996,3.911);
  p.bezierCurveTo(1.228,4.117,1.174,4.483,.824,4.537);
  p.quadraticCurveTo(.573,4.626,.381,4.42);p.quadraticCurveTo(.121,4.941,-.339,4.463);
  p.quadraticCurveTo(-.546,4.236,-.267,4.066);
  p.quadraticCurveTo(-.683,3.803,-.294,3.419);
  p.quadraticCurveTo(-.809,2.912,-.346,2.403);
  p.quadraticCurveTo(-.394,.795,-.432,-.191);p.closePath();
  const f=new T.ExtrudeGeometry(p,{depth:.442,curveSegments:13,bevelThickness:.021,bevelSize:.027,bevelSegments:3});
  f.translate(0,0,-.22);
  const brushed=new T.MeshPhongMaterial({color:0xc8c8c2,specular:0xc1bba4,shininess:67});
  const base=mesh(f,brushed);
  base.position.set(...t.v(0,0,0));base.rotation.y=-t.angle;
  recordPrism(t,[[-.424,-.239],[.432,-.239],[.432,.24],[-.424,.24]],-.247,4.48);
  let rows=[],salt=419;const r=()=>((salt=salt*48271%2147483647)/2147483647);
  // Different sized droplets orbit the curved axes of the two wings.
  for(let k of [-1,1])for(let j=0;j<7;j++){
   const n=6+(j+1)%2,d=j/6;
   for(let i=0;i<n;i++){
    let a=tau*i/n+j*2.387,g=.123+r()*.098;
    let radius=(.226+.17*Math.sin(d*PI))*(.912+.134*r());
    let x=-.023+k*(.197+.712*d+.677*radius*Math.sin(a)),y=4.589+d*1.417-.139*Math.sin(a),z=radius*Math.cos(a);
    rows.push([...t.v(x,y,z),g,g,g,0xe2e7de,0])
   }
  }
  for(let k of [-1,1]){
   rows.push([...t.v(k*.953,6.109,-.008),.286,.333,.334,0xf5f5e5,0]);
   rows.push([...t.v(k*.98,6.289,-.065),.225,.264,.235,0xf2f4ee,0]);
   rows.push([...t.v(k*1.052,6.476,-.081),.091,.107,.104,0xf2f4f1,0])
  }
  rows.push([...t.v(.36,2.082,.135),.335,.318,.342,0xdde2dc,0]);
  const glint=CampusLight.theatre(new T.MeshLambertMaterial(),true);
  tileRows(rows,new T.SphereGeometry(1,14,10),glint,{max:237,span:84,threshold:62,far:new T.IcosahedronGeometry(1,0)});
  const nursery=courtNursery(t);
  for(let j=0;j<74;j++){
   let a=2.4*j,v=.95*Math.sqrt((j+.277)/74),x=2.045*v*Math.cos(a),z=2.395*v*Math.sin(a);
   let top=height(...t.pt(x,z))-t.base;
   nursery.shrub(x,top+.328,z,.548,.317+.077*r(),.543,[0x609137,0x567e32,0x486737,0x446333][j%4],a)
  }
  nursery.bind(222)
 }
 function tctPool(s){
  const pool=[[-1.54,50.71],[-1.41,74.91],[7.54,83.86],[7.41,59.66]];
  const level=27.94,hi=level-s.base,nozzles=[];
  each(pool,([x,z],[u,v],L,a)=>{
   let c=place(s,x,z,a);
   raw(c,L*.5,hi-.253,0,L+.298,.712,.484,0x626d76);
   raw(c,L*.5,hi+.119,0,L+.377,.118,.511,0xbbc1bf);
   let count=Math.round(L/.984);
   for(let j=0;j<count;j++)raw(c,j*L/count,hi+.181,0,.018,.01,.51,0x7f8584)
  },true);
  for(let r of [0,1]){
   const x=2.2+r*1.421,z=55.112+r*1.421;
   raw(s,x+.061,hi+.004,z+11.375,.11,.083,22.914,0x859292,-.0052);
   for(let j=0;j<27;j++){
    let v=z+j*.874,u=x+j*.00455;
    s.post(u,hi+.07,v,.051,.122,0x616a68);
    nozzles.push([u,v,j+r*7])
   }
  }
  ReflectionCourt.jetMist(s,nozzles,level,1.727)
 }
 // School of Humanities and Social Sciences. The low, splayed teaching
 // wings face the CHC. Administration is in a higher, long bar to the north.
 function hss(s){
  s.base=0;s.b.y=31.412;
  rearStone(s);lowerFingers(s);courtyard(s);southCorner(s)
 }
 function rearStone(s){
  let core=place(s,3.938,-16.532,-.009);
  core.box(-3.73,18.687,.05,107.46,24.421,10.959,0xd3d2cc);
  core.box(53.713,26.044,0,7.85,9.735,10.937,0xd3d2cc);
  core.box(0,30.971,.033,115.522,.388,11.527,silver);
  for(let k of [-1,1]){
   let a=place(core,k*.086,k*5.521,k===1?0:PI);
   const nb=36,w=3.166;
   for(let j=0;j<5;j++){
    let y=10.858+j*4.015;
    let u=k>0&&j<=2?49.953:57.079,v=k<0&&j<=2?-49.953:-57.067;
    for(let f of [.03,.826,1.716,2.664,3.504])raw(a,(u+v)*.5,y+f,0,u-v,.018,.049,0x878e90);
    for(let i=0;i<nb;i++){
     let x=(i-(nb-1)*.5)*w;
     if(x<v+.81||x>u-.81)continue;
     if(j===4)continue;
     if(j%2===1&&i%8===3){
      pane(a,[[x-1.41,.061],[x+1.41,.061]],y+.018,y+3.042,.905,1,1,0x566978);
      raw(a,x,y+.023,.331,3.062,.154,.744,0x848889);
      continue
     }
     const dir=i%3===0?-1:1;
     for(let t of [-.351,.221]){
      let X=x+dir*w*.223+t;
      let width=t<0?.464:.546;
      raw(a,X,y+1.885,.042,width+.11,2.834,.092,dark);
      raw(a,X,y+1.885,.118,width,2.748,.081,[0x36414a,0x405362,0x50616a,0x26333d][(i+j)%4]);
      raw(a,X,y+2.241,.168,width,.037,.065,steel)
     }
    }
   }
   pane(a,[[-57.122,.025],[57.121,.025]],27.062,30.022,1.761,1,2,0x34566c);
   raw(a,0,27.096,.189,114.442,.16,.514,silver);
   raw(a,0,30.038,.451,114.763,.169,1.018,steel);
   raw(a,0,30.974,.171,115.604,.161,.473,silver);
   for(let i=0;i<36;i++)raw(a,-56.982+i*3.166,25.943,.011,.019,9.995,.028,0xb8b9b5)
  }
  solarRoof(s,30.631,-17.073,31.477,56.49,6.872,30,4);
  solarRoof(s,-33.427,-16.368,31.479,33.692,6.59,18,4);
  s.box(-6.413,24.31,-23.173,9.526,16.648,7.193,0xd6d7d4);
  for(let x of [-9,-3.697])roofUnit(s,x,-19.36,32.673);
  for(let z of [-15.833,-18.698])roofUnit(s,-6.346,z,32.71);
  for(let x of [-1,1]){
   const t=place(core,57.267*x,0,-x*PI/2);
   for(let j=0;j<3;j++)pane(t,[[-3.97,0],[3.976,0]],21.897+j*2.914,24.049+j*2.914,1.276,1,1)
  }
 }
 function lowerFingers(s){
  // Continuous ribbon at the upper level, three courts of different depth.
  const link=[[1.774,-2.348],[14.622,-1.384],[29.63,.371],[43.091,2.881],[64.587,2.875],[64.694,12.421],[40.151,13.638],[18.881,10.635],[6.77,7.769],[1.978,7.796]];
  const west=link.map(([x,z])=>[Math.min(57.259,x),z]);
  s.mass(west,7.24,12.315,0,whiteStone,concrete);
  s.mass(link,18.973,4.181,0,0xf3f2ee,concrete);
  // The curving wing steps out over the sunken garden. Glazing faces the
  // cut, then folds back at the outer end of the projecting sunshades.
  const court=link.slice(0,5).map(([x,z])=>[x,z-.109]);
  for(let y of [15.795,19.266,22.874])each(court,(u,v)=>seam(s,u,v,y,.315,.577,porcelain));
  each(court,([x,z],[u,v],w,axis,k)=>{
   const edge=place(s,x,z,axis);
   let start=k===0?2.008:.765,stop=k===3?13.976:w-.757;
   let count=k===3?3:2;
   for(let j=0;j<count;j++){
    let a=lerp(start,stop,j/count),b=lerp(start,stop,(j+1)/count);
    let mid=(a+b)*.5,W=b-a;
    for(let i=0;i<3;i++){
     if(k===0&&i===0&&j===0)continue;
     let h=[12.701,16.087,19.632][i],q=i===2?.874:.456;
     const door=k===1&&j===1&&i===2;
     if(j===0&&i===2&&k!==2){
      raw(edge,mid,21.397,-.076,.821,.49,.087,0x697072);
      for(let c=0;c<6;c++)raw(edge,mid,21.187+.086*c,-.158,.813,.042,.057,silver);
      continue
     }
     if(door){a=10.145;b=13.108;mid=11.6265;W=b-a}
     let width=door?W:(W-q)*(i===2?.948:i===1?.419:.287);
     const low=door?19.745:h+(i===2?.157:.427);
     const hi=door?22.314:h+(i===2?2.693:2.536);
     raw(edge,mid,(low+hi)*.5,-.095,width+.194,hi-low+.274,.147,0x313941);
     pane(edge,[[mid+width*.5,-.191],[mid-width*.5,-.191]],low,hi,door?.771:1.038,1,2,door?0x325364:0x293e49);
     raw(edge,mid,low-.117,-.193,width+.232,.095,.374,concrete);
     if(i>0&&!door){
      const D=j===1?.864:.591;
      raw(edge,mid,hi+.175,-.5*D,width+.818,.329,D+.173,porcelain);
      for(let sign of [-1,1])raw(edge,mid+sign*(width*.5+.234),(low+hi)*.5,-.321,.223,hi-low+.269,.736,whiteStone)
     }
    }
   }
   for(let j=1;j<=3;j++)raw(edge,w*j/4,17.697,0,.025,10.37,.241,0xc0c4c3)
  });
  const plants=courtNursery(s);
  for(let [idx,x,z,a,w] of [[0,13.634,21.276,.181,10.026],[1,32.952,24.421,.094,10.286],[2,52.913,24.882,-.004,9.946]]){
   let t=place(s,x,z,a);
   const box=(u,y,v,w,h,d,c)=>raw(t,u,y,v,w,h,d,c);
   t.box(0,14.875,-6.371,w-.41,14.864,12.212,porcelain);
   for(let k of [-1,1]){
    let f=place(t,k*(w*.5-.134),-6.082,-k*PI/2);
    for(let j=0;j<3;j++){
     let y=10.022+j*4.074;
     pane(f,[[-4.747,.068],[2.819,.068]],y+.768,y+3.51,1.523,1,2,glass);
     raw(f,-1,y+3.758,.229,8.391,.345,.583,powder);
     raw(f,-1,y+.187,.133,9.363,.221,.443,whiteStone)
    }
   }
   for(let j=0;j<3;j++){
    const y=9.771+j*4.106;
    let w1=w*.5;
    pane(t,[[-w1+.568,-.163],[w1-.522,-.163]],y+.435,y+3.518,1.592,1,2,j===2?0x254158:glass);
    for(let k of [-1,1])box((w1-.339)*k,y+2.005,.135,.621,4.15,1.036,whiteStone);
    box(0,y+.273,.411,w+.063,.789,1.392,whiteStone);
    box(0,y+3.842,.362,w+.025,.588,1.35,porcelain);
    if(j!==2){
     box(0,y+.683,.972,w-.593,.263,.716,concrete);
     for(let k=0;k<17;k++)plants.shrub((k-8)*.532*Math.cos(a)+x,y+.831,z+1.024+Math.sin(a)*(k-8)*.532,.366,.382,.41,k%2?0x668139:0x7c9847,k)
    }
   }
   box(0,22.279,-6.046,w+.306,.382,12.992,pale);
   box(0,22.079,-.693,w+.629,.617,4.381,porcelain);
   solarRoof(t,0,-5.661,22.842,w-1.4,8.118,5,5);
   t.box(-.141,18.656,-16.782,w,9.215,8.181,whiteStone);
   pane(t,[[-w*.418,-20.955],[w*.419,-20.955]],19.603,22.612,1.718,1,2,0x376578);
   if(!idx){
    box(.086,20.731,.552,w+.478,2.623,1.177,0x299081);
    for(let i=0;i<14;i++)box((i-6.5)*.728,20.732,1.187,.066,2.64,.167,0x347262)
   }
  }
  plants.bind(314)
 }
 const whiteStone=0xeeefec;
 function courtyard(s){
  const side=place(s,0,-4.181,-PI/2);
  const q=courtNursery(s);
  // Stepped, planted garden between the two long wings. The accessible
  // longitudinal path continues to the covered walk on the eastern end.
  ramp(side,0,5.761,53.491,2.216,12.741,15.213,concrete,37);
  ramp(side,0,53.491,59.73,2.216,15.213,14.665,concrete,7);
  function lawn(x,z,w,d,y){
   let lo=height(...s.pt(x,z))-1.32;
   let h=Math.max(.211,y-lo);
   s.box(x,y-h*.5,z,w,h,d,0xe3e2dc);
   raw(s,x,y+.011,z,w-.209,.082,d-.184,0x694c39);
   let n=Math.ceil(w/.68),style=Math.abs(Math.round(2*z+x))%4;
   for(let i=0;i<n;i++)for(let j=0;j<2;j++){
    let u=x+(i+.5-n*.5)*(w-.273)/n;
    q.shrub(u,y+.224,z+(j-.5)*.715,.476,.334+.139*Math.sin(i*4.779+x),.479,[0x657933,0x547432,0x6f8e39,0x796239][style],i)
   }
  }
  for(let i=0;i<7;i++){
   for(let k=0;k<3;k++){
    let z=-6.328-k*1.865,x=9.263+i*7.069;
    let h=13.24+.382*i+.794*k;
    lawn(x,z,7.076,1.861,h)
   }
  }
  for(let i=0;i<5;i++)lawn(23.917+7.184*i,-1.74,7.181,1.544,13.579+i*.381);
  for(let i=0;i<8;i++){
   let x=9.611+6.184*i,z=-8.314,y=14.136+.347*i;
   raw(s,x,y+2.461,z,.12,5.816,.13,0x685439);
   for(let k=0;k<7;k++){
    let a=k*2.473,u=x+.821*Math.sin(a),v=z+.726*Math.cos(a),w=y+3.275+.558*k;
    brace(s,[x,y+1.768,z],[u,w,v],k>3?.035:.059,0x76603d,5);
    q.shrub(u,w-.382,v,.814,1.197,.612,[0x547633,0x698958,0x6a8c45][k%3],a)
   }
  }
  q.bind(211);
  // Glass-floored transverse bridge above the terraced garden.
  const bridge=place(s,26.512,-6.328,.04);
  for(let k of [-1,1]){
   raw(bridge,k*1.381,19.627,0,.174,.293,13.743,0xaeb6b5);
   raw(bridge,k*1.392,20.821,0,.066,.074,13.735,silver);
   for(let j=0;j<9;j++)raw(bridge,k*1.386,20.246,-6.834+1.707*j,.054,1.223,.07,silver);
   bridge.tops.quad(bridge.v(k*1.342,19.752,-6.751),bridge.v(k*1.342,20.699,-6.751),bridge.v(k*1.342,20.699,6.745),bridge.v(k*1.342,19.752,6.745),0x99b5b7,1,1,s.i)
  }
  for(let j=0;j<9;j++)raw(bridge,0,19.715,-6.807+j*1.704,2.933,.116,.11,silver);
  let glass=new Batch();
  glass.quad(bridge.v(-1.316,19.763,-6.784),bridge.v(-1.316,19.763,6.784),bridge.v(1.316,19.763,6.784),bridge.v(1.316,19.763,-6.784),0x8ec2cc);
  glass.build(new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.56,depthWrite:false,specular:0xd5ffff,shininess:57}),false,false);
  recordPrism(bridge,[[-1.37,-6.746],[1.37,-6.746],[1.37,6.746],[-1.37,6.746]],19.508,20.835)
 }
 function southCorner(s){
  // Four-storey slotted façade over a recessed ground floor.
  const p=[[-48.301,-10.491],[-.741,-10.491],[-.74,23.585],[-48.378,24.292]];
  facade(s,p,6.736,20.729,5,0xedece7,3.206);
  let t=place(s,-24.459,24.367,-.0147);
  for(let i=0;i<=13;i++)raw(t,-23.944+i*3.684,18.91,0,.108,16.931,.934,silver);
  for(let y of [15.162,19.288,23.337,27.311])raw(t,.029,y,.14,48.16,.387,1.101,porcelain);
  for(let i=0;i<4;i++){
   let x=-17.844+i*11.31;
   raw(t,x,19.319,.431,.437,16.341,.761,0xc9cbc8);
   for(let k=0;k<4;k++)raw(t,x+.144,15.889+k*3.231,.892,.126,2.973,.352,0x747a78)
  }
  solarRoof(s,-24,-2.441,27.776,40.612,9.639,22,6);
  for(let x of [-41,-30,-19,-8])solarRoof(s,x,15.785,27.776,9.785,12.786,5,7);
  for(let u=0;u<8;u++)roofUnit(s,-42.821+u*5.018,5.751,27.522);
  // Last bay turns towards Nanyang Drive.
  let a=place(s,-48.97,4.338,PI/2);
  for(let j=0;j<4;j++){
   let y=11.17+j*4.119;
   raw(a,4.256,y+.14,.066,30.993,.49,1.011,porcelain)
  }
  a.box(6.228,13.647,1.826,20.631,.592,4.523,pale);
  for(let i=0;i<4;i++)a.box(-2.89+i*6.141,11.197,3.586,.235,5.417,.237,silver);
  a.sign('Singapore Hokkien Huay Kuan Building',5.95,13.521,4.205,11.372,.684,'#f2f0df');
  raw(a,5.95,13.491,4.124,12.04,.907,.112,0x193852);
  // The side entrance sits on a shallow apron, below a projecting canopy.
  a.box(6.229,9.141,2.191,19.964,1.435,4.864,concrete);
  ramp(a,6.19,4.555,7.566,19.89,9.91,9.179,concrete,8);
  pane(a,[[-3.868,.704],[15.919,.704]],9.616,13.331,1.316,1,2,0x335b68);
  for(let j=-1;j<=1;j++){
   let u=6.31+j*3.029;
   for(let k of [-1,1]){
    let x=u+k*.676;
    raw(a,x,11.271,.797,1.339,2.713,.122,0x35525e);
    raw(a,x,11.154,.881,1.264,2.234,.06,0x547989);
    raw(a,x-k*.545,11.162,.949,.045,.77,.042,silver);
    raw(a,x,11.101,.947,1.221,.063,.046,0xf3f2eb)
   }
  }
  const b=place(s,1.88,-.11,.051);
  b.box(0,15.872,.066,6.483,14.921,16.27,whiteStone);
  pane(b,[[-3.098,8.364],[3.08,8.364]],13.27,22.92,1.226,3,5,0x86a7ae)
 }
 function detailed(b){return b.id===-21406048||b.id===49967874}
 return {spms,rtp,wkw,clear,detailed,level,registrar,tct,tiled,hss}
})();
