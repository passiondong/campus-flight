'use strict';
// Link the five mapped basins, with a level surface for each reach. New timber
// decking follows the mapped paths. The spillways follow the landscape plan.
const NanyangLake=(()=>{
 const levels=new WeakMap(),paths=new WeakSet(),waters=[19.29,18.83,17.79,11.92,5.413];
 const has=ps=>paths.has(ps);
 function prepare(d){
  const step=d.r*2/(d.g-1),readings=[];
  const ponds=d.areas.filter(a=>a[4]==='Nanyang Lake').sort((a,b)=>a[1][0][0][1]-b[1][0][0][1]);
  if(ponds.length!==5)return;
  for(let [i,q]of ponds.entries()){
   const p=q[1][0];levels.set(q[1],waters[i]);
   for(let j=0;j<p.length;j++){
    const [x,z]=p[j],[u,v]=p[(j+1)%p.length],n=Math.ceil(Math.hypot(u-x,v-z)/1.6);
    for(let k=0;k<n;k++)readings.push([lerp(x,u,k/n),lerp(z,v,k/n),waters[i],i])
   }
  }
  for(let i=0;i<d.ht.length;i++){
   let x=(i%d.g)*step-d.r,z=Math.floor(i/d.g)*step-d.r;
   if(x<141||x>333||z<193||z>521)continue;
   let closest=27,level=0;
   for(let [u,v,y]of readings){
    let delta=Math.hypot(x-u,z-v);
    if(delta<closest){closest=delta;level=y}
   }
   let insideIndex=ponds.findIndex(b=>inside(x,z,b[1]));
   if(insideIndex>=0||closest<14.1){
    if(insideIndex>=0)level=waters[insideIndex];
    const f=insideIndex>=0?1:clamp((14.1-closest)/6.1,0,1);
    d.ht[i]=Math.round(lerp(d.ht[i],(level-.126)*10,f))
   }
  }
  for(let i of [2095,2100,2818,2819]){
   const road=d.roads[i];if(!road||road[0]!=='walk')continue;
   let [u,v]=Nantah.local(...road[2][0]);
   if(u>120&&u<170&&v>-56&&v<14)paths.add(road[2])
  }
 }
 function level(p){return levels.get(p)??null}
 function special(x,z){
  if(D.k!=='ntu'||x<150||x>289||z<260||z>488)return false;
  const [u,v]=Nantah.local(x,z);
  return u>=104&&u<173&&v>-54&&v<32||u>170&&u<213&&v>-116&&v<-41
 }
 const grey=0x61727a,steel=0x99a5a6,light=0xd9e0dc,plank=0x96745b;
 function boardwalk(s){
  let b=Nantah.facade(s);
  // One continuous sloping fascia per run and a textured top. The
  // former individual boxes rolled downhill in 26cm steps and inherited
  // the stone shader's world-space paving seams. Wood grain follows +side.
  const grain=new Batch();
  function deck(at,n,l,w,depth,offset=0){
   const atWorld=(t,m,y)=>s.v(...at(t,m,y+offset)),side=w*.5;
   const frame=(t,m)=>atWorld(t,m*side,0),base=(t,m)=>atWorld(t,m*side,-depth);
   const timber=[0xa28169,0x946f57,0xaa866a,0xa47d64,0xa98265,0x9c7762,0xa57e68];
   grain.quad(base(0,-1),base(1,-1),base(1,1),base(0,1),0x665145,1,1);
   for(let k of [-1,1]){
    grain.quad(base(0,k),base(1,k),frame(1,k),frame(0,k),0x725341,l/2,.213);
    const j=(k+1)*.5;
    grain.quad(frame(j,1),frame(j,-1),base(j,-1),base(j,1),0x664c3a,.44,.143)
   }
   for(let i=0;i<n;i++){
    const a=i/n,b=(i+1)/n;
    const A=atWorld(a,-side,0),B=atWorld(a,side,0),C=atWorld(b,side,0),D=atWorld(b,-side,0);
    const u=(27*((i*11)%14)+.5)/384,v=(i*.618)%1,h=v+w/3.772,q=u+27/384;
    const tint=timber[(i*5+Math.floor(i*.351))%7];
    grain.tri(A,B,C,tint,[u,v,u,h,q,h]);grain.tri(A,C,D,tint,[u,v,q,h,q,v])
   }
  }
  const shelters=[[162.1,-45.13,-.296,12.65],[203.73,-98.83,-.432,18.2]];
  // Clip the two guard rails separately against the rotated platforms.
  // A continuous rail here would pass through the benches at head height.
  function railing(p,q,spans){
   for(let [x,z,a]of shelters){
    const c=Math.cos(a),s=Math.sin(a);
    const local=([u,,v])=>[(u-x)*c+(v-z)*s,(v-z)*c-(u-x)*s];
    const lo=local(p),hi=local(q);
    let enter=0,leave=1;
    for(let i=0;i<2;i++){
     const r=i?2.743:3.426,d=hi[i]-lo[i];
     if(Math.abs(d)<1e-6){if(Math.abs(lo[i])>r)leave=0;continue}
     const mid=-lo[i]/d,range=r/Math.abs(d);
     enter=Math.max(enter,mid-range);leave=Math.min(leave,mid+range)
    }
    if(enter<leave)spans=spans.flatMap(([a,b])=>[[a,Math.min(b,enter)],[Math.max(a,leave),b]].filter(([p,q])=>q-p>.002))
   }
   return spans
  }
  // Thin stanchions reuse one indexed cell. Matching analytical decks are used for walking.
  for(let [,,p]of D.roads)if(has(p)){
   let el=p.map(q=>Nantah.local(...q));
   // At both banks the deck meets an existing path. Follow its bearing and
   // survey height for the last six metres instead of ending in a kerb.
   let ends=new Map();
   if(el.length===5&&el[0][1]<-40){
    function approach(a,b,d){
     const f=d/Math.hypot(a[0]-b[0],a[1]-b[1]);
     const p=[lerp(a[0],b[0],f),lerp(a[1],b[1],f)];
     const r=Nantah.local(...p);ends.set(r,height(...p)+.056);return r
    }
    const a=approach(p[0],[171.2,405.3],6.38),e=approach(p.at(-1),[210.1,291.1],6.39);
    el.unshift(a);el.push(e)
   }
   const joints=new Set();
   for(let j=1;j<el.length;j++){
    const [x,z]=el[j-1],[u,v]=el[j],a=Math.atan2(v-z,u-x),l=Math.hypot(u-x,v-z),c=Math.cos(a),t=Math.sin(a);
    let start=12.64,finish=12.64;
    if(z<-37&&v<-80)finish=18.18;
    if(z<-80)start=finish=18.18;
    if(v<-108)finish=18.24;
    if(v>15)finish=11.97;
    if(ends.has(el[j-1]))start=ends.get(el[j-1]);
    if(ends.has(el[j])){start=18.24;finish=ends.get(el[j])}
    const y=k=>lerp(start,finish,k);
    let n=Math.ceil(l/.26),w=2.41;
    const at=(k,side=0,h=0)=>[lerp(x,u,k)-t*side,y(k)+h,lerp(z,v,k)+c*side];
    const visibleRails=(d)=>{
     if(z<-47&&z>-52&&l>39&&l<43&&d>0)return [[0,29.65/l],[36.46/l,1]];
     let q=x>160&&x<164&&z>-47&&z<-43?2.43:0;
     return [[q/l,1]]
    };
    const rails=[-1,1].map(d=>railing(at(0,d*1.138),at(1,d*1.138),visibleRails(d)));
    const spans=d=>rails[d<0?0:1];
    deck(at,n,l,w,.154);
    for(let i=0;i<n;i++){
     const f=(i+.5)/n;
     if(i%2===0)for(let d of [-1,1]){
      if(!spans(d).some(([lo,hi])=>f>=lo&&f<=hi))continue;
      const [X,Y,Z]=s.v(...at(f,d*1.139,.578));s.f.post(X,Y,Z,.024,1.111,steel)
     }
    }
    for(let d of [-1,1]){
     for(let [height,r,col]of [[-.179,.152,grey],[.127,.041,steel],[1.136,.044,grey]])for(const [lo,hi]of height<0?[[0,1]]:spans(d))brace(s,at(lo,d*1.138,height),at(hi,d*1.138,height),r,col,5);
     for(let k=.4;k<l;k+=4.61){
      let [px,y,pz]=at(k/l,d*.87),lo=Math.min(height(...s.pt(px,pz))-.21,y-.76);
      if(y>lo+.37)brace(s,[px,lo,pz],[px,y-.165,pz],.134,grey)
     }
    }
    LakeWalk.edge(s,at,l,spans);
    const p0=s.pt(x,z),az=s.angle+a;
    const foot=(a,b)=>y(clamp(((a-p0[0])*Math.cos(az)+(b-p0[1])*Math.sin(az))/l,0,1));
    let poly=[[0,-1.29],[0,1.29],[1,1.29],[1,-1.29]].map(([k,d])=>{let [x,,z]=at(k,d);return s.pt(x,z)});
    addShape(poly,Math.min(start,finish)-6,Math.max(start,finish),foot);
    for(let [u,v,y]of [[x,z,start],[el[j][0],el[j][1],finish]]){
     if(ends.size&&(j===1&&u===x||j===el.length-1&&u!==x))continue;
     const key=u+' '+v;
     if(joints.has(key))continue;
     joints.add(key);
     deck((f,d,dh)=>[u+(f-.5)*2.51*c-t*d,y+dh,v+(f-.5)*2.51*t+c*d],10,2.51,2.484,.277,.014);
     addShape(s.ring(u,v,1.325,10).map(q=>s.pt(...q)),y-5,y,()=>y)
    }
   }
  }
  // Shaded viewing platforms at the eastern side of the long pond and at the inlet.
  for(let [x,z,a,h]of shelters){
   const v=(u,y,w)=>[x+Math.cos(a)*u-Math.sin(a)*w,h+y,z+Math.sin(a)*u+Math.cos(a)*w];
   const outline=[[-3.4,-2.7],[3.4,-2.7],[3.4,2.7],[-3.4,2.7]];
   addShape(outline.map(([u,w])=>{let [x,,z]=v(u,0,w);return s.pt(x,z)}),h-6,h,()=>h);
   deck((t,m,y)=>v((t-.5)*6.8,y+.025,m),27,6.8,5.43,.237);
   const [rx,rz]=s.pt(x,z),turn=s.angle+a;
   const r=new RoomKit({x:rx,z:rz,base:h,c:Math.cos(turn),s:Math.sin(turn),angle:turn},'南洋湖 · 临水凉亭',8,true);
   for(let k of [-1,1]){
    const seat=2.12*k;
    r.action(seat,.016,1.493,1.592,'在湖边坐下',()=>Venues.sit(r.v(seat,1.304,1.758),turn),.148,.31);
    const L=ArchitecturalLight;
    b(...v(seat,3.111,0),.882,.097,.131,0xffedbc,a);
    L.strip(s,v(seat-.421,3.061,0),v(seat+.421,3.061,0),.227,0xffcb83,.744);
    L.glow(s,...v(seat,3.018,0),1.512,.529,0xffc77b,.476);
    L.patch((u,t)=>s.v(...v(seat*.67+u*1.93,.042,t*2.676)),0xffb56a,.665);
    for(let m of [-1,1])b(...v(2.94*k,-.25,m*2.31),.185,6.86,.205,grey,a);
    b(...v(0,3.21,k*2.32),6.2,.235,.227,grey,a);
    b(...v(k*2.99,3.21,0),.241,.191,4.68,grey,a);
    b(...v(k*2.12,.47,1.79),1.46,.155,.394,plank,a);
    for(let j of [-1,1])b(...v(k*2.12+.48*j,.193,1.79),.118,.431,.25,grey,a)
   }
   for(let k=-13;k<=13;k++)b(...v(k*.221,3.221,0),.165,.092,4.44,0xb1babc,a)
  }
  const m=new T.MeshLambertMaterial({map:ModelSurface.timber(),side:T.DoubleSide,vertexColors:true});
  m.name='Nanyang Lake · sloping timber walkway';
  grain.build(m,false,false)
 }
 function terrace(s,x,z,u,v,y1,y2,w,steps,beds,water){
  let b=Nantah.facade(s),l=Math.hypot(u-x,v-z),a=Math.atan2(v-z,u-x),c=Math.cos(a),t=Math.sin(a);
  let width=d=>w*(.711+d*.394),shelf=(y1-y2)/steps;
  const at=(q,m,y)=>[x+c*l*q-t*m+c*m*m*.045,y,z+t*l*q+c*m+t*m*m*.045];
  for(let i=0;i<steps;i++){
   let q=i/steps,r=(i+1)/steps,y=lerp(y1,y2,q),m=width(q),n=12;
   for(let j=0;j<n;j++){
    let k0=(2*j/n-1)*m*.5,k1=(2*(j+1)/n-1)*m*.5;
    const v=(f,e,dy=0)=>s.v(...at(f,e,y+dy));
    water.quad(v(q,k0),v(q,k1),v(r,k1),v(r,k0),0x6d8072,1,1);
    water.quad(v(r,k0),v(r,k1),v(r,k1,-shelf-.17),v(r,k0,-shelf-.17),0x706455,1,1);
    for(let h=0;h<3;h++){
     let d=(k0+k1)/2,T=a-Math.atan(.09*d);
     b(...at(r+.019,d,y-(h+.48)*shelf/3),.41,shelf*.361,k1-k0+.122,pick([0x7b715c,0x8e8473,0x746957,0x7e7865]),T)
    }
    if((j+i)%5===1&&i!==0){
     let p=s.v(...at(r+.05,(k0+k1)*.5,y-shelf*.64));
     beds.push([p[0],p[1],p[2],.49,.331,.448,0x60842c,rand()*tau])
    }
   }
   for(let k of [-1,1]){
    let [u,v,t]=at((q+r)/2,k*(m*.5+.39),y-.325);
    b(u,v-2,t,l/steps+.366,4.643,1.23,0x74745e,a);
    let p=s.pt(u,t);
    beds.push([p[0],y+.182,p[1],1.197,.539,1.13,pick([0x6b993d,0x51772c,0x577532]),rand()*tau])
   }
  }
 }
 function butterfly(s,beds){
  const box=Nantah.facade(s);
  // White trellises grow from one stem into a round, woven crown.
  for(let [x,z,r]of [[129.31,24.6,3.72],[122.37,26.03,3.129],[123.46,19.79,2.691]]){
   let bot=height(...s.pt(x,z))-.116,cap=bot+4.16;
   s.post(x,bot+1.277,z,.116,2.78,light);
   LakeWalk.trellis(s,x,z,bot,cap,r);
   for(let j=0;j<12;j++){
    let a=j*PI/6;
    const p=(m,y)=>[x+Math.cos(a)*m,y,z+Math.sin(a)*m];
    let q=p(.106,cap-2.64);
    for(let [d,y]of [[.236,-1.01],[.612,-.421],[1.427,-.138],[r,0]]){
     let t=p(d,cap+y);
     brace(s,q,t,.052,light);q=t
    }
   }
   for(let j=1;j<=6;j++)s.band(x,z,j*r/6,j*r/6,cap-.159+.019*j,cap+.039,light,27);
   for(let j=0;j<64;j++){
    let u=(j-32)*r/33,l=Math.sqrt(r*r-u*u);
    box(x+u,cap-.027,z,.025,.05,2*l,0xb2bcab)
   }
   for(let j=0;j<12;j++){
    let a=tau*rand(),d=r*(.34+rand()*.59),p=s.pt(x+Math.cos(a)*d,z+Math.sin(a)*d);
    beds.push([p[0],cap+.115,p[1],.827,.29,.884,pick([0x699041,0x7ba443,0x8ab45d]),a])
   }
  }
  for(let [u,v]of [[123.1,23.38],[125.18,28.02],[132.7,24.715],[119.66,22.1]]){
   let h=height(...s.pt(u,v));
   for(let j=0;j<4;j++){
    let r=[.736,1.012,.971,.64,.18];
    s.belt(s.ring(u,v,r[j],14,.652),s.ring(u,v,r[j+1],14,.652),h+j*.127,h+(j+1)*.127,[0x7d6e62,0x867465,0x9e8e7d,0xac9b88][j])
   }
   s.cap(s.ring(u,v,.182,14,.652),h+.508,0xb09b89)
  }
 }
 function build(forms){
  const top=new Batch(),s=new Site({x:111.68,z:519.26,h:0,y:0},-1,null,top,forms,-.683),water=new Batch();
  let old=seed;seed=51683;
  let beds=[],trees={};
  ArchitecturalLight.group();
  boardwalk(s);butterfly(s,beds);
  ArchitecturalLight.finish('Nanyang Lake · boardwalk',.87);
  LakeWalk.waterGarden(s,beds,levels);LakeWalk.aerator();
  terrace(s,195.54,-111.25,184.97,-87.52,17.8,11.96,15,7,beds,water);
  terrace(s,113.85,12.05,107.41,24.67,11.92,5.398,8.75,6,beds,water);
  // Low gabions beside the northern bank, stepping down to the reed beds.
  let margin=[[103.96,-24.08],[115.5,-36.6],[128.62,-43.13],[136.41,-57.13],[148.39,-69.13],[158.66,-77.67],[172.38,-86.63]];
  let shore=new T.CatmullRomCurve3(margin.map(([x,z])=>new V(x,0,z)));
  const box=Nantah.facade(s);
  for(let j=0;j<63;j++){
   let p=shore.getPoint(j/63),q=shore.getPoint((j+1)/63),a=Math.atan2(q.z-p.z,q.x-p.x);
   let x=(p.x+q.x)/2,z=(p.z+q.z)/2;
   let bed=height(...s.pt(x,z));
   for(let k=0;k<3;k++){
    let u=x+Math.sin(a)*k*.64,v=z-Math.cos(a)*k*.64,y=Math.max(bed,11.78)+.121+k*.351;
    box(u,y-.28,v,p.distanceTo(q)+.254,.553,.79,pick([0x898777,0x787561,0x8e886f]),a);
    let r=s.pt(u,v);
    beds.push([r[0],y+.097,r[1],1.197,.295+rand()*.182,.617,pick([0x5e8f28,0x719833,0x799d45]),-s.angle-a])
   }
  }
  for(let [u,v,h,w]of [[116,34,8.5,3.916],[136,13,11,4.71],[137,37,7.8,4.02],[122,-25,12,6.13],[187,-100,10,4.2],[208,-82,13,5.12],[147,-73,9,4.1],[142,-68,11,5.06]]){
   let [x,z]=s.pt(u,v),y=height(x,z);
   if(D.areas.some(q=>levels.has(q[1])&&inside(x,z,q[1])))continue;
   Planting.add(trees,x,y,z,null,1,94,h,w,rand()*tau)
  }
  let m=new T.MeshPhongMaterial({vertexColors:true,color:0xd8e5d4,side:T.DoubleSide,shininess:137,specular:0xadae94});
  water.build(m,false,false);
  top.build(roofMat,false,true);
  Understory.row(beds);
  Planting.bind(trees);seed=old
 }
 return {prepare,build,level,has,special}
})();
