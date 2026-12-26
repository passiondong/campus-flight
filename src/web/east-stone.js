'use strict';
// East entrance, Xidian. The two stones share the same tonal range, but
// differ in grain, profile, lettering and colour. The angular outline is
// a visual study. It deliberately does not import a photo or a signature.
function eastStones(origin){
 const site=(x,z)=>{
  const [u,v]=arterial(x,z);
  return new Site({x:u,z:v,y:height(u,v),h:0},origin.i,origin.walls,origin.tops,origin.f,xduAxis-PI/2)
 };
 function letterStone(s,outline,w,h,ground,deep,upright){
  const W=upright?512:1792,H=upright?768:288,c=canvas(W,H),bitmap=c.createImageData(W,H),pixels=bitmap.data;
  // Quartz flecks and gradual colour changes on sawn pink granite.
  let bits=upright?52:1972;
  const random=()=>((bits=(Math.imul(1664525,bits)+1013904223)>>>0)>>>8)/16777216;
  for(let v=0,k=0;v<H;v++)for(let u=0;u<W;u++){
   const fade=Math.pow(v/H,6);
   let p=15*Math.sin(u*.032+Math.cos(.09*v)*.51)*Math.cos(v*.037)+5*Math.cos((u+v)*.26)+55*(random()-.54);
   if(random()<.075)p-=55*random();
   pixels[k++]=226+p*.76-24*fade;pixels[k++]=203+p-22*fade;pixels[k++]=194+p-16*fade;pixels[k++]=255
  }
  c.putImageData(bitmap,0,0);
  const paint=(char,x,y,sz,tilt)=>{
   StoneNames.letter(c,char,x+sz*.012,y+sz*.024,sz,sz,'#fff6d5','#efcfb5',sz*.022,tilt);
   StoneNames.letter(c,char,x,y,sz,sz,'#a12821','#68221a',sz*.024,tilt)
  };
  if(upright){
   for(const [row,x,y] of [['全心全意为人',.69,.165],['民服务',.46,.147],['毛泽东',.283,.53]]){
    [...row].forEach((ch,j)=>paint(ch,W*(x+.005*Math.sin(j*1.67)),H*(y+j*.136),W*(x<.3?.137:.175),-.043+.039*Math.cos(j)))
   }
  }else [...'西安电子科技大学'].forEach((char,i)=>paint(char,W*(.146+i*.1013),H*(.488+.009*Math.sin(i)),W*.071,-.044));
  const g=new T.BufferGeometry(),faces=T.ShapeUtils.triangulateShape(outline.map(p=>new T.Vector2(...p)),[]);
  const bevel=upright?.14:.17;
  const vertices=outline.map(([x,y])=>s.v(x,y+ground,deep));
  const rim=outline.map(([x,y])=>s.v(x*(1+.42/w),y+ground+(y/h-.5)*bevel*(1.11+random()),deep-bevel*(1+random()*1.32)));
  const back=outline.map(([x,y])=>s.v(x*(.95+random()*.064),y+ground-random()*.185,-deep+.138*random()));
  const colours=[0xcdafa2,0xe4cec1,0xdbbfae,0xc89f90,0xddc5b4];
  for(let j=0;j<vertices.length;j++){
   const n=(j+1)%vertices.length,a=vertices[j],b=vertices[n],q=rim[n],p=rim[j];
   const face=(...v)=>s.tops.tri(...v,colours[Math.floor(random()*colours.length)],undefined,s.i);
   face(a,p,q);face(q,b,a);face(p,back[j],back[n]);face(p,back[n],q)
  }
  for(let [a,b,c]of faces)s.tops.tri(back[a],back[c],back[b],0xcfb3a7,undefined,s.i);
  g.setAttribute('position',new T.Float32BufferAttribute(vertices.flat(),3));
  g.setAttribute('uv',new T.Float32BufferAttribute(outline.flatMap(([x,y])=>[x/w+.5,y/h]),2));
  g.setIndex(faces.flat());g.computeVertexNormals();
  const m=new T.MeshStandardMaterial({map:texture(c),roughness:.864,metalness:.013,side:T.DoubleSide});
  const o=mesh(g,m,true,true);o.name=upright?'题词石':'长安校区 · 东门校名石';
  const a=w*.491;
  recordPrism(s,[[-a,-deep],[a,-deep],[a,deep],[-a,deep]],ground-.2,ground+h);
  return o
 }
 const gate=site(557.02,75.674);
 let border=[];
 for(let i=0;i<=33;i++)border.push([(i/33-.5)*30.6,-.14+.136*Math.sin(4.6*i)]);
 border.push([15.38,.62],[15.21,1.42],[15.32,3.43],[15.03,3.94]);
 for(let i=1;i<31;i++)border.push([(1-i/31-.5)*30.37,3.96+.051*Math.sin(i*18.29)]);
 border.push([-15.19,3.869],[-15.32,3.687],[-15.27,1.79],[-15.22,.54]);
 letterStone(gate,border,31.04,4.07,0,1.02,false);
 for(const q of [-1,1]){
  for(let j=0;j<3;j++){
   const a=q*(15.1+j*4.38),z=-3.85-1.86*Math.sin(3*j);
   planted.push([...gate.pt(a,z),147-10*j,3]);
   const p=q*(3.51+j*4.69);
   gate.box(p,.147,3.68,.316,.234,.278,0x6c7470);
   gate.box(p,.265,3.673,.334,.094,.218,0xfff1c4)
  }
 }
 const s=site(487,73.71),H=1.49,marble=0xa7abad;
 deckSlab(s,0,-2.69,7.31,14.98,H,1.99,marble);
 s.stairs(0,5.001,4.22,H,10,.382,0);
 for(let sign of [-1,1]){
  for(let j=0;j<3;j++){
   const y=H-.411*j,z=5.47+1.35*j,x=sign*2.881;
   s.box(x,y*.5-.246,z,1.51,y+.49,1.37,0x858e96);
   s.box(x,y-.061,z,1.561,.126,1.404,0xc1c6c9);
   planter(s,x,y,z,1.146,.899,.118,0x6c726e,0x974035,9)
  }
  for(let j=0;j<4;j++){
   let z=3.34-j*3.95;
   planter(s,3.082*sign,H,z,.83,.957,.207,0x786954,0x477338,21)
  }
  // Tall white and russet markers curve on either side of the forecourt,
  // outside the two mapped vehicle lanes.
  for(let j=0;j<6;j++){
   const a=(j-2.5)*.403,X=sign*25.13*Math.cos(a),Z=25.13*Math.sin(a);
   const y=height(...s.pt(X,Z))-s.base;
   const trim=(u,h,w,d,c)=>s.box(X,y+u,Z,w,h,d,c,-a*sign);
   trim(.265,.879,1.856,1.74,0xa5a6a5);trim(1.776,2.113,1.614,1.438,0x8a4c45);
   trim(4.988,4.344,1.587,1.390,0xf3f0e8);
   trim(2.879,.126,1.634,1.445,0xb77558);
   trim(7.166,.163,1.68,1.466,0xf7f6f0);
   for(let n=1;n<7;n++)trim(2.879+n*.603,.025,1.602,1.409,0xc6c3b9)
  }
 }
 const base=[[-2.485,0],[2.45,.03],[2.497,1.485],[2.34,2.185],[2.22,2.69],[2.136,5.97],[1.997,6.757],[1.443,7.159],[.967,7.315],[-.79,6.718],[-1.365,6.392],[-1.424,5.082],[-1.918,4.578],[-2.178,4.01],[-2.129,2.747],[-2.487,1.645]];
 letterStone(s,base,5.102,7.371,H,.92,true)
}
