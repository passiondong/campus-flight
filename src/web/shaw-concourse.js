'use strict';
// Covered passage from the lift lobby to the BIZ1 bridge and the open
// concourse. The spiral and the water feature follow the public plan.
const ShawConcourse=(()=>{
 const {F,M,L,N,H,R,rim,court}=ShawHouse;
 const {axis,shellBox:box}=ArtsLink;
 const {rail,glazing}=EducationCentre;
 const wool=0xd0c5ad,night=0x1f293d,clay=0xa78059,white=0xeee8db,brass=0xad8e5e,
  zinc=0x9d9d99,peach=0xd1bca4,iron=0x4e5155,brown=0x604232,teak=0xb08357,
  ink=0x243247,coal=0x32323a,kraft=0xd7c592,warm=0xfff2d5;
 function stairs(s,r){
  const x=-13.81,z=12.81,ri=.591,ro=2.408,beg=5.472,end=3.906,turn=tau+end-beg;
  const {flight,tread,skirt,p,at}=SeaStair.spiral(x,z,ri,ro,beg,turn,22);
  flight(s,r,F,M);
  for(let i=0;i<9;i++){
   const a=lerp(end,beg,i/9),b=lerp(end,beg,(i+1)/9);
   tread(s,r,a,b,M-.265,M,ri,2.569,2);
   skirt(s,r,a,b,ri,M,M,-1,false)
  }
  for(let j=0;j<24;j++){
   const u=beg+turn*j/24,v=beg+turn*(j+1)/24;
   skirt(s,r,u,v,2.586,M,M,1,false)
  }
  r.beam(p(beg,ri,M+1.06),p(beg,2.577,M+1.06),.058,iron);
  const {q,w,t}=axis(...at(beg,ri),...at(beg,2.571));
  r.hit(...q(w/2,M),w,1.061,.071,false,t);
  for(let j=0;j<=13;j++)r.box(...q(j*w/13,M+.516),.041,1.038,.035,brass,-t);
  r.round(x,1.748,z,.283,3.922,wool);
  r.round(x,M+.384,z,.271,.766,white);
  for(let a of [1.011,2.466,3.683,4.469]){
   r.beam(p(a,.265,M+.613),p(a,.523,M+.791),.027,brass,'rod')
  }
  s.band(x,z,2.574,2.574,M-.474,M-.038,white,42);
  for(let a of [0,1.257,2.514,3.771,5.028]){
   r.lamp(...p(a,1.812,L-.412),.101,.142,.095,warm)
  }
 }
 function suspended(r,x,z,y,angle,txt,sub,w=2.396){
  const c=Math.cos(angle),v=Math.sin(angle);
  r.box(x,y+2.605,z,w+.041,.465,.131,night,angle);
  for(let j of [-1,1])r.round(x+j*.392*w*c,y+3.082,z-j*.392*w*v,.017,.672,0x65665f);
  r.print.sign(x<-27?'↑    KENT RIDGE GUILD HOUSE':y===L?'SFAH    /   L3':y===M?'SHAW    /    L2':'SHAW    /    L1',x-v*.072,y+2.606,z-c*.072,w,.441,angle+PI,'#1c2e46','#e9f3ed');
  r.print.sign(txt,x+v*.071,y+2.606,z+c*.071,w,.445,angle,'#1c2e46','#fffbe9',sub)
 }
 function senior(s,r){
  const wall=(x,z,u,v,n,w=0)=>SeaCommons.panel(r,x,z,u,v,L,3.551,n||white,w);
  const mid=axis(4.844,29.815,8.568,24.986);
  r.part('tile',6.546,L+.032,27.887,2.867,.033,3.649,0xbebcb1,-.132);
  for(let j=0;j<7;j++)r.box(6.663-j*.077,L+.049,26.312+j*.571,2.815,.008,.019,0x8a8885,-.132);
  r.part('stone',...mid.q(mid.w/2,L+3.453),mid.w,.505,.33,zinc,-mid.t);
  // Seal the gaps at the two diagonally opposed corners of the link.
  wall(5.203,29.18,4.599,26.187,zinc);
  wall(8.456,25.049,8.17,27.248,zinc);
  wall(8.214,27.216,8.192,14.574,white,2);
  wall(4.556,26.168,4.551,19.433);
  wall(4.587,19.506,-3.779,17.214,white,2);
  wall(-3.733,17.22,-11.931,14.326,white,2);
  wall(-11.876,14.383,-11.83,6.624);
  glazing(r,[[-11.807,6.63],[-11.81,-2.194]],L,L+3.209,1.512,iron,null,false);
  r.wall(-11.787,2.168,.134,8.747,L+3.218,.417,0xc7b5a1);
  wall(-6.837,-2.028,-6.848,.626);
  wall(-6.797,4.617,-6.814,9.989);
  wall(-6.851,9.908,8.277,14.554,0xddcdb8,3);
  const run=(x,z,u,v,w=3.844)=>{
   const {w:d,q,t}=axis(x,z,u,v);
   const n=Math.floor(d/1.986);
   r.part('tile',...q(d/2,L+.004),d,.028,w,0xbdb7ad,-t);
   r.part('soffit',...q(d/2,L+3.224),d,.117,w,white,-t);
   for(let i=0;i<n;i++){
    r.round(...q((i+.382)*d/n,L+3.146),.128,.101,iron);
    r.lamp(...q((i+.382)*d/n,L+3.081),.169,.043,.17)
   }
  };
  run(6.326,16.581,6.326,26.771,3.657);
  run(-9.617,12.896,6.855,17.336,3.544);
  run(-9.515,11.328,-9.513,-2.148,4.847);
  suspended(r,6.389,20.471,L,0,'↑   MAIN LIFT','LEVEL 3    /    ALUMNI HOUSE');
  suspended(r,-1.031,14.422,L,PI/2-.197,'MAIN LIFT   ↱','CONCOURSE    /    WATERWAY');
  suspended(r,-9.548,8.409,L,PI,'↑  BIZ1   /   LINK BRIDGE','NUS BUSINESS SCHOOL');
  suspended(r,6.48,23.987,L,PI,'↑  BUSINESS SCHOOL','MOCHTAR RIADY BUILDING')
 }
 function layout(s,r){
  const hall=[[-20.37,-8.146],[-17.358,-8.146],[-17.358,15.178],[-20.37,15.178]];
  rail(r,hall,M,true);
  for(let [a,b]of hall.entries()){
   const {w,q,t}=axis(...b,...hall[(a+1)%4]);
   r.box(...q(w/2,M-.269),w+.042,.553,.157,0xdbdbd7,-t)
  }
  // L1 concourse, kiosk wall and glazing facing the Waterway.
  const wall=(x,z,u,v,c=peach,n=0)=>SeaCommons.panel(r,x,z,u,v,F,3.577,c,n);
  wall(-22.437,-10.495,-19.781,-10.492,0x98563a);
  wall(-16.475,-10.495,-4.026,-10.492,0x9f6445);
  wall(-4.085,-10.473,-4.08,.565,white,2);
  wall(-4.092,4.647,-4.087,19.698,peach,3);
  wall(-21.281,19.675,-4.081,19.672,linen(),2);
  function linen(){return 0xe2d7c3}
  for(let z of [-9.179,-2.461,6.946,15.617]){
   r.round(-8.494,1.655,z,.477,3.347,0x987b6b);
   r.hit(-8.494,0,z,.886,3.341,.879);
   r.shade(-8.494,0,z,.983,.942,.843,.757);
   for(let i=0;i<6;i++)r.round(-8.494,.138+.572*i,z,.486,.036,0xbcafa4)
  }
  for(let p of [-6.081,2.23,10.788,16.743]){
   r.round(-20.649,1.671,p,.211,3.518,0xddd8cc);
   r.hit(-20.649,F,p,.394,3.516,.395)
  }
  r.part('floor',-20.955,-.027,2.026,2.941,.077,24.991,0xccc1b2);
  r.part('floor',-12.973,-.032,17.769,16.632,.067,3.719,0xd4c9b7);
  for(let h of [-.059,.066]){
   r.box(-12.878,.011,9.191+h,15.932,.018,.074,0x82705d);
   r.box(-9.957,.01,3.44+h,.062,.019,24.434,0x877466);
   r.box(-15.703,.007,-2.377+h,.063,.017,14.756,0x756455)
  }
  for(let j=0;j<3;j++){
   let y=levelsAt(j);
   BizFoyer.plant(r,-7.391,y,5.313,1.872,0xc9b497);
   for(let k of [.002,5.216]){
    r.box(-6.817,y+1.549,k,.32,3.168,.868,0xded9c5);
    if(k===.002)r.print.sign('L'+(j+1),-6.991,y+1.947,k,.613,.472,-PI/2,'#232134','#fff4de')
   }
  }
  function levelsAt(i){return [F,M,L][i]}
  // Upper deck over the west glass, between the main columns.
  const lights=(x,z,h,w,d,c=white)=>{
   r.part('soffit',x,h,z,w,.089,d,c);
   const n=Math.max(1,Math.round(d/2.173)),m=Math.max(1,Math.round(w/2.713));
   for(let i=0;i<m;i++)for(let j=0;j<n;j++){
    const l=x+w*((i+.5)/m-.5),v=z+d*((j+.5)/n-.5);
    r.round(l,h-.084,v,.118,.088,zinc);
    r.lamp(l,h-.132,v,.166,.019,.163,warm)
   }
  };
  lights(-18.871,3.571,L-.571,2.956,23.34);
  lights(-21.19,1.17,M-.426,1.726,22.437);
  lights(-9.396,3.07,M-.591,4.236,26.644);
  lights(-13.894,.164,M-.591,5.605,19.745);
  for(let i=0;i<6;i++){
   let x=-16.222+i*.996;
   r.box(x,M-.522,3.274,.079,.085,12.873,0xe1d2c1)
  }
  suspended(r,-10.963,-4.436,F,-PI*.5,'↱    MAIN LIFT','LINK BRIDGE   /   L3',2.267);
  suspended(r,-13.146,8.089,F,PI,'↑   EXIT    /    NUSS','KENT RIDGE DRIVE');
  for(let x of [-19.093,-16.674,-9.379,-5.928])BizFoyer.plant(r,x,F,18.109,1.794,0xa58a6d)
 }
 function build(s,r){
  stairs(s,r);senior(s,r);layout(s,r)
 }
 return {build,suspended}
})();
