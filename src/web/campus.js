'use strict';
let athletics=[];
function stadia(c,arr){
 athletics=[];
 const fields=arr.filter(a=>a[0]==='track'&&a[3].length&&a[5]>3500);
 const used=[];
 for(let [type,p,sport,r] of fields){
  let [[a,b],[d,e],[f,g]]=r;
  let w=Math.hypot(d-a,e-b),h=Math.hypot(d-f,e-g),angle=Math.atan2(e-b,d-a);
  if(h>w){[h,w]=[w,h];angle+=PI/2}
  if(w<135||h<64)continue;
  let x=(a+f)/2,z=(b+g)/2;
  if(used.some(t=>Math.hypot(t[0]-x,t[1]-z)<38))continue;
  used.push([x,z]);
  let width=Math.max(88,h),len=Math.max(w,171);
  const lanes=8,lane=1.13;
  athletics.push([x,z,angle,len,width]);
  c.save();c.translate(x,z);c.rotate(angle);c.lineCap='round';
  function oval(off,col,line){
   c.beginPath();c.roundRect(-len/2+off,-width/2+off,len-2*off,width-2*off,width/2-off);
   if(line){c.lineWidth=line;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}
  }
  oval(-2.3,'#dbceaf');oval(-.5,'#b7634f');oval(lanes*lane+.4,'#679752');
  for(let j=0;j<=lanes;j++)oval(j*lane,'#ffe1ce',j===0||j===lanes?.56:.25);
  for(let j=0;j<lanes;j++){
   const xx=(len-width)/2-j*3.1;
   road(c,[[xx,width/2-j*lane],[xx,width/2-(j+1)*lane]],.32,'#fff8df')
  }
  const W=Math.min(len*.592,104),H=Math.min(width-2*lanes*lane-9,63);
  c.fillStyle='#6ead64';c.fillRect(-W/2-1,-H/2-1,W+2,H+2);
  for(let j=0;j<12;j+=2){c.fillStyle='#64a25b';c.fillRect(-W/2+j*W/12,-H/2,W/12,H)}
  let white='#fcf8e8';c.strokeStyle=white;c.lineWidth=.57;c.strokeRect(-W/2,-H/2,W,H);
  road(c,[[0,-H/2],[0,H/2]],.56,white);
  c.beginPath();c.arc(0,0,9.1,0,tau);c.stroke();
  for(let side of [-1,1]){
   c.strokeRect(W/2*side,-18,-side*15,36);c.strokeRect(W/2*side,-8.8,-side*5,17.6);
   c.fillStyle=white;c.beginPath();c.arc((W/2-10)*side,0,.49,0,tau);c.fill();
   c.beginPath();c.arc((W/2-10)*side,0,9,side===1?PI-.96:-.96,side===1?PI+.96:.96);c.stroke()
  }
  c.restore()
 }
}
function campusGround(c){
 if(D.k==='seu'){
  eastIsland(c);stadiumPaving(c);southPaving(c);
  c.save();c.translate(-142,-77);c.rotate(-.064);
  c.fillStyle='#d3c8b1';c.fillRect(-66,49,132,36);
  c.fillRect(-29,84,58,47);c.fillRect(-50,117,100,15);
  for(let j of [-1,1]){
   c.fillStyle='#839858';c.fillRect(j*42-13,57,26,11);
   c.fillStyle='#5a8a4b';c.fillRect(j*42-13,72,26,9);
   for(let n=0;n<5;n++){
    let x=j*(32+n*5),z=63;
    planted.push([-142+.998*x+.064*z,-77-.064*x+.998*z,51,1])
   }
  }
  for(let x=-18;x<=18;x+=12)for(let z=92;z<=110;z+=9){
   c.fillStyle='#82914c';c.fillRect(x-4,z-3,8,6);
   c.fillStyle='#b07361';c.fillRect(x-3.3,z-2.2,6.6,4.4)
  }
  for(let x=-84;x<=84;x+=14){
   for(let z of [85,122])if(Math.abs(x)>32)planted.push([-142+.998*x+.064*z,-77-.064*x+.998*z,78,1])
  }
  c.restore()
 }
 if(D.k==='ntu'){
  hallCourt(c);c.save();c.translate(-32,582);
  c.fillStyle='#cbbfa8';c.beginPath();c.ellipse(0,0,38,33,-.6,0,tau);c.fill();
  c.fillStyle='#b4a994';for(let j=0;j<9;j++){c.beginPath();c.arc(0,0,4+j*3,0,tau);c.strokeStyle='#b0a18d';c.lineWidth=.39;c.stroke()}
  c.restore()
 }
}
function campusDetails(f){
 function site(x,z,a){return new Site({x,z,y:height(x,z),h:0},0,null,null,f,a)}
 if(D.k==='xdu'){
  let east=site(595,155,-1.092);
  east.box(0,1.26,0,31,3.35,2.18,0xd7bba8);
  east.box(0,.3,0,34,.7,4.3,0xa09181);
  east.sign('西 安 电 子 科 技 大 学',0,1.62,1.11,26,2.99,'#ae3223');
  for(let j of [-1,1]){
   east.box(19*j,1.2,-1,5,3.7,4,glass);
   east.box(19*j,3.3,-1,6.5,.55,5.4,stone);
   east.box(29*j,.5,-1,.36,1.2,1,iron)
  }
  for(let [x,z,t] of [[349,-589,.482+PI],[-464,-577,2.05],[-293,-886,2.05]]){
   let s=site(x,z,t);
   for(let u of [-1,1]){
    s.box(14*u,2.9,0,3.6,7.6,1.9,stone);
    s.box(14*u,6.8,0,4.2,.42,2.5,pearl);
    for(let i=0;i<10;i++)s.post(u*(16.5+i*1.3),1.4,0,.115,3.4,iron);
    s.box(u*22.4,2.5,0,13,.16,.2,iron);
    for(let i=0;i<5;i++)s.post(u*(2+i*2.3),.48,0,.13,1.06,pearl)
   }
   s.box(0,1.4,-2,4.8,3.8,6,glass);s.box(0,3.51,-2,7,.55,7,stone);
   s.box(24,1.6,1,15,3.27,1.4,0xd9c4ac);
   s.sign('西安电子科技大学',24,1.69,1.72,13.2,2,'#a33728')
  }

 }
 if(D.k==='seu'){
  eastCircle(f);
  
 }
 if(D.k==='ntu'){gardenMonuments(f);gardenBeds()}
 if(D.k==='nus')TownGreen.trees();
 for(let [k,p,sp,r,n,area] of D.areas){
  if(k!=='track'||area<4500||r.length!==4)continue;
  const [[a,b],[d,e],[g,h]]=r;
  let w=Math.hypot(a-d,b-e),depth=Math.hypot(d-g,e-h),ang=Math.atan2(e-b,d-a);
  if(w<depth){[w,depth]=[depth,w];ang+=PI/2}
  if(w<135||depth<64)continue;
  let x=(a+g)*.5,z=(b+h)*.5;if(Math.max(Math.abs(x),Math.abs(z))>1050)continue;
  const s=site(x,z,ang);
  for(let l of [-1,1])for(let t of [-1,1]){
   let u=l*65,v=t*46;
   let [A,B]=s.pt(u,v),y=height(A,B)-s.base;
   s.post(u,y+11,v,.27,22.5,0x778684);
   s.box(u,y+22,v,5,2.5,.3,iron);
   for(let j=0;j<5;j++)for(let m=0;m<2;m++)s.box(u-1.9+j*.95,y+21.47+m*1.02,v-t*.22,.81,.8,.21,0xfff8d7)
  }
 }
}

