'use strict';
// Visible from Kent Ridge. Quays follow the 2021 shoreline. The distribution
// of gantries, hulls and stacks is illustrative and never uses live traffic.
const PasirPanjang=(()=>{
 const vertexShader=`${RegionalDepth}
  attribute vec2 harbour;
  uniform vec3 lightDir;
  uniform float nightTime,sunset,storm;
  varying vec3 colour;
  varying vec2 pattern;
  varying float layer;
  varying float r;
  varying float ratio;
  void main(){
   vec4 site=instanceMatrix*vec4(position,1.);
   vec4 eye=viewMatrix*site;
   r=length(eye.xyz);
   gl_Position=regionalClip(site.xyz,eye.xyz,r);
   vec3 n=normalize(mat3(instanceMatrix)*normal);
   float sun=max(dot(lightDir,n),0.);
   vec3 light=mix(vec3(1.224,1.131,1.022),vec3(1.38,.646,.285),sunset);
   vec3 shade=mix(vec3(.39,.458,.516),vec3(.344,.386,.449),sunset);
   colour=instanceColor*(shade+light*(.07+.93*sun)*(1.-storm*.66));
   layer=harbour.x;
   vec2 size=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));
   pattern=.071*size*(position.xz+.5)+harbour.y;
   ratio=n.y;
  }`;
 const fragmentShader=`
  varying vec3 colour;
  varying vec2 pattern;
  varying float layer;
  varying float r;
  varying float ratio;
  uniform vec3 horizon;
  uniform float nightTime,sunset,storm;
  float hash(vec2 p){
   vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
  }
  void main(){
   vec3 base=colour;
   vec3 lamps=vec3(0.);
   if(layer>.5&&layer<1.5){
    vec2 box=pattern*vec2(1.,2.7);
    float kind=hash(floor(box));
    vec3 paint=kind<.205?vec3(.463,.199,.132):kind<.51?vec3(.118,.271,.495):kind<.71?vec3(.597,.621,.596):kind<.899?vec3(.148,.367,.316):vec3(.664,.224,.081);
    float line=min(fract(box.x),fract(box.y));
    base*=paint*(.738+.26*smoothstep(.022,.135,line));
    lamps=vec3(.162,.079,.035)*smoothstep(.71,.968,kind);
   }else if(layer>1.5&&layer<2.5){
    float l=fract(.376*pattern.x);
    base*=1.-.22*smoothstep(.937,1.,l);
    lamps=vec3(.96,.556,.188)*(.057+.593*smoothstep(.854,.963,l))*max(.04,ratio);
   }else if(layer>2.5){
    lamps=vec3(1.62,.632,.154);
   }
   base=mix(base,base*vec3(.063,.086,.144)+lamps,nightTime);
   vec3 air=mix(vec3(.137,.264,.404),vec3(.583,.342,.289),sunset);
   air=mix(air,horizon,.22+.59*storm);
   air=mix(air,vec3(.012,.021,.049),nightTime);
   float haze=1.-exp(-max(0.,r-485.)*(.000112+.000351*storm+.000057*sunset));
   gl_FragColor=vec4(mix(base,air,min(.971,haze+.092)),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`;
 function build(u){
  if(D.k!=='nus')return;
  const rows=[],raw=[];
  const steel=0x557c58,spreader=0x387061,iron=0x37514e,stack=0xd1d0d1;
  const ivory=0xfffcf5,lamp=0xffd088;
  let seq=1875;
  const rng=()=>((seq=Math.imul(48271,seq)&2147483647)/2147483648);
  const up=new V(0,1,0),matrix=new T.Matrix4();
  function quay(x,z,X,Z,N,depth,sense,ships){
   const axis=Math.atan2(Z-z,X-x),c=Math.cos(axis),s=Math.sin(axis),length=Math.hypot(X-x,Z-z);
   const rotation=new T.Quaternion().setFromAxisAngle(up,-axis);
   const at=(a,b,h)=>new V(x+c*a-s*b*sense,h-D.base,z+s*a+c*b*sense);
   function box(a,b,h,width,tall,wide,tint,type=0){
    matrix.compose(at(a,b,h),rotation,new V(width,tall,wide));
    rows.push([matrix.clone(),tint]);raw.push(type,Math.round(rng()*894))
   }
   function arm(a,b,r,col){
    const A=at(...a),B=at(...b),span=A.distanceTo(B);
    const q=new T.Quaternion().setFromUnitVectors(up,B.clone().sub(A).normalize());
    matrix.compose(A.lerp(B,.5),q,new V(r,span+.4,r));
    rows.push([matrix.clone(),col]);raw.push(0,0)
   }
   if(ships===null){
    // Anchored hulls beyond the channel. The silhouette and paint are
    // varied procedurally instead of looking up individual vessels.
    const tanker=rng()>.47;
    box(length*.48,0,2,length*.94,16,44,tanker?0x35333a:0x233048);
    box(length*.95,0,3,length*.096,15,30,0x242f48);
    box(length*.435,0,1,length*.958,4.6,46,tanker?0x9b3032:0xab522e);
    if(tanker){
     box(length*.55,0,10.7,length*.742,4,34,0x936356);
     for(let i=0;i<5;i++)box(length*(.235+.153*i),0,14,4.9,8,7,0x77685b)
    }else{
     box(length*.546,0,17,length*.69,19,39,stack,1)
    }
    box(length*.137,0,21,18,37,34,ivory);
    box(length*.137,0,35,19,3.8,42,0x465876,2);
    box(length*.123,0,39,23,3.3,42,ivory);
    box(length*.113,0,47,2.3,16,2.5,iron);
    box(length*.113,0,55,4.5,4,4.5,lamp,3);
    box(length*.083,0,26,9,25,10,0xb84733);
    return
   }
   if(!N){
    const strips=Math.floor(length/201);
    for(let i=0;i<strips;i++){
     const span=length/strips;
     for(let j=0;j<depth;j+=41){
      const led=(i+.095)*span;
      const h=7+rng()*10;
      if(j===0&&i%2===0)box(led+span*.4,22,11,span*.768,22,36,0xaab2b8,2);
      else if(rng()>.078)box(led+span*.41,j+19,3+h*.5,span*(.794+rng()*.152),h,24.6+rng()*4.5,stack,1);
      if((j/41+i)%5===1){
       box(i*span+1,j+14,18,3.4,38,3.4,iron);
       box(i*span+1,j+14,38,7.71,4,8,lamp,3)
      }
     }
    }
    return
   }
   box(length*.5,18,-2,length,14,52,0x888b81,2);
   box(length*.5,-5,2,length,5,7,0x464a43);
   // Long container fingers leave open lanes for transverse vehicles.
   const bays=Math.floor(length/259),racks=Math.floor((depth-55)/38);
   for(let i=0;i<bays;i++)for(let j=0;j<racks;j++){
    const w=length/bays;
    if(rng()<.096)continue;
    const h=7+10*rng();
    box((i+.48)*w,69+38*j,1+h*.5,w*(.729+rng()*.175),h,25+rng()*6.2,stack,1);
    if(j%3===2&&i%2===1){
     box(i*w+3,69+j*38,15,3.4,42,3.4,iron);
     box(i*w+3,69+j*38,36,7,4,7,lamp,3)
    }
   }
   // Quay crane portals, legs, waterside and landside booms, stays.
   for(let i=0;i<N;i++){
    const a=length*(i+.36+.23*rng())/N;
    const fixed=(i%6===3||i%6===4)&&!ships.some(t=>Math.abs(t*length-a)<174);
    const grey=i%8!==2,paint=grey?steel:0x99ab4c;
    for(const k of [-1,1]){
     const base=a+k*9;
     for(let offset of [3,33])arm([base,offset,3],[a+6*k,offset+1,55],4.21,paint);
     arm([base,2,21],[base,33,51],2.64,paint);
     arm([a+k*6,6,53],[a+k*5,12,92],3.67,paint);
     arm([a+k*6,12,92],[a+k*6,51,55],1.78,iron);
     arm([a+k*6,11,89],[a+k*6,fixed?-32:-63,fixed?108:56],1.74,iron);
     arm([a+k*6,61,55],[a+k*6,0,55],4.91,paint);
     arm([a+k*6,0,55],[a+k*6,fixed?-43:-84,fixed?124:55],4.152,spreader)
    }
    box(a,26,54,18,8,22,0x759881);
    box(a,11.67,91,14,5,6.4,paint);
    box(a,11.67,94,4.1,2.7,4.1,lamp,3);
    box(a,53,55,13.7,8.7,8.9,paint)
   }
   for(const t of ships){
    const a=t*length,L=264+rng()*58;
    box(a,-42,2,L,18,48,0x222d3e);
    box(a+L*.484,-42,3,36,15,35,0x25374d);
    box(a,-42,.57,L+1,5.3,50,0xab3726);
    box(a+9,-42,14,L*.819,17.4,44,stack,1);
    box(a-L*.408,-42,19,17,37,36,ivory);
    box(a-L*.408,-42,36,18,4,44,0x25374d);
    box(a-L*.408,-42,39,21,2,44,ivory);
    box(a-L*.447,-42,26,9,25.8,9,0x9d4c29)
   }
  }
  quay(-2773,1948,-571,3298,19,457,-1,[.214,.437,.82]);
  quay(-466,3277,158,2247,10,258,-1,[.653]);
  quay(-1891,1437,-721,2151,10,273,1,[.443]);
  quay(208,2203,1177,2786,8,189,-1,[.25,.642]);
  quay(1218,2797,355,4276,17,327,-1,[.194,.513,.84]);
  quay(1156,4713,2113,3076,16,361,-1,[.246,.456,.716]);
  quay(-2287,1463,-724,2420,0,208,1,[]);
  quay(-649,2192,-344,1667,0,173,1,[]);
  quay(-288,1942,146,2207,0,169,1,[]);
  quay(1551,3095,818,4380,0,78,-1,[]);
  for(const endpoints of [[-3421,2845,-3164,2991],[-2499,3347,-2188,3385],[-3377,4016,-3093,4099],
    [-953,3922,-659,3984],[-615,4688,-326,4796],[2082,4223,2309,4054],[3030,4667,2769,4593]]){
    quay(...endpoints,0,0,1,null)
  }
  const geometry=new T.BoxGeometry();
  geometry.setAttribute('harbour',new T.InstancedBufferAttribute(new Float32Array(raw),2));
  const m=new T.ShaderMaterial({
   uniforms:{ring:u.ring,lightDir:u.lightDir,horizon:u.horizon,sunset:u.dusk,nightTime:u.dark,storm:u.rain},
   vertexShader,fragmentShader
  });
  const o=new T.InstancedMesh(geometry,m,rows.length);
  const colour=new T.Color();
  for(let i=0;i<rows.length;i++){
   o.setMatrixAt(i,rows[i][0]);o.setColorAt(i,colour.setHex(rows[i][1]))
  }
  o.name='Pasir Panjang · distant wharves';o.userData.transient=true;o.renderOrder=934;
  o.computeBoundingSphere();world.add(o);
  const count=rows.length;rows.length=raw.length=0;
  // Buildings and Kent Ridge obscure the port from most streets.
  o.onBeforeRender=(gl,sc,cam)=>{
   o.count=cam.position.y>14||cam.position.z>467?count:0
  }
 }
 return {build}
})();
