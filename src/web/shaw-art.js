'use strict';
// Interpretations of The Confluence and The Faculty Square from the
// Alumni Complex and Museum guides. The hidden sides and the individual
// stones are designed for this walk, not scans of the sculptures.
const ShawArt=(()=>{
 const {q,p,t}=ShawTerrace;
 const cream=0xdcd9cb,edge=0x595a53,brown=0x9c754b,metal=0x878987,slate=0x515250;
 function weld(group){
  // Save the smoothed tube and marble normals in two indexed batches.
  // These works are fixed; there is no need for a node per section.
  let pos=[],ns=[],idx=[],m=group.children[0].material;
  const g=new T.BufferGeometry();
  for(let item of group.children){
   item.updateMatrix();
   const geom=item.geometry.applyMatrix4(item.matrix);
   let k=pos.length/3;
   for(let n of geom.index.array)idx.push(k+n);
   pos.push(...geom.attributes.position.array);
   ns.push(...geom.attributes.normal.array);
   geom.dispose()
  }
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(ns,3));g.setIndex(idx);
  const mesh=new T.Mesh(g,m);mesh.name=group.name;mesh.receiveShadow=true;
  group.clear();group.add(mesh)
 }
 function read(sculpture){
  if(!walking||!openPanel('shawArt',sculpture?'The Confluence':'The Faculty Square',true))return;
  const a=document.createElement('p');
  a.textContent=sculpture?'五道不锈钢环从同一点出发，起伏交错。沿草坡绕半圈，看看它们怎样从正面的圆环变成侧面的波浪。':'广场的 13 件大理石雕塑由校友、学生和教职员在雕塑家 Chong Fah Cheong 指导下共同完成，分别代表 2007 年的 13 个院系。这里按照片重现了广场和雕塑群的大致形态。';
  panel.append(a);
  button(panel,sculpture?'去学院广场':'去看五道金属环',()=>{closePanel();WalkIn.go(sculpture?'shsquare':'shrings')},'row');
  button(panel,'继续漫步',closePanel)
 }
 function rings(s,r){
  const x=11.992,z=4.196,a=.089,angle=t+a,c=Math.cos(a),d=Math.sin(a);
  const at=(dx,dy,dz)=>q(x+c*dx-d*dz,dy,z+d*dx+c*dz);
  r.part('granite',...at(0,.124,0),2.382,.333,1.221,slate,-angle);
  r.part('metal',...at(0,.319,0),2.267,.078,1.161,metal,-angle);
  r.part('metal',...at(.051,.373,0),1.246,.039,.695,cream,-angle);
  r.hit(...at(0,0,0),2.493,.957,1.267,false,angle);
  r.shade(...at(0,0,0),2.389,1.371,1.621,.724);
  const loops=new T.Group();loops.name='The Confluence · five rings';
  const chrome=new T.MeshStandardMaterial({color:0xb0b8bb,metalness:.84,roughness:.186,envMapIntensity:.45});
  chrome.customProgramCacheKey=()=> 'sh-chrome';
  chrome.onBeforeCompile=o=>{
   o.uniforms.nightLevel=Venues.night;
   o.fragmentShader='uniform float nightLevel;\n'+o.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 vRef=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float b=vRef.y+.044*cos(vRef.x*17.)+.015*sin(vRef.z*37.);
    float narrow=pow(clamp(1.-abs(b-.231),.0,1.),32.);
    vec3 air=mix(vec3(.399,.556,.677),vec3(.744,.812,.847),smoothstep(.18,.782,b));
    vec3 dark=mix(vec3(.26,.23,.146),vec3(.033,.037,.042),smoothstep(-.785,-.286,b));
    vec3 gloss=mix(dark,air,smoothstep(.076,.116,b));
    outgoingLight=outgoingLight*.202+gloss*(.78-.643*nightLevel)+vec3(.252,.238,.202)*narrow;
    #include <opaque_fragment>
   `)
  };
  for(let j=0;j<5;j++){
   const path=[];
   let k=j-2;
   for(let i=0;i<44;i++){
    let h=i/44*tau,l=(1-Math.cos(h))*.5;
    let radius=1.547+.186*Math.sin(3*h+.691*j)+.109*Math.sin(2*h+.52*j);
    let u=(.976+radius*.503)*Math.sin(h)+.219*Math.sin(2.027*h+k*.826)*l+.176*k*l;
    let y=.426+2*l*(1.528+.116*Math.cos(2*h+.973*j)+.074*Math.cos(4*h-.873*j));
    let v=.047*k*(1-l)+(.169*k+.55*Math.sin(2*h+.973*j))*Math.sqrt(l);
    path.push(new V(...at(u,y,v)))
   }
   const curve=new T.CatmullRomCurve3(path,true,'centripetal');
   const tube=new T.Mesh(new T.TubeGeometry(curve,90,.039,9,true),chrome);
   tube.castShadow=false;loops.add(tube)
  }
  weld(loops);r.root.add(loops);
  for(let i of [-1,1]){
   for(let [u,y,w]of [[1.522,.761,.61],[1.657,1.637,.592],[1.595,2.494,.682]]){
    r.hit(...at(i*u,y-.41,0),w,.902,1.185,false,angle)
   }
  }
  r.print.sign('THE CONFLUENCE',...at(0,.174,.624),1.431,.165,-angle,'#464946','#f1e6c6');
  for(let k of [-1,1])r.action(...at(0,0,k*.654),2.644,'看雕塑 · The Confluence',()=>read(true),.323,1.785)
 }
 function square(s,r){
  const places=[[6.569,-3.514],[8.429,-6.203],[11.252,-10.305],[13.619,-13.889],[16.618,-17.957],
   [2.313,-6.114],[3.871,-8.309],[7.717,-13.792],[10.138,-17.258],[14.271,-6.042],[17.985,-6.027],[20.379,-10.206],[21.647,-14.532]];
  const marble=0xe2e0d6,light=0xf1eee9;
  const stones=new T.Group();stones.name='The Faculty Square · 13 works';r.root.add(stones);
  const mat=new T.MeshStandardMaterial({color:0xe7e5df,roughness:.609,envMapIntensity:.512,emissive:0x242322});
  mat.customProgramCacheKey=()=> 'shaw-carrara';
  mat.onBeforeCompile=o=>{
   o.vertexShader='varying vec3 stoneCoords;\n'+o.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstoneCoords=position;');
   o.fragmentShader='varying vec3 stoneCoords;\n'+o.fragmentShader.replace('#include <map_fragment>',`
    vec3 s=stoneCoords;
    float u=sin(44.*(s.y+.281*s.x+.224*s.z)+sin(23.*s.x)+sin(27.*s.z));
    float g=sin(28.*(s.y+s.z)+s.x*41.)*.1;
    float k=smoothstep(.756,.973,u+g);
    diffuseColor.rgb*=vec3(1.-.117*k,1.-.114*k,.993-.083*k);
   `)
  };
  function node(geo,at,rx=0,ry=0,rz=0){
   const m=new T.Mesh(geo,mat);
   m.position.set(...at);m.rotation.set(rx,ry,rz,'YXZ');
   m.receiveShadow=true;stones.add(m);return m
  }
  for(let [i,[x,z]] of places.entries()){
   const a=t+(i<5?-1.036:i<9?2.18:-.083);
   const locate=(u,h,v=0)=>{
    const [X,Z]=p(x,z);return [X+u*Math.cos(a)-v*Math.sin(a),h,Z+u*Math.sin(a)+v*Math.cos(a)]
   };
   r.part('granite',...locate(0,.163),.594,.307,.601,edge,-a);
   r.box(...locate(0,.316),.637,.035,.603,0x777367,-a);
   r.box(...locate(0,.365),.45,.087,.485,light,-a);
   r.print.sign(String(i+1).padStart(2,'0'),...locate(0,.188,.306),.107,.099,-a,'#756240','#fff2bc');
   r.hit(...locate(0,.001),.631,1.566,.629,false,a);
   r.shade(...locate(0,0),.623,.638,.678,.468);
   r.action(...locate(0,.001),1.459,'学院广场 · '+String(i+1).padStart(2,'0'),()=>read(false),.316,.227);
   if(i===1||i===3||i===6||i===11){
    const c=i===3?.89:.57,h=i===6?.24:.172;
    for(let j=0;j<2;j++){
     const b=new T.TorusGeometry(.185,.089,8,36,2*PI);
     node(b,locate((j-.5)*h,.673+j*.439,.047*(j-.5)),.119,-a+c*(j-.5),i===11?-.726:.165).scale.set(.821,1.225,1)
    }
    continue
   }
   if(i===2||i===8||i===10){
    for(let j of [-1,1]){
     const spiral=[];
     for(let l=0;l<19;l++){
      let h=l/18,u=h*5.225+(j+1)*PI*.5;
      spiral.push(new V(...locate(.146*Math.sin(u),.472+h*.826,.131*Math.cos(u))))
     }
     node(new T.TubeGeometry(new T.CatmullRomCurve3(spiral),26,.093,8,false),[0,0,0])
    }
    r.part('soft',...locate(0,1.289),.258,.138,.182,marble,-a);
    continue
   }
   if(i===4||i===9||i===0){
    for(let j=0;j<5;j++){
     const h=.501+j*.194;
     const m=node(new T.CylinderGeometry(.277,.251,.191,4),locate(0,h),0,-a+.815+j*(i===9?-.175:.16),i===0?.089*Math.sin(j*3):0);
     m.scale.x=i===4?.795:1.229;
     r.box(...locate(0,h-.095),.252,.037,.236,0xe2ded2,-a);
     r.box(...locate(0,h+.016,.223),.148,.026,.043,0xcac8bc,-a)
    }
    continue
   }
   let path=[];
   for(let j=0;j<=36;j++){
    const h=j/36;
    path.push(new T.Vector2(.152+.047*Math.cos(h*15.681)+.018*Math.sin(i*h*3.115),h*.967))
   }
   const shape=new T.LatheGeometry(path,18),pos=shape.attributes.position;
   for(let j=0;j<pos.count;j++){
    const y=pos.getY(j),a=y*.53*i,x=pos.getX(j),z=pos.getZ(j);
    pos.setX(j,x*1.338+.057*Math.sin(a));pos.setZ(j,z*.744+.077*Math.cos(a))
   }
   shape.computeVertexNormals();node(shape,locate(0,.403),0,-a);
   r.part('disc',...locate(0,1.379),.221,.051,.209,0xe3ddd8,-a)
  }
  weld(stones)
 }
 function build(s,r){rings(s,r);square(s,r)}
 return {build}
})();
