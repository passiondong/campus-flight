'use strict';
// Local materials for the NTU learning hub. The cast sketches are our own
// small atlas of leaf venation, shell spirals, linkages and study diagrams.
class HiveDetail{
 constructor(site,room){
  this.s=site;this.r=room;
  this.cores=new Batch();this.glass=new Batch();
  this.track=new Batch();this.rim=new Batch();this.screen=new Batch()
 }
 ceramic(){
  let n=55343;const ran=()=>((n=n*48271%2147483647)/2147483647);
  const w=1024,h=512,c=canvas(w,h);
  c.fillStyle='#000';c.fillRect(0,0,w,h);
  function draw(list,r=2.61,k=247){
   c.beginPath();
   for(let [x,y] of list)c.lineTo(x+(ran()-.5)*.537,y+(ran()-.5)*.562);
   c.lineJoin=c.lineCap='round';
   c.strokeStyle='rgb('+k+','+k+','+k+')';c.lineWidth=r;c.stroke()
  }
  const circle=(cx,cy,R,sy=1)=>Array.from({length:33},(_,i)=>[cx+R*Math.cos(PI*i/16),cy+sy*R*Math.sin(PI*i/16)]);
  function botany(){
   const p=(j,s=0)=>[12*Math.sin(j*.084)+s*21*Math.sin(j*.038),j-41];
   for(let s of [-1,1]){
    draw(Array.from({length:27},(_,i)=>p(i*3.18,s)),3.1);
    for(let t=3;t<14;t++)draw([p(t*5),p(t*5+6,s*.64),p(t*5+9,s*.947)],1.78)
   }
   draw(Array.from({length:31},(_,i)=>p(i*3.22)),3.68)
  }
  function shell(){
   let S=t=>[1.72*t*Math.cos(t),1.72*t*Math.sin(t)];
   draw(Array.from({length:218},(_,j)=>S(j*.108)),3.3);
   for(let j=0;j<=22;j++)draw([S(23.1-j*.287),S(23.446-j*.287-tau)],1.88)
  }
  function gear(){
   for(let r of [5,11,27,29])draw(circle(0,0,r),r===29?1.6:2.52);
   for(let i=0;i<17;i++){
    c.rotate(tau/17);
    draw([[-4,29],[-3,36],[3,36],[4,29]],2.62);
    if(i%3===0)draw([[-3,11],[-4,26],[4,26],[3,11]],2)
   }
  }
  function atom(){
   let y=-35;
   for(let i=0;i<5;i++){
    let k=18+9*ran(),x=ran()*39-21;
    if(i>0)draw([[x,y],[0,y-18],[12,y-7],[x,y]],2.65);
    draw(circle(x,y,4.91),2.23);
    y+=k*.731
   }
  }
  function links(){
   for(let i=0;i<3;i++){draw(circle(0,0,38,.366),3.2);c.rotate(PI/3)}
   draw(circle(0,0,4.76),5.22)
  }
  function truss(){
   for(let y=0;y<4;y++){
    let s=1-y*.155;
    draw([[-42*s,31-y*11],[42*s,31-y*11]]);
    for(let j=-2;j<2;j++)draw([[j*21*s,31-y*11],[(j*21+11)*s,20-y*11],[(j+1)*21*s,31-y*11]],1.86)
   }
   draw([[-34,32],[-10,-29],[10,-29],[34,32]],3.08);
   draw([[0,-41],[0,-22],[-17,-14]],2.23)
  }
  for(let j=0;j<6;j++){
   for(let i=0;i<12;i++){
    c.save();c.translate(42+i*85+(ran()-.5)*12,42+j*85+(ran()-.5)*14);
    const sc=.688+ran()*.37;
    c.rotate(ran()*5.88);c.scale(sc,sc);
    [botany,gear,shell,atom,truss,links][Math.floor(6*ran())]();c.restore();
    c.save();c.translate(i*85+80,j*85+77);c.rotate(ran()*6);c.scale(.33,.33);botany();c.restore()
   }
  }
  // Height-to-light bake: a wide penumbra followed by a crisp, narrow lip.
  const d=c.getImageData(0,0,w,h),k=d.data,f=new Float32Array(w*h);
  for(let i=0;i<w*h;i++)f[i]=k[i*4]/255;
  const sample=(i,u,v)=>f[(i+u+v*w+w*h)%(w*h)];
  for(let j=0,i=0;j<h;j++)for(let x=0;x<w;x++,i++){
   const t=(j%125),g=x%256;
   let e=27*(sample(i,-1,-1)-sample(i,1,1))+19*(sample(i,0,-2)-sample(i,1,2));
   e-=7*(sample(i,2,2)+sample(i,-1,0)+sample(i,1,1));
   e+=(ran()-.527)*39+Math.sin(j*.106+x*.217)*1.98+Math.sin(j*.021-x*.048)*3.18-(ran()<.033?51:0);
   e+=g<2?-26:g===2?11:0;e+=t===0?-12:t===1?9:0;
   k[4*i]=179+e;k[4*i+1]=135+e*.852;k[4*i+2]=104+e*.684
  }
  c.putImageData(d,0,0);return texture(c,true)
 }
 wall(ring,y,h,num){
  const s=this.s;
  let u=num*.125;
  const full=ring.reduce((sum,[x,z],i)=>{
   const q=ring[(i+1)%ring.length];return sum+Math.hypot(x-q[0],z-q[1])
  },0);
  for(let i=0;i<ring.length;i++){
   const [x,z]=ring[i],[a,b]=ring[(i+1)%ring.length],v=u+Math.round(full/8.461)*Math.hypot(a-x,b-z)/full;
   const A=s.v(x,y,z),B=s.v(a,y,b),C=s.v(a,h,b),D=s.v(x,h,z),t=(h-y)/4.697;
   const col=[0xf4ede7,0xfffbf1,0xf5eae0,0xfaf3ef][(i+num)%4];
   this.cores.tri(A,B,C,col,[u,0,v,0,v,t],s.i);
   this.cores.tri(A,C,D,col,[u,0,v,t,u,t],s.i);u=v
  }
 }
 // A recess behind each band of glazing allows real perspective changes.
 // A graphic back wall, tabletops and seats share that space at low cost.
 classroom(){
  const w=1024,h=512,c=canvas(w,h);
  const fill=(x,z,w,h,col)=>{c.fillStyle=col;c.fillRect(x,z,w,h)};
  const oval=(x,z,s,t,col)=>{
   c.fillStyle=col;c.beginPath();c.ellipse(x,z,s,t,0,0,tau);c.fill()
  };
  let gr=c.createLinearGradient(0,40,0,512);
  [[0,'#473f3a'],[.158,'#776e61'],[.29,'#b9ae94'],[.506,'#eaddc0'],[.636,'#baac90'],[.776,'#85705a'],[1,'#947b5d']].forEach(([p,col])=>gr.addColorStop(p,col));
  fill(0,0,w,h,gr);
  fill(0,8,w,81,'#40352c');
  for(let i=0;i<6;i++)fill(0,i*8+14,w,i%2?4:2,i%2?'#6c645c':'#9a8775');
  fill(0,76,w,7,'#a19785');fill(0,117,w,21,'#1f1a17');fill(0,141,w,9,'#52483d');
  fill(0,334,w,12,'#554838');
  for(let x=0;x<w;x+=83){
   fill(x,15,8,43,'#655947');fill(x+1,117,4,21,'#675949');
   fill(x+1,156,1,176,'#76675343');
   fill(x+1,113,2,15,'#a69e89')
  }
  for(let i=0;i<5;i++){
   let x=94+206*i;
   const g=c.createRadialGradient(x,83,11,x,83,195);
   g.addColorStop(0,'rgba(255,240,190,.63)');g.addColorStop(1,'rgba(255,248,227,0)');
   fill(x-197,-116,394,394,g);
   fill(x-63,59,128,7,'#babab1');fill(x-63,68,128,11,'#fbf6dc');fill(x-54,69,111,9,'#fffef5');
   if(i%2===1){
    fill(x-75,180,152,91,'#271f17');fill(x-70,185,142,81,'#304146');
    for(let j=0;j<5;j++)fill(x-59,198+j*12,j===0?117:84-j*8,j===0?7:4,j===0?'#f7f4e6':'#bed2c4');
    for(let j=0;j<5;j++)fill(x+19+8*j,249-j*6,5,j*6+6,'#d8ac6e')
   }
  }
  function seat(x,y,k){
   oval(x,y+73*k,36*k,5*k,'#44382d83');fill(x-4*k,y,8*k,68*k,'#322d26');
   for(let j of [-1,1]){
    fill(x-(j===1?0:30)*k,y+62*k,30*k,6*k,'#2b251f');
    oval(x+26*k*j,y+69*k,5*k,5*k,'#221e17');
    fill(x-3*k+j*26*k,y+6*k,5*k,31*k,'#342d25')
   }
   oval(x,y+29*k,34*k,7*k,'#292620');
   c.fillStyle='#312d29';c.beginPath();c.roundRect(x-28*k,y-28*k,56*k,44*k,15*k);c.fill();
   c.fillStyle='#514c46';c.beginPath();c.roundRect(x-22*k,y-23*k,44*k,34*k,11*k);c.fill()
  }
  for(let [i,x]of [80,331,560,803,964].entries()){
   let k=i%2?.847:1,y=i%2?317:339;
   seat(x-49*k,y-11*k,k*.74);seat(x+41*k,y-11*k,k*.77);
   oval(x,y+66*k,111*k,11*k,'#5a4c378e');oval(x,y+63*k,43*k,7*k,'#44423d');
   fill(x-6*k,y,12*k,61*k,'#56554a');
   oval(x,y+6*k,92*k,14*k,'#332e29');oval(x,y,92*k,14*k,'#fff5e3');
   oval(x,y,14*k,3*k,'#655b4c');
   if(i%3===1)fill(x-37,y-24,32,23,'#47525a');
   seat(x-24*k,y+32*k,k);seat(x+82*k,y+9*k,k*.91)
  }
  fill(0,0,1024,512,'#28323543');
  return texture(c,true)
 }
 studio(lo,hi,start,n,y,h,key){
  const r=this.r,s=this.s;
  const length=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]),l=lo.length;
  const bars=(p,q,H,w,b,col)=>s.f.bar(s.pt(...p),s.pt(...q),s.base+H,w,b,col);
  const tint=[0x737b78,0xe2cfb5,0x939da2,0x9d9393,0xb8c1c1,0xd0bca2][key%6],floor=y+.139,top=h-.574;
  const mid=lo.reduce((m,p)=>[m[0]+p[0]/l,m[1]+p[1]/l],[0,0]);
  const v=(P,H,k)=>s.v(lerp(P[0],mid[0],k),H,lerp(P[1],mid[1],k));
  let u=(key%4)*.25;
  const delta=n===12?1/n:1/11;
  for(let j=0;j<n;j++){
   let i=(start+j)%l,b=(i+1)%l,p=lo[i],q=lo[b],a=hi[i],d=hi[b];
   let A=v(p,floor,.259),B=v(q,floor,.259),C=v(d,top,.259),D=v(a,top,.259);
   this.glass.tri(A,B,C,tint,[u,0,u+delta,0,u+delta,1],s.i);
   this.glass.tri(A,C,D,tint,[u,0,u+delta,1,u,1],s.i);
   u+=delta;
   const E=v(p,floor,0),F=v(q,floor,0),G=v(d,top,0),H=v(a,top,0);
   s.tops.quad(A,B,F,E,0x968268,1,1,s.i);
   s.tops.quad(D,C,G,H,0x675c4c,1,1,s.i);
   if(j===0)s.tops.quad(A,D,H,E,0x644a34,1,1,s.i);
   if(j===n-1)s.tops.quad(B,C,G,F,0x765942,1,1,s.i);
   this.track.quad(E,F,G,H,0x947c56,1,1,s.i);
   if(j===0||j%2===0||j===5||j===7||n>12)brace(s,[p[0],floor,p[1]],[a[0],top,a[1]],.044,0x473327,5);
   if(j===n-1)brace(s,[q[0],floor,q[1]],[d[0],top,d[1]],.044,0x473327,5);
   if(y<9.5)bars(p,q,floor+.021,.114,.135,0x30221e);
   const T=(p,q,t)=>p.map((k,i)=>lerp(k,q[i],t));
   let left=T(p,a,.321),right=T(q,d,.321);
   bars(left,right,lerp(floor,top,.321),.079,.164,0x442f24);
   bars(T(p,a,.793),T(q,d,.793),lerp(floor,top,.793),.092,.096,0x36261e);
   if((j===5||j===6)&&n===12){
    const point=T(left,right,j===5?.774:.226);
    r.round(point[0],lerp(floor,top,.331),point[1],.048,.384,0xbeb295)
   }
  }
 }
 band(ring,y,h,num,core=false){
  const s=this.s,batch=core?this.screen:this.rim;
  const total=ring.reduce((t,[x,z],j)=>{let q=ring[(j+1)%ring.length];return t+Math.hypot(x-q[0],z-q[1])},0);
  let u=(num%4)*.25;
  const repeat=Math.round(total/(core?5.23:6.03));
  const tint=[0xe5e7e6,0x8e9296,0xfefbf2,0xebf3f8,0xf3f1eb,0xfffae8,0xfbf1dc,0x656d71][num%8];
  for(let i=0;i<ring.length;i++){
   const [x,z]=ring[i],[a,b]=ring[(i+1)%ring.length],v=u+repeat*Math.hypot(x-a,z-b)/total;
   const A=s.v(x,y,z),B=s.v(a,y,b),C=s.v(a,h,b),D=s.v(x,h,z);
   batch.tri(A,B,C,tint,[u,0,v,0,v,1],s.i);
   batch.tri(A,C,D,tint,[u,0,v,1,u,1],s.i);
   u=v
  }
 }
 nightBand(core=false){
  const c=canvas(512,core?384:96),W=c.canvas.width,H=c.canvas.height;
  const G=c.createLinearGradient(0,0,0,H);
  let colors=core?['#312c28','#71665c','#9c8160','#b69a6f','#675c48','#2b2721']:['#514836','#ddd5c2','#fff4d0','#e3d4b1','#bbaa8e','#26201e'];
  colors.forEach((col,i)=>G.addColorStop([0,.21,.49,.69,.84,1][i],col));
  c.fillStyle=G;c.fillRect(0,0,W,H);
  for(let j=0;j<4;j++){
   if(!core){
    c.fillStyle=j===2?'#efdaa284':'#fff5c036';c.fillRect(128*j+4,H*.28,120,.611*H);
    c.beginPath();c.moveTo(128*j,21);c.lineTo(128*j+61,7);c.lineTo(128*j+128,19);
    c.lineWidth=7;c.strokeStyle='#1f1916';c.stroke();
    c.fillStyle='#fff6d5b6';c.fillRect(128*j+21,H*.72,87,5)
   }else{
    c.fillStyle='#392f28';c.fillRect(j*128,312,128,41);
    for(let k=0;k<8;k++){
     c.fillStyle=k%2?'#1615159a':'#1d1918d0';c.fillRect(j*128+16*k,0,6,H);
     c.fillStyle='#c49e732d';c.fillRect(j*128+16*k+6,0,2,H)
    }
    c.fillStyle='#fee7aaa8';c.fillRect(j*128+22,36,73,9)
   }
   c.fillStyle=core?'#342d2a':'#1a1b1d';c.fillRect(j*128,0,core?6:9,H)
  }
  c.fillStyle='#2a241e';c.fillRect(0,0,512,4);c.fillRect(0,H-5,512,5);
  const mat=new T.MeshBasicMaterial({map:texture(c,true),side:T.DoubleSide,vertexColors:true});
  mat.customProgramCacheKey=()=> 'ntu_clerestory_'+core;
  mat.onBeforeCompile=q=>{
   q.uniforms.evening=Venues.night;q.uniforms.gold=Venues.gold;
   q.fragmentShader='uniform float evening,gold;\n'+q.fragmentShader.replace('#include <opaque_fragment>',
    'float t=max(evening,.68*gold);outgoingLight=mix('+
    (core?'outgoingLight*.387+vec3(.034,.024,.017),outgoingLight*vec3(1.29,1.027,.677)+vec3(.018,.009,.004)':
    'outgoingLight*.138+vec3(.017,.018,.019),outgoingLight*vec3(1.83,1.28,.556)+vec3(.024,.017,.006)')+
    ',t);\n#include <opaque_fragment>')
  };
  mat.name=core?'Hive · stair screen':'Hive · clerestory';
  return mat
 }
 // Folded, fine bronze cages around the projecting stair ends. The facing
 // screens return into the rounded relief walls, toward the atrium.
 stair(ring,mid,y0,y1,idx,stage){
  const s=this.s;
  let base=ring.map(([x,z],i)=>{
   const d=Math.hypot(x-mid[0],z-mid[1]),f=stage===0&&idx===7?.138:.079;
   let g=f+(i%2===0?.122:0);
   return [x+g*(x-mid[0])/d,z+g*(z-mid[1])/d]
  });
  let half=idx===7?7:6;
  let skin=base.slice(-half).concat(base.slice(0,half+1));
  let around=ring.slice(-half).concat(ring.slice(0,half+1));
  for(let j=0;j<skin.length;j++){
   const p=skin[j];
   s.post(p[0],(y0+y1)*.5,p[1],.042,y1-y0,stage===0?0x70503a:0xa88660);
   if(j===0)continue;
   let q=skin[j-1],p1=around[j],q1=around[j-1];
   s.f.bar(s.pt(...q),s.pt(...p),s.base+y1-.12,.103,.187,0x392b24);
   s.f.bar(s.pt(...q),s.pt(...p),s.base+y0+.036,.091,.092,0x8a694b);
   s.tops.quad(s.v(p1[0],y0,p1[1]),s.v(p[0],y0,p[1]),s.v(q[0],y0,q[1]),s.v(q1[0],y0,q1[1]),0x312a23,1,1,s.i);
   let A=s.v(q[0],y0,q[1]),B=s.v(p[0],y0,p[1]),C=s.v(p[0],y1,p[1]),D=s.v(q[0],y1,q[1]);
   this.screen.quad(A,B,C,D,(j+stage*2)%13===1?0xc3c2c1:0xf8f6eb,.25,1,s.i)
  }
 }
 services(loop,heights){
  const s=this.s,r=this.r;
  function ring(k){return loop.map(([x,z])=>{let v=k/Math.hypot(x,z);return [x+x*v,z+z*v]})}
  const gutter=ring(.33),main=ring(1.018),aux=ring(1.382),fire=ring(1.531),light=ring(1.067);
  const A=(p,h)=>[p[0],h,p[1]];
  for(let j=1;j<heights.length;j++){
   let y=j===heights.length-1?36.33:heights[j]-.416,show=j<=3||j>6;
   for(let i=0;i<loop.length;i++){
    const n=(i+1)%loop.length;
    if(j===1||j===2||j===3||j===8){
     const conduit=(p,Y,t,c)=>r.beam(A(p[i],y-Y),A(p[n],y-Y),t,c);
     conduit(main,.221,.167,0x817970);conduit(aux,.194,.106,0x534e48);conduit(fire,.146,.065,0x864536);
     if(i%2===0){
      r.beam(A(gutter[i],y-.29),A(fire[i],y-.29),.041,0x4d4942);
      r.beam(A(fire[i],y-.29),A(fire[i],y),.026,0x36332d)
     }
    }
    if(i%3===0){
     const [x,z]=light[i];
     r.box(x,y-.224,z,.025,.453,.026,0x4d463e);
     r.round(x,y-.449,z,.17,.153,0x4e4438);r.lamp(x,y-.53,z,.206,.036,.204,0xffdea0)
    }
   }
   s.belt(loop,gutter,y-.063,y-.126,0x9c9487);
   s.belt(gutter,gutter,y-.127,y,0x665b53)
  }
 }
 finish(){
  this.rim.build(this.nightBand(false),true,false);
  this.screen.build(this.nightBand(true),true,false);
  const glaze=new T.MeshStandardMaterial({color:0x7a7562,transparent:true,opacity:.25,side:T.DoubleSide,metalness:.45,roughness:.221,depthWrite:false,envMapIntensity:.962});
  glaze.name='Hive · dark glazed doors';
  const glass=this.track.build(glaze,false,false);
  if(glass){glass.name='Hive · bronze reflections';glass.renderOrder=3}
  const sculpt=CampusLight.panel(new T.MeshLambertMaterial({map:this.ceramic(),vertexColors:true,side:T.DoubleSide}));
  sculpt.name='Hive · clay reliefs';
  this.cores.build(sculpt,true,false);
  let tex=this.classroom();
  const interior=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,vertexColors:true});
  interior.name='Hive · lecture suites';this.glass.build(interior,true,false)
 }
}
