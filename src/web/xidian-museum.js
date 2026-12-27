'use strict';
// Museum on the street elevation of the Invengo complex. The visitor faces
// the stadium with the training hall on the left. The canopy is a continuation
// of the podium, so both share a level even though the street slopes.
const XidianMuseum=(()=>{
 const ice=0xe1e3e5, chalk=0xeff0f1, line=0xa4a9ae, steel=0x6f7474, ink=0x24323e,
  stoneA=0xc9a989, stoneB=0xd0b197, glassA=0x486176, ash=0x9c8976;
 function clear(u,v){
  return u>1.71&&u<58.4&&v>-41&&v<97.6||u>42&&u<108.6&&v>3&&v<112.3||
   u>52&&u<91&&v>-66&&v<112
 }
 // Thin black mullions above the horizontal aluminium louvres. Only the
 // invisible enclosure is solid. Grilles and joints all use a single batch.
 function glazing(batch){
  if(!batch.p.length)return;
  const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
  mat.customProgramCacheKey=()=>'xidian-museum-east-2';
  mat.onBeforeCompile=q=>{
   q.uniforms.lateMuseum=night;
   q.vertexShader='varying vec3 wingPoint;varying vec2 smallPane;\n'+q.vertexShader.replace('#include <project_vertex>','wingPoint=position;smallPane=uv;\n#include <project_vertex>');
   q.fragmentShader='varying vec3 wingPoint;varying vec2 smallPane;uniform float lateMuseum;\n'+q.fragmentShader
    .replace('#include <opaque_fragment>',`
     vec3 eye=normalize(wingPoint-cameraPosition);
     float u=dot(wingPoint.xz-vec2(417.969,444.38),vec2(.46178,-.886995));
     float k=dot(eye.xz,vec2(.46178,-.886995))+.024*u;
     float sky=eye.y+.016*sin(u*1.71)+wingPoint.y*.029;
     float trees=.148+.066*sin(26.*k)+.043*cos(41.5*k)+.021*cos(81.*k)+.013*sin(313.*k);
     float view=smoothstep(trees-.017,trees+.019,sky);
     float ground=1.-smoothstep(-.064,.009,sky);
     vec3 clouds=mix(vec3(.438,.562,.702),vec3(.161,.271,.407),clamp(sky-.13,0.,1.));
     vec3 reflected=mix(vec3(.035,.054,.069),clouds,view);
     reflected=mix(reflected,vec3(.104,.147,.183)+.033*cos(39.*sky),ground);
     float sunlit=clamp(.55-.22*k,0.,1.);
     vec2 d=min(smallPane,vec2(1.)-smallPane);
     float occlusion=smoothstep(.004,.091,d.x)*smoothstep(.005,.142,d.y);
     vec3 surface=(reflected*sunlit+diffuseColor.rgb*.218)*(.787+.213*occlusion);
     float lit=smoothstep(.18,.37,diffuseColor.r);
     outgoingLight=mix(surface,vec3(.018,.021,.039)+lit*vec3(.366,.23,.108)*(.4+.6*occlusion),lateMuseum);
     #include <opaque_fragment>`)
  };
  batch.build(mat,false,false)
 }
 function screens(s,x,z,w,h,n,m,checker=false,inside=false,b=0){
  const box=Nantah.facade(s),a=w/n,r=h/m;
  s.box(x,b+h/2,z-.123,w,h,.22,ink);
  for(let i=0;i<n;i++){
   let u=x-w/2+(i+.5)*a;
   for(let j=0;j<m;j++){
    let y=b+(j+.5)*r,q=checker&&(i+j)%2===1;
    if(q){
     box(u,y,z,a-.054,r-.054,.048,0x2c3540);
     for(let k=-2;k<=2;k++)box(u,y+k*r*.172,z+.062,a-.05,r*.091,.047,0x68717b)
    }else{
     const t=sinNoise(i,j),c=j>=m-2&&t>.38?0xa3b9ce:t<.25?0x394d5d:t<.54?0x556979:t<.7?glassA:0x738c9d;
     const pt=(i,j)=>s.v(u+i*(a-.049)*.5,y+j*(r-.046)*.5,z+.032);
     s.windows.quad(pt(-1,-1),pt(1,-1),pt(1,1),pt(-1,1),c,1,1,s.i)
    }
   }
   if(inside){
    box(u,b+h*.5,z-.254,a-.064,h,.04,0x43566d);
    for(let k=1;k<m;k++)box(u,b+k*r,z-.304,a-.059,.067,.086,ink)
   }
  }
 }
 function sinNoise(i,j){
  let q=Math.sin((i+3.913)*21.31+(j+.707)*6.367)*43895.314;return q-Math.floor(q)
 }
 function plaque(s,y){
  // Two weights of type share a fine galvanised rack, with raking struts.
  let box=Nantah.facade(s),cx=-1.153,z=-1.63;
  for(let j=-2;j<=2;j++){
   let x=cx+j*7.35;
   for(let off of [-.108,.108]){
    box(x+off,y+2.436,z,.062,5.026,.066,steel);
    brace(s,[x+off,y+4.35,z],[x+off,y-.15,z-5.27],.038,steel,5)
   }
   brace(s,[x,y-.03,z-5.17],[x,y+2.1,z],.044,steel);
   box(x,y+.02,z-5.15,.68,.54,.68,line)
  }
  for(let h of [.884,1.938,2.176,2.454,4.798])box(cx,y+h,z,29.712,.046,.065,steel);
  for(let k=-4;k<4;k++){
   let x=cx+3.675*k;
   brace(s,[x,y+.436,z-.006],[x+3.677,y+2.186,z-.006],.022,line,4);
   if(k%2)box(x,y+2.405,z,.038,4.775,.062,steel)
  }
  const c=canvas(2048,346),red='#911a30';
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=red;
  c.shadowColor='#320908';c.shadowBlur=2.8;c.shadowOffsetX=-2.2;c.shadowOffsetY=3;
  for(let [i,t]of [...'西安电子科技大学'].entries())StoneNames.letter(c,t,83+i*180.9,91,165,166,red,'#58192a',1.41);
  c.font='900 174px "Microsoft YaHei UI","PingFang SC",sans-serif';
  for(let [i,t]of [...'博物馆'].entries())c.fillText(t,1555+i*198,100,181);
  c.font='bold 89px "Times New Roman",serif';
  for(let [i,t]of [...'XIDIAN UNIVERSITY'].entries())c.fillText(t,61+i*81,263,80);
  for(let [i,t]of [...'MUSEUM'].entries())c.fillText(t,1525+i*91,263,91);
  const o=mesh(new T.PlaneGeometry(30.013,4.979),new T.MeshBasicMaterial({map:texture(c),side:T.DoubleSide,alphaTest:.294}),false,false);
  o.position.set(...s.v(cx,y+2.783,z+.116));o.rotation.y=-s.angle
 }
 function fins(s,Y){
  const box=Nantah.facade(s);
  for(let i=0;i<16;i++){
   let center=-17.31+i*2.317;
   if(i!==15){
    box(center+1.159,Y+4.676,-.829,.719,2.42,.302,0xc1a180);
    for(let k=0;k<3;k++)box(center+1.159,Y+3.737+k*.739,-.675,.718,.023,.024,ash)
   }
   for(let k=0;k<2;k++)box(center-.552+k*1.169,Y+.161,.026,.036,.328,.021,steel);
   let u=-17.31+i*2.317,w=i%4===2?1.816:1.786;
   box(u,Y+3.035,-.683,w,6.079,.846,i%3===1?stoneB:stoneA);
   for(let k=1;k<8;k++){
    let y=Y+k*.748;
    box(u,y,-.248,w,.022,.033,0x977b66);
    if(k<5)box(u-.915,y,-.646,.014,.024,.758,ash)
   }
   for(let k=0;k<2;k++){
    let y=Y+.549+k*2.917;
    for(let t=-1;t<=1;t++)box(u,y+.066*t,-.242,w-.049,.022,.025,0xb19982)
   }
   box(u,Y+6.038,-.681,w+.044,.066,.876,0xd8bba0)
  }
  box(.267,Y+.318,.022,41.623,.037,.04,steel)
 }
 function panels(s,x,y,z,w,h,cols,rows){
  let box=Nantah.facade(s);
  s.box(x,y,z-.257,w,h,.508,line);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   let u=x+w*((i+.5)/cols-.5),v=y+h*((j+.5)/rows-.5);
   box(u,v,z,w/cols-.024,h/rows-.022,.043,[0xd8dbdf,ice,0xe5e3e4,0xdbdfe1][(i*7+j*9+Math.floor(i/3))%4])
  }
 }
 function address(s,Y){
  let box=Nantah.facade(s);
  const top=4.136;
  panels(s,-5.723,(Y+top)/2,.104,35.06,Y-top,34,3);
  panels(s,-20.487,(top-.82)/2,.104,5.527,top+.82,5,7);
  screens(s,-4.371,-.14,26.766,top-.173,22,7,true,true,.181);
  s.box(-4.355,-.15,-.269,26.755,.764,.398,line);
  // Recessed glazed entrance with a limestone hood and a dark red marquee.
  for(let u of [9.341,15.475]){
   s.box(u,1.942,-.931,.683,5.326,2.297,0xe6dbce);
   box(u,2.148,.226,.725,4.57,.135,0xefe6d7);
   box(u,4.556,-.827,.572,.048,2.225,0xa79d93)
  }
  for(let side of [-1,1]){
   let x=12.404+side*1.988;
   s.box(x,1.503,-1.98,1.558,3.132,.134,0x476179);
   for(let k of [-1,0,1])box(x+.745*k,1.49,-1.972,.084,3.116,.24,ink);
   for(let h of [.21,1.015,2.722])box(x,h,-1.974,1.568,.088,.236,0x313d43);
   box(x-side*.508,1.003,-1.815,.061,1.883,.107,0xb3c4c6)
  }
  s.box(12.408,3.748,-1.94,5.674,1.317,.259,0x222029);
  box(12.408,4.165,-.964,5.582,.259,2.257,0xddd8cc);
  s.sign('西 安 电 子 科 技 大 学 博 物 馆',12.401,3.81,-1.778,4.094,.349,'#ff5835');
  s.sign('欢 迎 参 观',12.401,3.46,-1.777,1.437,.271,'#fe6547');
  s.box(12.376,(Y+4.13)*.5,.111,6.908,Y-4.13,.941,0xf1e9de);
  s.sign('西安电子科技大学 博物馆',12.366,Y-.843,.625,4.461,.523,'#665849');
  s.sign('XIDIAN  UNIVERSITY    MUSEUM',12.35,Y-1.404,.625,3.938,.312,'#736353');
  screens(s,19.03,-.141,6.523,top+.55,6,8,true,true,-.544);
  panels(s,19.083,(Y+top)*.5,.095,6.737,Y-top,7,3);
  s.box(-.41,.037,-.263,45.646,.104,.252,0xb0aca4)
 }
 function podium(s,Y){
  const box=Nantah.facade(s);
  // The exterior flight climbs parallel to the museum wall, perpendicular
  // to the two wide ceremonial stairs on the round end plazas.
  const t=setAxis(s,32.34,5.493,PI/2);t.base=s.base;
  const step=.462,low=t.stairs(0,.236,8.408,Y,34,step,1.175);
  for(let side of [-1,1]){
   let x=side*4.15;
   brace(t,[x,Y+.894,-.161],[x,low+.927,15.837],.054,steel);
   brace(t,[x,Y+.547,-.16],[x,low+.573,15.836],.038,steel);
   for(let j=0;j<34;j++){
    let h=lerp(Y,low,j/34),z=.236+step*j;
    t.box(x,h+.129,z,.366,.275,.476,ice);
    if(j%3===0)t.post(x,h+.52,z,.057,.938,steel)
   }
  }
  // Wrap the east face of the arena and leave the route through to the
  // bridge on its southern side unobstructed.
  const plinth=(x,z,u,v)=>deckSlab(s,(x+u)*.5,(z+v)*.5,u-x,v-z,Y,.681,chalk);
  plinth(32.31,-4.41,94.5,10.29);
  plinth(32.31,-22.1,51.31,-4.41);
  plinth(81.14,-9.314,94.5,-4.41);
  plinth(22.231,-10.59,32.31,.944);
  plinth(22.231,-20.932,29.136,-10.59);
  plinth(22.231,.94,32.31,1.411);
  plinth(23.872,-37.947,28.521,-20.932);
  // Two dark bands of glass below the stone coping leave a deep doorway in the centre.
  for(let [l,r]of [[32.37,68.401],[77.692,94.416]]){
   screens(s,(l+r)*.5,9.27,r-l,4.925,Math.round((r-l)/1.52),4,false,false,-.403);
   panels(s,(l+r)*.5,(4.421+Y)*.5,10.259,r-l,Y-4.421,Math.round((r-l)/1.213),2);
   for(let i=0;i<=10;i++)box(l+(r-l)*i/10,2.043,9.381,.127,4.882,.241,ink)
  }
  screens(s,73.018,6.612,9.249,5.027,8,2,false,false,-.351);
  panels(s,73.011,(4.43+Y)*.5,10.269,9.412,Y-4.43,9,2);
  for(let u of [69.59,76.41]){
   s.box(u,1.769,8.321,2.355,5.377,3.951,ice);
   panels(s,u,1.96,10.35,2.428,5.023,2,6)
  }
  for(let x of [32.7,93.962])s.box(x,1.911,2.399,.879,6.135,13.97,ice);
  // Fine posts and a slender rail preserve the open silhouette at distance.
  for(let i=0;i<32;i++)s.post(32.51+i*1.972,Y+.511,10.081,.036,1.028,0x8f999e);
  for(let h of [.404,1.038])box(63.418,Y+h,10.084,61.491,.052,.055,0x9ca7ac);
  for(let i=0;i<26;i++)box(32.459+i*2.41,Y+.029,6.728,.035,.015,6.76,0xcdcfd3);
  // Glazed canopies above the eastern service court.
  for(let x of [81.026,86.226,91.426])for(let sign of [-1,1]){
   for(let j=0;j<7;j++){
    let a=j*PI/14, b=(j+1)*PI/14,q=(p,z)=>s.v(x+2.61*sign*Math.sin(p),Y+3.418+1.47*Math.cos(p),z);
    s.tops.quad(q(a,-7.9),q(b,-7.9),q(b,4.381),q(a,4.381),0xeeeede,1,1,s.i)
   }
   for(let z of [-7.75,-1.5,4.336])s.post(x+sign*2.432,Y+1.7,z,.098,3.624,ice)
  }
 }
 function outside(b){
  let s=setAxis(b,45.4,68,-PI/2);
  s.base=-1.124;s.windows=new Batch();
  const Y=b.base+5.9-s.base+.002,top=Y+5.878,box=Nantah.facade(s);
  s.box(-22.993,2.908,-9.414,.519,7.77,18.963,ice);
  s.box(22.051,2.42,-9.414,.516,7.27,18.947,ice);
  s.box(-.582,2.59,-18.703,44.501,7.926,.512,ice);
  s.box(-.515,-.814,-9.092,45.412,1.602,18.447,0xb1b7bd);
  address(s,Y);
  // Roof overhang and clerestory. The training hall continues behind the west return.
  screens(s,-.494,-1.058,44.837,5.794,28,7,false,true,Y-.194);
  s.box(-.544,top-.184,-9.885,44.942,.352,18.472,0xc6c6c3);
  box(-.633,top+.018,-9.519,44.758,.045,17.651,0xe3e2dc);
  for(let i=0;i<2;i++)box(-.484,top+.164,-1.024-17.279*i,45.07,.311,.235,line);
  for(let x of [-22.721,21.921]){
   s.box(x,Y+2.883,-9.881,.311,6.44,17.863,glassA);
   for(let j=0;j<6;j++){
    let z=-4.436-j*2.196;
    box(x,Y+3.017,z,.959,6.074,1.743,j%3?stoneA:stoneB);
    for(let k=1;k<7;k++)box(x,Y+k*.842,z,1.013,.028,1.751,ash)
   }
  }
  // Receding upper service range outside the exhibition, stepped clear of the curved bowl.
  s.box(-3.1,5.734,-18.911,38.111,13.18,.932,0x59636a);
  for(let i=0;i<15;i++)box(-19.623+i*2.3,9.333,-19.328,1.851,5.926,.631,i%2?stoneA:stoneB);
  const roof=setAxis(s,0,0);roof.base=s.base;
  roof.block(11.822,-30.31,14.391,22.7,-1.81,13.828,3,0x93a2ad,ice,2);
  for(let i=0;i<9;i++)box(18.966,Y+2.95,-21.531-i*2.369,1.069,5.996,1.817,i%2?stoneA:stoneB);
  for(let j=0;j<3;j++){
   let x=9.341+3.731*j;
   box(x,top+.354,-27.11,2.425,1.071,4.084,0x9ea4a4);
   for(let i=0;i<6;i++)box(x,top+.901,-28.67+i*.647,2.249,.085,.082,0x5c6467)
  }
  fins(s,Y);plaque(s,top);podium(s,Y);glazing(s.windows);exhibition(s,Y);
 }
 function pavement(k,b){
  let m=k.siteAt(b,45.4,68,-PI/2);
  k.pavement(m,44.34,6.867,148.121,15.401,0xd6d5d5,.098);
  k.pavement(m,35.56,21.476,140.21,5.752,0xe3dfd5,.094);
  for(let i=0;i<21;i++){
   let x=-22.362+i*7.033;
   k.pavement(m,x,12.174,.206,4.356,0x989698,.115);
   if(i%2===0&&i>7)k.lamp(m,x,21.772,6.786)
  }
  for(let x of [-28.2,24.6,37.122,54.816]){
   k.planter(m,x,25.206,8.432,1.841,.357);
   k.garden.bed(m,x,25.206,8.155,1.636,.634,'hedge',0x628044,.334);
   k.garden.bed(m,x,25.206,7.741,1.432,.347,'bloom',[0xec9541,0xfcc157],.87)
  }
 }
 function exhibition(s,Y){XidianGallery.inside(s,Y)}
 return {outside,clear,pavement}
})();
