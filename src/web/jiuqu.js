'use strict';
// The seven spans use the mapped centreline. Intersect the offsets at
// each turn rather than cutting corners with a uniformly sampled spline.
// Each flat or sloped strip provides both the mesh and its walking height.
const Jiuqu=(()=>{
 const benches=[];
 const matches=name=>D.k==='seu'&&name==='九曲桥';
 const width=3.21,rail=3.044,datum=.367;
 function build(f,foot,pts,path){
  benches.length=0;
  const glass=new Batch(),spots=new Batch(),out=path.out,N=out.length,end=path.length;
  const concrete=0xd5d4cd,ivory=0xe1ded5,chrome=0x596361,steel=0xb0bdb9;
  const node=(i,d)=>{
   const a=out[Math.max(0,i-1)],b=out[Math.min(N-1,i)];
   const k=d/(1+a.c*b.c+a.s*b.s);
   return [pts[i][0]-k*(a.s+b.s),pts[i][1]+k*(a.c+b.c)]
  };
  const rise=(x,z)=>height(x,z)+.181;
  const north=rise(...pts[0]),south=rise(...pts[N]);
  const level=t=>t<13.4?lerp(north,datum,t/13.4):end-t<13.4?lerp(south,datum,(end-t)/13.4):datum;
  function railBeam(p,q,y,v,w,h,tint){
   const dx=q[0]-p[0],dz=q[1]-p[1],L=Math.hypot(dx,dz);
   const pt=(a,u,t)=>[a[0]+dz/L*u,y+t+(a===q?v-y:0),a[1]-dx/L*u];
   const A=w*.5;
   for(const i of [-A,A])foot.quad(pt(p,i,h),pt(q,i,h),pt(q,i,0),pt(p,i,0),tint);
   foot.quad(pt(p,A,h),pt(q,A,h),pt(q,-A,h),pt(p,-A,h),tint)
  }
  for(let j=0;j<N;j++){
   const seg=out[j];
   const xy=(t,d)=>{
    const a=node(j,d),b=node(j+1,d);
    return [lerp(a[0],b[0],t),lerp(a[1],b[1],t)]
   };
   // For the end ramps use planes normal to the path. The inner
   // corners are flat, including their shared diagonal mitres.
   const project=(x,z)=>seg.t+clamp((x-seg.x)*seg.c+(z-seg.z)*seg.s,0,seg.l);
   const at=(t,d,h=0)=>{
    const [x,z]=xy(t,d);return [x,level(project(x,z))+h,z]
   };
   const top=(a,b,lo,hi,h,colour)=>foot.quad(at(a,lo,h),at(b,lo,h),at(b,hi,h),at(a,hi,h),colour);
   const walk=[xy(0,-width),xy(1,-width),xy(1,width),xy(0,width)];
   addShape(walk,-2.1,datum,(x,z)=>level(project(x,z)));
   const n=Math.ceil(seg.l/1.302);
   const waves=t=>Math.sin((seg.t+seg.l*t)*.403+.37)*1.405+.295*Math.sin((seg.t+seg.l*t)*.861);
   for(let i=0;i<n;i++){
    const a=i/n,b=(i+1)/n;
    top(a,b,-width,width,0,[0xcfc3ad,0xccc2b1,0xc9bfae,0xcdc1ae][(j*3+i)%4]);
    top(a,b,-width,width,-.448,0x8c9290);
    top(a,a+.0011,-width,width,.008,0xb1b4b1);
    if(i%2===0)for(let q of [-1,1]){
     const [x,y,z]=at((a+b)*.5,q*1.825,.024);
     f.post(x,y,z,.109,.026,0x484847);
     const p=(k,h)=>[x+.071*Math.cos(tau*k/12),y+h,z+.071*Math.sin(tau*k/12)];
     for(let k=0;k<12;k++)spots.tri([x,y+.018,z],p(k,.018),p(k+1,.018),0xffedd0)
    }
    for(let u=0;u<3;u++){
     const m=a+u/(3*n),t=a+(u+1)/(3*n),o=waves(m),p=waves(t);
     for(let [d,w,c]of [[-.638,1.03,0xaa7464],[.56,.112,0x906151]]){
      foot.quad(at(m,o+d,.016),at(t,p+d,.016),at(t,p+d+w,.016),at(m,o+d+w,.016),c)
     }
    }
    for(let side of [-1,1]){
     const d=width*side,q=side*rail;
     foot.quad(at(a,d,0),at(b,d,0),at(b,d,-.462),at(a,d,-.462),0xafb3b2);
     const A=xy(a,q),B=xy(b,q),Y=level(project(...A)),H=level(project(...B));
     const strip=[xy(a,q-.084),xy(b,q-.084),xy(b,q+.084),xy(a,q+.084)];
     addShape(strip,Math.min(Y,H)-.074,Math.max(Y,H)+1.084);
     railBeam(A,B,Y,H,.244,.115,0x969992);
     railBeam(A,B,Y+1.038,H+1.038,.091,.066,chrome);
     railBeam(A,B,Y+1.104,H+1.104,.094,.018,steel);
     glass.quad(at(a,q,.176),at(a,q,1.04),at(b,q,1.04),at(b,q,.176),0x92b6b0);
     f.box(A[0],Y+.569,A[1],.031,1.046,.031,steel,-Math.atan2(seg.s,seg.c));
     f.box(A[0],Y+.104,A[1],.141,.173,.162,steel,-Math.atan2(seg.s,seg.c));
     if(i===n-1&&j===N-1)f.box(B[0],H+.571,B[1],.058,1.067,.072,chrome)
    }
   }
   // Furniture occupies the long outer runs, leaving the path through
   // the middle and all bends clear for shared walks and bicycles.
   if(j===1||j===3||j===5){
    const sign=j===3?-1:1;
    for(let t of [.333,.497,.666]){
     const [x,z]=xy(t,2.487*sign),A=Math.atan2(seg.s,seg.c);
     const s=new Site({x,z,y:datum,h:0},-1,null,foot,f,A);
     const wood=0x964a39,run=2.379;
     for(let k=-2;k<=2;k++)s.box(0,.434,k*.125,run,.073,.106,k%2?0xa95240:wood);
     for(let i=0;i<3;i++)s.box(0,.097+.134*i,0,run-.021,.118,.579,i%2?0x9c583f:0xa95f41);
     for(let a of [-.94,.94]){
      s.box(a,.393,0,.114,.069,.657,0x384542);
      for(let g of [-.224,.224])s.box(a,.199,g,.08,.38,.088,chrome)
     }
     s.box(0,.046,0,run-.07,.083,.536,0x5a473e);
     addShape([[-1.193,-.319],[1.193,-.319],[1.193,.319],[-1.193,.319]].map(p=>s.pt(...p)),datum-.05,datum+.497);
     benches.push({x,z,point:new V(...s.v(0,1.245,-.056*sign)),yaw:A+(sign<0?PI:0)})
    }
   }
   if(j===2||j===4){
    const sign=j===2?-1:1;
    for(let t of [.267,.489,.704]){
     const [x,z]=xy(t,2.587*sign),s=new Site({x,z,y:datum,h:0},-1,null,foot,f,Math.atan2(seg.s,seg.c));
     planter(s,0,0,0,2.754,.586,.573,0x86573d,0x6c894c,42);
     for(let k=0;k<4;k++)s.box(0,.082+.147*k,0,2.841,.136,.628,k%2?0xa76443:0xb07552);
     s.box(0,.618,0,2.882,.065,.673,0xb47850);
     addShape([[-1.38,-.313],[1.38,-.313],[1.38,.313],[-1.38,.313]].map(p=>s.pt(...p)),datum-.05,datum+.782);
     for(let k=0;k<24;k++){
      const u=(k/23-.5)*2.58,v=.173*Math.sin(k*5.72),y=.802+.137*Math.sin(k*2.71+t*4);
      f.post(...s.v(u,y,v),.083,.128,[0xe18329,0xffad21,0xe5b135][k%3])
     }
    }
   }
   if(j>0)for(let d of [-2.25,2.25]){
    const [x,z]=node(j,d);f.post(x,-.95,z,.386,2.51,0x747e7e)
   }
  }
  const dim=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
  dim.onBeforeRender=()=>dim.color.setScalar(.18+night.value*1.94);
  spots.build(dim,false,false).name='Jiuqu · recessed lamps';
  // Four low fixtures, a pair at each end, per the 2019 lighting record.
  for(let [j,dir] of [[0,-1],[N,1]])for(let q of [-1,1]){
   const v=out[j?N-1:0],x=pts[j][0]-v.s*q*2.83+dir*1.09*v.c,z=pts[j][1]+v.c*q*2.83+dir*1.09*v.s,y=height(x,z);
   f.post(x,y+.461,z,.099,.956,0x5d6461);
   f.post(x,y+.862,z,.116,.206,0xe2d7b3);f.post(x,y+.983,z,.123,.039,0x5a6669);
   lamps.push(x,y+.881,z)
  }
  const m=new T.MeshPhongMaterial({vertexColors:true,color:0xcae7ed,specular:0x7899a0,shininess:78,transparent:true,opacity:.235,depthWrite:false,side:T.DoubleSide});
  glass.build(m,false,false)
 }
 function action(){
  if(D.k!=='seu'||Math.abs(camera.position.x+351)>42||Math.abs(camera.position.y-datum-1.78)>1)return null;
  let best=2.16,seat=null;
  for(const b of benches){
   const x=b.x-camera.position.x,z=b.z-camera.position.z,d=Math.hypot(x,z);
   const score=d+.41*(1-(x*Math.sin(yaw)-z*Math.cos(yaw))/(d+.001));
   if(score<best){seat=b;best=score}
  }
  return seat?{name:'在九曲桥坐下',run:()=>{Venues.sit(seat.point,seat.yaw,true);Venues.seat.bridge=true;viewSeat()}}:null
 }
 function viewSeat(){
  yaw=Venues.seat.facing+(Avatar.mode?2.381:.54);pitch=Avatar.mode?-.116:-.054;Avatar.range=0
 }
 return {matches,build,action,benches,viewSeat}
})();
