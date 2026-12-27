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
 function entry(k){
  const s=k.site(...ref);
  CreateCampus.planting(k);
  const a=k.siteAt(s,62.43,.793,-.811);
  k.pavement(a,1.66,1.581,23.955,24.293,0xd5d4cc,.067,1.024);
  k.pavement(s,53.8,-13.442,21.409,25.338,0xbcbeb9,.066,1.17);
  k.ink(a,1.613,1.5,24.81,25.511,'#d3d4c6');
  // Interlocking freestanding stone panels rather than one flat sprite.
  k.planter(a,0,-.515,7.684,2.442,.396,0x91928b,0xb4b4af);
  k.garden.bed(a,0,-.703,7.422,1.775,.961,'sedge',[0x467735,0x729542,0x82a036],.316);
  k.garden.bed(a,1.78,-1.111,3.862,1.046,.891,'fern',0x6b9439,.393);
  k.garden.bed(a,-.535,.397,5.117,.463,.289,'sedge',0x839844,.243);
  a.box(-1.336,.796,.287,2.274,.757,.235,0x293232);
  a.box(-2.251,.931,.26,.972,.888,.3,0xa72937);
  a.box(-.917,.931,.26,1.702,.888,.3,0x132c69);
  a.box(-1.401,.556,.417,2.663,.107,.035,0xf0803e);
  a.box(.955,.883,.484,3.724,.766,.131,0xeaeae7);
  a.sign('CREATE',-2.249,1.034,.422,.895,.234,'#fdf6e7');
  a.sign('NUS',-1.287,1.027,.423,.566,.273,'#fffcf5');
  a.sign('University Town',.948,.882,.567,3.534,.328,'#151b26');
  for(let j=0;j<4;j++)a.box(-2.531+1.556*j,.477,.306,.139,.402,.204,0x212e36);
  k.strip(a,.923,.493,.706,3.54,.017,0xffe8c4);
  addShape([[-3.943,-1.784],[3.943,-1.784],[3.943,.805],[-3.943,.805]].map(p=>a.pt(...p)),a.base-.606,a.base+1.14);
  for(let q of [-1,1]){
   k.bench(a,6.234*q,-1.77,q*.402,0x765847,2.76);
   for(let j=0;j<4;j++){
    const u=k.siteAt(a,q*6.269,-5.342-j*4.07);
    u.post(0,.391,0,.082,.839,0x788786);
    u.post(0,.771,0,.088,.053,0xdacfc4)
   }
  }
  for(let j=0;j<14;j++){
   const x=lerp(-29,49,j/13);
   const z=x>14?-33.35+(x-14)*.37:-33.35;
   k.strip(s,x,4.016-s.base,z,2.72,0,0xffe8bb,.149)
  }
 }
 return {entry,cover,inRoof}
})();
