'use strict';
// Learning Hub South / UOB Innovation Hub. The civic floor, breakout spaces
// and tutorial suite are original constructions from public photographs.
const HiveCourt=(()=>{
 const X=.404,Z=-8.761,floors=[.112,4.95,9.52,14.09,18.66,23.23,27.8,32.37],labels=['B5','B4','B3','B2','B1','L1','L2','L3'];
 const ox=0x634335,bronze=0x533929,limestone=0xdad0c1,metal=0x4c4740,brass=0xc79c59;
 const W=24.18,Dp=19.26;
 function level(s,x,z){
  const u=Math.max(0,Math.abs(x)-13.365)/(W-13.365);
  const v=Math.max(0,Math.abs(z+1)-9.321)/(Dp-10.321);
  const t=clamp(Math.hypot(u,v),0,1);
  const land=height(...s.pt(x,z))-s.base;
  if(Math.abs(x)>W||Math.abs(z)>Dp)return land;
  return Math.max(land+.056,lerp(floors[0],land+.061,t*t*(3-2*t)))
 }
 const sandstone=SurfaceBake.prepare(['ntu'],function(W,Dp){
  // Sandstone strips fan out from the rounded building cores. Form three
  // continuous fields and a small continuous fan in the atrium centre.
  let salt=338331;
  const r=()=>(salt=salt*48271%2147483647)/2147483647;
  const w=1280,h=1024,c=canvas(w,h);
  c.fillStyle='#928a79';c.fillRect(0,0,w,h);
  c.save();c.translate(.5*w,.5*h);c.scale(w/(2*W),h/(2*Dp));
  function fan(x,z,limit){
   c.save();
   if(limit){
    c.beginPath();for(let [a,d] of limit)c.lineTo(a,d);c.closePath();c.clip()
   }
   for(let j=0;j<205;j++){
    let inner=j*.236,outer=inner+.223;
    let theta=r()*.056+(x>20?1.63:x<0?-1.457:-2.849);
    while(theta<(x>20?3.125:x<0?1.561:-.322)){
     const delta=(.59+.733*r())/outer;
     const p=(a,m)=>[x+m*Math.cos(a),z+m*Math.sin(a)];
     let angle=theta+delta;
     c.beginPath();
     for(let [t,y]of [[theta,inner],[angle,inner],[angle,outer],[theta,outer]])c.lineTo(...p(t,y));
     let k=Math.round(r()*58)+152,m=Math.round(r()*9);
     c.fillStyle='rgb('+k+','+(k-8+m)+','+(k-24+m)+')';c.fill();
     c.strokeStyle='#5249388e';c.lineWidth=.012;c.stroke();
     if(j%19===0||j%19===18){
      c.beginPath();c.moveTo(...p(theta,outer));c.lineTo(...p(angle,outer));c.strokeStyle='#736958';c.lineWidth=.023;c.stroke()
     }
     theta=angle
    }
   }
   c.restore()
  }
  fan(29.2,-24.631);
  fan(-26.293,-14.096,[[-30,-24],[2.21,-24],[3.821,-3.51],[-11.07,7.443],[-29,13.9]]);
  fan(2.15,29.623,[[-30,8.774],[-12.78,3.864],[-3.81,.46],[2.65,-1.423],[11.1,2.05],[19.2,3.75],[30,3.62],[31,25],[-31,25]]);
  c.restore();
  // Aggregate and fine scoring follow the grain of the stone.
  const pixels=c.getImageData(0,0,w,h);
  for(let i=0;i<w*h;i++){
   const x=i%w,y=Math.floor(i/w);
   const k=(r()-.521)*56+7*Math.sin(x*.025)*Math.sin(y*.046)+(r()<.024?-41:0);
   for(let j=0;j<3;j++)pixels.data[4*i+j]+=k
  }
  c.putImageData(pixels,0,0);return c
 },W,Dp);
 function paving(s,columns){
  const c=sandstone(),{width:w,height:h}=c.canvas;
  const U=x=>w*(.5+x/(2*W)),V=z=>h*(.5+z/(2*Dp));
  function contact(x,z,v,d,f){
   c.save();c.translate(U(x),V(z));c.scale(v*w/(2*W),d*h/(2*Dp));
   const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(34,29,20,'+f+')');g.addColorStop(1,'rgba(34,27,17,0)');
   c.fillStyle=g;c.fillRect(-1.03,-1.03,2.06,2.06);c.restore()
  }
  for(const [x,z] of columns){contact(x*1.035,z*1.035,1.714,1.717,.687);contact(x,z,3.713,2.812,.258)}
  const tile=new Batch();
  const at=(u,v)=>[lerp(-W,W,u/72),lerp(-Dp,Dp,v/56)];
  const P=([x,z])=>s.v(x,level(s,x,z),z);
  const uv=([x,z])=>[U(x)/w,1-V(z)/h];
  for(let j=0;j<56;j++)for(let i=0;i<72;i++){
   const p=[at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1)];
   for(let ix of [[0,2,1],[0,3,2]])tile.tri(...ix.map(i=>P(p[i])),0xffffff,ix.flatMap(i=>uv(p[i])),s.i)
  }
  const mat=CampusLight.panel(new T.MeshLambertMaterial({map:texture(c),side:T.DoubleSide}));
  const o=tile.build(mat,false,false);o.name='Hive · fan paving';
  addShape(rectangle(0,0,2*W,2*Dp).map(p=>s.pt(...p)),s.base-4,s.base+1.55,(x,z)=>{
   const a=x-s.x,b=z-s.z;
   return s.base+level(s,a*s.c+b*s.s,b*s.c-a*s.s)
  })
 }
 function social(room){
  const y=floors[0];
  const groups=[
   [-11.557,-4.774,[[.58,4],[1.957,-2],[3.428,5],[5.272,-1]]],
   [-7.969,-3.776,[[.06,-1],[1.675,-2],[3.038,6],[4.966,-2]]],
   [6.962,-6.139,[[.441,-2],[2.322,-1],[3.941,-2],[5.027,7]]],
   [10.388,5.277,[[.331,-1],[1.914,-2],[3.366,8],[4.812,-2]]],
   [6.591,4.336,[[.683,-2],[2.198,-1],[4.271,9]]],
   [-10.263,-.744,[[.313,-1],[1.835,-2],[3.711,-2]]]
  ];
  for(let [x,z,angles]of groups)meeting(room,x,z,y,.739,angles)
 }
 function penumbra(r,x,y,z,w,d){
  const s=r.contactShades??=new Batch(),v=(a,b)=>r.v(x+a*w,y+.016,z+b*d).toArray();
  s.quad(v(-1,-1),v(-1,1),v(1,1),v(1,-1),0x241c12)
 }
 function shadows(r){
  const c=canvas(128),g=c.createRadialGradient(64,64,.21,64,64,64);
  g.addColorStop(0,'#fff9');g.addColorStop(.35,'#fff7');g.addColorStop(.67,'#fff3');g.addColorStop(1,'#fff0');
  c.fillStyle=g;c.fillRect(0,0,128,128);
  r.contactShades.build(new T.MeshBasicMaterial({map:texture(c),transparent:true,depthWrite:false,side:T.DoubleSide,vertexColors:true}),false,false);
  delete r.contactShades
 }
 // Two moulded shells share a die. The front rolls away from the edge,
 // and the back has a shallow wrap. Reuse one mesh across both storeys.
 function furnitureShape(name,simple=false){
  if(name==='tablet')return new T.CylinderGeometry(1,1,1,44);
  if(name!=='sling')return;
  const points=[],tri=[],step=simple?10:28;
  const profile=[[.001,-.148],[.82,-.254],[.97,-.16],[1,.022],[.957,.291],[.846,.421],[.546,.463],[.001,.491]];
  if(simple)profile.splice(1,6,profile[1],profile[3],profile[5]);
  for(const [g,h]of profile){
   const offset=points.length/3;
   for(let i=0;i<step;i++){
    const a=i*tau/step,C=Math.cos(a),S=Math.sin(a);
    const x=g*.5*Math.sign(C)*Math.pow(Math.abs(C),.685);
    const y=g*.5*Math.sign(S)*Math.pow(Math.abs(S),.685);
    points.push(x*(1+.115*y),y,h+2.412*x*x-1.383*y*y);
    if(offset>0){
     let j=offset+i,k=offset+(i+1)%step;
     tri.push(j-step,k-step,j,j,k-step,k)
    }
   }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setIndex(tri);
  geo.computeVertexNormals();geo.computeBoundingSphere();return geo
 }
 function chair(r,x,y,z,a,col,student){
  const c=Math.cos(a),s=Math.sin(a),rot=-a-PI*.5;
  const piece=(h,v,w,H,d,tint,ax)=>r.part('sling',x+c*v,y+h,z+s*v,w,H,d,tint,rot,ax);
  piece(.42,-.026,.508,.499,.057,0x343431,-1.568);
  piece(.463,-.026,.503,.493,.083,col,-1.55);
  piece(.777,.261,.499,.404,.091,0x2f302f,-.122);
  piece(.776,.233,.458,.358,.052,student?0x464446:col,-.119);
  const P=(u,h,v)=>[x-s*u+c*v,y+h,z+c*u+s*v];
  // Curved lumbar support and paired arms, with a gap above the cushion.
  for(let i of [-1,1]){
   r.beam(P(.045*i,.412,.141),P(.115*i,.473,.281),.018,0x363535,'round');
   r.beam(P(.115*i,.473,.281),P(.145*i,.709,.284),.018,0x363535,'round');
   if(student){
    r.beam(P(.213*i,.419,.026),P(.247*i,.563,.052),.014,0x3c3a38,'round');
    r.beam(P(.247*i,.563,.052),P(.247*i,.669,.008),.015,0x3c3a38,'round');
    r.part('sling',...P(.247*i,.683,.013),.061,.227,.045,0x3c3a38,rot,-1.57)
   }
  }
 }
 function meeting(r,x,z,y,radius,angles,teacher=false){
  const taupe=0x474944,feet=0x464743,chairCol=teacher?0x383739:0x8d4b37;
  const stone=teacher?0xf7f5f0:0xeadfcf;
  r.part('tablet',x,y+.779,z,radius,.081,radius,feet);
  r.part('tablet',x,y+.819,z,radius-.009,.033,radius-.009,stone);
  r.round(x,y+.828,z,.152,.027,taupe);r.round(x,y+.842,z,.107,.011,0x5d5b54);
  r.round(x,y+.382,z,.089,.747,0x878678);
  r.round(x,y+.052,z,.387,.081,0x88857f);r.round(x,y+.095,z,.256,.038,0x6b6c63);
  penumbra(r,x,y,z,1.164,1.109);
  r.shade(x,y,z,2*radius,2*radius,.344,.692);
  const ring=Array.from({length:12},(_,i)=>r.pt(x+(radius-.053)*Math.cos(i*tau/12),z+(radius-.053)*Math.sin(i*tau/12)));
  addShape(ring,r.site.base+y-.09,r.site.base+y+.841);
  for(let [a,j]of angles){
   // The back and castor assembly face the centre of the round table.
   const C=Math.cos(a),S=Math.sin(a),dist=radius+.315,dir=a-PI*.5;
   const X=x+C*dist,Z=z+S*dist;
   const place=(u,v)=>[X-S*u+C*v,Z+C*u+S*v];
   const box=(u,h,v,w,H,d,col)=>{const [i,k]=place(u,v);r.box(i,y+h,k,w,H,d,col,-a-PI*.5)};
   r.round(X,y+.256,Z,.055,.413,taupe);
   r.round(X,y+.296,Z,.037,.207,0x9a9992);
   chair(r,X,y,Z,a,chairCol,teacher);
   for(let i=0;i<5;i++){
    const t=tau*i/5+a;
    r.box(X+.155*Math.cos(t),y+.091,Z+.155*Math.sin(t),.304,.058,.054,feet,-t);
    r.round(X+.296*Math.cos(t),y+.054,Z+.296*Math.sin(t),.047,.076,0x282825)
   }
   r.hit(X,y-.03,Z,.474,.949,.479,false,dir);
   penumbra(r,X,y,Z,.47,.431);
   r.shade(X,y,Z,.609,.598,.439,.366);
   if(j>=0){
    if(j%3){
     // Open laptop. The keyboard and the notebook sit 14 cm from the
     // visual centre of the prop, matching the wrist contact solver.
     box(0,.848,-.49,.39,.021,.286,0x879294);
     box(0,.861,-.518,.353,.009,.168,0x2b2b2f);
     box(0,.864,-.399,.116,.009,.057,0x616e71);
     for(let i=0;i<6;i++)box(0,.869,-.594+i*.031,.343,.004,.008,0x889195);
     box(0,.969,-.631,.401,.233,.021,0x292f36);
     box(0,.966,-.644,.381,.196,.01,j%3===1?0x64747e:0x862e34);
     box(0,.976,-.617,.369,.196,.011,0xcdcfbf);
     box(0,1.047,-.608,.355,.029,.009,0x31565e);
     for(let i=0;i<4;i++)box(-.069,.919+.028*i,-.608,.172-.02*i,.008,.006,0x53666e);
     box(.141,.982,-.61,.054,.082,.009,0x706b53)
    }else{
     box(0,.844,-.494,.403,.012,.279,0x93683d);
     for(let i of [-1,1]){
      box(i*.098,.852,-.494,.191,.016,.27,0xeae3d1);
      for(let k=0;k<9;k++)box(i*.099,.861,-.588+.021*k,.151-.006*(k%5),.0024,.004,0x888171)
     }
     box(-.22,.852,-.551,.015,.013,.139,0x235d70)
    }
    if(j===0||j===3||j===6){
     const [u,v]=place(.272,-.57);
     r.round(u,y+.906,v,.048,.146,0xae774b);r.round(u,y+.984,v,.052,.023,0xe7e5db)
    }
    r.npcAt('hive'+j,X,y+.011,Z,dir,j%2?'hiker':'walker',['Yuna','Adam','佳慧','Haziq','Elaine','凯文','Mei','Jun','Priya','Aaron'][j],teacher?'课堂小组成员':'中庭自习的同学','reading');
    Object.assign(r.npc.at(-1),{face:['ye','jay','ning','shen','lin','maya','ye','jay','maya','shen'][j],desk:j%3?'laptop':'book',bookZ:.541,deskTop:j%3?.861:.858,seated:true,shadowHeight:.037})
   }else if(j===-1){
    r.action(X,y,Z,1.461,teacher?'入座 · 小组圆桌':'入座 · 蜂巢中庭',()=>Venues.sit(r.v(X,y+1.265,Z),r.site.angle+dir),.328,.236)
   }
  }
 }
 function studioBoards(r,local,a,y){
  // A locally drawn slide. The same feed is mirrored on all three displays.
  const c=canvas(1024,576);
  c.fillStyle='#f4f1e9';c.fillRect(0,0,1024,576);
  const ink='#18343d',ocean='#087a82',orange='#df573a';
  function label(text,x,z,size,col,bold=false){
   c.font=(bold?'bold ':'')+size+'px Arial, sans-serif';c.fillStyle=col;
   c.fillText(text,x,z)
  }
  c.fillStyle=ink;c.fillRect(0,0,1024,66);
  label('B4    /    GROUP STUDIO',44,44,25,'#fff9f1',true);
  label('02   /   08',890,44,23,'#f6c277');
  label('Light and air',42,163,80,ink,true);
  label('in the atrium',42,240,70,ink);
  c.lineCap=c.lineJoin='round';
  for(let i of [-1,1]){
   for(let j=0;j<6;j++){
    const y=477-j*51,x=759+i*(81+4*j);
    c.beginPath();c.moveTo(x,y);c.lineTo(x+113*i,y);c.lineTo(x+122*i,y-45);c.lineTo(x-7*i,y-45);c.closePath();
    c.fillStyle=i>0?'#ddc6ac':'#bad2d0';c.fill();c.strokeStyle=i>0?'#865f49':'#296567';c.lineWidth=3.41;c.stroke();
    c.beginPath();c.moveTo(x+2*i,y);c.lineTo(x-28*i,y);c.stroke()
   }
   c.beginPath();c.moveTo(757+i*206,522);c.bezierCurveTo(759+i*60,525,759+i*30,523,759+i*17,420);
   c.quadraticCurveTo(759+i*8,355,759+i*22,261);c.strokeStyle=ocean;c.lineWidth=9;c.stroke();
   c.beginPath();c.moveTo(736+i*22,287);c.lineTo(759+i*22,256);c.lineTo(782+i*22,287);c.stroke()
  }
  c.fillStyle='#eea33a';c.beginPath();c.arc(878,127,33,0,tau);c.fill();
  for(let j=0;j<3;j++){
   c.beginPath();c.moveTo(823+34*j,108+27*j);c.lineTo(711+34*j,202+24*j);
   c.strokeStyle='#e39736';c.lineWidth=7;c.stroke()
  }
  c.fillStyle='#bcc9bf';c.fillRect(45,285,417,3);
  for(const [i,col,text]of [[0,ocean,'Natural ventilation'],[1,orange,'Sun path'],[2,ink,'Floor section']]){
   c.fillStyle=col;c.fillRect(47,335+i*62,34,14);label(text,105,353+i*62,32,ink)
  }
  const film=new T.MeshBasicMaterial({map:texture(c)});
  for(const [x,h,z,w,b,turn]of [[0,1.732,-4.063,2.217,1.268,0],[-2.452,1.716,-.249,1.623,.913,PI*.5],[2.452,1.716,-.249,1.623,.913,-PI*.5]]){
   const [u,v]=local(x,z),tv=new T.Mesh(new T.PlaneGeometry(w,b),film);
   tv.position.set(u,y+h,v);tv.rotation.y=turn-a;tv.name='Tutorial · live presentation';r.root.add(tv)
  }
 }
 function mechanical(r,local,y){
  const tone=[0x696761,0x823c2d,0x575656,0x3b464c,0x928e81];
  const p=(x,h,z)=>{const [u,v]=local(x,z);return [u,y+h,v]};
  const pipe=(x,h,a,b,t,k)=>r.beam(p(x,h,a),p(x,h,b),t,tone[k%5],'round');
  for(let s of [-1,1]){
   pipe(s*1.861,3.629,-3.086,2.633,.159,4);
   for(let i=0;i<6;i++){
    let z=-2.812+1.029*i;
    pipe(s*1.861,3.629,z,z+.036,.172,0);
    r.beam(p(s*1.856,3.79,z),p(s*1.856,3.847,z),.014,0x444135,'round');
    r.beam(p(s*.493,3.58,z),p(s*1.455,3.58,z),.028,0x6b6a68);
    for(let x of [.493,1.447])r.beam(p(s*x,3.58,z),p(s*x,3.855,z),.011,0x58564c)
   }
   for(let i=0;i<5;i++)pipe(s*(.589+i*.189),3.678+.016*i,-3.568,3.366,.058-(i%3)*.014,i)
  }
  for(let z of [-2.42,-1.928,.846,.991,2.372]){
   r.beam(p(-1.974,3.539,z),p(1.974,3.539,z),.036,0x414240,'round')
  }
 }
 function tutorial(s,r,start,finish,mid,a,y,h){
  const c=Math.cos(a),d=Math.sin(a),local=(x,z)=>[mid[0]+c*x-d*z,mid[1]+c*z+d*x];
  const box=(u,H,v,w,b,r1,col,t=0)=>{const [x,z]=local(u,v);r.box(x,y+H,z,w,b,r1,col,-a-t)};
  const lit=(u,H,v,w,b,r1,col,t=0)=>{const [x,z]=local(u,v);r.part('lamp',x,y+H,z,w,b,r1,col,-a-t)};
  const at=(p,Y)=>s.v(p[0],Y,p[1]);
  let y0=y+.021,yt=h-.693,base=new Batch(),floor=new Batch();
  for(let [i,j,k] of T.ShapeUtils.triangulateShape(start.map(t=>new T.Vector2(...t)),[])){
   const p=[start[i],start[k],start[j]];
   floor.tri(...p.map(t=>at(t,y0)),0xccb98f,p.flatMap(([x,z])=>[x/3,z/3]),s.i);
   base.tri(...p.map(t=>at(t,yt)),0x837e73,p.flatMap(([x,z])=>[x/3,z/3]),s.i)
  }
  addShape(start.map(p=>s.pt(...p)),s.base+y-.24,s.base+y0,()=>s.base+y0);
  addShape(start.map(p=>s.pt(...p)),s.base+yt,s.base+yt+.17);
  const bar=(p,q,H,w,Ht,col,glass=false)=>{
   const dx=q[0]-p[0],dz=q[1]-p[1],angle=Math.atan2(dz,dx);
   const x=(p[0]+q[0])*.5,z=(p[1]+q[1])*.5,length=Math.hypot(dx,dz)+.014;
   r.part(glass?'glass':'stone',x,H,z,length,Ht,w,col,-angle)
  };
  // Fixed glass panes meet two fully-open dark alloy door leaves.
  for(let i=0;i<36;i++){
   const j=(i+1)%36;
   const p=start[i],q=start[j],A=finish[i],B=finish[j],entry=i>=16&&i<20,front=i>=12&&i<24;
   if(!entry)guard(s,p,q,y,4.05);
   if(front){
    if(!entry){
     bar(p,q,y+1.42,.024,2.812,0x92acac,true);
     for(let [u,v]of [[.09,.107],[1.037,.112]])bar(p,q,y+u,.063,v,0x3c3330)
    }
    if(!entry||i===16)r.box(p[0],y+1.481,p[1],.063,2.948,.078,0x312523);
    bar(p,q,y+2.87,.106,.107,0x382825);bar(p,q,y+3.255,.031,.704,0x747e7b,true);
    bar(p,q,y+3.626,.113,.147,0x292220);
    r.box(p[0],y+3.257,p[1],.064,.721,.071,0x3b312a);
    base.quad(at(p,yt),at(q,yt),at(B,yt),at(A,yt),0x8d877e)
   }else{
    let P=p.map((v,k)=>lerp(v,mid[k],.047)),Q=q.map((v,k)=>lerp(v,mid[k],.047));
    bar(P,Q,y+1.883,.105,3.772,0xe5e3da);
    bar(P,Q,y+.099,.132,.147,0x302523);
    bar(P,Q,y+3.035,.175,.134,0x5e5648);
    bar(P,Q,y+3.276,.174,.328,0x413e35);
    base.quad(at(P,yt),at(Q,yt),at(B,yt),at(A,yt),0x8d877e)
   }
  }
  for(let k of [-1,1]){
   // Folded out toward the corridor along the last pane of the curve.
   const p=local(.887*k,4.651),q=local(1.477*k,5.263);
   bar(p,q,y+1.421,.028,2.775,0xacc0c5,true);
   for(let a of [.076,1.085,2.763])bar(p,q,y+a,.062,.114,0x3d312c);
   for(let [x,z] of [p,q])r.box(x,y+1.409,z,.057,2.792,.055,0x463932);
   guard(s,p,q,y,2.8,.081)
  }
  const [sx,sz]=local(0,4.892);
  r.print.sign('TUTORIAL  /  B4',sx,y+3.171,sz,1.639,.326,-a,'#352c24','#ffedc0');
  r.print.sign('EXIT',sx-.041*d,y+2.711,sz+.041*c,.632,.192,PI-a,'#13705b','#fbfff4');
  // Painted acoustic walls, perimeter ventilation slots and screens.
  for(let k of [-1,1]){
   const warm=0xf6f3e9;
   box(k*2.633,1.821,-.251,.144,2.264,2.711,warm);
   box(k*2.552,1.713,-.246,.087,1.063,1.766,0x181c19);
   box(k*2.486,1.716,-.249,.056,.991,1.691,0x283440);
   for(let i=-2;i<=2;i++)box(k*2.573,3.269,-.328,.037,.011,2.683,0x686861);
   box(k*2.591,3.28,-.333,.143,.289,2.742,0x25211e);
   box(k*1.664,3.578,-.778,.278,.253,4.821,0x81878c);
   for(let j=0;j<5;j++)box(k*1.664,3.572,j*1.061-2.957,.304,.277,.037,0x474947);
   for(let j=0;j<3;j++){
    box(k*(.827+.17*j),3.714,.464,.086,.08,6.889,[0x554841,0x974631,0x534d43][j])
   }
  }
  box(0,1.51,-4.216,2.511,2.836,.121,0xf3f4f4);
  box(0,1.732,-4.121,2.317,1.356,.096,0x242525);
  studioBoards(r,local,a,y);
  mechanical(r,local,y);
  box(0,.31,-4.055,2.377,.421,.381,0x765640);
  for(let j=0;j<10;j++){
   const a=j*2.401,t=1.12+.2*(j%4),x=Math.cos(a)*t,z=Math.sin(a)*(t+.96);
   for(let s of [-1,1])box(x+s*.32*Math.cos(a),3.568,z+s*.32*Math.sin(a),.015,.6,.015,0x3a3a38);
   box(x,3.249,z,1.35,.077,.11,0x6f7474,a);
   lit(x,3.204,z,1.321,.026,.091,0xfff8e9,a)
  }
  for(const [x,z,ang]of [[-1.046,1.444,[[-1.82,0],[.046,-1],[1.863,1],[3.257,-2]]],[.994,-.074,[[-.192,-2],[1.232,2],[-1.396,-1]]],[-.708,-2.606,[[.15,3],[-1.632,-2],[2.896,-1]]]]){
   const [u,v]=local(x,z);meeting(r,u,v,y0,.638,ang.map(([t,k])=>[t+a,k]),true)
  }
  // Use textile flecks and a soft, warmer bounce on the exposed concrete.
  const cc=canvas(256);
  cc.fillStyle='#f2ede1';cc.fillRect(0,0,256,256);
  for(let j=0;j<8000;j++){
   cc.fillStyle=j%2?'#4f473c54':'#82746348';cc.fillRect(256*r.rand(),256*r.rand(),.841,1.593)
  }
  floor.build(new T.MeshLambertMaterial({map:texture(cc,true),emissive:0x735732,vertexColors:true,side:T.DoubleSide}),false,false);
  base.build(new T.MeshLambertMaterial({emissive:0x4a4132,side:T.DoubleSide,vertexColors:true}),false,false)
 }
 function guard(s,p,q,y,H=1.142,r=.17){
  let x=q[0]-p[0],z=q[1]-p[1],l=Math.hypot(x,z);
  if(l<.029)return;
  const v=(a,b)=>[p[0]+x*a-z*b/l,p[1]+z*a+x*b/l];
  recordPrism(s,[v(-.104,-r),v(-.104,r),v(1.104,r),v(1.104,-r)],y,y+H)
 }
 function lobby(s){
  const room=Venues.hive=new RoomKit(s,'UOB Innovation Hub · The Hive',105);
  room.print=new E4Letters(room.root);
  room.geometry=furnitureShape;
  room.contains=p=>p.y> -3&&p.y<38&&Math.hypot(p.x/27.1,p.z/22.613)<1;
  room.lift=new HiveJourney(room,X,Z,floors,labels);
  room.beforeRemove=()=>room.lift.stop();
  room.update=()=>{if(room.lift.moving&&(!walking||Journey.driving||tour||travel))room.lift.stop()};
  return room
 }
 function build(s,columns,rim,outer,stacks,fit,room){
  paving(s,columns);
  social(room);shadows(room);
  room.print.finish();room.finish();
  room.root.traverse(o=>{if(o.name==='室内 · sling')CampusSeating.low.set(o,()=>furnitureShape('sling',true))})
 }
 function inDoor([x,z]){
  return Math.hypot(x+10.466,z+16.387)<3.647
 }
 return {level,build,guard,lobby,tutorial,inDoor}
})();
