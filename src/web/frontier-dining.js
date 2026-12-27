'use strict';
// Instanced powder-coated metal dining chair. A whole chair shares
// one geometry, including the curved corner and five narrow back slats.
const FrontierDining=(()=>{
 const {white,stone,cement,steel,silver,smoke,grey,dark,ink,wood,ash,cream,navy,red,lemon,green,leaf,grass,
  support,slat,steps,edges,rail,glazing,sign,local,L,H,Y}=Frontier;
 const col=[0x272726,0x383534,0xcacac3,0xdedfdc,0x999e9d,0x3a3d3d,0x656665];
 function geometry(){
  const p=[];
  function quad(a,b,c,d){p.push(...a,...b,...d,...b,...c,...d)}
  function tube(a,b,w,t=w){
   const x=new V(...a),y=new V(...b),v=y.clone().sub(x).normalize();
   const e=new V(Math.abs(v.y)>.91?1:0,Math.abs(v.y)>.91?0:1,0);
   e.cross(v).normalize();
   const f=v.clone().cross(e);
   function ring(m){
    return [[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>m.clone().addScaledVector(e,i*w*.5).addScaledVector(f,j*t*.5).toArray())
   }
   const A=ring(x),B=ring(y);
   for(let i=0;i<4;i++){
    let j=(i+1)%4;
    quad(A[i],A[j],B[j],B[i])
   }
   quad(A[3],A[2],A[1],A[0]);quad(...B)
  }
  // Slightly dished seat, raised rear corners. Local +z faces out.
  const ring=[[.21,-.157],[.21,.167],[.184,.198],[-.184,.198],[-.21,.167],[-.21,-.157],[-.179,-.198],[.179,-.198]];
  const seat=(i,h)=>[ring[i][0],h,ring[i][1]];
  for(let i=0;i<8;i++){
   let j=(i+1)%8;
   let a=seat(i,.416),b=seat(j,.416),c=seat(j,.461),d=seat(i,.461);
   quad(a,d,c,b);p.push(...d,0,.451,0,...c,...a,...b,0,.416,0)
  }
  for(let k of [-1,1]){
   let x=.187*k;
   tube([x,.02,-.192],[x,.432,-.16],.029);
   tube([x,.019,.207],[x,.43,.171],.031);
   tube([x,.222,-.173],[x,.222,.202],.022);
   tube([x,.432,.171],[x,.786,.228],.032);
   tube([x,.778,.227],[.174*k,.816,.234],.031);
   tube([.18*k,.807,.233],[.142*k,.837,.237],.03)
  }
  tube([-.151,.834,.237],[.151,.834,.237],.037,.03);
  for(let i=-2;i<=2;i++)tube([.058*i,.446,.168],[.052*i,.835,.237],.017,.021);
  tube([-.192,.393,.171],[.192,.393,.171],.033,.034);
  let g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('uv',new T.BufferAttribute(new Float32Array(p.length/3*2),2));
  g.computeVertexNormals();return g
 }
 const centers=[7.72,11.098,14.476,17.854,21.907,25.285,28.663,32.041,35.994,39.372,42.75,46.128,49.621,53.071];
 const rows=[-5.799,-2.36,1.083,4.601,8.048,11.466,14.827,17.878];
 function build(s,r){
  let i=-1;
  function table(x,z,n,theta=0){
   i++;
   const j=i,y=.014,c=Math.cos(theta),v=Math.sin(theta),width=n*.613+.012;
   const point=(a,b)=>[x+c*a-v*b,z+v*a+c*b];
   const put=(key,a,h,b,w,H,d,C,t=0)=>{
    const [u,m]=point(a,b);r.part(key,u,y+h,m,w,H,d,C,-theta+t)
   };
   const color=[0x8e633e,0x79604b,0x624734,0x916c4a,0x674631][i%5];
   const m=theta?0x8d949a:color;
   put('stone',0,.694,0,width-.081,.099,.68,0x303232);
   put('wood',0,.735,0,width,.073,.812,m);
   for(let k of [-1,1]){
    const a=(width*.5-.236)*k;
    put('stone',a,.367,0,.083,.709,.133,0x313237);
    put('stone',a,.058,0,.107,.086,.688,0x363738)
   }
   if(!theta)for(let h of [-.206,.012,.207])put('stone',0,.773,h,width-.027,.009,.008,0x3f3130);
   r.hit(x,y-.02,z,width-.034,.832,1.887,false,theta);
   r.shade(x,y,z,width+.086,1.498,.764,.521,theta);
   for(let k=0;k<n;k++)for(let d of [-1,1]){
    const u=.613*(k-(n-1)*.5),[a,b]=point(u,.765*d),[X,Z]=point(u,0);
    let edge=k===0||k===n-1;
    const human=!theta&&d===1&&k===1&&[2,17,34,47,60,73].includes(i);
    const occupied=!theta&&!human&&j!==0&&j!==1&&r.rand()<((i%4===1)?.25:.103);
    const jitter=occupied||human?0:(r.rand()-.5)*.143;
    const color=col[(j*7+Math.floor(r.rand()*7)+k+(d===1?3:1))%col.length];
    put('frSeat',u,0,d*(.761+jitter*.472),1,1,1,color,(d<0?PI:0)+jitter);
    r.seatsFrontier++;
    if(human){
     const name=['Jie','Miles','Jasmine','Alex','Sean','Kay'][[2,17,34,47,60,73].indexOf(i)];
     r.npcAt('frseat'+i,a,y,b,0,i%2?'walker':'hiker',name,'在理学院吃午饭的同学','reading');
     Object.assign(r.npc.at(-1),{seated:true,shadowHeight:.027,desk:'book',deskTop:.802,bookZ:.58});
     DeckKitchen.drink(r,a+.199,y+.782,z-.081,i)
    }else if(occupied){
     const id=(i+k)%4;
     r.crowd.push([a,y,b,d,id]);
     DeckKitchen.meal(r,a,y+.784,z+d*.184,id,d<0?PI:0)
    }else{
     const [p,q]=point(u,.992*d);
     r.action(p,y,q,edge?1.301:1.227,'入座 · The Frontier',()=>DeckKitchen.sit(r,X,y,Z,d,theta),.221,.168)
    }
   }
   if(i%4===2)put('stone',0,.86,0,.157,.163,.132,0x543e32)
  }
  for(let [index,z]of rows.entries()){
   const [a,b]=[[0,14],[0,14],[0,14],[0,14],[4,14],[6,14],[8,13],[10,12]][index];
   for(let j=a;j<b;j++)table(centers[j],z,4)
  }
  // Thirteen smaller tables by the air-conditioned glass wall.
  // Positions are oriented toward the window instead of the main axes.
  for(let x of [-108.178,-105.468,-102.755,-98.525,-95.639,-92.736,-89.742,-86.756,-83.773,-80.771,-72.936,-70.218,-67.493]){
   const [u,v]=local(x,-76.135);table(u,v,2,PI*.25)
  }
 }
 return {build,geometry,rows,centers}
})();
