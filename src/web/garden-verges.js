'use strict';
// Ground-level details along the 1955 arch / pavilion / monument axis.
const GardenVerges=(()=>{
 function leaves(s,lab='Yunnan Garden'){
  const b=new Batch(),c=canvas(512,512);
  let seed=3403;const r=()=>(seed=seed*16807%2147483647)/2147483647;
  // The left panel shows a paddle leaf with vein relief, a few small
  // tears and a translucent margin. Right panel holds a full fern frond.
  const gradient=c.createLinearGradient(0,0,255,0);
  for(let [u,v] of [[0,'#e9dd9c'],[.044,'#d6d198'],[.31,'#eeeab1'],[.486,'#cabc83'],[.499,'#fff9b7'],[.518,'#ddd59c'],[.83,'#c1b980'],[1,'#fffabe']])gradient.addColorStop(u,v);
  c.fillStyle=gradient;c.fillRect(0,0,255,512);
  for(let i=0;i<209;i++){
   let y=r()*551;
   for(let a of [-1,1]){
    c.beginPath();c.moveTo(128,y);c.quadraticCurveTo(128+a*95,y-26,128+a*128,y-71);
    c.strokeStyle=r()>.49?'#ffffed49':'#2f2e0527';c.lineWidth=r()*1.972+.415;c.stroke()
   }
  }
  c.fillStyle='#ffffbb';c.fillRect(126,0,4,512);
  c.globalCompositeOperation='destination-out';
  for(let j=0;j<13;j++){
   const y=r()*456,i=j%2?1:-1;
   c.beginPath();c.moveTo(128+i*128,y);c.lineTo(128+i*(.41+.59*r())*128,y+47);
   c.lineTo(128+i*128,y+2+r()*5);c.closePath();c.fill()
  }
  c.globalCompositeOperation='source-over';c.lineCap='round';
  c.beginPath();c.moveTo(385,1);c.lineTo(385,511);c.strokeStyle='#ede491';c.lineWidth=3.6;c.stroke();
  for(let k=0;k<44;k++)for(let f of [-1,1]){
   let y=k*11.032+19+r()*3.147,t=k/46,w=(.088+.902*Math.sin(2.79*t)**.661)*(.872+r()*.168);
   c.save();c.translate(385,y);c.scale(f,1);
   let g=c.createLinearGradient(0,0,90*w,-41);
   g.addColorStop(0,'#9b9659');g.addColorStop(.42,r()>.5?'#ede8b4':'#c7be81');g.addColorStop(1,'#fcf4b4');
   c.fillStyle=g;c.beginPath();c.moveTo(0,2);
   c.quadraticCurveTo(41*w,-17,108*w,-62*w);c.quadraticCurveTo(63*w,-49*w,3,-14*w);c.lineTo(0,-6);
   c.fill();c.beginPath();c.moveTo(2,0);c.quadraticCurveTo(69*w,-34*w,101*w,-59*w);
   c.strokeStyle='#e4dfa5';c.lineWidth=.965;c.stroke();
   c.restore()
  }
  const sheet=(a,d,e,f,u,v,w,h,col)=>{
   b.tri(a,d,e,col,[u,v,w,v,w,h]);b.tri(a,e,f,col,[u,v,w,h,u,h])
  };
  function bird(x,z,k,n=10){
   let y=height(...s.pt(x,z))-s.base+.07;
   for(let i=0;i<n;i++){
    const angle=i*2.401+vHash(x,z)+r()*.388,sin=Math.sin(angle),cos=Math.cos(angle);
    const h=k*(1.26+r()*.84+1.26*i/n),side=(1.19-i/n*.7)*k,rw=(.182+r()*.153)*k;
    const back=.7+r()*.682,fall=r()*.741+.35;
    const root=[x+cos*.134*k,y-.105,z+sin*.134*k];
    const top=[x+side*cos,y+h*.629,z+side*sin];
    brace(s,root,top,.023*k,0x617641,5);
    const place=(t,u)=>{
     let width=rw*(.023+Math.sin(t**.752*PI)**.573),d=t*side*back-.176*t*t;
     let v=u*width+.097*t*t;
     return s.v(top[0]+cos*d-sin*v,top[1]+(.792*t-.463*fall*t*t)*h-.387*Math.abs(u)*width+.044*t*Math.sin(10*t+i),top[2]+sin*d+cos*v)
    };
    const color=[0x7a9d42,0x8db84b,0xb4c559,0xbfcc5a,0x92b246,0x9dbb41][Math.floor(r()*6)];
    for(let j=0;j<8;j++)for(let f=0;f<2;f++){
     let t=j/8,u=t+.125;
     sheet(place(t,f-1),place(t,f),place(u,f),place(u,f-1),.003+f*.245,t,.003+(f+1)*.245,u,color)
    }
   }
  }
  function vHash(x,z){return Math.sin(x*43.19+z)*5.481}
  function fern(x,z,k,n=8){
   let y=height(...s.pt(x,z))-s.base+.226;
   for(let i=0;i<n;i++){
    const a=i*2.399+vHash(z,x)+r()*.321,c=Math.cos(a),d=Math.sin(a);
    const w=k*(.137+r()*.156),h=k*(.572+.577*r()),l=k*(.341+.791*r());
    const p=(t,j)=>s.v(x+c*t*l-d*w*j,y+h*(1.42*t-.764*t*t)-.048*Math.abs(j),z+d*t*l+c*w*j);
    const color=[0xd0dd6c,0xbfd655,0x87b64f,0x9fc757,0xc5d557][Math.floor(r()*5)];
    for(let j=0;j<4;j++){
     let t=j*.25,a=t+.25;
     sheet(p(t,-1),p(t,1),p(a,1),p(a,-1),.503,t,.996,a,color)
    }
   }
  }
  function finish(){
   const m=new T.MeshLambertMaterial({vertexColors:true,map:texture(c),emissive:0x141e04,side:T.DoubleSide,alphaTest:.47,alphaToCoverage:true});
   const obj=b.build(m,false,false);
   if(obj)obj.name=lab+' · ferns and broad leaves';
   treeParts.push({material:m})
  }
  return {bird,fern,finish}
 }
 // Fissured pieces of pale granite in the arch approach, and scholar's
 // rocks at the intersection of the two memorial paths.
 function stone(s,x,y,z,w,h,d,col,q=0){
  const b=s.tops,off=x+z*.71;
  let n=9,layers=6;
  const pt=(i,j)=>{
   let a=i*tau/n+.447*Math.sin(off+j*.893);
   let t=j/layers,r=Math.sin(t*PI)**.649*(.854+.155*Math.cos(3*a+j+off)+.135*Math.sin(7*a-j+off));
   let u=w*r*Math.cos(a),v=d*r*Math.sin(a);
   return s.v(x+u*Math.cos(q)-v*Math.sin(q),y+h*(t-.119+r*.093*Math.sin(a*4+j*3.533)),z+u*Math.sin(q)+v*Math.cos(q))
  };
  for(let i=0;i<n;i++)for(let j=0;j<layers;j++){
   let a=pt(i,j),b1=pt(i+1,j),e=pt(i+1,j+1),f=pt(i,j+1);
   let tint=new T.Color(col).multiplyScalar(.786+.355*j/layers+.113*Math.sin(17*i+j));
   if(j>0)b.tri(a,b1,e,tint);
   if(j<layers-1)b.tri(a,e,f,tint)
  }
 }
 function paving(s,x,z,w,d,y,h,c,walk=true){
  const p=rectangle(x,z,w,d).map(v=>s.pt(...v));
  s.box(x,y-h*.5,z,w,h,d,c);
  if(walk)addShape(p,y+s.base-h,y+s.base,()=>y+s.base)
 }
 function walk(s){
  const plant=leaves(s),beds=[],c=canvas(512,512),rock=0xb4afa3;
  let n=1432;const r=()=>(n=n*48271%2147483647)/2147483647;
  const delta=(x,z)=>height(...s.pt(x,z))-s.base;
  const b=Nantah.facade(s);
  const hedge=(x,z,w,h,d,t,y=delta(x,z)+.21)=>{
   beds.push([...s.v(x,y,z),w,h,d,t,r()*tau])
  };
  // Two low grass terraces bounded by a stone sill. They sit over the
  // wetland below the arch without filling in the adjoining free water.
  const blades=new Batch(),plate=new Batch();
  c.fillStyle='#bad066';c.fillRect(0,0,512,512);
  for(let i=0;i<23416;i++){
   const x=r()*512,y=r()*512;
   c.fillStyle=['#34612776','#87923486','#aeae3182','#e2d46b93','#779f4c91'][i%5];
   c.save();c.translate(x,y);c.rotate(r()*PI);
   c.fillRect(-.431,-.72,1.121+r()*.818,2+r()*8);c.restore()
  }
  for(let j of [-1,1]){
   const x=j*5.66;
   for(let i=0;i<2;i++){
    const z=i?3.539:0.192,d=i?2.027:4.521,X=i?4.098:5.522,w=i?5.435:8.541;
    const y=i?.201:.172;
    paving(s,j*X,z,w,d,y-.015,.53,0x5a7231);
    const p=rectangle(j*X,z,w,d).map(([x,z])=>s.v(x,y,z));
    plate.quad(...p,0xdeefff,w*.611,d*.62);
    for(let k=0;k<(i?308:768);k++){
     const u=j*X+w*(r()-.5),v=z+d*(r()-.5),t=s.v(u,y,v);
     let a=u+.078*(r()-.5),v1=v+.119*(r()-.5),h=y+.024+r()*.086;
     blades.tri(t,s.v(a,h,v1),s.v(u+.018,y,v+.021),k%2?0x8dae4a:0xb5c05a)
    }
   }
   for(let [x,z,w,d]of [[1.292,1.39,.16,6.451],[5.548,-2.118,8.59,.131],[4.094,4.567,5.731,.129],[8.539,2.438,3.472,.135],[6.876,3.562,.152,2.173]]){
    b(x*j,.161,z,w,.144,d,0xd9d5bc)
   }
   for(let k=0;k<18;k++){
    const x=j*(1.83+.422*k),z=5.23+.156*Math.sin(7*k);
    hedge(x,z,.548,.325,.52,k%2?0x9ca643:0x7b9b3d,.363);
    hedge(x,-2.691,.54,.347,.533,k%2?0x919a44:0x8cac3d,.332);
    if(k<4||k>13)continue;
    hedge(x,6.12,.699,.398,.669,0x4a862b,.379)
   }
   for(let [x,z,w,h,d]of [[2.663,3.944,.481,.269,.414],[3.442,3.448,.562,.353,.437],[4.756,3.871,.746,.563,.521],[5.628,3.719,.411,.34,.529],[5.841,1.753,.28,.161,.319]]){
    stone(s,j*(x+.119*r()),.215,z,w,h,d,r()>.5?0xc9c3ae:rock,3*r())
   }
   // Raised granite seats, edge fern beds and tall accents on approach.
   for(let i=0;i<5;i++){
    let v=7.013+1.712*i,y=delta(j*1.606,v);
    b(j*1.557,y+.521,v,.573,.137,1.68,i%2?0xd6d1b9:0xdcd6c0);
    b(j*1.538,y+.422,v,.464,.063,1.638,0x9b9a8a);
    for(let u of [-.711,.71])b(j*1.606,y+.188,v+u,.341,.436,.198,0xb3ac99);
    const rect=rectangle(j*1.557,v,.521,1.64).map(([x,z])=>s.pt(x,z));
    addShape(rect,s.base+y-.066,s.base+y+.58)
   }
   for(let i=0;i<19;i++){
    const z=6.484+i*.539;
    const x=2.257+r()*.29;
    hedge(x*j,z,.532,.426,.58,r()>.45?0x628531:0x658c2d);
    hedge(j*(x+2.991),z,1.389,.682,.982,0x4c7e33);
    plant.fern((2.112+.455*r())*j,z,.749+.478*r(),8)
   }
   for(let k=0;k<6;k++){
    let x=4.352+.55*r(),z=8.96+1.393*k+.319*r();
    plant.bird(x*j,z,.919+.431*r(),10);
    plant.fern((2.453+.596*r())*j,z,1.023,6)
   }
   for(let i=0;i<13;i++){
    const z=-3.478-.494*i;
    hedge(j*(1.991+r()*2.39),z,.683,.483,.651,0x73973a);
    hedge(j*(6.15+r()),z,.895,.561,.756,0x6e8039);
    if(i%3===0)plant.fern((2.069+.565*r())*j,z,.85+r()*.21,6)
   }
   // The lawn strip and outer bench line have no road through them.
   for(let i=0;i<7;i++){
    let z=.716+i*.813;
    plant.fern(9.517*j,z,.832+r()*.221,4)
   }
  }
  const plateMat=new T.MeshLambertMaterial({map:texture(c,true),side:T.DoubleSide,vertexColors:true});
  const o=plate.build(plateMat,false,false);o.name='Yunnan Garden · arch island';
  blades.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),false,false);
  RainTree.stand(s,[[-3.421,-21.817,16.677,11.693,1,delta(-3.421,-21.817),.386]]);
  plant.finish();Understory.row(beds,{span:51,max:512,cast:false})
 }
 const pins=[[4.921,-4.434],[7.424,2.116],[-5.981,2.376],[-7.756,-3.216],[-3.576,-5.824],[6.091,-3.774]];
 function memorial(s){
  const b=Nantah.facade(s),shade=new Batch(),bank=new Batch();
  const ground=(x,z)=>height(...s.pt(x,z))-s.base;
  let seed=3217;const r=()=>(seed=seed*48271%2147483647)/2147483647;
  function ambient(x,z,a,w,tint=0x2a2a20){
   const p=(u,v)=>s.v(x+u*a,ground(x+u*a,z+v*w)+.051,z+v*w);
   shade.quad(p(-1,-1),p(-1,1),p(1,1),p(1,-1),tint)
  }
  function scholar(x,z,h,q,t){
   const c=Math.cos(q),d=Math.sin(q),y=ground(x,z),u=(t%2?1:-1)*h*.539;
   const pt=(a,v,w)=>[x+c*u*a-d*w*h,y+v*h,z+d*u*a+c*w*h];
   const grey=[0x65665d,0x565853,0x5d6162,0x7f8279,0x807977,0x6a6c64,0x77776c];
   const tone=()=>grey[Math.floor(r()*grey.length)];
   const branch=(a,l,m,v,w,g,radius,dark=false)=>{
    // Overlap faceted strata, leaving the arches open.
    const n=9,k=6,phase=r()*tau,base=new T.Color(dark?0x565555:tone());
    const cur=(i,j)=>{
     const angle=tau*i/n+phase+.167*Math.sin(3*j);
     const f=j/k,e=Math.cos(angle),b=Math.sin(angle),dist=radius*(.93+.23*Math.cos(4*angle+j)+.221*Math.sin(angle*2-j*3+t))*(j===0||j===k?.153:1);
     const p=pt(lerp(a,v,f)+dist*e*1.94+.071*Math.sin(3*f),lerp(l,w,f)+.03*Math.sin(angle*4+3*j)*Math.sin(f*PI),lerp(m,g,f)+dist*b+.019*Math.sin(f*5));
     return s.v(...p)
    };
    for(let j=0;j<k;j++)for(let i=0;i<n;i++){
     const color=base.clone().multiplyScalar((.517+r()*.827)*(.66+.37*j/k));
     s.tops.quad(cur(i,j),cur(i+1,j),cur(i+1,j+1),cur(i,j+1),color)
    }
   };
   const anchors=t===1?[[-.221,-.06,0,-.013,.51,.043,.139],[-.023,.396,-.046,-.522,.927,-.011,.097],[.029,.441,0,.221,.872,-.064,.126],[-.499,.801,.023,.095,1.02,.005,.119],[.076,.801,.022,.439,1.064,.021,.079],[.148,-.02,.036,.112,.455,-.048,.087]]:
     [[-.111,-.06,0,-.295,.566,.01,.132],[.153,-.058,.067,.18,.44,-.093,.087],[.211,.289,.01,-.063,.657,.001,.092],[-.092,.433,-.05,.283,.788,-.024,.137],[.149,.711,.021,-.01,.986,.03,.151],[-.271,.51,.011,-.492,.821,-.024,.096],[-.444,.683,.008,-.048,.951,.007,.069],[.223,.771,.028,.491,.98,-.028,.057]];
   for(let row of anchors)branch(...row);
   for(let j=0;j<7;j++){
    const [a,f,m,g,v,w,H]=anchors[Math.floor(r()*anchors.length)],k=r(),u=lerp(a,g,k),radius=H*(.546+.374*r());
    const pos=pt(u+(r()-.5)*H*2.891,lerp(f,v,k),lerp(m,w,k)+(r()-.5)*H*1.833);
    stone(s,...pos,h*radius*1.348,h*radius*(1.273+.963*r()),h*radius,tone(),q)
   }
   stone(s,x,y,z,.269*h,.191*h,.208*h,0x5f5d51,q);
   addShape(s.ring(x,z,h*.197,7).map(p=>s.pt(...p)),s.base+y-.32,s.base+y+h);
   ambient(x,z,h*.619,h*.467);ambient(x-h*.344,z+h*.42,h*.735,h*.786,0x354222)
  }
  // Stations are estimated from the front and back garden photographs.
  for(let p of [[-10.142,4.839,2.209,.554,1],[-8.077,-3.325,1.41,-.391,2],[6.788,3.921,1.883,-.856,4],[12.284,3.558,1.54,.826,3],[18.761,4.619,1.986,1.789,2],[9.167,-4.442,.981,.465,1]])scholar(...p);
  for(let [x,z] of pins){
   const h=ground(x,z),u=-Math.sign(x),v=-Math.sign(z);
   brace(s,[x,h,z],[x,h+.637,z],.025,0xb9b6a2,6);
   b(x,h+.031,z,.132,.051,.136,0x837a65);
   b(x,h+.572,z,.144,.062,.19,0x3d4344);
   const end=[x+.058*u,h+.705,z+v*.057];
   brace(s,[x-u*.055,h+.573,z-.055*v],end,.101,0x565957,10);
   brace(s,end,[end[0]+u*.012,end[1]+.014,end[2]+v*.012],.082,0xeddabc,10);
   ambient(x,z,.229,.211)
  }
  const reeds=[0x878947,0x9f9f4a,0x909a45,0xabb05e,0x9c8e4d,0xbfb866,0x9a6843];
  function rush(x,z,h,sun,n=25){
   const y=ground(x,z);
   for(let i=0;i<n;i++){
    let a=r()*tau,w=.015+.022*r(),v=1.09*r()**.784+.214;
    const m=h*(.543+r()*.711),d=h*(.255+.52*r()),u=Math.cos(a),t=Math.sin(a),c=Math.min(6,Math.floor(r()*4.5+sun)),k=.632+.583*r();
    const p=(f,L)=>s.v(x+u*(v*.364+f*d)-t*L*w*(1-f*f),y-.123+m*((k+.767)*f-k*f*f),z+t*(v*.364+f*d)+u*L*w*(1-f*f));
    bank.quad(p(0,-1),p(0,1),p(.637,1),p(.637,-1),reeds[c]);
    bank.tri(p(.637,-1),p(.637,1),p(1,0),reeds[Math.min(6,c+(r()<.294))]);
    if(i<3&&c>2&&m>.452){
     const point=(t,w)=>s.v(x+u*(v*.364+t*.123)+w,y+m*t,z+t*.083+v*.296);
     bank.tri(point(.055,-.012),point(.055,.012),point(1.145,0),0xaf9c57);
     bank.quad(point(1.04,-.016),point(1.04,.016),point(1.234,.022),point(1.234,-.022),0x957547)
    }
   }
  }
  function clump(X,V,q=1,l=0){
   let p=X[0];
   for(let [x,z]of X.slice(1)){
    const n=Math.ceil(Math.hypot(x-p[0],z-p[1])/V);
    for(let j=0;j<n;j++){
     const u=lerp(p[0],x,j/n),v=lerp(p[1],z,j/n);
     rush(u+.371*(r()-.5),v+.371*(r()-.5),q*(.511+r()*.451),r()*1.77+l)
    }
    p=[x,z]
   }
  }
  // Follow the pond boundary. Leave patches where the water reaches
  // the turf and the low curbs can be seen unobstructed.
  clump([[-20,14.103],[-17,12.082],[-14.383,9.22],[-12.318,7.465],[-11.05,7.86],[-9.412,9.76],[-8.33,10.22],[-7.292,10.742]],.425,1.052);
  clump([[-5.681,11.255],[-4.761,11.408],[-2.16,11.231],[-2.123,14.36]],.454,.825);
  clump([[1.889,13.869],[1.941,10.12],[4.54,8.375],[7.141,7.572],[8.622,7.795],[11.843,9.015],[15.363,9.141],[16.439,8.316]],.473,.946);
  clump([[1.754,15.091],[1.809,18.712],[2.822,20.231],[4.461,20.433]],.42,.846,2.473);
  clump([[-2.276,14.502],[-2.408,19.762],[-4.686,20.975],[-7.891,21.876]],.431,.966,.5);
  for(let [x,z] of [[7.56,6.526],[9.8,6.275],[9.129,6.344],[-6.3,9.44],[-10.04,7.22],[-11.463,8.987]]){
   const H=.22+.279*r();stone(s,x,ground(x,z),z,H*1.61,H,H,0xb4b0a1,r()*PI);
   ambient(x,z,H*2.61,H*1.72)
  }
  const cloud=canvas(128,128),g=cloud.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'#000000cd');g.addColorStop(.62,'#0000004b');g.addColorStop(1,'#00000000');
  cloud.fillStyle=g;cloud.fillRect(0,0,128,128);
  shade.build(new T.MeshBasicMaterial({map:texture(cloud),transparent:true,vertexColors:true,depthWrite:false,side:T.DoubleSide}),false,false);
  bank.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),false,false);
  RainTree.stand(s,[[-12.112,-7.821,11.374,7.322,1,ground(-12.112,-7.821),.171],[12.632,-5.26,11.639,7.43,-1,ground(12.632,-5.26),.741],[-21.422,6.101,16.281,7.552,-1,ground(-21.422,6.101),-1.063]])
 }
 return {walk,memorial,pins,leaves,stone}
})();
