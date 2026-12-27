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
   pixels[k++]=203+p*.85-23*fade;pixels[k++]=177+p-23*fade;pixels[k++]=165+p-20*fade;pixels[k++]=255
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
  }else [...'西安电子科技大学'].forEach((char,i)=>paint(char,W*(.146+i*.1013),H*(.485+.021*Math.sin(i*2.16)),W*.064,-.068+.049*Math.sin(i*4.5)));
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
  // Low floods are inset into the foreground. Anchor the beam pattern
  // to the cut stone's UVs, so lettering darkens with the mineral grain.
  m.customProgramCacheKey=()=>upright?'eastTablet':'eastWall';
  m.onBeforeCompile=sh=>{
   sh.uniforms.tabletLight=Venues.night;
   sh.fragmentShader='uniform float tabletLight;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',[
    'float t=clamp(vMapUv.y,.0,1.);',
    upright?'float fan=1.-smoothstep(0.,.31+t*.4,abs(abs(vMapUv.x-.5)-.26));':'float fan=1.-smoothstep(0.,.093+t*.047,abs(abs(abs(vMapUv.x-.5)-.263)-.152));',
    'outgoingLight+=tabletLight*diffuseColor.rgb*vec3(1.,.827,.633)*(.161+(.441-.27*t)*fan);',
    '#include <opaque_fragment>'
   ].join('\n'))
  };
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
 // The narrow planted strip ends at the last of the three side landings.
 for(let i of [-1,1]){
  let u=i*4.32;
  s.box(u,.027,-.796,1.191,.155,19.68,0x687839);
  s.box(u+i*.637,.061,-.792,.129,.192,19.82,0x945840);
  s.box(u,.07,9.067,1.19,.19,.109,0x935a43)
 }
 const tree=(x,y,z,q)=>{
  const green=[0x385127,0x486735,0x254528,0x536931];
  for(const [r,t,h] of [[.219,.262,.169],[.262,.312,.189],[.309,.321,.053]]){
   let rim=s.ring(x,z,t*q,12);s.belt(s.ring(x,z,r*q,12),rim,y,y+h*q,t>.32?0xb48e6c:0x69382c);y+=h*q;
   if(t>.32)s.cap(rim,y,0x382e21)
  }
  s.f.post(...s.v(x,y+.112*q,z),.08*q,.286*q,0x574231);
  for(let j=0;j<24;j++){
   const a=j*2.399,c=Math.cos(a),si=Math.sin(a),r=.57-.257*(j%3)/2,H=.21+.175*(j%3);
   const v=(u,w,h)=>s.v(x+(u*c-w*si)*q,y+h*q,z+(u*si+w*c)*q);
   let A=v(.011,0,.097),b=v(.53*r,.09,H+.15),d=v(.53*r,-.09,H+.17),e=v(r,0,H);
   s.tops.tri(A,b,e,green[j%4],undefined,s.i);
   s.tops.tri(A,e,d,green[(j+1)%4],undefined,s.i)
  }
 };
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
   if(j!==1)tree(3.113*sign,H,z,1.184)
  }
  // Tall white and russet markers curve on either side of the forecourt,
  // outside the two mapped vehicle lanes.
  for(let j=0;j<6;j++){
   const a=(j-2.5)*.403,X=sign*25.13*Math.cos(a),Z=25.13*Math.sin(a);
   const y=height(...s.pt(X,Z))-s.base;
   const trim=(u,h,w,d,c)=>s.box(X,y+u,Z,w,h,d,c,-a*sign);
   trim(.265,.879,1.856,1.74,0xa5a6a5);trim(1.776,2.113,1.614,1.438,0x8a4c45);
   trim(3.064,.631,1.621,1.451,0x844038);
   // Sloped limestone cap and an oblique junction with the granite.
   const f=(u,v,h)=>{
    const c=Math.cos(a),t=Math.sin(a)*sign;
    return s.v(X+sign*c*u+t*v,y+h+.259*u,Z-sign*t*u+c*v)
   };
   const corners=[[-.835,-.762],[.835,-.762],[.835,.762],[-.835,.762]];
   let prev=3.121;
   for(let k=1;k<=7;k++){
    const high=3.121+k*.581;
    for(let n=0;n<4;n++){
     const A=corners[n],B=corners[(n+1)%4];
     s.tops.quad(f(...A,prev),f(...B,prev),f(...B,high-.012),f(...A,high-.012),k%2?0xeee8e5:0xe5e2e1,1,1,s.i);
     s.tops.quad(f(...A,high-.012),f(...B,high-.012),f(...B,high),f(...A,high),0xa69d92,1,1,s.i)
    }
    prev=high
   }
   s.tops.quad(...corners.map(pt=>f(...pt,prev)),0xf9f7f3,1,1,s.i);
   trim(5.182,3.91,1.544,1.343,0xe3dddb)
  }
 }
 const base=[[-2.485,0],[2.45,.03],[2.497,1.485],[2.34,2.185],[2.22,2.69],[2.136,5.97],[1.997,6.757],[1.443,7.159],[.967,7.315],[-.79,6.718],[-1.365,6.392],[-1.424,5.082],[-1.918,4.578],[-2.178,4.01],[-2.129,2.747],[-2.487,1.645]];
 letterStone(s,base,5.102,7.371,H,.92,true)
}
