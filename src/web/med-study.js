'use strict';
// Study furniture. The tours distinguish mustard privacy bays on the
// 24-hour level from navy work pods and sage booth seats in Quiet Study.
const MedStudy=(()=>{
 const {white,L,grey,linen,steel,coal,walnut,rail,glazing,slat}=MedLibrary;
 const {deck,label,strip,ceiling,display}=MedSurface;
 const {cup,laptop}=EducationCentre;
 const ivory=0xf5f3ec,blue=0x2f455a,olive=0xa79d39,ink=0x1f2429,oak=0xc89965,sage=0x94a599,lemon=0xd4c871,scarlet=0xb74731;
 function chair(r,x,y,z,k=1,who=null,what='坐下自习',colour=0x27303c){
  let h=r.actions.length;
  if(who)HonStudy.chair(r,x,y,z,k,who);
  else{
   r.deck=y;r.chair(x,z,k===1?0:PI,colour);
   r.hit(x,y,z,.458,.844,.451)
  }
  if(!who){
   r.action(x,y,z+k*.322,1.407,what,()=>Venues.sit(r.v(x,y+1.248,z),r.site.angle+(k===1?0:PI)),.072,.172)
  }
 }
 function carrel(r,x,y,z,d,tint,n,who=null){
  const w=1.467,l=1.492;
  r.part('fabric',x,y+.716,z-.363*d,w,1.416,.091,tint);
  r.hit(x,y,z-.363*d,w,1.429,.096);
  for(let k of [-1,1]){
   const u=x+k*w*.48;
   r.part('fabric',u,y+.705,z+.336*d,.082,1.386,l,tint);
   r.hit(u,y,z+.336*d,.086,1.397,l);
   r.box(u,y+.086,z+.333*d,.089,.135,l-.04,0x52575b);
   r.box(u,y+.373,z,.055,.734,.681,white)
  }
  r.box(x,y+.734,z,w-.114,.038,.712,0xf2f0e6);
  r.hit(x,y,z,w-.076,.766,.682);
  r.box(x,y+.877,z-.286*d,.333,.124,.042,0xefefe7);
  r.box(x+.094,y+.873,z-.257*d,.103,.068,.04,ink);
  chair(r,x,y,z+.672*d,d,who,'在隔间自习');
  if(!who&&n%3===0)laptop(r,x,y+.755,z,d);
  if(n%3!==2)cup(r,x-.443,y+.758,z-.091*d,true)
 }
 function booth(r,x,y,z,a,tone,who=null){
  const c=Math.cos(a),s=Math.sin(a),q=(u,h,v)=>[x+u*c-v*s,y+h,z+u*s+v*c];
  const box=(k,u,h,v,w,l,d,col,ax=0)=>r.part(k,...q(u,h,v),w,l,d,col,-a,ax);
  for(let d of [-1,1]){
   const u=d*.609;
   box('fabric',u,.821,.026,.104,1.272,1.137,tone);
   for(let k of [-1,1])box('stone',u,.109,k*.421,.039,.218,.056,steel)
  }
  box('fabric',0,.768,.527,1.174,1.389,.137,tone);
  box('fabric',0,.417,.095,1.134,.164,.646,0xd9c4aa);
  box('fabric',0,.683,.361,1.105,.504,.194,0xdccfb9,.156);
  box('stone',-.327,.666,-.375,.634,.056,.451,0xdcb88d);
  box('stone',-.293,.622,-.373,.538,.022,.343,0x574d3f);
  if(!who&&r.rand()>.56)cup(r,...q(-.462,.695,-.391));
  r.hit(x,y,z,1.279,1.471,1.121,false,a);
  if(who)KentReading.readerAt(r,x,y,z,a,...who);
  else{
   const p=q(0,0,-.674);
   r.action(...p,1.427,'靠在软座上',()=>Venues.sit(r.v(x,y+1.261,z),r.site.angle+a,true),.274,.192)
  }
 }
 function diningTable(r,x,y,z,n=3,colour=0xeee4d5,guest=null){
  const w=1.039*n+.217;
  r.deck=y;r.desk(x,z,w,1.249,.747,colour);
  r.hit(x,y,z,w,.752,1.24);
  for(let j=0;j<n;j++)for(let k of [-1,1]){
   const u=x+(j-(n-1)/2)*1.039;
   const person=j===1&&k===-1?guest:null;
   chair(r,u,y,z+.867*k,k,person,'在长桌前坐下',y===L[3]?0xaf3330:0x353332);
   if(!person&&r.rand()>.815)laptop(r,u,y+.747,z+.28*k,k);
   if(r.rand()>.792)cup(r,u+.371,y+.746,z+.182*k)
  }
 }
 function carrels(r){
  const y=L[1];r.deck=y;
  strip(r,1.949,y,-29.104,25.089,6.761,0xb2aea5);
  strip(r,1.948,y,-33.817,16.919,3.174,0xd0cdc1);
  strip(r,14.524,y,-16.014,10.492,17.261,0xb1ada2);
  ceiling(r,1.91,-28.331,L[2],23.418,8.136,8,3,1);
  ceiling(r,1.806,-33.884,L[2],13.574,3.672,5,1,1);
  ceiling(r,14.754,-13.298,L[2],10.992,18.278,4,5,1);
  strip(r,12.712,y,-1.916,6.423,9.032);
  ceiling(r,12.769,-1.629,L[2],6.541,10.979,2,3,1);
  for(let row=0;row<2;row++)for(let j=0;j<5;j++){
   const u=-3.434+j*1.487,v=-30.997+row*4.572;
   carrel(r,u,y,v,row? -1:1,olive,row*5+j,row&&j===1?['msl24','Arjun']:null)
  }
  for(let n of [0,1,3,4])booth(r,7.499,y,-32.934+n*1.799,-PI/2,0xb8ac8e);
  for(let j=0;j<3;j++){
   const v=-21.326+j*4.764;
   for(let k=0;k<3;k++)carrel(r,14.203+1.485*k,y,v,1,olive,j*3+k)
  }
  // Atrium window counter. Leave the east passage clear all the way
  // from the PL1 landing to the curved glass wall.
  r.wood(9.758,y+.811,-12.718,.76,.059,18.639,0xd3af7b);
  r.hit(9.769,y,-12.718,.722,.843,18.538);
  for(let n=0;n<13;n++){
   const z=-21.156+n*1.417;
   r.chair(10.431,z,-PI/2,ink);
   r.hit(10.431,y,z,.452,.892,.457);
   if(n%4===2)cup(r,9.861,y+.841,z-.359);
   if(n%2)r.wood(9.783,y+.399,z,.679,.817,.083,oak);
   r.action(10.941,y,z,1.297,'靠中庭坐下',()=>Venues.sit(r.v(10.419,y+1.241,z),r.site.angle-PI/2),.227)
  }
  for(let j=0;j<5;j++)booth(r,-8.714,y,-29.734+j*1.696,PI/2,0xbbad8e);
  for(let [x,z]of [[-5.774,-26.767],[5.564,-32.211],[13.964,-23.72],[13.511,-9.372]]){
   r.wall(x,z,.544,.494,y,4.089,white);r.box(x,y+.075,z,.585,.173,.538,grey)
  }
  label(r,'24-HOUR  STUDY',11.547,y+2.523,-4.389,2.93);
  r.box(11.535,y+2.563,-4.473,3.12,.421,.092,blue);
  for(let u of [10.55,12.37])r.box(u,y+3.352,-4.467,.022,1.498,.022,grey);
  r.wall(-7.715,-18.734,9.911,6.089,y,4.127,white);
  r.box(-7.954,y+1.135,-21.823,2.072,2.206,.074,grey);
  r.print.sign('EL1',-7.911,y+2.362,-21.871,.793,.358,PI,'#263641','#fffdec')
 }
 function studio(r){
  const y=L[1],vx=15.901;
  r.wall(17.535,-7.181,5.494,.157,y,4.133,linen);
  r.wall(17.513,4.03,5.523,.16,y,4.143,linen);
  r.wall(vx,-1.419,5.862,.214,y,4.061,white);
  for(let z of [-4.316,1.241]){
   const rec=z<0;
   const u=rec?14.209:14.861;
   for(let d of [-1,1])r.wall(u,z+1.838*d,.147,1.991,y,4.141,white);
   r.wall(u,z,.194,2.11,y+2.473,1.663,white);
   label(r,rec?'Recording Room':'Post-editing',u-.132,y+2.762,z,2.672,-PI*.5);
   const x=rec?17.177:17.633;
   strip(r,x,y,z,rec?5.496:4.773,5.027,rec?0x8e9594:0xe4dac9);
   ceiling(r,x,z,L[2],rec?5.713:4.963,5.092,2,2);
   if(rec){
    for(let j=0;j<50;j++)r.box(19.921+.095*Math.sin(j*1.713),y+1.893,z-2.468+j*.099,.065,3.769,.196,j%3===1?0x128958:0x239761,Math.sin(j)*.438);
    r.box(17.99,y+3.031,z-1.326,1.034,.1,.282,0x3f4441);
    r.lamp(17.99,y+2.968,z-1.314,.861,.056,.243)
   }
   const top=rec?1.153:.752;
   r.deck=y;r.desk(x,z-1.075,2.581,.784,top,rec?0x282d2e:0xc79352,true);
   r.hit(x,y,z-1.075,2.604,top,.774);
   for(let i of [-1,1]){
    const v=x+.427*i;
    r.box(v,y+top+.261,z-1.232,.043,.573,.063,ink);
    r.box(v,y+top+.467,z-1.216,.734,.448,.054,0x202426);
    r.box(v,y+top+.477,z-1.179,.689,.402,.025,rec?i===1?0x146a44:0x28447b:0x120e14);
    if(!rec)chair(r,v,y,z-.373,1)
   }
  }
  r.box(17.706,y+1.865,-1.274,4.132,1.522,.113,0x141818);
  r.wall(15.735,5.271,2.468,1.063,y,2.051,0x225085);
  for(let i=0;i<4;i++)for(let j=0;j<6;j++){
   const u=14.844+.442*i,z=4.681,h=y+.228+j*.311;
   r.box(u,h,z,.432,.301,.121,0xabb0a9);
   r.box(u+.143,h,z-.069,.061,.094,.024,ink)
  }
  r.print.sign('BookStation',15.695,y+2.392,4.542,2.422,.317,PI,'#174e89','#f1f8fa')
 }
 function quiet(r){
  const y=L[2];
  r.deck=y;
  // Quiet Study 1 occupies the long angled wing. The blue bays are
  // split by a clear transverse aisle, bookended by pale green booths.
  for(let i=0;i<3;i++){
   const z=-10.977+7.057*i,x=-11.879-i*1.287;
   strip(r,x,y,z,13.116,6.986,0xb6b2a7);
   ceiling(r,x,z,L[3],13.114,6.99,4,2,1);
   for(let j=0;j<4;j++){
    const u=x-2.477+1.469*j;
    for(let k of [-1,1])carrel(r,u,y,z+.419*k,k,blue,i+j,i===1&&j===2&&k===1?['msq1','Hui']:null)
   }
   for(let k=0;k<3;k++)booth(r,x-4.533,y,z-2.229+1.606*k,PI/2,sage);
   r.wall(x+3.688,z,.494,.492,y,4.119,white)
  }
  // A continuous birch sill curves with the outer line of windows.
  for(let j=0;j<8;j++){
   const v=-13.55+3.743*j,u=MedLibrary.left(v)+1.979;
   const p=[u+.411,v-1.867],q=[u-.412,v+1.866];
   slat(r,p,q,y+.754,.059,.823,0xe1bf8f,'wood');
   r.hit(u,y,v,.783,.813,3.771,false,.215);
   for(let k of [-1,1]){
    const x=u+.708-.196*k,z=v+.915*k;
    r.chair(x,z,-PI*.5+.217,ink);
    r.hit(x,y,z,.538,.84,.481);
    r.action(x+.433,y,z,1.3,'在长窗边看书',()=>Venues.sit(r.v(x,y+1.23,z),r.site.angle-PI*.5+.217),.163)
   }
  }
  for(let j=0;j<2;j++){
   const z=j?12.829:8.689,x=j?-16.436:-15.816;
   diningTable(r,x,y,z,5,ivory)
  }
  // Quiet Study 2 has shared tables rather than high cubicle partitions.
  // Keep a clear view out across the curved, north-east-facing bay.
  ceiling(r,2.204,-27.915,L[3],22.443,7.546,6,2,2);
  strip(r,2.218,y,-28.382,23.496,7.817,0x978b7f);
  strip(r,2.055,y,-34.018,17.07,3.38,0x908578);
  for(const x of [-5.483,1.693,8.613])diningTable(r,x,y,-28.566,5,ivory,x>8?['msq2','Theo']:null);
  for(const x of [-2.522,5.892])diningTable(r,x,y,-33.249,4,ivory);
  for(let j=0;j<5;j++){
   const z=-21.39+j*4.915;
   diningTable(r,16.738,y,z,4,white);
   if(j<4)booth(r,10.284,y,z+.637,PI/2,0x98ac9c)
  }
  strip(r,14.759,y,-10.092,10.734,26.482,0x9f8e80);
  ceiling(r,14.789,-10.127,L[3],10.581,25.972,4,8,2);
  label(r,'QUIET STUDY   1',-12.628,y+2.437,7.148,2.838);
  label(r,'QUIET STUDY   2',12.491,y+2.384,-2.019,2.881);
  for(const [x,z] of [[-12.628,7.14],[12.491,-2.024]]){
   for(let k of [-1,1])r.box(x+k*.976,y+3.272,z,.02,1.637,.02,steel)
  }
  r.action(-8.976,y,5.141,1.725,'读校园小记',()=>MedStacks.catalogue(r,r.mslLoan??0),.211);
  r.action(12.51,y,-6.364,1.56,'读校园小记',()=>MedStacks.catalogue(r,r.mslLoan??1),.211)
 }
 function build(s,r){carrels(r);studio(r);quiet(r)}
 return {build,chair,diningTable,carrel,booth}
})();
