'use strict';
// Block E4. Mapped shell in its long south-facing axis. The 8 occupied
// storeys, pleated screens and gallery finish follow the AR43 project
// photographs. The level offsets, joins and walkable interiors are designed
// for the game. This is not a floor plan of the actual offices.
const E4Block=(()=>{
 const axis=.345,xc=-376.5,zc=-65.7,c=Math.cos(axis),sn=Math.sin(axis);
 const datum=.61,H=3.84,y=n=>datum+(n-1)*H,top=y(9);
 const shell=0xe8e6df,white=0xf1f0eb,gun=0x48525a,ink=0x40484c,shadow=0xa9a8a5,ocre=0xefbc32;
 const loc=(x,z)=>[(x-xc)*c+(z-zc)*sn,(z-zc)*c-(x-xc)*sn];
 function prepare(D){
  if(D.k!=='nus')return;
  const b=D.b.find(b=>b.id===139970613);
  if(!b)return;
  b.l=8;b.h=+top.toFixed(2);b.zh='工程四号楼 E4';b.n='Engineering 4 (E4)';
  b.s=4;b.sourceUrl='https://www.ar43.com/en/projects/faculty-of-engineering-e4-nus/';
  b.sourceLabel='外立面参考建筑师照片，层高估算';
  b.method='Mapped outline, eight levels per AR43. The gallery, lift, stairwell and office E4-07-06 are an imagined playable interior.';
  b.alias='E4 E40706 E4-07-06 Engineering 4 Engineering Block E4 工程学院 工程楼 7层 七楼 办公室';
 }
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x-xc)>113||Math.abs(z-zc)>89)return false;
  const [u,v]=loc(x,z);
  return u>-39&&u<16&&v> -8&&v<48||u>-11&&u<33&&v> -35&&v<=-8||u>16&&u<83&&v> -13&&v<35
 }
 // A folded aluminium blade has a bright outer face and a perforated
 // return. Silhouette changes at each landing, with real sight lines
 // through to the railing. Dots are faded at sub-pixel size.
 function veil(s){
  const blades=new Batch(),returns=new Batch();
  function row(f,x0,x1,z,lo,n,step=2.237,wide=1){
   const N=Math.max(1,Math.round((x1-x0)/step)),pitch=(x1-x0)/N;
   const alt=[0,.64,1.01,1.7,2.05,2.71,3.05,3.72,4.07,4.74,5.08,5.73,6];
   for(let k=0;k<N;k++){
    const centre=lerp(x0,x1,(k+.5)/N);
    for(let j=0;j<alt.length-1;j++){
     const v=(h,idx,s1)=>{
      const t=idx%4,q=t===1||t===2?1:0;
      const x=centre+((q-.52)*.38+(.5-s1)*pitch*.363)*wide;
      const d=z+.294+(1-s1)*(.71+q*.37)*wide+q*.24;
      return f.v(x,lo+(n/6)*h*H,d)
     };
     const a=v(alt[j],j,0),b=v(alt[j],j,1),d=v(alt[j+1],j+1,0),e=v(alt[j+1],j+1,1);
     const l=(alt[j+1]-alt[j])*n/6*H;
     blades.quad(a,b,e,d,j%2?0xaeb1b3:k%5?0xd1d3d5:0xc9cbcd,1.68,l,f.i);
     const re=(i,h)=>f.v(centre+pitch*.178*wide,lo+(n/6)*h*H,z-.235);
     returns.quad(b,re(j,alt[j]),re(j+1,alt[j+1]),e,0x808789,.74,l,f.i)
    }
   }
  }
  function finish(){
   const mat=new T.MeshStandardMaterial({color:0xffffff,side:T.DoubleSide,vertexColors:true,roughness:.51,metalness:.24,envMapIntensity:.42});
   mat.customProgramCacheKey=()=> 'engineering-perf-2';
   mat.onBeforeCompile=g=>{
    g.vertexShader='varying vec2 foldUV;\n'+g.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfoldUV=uv;');
    g.fragmentShader='varying vec2 foldUV;\n'+g.fragmentShader.replace('#include <color_fragment>',String.raw`
     #include <color_fragment>
     vec2 pitchUV=foldUV*48.;
     float aa=max(fwidth(pitchUV.x),fwidth(pitchUV.y));
     float small=1.-smoothstep(.21,1.02,aa);
     float dist=length(fract(pitchUV)-.5);
     float disk=1.-smoothstep(.155,.226+min(aa,.81)*.38,dist);
     float hole=mix(.176,disk,small);
     if(hole>.76)discard;
     diffuseColor.rgb*=1.-hole*.64;
    `)
   };
   const o=blades.build(mat,true,true);o.name='E4 · bent aluminium';
   const m=mat.clone();m.onBeforeCompile=mat.onBeforeCompile;m.customProgramCacheKey=mat.customProgramCacheKey;
   const r=returns.build(m,true,false);r.name='E4 · folded return'
  }
  return {row,finish}
 }
 function screenSide(f,veil,w,z,h=top,levels=8,panels=true){
  const start=h-H*levels;
  const rear=z-1.08;
  for(let j=0;j<=levels;j++){
   const lo=start+j*H;
   f.box(0,lo-.15,rear,w+.12,.32,2.27,shell);
   if(j>=2&&j<levels){
    f.box(0,lo+.51,z-.18,w,.946,.13,0x596469);
    f.box(0,lo+1.055,z-.155,w,.085,.106,0xb7c0bf)
   }
  }
  if(panels)veil.row(f,-w*.5,w*.5,z,start+2*H,levels-2)
 }
 function main(s){
  const half=34.3,core=3.9,edge=18.68;
  const veilMesh=veil(s);
  const front=setAxis(s,core,0),rear=setAxis(s,core,0,PI);
  const trim=0x929a9d;
  // Solid laboratory wings are omitted where the stair, elevator and
  // furnished room occupy space. Nothing is laid across their openings.
  for(let [l,r] of [[-30.4,.072],[7.248,38.2]])s.block((l+r)/2,1.2,r-l,7.08,datum,8*H,8,0xc0c8cf,0xbfc1bc,2);
  s.block(3.66,1.2,7.176,7.08,datum,H*6,6,0xc0c8cf,0xbfc1bc,2);
  s.block(3.66,1.2,7.176,7.08,y(8),H,1,0xc0c8cf,0xbfc1bc,2);
  s.block(core,3,half*2,11.15,-4.48,datum+4.48,0,shadow,shadow);
  s.block(-27.06,9.055,6.68,8.63,datum,H*8,8,shell,0xb9bdbd,2);
  s.block(-16.14,8.271,1.93,7.12,datum,H*8,0,shell,0xb9bdbd);
  s.block(-4.388,8.274,8.676,7.11,datum,H*8,8,0xbbcbd0,shadow,2);
  s.block(22.7,9.049,31.01,8.618,datum,H*8,8,0xc0c9cc,shadow,2);
  for(let [a,b] of [[datum,y(7)-.26],[y(8),top]])s.block(3.567,9.049,7.252,8.618,a,b-a,Math.round((b-a)/H),0xb9c0c0,0xbcbdbb,2);
  // Window reveal facing the pocket garden at the back of the office.
  // Extend the air well through the north wall with glazed scenery.
  for(let j=0;j<9;j++){
   const level=y(j+1);
   s.box(core,level-.156,edge-.129,half*2,.281,.524,j===0?shadow:shell);
   s.box(core,level-.153,15.915,half*2,.277,5.51,j===0?shadow:0xd8d8d2);
   for(const [a,b] of [[-30.4,-23.66],[-17.14,-14.58],[-9.42,38.19]])
    s.box((a+b)/2,level-.189,11.99,b-a,.26,2.83,j===1?ocre:0xd3d5d3);
   if(j===8)continue;
   for(let i=0;i<=9;i++){
    const X=-30.05+i*7.543;
    if(j===0&&Math.abs(X+12)<4.5)continue;
    if(j<2)s.box(X,level+H*.5,18.11,.629,H,.624,shell);
    else s.box(X,level+H*.5,17.784,.326,H,.352,shell)
   }
  }
  // Local support to the sloping approach; open colonnade to the south.
  s.block(core,13.895,half*2,9.52,-3.04,datum+3.04,0,0xb2afa6,0xcbc8c1);
  s.box(core,y(2)-.39,13.676,half*2,.684,.527,ocre);
  for(const [a,b] of [[-30.4,-23.76],[-8.97,38.24]]){
   const x=(a+b)/2,w=b-a;
   s.box(x,y(2)+.53,13.641,w,1.109,.491,shell);
   s.box(x,y(2)+2.861,13.42,w,1.494,.59,shell);
   s.box(x,y(2)+1.67,13.331,w,1.159,.124,0x415761);
   for(let u=a;u<b;u+=1.551)s.box(u,y(2)+1.674,13.474,.066,1.21,.14,0x344047)
  }
  // A clear two-flight staircase is visible through the lower colonnade.
  // Side wings and junction to the West. Local axes match the angle in plan.
  veilMesh.row(front,-half,half,edge,y(3),6);
  screenSide(rear,veilMesh,68.6,3.96);
  const E=setAxis(s,63.03,10.45);
  E.block(0,0,49.681,15.38,-5.5,top+5.5,9,0xc0c8cb,0xb4b7b0,2);
  screenSide(E,veilMesh,49.7,9.94);
  screenSide(setAxis(E,0,0,PI),veilMesh,49.7,9.97);
  screenSide(setAxis(E,0,0,-PI*.5),veilMesh,19.847,25.23);
  const W=setAxis(s,-50.68,-10.153,PI*.25);
  W.block(0,0,56.62,16.59,-4.24,top+4.24,8,0xb6bfc2,shadow,2);
  W.block(-36.12,-3.75,16.48,11.327,-3.11,top+3.11,8,0xcaced0,shadow,2);
  screenSide(W,veilMesh,58.52,10.477);
  screenSide(setAxis(W,0,0,PI),veilMesh,56.73,10.516);
  s.mass([[-40.4,11.1],[-30.61,-7.49],[-25.26,-2.11],[-25.26,13.39],[-31.1,17.85]],-.82,top+.82,8,0xeae8e1,0xb1b0ae,2);
  // Steel joint and a thin roof fascia along the two roof decks.
  for(let i=0;i<=8;i++){
   const h=y(i+1);
   s.box(-32.04,h-.14,17.778,4.87,.29,2.04,shell,.23);
   if(i<8){
    s.box(38.363,h+H/2,18.879,1.13,H,.88,shell);
    s.box(-30.023,h+H/2,18.116,.56,H,.655,shell)
   }
  }
  s.block(3.9,8.185,68.65,21.29,top-.29,.3,0,trim,0xb2b2ae);
  for(let x of [-20.31,-4.1,12.1,28.32,46.22,62.48])roofUnit(s,x,6.33,top+.03);
  s.block(-12.051,8.02,5.85,6.1,top+.01,2.4,0,0xbfc5c2,0xd7d7d3);
  veilMesh.finish();
  approach(s);
  new EngineeringHouse(s)
 }

 function approach(s){
  const z=18.617,x=-12;
  const y0=s.stairs(x,z+.114,9.11,datum,6,.417,.16);
  for(let i of [-1,1]){
   const v=x+4.34*i;
   brace(s,[v,datum+.85,z-.023],[v,y0+.95,z+2.786],.042,gun,9);
   for(let j=0;j<=4;j++)s.post(v,lerp(datum,y0,j/4)+.404,z+j*.687,.039,1.06,gun)
  }
  s.box(x,y(3)-.599,18.539,17.78,.982,.543,shell);
  s.sign('ENGINEERING   4',x,y(3)-.604,18.84,9.84,.917,'#232b35');
  // Landscape follows the current local heightfield. The approach meets
  // the Engineering Drive 4 grove, with alternate exits at both sides.
  function point(a,b,h=.046){return s.v(a,height(...s.pt(a,b))-s.base+h,b)}
  const quad=(a,b,c,d,col)=>s.tops.quad(a,b,c,d,col,1,1,s.i);
  const leafGreen=0x84956f;
  for(let j=0;j<55;j++){
   const v=20.94+j*.589,w=lerp(4.569,2.469,clamp((j-8)/17,0,1));
   for(let k=-6;k<6;k++){
    const a=x+k*w/6,b=x+(k+1)*w/6;
    quad(point(a,v),point(b,v),point(b,v+.578),point(a,v+.578),(j+37*k)%7===0?0xaea89e:(k+j)%3?0xc6beb4:0xbcb6ac)
   }
   for(let d of [-1,1]){
    let px=x+w*d;
    quad(point(px,v),point(px+d*.22,v),point(px+d*.22,v+.603),point(px,v+.603),0x777570)
   }
  }
  for(let j=0;j<5;j++){
   const v=21.2+j*.727;
   for(let k=-19;k<=26;k++){
    const u=x+k*.91;
    if(k>=-5&&k<=4)continue;
    quad(point(u,v),point(u+.895,v),point(u+.895,v+.708),point(u,v+.708),j===3&&k%2===0?leafGreen:0xb8b1a6)
   }
  }
  // Palm clumps flank the rectangular entry lawn. Each crown has
  // separate arched fronds and alternating leaflets, no image billboards.
  for(let [a,b,size] of [[-24.9,26.247,.98],[-2.89,24.62,1.01],[5.83,25.29,.92],[22.22,27.41,1.08]]){
   palm(s,a,b,size);
   SlopeGarden.bed(s,a-1.64,b+1,a+1.64,b+1,1.35,1.01,0)
  }
  SlopeGarden.bed(s,-7.935,30.61,-7.23,32.6,1.51,.84,1);
  SlopeGarden.bed(s,-25.51,20.42,-18.3,20.42,1.42,.91,2);
  SlopeGarden.bed(s,-5.14,20.43,8.95,20.43,1.37,1.11,0);
  const g=setAxis(s,-17.756,24.796,.075),h=height(g.x,g.z)-s.base;
  g.box(0,h+1.331,0,.905,2.74,.193,0x1e3a56);
  g.box(0,h+2.66,.101,.905,.153,.028,0xe98a38);
  g.sign('E4',0,h+2.253,.119,.739,.66,'#fffdf5');
  for(let [j,label] of ['ENGINEERING','4  ENGINEERING','DRIVE  3','↑  LIFTS','↑  LEVEL  7'].entries())g.sign(label,0,h+1.74-.213*j,.117,.803,.168,'#f5faf9');
  for(let a of [-31.7,7.42]){
   const v=31.6,ground=height(...s.pt(a,v))-s.base;
   s.post(a,ground+1.96,v,.079,4.02,0x50544c);
   s.post(a,ground+3.977,v,.289,.211,0x515354);
   s.post(a,ground+4.23,v,.34,.354,0xffffe4);
   s.post(a,ground+4.434,v,.369,.099,0x525652)
  }
 }
 function palm(s,x,z,m){
  const v=height(...s.pt(x,z))-s.base;
  for(let k=0;k<3;k++){
   let a=k*2.362+x,y=v+(6.55-.918*k)*m,dx=Math.sin(a),dz=Math.cos(a);
   const cx=x+dx*.94,cz=z+dz*.94;
   const lo=[x+.253*dx,v-.1,z+.253*dz],mi=[x+.729*dx,lerp(v,y,.62),z+.729*dz];
   brace(s,lo,mi,.133,0x897b68,9);brace(s,mi,[cx,y,cz],.122,0x938772,9);
   for(let i=0;i<12;i++){
    let b=i*2.395+a,c=Math.cos(b),d=Math.sin(b),e=i/11;
    const pt=(t,r=0,f=0)=>{
     const l=m*t*(2.36-e*.77),rise=m*((2.02+1.18*e)*t-(3.03-1.14*e)*t*t);
     return s.v(cx+c*l-r*d,y+rise-f,cz+d*l+r*c)
    };
    for(let j=0;j<11;j++){
     const f=j/11,t=f+1/11,w=.135+.45*Math.sin(PI*t);
     for(let d of [-1,1]){
      const col=[0x32643c,0x507938,0x638644,0x67933e,0x40733b][(k*7+2*i+(j&1))%5];
      s.tops.tri(pt(f),pt(t),pt(t+.157,d*w,.27+f*.36),col,undefined,s.i)
     }
    }
   }
  }
 }
 function neighbour(s,id){
  // Satellite footprints have several roofed links encoded as solid
  // buildings. Replace them with open, supporting piers and sunshades.
  function anchor(){
   const f=new Site(s.b,s.i,s.walls,s.tops,s.f,axis);
   f.x=xc;f.z=zc;f.base=D.b.find(b=>b.id===139970613)?.y-top;
   if(!isFinite(f.base))f.base=30.35;return f
  }
  const t=anchor();
  if(id===139974638||id===139974766||id===140074798){
   const rear=id===139974638,link=id===139974766;
   const x=rear?12.763:link?74.364:13.074,z=rear?-7.423:link?30.793:28.488,w=rear?8.64:link?5.192:4.033,d=rear?9.51:link?20.731:19.39;
   const h=rear?3.459:link?4.051:3.533;
   // Assign the roof to its own mapped way for picking and GLB editors.
   // Under the canopy the open sides and actual post spacing stay clear.
   const b=s.b,roof=t.base+h+.1515,grade=b.y-b.h;
   b.l=1;b.y=roof;b.h=+(roof-grade).toFixed(3);
   b.zh=rear?'E4 北侧雨棚':link?'E4A 连廊':'E4 庭院连廊';
   b.sourceLabel='按地图轮廓和场景坡度估算的开放式连廊';
   b.method='Covered walkway, roof height adapted to the in-game ground and adjoining blocks.';
   t.block(x,z,w,d,h-.1515,.303,0,0xe9e4db,0xe9e4db);
   const under=(dx,dz)=>t.v(x+dx*w*.5,h-.1515,z+dz*d*.5);
   t.tops.quad(under(-1,-1),under(1,-1),under(1,1),under(-1,1),0xd9d4cb,1,1,t.i);
   for(let i of [-1,1]){
    t.box(x+i*w*.5,h+.071,z,.095,.431,d,gun);
    for(let j=-1;j<=1;j++){
     let a=x+i*(w*.5-.38),b=z+j*(d*.5-.54),v=height(...t.pt(a,b))-t.base;
     t.box(a,(v+h)/2,b,.27,h-v,.27,shell)
    }
   }
   if(rear)t.box(16.331,3.507,-14.56,5.97,.284,9.27,white,.79);
   return true
  }
  if(id===139960333){
   const mass=[[23.29,-35.48],[10.87,-25.249],[24.25,-11.174],[79.437,-11.174],[79.207,-28.35],[31.74,-28.51]];
   const h=-4.187;
   t.mass(mass,-9.695,h+9.695,0,0xabaeac,shadow);
   t.mass(mass,h,28.7,7,0xb0b9b9,0xb5b8b6,2);
   for(let j=0;j<mass.length;j++){
    const [x,z]=mass[j],[u,v]=mass[(j+1)%mass.length],L=Math.hypot(u-x,v-z),A=Math.atan2(v-z,u-x);
    const n=Math.ceil(L/4);
    for(let k=0;k<n;k++){
     const p=k/n;
     t.box(lerp(x,u,p),h+14.27,lerp(z,v,p),.438,28.913,1.615,0x626e71,A)
    }
    for(let k=0;k<=7;k++)t.box((x+u)*.5,h+4.1*k,(z+v)*.5,L,.517,.693,0x929994,A)
   }
   
   t.box(31.72,h+19.72,-29.06,6.13,5.36,.95,0x304551);
   t.sign('E4A',31.72,h+19.7,-29.58,5.05,2.69,'#f4fbfc',PI);
   for(let k=0;k<4;k++)roofUnit(t,36.13+k*9.427,-22.1,h+28.772);
   for(let i of [0,1]){
    const z=-5.59,h=i?19.33:3.74;
    t.box(74.48,h,z,6.27,.45,12.84,shell);
    for(let x of [71.518,77.52]){
     t.box(x,h+1.55,z,.124,3.08,12.34,0x485960);
     for(let k=0;k<9;k++)t.box(x+(x<74?-.092:.092),h+1.55,z-6.067+1.506*k,.124,3.13,.13,0xcac6c0);
     t.box(x,h+.95,z,.18,.119,12.66,0xb7c1bb)
    }
    t.box(74.48,h+3.21,z,6.391,.332,12.78,white)
   }
   return true
  }
  if(id===54583929){
   const h=-1.84,W=112.04;
   t.block(56.075,49.5,W,19.721,-6.9,h+6.9,0,0xbebeb4,0xb7bbae);
   t.block(56.075,49.5,W,19.721,h,12.3,3,0xd3d8d2,0xa8aaa2,2);
   for(let k=0;k<=3;k++)t.box(56.17,h+k*4.1,49.551,112.282,.754,21.227,shell);
   for(let k=0;k<=16;k++){
    const x=.327+k*6.963;
    for(let a of [-1,1])t.box(x,h+6.13,49.44+a*10.077,.384,12.23,1.19,shell)
   }
   t.box(9.209,h+7.048,38.375,7.461,2.688,.239,0x20344b);
   t.sign('E5',9.209,h+7.048,38.21,4.231,2.758,'#f1f7f9',PI);
   for(let j=0;j<5;j++)roofUnit(t,10.239+j*9.862,54.761,h+12.745);
   return true
  }
  return false
 }
 return {axis,top,datum,H,y,loc,main,clear,prepare,neighbour}
})();
