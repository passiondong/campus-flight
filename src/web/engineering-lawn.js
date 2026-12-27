'use strict';
// Low camera on the lawn: the vermilion letters lean, the word behind
// them is a narrow upright sans. Original hand-built outline geometry.
// Reference: 2025 CDE welcome slides, p. 2 and the E5 route photo, p. 5.
const EngineeringLawn=(()=>{
 const x=-32.147,z=32.119,a=2.824,scale=1.121;
 function letter(ch){
  const shape=new T.Shape();
  const loop=(p,points)=>{
   p.moveTo(...points[0]);
   for(let q of points.slice(1))if(q.length===6)p.bezierCurveTo(...q);else p.lineTo(...q);
   p.closePath()
  };
  let w=.588;
  if(ch==='N'){
   w=.608;loop(shape,[[0,0],[0,1],[.202,1],[.413,.441],[.413,1],[w,1],[w,0],[.413,0],[.203,.567],[.203,0]])
  }else if(ch==='U'){
   w=.596;loop(shape,[[0,1],[.209,1],[.209,.289],[.211,.146,.388,.146,.388,.286],[.388,1],[w,1],[w,.282],[w,-.098,0,-.098,0,.282]])
  }else if(ch==='S'){
   loop(shape,[[.576,.694],[.364,.694],[.369,.891,.183,.857,.222,.731],[.251,.641,.497,.533,.55,.399],[.653,.142,.487,-.018,.276,-.014],[.082,-.014,-.014,.109,.008,.322],[.221,.322],[.216,.138,.384,.155,.37,.274],[.359,.369,.102,.484,.051,.61],[-.046,.845,.08,1.013,.297,1.013],[.501,1.013,.596,.899,.576,.694]])
  }else if(ch==='E'){
   w=.442;loop(shape,[[0,0],[0,1],[w,1],[w,.811],[.21,.811],[.21,.612],[.422,.612],[.422,.427],[.21,.427],[.21,.19],[w,.19],[w,0]])
  }else if(ch==='G'){
   w=.568;loop(shape,[[.565,.64],[.36,.64],[.354,.733],[.356,.876,.207,.85,.207,.716],[.207,.296],[.207,.134,.375,.13,.375,.297],[.375,.339],[.296,.339],[.296,.507],[w,.507],[w,0],[.476,0],[.452,.063],[.305,-.095,.008,-.024,.002,.279],[.002,.714],[.002,1.106,.543,1.123,.565,.737]])
  }else if(ch==='I'){
   w=.21;loop(shape,[[0,0],[0,1],[w,1],[w,0]])
  }else if(ch==='R'){
   w=.539;loop(shape,[[0,0],[0,1],[.263,1],[.581,1.019,.59,.617,.456,.504],[.534,.473,.509,.257,.535,.021],[.54,0],[.321,0],[.309,.456],[.218,.456],[.218,0]]);
   const h=new T.Path();loop(h,[[.217,.612],[.267,.612],[.344,.613,.348,.822,.26,.822],[.217,.822]]);shape.holes.push(h)
  }else throw Error('Unknown lawn letter '+ch);
  return {shape,w}
 }
 function sign(s){
  const row=Array.from('NUSENGINEERING',letter),pitch=.053;
  const width=row.reduce((t,x)=>t+x.w,0)+pitch*(row.length-1)+.073;
  const g=setAxis(s,x,z,a),ground=(x,z)=>height(...g.pt(x,z))-g.base;
  const y=ground(width*scale/2,.09)+.089;
  const text=new Batch();
  let dx=-width/2;
  for(let [index,{shape,w}] of row.entries()){
   const orange=index<3;
   const geom=new T.ExtrudeGeometry(shape,{depth:.237,curveSegments:10,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:1});
   const p=geom.attributes.position,n=geom.attributes.normal;
   const point=i=>g.v((dx+p.getX(i)+(orange?p.getY(i)*.103:0))*scale,y+.014+p.getY(i)*scale,(p.getZ(i)-.128)*scale);
   for(let i=0;i<p.count;i+=3){
    const t=n.getZ(i),c=orange?(t>.88?0xf23d1d:t>.1?0xd2331d:0xa02215):(t>.88?0xc4c7c7:t>.1?0xa5a6a3:0x808483);
    text.tri(point(i),point(i+1),point(i+2),c,undefined,g.i)
   }
   g.box((dx+w/2)*scale,y+.022,-.021,w*scale+.009,.052,.292,0x373936);
   geom.dispose();
   dx+=w+pitch+(index===2?.073:0)
  }
  const m=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.338,metalness:.221,envMapIntensity:.384});
  m.customProgramCacheKey=()=> 'cde-lawn-letters';
  m.onBeforeCompile=q=>{
   q.uniforms.dusk=Venues.gold;q.uniforms.flood=Venues.night;
   q.fragmentShader='uniform float dusk,flood;\n'+q.fragmentShader.replace('#include <opaque_fragment>',`
    float red=step(.27,diffuseColor.r-diffuseColor.g);
    float gain=mix(.075,.184,dusk)+.672*flood+.144*red;
    outgoingLight=outgoingLight*.828+diffuseColor.rgb*vec3(1.,.95,.887)*gain;
    #include <opaque_fragment>
   `)
  };
  text.build(m,true,true).name='E4 · NUS Engineering';
  const span=width*scale+.058;
  addShape([[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,k])=>g.pt(i*span/2,k*.169)),g.base+y-.545,g.base+y+scale);
  // A slight difference between the grass level and the level bed.
  g.block(0,-.077,span+.153,.493,y-.511,.541,0,0x625a41,0x736a52);
  const bed=courtNursery(g);
  for(let i=0;i<74;i++){
   let u=span*((i+.511)/74-.5);
   let v=.28+.072*Math.cos(2.71*i);
   let h=ground(u,v);
   bed.shrub(u,Math.max(h,y-.21),v,.169,.153,.122,i%3?0x83934a:0x67722c,1.38*i)
  }
  bed.bind(141);
  for(let i=0;i<5;i++){
   const u=(i-2)*1.968,v=.971,h=ground(u,v);
   g.post(u,h+.097,v,.032,.192,0x272a27);
   g.box(u,h+.18,v,.157,.073,.149,0x363836);
   g.box(u,h+.223,v,.121,.014,.093,0xded7ac)
  }
  const trees=[[2.109,-5.673,16.154,9.193,1],[-5.647,-7.812,5.117,2.543,-1],[16.538,-10.474,15.197,8.838,-1]];
  RainTree.stand(g,trees.map(([u,v,h,r,f],j)=>[u,v,h,r,f,ground(u,v),j*3.113+.438,j===0]));
  CourtVerge.ferns(g,2.109,-5.673)
 }
 return {sign,letter}
})();
