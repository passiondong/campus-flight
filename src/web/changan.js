'use strict';
// The north plaza sculpture is shown on Xidian's October 2026 installation
// page. Its ribbon sections and scale are a visual fit to the photographs.
const Changan=(()=>{
 const wingAngle=.481+Math.PI,stone=0xf0e4d5,tan=0xd3a274,ochre=0xc89d73,shade=0x907052;
 const glass=0x426579,steel=0x485862,blue=0x294052;
 function onPlaza(x,z){
  if(D.k!=='xdu'||Math.abs(x-195)>114||Math.abs(z-89)>109)return false;
  const dx=x-154.2,dz=z-174.1,u=-.886532*dx-.462666*dz,v=.462666*dx-.886532*dz;
  return v>55&&v<120&&Math.abs(u)<46
 }
 function infinity(s){
  const p=setAxis(s,0,88.163),base=1.283;
  const black=0x14272b,steel=0xbec8ca;
  const under=rectangle(0,0,17.591,3.035),rim=rectangle(0,0,17.09,2.691);
  p.belt(under,rim,.357,base,black);p.cap(rim,base,0x1e3136);
  p.belt(rim,rim,base-.07,base,0x434748);
  recordPrism(p,under,.249,base+.069);
  // Sweep a closed rectangular section along each spline, with a separate
  // metal surface on each face. The two spines actually cross at depth.
  const pos=[],colors=[],ind=[],V=(x,y,z)=>new T.Vector3(x,base+y,z);
  function sweep(points,w,d,turn,tones){
   const curve=new T.CatmullRomCurve3(points.map(v=>V(...v))),n=93;
   for(let i=0;i<=n;i++){
    const t=i/n,c=curve.getPoint(t),Tg=curve.getTangent(t).normalize();
    const n0=new T.Vector3(-Tg.y,Tg.x,0).normalize(),Z=new T.Vector3().crossVectors(Tg,n0).normalize();
    Z.applyAxisAngle(Tg,turn(t));n0.crossVectors(Z,Tg).normalize();
    const A=(j,k)=>{const q=c.clone().addScaledVector(Z,w(t)*j/2).addScaledVector(n0,d*k/2);return p.v(q.x,q.y,q.z)};
    const corners=[A(1,-1),A(1,1),A(-1,1),A(-1,-1)];
    for(let j=0;j<4;j++){
     let c=new T.Color(tones[j]),a=pos.length/3;
     pos.push(...corners[j],...corners[(j+1)%4]);
     for(let k=0;k<2;k++)colors.push(c.r,c.g,c.b);
     if(i>0)ind.push(a-8,a-7,a+1,a-8,a+1,a)
    }
   }
  }
  sweep([[-7.376,4.255,-.165],[-4.684,3.86,-.129],[-2.964,2.59,-.352],[-1.232,.582,-.487],[.326,.096,-.563],[2.197,.34,-.641],[4.152,2.302,-.531],[5.009,2.917,-.392]],t=>2.035-.827*t,.146,t=>.837-.74*t-.45*Math.sin(t*5.282),[0xced4d5,0xe8f0ee,0xb7bfc1,0x666e72]);
  sweep([[-4.011,.067,.678],[-2.243,.301,.657],[-.984,1.174,.68],[.812,3.441,.451],[1.777,3.788,.301],[2.813,3.372,.254],[4.51,.492,.204],[5.138,.121,.086],[6.069,.451,.121],[7.381,2.559,.247],[8.346,4.768,.271]],t=>.116+1.701*Math.pow(t,.687),.171,t=>-.102+.782*Math.sin(-1.8*t*.813)-.27*Math.cos(8.842*t),[0xe1e7df,0xe3e9ef,0x989a94,0x474c4a]);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(ind);g.computeVertexNormals();
  let metal=new T.MeshStandardMaterial({vertexColors:true,roughness:.281,metalness:.55,envMapIntensity:1.324,side:T.DoubleSide});
  const object=mesh(g,metal,true,true);object.name='长安 · 网安天下 智创未来';
  const x0=-7.291;
  for(let [k,j]of [[0,1],[1,0],[1,2],[2,1],[2,3],[3,0],[3,2],[4,1],[4,3],[4,4],[5,2],[6,3],[6,4],[7,3],[7,5],[8,4]]){
   let x=x0+.484*k,y=base+3.429-j*.441-k*.133,z=.694+.164*Math.sin(2*k-j);
   p.box(x,y,z,.463,.439,.485,(k+j)%4===0?0x858e92:(k+j)%3?0xb8c1c5:0x687983,.071*Math.sin(j));
   p.box(x,y,z+.257,.41,.396,.019,(j+k)%2?0xc5ccce:0x839199);
   if(k<8)p.box(x+.24,y,z-.185,.623,.077,.119,0x727d7e);
   if(k>0)p.box(x,y+.226,z-.241,.08,.57,.087,steel)
  }
  for(let u of [-5.852,-4.228])p.post(u,base+.757,.571,.056,1.529,steel);
  p.box(-5.899,base+.378,.554,.417,.772,.398,0x828889);
  for(let j=0;j<4;j++){
   let lo=[-1.314,base+.275,.969],hi=[5.12,base+4.13,.839],u=[.333,.572,.763,1][j];
   if(!j)brace(p,lo,hi,.071,0xd8dedd,10);
   let v=lo.map((x,i)=>lerp(x,hi[i],u));
   const b=new T.Mesh(new T.SphereGeometry(.151+.014*j,12,9),new T.MeshStandardMaterial({metalness:.61,roughness:.26,color:0xe1e4df}));
   b.position.set(...p.v(...v));world.add(b)
  }
  for(let j=0;j<7;j++){
   const a=j*.162,b=(j%3)*.286;
   brace(p,[7.248-a*.791,base+3.351-.853*a,.47+a*.65],[8.241-a*.565,base+5.214-b-a*.711,.611+a*.633],.067,0xe0dbcb,5)
  }
 }
 function roof(p,x,z,w,d,h){
  p.box(x,h+.041,z,w-.34,.176,d-.34,0x929469);
  for(let side of [-1,1]){
   p.box(x+side*w*.5,h+.421,z,.381,.836,d,stone);
   p.box(x,h+.417,z+side*d/2,w,.84,.381,stone);
   p.box(x+side*(w/2-1.843),h+.19,z,2.77,.113,d-1.213,0xb1aca0);
   p.box(x,h+.192,z+side*(d/2-1.934),w-1.216,.115,2.732,0xb1aca0)
  }
  p.block(x+w*.322,z-d*.322,6.288,5.89,h+.058,2.774,1,0xf5d7b6,0xaba59d,4);
  for(let i=0;i<4;i++)roofUnit(p,x+w*.34,z-d*.257+3.287+i*2.69,h+.23,2.063)
 }
 function northTower(p){
  // Two parallel ten-storey fingers and a deeply recessed cross bar.
  const h=48.143;
  for(let i of [-1,1]){
   p.block(i*54.049,1.813,26.041,138.435,.147,h-.147,11,0xd6e1ec,0xb0a99c,2);
   for(let f=0;f<=11;f++){
    let y=f*4.358+.164;
    for(let x of [40.811,67.233])p.box(i*x,y,1.789,.946,.423,139.445,tan);
    for(let z of [-67.586,71.341])p.box(i*54.074,y,z,27.147,.428,.88,tan)
   }
   for(let j=0;j<=27;j++)p.box(i*67.5,24.163,-67.43+5.129*j,1.083,48.292,.61,ochre);
   for(let j=0;j<=8;j++){
    let x=i*(40.943+3.25*j);
    for(let z of [-67.789,71.514]){
     p.box(x,24.139,z,.456,48.078,1.366,tan);
     p.box(x-i*.299,24.128,z,.091,48.078,1.077,shade)
    }
   }
   for(let z=-63.138;z<68;z+=5.98)p.box(i*40.734,24.116,z,1.079,48.431,.736,tan);
   roof(p,54.046*i,1.813,26.232,138.81,h)
  }
  // Front legs contain closely spaced horizontal sun shades. The large
  // opening between them is a real void, including its overhead truss.
  for(let i of [-1,1]){
   const x=i*27.681;
   p.block(x,58.67,27.04,24.961,.21,47.888,11,0xd7e2eb,0xb3997d,2);
   p.box(i*17.421,23.171,71.254,6.464,45.961,.141,0x434c51);
   for(let j=0;j<98;j++){
    let y=.58+j*.469;
    p.box(i*13.814,y,58.958,.622,.1,25.179,j%7?0xc8ab86:0xe3caa4);
    p.box(i*17.469,y,71.654,7.841,.105,.613,j%9?0xd2b494:0xe7c8a7)
   }
   for(let j=0;j<=6;j++){
    let u=(21.073+j*3.361)*i;
    p.box(u,24.168,71.49,.598,48.124,1.207,tan);
    p.box(u-.39*i,24.19,71.845,.139,48.04,.655,0xd9b988)
   }
   for(let j=0;j<11;j++){
    let y=.094+4.358*j;
    p.box(i*30.611,y,71.938,21.48,.478,1.401,ochre);
    p.box(i*30.62,y+.142,72.657,21.38,.098,.067,0xefcd9c)
   }
   roof(p,x,58.654,26.445,24.966,48.16)
  }
  p.block(0,58.628,28.82,23.947,35.103,13.041,3,0xd4deeb,0x9c927d,2);
  for(let j=-5;j<=5;j++)p.box(2.692*j,41.508,70.947,.582,13.418,1.101,tan);
  for(let j=0;j<=3;j++)p.box(0,35.125+4.347*j,70.941,28.71,.465,1.045,ochre);
  p.box(0,34.852,58.571,28.727,.641,24.111,shade);
  for(let j=0;j<7;j++){
   let x=-13.911+j*3.96;
   p.box(x,34.519,58.681,.336,.572,23.696,stone);
   for(let k=0;k<4;k++){
    let z=46.897+k*5.783;
    brace(p,[x,34.426,z],[x+3.95,34.363,z+5.791],.119,0xf0c787,5);
    brace(p,[x,34.414,z+5.791],[x+3.941,34.382,z],.113,0xf1c999,5)
   }
  }
  p.block(0,-55.13,82.468,26.46,.1,43.533,10,0xe6e9e3,0xa89a87,2);
  roof(p,0,-55.154,82.35,26.739,43.633);
  for(let i=0;i<11;i++){
   const y=.05+4.357*i;
   p.box(0,y,-68.672,83.744,.48,1.294,tan);
   p.box(0,y,-41.486,83.768,.526,1.182,ochre)
  }
  for(let i=-13;i<=13;i++){
   let x=i*3.031;
   p.box(x,22,-68.742,.626,43.743,1.184,tan);
   if(i<8||i>11)p.box(x,21.887,-41.476,.768,43.736,1.145,tan)
  }
 }
 function podium(p){
  const glassSkin=new Batch();
  const front=51.762;
  p.block(0,34.096,81.174,32.28,-1.64,9.652,2,0xb6c8d1,0xc2b49c,2);
  p.box(0,7.887,44.325,82.44,.497,22.471,0x7d8b91);
  glassPortal(p,glassSkin,[-13.766,front],[13.766,front],.734,7.615,[.759,3.645,5.719,7.65],1.441,0x487487,steel,.135);
  glassPanelMesh(glassSkin,'长安 · 北厅玻璃',.646);
  p.box(0,2.443,52.01,6.891,3.41,.134,blue);
  for(let i=-3;i<=3;i++){
   p.box(i*1.123,2.54,52.12,.073,3.591,.125,0x9da2a1);
   if(i%2)p.box(i*1.123,2.337,52.235,.041,.752,.097,stone)
  }
  p.box(0,4.193,52.355,7.194,.227,1.22,0x788086);
  p.box(0,1.9,52.176,6.664,.095,.054,0xa85748);
  deckSlab(p,0,57.142,28.59,12.998,.742,.511,0xc5b9ab);
  p.stairs(0,63.989,27.228,.742,3,.41,1.168);
  for(let side of [-1,1]){
   let x=side*7.221;
   for(let j of [-1,1])brace(p,[x,10.29,49.94],[x+j*3.862,8.447,55.621],.109,0x808a8f);
   p.post(x,9.341,49.951,.337,2.41,0xe0c8ac);
   for(let u of [4.43,9.716,12.031])p.post(u*side,4.13,50.725,.317,7.521,0xddc9b4)
  }
  // Round lecture room above the lower glass wall.
  p.mass(p.ring(0,32.173,18.396,64),8.05,2.61,1,0x90bbc1,0x87969e,2);
  p.mass(p.ring(0,32.173,18.924,76),10.457,5.658,0,0xd4a36d,0x938a74);
  p.band(0,32.173,19.124,19.124,10.39,10.583,steel,76);
  for(let k=1;k<=8;k++)p.band(0,32.173,18.967,18.968,10.46+.693*k,10.492+.693*k,0xa47c50,76);
  for(let i=0;i<73;i++){
   const a=i*tau/73;
   p.box(18.947*Math.cos(a),13.298,32.173+18.947*Math.sin(a),.12,5.581,.028,0xb68a5b,a)
  }
  p.band(0,32.173,19.007,19.007,16.068,16.309,0xb88c56,76);
  p.cap(p.ring(0,32.173,17.865,76),16.198,0x778741);
  p.block(-29.67,-11.087,22.13,43.141,.233,19.11,4,0xd0dce1,0xa99e86,2);
  roof(p,-29.671,-11.087,22.13,43.141,19.345)
 }
 function building(s){
  const p=setAxis(s,0,0,PI);
  northTower(p);podium(p);infinity(p)
 }
 function garden(k){
  let p=k.site(154.2,174.1,wingAngle);
  k.pavement(p,0,91.12,48.614,55.49,0xc7c5bd,.057,1.859);
  k.pavement(p,0,88.34,27.111,10.213,0x93ab67,.081,1.61);
  k.ink(p,0,88.218,27.546,10.263,'#6e963d');
  for(let j=-5;j<=5;j++)k.garden.bed(p,j*1.127,90.724,1.068,.739,.284,'bloom',
   Math.abs(j)<=1?[0xfbcb3d,0xfaffc0]:[0xff613e,0xf8ac24],.088);
  for(let x of [-6.137,0,6.137]){
   let t=k.siteAt(p,x,91.517);
   t.box(0,.211,0,.392,.266,.444,0x293338);
   t.post(0,.38,0,.26,.17,0x364448);
   k.strip(t,0,.389,.191,.343,.118,0xffe2af);
   lamps.push(t.x,t.base+1.06,t.z)
  }
  for(let side of [-1,1]){
   for(let x of [12,16.171])k.pavement(p,side*x,105.872,.36,25.31,0x797a78,.082);
   for(let z of [79,100,114.365]){
    k.lamp(p,19.761*side,z,4.569);
    k.bench(p,side*21.534,z,side*-PI/2,0x98634c,2.933)
   }
   for(let z of [82.81,105.083]){
    k.planter(p,34.411*side,z,18.234,13.234,.33);
    k.garden.bed(p,34.44*side,z,17.984,12.881,.375,'hedge',0x85994a,.24);
    for(let i=-1;i<=1;i++){
     let x=side*34.33+i*5.243;
     k.garden.bed(p,x,z,4.311,7,.63,'sedge',0x74813a,.173);
     if(i!==0)k.garden.bed(p,x,z+5.316,4.739,1.721,.395,'bloom',[0xffcb5b,0xf08355],.515)
    }
   }
  }
 }
 return {onPlaza,building,garden}
})();
