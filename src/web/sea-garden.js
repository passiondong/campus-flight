'use strict';
// Sea Building roof deck. The ground pattern, pergola, round rain cover,
// blockwork planters and skyline follow the Computing tour's roof view.
// The position of the extra access stair is chosen for the game.
const SeaGarden=(()=>{
 const {shellBox:box,axis}=ArtsLink;
 const M=12.887,F=8.63,R=17.325;
 const X=40.542,Z=-4.673,z0=-.376,z1=-8.972,w=3.292;
 const white=0xe3e5e1,zinc=0xa1a8ab,steel=0x656f74,iron=0x46555b,drop=0x344247,
  paint=0xd5d6ce,cement=0xa3a6a4,gold=0xc5a575,shade=0x515969;
 function cut(){return [[X-w/2,z1],[X+w/2,z1],[X+w/2,z0],[X-w/2,z0]]}
 function paving(r,rings){
  // The floor and stair voids have the exact same polygon. A repeated
  // surface keeps thousands of subtly different tiles in a single draw.
  const c=canvas(512),k=16,samples=['#9d9faa','#c0c0bd','#dedbcc','#c0c1bf','#dfded6','#a8abb2','#e1ded7','#818694','#d9d8d3','#b1b2bb'];
  c.fillStyle='#7f8083';c.fillRect(0,0,512,512);
  for(let i=0;i<32;i++)for(let j=0;j<32;j++){
   let a=r.rand(),n=Math.floor(a*samples.length);
   c.fillStyle=samples[n];c.fillRect(i*k,j*k,15.7,15.7);
   c.fillStyle='#ede9db30';c.fillRect(i*k,j*k,15.5,.84)
  }
  const flat=rings.flat(),ps=rings.map(a=>a.map(p=>new T.Vector2(...p)));
  const geom=new T.BufferGeometry(),pos=[],uv=[];
  for(let ids of T.ShapeUtils.triangulateShape(ps[0],ps.slice(1)))for(let i of ids.reverse()){
   const [x,z]=flat[i];
   pos.push(x,R+.019,z);
   uv.push((x*.846+z*.533)/16.9,(z*.846-x*.533)/16.9)
  }
  geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.computeVertexNormals();
  const tile=new T.Mesh(geom,new T.MeshLambertMaterial({map:texture(c,true),side:T.DoubleSide,color:0xf7f6ee}));
  tile.name='COM3 · roof pavers';tile.receiveShadow=true;r.root.add(tile);
  for(let j of [2.32,-12.46])for(let i=0;i<3;i++)r.box(25.258,R+.026,j+.032*i,39.032,.005,.012,0x747b7c)
 }
 function gardenStair(s,r){
  EducationCentre.steps(r,X,z0,X,z1,M,R,3.273,27,true,0xbcc1be);
  // Solid cheeks on three sides above the garden level.
  for(let k of [-1,1]){
   s.box(X+k*1.739,R+.588,Z,.241,1.164,8.922,0x817f76);
   box(s,X+k*1.739,R+1.181,Z,.267,.074,9.039,steel);
   r.beam([X+k*1.537,M-.023,z0],[X+k*1.537,R-.014,z1],.249,steel);
   for(let j=0;j<27;j++){
    let t=(j+.083)/27,x=X+1.566*k,z=lerp(z0,z1,t),y=lerp(M,R,t);
    r.box(x,y+.541,z,.028,.956,.026,zinc)
   }
   r.wall(X+1.812*k,Z,.279,9.096,M,R-M,0xc9ccc5);
   r.box(X+1.624*k,M+1.811,Z,.063,3.396,8.548,0xb7bdbb)
  }
  s.box(X,R+.591,z0+.091,3.565,1.17,.195,0x82817b);
  box(s,X,R+1.185,z0+.094,3.626,.056,.244,steel);
  r.wall(X,z1-.114,3.661,.226,M,R-M,0xb3b8b6);
  // Cantilevered aqua glass on a column ring. Radial gutters alternate
  // with the spokes of the shallow cap.
  const edge=6.652,h=R+3.461;
  roundSkylight(s,X,Z,edge,h,.512,32,0x8cd3d4);
  s.band(X,Z,edge,edge,h-.174,h+.061,0x66878c,64);
  s.band(X,Z,edge-.221,edge+.037,h-.181,h-.181,zinc,64);
  s.band(X,Z,edge-.422,edge-.41,h-.129,h-.049,0x607e83,64);
  for(let j=0;j<16;j++){
   const a=j*PI/8,u=X+Math.cos(a)*edge,v=Z+Math.sin(a)*edge;
   r.beam([X,h+.424,Z],[u,h-.062,v],j%2?.071:.129,0x657e7f)
  }
  for(let k of [-1,1]){
   for(let f of [-1,1]){
    const u=X+2.072*k,v=Z+3.719*f;
    s.post(u,R+1.821,v,.108,3.688,0x768787);r.hit(u,R,v,.197,3.494,.195);
    r.beam([u,h-.414,v],[u+.936*k,h+.032,v+.347*f],.068,steel)
   }
   box(s,X+2.076*k,h-.019,Z,.161,.236,10.774,steel);
   r.lamp(X+2.072*k,h-.144,Z,.086,.044,7.782,0xe9f5ea)
  }
  r.buttonSign('L2     ↓','COM 3     /     LIFT    &    STUDY',X,h-.574,z1-.643,2.309,.546,PI);
  r.buttonSign('ROOF    ↑','GARDEN     /     OUTDOOR   SEATING',X,M+3.079,z0+.131,3.378,.631);
  for(let k of [-1,1]){
   r.box(X+k*.767,h-.223,z1-.646,.042,.797,.042,steel);
   r.box(X+k*1.227,M+3.523,z0+.138,.047,.758,.042,steel)
  }
 }
 function pergola(s,r){
  // Alternating clear slots and blades above the bistro tables.
  const x=26.135,z=-17.129,w=15.286,d=7.982,h=R+3.619;
  for(let k of [-1,1]){
   for(let i=0;i<4;i++){
    const u=x+(i-1.5)*w/3,v=z+d*k/2;
    box(s,u,R+1.853,v,.117,3.661,.117,0x858f95);
    r.hit(u,R,v,.119,3.788,.121);r.box(u,R+.147,v,.173,.226,.172,steel);
    if(k>0)box(s,u,h-.062,z,.142,.153,d+.137,steel);
    if(k===1&&i!==3)r.lamp(u+2.52,h-.123,v,3.668,.048,.069)
   }
   box(s,x,h,vOf(k),w+.179,.164,.138,0x626c74)
  }
  function vOf(k){return z+d*k/2}
  for(let i=0;i<96;i++){
   const u=x-.5*w+w*i/95;
   box(s,u,h+.134,z,.071,.21,d+.591,i%2?0xa9b1b5:0xc4cccf);
   box(s,u,R+1.72,z-d*.5-.185,.065,3.415,.113,0x596667)
  }
  r.deck=R;
  r.wall(x,z-d*.5-.518,w+.11,.496,R,3.673,0x505c55);
  for(let [j,u]of [21.076,26.282,31.312].entries()){
   r.round(u,R+.052,z,.316,.065,white);
   r.round(u,R+.385,z,.068,.686,white);
   r.round(u,R+.736,z,.619,.08,white);r.hit(u,R,z,1.175,.779,1.163);
   for(let [i,[a,c]]of [[-1.599,j===1?0x637aac:0xe2e1df],[1.609,j===1?0xbd481f:0xd8d9d5],[PI-.133,white]].entries()){
    const m=u-.947*Math.sin(a),v=z+.977*Math.cos(a);
    r.chair(m,v,a,c);r.hit(m,R,v,.496,.968,.49,false,a);
    r.part('back',m-.252*Math.sin(a),R+.724,v+.252*Math.cos(a),.958,.838,1,c,-a);
    if(!i&&!j){
     r.npcAt('searoof',m,R,v,a,'hiker','Lea','在花架下读书的同学','reading');
     Object.assign(r.npc.at(-1),{seated:true,shadowHeight:.028,desk:'book',deskTop:.791,bookZ:.552});
     KentReading.openBook(r,u+.381,R+.78,z,1)
    }else r.action(m,R,v,1.312,'在花架下小坐',()=>Venues.sit(r.v(m,R+1.254,v),r.site.angle+a),.113,.147)
   }
   EducationCentre.cup(r,u-.166,R+.785,z+.274)
  }
  r.deck=F
 }
 function green(s,r){
  const n=courtNursery(s),trees=[];
  let seed=5376;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const col=[0x55773d,0x678c46,0x708139,0x497032,0x4c783d,0x769f4c];
  function bed(x,z,b,d,e,t=0){
   const ring=EducationCentre.arc(x,z,b/2,d/2,Math.min(e,(Math.min(b,d)-.02)/2),5),lip=edgeOffset(ring,-.097);
   s.belt(ring,ring,R+.016,R+.642,0x8e9390);
   s.belt(ring,lip,R+.642,R+.643,0xcbccc4);
   s.belt(lip,lip,R+.527,R+.643,0x737c6b);
   s.cap(lip,R+.539,0x4f582c);
   addShape(ring.map(p=>s.pt(...p)),s.base+R,s.base+R+.641);
   if(t)trees.push([x,z,t,Math.min(t*.495,3.68),rand()>.5?1:-1,R+.623,rand()*tau,true]);
   const count=Math.ceil(b*d*.72),p=segments(ring.concat([ring[0]]));
   for(let j=0;j<count;j++){
    let u=x+(rand()-.5)*(b-.67),v=z+(rand()-.5)*(d-.69);
    let f=.419+rand()*.492;
    n.shrub(u,R+.699+rand()*.163,v,f,.357+rand()*.486,.618*f,col[j%6],rand()*tau)
   }
   for(let a=.32;a<p.length;a+=.419){
    const [u,v,h]=p.at(a);
    n.shrub(lerp(u,x,.156),R+.68,lerp(v,z,.16),.248+rand()*.151,.186+rand()*.295,.244,col[a%.838>.404?5:1],h)
   }
   for(let j=0;j<Math.max(2,Math.round(p.length/4.236));j++){
    let [u,v,h]=p.at((j+.18)*4.236%p.length);
    r.box(u,R+.333,v,.23,.169,.081,0x49535a,-h);
    r.part('lamp',u,R+.348,v,.149,.04,.084,0xf9e2a7,-h)
   }
  }
  // Low broad planting beds flanking the shade structure, with loose
  // groups of trees at the turns and sizeable views over the valley.
  bed(16.865,-17.44,2.736,9.171,1.024);
  bed(35.83,-17.733,3.114,9.491,1.257);
  for(let i=0;i<30;i++){
   let u=18.828+i*.517;
   n.shrub(u,R+1.02,-20.865,.651,.989+.536*rand(),.433,col[i%6]);
   n.shrub(u,R+2.452,-21.003,.512,.989*rand()+.34,.377,col[(i+1)%6])
  }
  bed(44.938,-7.497,4.534,7.638,1.896,5.866);
  bed(45.347,2.266,4.616,8.361,2.12,4.739);
  bed(35.641,1.542,5.166,7.676,2.519,6.083);
  bed(24.269,3.554,14.518,3.641,1.57);
  bed(12.091,4.58,6.866,6.729,3.229,6.277);
  bed(.962,-20.938,11.121,7.524,3.329,6.328);
  bed(4.966,-8.558,4.671,8.7,2.218,4.937);
  bed(-12.237,-9.883,4.491,11.113,2.142,5.368);
  bed(-7.885,3.547,14.316,4.498,2.193,6.347);
  bed(-16.916,9.298,6.841,6.011,3.003,5.526);
  bed(-26.142,12.063,5.111,4.827,2.404);
  bed(-27.841,25.492,4.248,4.137,2.066);
  bed(-24.24,19.328,4.107,4.024,1.966);
  bed(-30.097,18.761,4.592,4.143,2.055);
  bed(-43.98,16.138,9.821,6.369,2.553,5.171);
  bed(-47.247,29.984,2.796,7.631,1.163);
  bed(-33.439,40.637,10.884,4.453,2.183);
  bed(-44.291,46.571,11.296,4.095,1.98,4.649);
  for(let [x,z]of [[18.349,-12.498],[34.349,-12.163],[42.71,-11.207],[37.84,4.839],[3.871,-3.948],[-11.537,-3.747],[-37.954,19.136],[-38.928,42.613]]){
   r.round(x,R+1.822,z,.057,3.654,iron);r.hit(x,R,z,.103,3.739,.108);
   r.round(x,R+3.707,z,.282,.084,0x41494b);
   r.lamp(x,R+3.642,z,.309,.068,.327,0xffeece)
  }
  n.bind(316);RainTree.stand(s,trees)
 }
 function screen(s,r){
  // Silver plant screens from the overhead photograph. Leave the deck
  // between the two light wells open.
  for(const [x,z,w,d]of [[-14.956,-28.882,12.83,9.432],[43.119,-18.99,9.531,6.862],[-44.387,40.529,11.978,5.133]]){
   const h=3.086;
   s.box(x,R+h/2,z,w,h,d,0xb4b3a9);
   box(s,x,R+h+.047,z,w+.246,.161,d+.252,0xcdccc6);
   for(let k of [-1,1]){
    const u=x+k*w*.23;
    box(s,u,R+h+.447,z,w*.389,.834,d*.753,0xd6d5cb);
    box(s,u,R+h+.871,z,w*.341,.069,d*.658,0x575e62);
    for(let j=-7;j<=7;j++)box(s,u,R+h+.909,z+d*.041*j,w*.341,.046,.101,0x939b9d);
    for(let j=0;j<17;j++)box(s,u,R+.557+j*.124,z+k*(d/2+.04),w*.339,.067,.152,steel)
   }
  }
 }
 function build(s,r,rings){
  paving(r,rings);gardenStair(s,r);pergola(s,r);green(s,r);screen(s,r)
 }
 return {build,cut}
})();
