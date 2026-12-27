'use strict';
// A faceted crescent with a central opening through all the galleries.
// The front alternates blue glass and large groups of pale infill panels.
// The two returns face the library and the alumni building respectively.
const BizShell=(()=>{
 const {F,M,H,R,levels,hall}=BusinessSchool;
 const {axis,ground,shellBox:box}=ArtsLink;
 const zinc=0xb4bdc2,steel=0x727e88,blue=0x3b5261,al=0xd8dad7,glass=0xd9f3f7,
  slate=0x425260,soffit=0x9c9f9b,porcelain=0xe7e5db;
 const west=[[-45.3,-.636],[-40.441,6.496],[-34.879,11.572],[-27.798,15.273],[-18.239,18.526],
  [-10.098,19.896],[-4.091,19.763],[-.398,18.177],[3.736,16.528],[6.808,15.961]];
 const east=[[6.808,15.961],[10.449,15.669],[18.671,15.861],[24.756,15.65],[30.247,14.593],
  [35.815,12.051],[40.76,8.237],[44.728,3.714],[46.147,1.011]];
 function shape(){
  const ends=[...west,...east.slice(1),[26.472,-19.052],[9.338,-16.738],[-.781,-18.072],[-14.536,-15.667],[-29.914,-17.252]];
  let arc=smoothEdge(ends,[0,6,9,17,18,19,20,21,22,23],3.548);
  // Keep the reveals on the same setting-out points as the window grid.
  for(const pt of arc)if(pt[1]>12&&Math.abs(pt[0]-21.343)<1.431)pt[0]=21.343;
  return arc
 }
 function curtain(s,r,p,pocket=false,closed=true){
  const panes=new Batch();
  for(let j=0;j<p.length-(closed?0:1);j++){
   let a=p[j],b=p[(j+1)%p.length],d=axis(...a,...b);
   const {w,t,q}=d;
   const x=(a[0]+b[0])*.5,z=(a[1]+b[1])*.5;
   const south=z>3&&x> -42.733&&x<41.611;
   const flank=x>32||x< -31;
   const rear=z< -11.774;
   const westBridge=x< -33.33&&x> -36.2&&z< -5.199;
   const eastBridge=x>8.88&&x<11.834&&rear;
   let n=Math.max(1,Math.round(w/1.693));
   const lo=pocket===1?1:pocket?0:south&&x> -4.085&&x<21.338?(x<6.807?1:2):0;
   // Return walls behind the front notch: the two ground-floor
   // glazed public openings sit on the recessed line, not the skin.
   const heel=!pocket&&rear&&x> -27.1&&x< -18.65?F-.277:F-5.123;
   const last=pocket===2?1:pocket?2:6;
   for(let i=lo;i<=last;i++){
    let y=i===0?heel:levels[i-1]-.285,h=i===0?F-.285:levels[i]-.285;
    if(i===lo&&lo){y=levels[i]-.285;continue}
    if(westBridge&&i===4||eastBridge&&i===2)continue;
    if(h-y<.175)continue;
    if(!pocket&&i===2&&j>=5&&j<10){
     EducationCentre.glazing(r,[a,b],M,levels[2]-.31,1.493,0xb1b8b7,null,false);
     box(s,...q(w/2,M+2.536,.022),w+.022,.068,.135,steel,t);
     continue
    }
    const infill=i===0&&(x>31||x< -11||rear)||
     (i===1||i===3)&&(x< -24.715||x>27.412)||
     i===3&&x< -11&&x> -34.5||i===2&&z< -15.667&&x<1.812;
    let tint=infill?al:x>18?0xd9eeee:z<0?0xe7f1fa:0xf3ffff;
    if(!infill){
     const u=j*11,v=i*3;
     const [x1,y1,z1]=q(0,y),[x2,y2,z2]=q(w,y);
     const A=s.v(x1,y,z1),B=s.v(x2,y,z2),C=s.v(x2,h,z2),D=s.v(x1,h,z1);
     let v1=v+.986;
     panes.tri(A,B,C,tint,[u,v,u+n,v,u+n,v1],s.i);
     panes.tri(A,C,D,tint,[u,v,u+n,v1,u,v1],s.i);
     for(let u1=0;u1<n;u1++){
      let e=w*(u1/n);
      box(s,...q(e,(y+h)*.5,.037),.055,h-y+.043,.081,0x596d7a,t);
      if(i>=4)box(s,...q(e+.029,(y+h)*.5,.077),.018,h-y,.025,zinc,t)
     }
     box(s,...q(w*.5,h-.507,.059),w+.027,.067,.071,zinc,t);
     box(s,...q(w*.5,h-.992,.034),w+.044,.047,.059,steel,t)
    }else{
     box(s,...q(w*.5,(y+h)*.5),w+.031,h-y+.068,.14,0x7d8285,t);
     for(let k=0;k<n;k++){
      for(let m=0;m<3;m++){
       const v=(y+(h-y)*(m+.5)/3);
       const col=[0xc9ccca,0xcdd0cf,0xc4c9cd,0xc7cbcc][(i+j+k+2*m)%4];
       box(s,...q(w*(k+.5)/n,v,.098),w/n-.021,(h-y)/3-.024,.108,col,t)
      }
     }
    }
    box(s,...q(w*.5,h-.069,.074),w+.041,.104,.158,metal(i),t);
    r.hit(...q(w*.5,y),w+.079,h-y+.115,.16,false,t)
   }
   if(pocket)continue;
   const hh=R+1.386;
   box(s,...q(w*.5,R+.459,-.017),w+.027,1.577,.134,0x577384,t);
   for(let i=0;i<n;i++)box(s,...q(w*i/n,R+.502,.067),.078,1.686,.146,0xa8b3b4,t);
   for(let [y,h,o,d,c]of [[R-.229,.217,.032,.239,silver()],[hh-.113,.122,.042,.24,silver()],[hh+.024,.093,0,.28,al],[hh-.588,.043,.072,.126,steel]]){
    box(s,...q(w*.5,y,o),w+.076,h,d,c,t)
   }
   r.hit(...q(w*.5,R-.229),w+.1,1.728,.231,false,t)
  }
  function metal(n){return n%2===1?0x9facb3:0x82919a}
  function silver(){return 0xbbc5c6}
  BizGlass.finish(panes)
 }
 function diagrid(s,r,arc){
  // Slender solid white blades split, join and skip alternate floors.
  // Each leg follows the bowed wall instead of clipping into the glass.
  const p=segments(arc.concat([arc[0]]));
  function diagonal(l,u,lo,hi,w,d,off=.402){
   const m=Math.max(1,Math.ceil((hi-lo)/5.13));
   let a=p.at(l,off);
   for(let i=1;i<=m;i++){
    let b=p.at(lerp(l,u,i/m),off);
    let [x,z]=a,[x1,z1]=b;
    const f=lerp(lo,hi,(i-1)/m),g=lerp(lo,hi,i/m);
    const dist=Math.hypot(x1-x,z1-z),ang=Math.atan2(z1-z,x1-x),t=Math.atan2(g-f,dist);
    // Keep the walk, the two bridge doors and the service bay clear.
    if(z< -6&&(
       (x> -28.614&&x< -15.575&&f<F)||
       (x>7.437&&x<20.216&&f<levels[2])||
       (x> -38.241&&x< -32.456&&f<levels[3])
    )){a=b;continue}
    r.part('metal',(x+x1)*.5,(f+g)*.5,(z+z1)*.5,Math.hypot(g-f,dist)+.061,w,d,
     0xe9e9e5,-ang,0,t);
    a=b
   }
  }
  let total=0;
  const atX=(x,h)=>{
   for(let i=0;i<p.length;i+=.151){let [u,v]=p.at(i);
    if(u>=x&&v> -2)return i
   }
   return h
  };
  const westGate=atX(-3.871,49),eastGate=atX(21.014,69);
  const bands=[[.23,westGate,4],[eastGate,p.length-1.42,11]];
  for(let [a,b,count]of bands){
   const step=(b-a)/count;
   for(let j=0;j<count;j++){
    let base=a+(j+.497)*step;
    let upper=R+1.136;
    diagonal(base,base-.473*step,F-4.051,upper,.491,.302,.393);
    diagonal(base,base+.461*step,F-4.051,upper,.472,.319,.41);
    if(j%3!==1){
     const k=base+.461*step*(M+H*2.76-F+4.051)/(upper-F+4.051);
     diagonal(k,k-step*.067,M+H*2.76,upper,.427,.326,.414)
    }
   }
  }
  // The two full-height columns are not circular. Each is a folded
  // shaft with an aluminium face, darker reveal and panel joints.
  function shaft(x,z,u,v,lo,high,w,d,turn){
   const s0=Math.sin(turn),c0=Math.cos(turn);
   const p=(t,i=0,j=0)=>s.v(lerp(x,u,t)+i*c0-j*s0,lerp(lo,high,t),lerp(z,v,t)+i*s0+j*c0);
   const segs=Math.round((high-lo)/1.894);
   let rim=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]];
   for(let j=0;j<4;j++){
    let g=rim[j],h=rim[(j+1)%4];
    let col=[0x858f97,0x9da6b1,0xd1d6d9,0xb6c0c7][j];
    s.tops.quad(p(0,...g),p(0,...h),p(1,...h),p(1,...g),col,1,1,s.i);
    for(let i=1;i<segs;i++){
     let f=i/segs,k=(u,v)=>p(u,v[0]*1.012,v[1]*1.012);
     s.tops.quad(k(f-.00037,g),k(f-.00037,h),k(f+.00037,h),k(f+.00037,g),0x6a757e,1,1,s.i)
    }
   }
   for(let i=0;i<segs;i++){
    const f=(i+.5)/segs;
    r.hit(lerp(x,u,f),lerp(lo,high,i/segs),lerp(z,v,f),w,(high-lo)/segs+.011,d,false,turn)
   }
  }
  const e=levels[2]-.338,roof=R+1.234;
  // Set the knees on the OUTSIDE of the bowed curtain. A straight
  // interpolation from pavement to parapet buried half the legs in
  // the spandrels. The upper blades are shallower than the podium.
  const leg=(x,z,u,v,g,h,l,w,d,t)=>{
   const knee=g<3?M-.294:e;
   shaft(x,z,u,v,l,knee+.048,w,d,t);
   const b=d*.733;
   shaft(u,v,g,h,knee-.051,roof,w*.841,b,t)
  };
  leg(-2.232,15.769,-3.558,20.042,-6.247,20.407,-.157,1.052,1.124,-.181);
  leg(-1.852,15.633,-.316,18.867,3.161,17.221,-.157,.681,.773,.049);
  leg(10.518,10.252,8.641,16.279,6.201,16.493,F*.49,.919,.806,-.109);
  leg(16.592,11.426,18.593,16.343,21.992,16.293,-.452,1.082,.994,.063);
  leg(20.198,12.214,18.064,16.382,14.613,16.264,-.431,.812,.853,.027);
  leg(10.548,10.271,12.171,16.257,14.618,16.478,F*.496,.817,.817,-.03);
  const fork=(a,b,c,d,low,high,w=.425)=>shaft(a,b,c,d,low,high,w,.394,.017);
  fork(-9.829,20.449,-6.258,20.392,levels[3]-.324,roof);
  fork(-7.719,20.489,-11.251,20.251,levels[4],R-2.365);
  fork(-.327,18.872,-1.821,19.269,M-.293,R-4.272);
  fork(4.556,16.995,9.674,16.27,levels[2]-.312,roof,.398);
  fork(9.674,16.27,6.236,16.478,roof-6.979,roof,.358);
  fork(13.953,16.422,11.028,16.266,roof-3.733,roof,.393);
  fork(18.591,16.334,23.321,16.188,e,roof-.01);
  fork(22.182,16.223,26.616,15.814,roof-4.39,roof-.015,.453);
  fork(22.792,16.22,25.441,15.982,levels[3]-.126,roof,.456);
  for(const [x,y,z]of [[-9.829,levels[3]-.324,20.449],[-11.251,R-2.365,20.251],[-1.821,R-4.272,19.269],[4.556,levels[2]-.312,16.995],[22.792,levels[3]-.126,16.22]])
   box(s,x,y,z-.298,.438,.454,.649,zinc)
 }
 function build(s,r){
  const arc=shape(),id=arc.findIndex(([x,z])=>x>=6.8&&z>11),end=arc.findIndex(([x,z])=>x>20.551&&z>11);
  const front=arc.slice(0,id+1).concat([[10.178,5.366],[21.343,5.366]],arc.slice(end));
  curtain(s,r,arc);
  curtain(s,r,[[-4.091,19.763],[-4.091,13.275],[-3.963,5.141]],2,false);
  curtain(s,r,[[21.343,5.166],[21.343,10.628],arc[end]],3,false);
  curtain(s,r,[arc[id],[8.482,10.464],[10.178,5.366]],1,false);
  diagrid(s,r,arc);
  seaPlate(s,[arc,hall],R-.627,R,0xadada9,0x919690,0xdbdbce);
  for(let i=1;i<=5;i++){
   const h=levels[i];
   const rings=i===1?[front,hall,[[2.419,-8.573],[10.997,-8.573],[10.997,-6.236],[2.419,-6.236]]]:[arc,hall];
   seaPlate(s,rings,h-.424,h,0x7e8c92,0xbcb8b1,0xd7d6cf)
  }
  return {arc,front}
 }
 return {build}
})();
