'use strict';
// Hand-drawn interpretations of the BizRAG crafts along the gallery.
// Their position above the stone fascia is visible in the walking guide.
// The outlines and colour work are new artwork at game scale.
const HonGallery=(()=>{
 const {F,W,M,U,R,T:roof}=HonBuilding;
 const {axis,boards}=ArtsLink;
 const {glazing,chair,lid}=HonStudy;
 const pale=0xf0ece2,col=0xc5bdaf,ivory=0xdedbd3,ash=0xb8b3aa,stone=0xb7a995,
  graphite=0x575554,navy=0x1a3351,rail=0x878480;
 function emblem(j){
  return (g,w,h)=>{
   g.fillStyle='#f1ebdf';g.fillRect(-2,-2,w+4,h+4);
   g.translate(w/2,h/2);g.scale(w/240,h/240);
   const red='#b72b35',orange='#dc5e34',purple='#482345',yellow='#ffcd49',cream='#fff6ca',
    pink='#e4708a',teal='#19787e',black='#22263b',gold='#c79146',sky='#77cbdd';
   const disc=(x,y,a,b,c,rot=0)=>{g.beginPath();g.ellipse(x,y,a,b,rot,0,tau);g.fillStyle=c;g.fill()};
   function shape(path,c,stroke='#593744',width=3){
    const p=new Path2D(path);g.fillStyle=c;g.fill(p);g.lineWidth=width;g.strokeStyle=stroke;g.stroke(p)
   }
   function star(n,d,e,c,a=0){
    g.beginPath();
    for(let i=0;i<=2*n;i++){
     const t=a+PI*i/n,r=i%2?e:d;
     g.lineTo(Math.cos(t)*r,Math.sin(t)*r)
    }
    g.fillStyle=c;g.fill()
   }
   function bloom(n,d,b,l,c,f){
    for(let i=0;i<n;i++){
     g.rotate(tau/n);disc(0,-d,b,l,i%2?c:f||c);disc(0,-d,b*.318,l*.79,cream,.18)
    }
   }
   g.lineJoin='round';
   if(j===0||j===3||j===9){
    if(j===3)g.scale(-1,1);
    if(j===3)shape('M -111 35 Q -62 125 107 32 Q 8 158 -111 35',red);
    shape('M -51 -7 C -121 -38 -90 26 -114 18 Q -69 33 -52 4 L -61 62 L-52 63 L -28 21 Q 1 35 39 16 L 79 55 L87 51 L 55 -5 L68 -52 L95 -44 Q117 -44 99 -63 L71 -85 L66 -99 L56 -82 Q28 -79 12 -14 Z',j===3?'#f4c49e':'#e8dcb8',gold,5);
    for(let l=0;l<10;l++)disc(38-l*3,-69+l*6,13,5,j===3?red:gold,-.22);
    shape('M-37 -16Q-25 41 13 -13Z',j===3?red:teal,gold,5);
    disc(77,-68,3.8,3.5,black);disc(101,-54,2,2,black);
    for(let l=0;l<14;l++)disc(55-l*3,-23+l*2,2,2,orange);
    return
   }
   if(j===1){
    shape('M-102 89L-98 -68Q-55 -98 -13 -74L0 -45L20 -70Q74 -95 99 -67L102 89Z',red);
    for(let l=-5;l<=5;l++){g.fillStyle='#962539';g.fillRect(l*17,-65+Math.abs(l)*3,3,144)}
    return
   }
   if(j===5||j===8){
    g.fillStyle=j===5?'#66313a':black;g.fillRect(-108,-106,216,211);
    for(let x of [-50,50])for(let y of [-50,50]){
     g.save();g.translate(x,y);star(10,47,30,j===5?pink:teal);bloom(6,24,7,14,j===5?teal:sky);
     disc(0,0,14,14,j===5?cream:yellow);disc(0,0,8,8,orange);g.restore()
    }
    return
   }
   if(j===7){
    g.beginPath();g.arc(0,0,106,0,tau);g.clip();g.rotate(-.21);
    [purple,red,orange,yellow,'#69b65c',teal,sky].forEach((v,i)=>{g.fillStyle=v;g.fillRect(-120,-108+31*i,240,32)});
    g.fillStyle=black;g.textAlign='center';g.font='bold 44px Arial';g.fillText('NUS',1,-6);g.font='bold 37px Arial';g.fillText('B I Z R A G',1,34,177);return
   }
   if(j===6){
    bloom(7,63,34,46,pink,'#ca406b');disc(0,0,51,51,black);disc(0,0,46,46,yellow);
    for(let k of [-1,1])disc(k*16,-14,6,18,black);
    shape('M-32 2 Q2 39 33 0 Q8 68 -32 2',purple);
    return
   }
   const c=j===2?teal:purple;
   star(28,112,91,gold);disc(0,0,98,98,c);bloom(18,70,11,26,j===2?sky:red,orange);
   star(8,64,34,cream);disc(0,0,35,35,c);bloom(8,21,5,11,gold);disc(0,0,13,13,pink)
  }
 }
 function works(r){
  const gap=HonFloors.center;
  let j=9;
  for(let i=0;i<4;i++){
   const {q,t,w}=axis(...gap[i],...gap[(i+1)%4]);
   // Center is clockwise in plan; display faces point into the well.
   const a=PI-t,b=w*.5;
   r.part('clad',...q(b,U+.034),w+.091,2.131,.317,col,-t);
   r.hit(...q(b,U-.995),w+.093,2.142,.347,false,t);
   r.box(...q(b,U+1.124),w+.183,.058,.413,rail,-t);
   r.box(...q(b,U-.991),w+.159,.071,.376,ash,-t);
   if(i<2)continue;
   for(let l=0;l<5;l++){
    const u=b+(l-2)*1.593,h=j===1?1.297:1.427;
    r.box(...q(u,U+1.151+h/2),1.532,h,.167,0xf2ede4,-t);
    r.hit(...q(u,U+1.123),1.505,h,.219,false,t);
    r.graphic('bizrag-'+j,226,226,emblem(j),...q(u,U+1.154+h/2,-.091),1.481,h-.031,a);
    r.graphic('bizrag-'+j,226,226,emblem(j),...q(u,U+1.154+h/2,.091),1.481,h-.031,-t);
    for(let k of [-1,1])r.box(...q(u+.577*k,U+1.226,.122),.042,.229,.124,rail,-t);
    if(l===2)r.lamp(...q(u,R-.638,-.366),2.212,.066,.109,0xfff7da,-t);
    j--
   }
  }
  const x=-15.715,z=-.876;
  for(let a of [-1,1])for(let b of [-1,1]){
   const i=x+a*4.484,k=z+b*4.892;
   r.wall(i,k,.409,.422,U,roof-U-.265,pale);
   r.lamp(i-.155*a,roof-.353,k-.121*b,.43,.063,.433,0xffffed)
  }
  r.part('tile',x,roof-.412,z,9.093,.106,10.193,0xd0cec4);
  for(let i=-2;i<=2;i++){
   r.box(x+i*1.865,roof-.465,z,.014,.021,10.074,0x9a9a90);
   r.box(x,roof-.465,z+i*2.036,9.184,.021,.014,0x999589)
  }
  for(let i of [-1,1])for(let j of [-1,1]){
   r.part('disc',x+i*2.821,roof-.494,z+j*3.03,.154,.042,.154,ash);
   r.lamp(x+i*2.821,roof-.521,z+j*3.03,.203,.015,.203,0xfffaed)
  }
 }
 function display(){
  if(!openPanel('hssShow','BizRAG · 中庭展廊',true))return;
  const text=document.createElement('p'),grid=document.createElement('div');
  text.textContent='RAG 是 Receiving and Giving 的缩写。学生用手工制作的花车和舞蹈迎接新学年。抬头看，商学院把历届活动的作品展示在中庭上方。这里的十幅图案是根据照片重新设计的。';
  grid.style.cssText='display:grid;gap:4px;grid-template-columns:repeat(5,1fr);margin:12px 0';
  for(let j=0;j<10;j++){
   const c=document.createElement('canvas');
   c.width=c.height=200;c.style.cssText='width:100%;min-width:0;border-radius:4px';emblem(j)(c.getContext('2d'),200,200);grid.append(c)
  }
  panel.append(grid,text);
  button(panel,'去三楼看展品',()=>WalkIn.go('hsart'),'row','3 楼');
  button(panel,'回到中庭',()=>WalkIn.go('hsrag'),'row','2F');
  button(panel,'合上图录',()=>closePanel(),'row')
 }
 function landing(r){
  const y=W,b=U-.514,h=b-y;
  lid(r,-17.289,15.309,b,18.851,17.872,5,5);
  for(let x of [-19.387,-13.641]){
   for(let z of [7.358,15.401,23.254]){
    r.wall(x,z,.501,.52,y,h+.174,pale);
    r.box(x,y+.132,z,.534,.274,.545,rail)
   }
   for(let [l,v]of [[7.523,12.384],[14.995,19.847],[22.461,24.433]])glazing(r,x,l,x,v,y,h);
   r.box(x,y+3.689,15.432,.274,1.781,17.86,ivory);
   for(let z of [13.669,21.149]){
    r.box(x,y+2.717,z,.211,.436,2.648,navy);
    r.print.sign('STUDY    /    2F',x+(x<-16?.111:-.111),y+2.716,z,2.611,.433,x<-16?PI/2:-PI/2,'#1a3351','#faf6e2')
   }
  }
  for(let [x,v]of [[-23.104,4.9],[-10.614,3.478]]){
   r.part('ashFloor',x,y-.038,15.173,v+.703,.098,16.821,0xbf9e87);
   for(let i=0;i<2;i++){
    const z=10.699+6.921*i;
    for(let k of [-1,1]){
     const u=x+k*.661;
     r.wood(u,y+.746,z,1.321,.071,1.437,0xd6b997);
     r.box(u+k*.595,y+.398,z,.085,.681,1.153,ash);
     for(let d of [-1,1]){
      const p=x< -18&&k===1&&i===1&&d<0?['hsfloats1','Noor']:null;
      chair(r,u,y,z+d*1.041,d,p);
      if(p)KentReading.openBook(r,u,y+.788,z+d*.381,d);
      else if(d===k&&i===0)EducationCentre.laptop(r,u,y+.786,z+d*.421,d)
     }
    }
    r.hit(x,y,z,2.663,.789,1.453)
   }
  }
  // Narrow beams and pendants give the hanging signs a physical anchor.
  for(let [z,f,v]of [[23.364,['HON SUI SEN','MEMORIAL LIBRARY    /   2F'],['BIZ1    ↑','MOCHTAR RIADY BUILDING']],
     [8.591,['↑   LIFTS   /   BIZ2','←   EXIT     •     L2    →'],['BIZ1    ↑','LINKWAY   /   2F']]]){
   r.box(-16.514,b-.216,z,6.379,.453,.417,pale);
   for(let d of [-1,1])r.round(-16.51+d*1.551,y+3.714,z,.028,.775,rail);
   boards(r,-16.51,y+2.976,z,0,4.164,f,v)
  }
  for(let [x,z]of [[-20.924,6.053],[-8.383,8.676],[-25.412,22.604]]){
   BizFoyer.plant(r,x,y,z,1.446,0x988272)
  }
  // Low catalogue stand, offset from the main through route.
  const k=-18.967,v=2.896;
  r.part('clad',k,y+.518,v,1.379,1.037,.524,ash);
  r.box(k,y+1.169,v,1.442,.455,.572,navy);
  r.print.sign('BizRAG',k,y+1.177,v+.294,1.425,.428,0,'#172f47','#ffe3af','HSS  /  GALLERY');
  r.print.sign('BizRAG',k,y+1.177,v-.294,1.425,.428,PI,'#172f47','#ffe3af','HSS  /  GALLERY');
  r.hit(k,y,v,1.441,1.337,.567);
  r.action(k,y,v,2.733,'打开 BizRAG 图录',display,.519,.354);
  r.action(-15.427,U,-6.183,2.354,'看 BizRAG 作品',display,.571,.324);
  r.action(-10.806,U,-.393,2.531,'看 BizRAG 作品',display,.561,.324);
  r.box(-22.154,W+3.598,-1.543,.219,.782,8.853,navy);
  r.print.sign('HON SUI SEN MEMORIAL LIBRARY',-22.279,W+3.591,-1.547,8.791,.758,-PI/2,'#193451','#fff9ef')
 }
 function build(s,r){
  r.fresh();works(r);landing(r)
 }
 return {build,display}
})();
