'use strict';
// Draped winter panels in each performer's bind pose. Lengths are metres.
// A single draw contains the folds, edging and (on the longer wraps) a tail.
// Neck weights taper down the collar. The loose end follows the upper chest.
const Knitwear=(()=>{
 const designs={
  // warp, check, overstripe, length, wrap direction, knit
  ning:[0x283949,0x7fa5ad,0xe1ba86,.195,-1,0],
  ye:[0xc89b77,0xfff1d9,0x683743,.174,1,1],
  jay:[0x313344,0x79504b,0xe0a56a,0,-1,0],
  maya:[0x8c4235,0xefab5c,0xffedd3,.128,1,0],
  shen:[0x67584d,0xc3ad91,0xc2d0cc,.216,1,0],
  lin:[0xb66e70,0xf2c7bd,0xf2daac,.188,-1,0],
  lan:[0x256167,0x9ed2be,0xeaf8eb,0,-1,1],
  kai:[0x162938,0x34828c,0xe7c99a,0,1,2]
 };
 const tau=2*Math.PI;
 function model(w,id,spec,design){
  const [, , ,length,sign,knit]=design;
  const woman=FaceStudio.female(id);
  const neck=spec.joints.neck[1];
  const k=(neck-.14)/1.38;
  const field=['ye','lin','lan'].includes(id);
  const base=woman?-.02:.002;
  const height=woman?.061:.048;
  const throat=woman?-.023:-.041;
  const bottom=(length?-.169:knit===2?-.103:-.122)-(field?.018:0);
  const xyz=[],tc=[],indices=[],weights=[],bone=[],amb=[];
  const chest=w.bones.indexOf('chest'),joint=w.bones.indexOf('neck'),spine=w.bones.indexOf('spine1');
  const vertex=(x,y,z,u,v,shade,up,down=0)=>{
   xyz.push(x,y+neck,z);tc.push(u,v);amb.push(shade);
   bone.push(chest,joint,spine,0);weights.push(1-up-down,up,down,0)
  };
  function strip(width,rows,lengthways,at){
   const zero=xyz.length/3;
   for(let v=0;v<=rows;v++)for(let u=0;u<=width;u++){
    at(u/width,v/rows);
    if(v&&u){
     const i=zero+v*(width+1)+u,j=i-width-1;
     if(lengthways)indices.push(j-1,i,j,i,j-1,i-1);
     else indices.push(j-1,j,i,i,i-1,j-1)
    }
   }
  }
  const soft=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
  const around=60,rows=24;
  // Reverse the collar fold at the clavicle. Around the sides the fabric
  // must climb over the shoulder, then turn over the lapel at the front.
  const frontZ=h=>{
   const t=soft((.048-h)/.308);
   return (field?.064:.055)+t*(field?(woman?.102:.118):woman?.082:.088)
  };
  strip(around,rows,true,(u,t)=>{
   const a=tau*(u-.5),s=Math.sin(a),c=Math.cos(a);
   const f=Math.max(c,0),back=Math.max(-c,0);
   const low=(field?.008:.005)+bottom*f**1.62-.044*back;
   const high=lerp(height+.011,throat+.014,f**2)+.004*back;
   const q=soft((t-.008)/.972);
   const angle=a-sign*(.4*q+.21*Math.sin(a));
   const wave=Math.sin(q*tau*2.17-1.14*Math.sin(angle*1.8)*sign+.91*c+.13);
   const knot=.009*Math.sin(2*a+.38)*sign;
   const wrap=Math.sin(Math.PI*t);
   const topTurn=1-soft(t/.14),under=soft((t-.866)/.134);
   const tuck=1-.14*under-.251*topTurn;
   const b=.0021*Math.sin(7*a+3*q)+.0018*Math.sin(3*a-2*t);
   const fold=k*(.0042*wave+b)*wrap;
   const tilt=sign*(.006*s+.013*Math.sin(2*a))*(.42+.58*wrap);
   const y=lerp(high,low,q)+tilt+knot*.412+.003*Math.sin(3*a+1.4*t)*wrap;
   const width=k*(.093+(length?.061:.054)*q+.014*wrap);
   const x=(width*tuck+fold)*s;
   const dep=woman?.113:.094;
   let z=base+fold*c;
   if(c<0)z-=dep*tuck*back*(.911+.122*q);
   else{
    const front=frontZ(y)+.021-.006*under;
    const open=soft((f-.091)/.586);
    const corner=(.083+.044*q)*c+base-.008*wrap+.023*topTurn+.011*under;
    z=lerp(corner,front+fold,open)+.008*wrap-.023*topTurn-.011*under;
    // Ease across the point of the lapel, especially below the jaw.
    z+=.016*soft((.971-f)/.224)*open*(1.-q);
   }
   const shade=.92+.134*wave*wrap-.22*under-.27*topTurn;
   vertex(x,y,z,u,vary(t,a,sign),shade,.272*soft((y+.049)/.119))
  });
  function vary(t,a,s){return t+.041*s*Math.sin(a+.53)*Math.sin(Math.PI*t)}
  if(length>0){
   const start=bottom+.087;
   // The front fold begins under the loop, emerging over the coat.
   strip(12,22,true,(u,v)=>{
    const s=u-.5,drop=v*length;
    const x=sign*(.023+.05*v+.011*Math.sin(v*4.3))+.092*s;
    const y=start-drop+sign*.0087*s+.005*Math.sin(4*u+.74)*v;
    const furrow=.0068*Math.cos(u*.78*tau+v)+.0025*Math.cos(2*tau*u+.62);
    const z=frontZ(y)+(field?.011:woman?.022:.014)+furrow-.011*(1.-soft(v/.27))-.168*x*x;
    vertex(x,y,z,.5+(u-.5)*.127,1.25+v*length*5.1,.59+.36*soft(v/.43)+9*furrow,0,soft((drop+.017)/.268)*.17)
   })
  }
  const g=new T.BufferGeometry();
  const put=(key,values,n)=>g.setAttribute(key,new T.Float32BufferAttribute(values,n));
  put('position',xyz,3);put('uv',tc,2);put('clothAO',amb,1);
  put('skinWeight',weights,4);g.setAttribute('skinIndex',new T.Uint8BufferAttribute(bone,4));
  g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
  for(let j=0;j<=rows;j++){
   const i=j*(around+1),h=i+around,ns=g.attributes.normal;
   const norm=new V().fromBufferAttribute(ns,i).add(new V().fromBufferAttribute(ns,h)).normalize();
   for(let t of [i,h])ns.setXYZ(t,norm.x,norm.y,norm.z)
  }
  return g
 }
 function prepare(w){
  for(const [id,d] of Object.entries(designs)){
   const spec=w.models.get(id);if(!spec?.coats)continue;
   const name='Knit / '+id;
   const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.887,side:T.DoubleSide,envMapIntensity:.198});
   m.userData.knit=id;m.name=name;
   w.materials.set(name,m);
   spec.coats=[...spec.coats,[name,model(w,id,spec,d)]]
  }
 }
 function shade(a,m){
  const d=designs[m.userData.knit];
  m.customProgramCacheKey=()=> 'woven-wrap-1';
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{
    warpDye:{value:new T.Color(d[0])},weftDye:{value:new T.Color(d[1])},trimDye:{value:new T.Color(d[2])},
    knit:{value:d[5]},warmLight:a.interior,garment:a.clothing,napMap:{value:SkinLight.pores()}
   });
   const signature='varying vec2 threadUV;varying float foldShadow;\n';
   s.vertexShader=signature+'attribute float clothAO;\n'+s.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\n threadUV=uv;foldShadow=clothAO;');
   s.fragmentShader=signature+`
    uniform float knit, warmLight;
    uniform vec3 warpDye,weftDye,trimDye,garment;
    uniform sampler2D napMap;
    float wale(float x,float r){
     float aa=clamp(fwidth(x)*.67,.003,.26);
     return 1.-smoothstep(r-aa,r+aa,abs(fract(x+.5)-.5));
    }
   `+s.fragmentShader.replace('#include <map_fragment>',`
    vec2 p=threadUV*vec2(8.,2.04);
    vec3 wool=mix(warpDye,garment,.206);
    if(knit<.5){
     vec2 f=vec2(wale(p.x,.189),wale(p.y,.149));
     wool=mix(wool,weftDye,.27*f.x+.28*f.y+.18*f.x*f.y);
     wool=mix(wool,trimDye,.582*max(wale(p.x+.313,.017),wale(p.y+.291,.016)));
     wool=mix(wool,weftDye,.21*max(wale(p.x-.234,.019),wale(p.y-.197,.018)));
    }else if(knit<1.5){
     float braid=p.x*4.+.156*sin(26.*p.y);
     wool=mix(wool,weftDye,.517+.16*cos(6.283*braid)*(1.-smoothstep(.09,.43,fwidth(braid))));
     wool=mix(wool,trimDye,.36*wale(p.y-.232,.041));
    }else{
     float tape=threadUV.y-.032*sin(p.x*1.57);
     wool=mix(wool,weftDye,.83*wale(tape+.282,.103));
     wool=mix(wool,trimDye,.83*wale(tape+.434,.016));
    }
    vec2 st=p*vec2(22.,28.);
    float sharp=1.-smoothstep(.13,.61,fwidth(st.x)+fwidth(st.y));
    float rib=cos(6.283*st.x+1.24*cos(st.y*3.14));
    float slub=texture2D(napMap,st*.0364).r;
    diffuseColor.rgb=wool*foldShadow*(.902+.177*slub+.117*sharp*rib);
   `).replace('#include <opaque_fragment>',`
    float edge=pow(1.-min(1.,abs(dot(normal,normalize(vViewPosition)))),3.);
    outgoingLight+=diffuseColor.rgb*(warmLight*.371+.212*edge)+.016*edge;
    #include <opaque_fragment>`)
  }
 }
 return {prepare,shade}
})();
