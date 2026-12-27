'use strict';
// Brick-tiled passages and painted soffits, with occasional open
// sections at the reading terraces. Room divisions are inferred.
const BbaHalls=(()=>{
 const {F,M,L,U,V,H,T:roof,levels}=BizTwo;
 const {axis,shellBox:box,boards}=ArtsLink;
 const {door}=HonAccess;
 const white=0xebe8dc,wall=0xe7e6dd,warm=0xf0ebdf,blue=0x223b58,grey=0x8e9390,
  oak=0x95664d,brick=0x925f4c,brown=0x855546,zinc=0x717471,iron=0x404449,yellow=0xeac460;
 function arch(r,a,y,h,key){
  const {w,q,t}=a;
  const tint=key===3?yellow:key===2?0xc2cbb9:key===5?0xd8d2c2:0xe6dfcc;
  const n=Math.max(1,Math.round(w/4.649));
  r.box(...q(w/2,y+h),w,.123,4.601,tint,-t);
  r.part('quarry',...q(w/2,y-.033),w+.013,.094,4.474,key===3?0x915742:brick,-t);
  for(let i=0;i<n;i++){
   const p=(i+.447)*w/n;
   r.box(...q(p,y+h-.104),1.237,.063,.347,grey,-t);
   r.lamp(...q(p,y+h-.141),1.174,.022,.267,0xffffef,-t);
   r.box(...q((i+1)*w/n,y+h-.081),.014,.018,4.447,0xb9a974,-t)
  }
 }
 function block(r,x,z,X,Z,y,h,type,opening=false){
  const {w,t,q}=axis(x,z,X,Z),p=w/2;
  r.box(...q(p,y+h/2),w+.043,h,.197,wall,-t);
  r.hit(...q(p,y),w,h,.202,false,t);
  r.box(...q(p,y+.064),w+.054,.123,.253,0x756457,-t);
  if(type==='thin'||w<3.544)return;
  const b=Math.max(1,Math.round(w/7.418)),l=w/b;
  for(let j=0;j<b;j++){
   const u=(j+.5)*l;
   door(r,...q(u-.223,y,.102),-t);
   if(j!==0||l<4.463)continue;
   r.box(...q(u+1.197,y+1.727,.117),.836,.413,.106,blue,-t);
   r.print.sign(type,...q(u+1.197,y+1.73,.184),.788,.344,-t,'#254260','#f8efde');
   if(opening&&l>6.141){
    for(let f of [-1,1])r.box(...q(u+2.233,y+1.743,.119+f*.011),1.031,.959,.056,f===1?0x365256:grey,-t)
   }
  }
 }
 function board(r,x,y,z,a,v,l,upper){
  const H=2.772;
  boards(r,x,y+H,z,a,3.199,v,l);
  if(upper)for(let i of [-1,1]){
   const f=i*1.193;
   r.round(x+Math.cos(a)*f,y+3.441,z-Math.sin(a)*f,.021,.538,zinc)
  }
 }
 function civil(s,r,j){
  const y=levels[j],h=levels[j+1]-y-.528,high=j>0;
  arch(r,axis(1.652,.147,high?89.024:32.756,.147),y,h,j);
  arch(r,axis(24.752,2.411,24.752,9.597),y,h,j);
  if(!high)arch(r,axis(46.04,.176,86.774,.176),y,h,j);
  if(j!==3&&j!==4){
   block(r,3.722,-1.976,13.97,-1.976,y,h,'BIZ2');
   r.wall(14.029,-5.62,.178,7.297,y,h,wall)
  }
  if(j!==4)block(r,22.482,2.242,2.872,2.242,y,h,j>2?'BIZ2':'LOBBY');
  for(let d of [-1,1])r.wall(24.743+1.882*d,5.922,.197,7.64,y,h,wall);
  r.wall(4.209,-5.811,.166,5.917,y,h,wall);
  if(j<5){
   r.box(16.141,y+h-.043,-4.936,2.967,.074,7.81,warm);
   if(j!==3)r.lamp(15.633,y+h-.087,-4.886,.33,.028,1.127,0xf2f4ee)
  }
  r.wall(29.561,-6.821,6.261,.177,y,h,wall);
  r.wall(26.347,-8.273,.161,2.908,y,h,wall);
  const title=j===4?['The Pulse    ↑','←   BBA   OFFICE']:j===3?['Bizad Club    ↑','←   STAIRS   /   L5']:['HSS    /    LT18    ↑','LIFT    •    ' + (j===1?'LEVEL  2':'LEVEL  '+(j+1))];
  board(r,21.582,y,.138,PI/2,title,['↑    LIFT    /    BIZ2',j===0?'BUS   STOP     →':'TUTORIAL   ROOMS']);
  r.wall(27.013,5.741,.297,7.103,y,h,white);
  if(!high){
   block(r,32.6,2.377,27.138,2.377,y,h,'BIZ2');
   block(r,89.856,2.377,46.819,2.377,y,h,'BIZ2');
   block(r,46.213,-2.104,89.851,-2.104,y,h,'BIZ2')
  }else{
   block(r,89.856,2.377,27.09,2.377,y,h,'BIZ2',true);
   if(j===4){
    block(r,32.576,-2.071,53.937,-2.071,y,h,'BIZ2',true);
    block(r,76.883,-2.071,89.871,-2.071,y,h,'BIZ2',true)
   }else block(r,32.576,-2.071,89.871,-2.071,y,h,'BIZ2',true);
   r.wall(32.452,-4.448,.21,4.811,y,h,white)
  }
  if(j===2||j===1){
   for(let x of [53.194,72.347]){
    r.box(x,y+1.593,2.197,4.291,1.47,.124,iron);
    r.part('fabric',x,y+1.593,2.117,4.163,1.381,.062,0x376060);
    for(let k=-3;k<=3;k++){
     const u=x+k*.522;
     r.box(u,y+1.556,2.061,.442,.721,.047,k%2?0xebe5dc:0xe6cea1);
     for(let g=0;g<6;g++)r.box(u,y+1.778-g*.078,2.024,.293,g===0?.088:.017,.018,g===0?0xa55c32:0x75858a)
    }
   }
  }
  for(let x of [37.383,61.446,81.991]){
   if(x<45&&j===0)continue;
   r.box(x,y+1.547,2.204,.571,3.111,.477,white);
   r.print.sign(String(j+1),x,y+1.73,1.948,.54,.635,PI,'#1f3952','#fff7e5','BIZ2')
  }
  if(j===0){
   r.wall(49.377,.154,.378,4.383,0,h,white);
   r.print.sign('BIZ2    /    LEVEL 1',49.141,1.863,.141,3.341,.814,-PI/2,'#223758','#fff8db','BUS   STOP   ←');
   BizFoyer.plant(r,48.226,0,-1.343,1.246,0x8c664a)
  }
  for(let i of [high?40.92:49.634,65.333,88.32]){
   r.wall(i,-1.974,.358,.527,y,h,white);
   if(high)r.box(i,y+1.761,-1.66,.215,.662,.187,0xb83828)
  }
 }
 function teach(s,r,j){
  const y=levels[j],h=levels[j+1]-y-.514;
  const level=j+1;
  arch(r,axis(60.287,-86.679,60.287,-25.836),y,h,j);
  block(r,62.748,-88.353,62.748,-29.572,y,h,'BIZ2',true);
  for(let [u,v]of [[-29.9,-36.051],[-40.786,-47.863],[-60.743,-76.739],[-81.716,-88.583]]){
   if(u===-40.786)continue;
   block(r,58.132,u,58.132,v,y,h,'BIZ2')
  }
  // Three crossing corridors meet the main spine. Keep horizontal
  // clearance to the 2F/3F connection even when the lift is open.
  for(let [z,e]of [[-36.11,58.162],[-45.396,57.258],[-76.725,58.027],[-81.752,58.148]]){
   r.wall((e+50.297)/2,z,e-50.261,.183,y,h,white)
  }
  r.wall(58.177,-44.336,.203,7.189,y,h,white);
  r.wall(51.486,-44.34,.199,7.611,y,h,warm);
  r.wall(51.311,-66.871,.224,19.736,y,h,white);
  r.wall(54.691,-60.714,6.93,.224,y,h,white);
  r.box(54.721,y+h,-58.962,6.966,.161,3.161,0xe2ded6);
  r.lamp(54.716,y+h-.128,-59.051,1.327,.052,.291,0xfffbee);
  for(let z of [-38.51,-79.209]){
   r.part('quarry',54.488,y-.031,z,8.821,.097,4.543,brick);
   r.box(54.537,y+h,z,8.739,.148,4.703,warm);
   r.lamp(55.453,y+h-.103,z,1.107,.052,.393,0xffffec)
  }
  const west=level===2?'←   HSS  /  LT18':'←   LIFT',east=level===3?'COM2  B1    ↑':level===4?'COM2   L1    ↑':'↑   BIZ2';
  board(r,60.291,y,-34.224,0,[west,east],['BIZ2    ↑','LEVEL   '+level]);
  board(r,60.218,y,-72.364,0,[level===3||level===4?'←   COM2   /   LT19':'BIZ2   /   '+level,level===4?'THE   TERRACE':'BUSINESS    SCHOOL'],['↑   STAIRS    /    LIFT','HSS   /   BIZ2']);
  for(let z of [-32.427,-49.046,-66.118,-83.874]){
   r.wall(62.522,z,.496,.471,y,h,warm);
   r.box(62.224,y+1.789,z,.168,1.062,.517,blue);
   r.print.sign(String(level),62.115,y+1.801,z,.471,.992,-PI/2,'#25405b','#fff2d6','BIZ2')
  }
 }
 function build(a,ar,b,br){
  ar.fresh();br.fresh();
  for(let j=0;j<6;j++){civil(a,ar,j);teach(b,br,j)}
 }
 return {build}
})();
