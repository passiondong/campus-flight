'use strict';
// NUS Engineering Drive. E5 drop-off and the sheltered connection to E4.
// Photographic references: NERI route, NUS CDE self-guided walk and AR43.
// Ground levels, the accessible slope and lobby furnishings are estimates.
const EngineeringWay=(()=>{
 const ivory=0xf0efea,steel=0x68777a,bronze=0x776646,ink=0x2d393a,ochre=0xe6ae26,navy=0x18334c,finish=0xddd9cf;
 const plaza=-.736,deck=.61;
 class Lobby extends RoomKit{
  constructor(s,title,bound=151,x=0,z=0,y=0){
   super(s,title,bound);this.print=new E4Letters(this.root);
   this.s=s;this.mx=x;this.mz=z;this.levelY=y;
   for(const ctx of this.shades)ctx.translate(-x,-z)
  }
  floor(x,z,w,d,y,depth=.207,col=0xbdb8ac,type='floor'){
   this.part(type,x,y-depth*.5,z,w,depth,d,col);
   this.hit(x,y-depth,z,w,depth,d,true)
  }
  wall(x,z,w,d,y,h,c,type='stone'){
   this.part(type,x,y+h*.5,z,w,h,d,c);
   this.hit(x,y,z,w,h,d);
   if(y<2.1)this.shade(x,y,z,w,d,.54,.543)
  }
  panel(x,z,w,d,y,h,c,type='stone'){
   this.part(type,x,y+h*.5,z,w,h,d,c)
  }
  buttonSign(text,sub,x,y,z,w=2.21,h=.54,rot=0){
   this.box(x,y,z,w+.044,h+.036,.104,navy,rot);
   this.print.sign(text,x+.057*Math.sin(rot),y,z+.057*Math.cos(rot),w,h,rot,'#162f49','#fffce7',sub)
  }
  surface(k){
   const m=super.surface(k);
   if(k!=='glass'&&k!=='lamp'){
    // All spaces with the same lighting recipe use one program. Keep
    // their local AO maps and metre origins in per-material uniforms.
    const base=m.onBeforeCompile;
    const finish=['round','stone','metal'].includes(k)?'solid':k;
    m.customProgramCacheKey=()=> 'engineeringRoom6-'+finish+'-'+(this.recipe?.()||'porch');
    m.onBeforeCompile=shader=>{
     base(shader);
     shader.uniforms.cdeOrigin={value:new V(this.mx,this.levelY,this.mz)};
     shader.fragmentShader='uniform vec3 cdeOrigin;\n'+shader.fragmentShader
    }
   }
   return m
  }
  grain(k){
   if(k!=='soffit'&&k!=='pavers'&&k!=='brickface'&&k!=='lobbytile'&&k!=='tile')return super.grain(k);
   const face=k==='brickface',brick=k==='pavers'||face,ceiling=k==='soffit';
   const n=face?'vec2(.256,.092)':brick?'vec2(.219,.111)':ceiling?'vec2(.627,.627)':k==='tile'?'vec2(.583,.583)':'vec2(.307,.307)';
   return `
    vec2 tile=${face?'vec2(roomPos.z+roomPos.x,roomPos.y)':'roomPos.xz'}/${n};
    ${brick?'tile.x+=.5*mod(floor(tile.y),2.);':''}
    vec2 aa=fwidth(tile)+.0001;
    vec2 line=abs(fract(tile+.5)-.5);
    vec2 grout=(1.-smoothstep(vec2(0.),vec2(${brick?'.032':'.006'})+aa*.741,line))*min(vec2(1.),.354/aa);
    float chip=fract(sin(dot(floor(tile),vec2(41.14,26.709)))*1564.927);
    float rubble=texture2D(roomSurface,vec2(roomPos.x+roomPos.y,roomPos.z+roomPos.y)*.447).r;
    diffuseColor.rgb*=(${brick?'.788+chip*.221+rubble*.437':'.928+chip*.046+rubble*.194'});
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${brick?'.414,.36,.312':ceiling?'.029,.022,.015':'.48,.44,.414'}),${brick?'.712':'.519'}*max(grout.x,grout.y));
   `
  }
  illuminate(k){
   return `
    vec2 d=roomPos.xz-cdeOrigin.xz;
    vec2 uvShade=.5+vec2(d.x/51.2,-d.y/102.4);
    float falloff=smoothstep(.0,.036,min(min(uvShade.x,uvShade.y),min(1.-uvShade.x,1.-uvShade.y)));
    float AO=1.-(1.-texture2D(shadeLow,uvShade).r)*falloff*(1.-smoothstep(-.12,.276,roomPos.y-cdeOrigin.y));
    vec2 grid=cos(roomPos.xz*vec2(1.517,1.593));
    float pools=.5+.5*grid.x*grid.y;
    float ceiling=smoothstep(2.34,3.24,roomPos.y-cdeOrigin.y);
    vec3 ambient=mix(vec3(.423,.442,.473),vec3(.501,.363,.217),insideGold);
    ambient=mix(ambient,vec3(.096,.076,.064),insideNight);
    ambient+=vec3(.32,.222,.087)*(.24+.312*ceiling+.61*insideNight)*(.38+.62*pools);
    outgoingLight=(outgoingLight*.771+diffuseColor.rgb*ambient)*(.25+.75*AO);
   `
  }
  finish(){this.print.finish();super.finish()}
 }
 function hall(s){
  const r=new Lobby(s,'E5 · Covered arrival',154,11.79,42.08,plaza);
  const Y=plaza,high=2.876;
  // The upper wings are carried over the turn-around. In particular the
  // perimeter of the roof is neither a wall nor a full-height glass box.
  const roof=[[.281,38.029],[.019,58.858],[76.829,59.78],[112.21,59.73],[111.992,41.348],[34.876,40.984],[35.082,37.974]];
  const top=high+8.08;
  s.mass(roof,high,8.08,2,0xcbd4d3,0xc2c5c1,2);
  // The long E5 through path is mapped at ground level. Leave the
  // junction by the information desk and the east bridge access open.
  s.block(64.58,50.217,94.692,18.238,-6.4,Y+6.376,0,0xb1ae9e,0xb1b3ad);
  const section=(a,b,c,d)=>s.block((a+b)/2,(c+d)/2,b-a,d-c,Y,high-Y,1,0xabc0bc,0xc1c3b9,2);
  section(17.234,23.618,41.098,42.051);section(17.234,23.612,46.632,59.336);
  section(28.17,111.926,41.098,48.441);
  section(27.561,102.384,53.826,59.336);
  section(107.929,111.926,53.826,59.336);
  s.block(27.178,39.832,16.658,3.6,-6.4,high+6.4,1,0xe1dfd4,0xcac8c1,1);
  s.block(13.176,55.989,8.273,6.161,-4.181,high+4.181,0,0xa8a49c,0xadafa8);
  const stone=(x,y,z,w,h,d,col=ivory,a=0)=>s.f.box(...s.v(x,y,z),w,h,d,col,-s.angle-a);
  // Continuous pale concrete brows and deep dark transoms, in three
  // segments set back to the kink at the rear facade.
  for(let j=0;j<roof.length;j++){
   const A=roof[j],B=roof[(j+1)%roof.length],dx=B[0]-A[0],dz=B[1]-A[1];
   const L=Math.hypot(dx,dz),theta=Math.atan2(dz,dx),n=Math.max(1,Math.round(L/7)),span=L/n;
   const edge=(u,y,p,w,h,d,c)=>stone(A[0]+(u*dx-p*dz)/L,y,A[1]+(u*dz+p*dx)/L,w,h,d,c,theta);
   for(let level=0;level<=2;level++){
    const y=high+4.04*level;
    edge(.5*L,y-.133,.038,L+.36,.675,.823,0xefeee8);
    edge(.5*L,y-.376,.46,L+.245,.143,.078,0xccc8bd);
    if(level===2)break;
    edge(L/2,y+.533,.09,L+.256,.812,.317,0xdddcd5);
    edge(.5*L,y+3.353,.069,L+.153,.554,.289,0xdddcd7);
    edge(.5*L,y+.961,.25,L+.226,.116,.567,0xa3a399);
    edge(.5*L,y+2.561,.17,L+.226,.091,.362,0x576668);
    for(let k=0;k<n;k++){
     const u=k*span;
     edge(u,y+1.735,.212,.388,4.071,.661,ivory);
     for(let i=1;i<4;i++)edge(u+span*i/4,y+2.006,.076,.076,2.101,.213,0x405255)
    }
   }
  }
  for(let side of [-1,1]){
   const z=side>0?59.128:41.038;
   for(let j=0;j<14;j++){
    const x=17.449+j*6.754;
    if(x<34&&side<0||j===13&&side>0)continue;
    stone(x,Y+.33,z,6.743,.996,.466,0xc5c1b5);
    stone(x,Y+1.032,z,6.744,.154,.62,0x959694);
    stone(x,Y+2.614,z,6.735,.096,.651,ink);
    stone(x,Y+3.211,z,6.743,.823,.587,ivory);
    for(let i=0;i<4;i++)stone(x+(i-2)*1.687,Y+1.872,z,.064,2.234,.647,steel);
    s.box(x-2.914,-1.32,z,.427,8.003,.741,ivory)
   }
  }
  for(let j=0;j<6;j++)roofUnit(s,10.239+j*17.366,54.761,top+.241);
  for(let j=0;j<9;j++){
   const x=38.323+j*7.792;
   s.box(x,top+.441,44.482,4.623,.806,1.771,0x959e9b);
   for(let k=0;k<4;k++)stone(x,top+.218+k*.128,45.378,4.431,.057,.115,0x566065)
  }
  // Lower hall, concierge counter, brick return and open east passage.
  r.floor(8.182,43.534,17.86,10.96,Y,.242,0x726056,'lobbytile');
  r.floor(4.154,49.206,9.713,.544,Y,.303,0x776455,'lobbytile');
  r.panel(8.614,48.576,17.21,20.666,2.407,.238,ochre,'soffit');
  r.panel(7.873,54.161,16.554,10.543,2.612,.268,ivory);
  for(let z of [38.27,48.973,58.99]){
   r.panel(8.657,z,17.768,.256,2.201,.473,0xe4ae29);
   r.panel(8.613,z+.147,17.768,.046,2.207,.038,0x9a7827)
  }
  for(let x of [.696,8.672,16.87]){
   for(let z of [38.713,48.613,58.434]){
    if(z>58&&x<8)continue;
    r.wall(x,z,.617,.74,-3.25,6.174,ivory);
    r.panel(x,z,.716,.836,2.136,.511,0xe7e4dd);
    r.panel(x,z,.668,.798,Y,.183,0x9d9489)
   }
  }
  // Large street-side recessed kiosk and contrasting warm brick base.
  r.wall(13.134,52.111,8.6,11.601,Y,3.218,ivory);
  r.panel(13.687,59.237,8.792,.305,-3.714,4.1,0xc4815e,'brickface');
  r.panel(13.612,59.111,9.116,.584,.376,.113,0xe7e4dc);
  r.panel(13.698,59.041,9.31,.712,.49,1.328,0x354651,'metal');
  r.panel(13.718,59.392,9.21,.038,.526,1.221,0x6c8b91,'glass');
  for(let j=0;j<=6;j++)r.panel(9.278+1.475*j,59.467,.046,.194,.456,1.336,0xd1ccc2);
  r.panel(13.488,59.055,9.757,.862,1.722,1.507,ivory);
  r.label('E5',10.618,2.186,59.513,1.358,.861,0,'#8e703e',null,'','Arial');
  for(let i=0;i<2;i++){
   r.panel(8.742,47.82+i*3.716,.326,3.476,Y+.799,1.496,ink,'metal');
   r.panel(8.569,47.82+i*3.716,.037,3.441,Y+.803,1.413,0x739393,'glass');
   r.panel(8.522,47.82+i*3.716,.596,3.558,Y+.826,.076,0x736a5c);
   r.panel(8.424,47.82+i*3.716,.111,.094,Y+.844,1.403,0xa3aaa2)
  }
  r.buttonSign('INFORMATION','E5   /   工程学院',8.54,1.899,46.898,1.051,.409,-PI*.5);
  // Louvered panels, a shaded bench and a planted bay between the two halls.
  r.wall(4.507,39.716,8.347,3.411,Y,3.214,0xb7b9af);
  for(let x of [1.936,4.463,6.989]){
   r.panel(x,41.488,2.151,.16,Y+.151,2.729,ink);
   for(let j=0;j<24;j++)r.part('metal',x,Y+.216+j*.11,41.578,2.082,.068,.07,0x8e958f,0,-.392)
  }
  for(let x of [1.737,5.898]){
   r.round(x,Y+.199,42.549,.131,.441,ink);
   r.part('metal',x,Y+.43,42.549,2.824,.13,.761,0x5c496b);
   r.part('metal',x,Y+.591,42.213,2.82,.441,.13,0x534462);
   r.hit(x,Y,42.549,2.844,.643,.751);
   r.shade(x,Y,42.551,2.93,.945)
  }
  for(let j=0;j<4;j++)for(let k=0;k<4;k++){
   if(k>1&&j>1)continue;
   const x=1.643+j*3.762,z=40.443+k*4.538;
   r.box(x,2.367,z,.621,.085,.631,0x857e6c);
   r.lamp(x,2.322,z,.52,.024,.527,0xfff5d1);
   r.round(x+1.311,2.367,z+.721,.084,.122,ivory)
  }
  r.buttonSign('E4  ·  E-CUBES  →','↑    COURT      /      ENGINEERING 4',7.26,1.87,44.774,2.701,.46);
  r.buttonSign('←  E4    ·    GALLERY','ENGINEERING  4   /   自习区',13.15,1.914,45.786,2.255,.44,PI*.5);
  r.buttonSign('E5','',9.302,4.31,37.31,3.03,1.471,PI);
  r.box(9.302,4.31,37.408,3.314,1.67,.276,navy);
  r.action(8.494,Y,45.647,2.22,'查看路线 · E4 办公室',()=>EngineeringWalk.start('e5',true),.12,.377);
  driveway(s,r);r.finish();
  KentLink.gallery(s,Lobby,plaza)
 }
 function driveway(s,r){
  const x=5.104,z=49.382,dx=3.241,Y=plaza,edge=0xd5d0c7;
  const arch=(u,k)=>z+.396*k-.298*((u-x)/dx)**2;
  const point=(u,v,h)=>s.v(u,h,v);
  const ground=(u,v)=>height(...s.pt(u,v))-s.base;
  const levels=[Y,Y-.158,Y-.316,Y-.474,Y-.632,Y-.79,Y-.948];
  const col=[0x735b4f,0x766357,0x887467];
  for(let j=0;j<18;j++){
   const a=x+dx*(j/9-1),b=a+dx/9;
   for(let k=0;k<6;k++){
    const h=levels[k],v=arch(a,k),w=arch(b,k),V=arch(a,k+1),W=arch(b,k+1);
    walkPlate(s,[[a,v],[b,w],[b,W],[a,V]],h-.207,h,col[(j+k)%3],col[(18-j+k)%3]||col[0],ink);
    for(const d of [0,.183])s.f.bar(s.pt(a+d,V-.179),s.pt(a+d,v+.007),s.base+h+.004,.008,.006,edge);
    const limit=k===0||k===5;
    s.f.bar(s.pt(a,V-.039),s.pt(b,W-.039),s.base+h+.008,limit?.067:.032,.012,limit?0xe7bc58:0xcab9a3)
   }
   const t0=arch(a,6),t1=arch(b,6);
   for(let k=0;k<9;k++){
    const q=(u,v,t)=>point(u,v,lerp(levels[6],ground(u,v)+.108,t));
    const f=k/9,g=(k+1)/9;
    const A=q(a,t0+3.64*f,f),B=q(b,t1+3.64*f,f),C=q(b,t1+3.64*g,g),D=q(a,t0+3.64*g,g);
    s.tops.quad(A,B,C,D,(k+j)%4?0x9e6c5c:0xb77e67,1,1,s.i)
   }
   // Follow both the curve and the changing crossfall of the apron.
   // The grate, mortar joints and safety strip are part of the existing
   // paving batch. They don't introduce collision lips on the slope.
   const tile=(u,t,d=0)=>{
    const v=arch(u,6)+3.64*t;
    return point(u,v,lerp(levels[6],ground(u,v)+.108,t)+.013+d)
   };
   const inlay=(u,v,m,n,c,d)=>s.tops.quad(tile(u,m,d),tile(v,m,d),tile(v,n,d),tile(u,n,d),c,1,1,s.i);
   inlay(a,b,.086,.152,0xc7994d,0);
   for(let i=0;i<3;i++){
    const u=a+.036+i*.12;
    for(let v of [.102,.134])inlay(u,u+.054,v,v+.012,0xeec779,.008)
   }
   inlay(a,b,.922,.976,0x49494a,.004);
   for(let i=0;i<4;i++){
    const u=a+.013+i*.09;
    inlay(u,u+.027,.926,.972,0x89877d,.011)
   }
   inlay(a,b,.981,1,0xdacbb4,.002);
   for(let i=2;i<9;i++)inlay(a,b,i/9,i/9+.0024,0x715045,0);
   inlay(a,a+.009,.16,.914,0x705248,0);
   addShape([[a,t0],[b,t1],[b,t1+3.693],[a,t0+3.693]].map(q=>s.pt(...q)),s.base-3.001,s.base+Y,(u,v)=>{
    const [x0,z0]=E4Block.loc(u,v),t=clamp((z0-arch(x0,6))/3.64,0,1);
    return s.base+lerp(levels[6],ground(x0,z0)+.108,t)
   })
  }
  for(const side of [-1,1]){
   const v=x+dx*side;
   r.wall(v+.307*side,50.363,.578,2.812,-2.662,1.92,finish);
   const at=(d,h)=>[v+.12*side,Y+h,49.055+d];
   for(let q of [.099,.962])brace(s,at(0,q),at(2.456,q),q>.5?.045:.029,steel);
   for(let j=0;j<=16;j++)r.round(v+.12*side,Y+.487,49.055+.1535*j,j%8===0?.028:.014,.944,steel);
   r.hit(v+.121*side,Y,50.31,.124,.976,2.63)
  }
  const bed=courtNursery(s);
  for(let i=0;i<22;i++){
   const u=9.957+i*.537,v=60.533+.28*Math.sin(i*1.916);
   const y=ground(u,v);
   bed.shrub(u,y+.429,v,.715,.618+.07*(i%3),.589,[0x36653c,0x6b8b43,0x437046][i%3],i)
  }
  for(let i=0;i<6;i++){
   const x=9.712+i*1.405,z=61.244;
   SlopeGarden.tuft(s,x,ground(x,z)-.02,z,1.35,1.64,i%2)
  }
  bed.bind();
  r.panel(8.793,56.484,.332,6.07,-2.823,3.357,0x9e553b,'brickface');
  r.panel(8.747,56.557,.458,6.219,.494,.141,ivory);
  r.panel(8.781,56.557,.386,6.138,.616,1.078,0x3e535b,'metal');
  r.panel(8.757,56.578,.516,6.314,1.674,1.089,ivory)
 }
 function ramp(t,x){
  const a=18.642,b=38.384,w=3.11,L=b-a;
  const end=plaza,side=0xa7a49b,roof=3.258;
  const surface=v=>lerp(deck,end,clamp((v-a)/L,0,1));
  const r=new Lobby(t,'Engineering · E5 to E4',117,x,27.67,0);
  const edge=(k,v,d=0)=>t.v(x+k*w*.5,surface(v)+d,v);
  const p=[t.pt(x-w/2,a),t.pt(x+w/2,a),t.pt(x+w/2,b),t.pt(x-w/2,b)];
  addShape(p,t.base+end-.64,t.base+deck,(u,v)=>t.base+surface(E4Block.loc(u,v)[1]));
  const A=Math.atan2(deck-end,L);
  r.part('lobbytile',x,(deck+end)/2-.117,(a+b)*.5,w,.232,Math.hypot(L,deck-end),0x876e5b,0,A);
  r.part('soffit',x,roof-.499,(a+b)*.5,w+.334,.141,L+.168,0xefbb38,0,.043);
  for(let j=0;j<5;j++){
   const z=20.416+j*3.684,h=roof-.577-(z-28.51)*.043;
   r.part('metal',x,h,z,.647,.07,.687,0xece9dd,0,.043);
   r.part('lamp',x,h-.039,z,.551,.028,.556,0xfff8db,0,.043)
  }
  for(let i of [-1,1]){
   const u=x+i*w*.5;
   t.tops.quad(edge(i,a),edge(i,b),edge(i,b,-.407),edge(i,a,-.407),side,1,1,t.i);
   for(let j=0;j<=8;j++){
    const z=lerp(a,b,j/8),h=surface(z),cap=roof-.5-(z-28.51)*.043;
    r.panel(u,z,.158,.165,h,.941,steel);
    if(j%2===0){
     const low=height(...t.pt(u,z))-t.base-.086;
     r.panel(u,z,.293,.356,low,cap-low,ivory)
    }
   }
   if(i>0){
    r.part('stone',u,((deck+end)/2)+.455,(a+b)*.5,.229,1.011,Math.hypot(L,deck-end),ivory,0,A);
    r.part('stone',u,((deck+end)/2)+.971,(a+b)*.5,.267,.074,Math.hypot(L,deck-end),0xcecbc1,0,A);
   }else for(let h of [.099,.491,.964])brace(t,[u,deck+h,a],[u,end+h,b],h>.9?.04:.024,steel);
   for(let j=0;j<18;j++){
    const z=lerp(a,b,j/18),Z=lerp(a,b,(j+1)/18);
    const strip=[[u-.115,z],[u+.115,z],[u+.115,Z],[u-.115,Z]].map(q=>t.pt(...q));
    addShape(strip,t.base+surface(Z)-.16,t.base+surface(z)+1.026)
   }
  }
  r.buttonSign('←   E4   ·   LEVEL 4','E-CUBES    /    LIFTS    /    ARISE & SHINE',x,2.991,19.812,2.842,.48);
  r.buttonSign('↑  E5   /   DROP-OFF','ENGINEERING DRIVE 2',x,2.98,19.654,2.743,.466,PI);
  r.finish()
 }
 return {hall,ramp,Lobby}
})();
