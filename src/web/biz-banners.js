'use strict';
// Atrium banners. The portraits come from the game's own cast. No external
// photographs, student names or network requests are used here.
const BizBanners=(()=>{
 const {F,M,levels,H}=BusinessSchool;
 const {north,south,east,west}=BizAtrium;
 const people=[
  ['ye','Markets','Finance','#c01b18','#e8a832'],
  ['ning','Ventures','Entrepreneurship','#12589a','#43bbd9'],
  ['maya','Insights','Analytics','#99124a','#f86375'],
  ['lin','Connections','Community','#a21f2a','#fe9b4b'],
  ['shen','Ideas','Strategy','#09396d','#4a9cf6'],
  ['kai','Teamwork','Sports','#9b1435','#e8494d'],
  ['lan','Balance','Wellbeing','#2852a4','#679bdb'],
  ['jay','Leadership','Team sports','#952238','#df6137']
 ];
 function artwork(g,i,img){
  const [,title,subtitle,red,gold]=people[i];
  g.save();
  g.translate((i%4)*256,Math.floor(i/4)*512);
  g.beginPath();g.rect(0,0,256,512);g.clip();
  g.fillStyle='#f1ede4';g.fillRect(0,0,256,512);
  if(img)g.drawImage(img,-27,-2,310,310);
  const wash=g.createLinearGradient(0,223,38,507);
  wash.addColorStop(0,red+'00');wash.addColorStop(.349,red);wash.addColorStop(1,gold);
  g.fillStyle=wash;g.fillRect(0,219,256,309);
  for(let j=0;j<5;j++){
   g.beginPath();g.moveTo(-4,218+j*21);
   g.bezierCurveTo(92,330+j*20,195,214+j*32,276,311+j*26);
   g.lineTo(265,514);g.lineTo(0,513);g.closePath();
   g.fillStyle=j%2?gold+'37':red+'47';g.fill()
  }
  g.fillStyle='#fff2be';g.fillRect(19,319,49,3);
  g.fillStyle='#fffcf2';g.font='bold 38px Arial';g.fillText(title,18,369,220);
  g.font='500 17px Segoe UI';g.fillText(subtitle,19,396);
  g.font='bold 12px Arial';g.fillText('N U S    /    B U S I N E S S',20,482);
  g.strokeStyle='#ffeecc83';g.lineWidth=1.2;
  for(let j=0;j<12;j++){
   g.beginPath();g.moveTo(-13,446+j*4);g.bezierCurveTo(73,403+j*2,138,524+j*2,263,403+j*4);g.stroke()
  }
  g.restore()
 }
 function build(s,r){
  const g=canvas(1024,1024),tex=texture(g),b=new Batch();
  g.imageSmoothingQuality='high';
  let alive=true;
  const previous=r.beforeRemove?.bind(r);
  r.beforeRemove=()=>{alive=false;previous?.()};
  for(let i=0;i<people.length;i++){
   artwork(g,i,null);
   const im=new Image();
   im.onload=()=>{if(alive){artwork(g,i,im);tex.needsUpdate=true}};
   im.src=PlayerCards[people[i][0]]
  }
  function pair(x,y,z,a,i,w=1.365,h=2.505){
   i=i%8;
   const c=Math.cos(a),d=Math.sin(a);
   const p=(l,u,v=0)=>[x+c*l+d*v,y+u,z-d*l+c*v];
   const x0=(i%4)*.25+.004,u=1-Math.floor(i/4)*.5-.004;
   const v=u-.492,x1=x0+.242;
   const q=[p(-w*.5,-h*.5),p(w*.5,-h*.5),p(w*.5,h*.5),p(-w*.5,h*.5)];
   b.tri(q[0],q[1],q[2],0xffffff,[x0,v,x1,v,x1,u]);
   b.tri(q[2],q[3],q[0],0xffffff,[x1,u,x0,u,x0,v]);
   r.box(...p(0,0,-.024),w,h,.036,0xefeee3,a);
   for(let sign of [-1,1])r.box(...p(0,h*.5*sign),w+.064,.043,.057,0xb8b5ad,a)
  }
  // Under the original banner brackets. Keep sight lines to the lift
  // annunciators, the study stairs and the foot of each flight clear.
  const bays=[-14.071,-6.921,.236,7.332,14.638];
  const pattern=[[-1,3,1],[-1,1,2],[-1,0,1],[1,3,2],[1,2,3]];
  for(let j=2;j<=4;j++){
   const y=levels[j]-.055;
   for(let k=0;k<5;k++){
    let n=pattern[k][j-2];
    if(j===3&&(k===0||k===4))n=0;
    if(j===2&&k===0)n=3;
    if(j===2&&k===1)n=2;
    if(j===2&&k===2)n=2;
    for(let v=0;v<n;v++){
     pair(bays[k]+(v-(n-1)*.5)*1.658,y,north+.272,0,(v+3*k+j)%8);
     if(j>2||k>1)pair(bays[k]+(v-(n-1)*.5)*1.728,y,south-.257,PI,(v+5*k+2*j+1)%8)
    }
   }
  }
  for(let i of [-1,1]){
   const a=-i*PI*.5,x=i===1?east-.261:west+.261;
   for(let j=1;j<=4;j++){
    if(i===-1&&j===1)continue;
    let z=-.384;
    const n=j===1?2:j===2?5:j===3?4:3;
    for(let k=0;k<n;k++){
     const off=n===4?(k<2?-1.404:1.404):0;
     pair(x,levels[j]-.033,z+off+(k-(n-1)/2)*1.727+(j===1?-3.948:0),a,k+2*j+(i<0?3:0),1.408,2.451)
    }
   }
  }
  pair(-6.017,M-.03,2.284,PI,2,1.041,2.357);
  pair(-4.691,M-.03,2.284,PI,4,1.039,2.357);
  let geom=new T.BufferGeometry();
  geom.setAttribute('position',new T.Float32BufferAttribute(b.p,3));geom.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));
  const mat=new T.MeshBasicMaterial({map:tex,color:0xf1efeb});
  const mesh=new T.Mesh(geom,mat);mesh.name='BIZ1 · stories above the atrium';
  r.root.add(mesh)
 }
 return {build}
})();
