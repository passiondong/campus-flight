'use strict';
// Reusable lounge furniture. Local -Z is forward, including the seat
// action, so the avatar looks at the display rather than through the back.
const CollegeRooms=(()=>{
 const {ivory,white,linen,clay,steel,grey,oak,walnut,mahogany,coal,navy}=CollegeSouth;
 function couch(r,x,y,z,a=0,n=2,col=0x716256,accent=0xa6304a,seatName='坐上沙发',width=.755){
  const sn=Math.sin(a),cs=Math.cos(a),W=n*width+.231;
  const at=(k,u,h,v,w,l,d,c,t=0,b=0)=>r.part(k,x+cs*u-sn*v,y+h,z+sn*u+cs*v,w,l,d,c,-a,t,b);
  for(let i of [-1,1]){
   for(let j of [-1,1])at('wood',i*(W/2-.085),.069,j*.249,.087,.139,.094,mahogany);
   at('frCushion',i*(W/2-.073),.404,-.042,.147,.583,.84,col)
  }
  at('stone',0,.198,-.021,W-.123,.226,.766,col);
  at('frCushion',0,.623,.316,W-.015,.763,.185,col,.094);
  for(let i=0;i<n;i++){
   const v=(i-(n-1)/2)*width;
   at('frCushion',v,.364,-.059,width-.008,.192,.722,col);
   at('frCushion',v,.743,.197,width-.011,.559,.161,col,.16);
   if(accent&&(i===0||n===2))at('frCushion',v,.703,.03,.481,.476,.143,accent,.344,-.19+.281*i);
   if(seatName){
    const u=x+v*cs,l=z+v*sn;
    r.action(u+sn*.675,y,l-cs*.675,1.012,seatName,()=>Venues.sit(r.v(u+.065*sn,y+1.232,l-.065*cs),r.site.angle+a,true),.146,.413)
   }
  }
  r.hit(x,y,z,W,.878,.852,false,a);
  r.shade(x,y,z,W-.061,.798,.872,.593,a)
 }
 function coffee(r,x,y,z,w=1.07,d=.767,wood=walnut){
  r.wood(x,y+.392,z,w,.081,d,wood);
  for(let i of [-1,1])for(let j of [-1,1])r.wood(x+i*(w*.5-.071),y+.195,z+j*(d*.5-.067),.076,.39,.083,wood);
  r.hit(x,y,z,w,.44,d)
 }
 function lamp(r,x,y,z,tall=1.472){
  r.part('disc',x,y+.022,z,.196,.043,.196,steel);
  r.part('rod',x,y+tall/2,z,.018,tall,.018,steel);
  r.part('dish',x,y+tall,z,.226,.309,.226,0xffedb7,0,PI);
  r.lamp(x,y+tall-.152,z,.248,.043,.238,0xffdfa2);
  r.shade(x,y,z,.37,.37,.563,.442)
 }
 function plant(r,x,y,z,h=1.684){
  r.part('dish',x,y+.229,z,.303,.448,.303,0x474236);
  r.part('disc',x,y+.442,z,.321,.057,.321,0x332a24);
  r.part('disc',x,y+.469,z,.283,.011,.283,0x422a21);
  r.hit(x,y,z,.541,.514,.541);
  for(let j=0;j<4;j++){
   const a=j*1.991,u=x+Math.sin(a)*.223,v=z+Math.cos(a)*.216,level=y+(1-j*.14)*h;
   r.beam([x,y+.443,z],[u,level,v],.025,0x5e5437,'rod');
   for(let i=0;i<5;i++){
    const b=i*2.355+a,c=Math.cos(b),s=Math.sin(b);
    const l=.303+.11*r.rand();
    r.part('soft',u+.39*l*c,level-.054*i+.075,v+.39*l*s,.228,.043,.082,[0x455f37,0x548436,0x70964a][i%3],-b,0,.467)
   }
  }
 }
 function books(r,x,y,z,len,number=9,a=0){
  const colors=[0x2d5354,0x763c3d,0xdfcc96,0xa04935,0xc6bea4,0x828253,0x2a424c,0xa35050,0xe3ce96,0x648287];
  const l=len/number;
  for(let k=0;k<number;k++){
   const h=.189+.128*r.rand(),col=colors[Math.floor(colors.length*r.rand())],u=(k-(number-1)*.5)*l;
   const X=x+u*Math.cos(a),Z=z+u*Math.sin(a);
   r.box(X,y+h/2,Z,l*(.8+.195*r.rand()),h,.192,col,-a);
   if(k%2===0)r.box(X,y+h*.781,Z,l*.827,.014,.196,0xf7e1a7,-a)
  }
 }
 function volume(r,x,y,z,col=navy,a=.178,w=.214,d=.277){
  for(let i of [0,.049])r.box(x,y+i+.006,z,w,.009,d,col,a);
  r.box(x,y+.031,z,w-.013,.046,d-.016,0xd9ceb9,a);
  r.box(x,y+.063,z,w*.48,.006,.02,0xe8deac,a)
 }
 function schoolArt(r,k,x,y,z,w,h,a=0,shade=false){
  // Original skyline cut from a sequence of room bays. Draw once in
  // the existing print atlas and reuse it on the monitor and posters.
  r.graphic('tc-illustration-'+k,486,298,(c,W,H)=>{
   c.save();c.scale(W/486,H/298);
   const b=c.createLinearGradient(0,0,0,298);
   b.addColorStop(0,shade?'#1b1941':'#496984');b.addColorStop(1,shade?'#aa5b7b':'#e5b68e');
   c.fillStyle=b;c.fillRect(0,0,486,298);
   c.fillStyle='#ffd891';c.beginPath();c.arc(363,113,65,0,tau);c.fill();
   for(let [x,y,w,col]of [[365,121,65,'#914662'],[334,118,27,'#844361'],[157,57,104,'#58284b'],[100,24,55,'#4a2046'],[193,125,67,'#331d40']]){
    c.fillStyle=col;c.fillRect(x,y,w,290);
    for(let u=x+6;u<x+w-7;u+=9)for(let v=y+10;v<220;v+=10){
     c.fillStyle=(u+v*2)%13>8?'#fddcb2':'#334259';c.fillRect(u,v,5,5)
    }
   }
   for(let i=0;i<48;i++){
    c.fillStyle=i%2?'#192640':'#252245';c.beginPath();c.arc(10.8*i,234+16*Math.cos(i*.47),36+13*Math.sin(i*2.11),0,tau);c.fill()
   }
   c.fillStyle='#152039';c.fillRect(0,238,486,60);
   c.fillStyle='#fff2c3';c.font='700 19px Segoe UI';c.fillText(k,26,272,448);
   c.restore()
  },x,y,z,w,h,a)
 }
 function uplight(r,x,y,z,w,d,h,col=linen){
  r.part('soffit',x,y+h-.024,z,w,.064,d,col);
  const rows=Math.max(1,Math.floor(w/2.69)),cols=Math.max(1,Math.floor(d/2.78));
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
   const u=x+((i+.5)/rows-.5)*w,v=z+((j+.5)/cols-.5)*d;
   r.part('disc',u,y+h-.076,v,.161,.044,.161,0x625b50);
   r.lamp(u,y+h-.107,v,.144,.039,.148,0xffedb3)
  }
 }
 return {couch,coffee,lamp,plant,books,volume,schoolArt,uplight}
})();
