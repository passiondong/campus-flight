'use strict';
// Recessed public entries, glazed leaves, transoms and push handles.
// These are exterior details. Closed doors do not imply a modelled interior.
function lobby(s,x,z,y,width,count,trim=0xc6cece,tint=0x2e5263,h=3.64){
 const w=width/count;
 if(s.b&&s.b.id!=null){
  (s.b.gateways??=[]).push({xz:s.pt(x,z),elev:s.base+y,angle:s.angle,width,door:h})
 }
 s.box(x,y+h*.5,z,width+.25,h,.22,0x1b3441);
 s.box(x,y+.06,z+.17,width+.36,.12,.7,0xa6a5a0);
 s.box(x,y+h-.06,z+.12,width+.33,.19,.34,trim);
 s.box(x,y+h*.77,z+.17,width,.12,.23,trim);
 for(let i=0;i<=count;i++)s.box(x-width/2+w*i,y+h/2,z+.17,.12,h,.28,trim);
 for(let i=0;i<count;i++){
  let a=x-width/2+w*(i+.5);
  s.box(a,y+h*.883,z+.128,w-.14,h*.185,.043,0x547782);
  for(let side of [-1,1]){
   const u=a+side*w/4;
   s.box(u,y+h*.39,z+.142,w*.5-.124,h*.72,.05,tint);
   s.box(u,y+.22,z+.18,w*.5-.102,.23,.11,trim);
   s.box(a+.03*side,y+h*.39,z+.189,.056,h*.74,.095,trim);
   s.box(u,y+1.47,z+.185,w*.5-.136,.093,.034,0xa7bab9);
   s.box(a+.18*side,y+1.25,z+.31,.04,.91,.055,0xe0c599);
   for(let t of [.84,1.65])s.box(a+.18*side,y+t,z+.222,.04,.061,.19,0xd2c4ab)
  }
 }
}
function landingRail(s,x,z,w,top,low,steps,run){
 for(let side of [-1,1]){
  const u=x+side*w/2,paint=0x768286;
  const end=z+(steps-1)*run,foot=lerp(top,low,1-1/steps);
  for(let j=0;j<steps;j++){
   let h=lerp(top,low,j/steps),v=z+j*run;
   if(j%3===0||j===steps-1){
    s.post(u,h+.456,v,.037,.972,paint);
    s.post(u,h+.033,v,.091,.065,0x50585b)
   }
  }
  for(let y of [.323,.631,.966]){
   const radius=y>.86?.051:.027;
   brace(s,[u,top+y,z],[u,foot+y,end],radius,paint,8);
   if(y>.86)for(let [rise,dir,q] of [[top,-1,z],[foot,1,end]]){
    brace(s,[u,rise+y,q],[u,rise+y,q+dir*.262],radius,paint,8);
    brace(s,[u,rise+y,q+dir*.242],[u,rise+y-.112,q+dir*.285],radius,paint,8)
   }
  }
 }
}
function hallCourt(c){
 c.save();c.translate(-325.6,484.5);c.rotate(-.783);
 c.fillStyle='#d2c3aa';c.fillRect(-24,25,47.6,36);
 c.fillStyle='#bdbaa8';c.fillRect(-8,59,18,21);
 c.fillRect(-46,32,37,9);
 c.fillStyle='#dcd6bd';for(let j=0;j<7;j++)c.fillRect(-23.5,31+j*4.4,47,1.42);
 for(let x of [-19,17])for(let j=0;j<3;j++){
  c.fillStyle='#90a25f';c.fillRect(x-3.1,36+j*8.1,6.2,4.82)
 }
 c.restore()
}
function hallBeds(s){
 for(let x of [-19,17])for(let i=0;i<3;i++){
  let z=39+i*8,g=height(...s.pt(x,z))-s.base;
  s.box(x,g-.21,z,6.16,1.3,5.1,0xc5b99e);
  s.box(x,g+.49,z,5.76,.21,4.79,0x657d4c);
  for(let k=0;k<5;k++)for(let side of [-1,1]){
   const u=x-2+k,q=z+side*1.66;
   s.post(u,g+.82,q,.65,.58,[0x578446,0x84994b,0x678943][k%3]);
   s.post(u,g+1.12,q,.43,.2,[0xd4b94d,0xa9bd66,0xce8261][k%3])
  }
 }
}
