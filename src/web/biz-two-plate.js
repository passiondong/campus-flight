'use strict';
// The underpass stays at road grade. The first complete floor over it
// meets HSS at 10.734 m. No collision slab crosses the car lanes.
const BbaPlate=(()=>{
 const {F,M,L,U,V,H,T:roof,levels,alpha,north,road}=BizTwo;
 const {axis,shellBox:box,ground}=ArtsLink;
 const {steps,rail}=EducationCentre;
 const brick=0x84594b,pearl=0xeae7de,white=0xe6e4dc,stone=0xb3aca6,grey=0x929693,steel=0x767e80,
   cream=0xe8decd,slab=0xb3ada3,amber=0xdcb23f,blue=0x234469;
 const stairs=[[17.023,-4.946,23.581,-4.946],[54.987,-57.392,54.987,-50.798]];
 const lifts=[[28.466,-2.893],[55.113,-41.357]];
 const rect=(x,z,u,v)=>[[x,z],[x,v],[u,v],[u,z]];
 const shaft=([x,z])=>rect(x-2.147,z-3.967,x+2.147,z-.046);
 function cut(stair){
  const {p,w}=axis(...stair);
  return [p(.017,-3.321),p(w+2.581,-3.321),p(w+2.581,3.321),p(.017,3.321)]
 }
 function slabs(s,r,n){
  const ring=n?north:alpha;
  // Clear a 12 m band through the ground level (including both
  // footways). The eastern service extension sits into the bank.
  const split=[[alpha[0],[33.454,10.391],[31.792,-9.993],alpha[3]],[[47.064,10.391],[90.378,10.391],[90.475,-9.993],[45.348,-9.993]]];
  const index=+n;
  for(let i=0;i<levels.length;i++){
   const y=levels[i],top=y===roof,c=y===F?0xb09175:y===H?0xa4755c:top?0xb5b2a8:0xcdc9bb;
   const put=rings=>seaPlate(s,rings,y-(top?.381:.284),y,white,c,cream);
   if(!i){
    if(n)put([ring]);else for(let q of split)put([q])
   }else if(top)put([ring]);
   else put([ring,shaft(lifts[index]),cut(stairs[index])])
  }
  for(let j=0;j<ring.length;j++){
   if(n&&j===0||!n&&j===3)continue;
   const {q,w,t}=axis(...ring[j],...ring[(j+1)%ring.length]);
   box(s,...q(w*.5,roof+.32),w+.133,.76,.284,white,t);
   box(s,...q(w*.5,roof+.722),w+.233,.106,.358,grey,t);
   const spans=!n&&j===0?[[0,37.912],[51.521,w]]:!n&&j===2?[[0,45.11],[58.696,w]]:[[0,w]];
   for(let [u,v]of spans)box(s,...q((u+v)/2,-2.373),v-u,4.392,.318,0xa59c93,t)
  }
  if(!n){
   for(let [x,m]of [[32.615,-1],[46.2,1]]){
    const t=Math.atan(.08344);
    box(s,x,-.519,.233,.371,1.021,20.579,0x91867b,-t);
    for(let i=0;i<10;i++){
     const v=-8.997+i*2.039;
     const a=x+.0834*(v-.244);
     box(s,a-.139*m,-.147,v,.336,.375,2.077,white,-t)
    }
   }
  }
 }
 function core(s,r,n){
  const [x,z]=lifts[+n],floors=levels.slice(0,6);
  const names=['1','2','3','4','5','6'];
  const choices=[['车道 · BIZ2 站','Business Link'],['HSS 三楼 · LT18','HSS  /  LT18'],['去 COM2 地下一楼','COM2 B1  /  LT19'],['社团 · 去 COM2 一楼','Bizad Club   /   COM2'],['The Pulse · 本科办公室','The Pulse  /  BBA Office'],['六楼走廊','Upper corridor']];
  r.bbaLift=new GalleryLift(r,x,z,0,n?'BIZ2 · N':'BIZ2 · A',names,floors,floors.map(()=>2.846),floors.map(()=>0),choices);
  for(let k of [-1,1]){
   r.wall(x+k*2.047,z-1.971,.276,4.227,F,roof,white);
   r.box(x+k*2.018,roof+.722,z-1.933,.209,1.713,4.243,grey)
  }
  r.wall(x,z-3.917,4.395,.209,F,roof,white);
  s.box(x,roof+.988,z-1.921,4.492,2.052,4.563,white);
  box(s,x,roof+2.076,z-1.87,4.768,.163,4.836,grey);
  for(let i=0;i<6;i++){
   const y=floors[i],b=levels[i+1];
   r.wall(x,z,4.323,.267,y+3.105,b-y-3.081,white);
   const a=n?x-2.994:x+3.079;
   r.wall(a,z,n?1.706:1.918,.239,y,b-y,white);
   r.box(a,y+1.741,z+.136,1.273,1.716,.114,blue);
   r.print.sign(names[i],a,y+1.758,z+.211,1.237,1.653,0,'#203755','#f5f1db','BIZ2');
   r.part('tile',x,y+.004,z+1.641,4.167,.015,2.931,0xc8b391)
  }
 }
 function flight(s,r,n){
  const {q,p,w,t}=axis(...stairs[+n]);
  const W=3.257,end=w+2.467;
  function wall(u,v,a,b,d,h,c=white){
   r.box(...q(u,a+h*.5,v),b,h,d,c,-t);r.hit(...q(u,a,v),b,h,d,false,t)
  }
  for(let i=0;i<5;i++){
   const y=levels[i],b=levels[i+1],m=(y+b)*.5,stepsN=i===0?12:11;
   steps(r,...p(0,-1.613),...p(w,-1.613),y,m,2.972,stepsN,true,!n&&i===3?0x8a634c:0xb2aba0);
   steps(r,...p(w,1.613),...p(0,1.613),m,b,2.972,stepsN,true,!n&&i===3?0x91745e:0xbab5ac);
   r.part('tile',...q(w+1.271,m-.123),2.638,.247,6.611,stone,-t);
   r.hit(...q(w+1.271,m-.248),2.639,.248,6.626,true,t);
   for(let k of [-1,1]){
    const v=W*k;
    wall(end/2,v,y,end+.157,.192,b-y);
    r.box(...q(end/2,b-.172,v),end+.207,.34,.537,i===3?amber:cream,-t)
   }
   wall(end,0,y,.224,6.657,b-y,white);
   r.box(...q(end-.157,m+1.707),.126,1.479,1.442,blue,-t);
   r.print.sign(String(i+2),...q(end-.232,m+1.698),1.389,1.444,-PI/2-t,'#203550','#faf2e5','BIZ2');
   r.lamp(...q(w+.986,m+2.706),n?.627:1.131,.041,n?1.131:.627,0xfffced);
   wall(w*.497,0,y-.017,w+.046,.178,1.016,grey)
  }
  wall(w*.497,0,H,w,.213,1.161,grey);
  wall(0,-1.633,H,.17,3.261,1.182,white);
  for(let [j,y]of levels.slice(0,6).entries()){
   const z=3.202;
   wall(-.019,z,y,.644,.792,2.736,white);
   r.print.sign(String(j+1),...q(-.359,y+1.679,z),.713,1.085,-PI/2-t,'#203550','#f9f5e9','STAIRS')
  }
  box(s,...q(w*.5+.992,roof+.441),w+2.461,.894,6.801,0xc8c5bd,t);
  box(s,...q(w*.5+.992,roof+.933),w+2.719,.093,7.165,grey,t)
 }
 function build(a,ar,b,br){
  for(let [s,r,n]of [[a,ar,false],[b,br,true]]){slabs(s,r,n);core(s,r,n);flight(s,r,n)}
 }
 return {build,lifts,stairs,cut}
})();
