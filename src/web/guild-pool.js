'use strict';
// Use the existing swimming controller in a separate, rotated pool
// frame. It has seven lanes on this site; lane five is reserved for play.
// The two different campuses never share a venue or a floor map.
const GuildPool=(()=>{
 const {TN:Y,pool}=KentGuild;
 const {t,p,q}=pool;
 const {axis,shellBox:box}=ArtsLink;
 const steel=0x8b9499,brass=0xa99362,olive=0x808680,wood=0xaa7956,ink=0x253a46,
  snow=0xe1e4db,sand=0xb4a695,white=0xe7e8df,grey=0x969997,blue=0x0c5796;
 function race(s,r){
  const [x,z]=p(12.7,-8.75),root=new T.Group();
  root.name='NUSS · seven lanes';root.position.set(s.x+x,s.base+Y-.42,s.z+z);root.rotation.y=-t;world.add(root);
  const a=Venues.lapPool={
   root,widthMetres:17.5,laneShift:1.25,middleLane:4,trainingZ:2.5,
   rivals:[[2,'shen',0xee6c35,1.44,.126],[4,'ye',0x24b4bf,1.593,.642],[6,'maya',0x55296f,1.353,1.189]],
   site:{x:s.x+x,z:s.z+z,c:pool.c,s:pool.s,angle:t,base:s.base+Y-.42},
   waterY:s.base+Y-.067,
   v(u,b,d){return r.v(...q(u+12.7,Y+b-.42,d-8.75))},
   pt(u,d){return r.pt(...p(u+12.7,d-8.75))}
  };
  const prev=r.update?.bind(r),remove=r.beforeRemove?.bind(r);
  r.update=(dt,local,on)=>{
   prev?.(dt,local,on);
   const b=Venues.local(a.site,camera.position);
   Aquatics.frame(a,dt,b,false)
  };
  r.beforeRemove=()=>{
   remove?.();
   window.Aquatics?.reset()
  };
  r.hit(...q(25,Y-2.068,-8.75),49.826,2.693,17.333,false,t);
  for(let sign of [1,-1]){
   r.action(...q(sign>0?-1.41:51.411,Y,-6.25),2.953,'第五道 · 50 米计时',()=>Aquatics.start(sign),-.282,.363);
   r.action(...q(sign>0?3.538:46.659,Y,1.173),1.927,'下水游 50 米',()=>Aquatics.start(sign),.196,.219)
  }
 }
 function edge(s,r){
  // Lane ropes are slightly above the water line. Alternating short
  // floats are shared cylinder instances, not individual meshes.
  const h=Y-.059;
  for(let j=1;j<7;j++){
   let d=-17.5+2.5*j;
   for(let k=0;k<100;k++){
    let u=k*.5;
    const end=k<10||k>89;
    const col=end?(k%2?0xf9f8e6:0xc75236):k%4<2?snow:k===50||k===51?0x1e525e:0x2480b6;
    r.beam(q(u,h,d),q(u+.485,h,d),.056,col,'rod')
   }
   r.beam(q(.028,h,d),q(49.972,h,d),.023,0x385062,'rod')
  }
  for(let j of [-1,1]){
   const u=j>0?50:0,d=j>0?0:-17.5;
   const side=u+j*.293;
   r.part('limestone',...q(side,Y-.104,-8.75),.607,.234,18.542,snow,-t);
   box(s,...q(side+j*.773,Y+.017,-8.75),.107,.021,18.451,0xf6c233,t);
   r.part('limestone',...q(25,Y-.123,d+j*.276),50.021,.269,.553,snow,-t);
   box(s,...q(25,Y+.009,d+j*.974),52.119,.042,.083,0xe7b32d,t);
   for(let k=0;k<9;k++){
    const a=d+j*(.484+.024*k);
    r.box(...q(25,Y+.015,a),50.452,.023,.011,olive,-t)
   }
   for(let k=0;k<=125;k++){
    r.box(...q(k*.4,Y+.024,d+j*.224),.009,.013,.398,0x8b9493,-t)
   }
   for(let k=0;k<=43;k++)r.box(...q(side,Y+.019,-17.347+.401*k),.532,.024,.013,0xa1a49f,-t);
   for(let k=0;k<7;k++){
    const v=-16.25+2.5*k,z=k===4;
    const a=t+(j>0?0:PI);
    const [x,H,Z]=q(u+j*.652,Y+.035,v);
    // Enamel lane numbers at the two short ends.
    r.graphic('nuss-lane-'+k,90,88,(g,w,h)=>{
     g.fillStyle=z?'#a45526':'#193857';g.fillRect(-2,-2,w+4,h+4);
     g.fillStyle='#f6f5e3';g.font='bold 69px Arial';g.textAlign='center';g.fillText(k+1,45,68)
    },...q(u+j*.686,H+.111,v),.264,.248,-a+PI/2);
    r.box(x,H+.089,Z,.058,.257,.295,ink,-t);
    if(z){
     r.box(...q(u+j*.816,Y+.044,v),.314,.027,1.918,0xab5426,-t);
     for(let e of [-1,1])box(s,...q(u+j*.734,Y+.053,v+e*.971),.58,.047,.083,white,t)
    }
   }
  }
  for(let [u,d,k]of [[3.323,0,1],[46.325,0,1],[11.581,-17.5,-1],[42.351,-17.5,-1]]){
   for(let e of [-1,1]){
    const a=u+e*.374;
    const over=(j)=>{
     let ang=PI*j/10;
     return q(a,Y+.599+.343*Math.sin(ang),d+k*(.172+.344*Math.cos(ang)))
    };
    r.beam(q(a,Y,d+k*.516),over(0),.032,steel,'rod');
    for(let j=0;j<10;j++)r.beam(over(j),over(j+1),.032,steel,'rod');
    r.beam(over(10),q(a,Y-1.281,d-k*.172),.032,steel,'rod');
    r.round(...q(a,Y+.027,d+k*.516),.07,.061,steel)
   }
   for(let j=0;j<4;j++)r.beam(q(u-.373,Y-.133-j*.317,d-k*.167),q(u+.373,Y-.133-j*.317,d-k*.167),.054,steel);
   r.hit(...q(u,Y,d+k*.174),.824,1.061,.782,false,t)
  }
  for(let z0 of [-17.487,0]){
   const sign=z0===0?1:-1;
   for(let j=0;j<8;j++){
    const u=j*6.862+1.417;
    box(s,...q(u,Y+.019,z0+sign*1.682),.026,.027,2.045,0xa1937d,t)
   }
  }
 }
 function build(s,r){race(s,r);edge(s,r)}
 return {build}
})();
