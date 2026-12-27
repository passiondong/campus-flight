'use strict';
// E4 grass court. The perforated turf blocks, red apron, spill-over
// planting and coffered eaves can all be seen in the OAM panorama. The
// raised steps and faceted upper facade follow the architect's later view.
const CourtVerge=(()=>{
 let state=9846502;
 const random=()=>((state=Math.imul(state,1664525)+1013904223)>>>0)/4294967296;
 const ground=(s,x,z)=>height(...s.pt(x,z))-s.base;
 // Both surfaces are generated in metres. Grass within each long slot
 // grows over the shadow under the bevel in little groups, rather than
 // repeating the same painted square on every stone.
 function skin(porous){
  const n=porous?768:512,c=canvas(n,n);
  const box=(x,y,w,h,r,col)=>{
   c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
  };
  c.fillStyle=porous?'#756651':'#976b53';c.fillRect(0,0,n,n);
  if(porous){
   for(let i=0;i<8;i++)for(let j=0;j<16;j++){
    let x=i*96,y=j*48,t=Math.floor(random()*19),g=t+137;
    box(x+1,y+1,94,45,4,'#776651');
    box(x+2,y+1,93,43,3,'#bcb29b');
    box(x+2,y+2,92,42,3,'rgb('+(g+25)+','+(g+6)+','+(g-15)+')');
    for(let k=0;k<3;k++){
     let u=x+k*30+8,v=y+8;
     const grass=['#726844','#5a4e36','#644f38','#756539','#646834'][Math.floor(random()*5)];
     box(u-.34,v,21,31,2.8,'#b3aa93');
     box(u,v-.64,21,30,2,'#423927');
     box(u+2,v+3,18,26,1.8,grass);
     let len=12+random()*66;
     for(let l=0;l<len;l++){
      let a=u+2+18*random(),b=v+3+25*random();
      c.strokeStyle=['#455627','#71613c','#a29452','#978358','#5f702a','#7f8b36','#453127'][Math.floor(random()*7)];
      c.lineWidth=random()*1.71+.61;
      c.beginPath();c.moveTo(a,b);c.lineTo(a+random()*10-5,b-1-random()*10);c.stroke()
     }
    }
   }
   for(let k=0;k<10751;k++){
    const x=random()*n,y=random()*n;
    c.fillStyle=random()<.4?'#61432e30':'#e0d6b43f';
    c.fillRect(x,y,random()*2.813+.58,random()*1.016+.7)
   }
  }else{
   for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    let x=i*n/3,y=j*n/3,t=Math.floor(random()*11);
    box(x+.6,y+.6,n/3-1.2,n/3-1.2,.66,'rgb('+(183+t)+','+(106+t)+','+(84+t)+')')
   }
  }
  let img=c.getImageData(0,0,n,n);
  const v=img.data;
  for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k+=4){
   const xx=x*tau/n,yy=y*tau/n;
   const d=(random()-.5)*51+5*Math.cos(xx*3+yy*6)+3*Math.cos(xx*13-yy*7)+3*Math.cos(xx*8+yy*19);
   v[k]+=d;v[k+1]+=d;v[k+2]+=d
  }
  c.putImageData(img,0,0);
  const map=texture(c,true);map.anisotropy=8;return map
 }
 function lay(s,porous,plots){
  const uv=[],pos=[],rgb=[],ids=[];
  const mat=new T.MeshStandardMaterial({map:skin(porous),vertexColors:true,roughness:porous?.956:.773,metalness:.023,envMapIntensity:.364});
  const f=porous?3.309:3.604;
  for(let [x,z,X,Z]of plots){
   const n=Math.ceil((X-x)/.571),m=Math.ceil((Z-z)/.571);
   let base=pos.length/3;
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    let u=lerp(x,X,i/n),v=lerp(z,Z,j/m),[a,b]=s.pt(u,v);
    let lift=porous?.088:.084;
    if(porous&&v>29.627)lift=.088-clamp((v-29.627)*.028,0,.037);
    pos.push(a,height(a,b)+lift,b);
    uv.push(u/f,v/f);
    let moss=Math.pow(.5+.277*Math.cos(.73*v+.424*u)+.223*Math.sin(1.359*u-.78*v),3);
    let t=.848+.042*Math.sin(u*2.13+v*.715)+.044*Math.cos(v*.982-u*.343)+random()*.236;
    let g=porous?moss:.037;
    rgb.push(t*(1-g*.36),t*(1-g*.095),t*(1-g*.471));
    if(i&&j){
     const k=base+j*(n+1)+i;
     ids.push(k-n-2,k-1,k-n-1,k-n-1,k-1,k)
    }
   }
  }
  const geo=new T.BufferGeometry();
  for(let [key,data,k]of [['position',pos,3],['uv',uv,2],['color',rgb,3]])geo.setAttribute(key,new T.Float32BufferAttribute(data,k));
  geo.setIndex(ids);geo.computeVertexNormals();
  const o=mesh(geo,mat,false,true);o.name=porous?'E4 · grass pavers':'E4 · apricot walk'
 }
 function paths(s){
  lay(s,true,[[-48.278,24.294,-17.234,29.563],[-48.278,29.563,-37.128,41.674],[-48.278,41.674,-42.126,46.339]]);
  lay(s,false,[[-43.178,18.724,-16.743,24.294],[-7.149,18.745,11.364,24.178]]);
  for(let [x,X]of [[-43.132,-16.912],[-6.917,11.391]]){
   const count=Math.ceil((X-x)/.47);
   for(let i=0;i<count;i++){
    let u=lerp(x,X,(i+.5)/count),v=x< -9?24.154:24.045;
    const h=ground(s,u,v)+.105;
    s.f.box(...s.v(u,h,v),(X-x)/count-.013,.065,.203,0xaba698,-s.angle);
    s.f.box(...s.v(u,h+.018,v-.161),(X-x)/count,.031,.101,0x555553,-s.angle)
   }
  }
 }
 function beds(s){
  const plants=courtNursery(s);
  function pot(x,z,width,leaf){
   const y=ground(s,x,z)+.082;
   s.box(x,y+.312,z,width-.129,.622,1.267,0xb4b2a7);
   s.box(x,y+.688,z,width,.161,1.417,0xdddace);
   s.f.box(...s.v(x,y+.779,z),width-.126,.044,1.277,0x443c28,-s.angle);
   // Low, arching fern crowns reach both the brick and grass edges.
   for(let k of [-1,1]){
    for(let j=0;j<7;j++){
     const u=x+(j-3)*width*.134,v=z+k*(.47+.159*random());
     const col=[0x77af27,0x5e9124,0x8fad2c,0x6d9a33][Math.floor(random()*4)];
     plants.shrub(u,y+.904,v,.498,.439,.431,col,.161*j);
     plants.shrub(u,y+.612-.188*random(),v+k*.187,.281,.349+.093*random(),.235,col,.336*j);
     SlopeGarden.tuft(s,u,y+.102,v+k*.297,.414,.936,1,.832)
    }
   }
   SlopeGarden.bed(s,x-width*.46,z,x+width*.46,z,.984,.916,1,y+.711);
   if(!leaf)return;
   const high=3.789+random()*.723;
   for(let k=0;k<3;k++){
    const a=1.776*k+.213,c=Math.cos(a),f=Math.sin(a);
    const top=[x+c*.288,y+high,z+f*.31];
    brace(s,[x+c*.053,y+.61,z+f*.053],top,.039,0x89745b,7);
    for(let j=0;j<8;j++){
     let angle=2.399*j+a,d=.834*random()+.503;
     const u=x+Math.cos(angle)*d,v=z+Math.sin(angle)*d,h=y+high+(1.332-d)*1.783+random()*.626;
     let joint=[(top[0]+u)*.5,h-.281,(top[2]+v)*.5];
     brace(s,top,joint,.018,0x715e3e,5);brace(s,joint,[u,h,v],.011,0x635c3b,5);
     plants.shrub(u,h,v,.558+.232*random(),.317+random()*.24,.576,[0x58873c,0x698832,0x4e6922][j%3],angle)
    }
   }
  }
  pot(-36.914,22.123,2.057,true);pot(-26.278,22.695,2.852,true);
  pot(-22.75,22.649,2.8,false);pot(-5.827,22.753,2.479,true);
  pot(1.065,22.743,2.248,false);pot(7.483,22.686,2.613,true);
  plants.bind(176)
 }
 function colonnade(s){
  const f=(...args)=>ArtsLink.shellBox(s,...args);
  // Green-tinted clerestory, coffered beam grid and surface pipe along
  // the underside of the screen. The recessed glass remains behind it.
  for(let b=0;b<9;b++){
   let u=-30.023+7.543*b;
   f(u+3.764,7.931,17.188,7.591,.089,1.993,0xc7c6bb);
   f(u+3.764,7.665,16.238,7.592,.151,.121,0xe9e4dc);
   f(u+3.764,7.498,17.957,7.602,.075,.071,0x843928);
   for(let j=0;j<6;j++){
    f(u+1.256*j,7.751,17.426,.145,.326,2.466,0xe2e0d5);
    if(j%3===1)f(u+1.256*j,7.524,17.936,.036,.23,.117,0x6b7773)
   }
  }
  for(let u of [-30.029,-.044,15.191,30.278]){
   const x=u-.362;
   f(x,1.701,18.73,.08,.688,.074,0x72838f);
   const o=mesh(new T.CircleGeometry(.264,27),new T.MeshBasicMaterial({color:0x1d376a}),false,false);
   o.name='E4 · information';o.position.set(...s.v(x,1.917,18.784));o.rotation.y=-s.angle;
   s.sign('i',x,1.909,18.797,.18,.351,'#f3fff8');
   f(x,1.353,18.713,.465,.336,.034,0xd7d6cf);
   for(let j=0;j<3;j++)f(x,1.451-.072*j,18.739,.341-j*.039,.024,.024,j===0?0x457387:0x8c867e)
  }
  for(let x of [-30.971,-.97]){
   const z=19.537,y=ground(s,x,z)+.087;
   f(x,y+.046,z,.488,.083,.488,0xbb5245);
   for(let j=0;j<8;j++){
    const h=y+.083+.091*(j+.5);
    s.f.post(...s.v(x,h,z),.194-j*.021,.102,j===4||j===5?0xf2eee6:0xdd5039)
   }
  }
 }
 function work(s){state=9846502;paths(s);beds(s);colonnade(s)}
 // Bird's nest ferns on the old rain tree. Two half leaves share a
 // bent midrib, so that the crown also reads from underneath.
 function ferns(s,x,z){
  let rng=937;
  const r=()=>(rng=48271*rng%2147483647)/2147483647;
  const y=ground(s,x,z),leaf=new Batch();
  function nest(dx,h,dz,size){
   let u=x+dx,v=z+dz;
   for(let i=0;i<19;i++){
    const a=i*2.399+.177*r(),w=.092+.026*r(),d=.431+.314*r(),high=.396+.438*r(),flatten=.37+.681*r();
    const c=Math.cos(a),t=Math.sin(a);
    const p=(f,g=0)=>{
     let k=size*f*d,m=w*g*size*Math.pow(Math.max(0,Math.sin(PI*f)),.65);
     return s.v(u+c*k-t*m,y+h+size*(f*high*(2-1.377*flatten*f)-Math.abs(m)*.42+.017*Math.sin(f*12)),v+t*k+c*m)
    };
    for(let k of [-1,1]){
     let tone=k<0?[0x3a662d,0x486d30,0x679934][i%3]:[0x779a36,0x568637,0x789834][i%3];
     for(let j=0;j<5;j++){
      const a=j/5,b=(j+1)/5;
      if(j)leaf.tri(p(a),p(a,k),p(b),tone);
      if(j<4)leaf.tri(p(b),p(a,k),p(b,k),tone)
     }
    }
   }
  }
  nest(-.443,2.334,.203,.991);nest(.233,1.934,.143,.711);
  nest(.198,3.014,.187,1.218);nest(-.11,2.527,.278,.681);
  nest(.137,3.848,-.19,.893);nest(.532,3.812,.143,.707);
  for(let i=0;i<13;i++){
   const a=i*2.277;
   nest(.346*Math.cos(a)-.146,1.377+2.448*r(),.338*Math.sin(a)-.04,.173+.274*r())
  }
  leaf.build(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),false,true).name='E4 · canopy ferns';
  // Restrained shrubs behind the letter bed keep the sight line clear.
  const bed=courtNursery(s);
  for(let j=0;j<13;j++){
   const a=-6.8+.373*j,b=-7.114+.659*Math.sin(.141*j);
   bed.shrub(a,ground(s,a,b)+.557,b,.736,.668+r()*.617,.837,[0x537533,0x43622c,0x5b832f][j%3],r()*PI)
  }
  bed.bind(131)
 }
 return {work,ferns}
})();
