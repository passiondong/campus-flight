'use strict';
// COM3, Research Link. The long silver fins sit behind the trailing
// vines. The road still passes through the open lower two levels.
const SeaFront=(()=>{
 const {axis,shellBox:box,ground}=ArtsLink;
 const F=8.63,M=12.887,R=17.325,P=21.879;
 const dark=0x273037,grey=0x777e82,zinc=0xa0a9af,light=0xd2d3cc,
  white=0xecece6,ash=0xb5b2a9,gold=0xbba37c,brass=0x9c8667;
 function crown(s,r,g){
  const t=segments(g.south),off=[],back=[];
  for(let i=0;i<=32;i++){
   let d=7.99+(t.length-9.403)*i/32;
   const [x,z]=t.at(d),depth=1.117+5.022*(1-smooth(-2,13,x))+2.021*smooth(42,53,x);
   off.push(t.at(d,.116).slice(0,2));
   back.push(t.at(d,-depth).slice(0,2))
  }
  function smooth(a,b,x){const q=clamp((x-a)/(b-a),0,1);return q*q*(3-2*q)}
  seaWing(s,off.concat(back.reverse()),M,P);
  const q=segments(off);
  const mark=q.at(q.length-5.44,.665);
  const [u,v]=mark;
  r.graphic('Sea name',447,80,(b,w,h)=>{
   b.fillStyle='#b39a78';b.fillRect(-2,-2,w+4,h+4);
   b.textAlign='right';b.font='bold 71px Segoe UI';
   b.fillStyle='#6d5e52';b.fillText('sea',145,64);
   b.fillStyle='#152953';b.fillText('sea',143,60);
   b.font='600 71px Segoe UI';b.fillStyle='#594939';b.fillText('Building',443,66,273);
   b.fillStyle='#181b1d';b.fillText('Building',441,62,273)
  },u,P-.91,v,5.594,.744,mark[2]);
  function screens(path,full){
   const arc=segments(path);
   // Light and shaded edges of the ribs have different reflectance.
   // In the middle band some bays are intentionally left open.
   for(let i=.036;i<arc.length;i+=.194){
    let [x,z,a]=arc.at(i,.59),bay=(i+2.61)%19.553;
    if(bay>4.152&&i<arc.length-1.81){
     box(s,x,M+2.231,z,.116,2.552,.239,i%1.33>.492?0xa4a8a6:0x969b9c,-a)
    }
    let [u,v]=arc.at(i,.357);
    if(!full||i<arc.length-8.637)box(s,u,P-.872,v,.062,.811,.138,0xa78b6d,-a)
   }
   for(let i=0;i<path.length-1;i++){
    let {w,t,q}=axis(...path[i],...path[i+1]);
    for(let [y,h,v,d,col]of [[M+.899,.137,.46,.404,dark],[M+3.557,.273,.446,.731,grey],
      [R-.239,.497,.453,.898,zinc],[R+.143,.063,.263,.512,dark],
      [R+2.033,.133,.319,.389,dark],[P-1.268,.09,.391,.531,gold],[P-.885,.806,.195,.247,gold],[P-.497,.114,.318,.716,brass]]){
     box(s,...q(w*.5,y,v),w+.141,h,d,col,t)
    }
   }
  }
  screens(off,true);screens(g.north,false)
 }
 function sign(s,r){
  const a=-.226,x=11.294,z=9.573;
  const g=setAxis(s,x,z,a);g.base=s.base;
  const point=(u,h,v)=>[x+u*Math.cos(a)-v*Math.sin(a),h,z+u*Math.sin(a)+v*Math.cos(a)];
  const y=4.322;
  const p=EducationCentre.arc(0,0,5.572,1.177,.934,6),lip=edgeOffset(p,-.143);
  g.belt(p,p,y-.433,y+.351,0xcbd1ce);
  g.belt(p,lip,y+.351,y+.354,0xbec3c3);
  g.cap(lip,y+.328,0x4e562e);
  g.box(0,y+.949,.178,3.742,1.363,.377,0xe2dfd4);
  box(g,0,y+.966,.382,3.686,1.298,.066,0xeeeeec);
  box(g,0,y+1.654,.177,3.841,.078,.493,0xf2eee6);
  addShape(p.map(pt=>g.pt(...pt)),s.base+y-.395,s.base+y+.393);
  r.graphic('School of computing',592,198,(c,w,h)=>{
   c.fillStyle='#eaeae7';c.fillRect(-2,-2,w+4,h+4);
   c.font='bold 28px Segoe UI';c.textAlign='center';
   c.fillStyle='#233151';c.fillText('SCHOOL OF COMPUTING',w/2,41);
   c.font='bold 76px Arial';c.textAlign='right';c.fillStyle='#18428d';
   c.fillText('sea',246,124);
   c.font='61px Segoe UI';c.textAlign='left';c.fillStyle='#162243';
   c.fillText('Building',258,123);
   c.textAlign='center';c.fillStyle='#343b47';c.font='600 21px Segoe UI';
   c.fillText('11  RESEARCH  LINK,  SINGAPORE  119391',w/2,171)
  },...point(0,y+1.033,.425),3.627,1.208,-a);
  const letters=Array.from('NUS',EngineeringLawn.letter),size=.813;
  let d=-(letters.reduce((u,o)=>u+o.w,0)+.202)*.5;
  const glyphs=new Batch();
  for(let {shape,w}of letters){
   let geo=new T.ExtrudeGeometry(shape,{curveSegments:9,depth:.141,bevelEnabled:true,bevelThickness:.012,bevelSize:.009,bevelSegments:1});
   let p=geo.attributes.position,nt=geo.attributes.normal;
   let pt=i=>g.v((d+p.getX(i))*size,y+1.694+p.getY(i)*size,.09+p.getZ(i));
   for(let j=0;j<p.count;j+=3)glyphs.tri(pt(j),pt(j+1),pt(j+2),nt.getZ(j)>.53?0xfff4e8:0xb96e51);
   d+=w+.101;geo.dispose()
  }
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.318,metalness:.116,emissive:0x56514c,side:T.DoubleSide});
  glyphs.build(m,true,true).name='NUS · Sea Building';
  const n=courtNursery(g);
  for(let i=-31;i<=31;i++){
   let u=i*.164,c=[0x769635,0x9ba53e,0x719b30,0x86a748,0x5b7729][(i+32)%5];
   let h=.158+.083*Math.cos(i*.912);
   n.shrub(u,y+.396,.813+.08*Math.sin(i*2.19),.294,.119+.071*h,.247,c,i);
   if(Math.abs(i)>10){
    n.shrub(u,y+.478,.728+.101*Math.cos(i*3.32),.368,.153+h,.278,c,i*.16);
    n.shrub(u,y+.345,1.019,.311,.169,.246,c,i*.617)
   }
   if(Math.abs(i)>11)n.shrub(u,y+.523,.184,.387,.344+.325*h,.644,c,i*.47);
   n.shrub(u,y+.744,-.58,.342,.416+.553*h,.439,0x376330,i*.92)
  }
  n.bind(228)
 }
 function veil(s,r,g){
  // A coarse mesh across the parapet, with articulated runners below
  // the drip edge and tiny paired leaflets close to the drop-off.
  const garden=courtNursery(s),twigs=new Batch();
  let seed=872;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const colors=[0x45672d,0x78a03d,0x80a434,0x698c2d,0x657d2c,0x52742a,0x729442,0x4f723e];
  for(let [path,face]of [[g.south,true],[g.north,false]]){
   const p=segments(path);
   for(let i=0;i<path.length-1;i++){
    const {w,t,q}=axis(...path[i],...path[i+1]);
    // Projecting concrete planters, reflective underside, silver fascia.
    for(let [y,h,v,d,c]of [[F-.337,.617,.636,2.121,0x686e70],
      [F-.596,.156,.124,2.986,0xdbddda],[F-.687,.065,.569,2.441,0xa7aaa5],
      [F+.032,.099,1.621,.242,white],[F+.156,.239,.787,1.34,0x515634]]){
     box(s,...q(w*.5,y,v),w+.338,h,d,c,t)
    }
    for(let k=0;k<Math.ceil(w/3.79);k++){
     const [x,y,z]=q((k+.5)*w/Math.ceil(w/3.79),F-.689,-.156);
     r.round(x,y,z,.217,.052,grey);r.lamp(x,y-.037,z,.21,.035,.212,0xffe9b7)
    }
   }
   for(let j=.122;j<p.length;j+=.321){
    const [x,z,a]=p.at(j,1.037);
    garden.shrub(x,F+.317+.114*Math.sin(j*.711),z,.492,.436+rand()*.171,.717,colors[Math.floor(rand()*8)],a);
    let [u,v]=p.at(j,1.735);
    garden.shrub(u,F+.046+rand()*.064,v,.442,.251+rand()*.272,.261,colors[(j*9|0)%8],a)
   }
   for(let j=.051,k=0;j<p.length;j+=.042+.082*rand(),k++){
    const a=-.043+.09*rand(),f=rand();
    const [xx,zz]=p.at(j);
    const main=face&&xx> -2&&xx<27;
    const extra=main?1.46*Math.exp(-(((xx-11)/8)**2)):0;
    let len=.622+Math.pow(f,1.68)*(2.31+extra)+.462*(1+Math.sin(.734*j))+.413*rand();
    if(k%5===2)len*=.488;
    if(face)len=Math.min(len,xx>28?1.281:xx>9.94&&xx<12.184?1.977:xx>4&&xx<17?3.202:2.414);
    const width=(.031+rand()*.046)*(main?.364:.72),base=.39+rand()*.192;
    const color=colors[k%8],leaf=colors[(k+3)%8];
    function q(t,off=0,spread=0){
     let sag=Math.sin(.581*j+t*5.13)*(.027+.097*t);
     let u=clamp(j+off+sag,0,p.length-1e-4),d=1.866+a+spread-.877*Math.max(0,1-t*7.146)+.237*Math.sin(3.116*t+k);
     const [x,z]=p.at(u,d);
     return s.v(x,F+base-t*len,z)
    }
    let m=Math.ceil(len*(main?4.25:1.858));
    for(let h=0;h<m;h++){
     const t=h/m,b=(h+1)/m,w=width*(1-t*.863),end=width*(1-b*.864);
     const A=q(t,-w),B=q(t,w),C=q(b,end),D=q(b,-end);
     twigs.tri(B,A,D,color);twigs.tri(B,D,C,leaf);
     if(h%2||main&&k%2===1){
      let dir=(h+k)%2?1:-1,u=(h+.46)/m;
      let l=q(u,dir*(.045+w*3.7),.058),v=q(u-.106/m,.011,.066);
      twigs.tri(A,l,v,leaf);twigs.tri(v,l,C,color);
      if(main&&f>.42)twigs.tri(v,q(u,-dir*(w*2.52+.044),.034),D,leaf)
     }
    }
   }
  }
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x192607});
  twigs.build(mat,false,true).name='Sea Building · curtain creeper';
  garden.bind(316)
 }
 function lower(s,r,g){
  // Silver canopies over the entry at the road.
  for(let x of [3.08,19.743]){
   let z=x<10?9.118:7.431;
   const h=ground(s,x,z);
   s.post(x,(h+3.797)*.5,z,.356,3.797-h,0xb0b2b1);
   r.round(x,h+.371,z,.379,.738,0x5b6466)
  }
 }
 function build(s,r,g){crown(s,r,g);veil(s,r,g);lower(s,r,g);sign(s,r)}
 return {build}
})();
