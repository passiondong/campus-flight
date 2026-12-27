'use strict';
// South gate tower pair centred on the mapped pavilions. The centre is a
// detached name wall. The road divides to either side of that wall.
const jiulongEntry=[-99.1,659.9,-.062];
function southPaving(c){
 c.save();c.translate(...jiulongEntry.slice(0,2));c.rotate(jiulongEntry[2]);
 c.fillStyle='#bab7af';
 c.beginPath();c.moveTo(-53,-12.4);c.lineTo(53,-12.4);c.lineTo(53,13);
 c.lineTo(24,32);c.lineTo(24,72);c.lineTo(-24,72);c.lineTo(-24,32);c.lineTo(-53,13);c.fill();
 c.fillStyle='#d6ccb9';c.fillRect(-49.53,-9.4,99.06,21.82);
 c.fillStyle='#c9c6bf';c.fillRect(-11,-7,22,34.11);
 for(let j=0;j<22;j++){c.fillStyle='#a59e96';c.fillRect(j-10.77,-3.4,.069,15.6)}
 c.fillStyle='#d8cdb6';c.fillRect(-20.35,-61.2,40.7,25.79);
 for(let j=0;j<17;j++){
  c.fillStyle='#bfb092';c.fillRect(j*2.42-19.35,-60.02,.118,22.03);
  c.fillStyle='#baa998';c.fillRect(-19.64,-60.09+j*1.36,39.28,.09)
 }
 for(let sign of [-1,1]){
  c.fillStyle='#799454';c.fillRect(sign*15.6-3.61,-58.57,7.22,16.49);
  c.fillStyle='#8faf5a';c.fillRect(sign*15.6-3.21,-58.08,6.42,15.52);
  for(let j=0;j<4;j++)planted.push([-99.1+sign*26+j*.51,687.3+j*9.73,60+j*6,1])
 }
 c.restore()
}
function southPavilion(s,side){
 const [x,z]=jiulongEntry;
 s.x=x;s.z=z;s.base=height(x,z);
 const u=side*27.884,beige=0xf2f2ef,edge=0xc8cace,trim=0xdcdeda,ink=0x374861;
 const tower=setAxis(s,u,-.66);tower.base=s.base;
 tower.block(0,0,6.17,8.48,-1.62,12.01,0,beige,trim);
 for(let sign of [-1,1]){
  tower.block(sign*2.65,0,1.11,8.86,-1.71,11.93,0,0xebedee,trim);
  tower.box(0,1.623,sign*4.24,3.96,2.143,.15,ink);
  for(let j=-3;j<=3;j++)tower.box(.61*j,1.623,sign*4.37,.069,2.165,.11,0x809197);
  tower.box(0,2.713,sign*4.33,4.15,.161,.344,edge);
  tower.box(0,1.7,sign*4.357,3.926,.058,.069,0x84949a);
  for(let j=0;j<14;j++)tower.box(0,j*.54+3.44,sign*4.257,5.82,.024,.027,0xb6b0a6);
  for(let j=0;j<9;j++)tower.box(3.09*sign,1.09+j*1.08,0,.049,.031,8.02,0xada89d);
  tower.box(0,9.16,sign*4.25,5.79,.11,.11,0xb3ada3);
  for(let a of [-2.45,2.45]){
   tower.box(a,10.28,sign*4.52,.27,1.41,1.19,trim);
   brace(tower,[a,9.04,sign*4.38],[a,10.28,sign*5.58],.154,trim)
  }
 }
 tower.box(0,10.62,0,9.71,.59,11.84,edge);
 tower.box(0,10.97,0,9.93,.21,12.15,0x8b8780);
 tower.box(0,11.59,0,6.5,1.3,8.51,0xe4e4df);
 tower.box(0,12.26,0,6.69,.14,8.72,0xa3a29d);
 // A shallow, stone-on-stone version of the seal is inset in each pier.
 const detail=Nantah.facade(tower),fog=0xc1c3bf;
 for(let sign of [1,-1]){
  const y=8.71,z=4.353*sign;
  for(let j=0;j<42;j++){
   const a=j/42*tau,b=(j+1)/42*tau;
   for(let rad of [.858,.607])brace(tower,[rad*Math.cos(a),y+rad*Math.sin(a),z],[rad*Math.cos(b),y+rad*Math.sin(b),z],.037,0xd6d7cd,5)
  }
  const shape=[[-.54,.31],[.541,.31],[0,-.623]];
  shape.forEach(([u,v],j)=>{
   const [x,w]=shape[(j+1)%3];brace(tower,[u,y+v,z],[x,y+w,z],.042,0xdfdfd7,5)
  });
  for(let g of [-1,0,1])detail(g*.12,y-.039,z,.049,.294,.08,fog);
  for(let [d,w] of [[.146,.37],[.079,.44],[-.133,.382]])detail(0,y+d,z,w,.038,.08,0xd8d6cb);
  for(let t of [-1,1]){
   detail(1.985*t,5.27,4.38*sign,.05,8.2,.061,0xa8a8a3);
   detail(2.21*t,9.875,4.406*sign,.158,.838,.19,0x9c9e9b)
  }
 }
 // The narrow canopy shades a three-sided glass booth on the side
 // facing the traffic. Low buildings set back from the name wall.
 const b=Nantah.facade(s),dark=0x3b4b50,al=0xcaccc8;
 const win=u-side*3.879;
 s.block(win,.703,1.66,5.88,-1.68,4.591,0,dark,al);
 for(let i=0;i<7;i++)b(win-side*.847,1.328,-2.09+i*.888,.086,2.806,.071,al);
 for(let i=0;i<4;i++)b(win-side*.741+.5*i*side,1.388,3.653,.048,2.64,.057,al);
 b(win,2.764,.695,1.798,.149,6.056,fog);b(win,.642,.695,1.798,.277,6.056,fog);
 b(win-side*.34,3.354,.666,2.978,.219,6.836,0xbebdb9);
 for(let i=0;i<8;i++)b(win-side*.28,3.473,-2.43+i*.888,2.976,.039,.041,0x9da9ab);
 for(let k of [-1,1])b(win-side*1.183,1.7,k*2.384+.79,.117,3.5,.115,0xb5b6b0);
 const len=side>0?17.019:18.566,ext=u+side*(len*.5+2.691);
 const zz=side>0?1.127:-3.228,ht=side>0?3.568:3.138;
 s.block(ext,zz,len,6.525,-1.766,ht+1.688,0,0xe0e1de,0x909491);
 b(ext,ht+.078,zz,len+.484,.341,7.08,0xe8eae5);
 b(ext,ht+.265,zz,len-.165,.072,6.271,0xb2b7b5);
 for(let j of [-1,1]){
  b(ext,ht-.337,zz+j*3.255,len+.106,.13,.192,al);
  for(let i=0;i<5;i++){
   const x=ext+(i-2)*(len-1.92)/5;
   b(x,ht-1.47,zz+j*3.286,2.32,1.43,.094,dark);
   for(let t of [-1,1]){
    b(x+1.136*t,ht-1.47,zz+j*3.354,.082,1.472,.077,al);
    b(x,ht-1.47+t*.724,zz+j*3.354,2.277,.081,.109,al)
   }
   b(x,ht-1.47,zz+j*3.354,.071,1.472,.071,al)
  }
 }
 const tip=side*10.09;
 s.box(tip,1.99,2.88,2.31,5.33,2.45,beige);
 s.box(tip,4.81,2.89,2.42,.77,2.56,edge);
 s.box(tip,5.246,2.89,2.493,.164,2.675,0xffffff);
 s.box(tip,3.04,4.174,.121,1.634,.11,0x867f70);
 s.box(tip,4.35,2.91,2.09,.11,2.54,trim);
 for(let j=0;j<6;j++)s.box(tip,1.59+j*.49,4.137,2.01,.031,.031,edge);
 // Contracted metal gates parked against the tower side.
 for(let j=0;j<9;j++){
  let v=u-side*(5.201+j*.231),lo=height(...s.pt(v,2.8))-s.base;
  s.post(v,lo+.95,2.81,.046,1.91,0x535d60);
  if(j<8)for(let y of [lo+.34,lo+1.18])brace(s,[v,y,2.78],[v-side*.231,y+.56,2.78],.041,0x8d9a98,4)
 }
 if(side>0)return;
 s.box(0,1.27,2.82,18.28,3.29,1.26,0xefede9);
 s.box(0,.09,2.82,18.28,.29,1.36,0x978a79);
 s.box(0,2.94,2.82,18.26,.14,1.53,0xc8c4b5);
 for(let k=0;k<11;k++)s.box(-8.3+1.66*k,1.56,3.447,.021,2.69,.024,0xb6b19c);
 for(let i=0;i<4;i++)s.sign('东南大学'[i],-4.68+i*3.12,1.927,3.511,1.634,1.72,'#ba9148');
 s.sign('S O U T H E A S T    U N I V E R S I T Y',0,.673,3.505,8.796,.563,'#a27a32');
 s.sign('SOUTHEAST UNIVERSITY',0,1.7,2.15,13.66,1.16,'#9f7838',PI);
 JlhSouth.circle(s);
}
