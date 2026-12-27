'use strict';
// Makers@SoC. Equipment and work benches modelled after the public
// panorama. The tiny light-well print is a fictional souvenir activity.
const SeaMakers=(()=>{
 const F=8.63,X=-8.441,Z=-31.826;
 const black=0x252a2b,blue=0x26344c,grey=0x73777a,steel=0xb9b8ad,
  white=0xeae8e1,oat=0xe4caab,oak=0xb27642,amber=0xf2ae33,rust=0xb65522;
 function printer(r,x,z,live=false,c=0x41b38d){
  const y=F+.949;
  r.box(x,y+.074,z,.758,.148,.647,black);
  r.box(x,y+.153,z,.599,.014,.555,grey);
  r.box(x,y+.167,z,.547,.027,.525,0x313b45);
  r.box(x,y+.085,z+.325,.257,.066,.011,0x2b3842);
  r.lamp(x,y+.086,z+.331,.21,.046,.011,live?0x88efff:0x7882a6);
  for(let i of [-1,1]){
   r.box(x+i*.328,y+.471,z-.229,.054,.66,.047,black);
   r.box(x+i*.35,y+.469,z+.209,.029,.667,.031,black);
   r.box(x+i*.316,y+.472,z+.156,.013,.651,.009,steel);
   r.box(x+i*.334,y+.774,z,.067,.072,.552,black)
  }
  r.box(x,y+.778,z-.221,.679,.098,.067,black);
  r.box(x,y+.786,z+.223,.707,.049,.053,black);
  r.lamp(x,y+.751,z-.194,.654,.023,.036,0xf1faff);
  for(let k of [-1,1])r.part('stool',x+.118*k,y+.791,z-.173,.127,.021,.127,black,0,0,PI/2);
  r.part('stool',x,y+.791,z-.173,.112,.227,.112,c,0,0,PI/2);
  if(live)return;
  r.box(x,y+.606,z,.641,.047,.071,grey);
  r.box(x-.089,y+.57,z,.122,.129,.154,c);
  r.round(x-.092,y+.498,z,.021,.035,0x58472e);
  r.round(x,y+.236,z,.128,.112,c);
  r.part('dish',x,y+.35,z,.184,.142,.178,c)
 }
 function printDemo(r){
  const y=F+1.138,n=32;
  // Two small instanced draws for the moving head and the horizontal
  // layers. The entire scene below the workbench uses the room batches.
  const material=new T.MeshStandardMaterial({roughness:.53,metalness:.17,emissive:0x191513});
  const shells=new T.InstancedMesh(new T.CylinderGeometry(1,1.013,1,28),material,n);
  const head=new T.InstancedMesh(new T.BoxGeometry(),material,7);
  for(const mesh of [shells,head]){
   mesh.name='COM3 · print demo';
   mesh.position.set(X,y,Z);
   mesh.frustumCulled=false;mesh.visible=false;r.root.add(mesh)
  }
  const mat=new T.Matrix4(),col=new T.Color();
  function radius(j){
   if(j<4)return .247-j%2*.005;
   if(j<10)return .212;
   if(j<12)return .24;
   return .223*Math.sqrt(1-Math.pow((j-11.6)/(n-11),2))
  }
  const unit=.0107;
  for(let i=0;i<n;i++){
   let d=radius(i);
   shells.setMatrixAt(i,mat.makeScale(d,unit,d).setPosition(0,unit*i,0));
   shells.setColorAt(i,col.set(i===3||i===11?0xffbb42:i<12?0xf9eac4:i%5?0x369a9c:0xa6cfbb))
  }
  let t=0,used=false;
  function move(frame){
   let j=clamp(frame,0,n),d=radius(Math.floor(Math.min(j,n-1))),v=j*unit+.013;
   const h=j<n?0:clamp((frame-n)*.465,0,1);
   let x=lerp(d*Math.sin(tau*frame),.234,h),z=lerp(d*Math.cos(tau*frame),-.215,h);
   shells.count=Math.floor(j);
   const data=[[0,v+.095,z,.662,.035,.038,steel],[x,v+.115,z,.076,.069,.081,black],
    [x,v+.06,z,.087,.052,.093,amber],[x,v+.018,z,.016,.047,.015,black],
    [-.316,v+.098,0,.024,.066,.492,grey],[.317,v+.098,0,.023,.067,.492,grey],
    [x,v+.068,z+.047,.04,.025,.007,0x5b7983]];
   for(let [i,[a,b,c,w,m,d,k]]of data.entries()){
    head.setMatrixAt(i,mat.makeScale(w,m,d).setPosition(a,b,c));
    head.setColorAt(i,col.set(k))
   }
   head.instanceMatrix.needsUpdate=true
  }
  move(n+3);
  r.action(X,F,Z+.643,1.878,'打印天窗模型',()=>{
   if(t>0){notice('打印中　·　'+Math.floor(100*Math.min(1,t/8))+'%');return}
   t=.001;used=true;move(0);
   notice('Makers@SoC　·　低头看看，圆顶将逐层成形')
  },.054,.372);
  r.framePrinter=(dt,p)=>{
   const near=Math.abs(p.y-F-1.61)<2.597&&Math.hypot(p.x-X,p.z-Z)<24.8;
   shells.visible=head.visible=near;
   if(!used||!t)return;
   t+=dt;
   if(near)move(t*4);
   if(t>=8.616){
    t=0;move(n+3);
    if(near&&Math.hypot(p.x-X,p.z-Z)<4.42)notice('打印完成　·　COM3 采光圆顶')
   }
  }
 }
 function cabinet(r){
  const y=F+.953;
  r.wall(-7.957,-31.793,24.317,1.138,F,.917,oak,'wood');
  r.wood(-7.957,y-.041,-31.796,24.43,.084,1.151,0xb47f48);
  for(let j=0;j<24;j++){
   let x=-19.538+j*1.006;
   for(let i=0;i<2;i++){
    r.wood(x,F+.255+i*.422,-31.213,.994,.411,.052,j%3?oak:0xc28c58);
    r.box(x,F+.383+i*.427,-31.167,.186,.028,.049,black)
   }
  }
  for(let j=0;j<8;j++)printer(r,X+1.451*(j-4),Z,j===4,[0x7157a4,0xebe4c8,0xcd7556,0x2f8997,0x5cad98][j%5]);
  for(let j=0;j<6;j++){
   let x=j<3?-19+j*1.203:-3.31+j*1.259;
   r.box(x,y+.359,Z,.982,.728,.729,grey);
   r.box(x,y+.357,Z+.312,.857,.598,.161,black);
   for(let k=0;k<4;k++)r.box(x,y+.117+.162*k,Z+.424,.816,.071,.093,steel)
  }
  r.box(-7.936,F+2.797,-32.274,24.675,.711,.168,black);
  r.part('glass',-7.928,F+2.807,-32.155,24.576,.637,.119,0xb3cbcb);
  for(let i=0;i<15;i++)r.box(-19.876+i*1.74,F+2.789,-32.113,.067,.728,.123,0x303c42);
  r.print.sign('PRINT   /   04',X,F+.763,-31.178,1.212,.218,0,'#203149','#ffffff');
 }
 function furniture(r){
  const y=F+.79;
  function bench(x,z,lead,n=4){
   const w=n*1.17;
   r.desk(x,z,w,1.246,.787,oak);
   r.hit(x,F,z,w,.794,1.246);
   for(let j=0;j<n;j++){
    let u=x+1.108*(j-(n-1)*.5);
    for(let k of [-1,1]){
     let a=k===1?0:PI,v=z+.844*k;
     r.chair(u,v,a,rust);
     r.box(u,F+.721,v+.219*k,.441,.209,.035,rust);
     r.hit(u,F,v,.459,.911,.533);
     if(lead&&k===1&&j===0){
      r.npcAt('seamaker',u,F,v,a,'walker','Jin','在做小组项目的同学','reading');
      Object.assign(r.npc.at(-1),{seated:true,desk:'laptop',deskTop:.792,bookZ:.519,shadowHeight:.016})
     }else r.action(u,F,v,1.36,'坐到工作台前',()=>Venues.sit(r.v(u,F+1.255,v),r.site.angle+a),.124,.113)
    }
    if(j%3===0)EducationCentre.laptop(r,u,y+.009,z+.281);
    let v=z+(j%2?.186:-.048);
    r.box(u+.242,y+.094,v-.301,.198,.178,.241,j%2?0x3753a3:0x36404e);
    r.box(u+.242,y+.104,v-.178,.11,.089,.017,black);
    for(let i=0;i<3;i++)r.round(u+.171+i*.071,y+.201,v-.278,.026,.028,i%2?amber:grey);
    r.box(u-.104,y+.024,v-.217,.333,.046,.175,j%3?0x426a51:blue);
    for(let j=0;j<2;j++)r.box(u-.16+j*.122,y+.056,v-.221,.076,.018,.119,black);
    for(let n=0;n<5;n++){
     let q=k=>[u-.106+k*.079,y+.047+.121*Math.sin(PI*k/5),v-.143+.114*Math.cos(PI*k/5)];
     r.beam(q(n),q(n+1),.009,j%2?rust:0xe6d8b7)
    }
    r.box(u+.334,y+.017,z+.301,.256,.028,.156,j%2?white:blue)
   }
  }
  for(let [x,z]of [[-15.347,-27.431],[-15.315,-23.584],[-2.963,-27.424],[-2.976,-23.639]])bench(x,z,x< -5&&z< -25);
  bench(-10.814,-27.483,false,2);
  bench(-10.746,-23.609,false,2);
  bench(2.193,-27.445,false,2);
  r.print.sign('Makers@SoC',-8.461,F+3.074,-20.405,2.587,.543,PI,'#26344c','#fff9df');
  for(let j=0;j<4;j++){
   let z=-22.984-j*2.293;
   for(let i of [-1,1]){
    if(i===1)r.hit(-19.976,F,z,.761,2.446,1.982);
    r.box(-19.982,F+1.187,z+.947*i,.697,2.357,.073,0x394445);
    for(let h=0;h<5;h++){
     if(i!==1)continue;
     r.box(-19.97,F+.404+.461*h,z,.716,.062,1.931,0xe4b237);
     for(let k of [-1,1]){
      let u=z+.422*k;
      r.box(-19.939,F+.624+h*.461,u,.494,.328,.679,h%3?0x37527a:0x9b8259);
      r.box(-19.681,F+.637+h*.461,u,.035,.093,.341,white)
     }
    }
   }
  }
  // Grey and black acoustic panels, with the two whiteboard bays.
  for(let i=0;i<10;i++)for(let j=0;j<3;j++){
   const tone=j===1&&i>1&&i<7?0xf9f9f5:[0x353944,0x7e8187,0x4e525a,0xa0a099][(i+2*j+Math.floor(i/2))%4];
   r.box(4.441,F+.573+j*1.113,-31.618+1.154*i,.114,1.102,1.143,tone)
  }
  for(let i of [-26.699,-24.177])r.box(4.328,F+1.208,i,.16,.054,2.268,steel);
  for(let i=0;i<4;i++)r.round(4.313,F+1.294,-25.771+.223*i,.016,.13,[blue,black,rust,grey][i])
 }
 function build(s,r){
  const {panel,glass,top}=SeaCommons;
  r.deck=F;
  panel(r,-20.434,-32.588,4.635,-32.588,F,4.107,white);
  panel(r,-20.403,-20.231,-20.403,-32.598,F,4.073,white);
  panel(r,4.634,-32.574,4.634,-20.237,F,4.281,white);
  glass(r,-20.402,-20.286,-9.739,-20.286,F,3.619,true);
  glass(r,-7.153,-20.286,-1.122,-20.286,F,3.619,true);
  r.slider(-8.446,-20.285,2.57,2.682);
  r.box(-8.459,F+3.28,-20.289,2.651,1.121,.184,blue);
  r.print.sign('Makers@SoC',-8.461,F+3.074,-20.174,2.587,.543,0,'#26344c','#fff9df');
  top(r,-20.36,-32.35,4.668,-20.201,F,0xbdbdae);
  ComputingFoyer.ceiling(r,-20.391,4.65,-32.493,-20.338,F,3.135,2.523);
  for(let x of [-11.699,.871]){
   r.round(x,F+1.74,-21.065,.316,3.529,white);
   r.hit(x,F,-21.062,.585,3.51,.588)
  }
  cabinet(r);furniture(r);printDemo(r)
 }
 return {build}
})();
