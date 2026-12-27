'use strict';
// The Waterway: blue mosaic under shallow water, metal curves and a
// navy pylon viewed across the polished ground-floor concourse.
const ShawWater=(()=>{
 const {F,M,L}=ShawHouse;
 const {axis}=ArtsLink;
 const white=0xe6e5da,base=0x262332,metal=0xb7ad94,navy=0x242542,dark=0x29282c,
  bronze=0x826142,ash=0xbdb9b1,ink=0x35334b,glass=0xb6d8de,paper=0xf6f1e5;
 const left=-21.782,right=-17.778,m=(left+right)*.5,start=-.344,end=9.719;
 function pool(s,r){
  const h=.172,w=right-left,d=end-start;
  const q=(u,v)=>s.v(u,h,v);
  r.wall(m,(end+start)/2,w,d,F,.131,0x142749);
  r.wall(left+.196,(end+start)/2,.394,d,F,.924,0x403b40,'granite');
  for(let z of [start,end]){
   r.part('granite',m,.102,z,w,.204,.292,base);
   r.part('metal',m,.221,z,w,.041,.271,0x454342);
   for(let i=1;i<8;i++)r.box(left+i*w/8,.119,z,.014,.223,.316,dark)
  }
  for(let x of [left+.356,right]){
   r.part('granite',x,.103,(end+start)/2,.291,.206,d+.166,base);
   r.part('metal',x,.215,(end+start)/2,.303,.037,d+.18,0x343137);
   for(let i=0;i<14;i++){
    const z=start+.311+i*.706;
    r.box(x,.106,z,.312,.21,.01,0x514f4d);
    if(i%3===0)r.lamp(x+.159,.138,z,.03,.033,.073,0xffebc1)
   }
  }
  r.hit(m,F,(start+end)/2,w,.631,d);
  r.shade(m,F,(start+end)/2,w,d,.943,.448);
  const c=canvas(256);
  c.fillStyle='#24425e';c.fillRect(0,0,256,256);
  for(let i=0;i<32;i++)for(let j=0;j<32;j++){
   c.fillStyle=['#285290','#67a7ac','#18427c','#75b5b8','#98b9bb','#497ca3','#87c8cf','#326f9d'][Math.floor(r.rand()*8)];
   c.fillRect(i*8+.512,j*8+.512,6.97,6.97);c.fillStyle='#ffffff38';c.fillRect(i*8+1,j*8+.9,6.128,.8)
  }
  let map=texture(c,true),clock={value:.247};
  const material=new T.MeshBasicMaterial({map,side:T.DoubleSide});
  material.customProgramCacheKey=()=> 'shaw-water-mosaic';
  material.onBeforeCompile=shader=>{
   shader.uniforms.drift=clock;shader.uniforms.dim=Venues.night;
   shader.fragmentShader='uniform float drift;uniform float dim;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    vec2 u=vMapUv;
    vec2 fine=sin(u*vec2(37.,49.)+drift*.739)+cos(u.yx*vec2(56.,33.)-drift*.412);
    float net=sin((u.x+.22*u.y)*18.+drift*.6)*cos((u.y-u.x*.17)*15.-drift*.883);
    float glimmer=smoothstep(.58,.916,net);
    vec3 tile=texture2D(map,u+fine*.00313).rgb;
    float shine=.4+.6*smoothstep(.17,.77,fract(.971*u.y+fine.x*.01));
    vec3 ripple=tile*(.599+.181*net+.176*shine)+vec3(.268,.372,.321)*glimmer*.379;
    diffuseColor.rgb*=ripple*(1.-.172*dim);
   `)
  };
  const kit=new Batch();
  kit.quad(q(left+.494,start+.128),q(left+.494,end-.102),q(right-.116,end-.102),q(right-.116,start+.128),0xffffff,6.22,2.164);
  const mesh=kit.build(material,false,false);mesh.name='SFAH · The Waterway';
  const tick=r.update?.bind(r);
  r.update=(dt,p,on)=>{
   tick?.(dt,p,on);
   if(p.y<8&&Math.abs(p.x+18)<26&&Math.abs(p.z-4)<27)clock.value=(clock.value+dt)%750
  }
 }
 function column(r){
  const x=-18.947,z=2.395;
  r.part('granite',x,1.654,z,1.167,3.245,.672,0x292648);
  r.box(x,1.719,z+.335,1.179,3.165,.109,0x292648);
  r.hit(x,F,z,1.233,3.217,.69);
  r.graphic('shaw-water',314,346,(g,w,h)=>{
   g.fillStyle='#292648';g.fillRect(-2,-2,w+4,h+4);
   for(let i=0;i<13;i++){
    const t=(i-6)*3;
    g.beginPath();g.moveTo(26,103+t*.59);
    g.bezierCurveTo(99,189+t*2,147,22-t*2,225,104+t*.713);
    g.bezierCurveTo(268,163+t,225,164+t,283,135-t);
    g.strokeStyle=i%3?'#d3e1dc':'#85b1c7';g.lineWidth=2;g.stroke()
   }
   g.textAlign='center';g.fillStyle='#eeede4';g.font='bold 28px Georgia';
   g.fillText('THE WATERWAY',w/2,232,w-23);g.fillRect(31,246,w-62,3);
   g.font='14px Arial';g.fillText('ALUMNI   /   NUS',w/2,281)
  },x,2.065,z+.398,1.093,1.288);
  const u=-17.239,d=7.178;
  r.part('metal',u,.536,d,.068,1.064,.436,metal,.102,.012,.209);
  r.box(u,.029,d,.588,.059,.511,0x807867);
  r.part('wood',u,1.042,d,.689,.068,1.172,0xb68453,0,0,-.518);
  r.label('THE WATERWAY',u+.019,1.083,d,1.121,.618,PI/2,'#382e2b','#dcd3b6','SHAW FOUNDATION ALUMNI HOUSE').rotateX(-1.051);
  r.hit(u,F,d,.629,1.127,1.164)
 }
 function glasswork(r,x,z,h,t){
  r.part('granite',x,.288,z,.652,.093,.849,0xcfcbc4,-t);
  r.box(x,.227,z,.097,.129,.101,metal);
  const c=Math.cos(t),s=Math.sin(t);
  const pt=(i,j)=>{
   let u=(i-.5)*.374*Math.sin(j*PI)+.53*Math.sin(j*3.747-.496)+(j**3)*.159;
   const y=.328+h*j,v=.296*(i-.5)*Math.sin(j*7.33);
   return [x+v*c+u*s,y,z+u*c-v*s]
  };
  for(let j=0;j<12;j++)for(let i=0;i<=4;i++)
   r.beam(pt(i*.25,j/12),pt(i*.25,(j+1)/12),i===0||i===4?.016:.008,i%2?glass:0xcad1c9,'rod');
  for(let j=1;j<9;j++){
   r.beam(pt(0,j/9),pt(1,j/9),.008,0xc4cec8,'rod')
  }
 }
 function build(s,r){
  pool(s,r);column(r);
  for(let [x,z,h,k]of [[-19.974,7.96,1.471,.56],[-19.257,5.953,1.841,1.162],[-20.463,4.324,1.729,-.793],
   [-19.611,.92,1.301,.721],[-20.421,2.749,1.104,1.764]])glasswork(r,x,z,h,k);
  for(let i=0;i<7;i++){
   let z=.417+1.28*i;
   r.round(-21.048,.191,z,.143,.065,base);
   r.lamp(-21.048,.227,z,.126,.021,.123,0xffde8a)
  }
  const x=-17.737,z=2.829;
  r.action(x+.373,F,z,1.937,'水景回廊 · The Waterway',()=>{
   if(!openPanel('shawHistory','The Waterway  ·  校友楼',true))return;
   let p=document.createElement('p');
   p.textContent='一楼的水景回廊用七个主题讲述学校和校友的故事。沿着水池走到旋梯，就能上二楼参观捐赠人大厅。';
   panel.append(p);
   button(panel,'读第一幅 · 1905',()=>ShawPictures.read(0),'row','从水池走向蓝色立柱，展板在前方的木墙上。');
   button(panel,'继续参观',closePanel,'row')
  },.442)
 }
 return {build}
})();
