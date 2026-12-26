'use strict';
// CREATE and the covered public space east of the Tower. The mapped Town
// Plaza outline surrounds a pedestrian concourse, not a solid curtain wall.
const CreatePlaza=(()=>{
 const ref=[-212.5,-644.4,.625],white=0xecece7,grey=0xb4bdbb,al=0x808e8f,
  dark=0x455967,soffit=0x906444,stone=0xb1a89d;
 function axis(s){s.x=ref[0];s.z=ref[1];return s}
 function inRoof(x,z){
  if(D.k!=='nus')return false;
  const b=D.b.find(b=>b.id===-15314907);
  return !!b&&(inside(x,z,b.p)||Math.abs(x+160)<5.514&&Math.abs(z+610)<14.8)
 }
 function cover(source){
  const s=axis(source),ps=outline(s);
  s.base=0;
  const y=4.566,shape=new Batch();
  recordPrism(s,ps,y-.206,y+.172);
  s.belt(ps,ps,y-.178,y+.122,0xd4d7d0);
  const tris=T.ShapeUtils.triangulateShape(ps.map(([x,z])=>new T.Vector2(x,z)),[]);
  for(let [i,j,k] of tris)shape.tri(...[i,j,k].map(j=>s.v(ps[j][0],y+.024,ps[j][1])),0xb9d4db);
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.15,roughness:.312,
   transparent:true,opacity:.505,depthWrite:false,envMapIntensity:.53});
  const canopy=shape.build(mat,false,false);
  canopy.name='Town Plaza · translucent canopy';
  // Clip each line of the roof lattice against the mapped polygon so that
  // the deep slots between labs stay free of crossing beams.
  const sweep=(d,from,to,along)=>{
   const points=ps.map(p=>along?p:[p[1],p[0]]);
   for(let j=0;j*d+from<to;j++){
    const a=from+j*d,hits=[];
    for(let l=0;l<points.length;l++){
     const [x,z]=points[l],[u,v]=points[(l+1)%points.length];
     if((a<z)===(a<v))continue;
     hits.push(lerp(x,u,(a-z)/(v-z)))
    }
    hits.sort((a,b)=>a-b);
    for(let n=0;n+1<hits.length;n+=2){
     const lo=hits[n],hi=hits[n+1],L=hi-lo,mid=(lo+hi)/2;
     if(L<.27)continue;
     const primary=j%4===0;
     s.box(along?mid:a,y-(primary?.206:.059),along?a:mid,
      along?L:primary?.19:.078,primary?.34:.127,along?primary?.19:.078:L,
      primary?white:0xbfc8c7);
     if(!primary||L<6.8)continue;
     for(let v=lo+3.54;v<hi-2;v+=9.774){
      if(!along)continue;
      s.box(v,y-.453,a,3.35,.144,.184,al);
      s.box(v,y-.541,a,3.19,.054,.14,0xe6ead8)
     }
    }
   }
  };
  sweep(2.476,-74.918,-2.19,true);sweep(2.485,-34.306,91.11,false);
  for(let [x,z] of [[-29.33,-32.15],[-9.39,-35.22],[2.96,-31.94],[17.61,-31.43],
   [32.574,-29.53],[47.197,-21.69],[54.86,-9.75],[63.44,-4.99],[-5.607,-49.57],[8.59,-59.878],
   [22.11,-41.81],[32.778,-50.12],[40.621,-58.082],[47.882,-52.334],[55.118,-38.644],[67.442,-26.721],[77.61,-39.379]]){
   if(!inRing(x,z,ps))continue;
   const h=height(...s.pt(x,z))-.251;
   s.post(x,(h+y)/2,z,.182,y-h,white);
   s.post(x,y-.46,z,.291,.256,grey);
   s.post(x,h+.499,z,.286,.815,0x677e82);
   for(let q of [-1,1])brace(s,[x,y-1.814,z],[x+q*1.489,y-.19,z],.072,grey,6)
  }
 }
 function podium(s){
  const ps=outline(s);
  for(let j=0;j<ps.length;j++){
   const [x,z]=ps[j],[u,v]=ps[(j+1)%ps.length];
   const L=Math.hypot(x-u,z-v),a=Math.atan2(v-z,u-x);
   if(L<2.9)continue;
   const span=(y,w,h,d,c)=>s.box((x+u)/2,y,(z+v)/2,w,h,d,c,a);
   span(7.226,L+.14,.464,1.19,0xd7dcd7);
   span(6.907,L+.21,.197,1.26,soffit);
   span(11.941,L+.16,.665,1.139,white);
   if(L>8){
    const m=Math.max(1,Math.round(L/3.241));
    for(let i=0;i<=m;i++){
     const t=i/m;
     s.box(lerp(x,u,t),3.923,lerp(z,v,t),i%3?.122:.344,16.301,i%3?.32:.57,i%3?al:white,a)
    }
   }
  }
  // Thin pairs of blades below the dark head rail, with a pale spandrel
  // above each window. The projecting profile wraps the tower corners.
  for(let row=0;row<13;row++){
   const y=15.347+row*4.1;
   for(let side of [-1,1]){
    const z=-5+14.176*side;
    s.box(-9,y,z,65.262,.104,1.671,0x709390);
    s.box(-9,y+.172,z+.79*side,65.42,.17,.158,0x496669);
    s.box(-9,y-.218,z+.723*side,65.221,.073,.253,0x435659)
   }
   s.box(-42.928,y,1,1.42,.184,22.11,0xd4dddb)
  }
  for(let i=0;i<32;i++)s.box(-39.16+i*2,38.938,-18.656,.088,52.709,.244,0x4e6775);
  s.box(-41.32,35.969,-18.892,2.793,58.89,1.821,white);
  // Sky gardens are open, with vertical green screens, shade rails and
  // the large ventilated frame above the top deck.
  for(let j=0;j<4;j++){
   const y=13.36+j*12.6;
   s.box(29.29,y+11.922,-.9,12.21,.295,22.129,0xc49b69);
   for(let q of [-1,1]){
    const z=-.9+q*10.72;
    s.box(29.12,y+.737,z,11.933,.066,.164,0x949f99);
    s.box(29.12,y+1.087,z,11.933,.11,.132,white);
    s.box(29.12,y+.48,z,11.978,.786,.76,0xa4b1ad);
    for(let n=0;n<7;n++){
     const x=24.916+1.381*n;
     s.box(x,y+1.224+.153*Math.sin(j+n),z,1.387,1.213+.31*Math.sin(n+j),.68,
      [0x629342,0x52783b,0x7f9b52][(j+n)%3]);
     if(!(n%3))s.box(x,y+5.928,z,.162,11.696,.173,0x597456)
    }
   }
  }
  s.box(-14.172,62.946,-19.982,31.371,3.422,.441,white);
  const rear=setAxis(s,-14.172,-20.255,PI);
  rear.sign('C R E A T E',0,62.984,.052,19.414,3.101,'#9a3a3c');
  for(let i=0;i<7;i++){
   const x=22.129+i*2.71;
   s.box(x,66.79,-.51,.1,.19,26.749,0xf4f1ea);
   for(let j of [-1,1])s.box(x,65.869,j*13.006,.141,1.879,.16,0xd9dcd9)
  }
 }
 function entry(k){
  const s=k.site(...ref);
  // Use the existing near/far planting meshes on the actual tower datum.
  const tower=D.b.find(b=>b.id===125842215);
  if(tower)for(let j=0;j<4;j++){
   const y=tower.y-tower.h+13.1+j*12.6;
   const plant=(x,z,h,w,d,kind,tone,lift,turn=0)=>{
    const [u,v]=s.pt(x,z);
    k.garden.add(kind,u,y+lift,v,w,h,d,tone,s.angle+turn)
   };
   for(let z of [-5.7,-.94,3.816]){
    plant(29.5,z,3.61,4.41,3.71,'palm',0x578037,2.283,j*.691+z);
    plant(29.5,z,.77,2.81,2.44,'fern',0x557c3d,.779);
    plant(29.5,z,2.12,2.74,2.56,'palm',0x658b47,2.661,j*.513)
   }
   for(let q of [-1,1])for(let i=0;i<3;i++)for(let h=0;h<4;h++)
    plant(24.916+4.143*i,-.9+q*10.72,3.379,.91+.097*(h%2),.74,'hedge',
     (i+j+h)%2?0x5b8437:0x518044,.73+2.619*h);
   k.strip(s,35.42,y+12.482-s.base,-.9,.044,0,0xffdfac,21.94)
  }
  const a=k.siteAt(s,62.43,.793,-.811);
  k.pavement(a,1.66,1.581,23.955,24.293,0xd5d4cc,.067,1.024);
  k.pavement(s,53.8,-13.442,21.409,25.338,0xbcbeb9,.066,1.17);
  k.ink(a,1.613,1.5,24.81,25.511,'#d3d4c6');
  // Interlocking freestanding stone panels rather than one flat sprite.
  k.planter(a,0,-.433,8.945,2.94,.451,0xa5a294,0xd4d1ba);
  k.garden.bed(a,0,-.406,8.621,2.665,.631,'hedge',[0x529144,0x699842,0x81a74f],.268);
  k.garden.bed(a,-2.267,-1.274,3.728,1.058,.906,'sedge',0x4e8534,.38);
  a.box(0,.687,.839,8.928,.297,.576,0xb4b0a8);
  a.box(-3.287,1.428,.257,1.897,1.574,.557,0xa72937);
  a.box(-1.45,1.428,.261,1.792,1.574,.553,0x122967);
  a.box(-2.371,.761,.561,3.783,.124,.088,0xe38e37);
  a.box(1.551,1.302,.611,5.589,1.374,.582,0xebeae4);
  a.sign('CREATE',-3.267,1.587,.556,1.728,.396,'#fffbf7');
  a.sign('NUS',-1.752,1.612,.562,.996,.446,'#fffcf5');
  a.sign('University Town',1.551,1.322,.933,5.558,.576,'#252835');
  k.strip(a,1.589,.719,1.153,5.443,.031,0xffe8c4);
  for(let q of [-1,1]){
   k.bench(a,6.234*q,-1.77,q*.402,0x765847,2.76);
   for(let j=0;j<4;j++){
    const u=k.siteAt(a,q*6.269,-5.342-j*4.07);
    u.post(0,.391,0,.082,.839,0x788786);
    u.post(0,.771,0,.088,.053,0xdacfc4)
   }
  }
  // Paved walk under the larger canopy, with planted islands set to one
  // side of the route. Short lights follow the roof datum on sloping ground.
  const lane=k.siteAt(s,29.538,-27.886,.395);
  k.pavement(lane,1.16,-.949,67.481,14.483,0xc0c1b9,.064,1.33);
  k.pavement(lane,1.16,-5.61,67.358,.431,0x747b72,.083,1.2);
  for(let j=0;j<6;j++){
   const x=-23.113+j*9.642,b=k.siteAt(lane,x,-4.437);
   k.planter(b,0,0,5.229,1.661,.341,0x657168,0xa9aca2);
   k.garden.bed(b,0,0,4.95,1.414,.73,'fern',[0x557e3b,0x699449,0x62945c],.297);
   k.bench(b,0,1.435,0,0x836144,2.55);
   if(j===0||j===2||j===5)planted.push([b.x,b.z,47,1,b.base+.375])
  }
  for(let j=0;j<14;j++){
   const x=lerp(-29,49,j/13);
   const z=x>14?-33.35+(x-14)*.37:-33.35;
   k.strip(s,x,4.016-s.base,z,2.72,0,0xffe8bb,.149)
  }
 }
 return {entry,podium,cover,inRoof}
})();
