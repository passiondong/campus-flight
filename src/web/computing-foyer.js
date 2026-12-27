'use strict';
// COM1 Level 2. Lobbies are open through the middle of the building.
// Computer rooms and the offices behind the directory are closed sets.
const ComputingFoyer=(()=>{
 const H=4.277,U=8.561,bone=0xf1ede1,grey=0x626363,dark=0x273537,
  blue=0x172945,sky=0x488990,light=0xefe8df,teak=0xa87549;
 function wall(r,a,b,c,d,y=H,col=bone,h=4.111){
  r.wall((a+b)*.5,(c+d)*.5,b-a,d-c,y,h,col)
 }
 function ceiling(r,a,b,c,d,y,dx=3.486,dz=3.128){
  const w=b-a,s=d-c,n=Math.max(1,Math.round(w/dx)),m=Math.max(1,Math.round(s/dz));
  r.part('soffit',(a+b)*.5,y+3.486,(c+d)*.5,w,.276,s,0xf0ede7);
  for(let j=0;j<n;j++)for(let k=0;k<m;k++){
   let u=lerp(a,b,(j+.5)/n),v=lerp(c,d,(k+.5)/m);
   if((k+3*j)%7===2){
    r.box(u,y+3.344,v,.568,.025,.529,0x908b7f);
    for(let i=0;i<5;i++)r.box(u-.227+.113*i,y+3.317,v,.034,.055,.47,0xbdbbb0);
    continue
   }
   r.box(u,y+3.343,v,.674,.067,1.124,0xabaeaf);
   for(let i of [-1,1])r.lamp(u+i*.134,y+3.313,v,.197,.047,1.057,0xe8faff);
   for(let k=0;k<4;k++)r.box(u,y+3.284,v-.337+.224*k,.567,.023,.021,0xcdd6d5)
  }
 }
 function table(r,x,z,n=2,id=null,y=H,a=0){
  const w=1.093*n+.121;
  r.wood(x,y+.731,z,w,.068,1.198,0xab693b);
  r.box(x,y+.673,z,w-.18,.081,1.054,dark);
  r.shade(x,y,z,w,1.548,.697,.671);
  for(let k of [-1,1]){
   for(let side of [-1,1])r.box(x+(w/2-.127)*k,y+.335,z+side*.447,.068,.671,.073,0x545553);
   for(let i=0;i<n;i++){
    let u=x-w/2+w*(i+.5)/n,v=z+.83*k+(i%2===1?.112:0),rot=k===1?.023:PI-.024;
    r.chair(u,v,rot,0x483c32);
    r.hit(u,y,v,.473,.897,.506);
    if(!i&&k===1&&id){
     r.npcAt('com1'+id[0],u,y,v,rot,id[1],id[0],id[2],'reading');
     Object.assign(r.npc.at(-1),{seated:true,desk:id[3]?'book':'laptop',deskTop:.776,bookZ:.531,shadowHeight:.021});
     if(id[3])KentReading.openBook(r,u,y+.777,z+.296,1);
     else EducationCentre.laptop(r,u,y+.774,z+.275,1)
    }else{
     r.action(u,y,v,1.312,'入座自习',()=>Venues.sit(r.v(u,y+1.273,v),r.site.angle+rot),.124,.098);
     if(i===n-1&&k<0)EducationCentre.cup(r,u+.191,y+.775,z-.295,true)
    }
   }
  }
  r.hit(x,y,z,w,.774,1.197)
 }
 function tub(r,x,z,y=H,rot=-PI/2){
  KentReading.tub(r,x,y,z,rot,0x905340)
 }
 function column(r,x,z,tint,art=false){
  r.wall(x,z,.962,1.004,H,3.626,tint);
  r.box(x,H+.075,z,1.023,.158,1.073,0x9b998e);
  if(!art)return;
  // Painted figure reaching up the magenta pier.
  r.graphic('outreach',159,495,(g,w,h)=>{
   g.fillStyle='#c3327f';g.fillRect(0,0,w,h);
   g.strokeStyle='#591336';g.lineCap='round';g.lineJoin='round';
   function line(l,...xy){
    g.lineWidth=l;g.beginPath();g.moveTo(xy[0],xy[1]);
    for(let i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);
    g.stroke()
   }
   line(29,102,206,63,179,38,117);line(24,111,203,139,151,117,79);
   line(9,39,124,24,88);line(10,118,97,114,55);
   line(58,85,204,91,274);line(32,76,269,58,341,21,382);
   line(31,103,259,107,346,76,455);line(13,78,453,54,467);
   line(12,21,375,14,396);line(38,87,187,89,151);line(41,85,143,86,138)
  },x,H+1.673,z+.507,.926,3.045)
 }
 function report(r){
  r.graphic('semester',414,221,(g,w,h)=>{
   const c=g.createLinearGradient(0,0,w,h);c.addColorStop(0,'#122642');c.addColorStop(1,'#7b3456');
   g.fillStyle=c;g.fillRect(0,0,w,h);
   g.textAlign='left';g.textBaseline='middle';g.font='bold 17px Arial';g.fillStyle='#fff3e1';g.fillText('NUS   /   COMPUTING',21,23);
   g.fillStyle='#b4e3df';g.font='bold 40px Arial';g.fillText('Find a study spot',21,93);
   g.font='bold 19px Arial';g.fillStyle='#f6f2e5';
   g.fillText('Quiet reading    /    Group work',21,136);
   g.fillStyle='#fb9948';g.fillRect(18,177,376,3);
   g.fillStyle='#ffebd1';g.font='bold 13px Arial';g.fillText('COM1      LEVEL 2     •     STUDENT AREA',21,202)
  },1.608,H+1.951,13.949,2.358,1.252,-PI*.5);
  r.box(1.704,H+1.963,13.949,.151,1.341,2.433,0x1b2126)
 }
 function make(s,r){
  r.deck=H;
  ceiling(r,-13.246,19.631,-7.365,15.987,H);
  ceiling(r,-16.559,-3.514,16.015,19.181,H);
  // Side wall: glass above the double-height lobby, mustard yellow
  // Cerebro sign on its left and a leather settee to the right.
  const glass=(x,y,z,w,d,h,rot=0)=>{
   r.part('glass',x,y+h/2,z,w,h,d,0x7eb6c1,rot);
   r.hit(x,y,z,w,h,d,false,-rot);
   r.box(x,y+1.221,z,w+.066,.111,d+.059,0xd18527,rot)
  };
  for(let x of [-7.344,-3.809]){
   glass(x,H,16.016,3.406,.061,3.337);
   for(let k of [-1,1])r.box(x+k*1.753,H+1.602,16.017,.173,3.529,.476,bone)
  }
  wall(r,-2.144,2.041,15.875,16.155);
  wall(r,1.791,2.111,10.358,16.133);
  // Through-route by the lounge and TR10. The link from COM2 turns
  // north into the student area before it reaches the display wall.
  wall(r,2.078,4.582,10.319,10.587);
  wall(r,8.148,34.683,10.319,10.587);
  r.box(6.365,H+3.595,10.449,3.58,1.068,.287,bone);
  for(let u of [4.575,8.167]){
   r.wood(u,H+1.524,10.46,.129,3.096,.393,teak);
   r.box(u,H+.179,10.45,.147,.361,.401,grey)
  }
  r.box(6.365,H+3.041,10.449,3.708,.086,.398,teak);
  r.print.sign('FOYER     /     SEMINAR   ROOMS     ↑',6.365,H+3.215,10.609,3.241,.288,0,'#173458','#faf4de');
  r.print.sign('COM2     /     LINKWAY     ↰',6.365,H+3.215,10.291,3.22,.29,PI,'#173458','#fcf6ea');
  report(r);tub(r,1.25,11.779);tub(r,1.25,15.321);
  for(let z of [12.814,13.903,14.421]){
   if(z>13&&z<14)continue;
   r.wood(1.246,H+.428,z,.863,.071,.885,teak);
   for(let k of [-1,1]){
    for(let j of [-1,1])r.box(1.245+.347*k,H+.211,z+.334*j,.028,.413,.036,grey);
    r.box(1.245,H+.032,z+.334*k,.708,.035,.036,grey)
   }
   r.hit(1.246,H,z,.858,.432,.885)
  }
  // Turn the brand onto the orange wall above the bench and recess
  // the black doors on the right, clear of the approach from the lift.
  wall(r,-13.867,-13.349,7.472,8.362,H,0xf3ae27);
  wall(r,-13.867,-13.349,11.482,15.878,H,0xf3ae27);
  wall(r,-29.813,-13.705,7.452,7.766);
  wall(r,-29.974,-29.645,7.596,16.035);
  wall(r,-16.274,-13.879,15.756,16.101);
  r.print.sign('Cerebro@SoC',-13.331,H+1.917,13.429,3.622,.666,PI*.5,'#ea9e1c','#fff4c4');
  r.wall(-12.924,13.408,.653,2.537,H,.481,0x93653d,'wood');
  r.box(-13.16,H+.599,13.408,.198,.365,2.543,teak);
  for(let z of [12.789,14.076])r.action(-12.919,H,z,1.56,'在课室外等候',()=>Venues.sit(r.v(-12.932,H+1.275,z),r.site.angle+PI*.5),.104,.18);
  column(r,-9.354,9.561,0x8ac432);column(r,2.712,8.295,0xc4337f,true);
  column(r,-3.31,-2.178,0x1586be);column(r,8.925,-2.184,0xdf6b3e);
  column(r,14.904,8.256,0xd5c43d);
  r.round(-9.496,H+.694,10.191,.115,.446,0xac2a1d);
  r.box(-9.487,H+.951,10.225,.146,.099,.162,0x443933);
  r.print.sign('←    WC',-9.363,H+1.572,10.072,.594,.237,0,'#f5f4ee','#243746');
  // The timber apron is one tread higher than the pale tile aisle.
  r.floor(2.676,-2.476,22.093,8.948,H+.154,.176,0xc0966e,'wood');
  r.box(2.673,H+.112,1.966,22.084,.053,.077,0x7e6147);
  table(r,-11.107,4.249,2,['Nora','hiker','在写项目报告']);
  table(r,3.947,5.744,2,['Jamie','walker','在自习区读书',true]);
  table(r,8.722,5.737,2);
  table(r,12.47,5.69,2,['Sid','walker','在修改演示文稿']);
  r.deck=H+.154;
  table(r,-5.761,-3.479,2,['Lea','hiker','在等讨论课',true],r.deck);
  table(r,1.688,-3.417,3,['Kai Jun','walker','在赶小组报告'],r.deck);
  table(r,11.603,-3.454,2,null,r.deck);r.deck=H
 }
 return {make,ceiling,tub,table}
})();
