'use strict';
// Six curved plaster clouds and split-height blond wood / graphite
// acoustic panels based on the hall in the NUSPS keynote photographs.
const LimRoom=(()=>{
 const {X,Z,A,Y,local,base,white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,support,slat,steps,edges,rail,glazing,
  rim,linen,shadow,black,paper,copper,ruby,seats,rise,step,focus,first,last,upper,lower,head,polar}=LimTjoe;
 const maple=0xd5c9b0,graphite=0x323439,ivory=0xf1e5cf,teak=0xae7444,brown=0x59463c;
 const outline=[[12.824,.117],[12.823,5.131],[15.257,10.332],[15.279,18.426],[8.019,25.818],[7.873,32.982]];
 const halfAt=z=>{
  if(z<5.131)return 12.827;
  if(z<10.332)return lerp(12.823,15.257,(z-5.131)/5.201);
  if(z<18.426)return 15.257;
  if(z<25.818)return lerp(15.257,8.019,(z-18.426)/7.392);
  return 8.023
 };
 function maxT(r){
  let lo=0,hi=.849;
  for(let i=0;i<19;i++){
   const a=(lo+hi)*.5,[x,z]=polar(r,a);
   if(x>halfAt(z)+.029)hi=a;else lo=a
  }
  return lo
 }
 function panels(r){
  for(let d of [-1,1]){
   const p=outline.map(([x,z])=>[x*d,z]);
   edges(p,(x,z,w,a,u,v,t,h,j)=>{
    const n=Math.round(w/1.423),len=w/n;
    const put=(i,b,y)=>[lerp(u,t,i/n)-d*Math.sin(a)*b,y,lerp(v,h,i/n)+d*Math.cos(a)*b];
    if(!(j===0&&d===1))slat(r,[u,v],[t,h],-.06,head,.234,graphite,'limFelt',true);
    const low=j<1?upper:0;
    for(let k=0;k<n;k++){
     if(j===0&&d===1&&k<2)continue;
     const warm=(k+(j===1?2:0))%4>1,split=4.342+(j<2?1.762:j===2?1.202:.093)+(k%4-1)*.48;
     const surface=(lo,hi,col,st)=>
      r.part(st,...put(k+.5,.147,(lo+hi)/2),len-.009,hi-lo,.084,col,-a);
     surface(low,split,warm?graphite:maple,warm?'limFelt':'wood');
     surface(split,head,warm?maple:graphite,warm?'wood':'limFelt');
     r.box(...put(k+.5,.204,low+.116),len+.015,.23,.054,black,-a);
     if(j===2&&(k===1||k===n-2)){
      r.box(...put(k+.5,.33,5.864),.555,.83,.409,black,-a);
      r.box(...put(k+.5,.538,5.907),.498,.639,.035,steel,-a)
     }
    }
   },false)
  }
 }
 function ceiling(r){
  const b=new Batch(),bands=[17.533,21.673,25.821,29.961,34.102,38.371,43.08];
  function xyz(R,t,y){return [R*Math.sin(t),y,focus-R*Math.cos(t)]}
  for(let i=0;i<6;i++){
   const a=bands[i],c=bands[i+1],y=6.983+.247*i;
   const n=58;
   let prev;
   for(let k=0;k<=8;k++){
    const R=lerp(a,c,k/8),lo=y+.141*k/8,t=maxT(R);
    const row=Array.from({length:n+1},(_,j)=>xyz(R,t*(2*j/n-1),lo));
    for(let j=0;j<n;j++){
     if(prev){
      const col=[0xa69d94,0xbdb4ad,0xc3bcb7,0xc9c2b9,0xcac4bf,0xc6bfb8,0xc1b9b2,0xbdb6ad][k-1];
      b.quad(prev[j],prev[j+1],row[j+1],row[j],col)
     }else{
      const h=t*(2*j/n-1),u=t*(2*(j+1)/n-1);
      b.quad(row[j],row[j+1],xyz(R,u,lo+.397),xyz(R,h,lo+.397),0x46413d);
      b.quad(xyz(R,h,lo-.006),xyz(R,u,lo-.006),xyz(R+.068,u,lo-.006),xyz(R+.068,h,lo-.006),0x676059)
     }
    }
    prev=row
   }
   const R=c-.794,t=maxT(R)-.043,nLamp=Math.floor(R*t/.953);
   for(let k=-nLamp;k<=nLamp;k++){
    const a=t*k/nLamp,[x,v,z]=xyz(R,a,y+.119);
    r.round(x,v-.021,z,.176,.057,0xb5b0a4);
    r.lamp(x,v-.073,z,.237,.057,.237,0xfffef8);
    if(k%2===1||k%2===-1){
     const [m,q]=polar(R-2.242,a);
     r.round(m,v-.095,q,.168,.054,0xaea79e);
     r.lamp(m,v-.136,q,.237,.049,.237,0xfffcf4)
    }
    if(k%7===2||k%7===-3){
     const [u,h]=polar(R-1.65,a);
     r.round(u,v-.088,h,.284,.079,0x9f978a);
     for(let j=0;j<5;j++)r.round(u,v-.116-.012*j,h,.245-.036*j,.028,j%2===0?0xb8b0a7:0x645f5d)
    }
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));
  const o=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,toneMapped:false}));
  o.name='LT27 · curved soffits';r.root.add(o);
  // Two ceiling mounts. The second machine is a backup.
  for(let k of [-1,1]){
   const x=k*.754,z=11.487;
   r.round(x,7.094,z,.051,.831,steel);
   r.box(x,6.675,z,.967,.075,.838,smoke);
   r.box(x,6.463,z,.886,.361,.775,ink);
   r.box(x-.137,6.461,z+.359,.241,.214,.193,black);
   if(k>0)r.lamp(x-.137,6.461,z+.47,.146,.137,.021,0xcadffc)
  }
 }
 function stage(s,r){
  r.floor(0,23.657,11.862,4.006,.242,.28,teak,'wood');
  r.floor(0,21.472,11.961,.432,.112,.144,0xb07846,'wood');
  r.floor(0,28.517,15.657,9.277,.005,.135,0x8e8582,'tile');
  r.floor(0,22.396,19.308,5.456,.002,.158,0x484446,'carpet');
  r.floor(0,19.824,22.786,2.537,.003,.156,0x474541,'carpet');
  r.wall(0,25.962,12.374,.363,0,8.441,0x272629,'limFelt');
  r.box(0,7.913,25.802,16.712,1.877,.583,graphite);
  r.print.sign('LT27   /   FRONT',0,1.936,26.195,5.198,1.482,0,'#272935','#f9f5e6','←   ENTER       •       ENTER   →');
  for(let i of [-1,1]){
   r.box(7.014*i,5.918,25.993,2.156,4.548,.376,black);
   r.print.sign('EXIT',7.031*i,3.719,25.789,1.134,.374,PI,'#168159','#eafff4');
   r.lamp(6.719*i,4.488,27.423,1.573,.076,.167,0xffe7c7)
  }
  ScienceLecture.stack(r,0,3.701,25.557,PI,8.978,5.049,27);
  r.print.sign('LT   27',0,3.712,25.503,8.897,5.024,PI,'#14384a','#f7f2dc','LIM SENG TJOE    /    LECTURE  THEATRE');
  ScienceLecture.podium(r,-4.493,.257,22.834,PI);
  for(let k=0;k<3;k++){
   const x=1.368+k*1.348,z=23.926+.095*k;
   for(let j of [-1,1]){
    r.wood(x+j*.352,.652,z+.06,.066,.744,.642,0x6b4136);
    r.wood(x+j*.338,.462,z-.223,.083,.429,.088,brown)
   }
   r.part('frCarpet',x,.707,z,.673,.157,.586,0x8c4e48);
   r.part('frCarpet',x,1.022,z+.277,.677,.748,.141,ruby);
   r.hit(x,.247,z,.778,.982,.794);
   r.action(x,.265,z-.538,1.068,'坐在讲台边',()=>{
    Venues.sit(r.v(x,1.419,z),A,true);Venues.seat.lectureRoom=27
   },.077)
  }
  r.round(2.737,.591,22.747,.057,.724,steel);
  r.round(2.737,.292,22.747,.356,.092,black);
  r.round(2.737,.941,22.747,.538,.064,paper);
  r.hit(2.737,.247,22.747,.96,.757,.954);
  r.floor(0,29.819,15.381,7.017,4.45,.172,stone);
  for(let x of [-4.633,0,4.633])r.lamp(x,4.243,30.171,1.929,.087,.213,0xfff0cd);
  r.show27=ScienceTalk.mount(r,27,PI,8.994,[0,1,2],
   p=>p.y>1.394&&p.z>21.169&&p.z<25.521&&Math.abs(p.x)<5.974,
   [[-4.427,.238,23.776],[-4.463,.24,21.825],[-2.923,.242,23.388]])
 }
 function build(s,r){panels(r);ceiling(r);stage(s,r)}
 return {build,halfAt,maxT}
})();
