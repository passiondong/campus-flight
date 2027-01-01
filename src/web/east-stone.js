'use strict';
// East entrance, Xidian. The two stones share the same tonal range, but
// differ in grain, profile, lettering and colour. The angular outline is
// a visual study. It deliberately does not import a photo or a signature.
// A narrow apron along the portal lawn. Follow the local grade at each
// edge so that its paving reads as one shallow arc and drains at the sides.
function xidianStoneApron(mk){
 const floor=mk('sidewalk'),curb=mk('curb');
 const point=(x,d,y=.053)=>{
  const [u,v]=arterial(557.02+d-.0017*x*x,75.674-x);
  return [u,height(u,v)+y,v]
 };
 for(let j=0;j<20;j++){
  const x=(j-10)*1.896,u=x+1.896;
  for(let i=0;i<3;i++){
   const a=6.76+i*2.34,b=a+2.34;
   floor.quad(point(x,a),point(x,b),point(u,b),point(u,a),0xc0cde1,.64,.76)
  }
  curb.quad(point(x,13.78),point(x,14.02),point(u,14.02),point(u,13.78),j%3?0x767a7b:0x7a8188);
  curb.quad(point(x,14.02),point(x,14.02,-.09),point(u,14.02,-.09),point(u,14.02),0x60646a)
 }
}
function eastStones(origin){
 const site=(x,z)=>{
  const [u,v]=arterial(x,z);
  return new Site({x:u,z:v,y:height(u,v),h:0},origin.i,origin.walls,origin.tops,origin.f,xduAxis-PI/2)
 };
 function letterStone(s,outline,w,h,ground,deep,upright){
  const W=upright?512:1792,H=upright?768:288,c=canvas(W,H),bitmap=c.createImageData(W,H),pixels=bitmap.data;
  let bits=upright?52:1972;
  const random=()=>((bits=(Math.imul(1664525,bits)+1013904223)>>>0)>>>8)/16777216;
  // Several octaves of mineral variation in the existing stone atlas.
  // The compressed grit and darkened water line follow individual chips.
  const field=canvas(W,H);
  field.fillStyle='#808080';field.fillRect(0,0,W,H);
  for(const [span,a] of [[153,.79],[76,.48],[28,.42],[12,.28],[5,.24]]){
   const w=Math.ceil(W/span),h=Math.ceil(H/span);
   const level=canvas(w,h),data=level.createImageData(w,h),u=data.data;
   for(let j=0;j<u.length;j+=4){
    u[j]=u[j+1]=u[j+2]=random()*255;u[j+3]=255
   }
   level.putImageData(data,0,0);field.globalAlpha=a;
   field.drawImage(level.canvas,0,0,W,H)
  }
  const speck=field.getImageData(0,0,W,H).data;
  const rough=new Uint8Array(W*H);
  for(let v=0,k=0;v<H;v++){
   const y=v/H,base=Math.max(0,(y-.755)*4);
   const shift=Math.round(14*Math.sin(y*3.25)+1.45*Math.cos(v*.21));
   for(let u=0;u<W;u++){
    const vein=speck[4*(W*v+Math.min(W-1,Math.max(0,u+shift)))]-128;
    const chip=random(),p=vein*.448+33*(random()-.5)-(chip<.093?51*random():0);
    const line=base*base*(21+44*random()+.84*vein);
    rough[k>>2]=clamp(167+vein*.88+.218*p-line*.63,5,239);
    pixels[k++]=(upright?201:163)+p-line*.84;
    pixels[k++]=(upright?177:157)+p-line;
    pixels[k++]=(upright?166:163)+p-line*1.24;
    pixels[k++]=255
   }
  }
  c.putImageData(bitmap,0,0);
  const paint=(char,x,y,sz,tilt)=>{
   c.save();c.translate(x,y);
   if(!upright)c.transform(.891,-.042,-.099,1.268,0,0);
   StoneNames.letter(c,char,sz*.01,sz*.022,sz,sz,'#f5e9db','#dfd7ca',sz*.016,tilt);
   StoneNames.letter(c,char,0,0,sz,sz,upright?'#a22c22':'#94171b','#641612',sz*.017,tilt);
   c.restore()
  };
  if(upright){
   for(const [row,x,y] of [['全心全意为人',.69,.165],['民服务',.46,.147],['毛泽东',.283,.53]]){
    [...row].forEach((ch,j)=>paint(ch,W*(x+.005*Math.sin(j*1.67)),H*(y+j*.136),W*(x<.3?.137:.175),-.043+.039*Math.cos(j)))
   }
  }else [...'西安电子科技大学'].forEach((char,i)=>paint(char,W*(.157+i*.0958),H*(.483+.021*Math.sin(i*2.16)),W*(.059+.004*Math.cos(i*2)),.04*Math.sin(i*4.5)-.049));
  // The recessed lettering and stone share a one-channel height map.
  // No stencil pass or polygon for individual brush strokes.
  const ink=c.getImageData(0,0,W,H).data;
  for(let k=0;k<rough.length;k++){
   const i=k*4,red=Math.max(0,ink[i]-ink[i+1]-32);
   if(red>0)rough[k]=Math.max(0,rough[k]-red*1.6)
  }
  const relief=new T.DataTexture(rough,W,H,T.RedFormat);
  relief.name='Xidian · dressed stone';relief.flipY=true;
  relief.minFilter=T.LinearMipmapLinearFilter;relief.magFilter=T.LinearFilter;
  relief.generateMipmaps=relief.needsUpdate=true;
  const g=new T.BufferGeometry(),faces=T.ShapeUtils.triangulateShape(outline.map(p=>new T.Vector2(...p)),[]);
  const bevel=upright?.14:.17;
  const vertices=outline.map(([x,y])=>s.v(x,y+ground,deep));
  const rim=outline.map(([x,y])=>s.v(x*(1+.42/w),y+ground+(y/h-.5)*bevel*(1.11+random()),deep-bevel*(1+random()*1.32)));
  const back=outline.map(([x,y])=>s.v(x*(.95+random()*.064),y+ground-random()*.185,-deep+.138*random()));
  const colours=upright?[0xcdafa2,0xe4cec1,0xdbbfae,0xc89f90,0xddc5b4]:[0xb4aaa5,0xa59c96,0xd1cac3,0xb6b0ad,0xc5bdb6];
  for(let j=0;j<vertices.length;j++){
   const n=(j+1)%vertices.length,a=vertices[j],b=vertices[n],q=rim[n],p=rim[j];
   const face=(...v)=>s.tops.tri(...v,colours[Math.floor(random()*colours.length)],undefined,s.i);
   face(a,p,q);face(q,b,a);face(p,back[j],back[n]);face(p,back[n],q)
  }
  for(let [a,b,c]of faces)s.tops.tri(back[a],back[c],back[b],0xcfb3a7,undefined,s.i);
  g.setAttribute('position',new T.Float32BufferAttribute(vertices.flat(),3));
  g.setAttribute('uv',new T.Float32BufferAttribute(outline.flatMap(([x,y])=>[x/w+.5,y/h]),2));
  g.setIndex(faces.flat());g.computeVertexNormals();
  const m=new T.MeshStandardMaterial({map:texture(c),bumpMap:relief,bumpScale:.034,roughness:.879,metalness:.013,side:T.DoubleSide});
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
  const o=mesh(g,m,true,true);o.name=upright?'题词石':'南校区 · 东门校名石';
  const a=w*.491;
  recordPrism(s,[[-a,-deep],[a,-deep],[a,deep],[-a,deep]],ground-.2,ground+h);
  return o
 }
 const gate=site(557.02,75.674);
 let border=[];
 for(let i=0;i<=65;i++){
  const t=i/65;
  border.push([(t-.5)*30.6,-.122+.089*Math.sin(4.6*i)+.253*Math.exp(-((t-.63)**2)*32)])
 }
 border.push([15.38,.62],[15.21,1.42],[15.32,3.43],[15.03,3.94]);
 for(let i=1;i<73;i++)border.push([(.5-i/73)*30.37,3.945+.031*Math.sin(i*7.81)+.029*Math.cos(i*2.27)]);
 border.push([-15.19,3.869],[-15.32,3.687],[-15.27,1.79],[-15.22,.54]);
 letterStone(gate,border,31.04,4.07,0,1.02,false);
 for(const q of [-1,1]){
  for(let j=0;j<3;j++){
   const a=q*(14.67+j*5.06),z=-6.31-1.86*Math.sin(3*j);
   planted.push([...gate.pt(a,z),147-10*j,3]);
   const p=q*(3.51+j*4.69);
   gate.box(p,.147,3.68,.316,.234,.278,0x6c7470);
   gate.box(p,.265,3.673,.334,.094,.218,0xfff1c4)
  }
 }
 // Two staggered rows of granite coping frame the grass. Sample the
 // street grade at each joint rather than placing a level floating strip.
 for(let j=0;j<40;j++){
  const x=(j-19.5)*.948,z=6.419-Math.abs(x)**2*.0017;
  const place=(u,v,w,d,h,l,c)=>{
   const [a,b]=gate.pt(u,v);
   gate.f.box(a,height(a,b)+l,b,w,h,d,c,-gate.angle)
  };
  place(x,z,.942,.351,.22,.049,[0xcbc9bf,0xb4b4ae,0xd1ccc3,0xbebbb8][j%4]);
  place(x-.316,z+.287,.932,.211,.099,.014,j%2?0x71777a:0x61676c)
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
