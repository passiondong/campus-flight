'use strict';
// Jiulonghu entrance paving. The road network remains the source of all
// traffic routing. Short paths meet the road edge or a paved sidewalk.
// Distances and paving courses are estimated from the campus map, roof
// outlines and the public photographs listed with the model.
const SEUEntries=(()=>{
 const tile=0xdad7cc,rim=0xabaaa2,plaza=0xe1ded0;
 const types={
  inn:[-838.2,-588],south:[187.5,398.2],north:[183.3,359.8],
  computer:[-207.9,351.7],software:[-215.5,393.9],jinzhi:[-20,340.1],lab:[-13.1,385.4],
  transport:[57.1,-388],management:[-318.5,-238.1,-.064],
  training:[-560.6,146.6],mechN:[-467.3,116.4],mechS:[-465.2,160.9],
  tao:[435.3,-341.1,-Math.PI*.5-.2554]
 };
 const cells=new Map(),patches=[];
 // Index the approaches independently of build order. Grass, shrubs and
 // trees read the same footprints as the pavement mesh.
 function path(type,x,z,u,v,w,color=tile,lift=.083,edge=.118){
  const [X,Z,a=-.062]=types[type],c=Math.cos(a),s=Math.sin(a);
  const m=(x+u)*.5,n=(z+v)*.5,A=a+Math.atan2(v-z,u-x),l=Math.hypot(u-x,v-z);
  const p=X+m*c-n*s,q=Z+n*c+m*s;
  const entry={p,q,A,c:Math.cos(A),s:Math.sin(A),l,w,color,lift,edge};
  patches.push(entry);
  const r=Math.hypot(l,w)*.5+1.51;
  for(let i=Math.floor((p-r)/32);i<=Math.floor((p+r)/32);i++)
   for(let j=Math.floor((q-r)/32);j<=Math.floor((q+r)/32);j++){
    const k=i*2048+j;
    if(!cells.has(k))cells.set(k,[]);
    cells.get(k).push(entry)
   }
 }
 // Two short cross passages join the three-storey north bar to the
 // ends of the U-shaped physics building. Both can be passed at grade.
 path('south',-49.786,-26.331,44.681,-26.331,4.716);
 path('south',-44.561,-26.301,-44.561,24.251,3.043);
 path('south',41.289,-26.301,41.289,24.251,3.076);
 path('south',-44.59,22.261,41.328,22.261,4.292);
 path('south',-.625,16.491,-.625,24.919,12.894,plaza,.094,.207);
 path('south',-.582,-26.331,-.582,-5.729,4.645,plaza,.093);
 path('south',-12.746,-15.98,12.746,-15.98,2.337,tile,.099);
 path('north',-48.239,-11.557,46.083,-11.557,3.489);
 path('north',3,-6.447,3,-13.594,10.97,plaza,.096);
 // Paths linking the two pairs of teaching buildings to Central Avenue.
 path('computer',-56.457,16.474,-47.125,16.474,4.966,0xdad7cb,.087,.168);
 path('computer',5.841,-15.201,5.841,-36.411,8.784,plaza,.095,.172);
 path('software',-22.866,13.026,-22.866,24.947,13.171,plaza);
 path('software',-46.991,19.96,17.286,19.96,2.763,tile,.097);
 path('jinzhi',-55.431,28.347,-53.417,28.347,4.966,0xdad7cb,.087,.168);
 path('jinzhi',43.023,28.347,45.886,28.347,4.966,0xdad7cb,.087,.168);
 path('jinzhi',-35.635,5.984,-55.517,5.984,10.133,plaza,.097,.202);
 path('lab',25.625,12.578,25.625,20.06,13.238,plaza);
 path('lab',-27.421,18.253,42.481,18.253,4.171,tile,.094);
 // Floor-to-sidewalk links along the northern labs and south of the
 // business school. Do not add a vehicular shortcut across a quadrangle.
 path('transport',-49.643,-42.234,54.252,-42.234,5.035);
 path('transport',38.561,-36.493,38.561,-53.516,15.021,plaza,.093,.242);
 path('transport',-66.003,-42.241,-49.637,-42.241,4.387);
 path('transport',51.799,-51.62,51.799,48.523,4.271,tile,.096);
 path('transport',51.802,-41.471,57.972,-41.503,5.726,plaza,.098);
 path('management',-41.293,43.702,30.451,43.702,4.984,tile);
 path('management',14.161,32.808,14.161,45.431,10.318,plaza,.095);
 path('management',14.161,45.401,14.161,61.267,4.858,tile);
 path('management',-37.105,43.704,-37.105,-36.812,3.497,tile,.093);
 path('management',-37.105,.771,15.247,.771,4.339,plaza);
 path('training',-45.587,-.206,12.661,-.206,4.463);
 path('training',-18.31,-13.661,-18.31,.168,9.912,plaza,.093);
 path('training',-38.611,22.071,-45.326,22.071,10.156);
 path('mechN',2.11,-12.699,2.11,-37.634,12.864,plaza);
 path('mechN',-51.101,-19.184,45.244,-19.184,3.455,tile,.095);
 path('mechS',-2.12,13.671,-2.12,21.179,14.882,plaza);
 path('mechS',-2.121,20.861,-2.121,33.038,4.953);
 // Laterally connect the parking apron with the original western bend.
 path('inn',41.7,-22.758,105.428,-22.758,9.116,0x939797,.053,0);
 path('inn',49.101,-32.403,49.101,31.213,7.664,0x9b9d9d,.062,0);
 path('inn',97.237,-32.514,97.237,-14.471,7.464,0x9a9c9d,.062,0);
 path('inn',44.456,-14.18,108.538,-14.18,5.227,0xabaaa3,.035,0);
 path('inn',43.363,1.411,43.363,34.357,2.747);
 path('inn',-54.979,31.36,48.91,31.36,3.251);
 path('inn',-20.188,30.91,-20.188,44.933,2.788);
 path('inn',-53.078,2.193,-53.078,32.821,3.487);
 path('inn',-55.876,-4.061,-39.389,-4.061,5.199);
 path('inn',-26.931,-23.124,-26.931,-19.736,5.97,plaza);
 // Align the arcade and stair steps at Taoyuan with the surrounding square.
 path('tao',-42.409,43.157,38.629,43.157,9.314,0xded9ca,.089,.244);
 path('tao',42.176,48.556,42.176,-20.351,10.752,0xa9b2aa,.08,.171);
 path('tao',-39.481,34.451,35.759,34.451,8.416,0xdad7ca,.094,0);
 function clear(x,z,margin=.559){
  if(D.k!=='seu')return false;
  if(x> -899&&x< -846&&z> -625&&z< -578){
   const a=x+857.491,b=z+581.426;
   const r=Math.hypot(a,b),u=-.662*a+.75*b,v=-.75*a-.662*b;
   if(v>7.7&&r<39.16&&Math.abs(u)<v*1.14)return true
  }
  if(x>137&&x<229&&z>348&&z<395){
   const u=x-187.5,v=z-398.2;
   if(Math.abs(u*.99808-v*.06196)<38.875&&v*.99808+u*.06196> -33.3)return true
  }
  const v=cells.get(Math.floor(x/32)*2048+Math.floor(z/32));
  if(v)for(const t of v){
   const a=x-t.p,b=z-t.q;
   if(Math.abs(a*t.c+b*t.s)<t.l*.5+margin&&Math.abs(b*t.c-a*t.s)<t.w*.5+margin)return true
  }
  return false
 }
 function court(k){
  if(D.k!=='seu')return;
  stoneAprons.push(...SEUFields.aprons);Nangong.mask();SEUSouthRoad.mask();
  for(const t of patches){
   const s=k.site(t.p,t.q,t.A);
   k.pavement(s,0,0,t.l,t.w,t.color,t.lift);
   if(t.edge)for(const q of [-1,1])
    k.pavement(s,0,q*(t.w*.5-t.edge*1.791),t.l,t.edge,rim,t.lift+.014,1.65)
  }
  function land(name){return k.site(...types[name].slice(0,2),types[name][2]??-.062)}
  const inn=land('inn'),front=k.siteAt(inn,-19.66,5.366,Math.PI*.75);
  // Radius to the two streets framing the curved drop-off. Fit to the
  // existing road edge, with the light stone fan on the outside bend.
  const outer=[31.27,31.3,31.65,32.33,33.38,34.86,36.4,37,37.57,37.67,38.15,37.97,37.99,37.23,36.87,36.34,36.13];
  const mat=k.areas;
  function row(i){
   const a=i*.025-.8,u=Math.sin(a),v=Math.cos(a);
   const j=Math.min(15,i>>2),end=lerp(outer[j],outer[j+1],(i-j*4)/4)-.153;
   const bound=end-7.716;
   const radii=[16.632,18.721,20.712,21.251,21.504,23.913,24.247,25.844,27.674,
    Math.max(27.921,bound),Math.max(28.141,bound+.228)];
   const start=radii.at(-1);
   for(let m=1;m<5;m++)radii.push(lerp(start,end-.519,m*.25));
   radii.push(end-.327,end);
   const points=radii.map(r=>{
    const [x,z]=front.pt(r*u,r*v);
    return [[x,height(x,z)+.087,z],r*u/5.76,-r*v/5.76]
   });
   const tones=[0xd6c7b3,0xd6c7b3,0xd6c7b3,0x8d7d70,0xe4d6c5,0x9a8475,0xccc3b4,0xb1a79b,
    0xb1a79b,0x776f62,0xe7decb,0xe7decb,0xe7decb,0xe7decb,0x958e80,0xc3b8a8];
   return {points,tones}
  }
  let prev=row(0);
  const tri=(a,b,c,h)=>mat.tri(a[0],b[0],c[0],h,[a[1],a[2],b[1],b[2],c[1],c[2]]);
  for(let i=1;i<=64;i++){
   const next=row(i);
   for(let j=0;j<prev.tones.length;j++){
    const [a,b]=prev.points.slice(j,j+2),[c,d]=next.points.slice(j,j+2);
    const h=new T.Color(prev.tones[j]);
    if((i+7)%13===0&&j>9&&j<14)h.multiplyScalar(.592);
    tri(a,b,c,h);tri(b,d,c,h)
   }
   prev=next
  }
  for(let i=-7;i<=7;i++){
   const a=i*.104;
   stoneAprons.push([front.x,front.z,front.angle-a,0,25.84,3.873,18.662])
  }
  const bed=(s,x,z,w,d,h=.733,p=0x56823c)=>{
   k.garden.bed(s,x,z,w,d,h,'hedge',p,.092);k.shadow.add(s,x,z,w,d,.73,.58)
  };
  // Two short hedges either side of the curved steps, as in the hotel
  // front view. The kerb and the hedge stay clear of the sloping rails.
  for(let q of [-1,1]){
   const s=k.siteAt(front,0,0,-q*.755);
   k.border(s,0,18.073,2.194,2.683,.126,.344,0xb5a18b);
   bed(s,0,18.073,2.018,2.459,1.126,[0x577534,0x5d7538]);
   for(let side of [-1,1]){
    const u=side*.768,z=19.619,y=k.y(s,u,z);
    s.post(u,y+.426,z,.065,.781,0x475052);
    s.post(u,y+.807,z,.071,.122,0xe2d7bb);
    s.post(u,y+.886,z,.085,.054,0x64625c)
   }
  }
  for(let b of [-1,1]){
   const x=49.101+b*3.646;
   for(let j=0;j<5;j++){
    const u=x-b*.493,z=-23.268-j*.379;
    k.pavement(inn,u,z,.985,.246,j%2?0x544e41:0xeace76,.101)
   }
  }
  bed(inn,-50.233,20.2,1.194,12.85,.711);
  bed(inn,54.637,6.061,1.406,33.686,.892);
  const south=land('south');
  for(let q of [-1,1]){
   bed(south,10.124*q,-20.23,8.313,1.475,.644);
   bed(south,10.124*q,-10.996,8.313,1.475,.571);
   k.bench(south,q*8.743,-17.837,0,0x8c5630);
   for(let i=0;i<3;i++){
    const x=q*(12.717+i*7.943),z=27.218;
    bed(south,x,z,3.924,1.667,.488);
    planted.push([...south.pt(x,z+.82),54+i*4,1,undefined,true])
   }
   k.lamp(south,39.033*q,-22.195,4.013)
  }
  const transport=land('transport');
  for(let j=-4;j<=3;j++){
   const x=j*9.181-3.511;
   bed(transport,x,-47.186,6.612,1.366,.638,j%3===2?0x804b40:0x5f7e39);
   planted.push([...transport.pt(x,-47.512),69+(j+4)%4*4,1,undefined,true])
  }
  const econ=land('management');
  for(let q of [-1,1]){
   bed(econ,-11.918,q*5.656,24.386,2.196,.693);
   k.lamp(econ,1.317,q*5.702,3.773)
  }
  const mech=land('mechN');
  for(const q of [-1,1])bed(mech,2.12+q*9.214,-26.815,2.178,8.963);
 }
 return {court,clear}
})();
