'use strict';
// NUS · Lee Kong Chian Natural History Museum.
// Original massing from the two visible planted clefts, shaped to fit the
// mapped footprint. The contour and the recesses are estimated from images.
const NaturalHistory=(()=>{
 const steel=0x464f52,edge=0x6d787a,ivory=0xf3f3ed,silver=0xb7c0c1;
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x+210.1)>74||Math.abs(z+388.9)>70)return false;
  const a=(x+210.1)*.950796+(z+388.9)*.309816,b=(z+388.9)*.950796-(x+210.1)*.309816;
  return a>-38.65&&a<37.98&&b>=-35&&b<41||b>39&&b<46&&a>-31&&a<4
 }
 function shuttering(){
  // Grain, vertical board joints and the repeating cast-in tie holes.
  // One seam-free tile, built once and shared by both sides of the rock.
  const c=canvas(1024,1024);
  let state=82287;
  const random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296};
  c.fillStyle='#a5a097';c.fillRect(0,0,1024,1024);
  for(let i=0;i<64;i++){
   const y=16*i;
   let x=-Math.floor(196*random());
   while(x<1024){
    const w=137+Math.floor(209*random());
    const gray=Math.floor(148+random()*33);
    c.fillStyle='rgb('+gray+', '+(gray-2)+', '+(gray-8)+')';c.fillRect(x,y,w,16);
    c.fillStyle='#241e1777';c.fillRect(x,y,w,1.95);c.fillRect(x,y,.98,16);
    c.fillStyle='#fff9ed88';c.fillRect(x,y+2,w,1.046);
    for(let j=0;j<61;j++){
     c.fillStyle=j%2?'#33291026':'#fffce421';
     const a=x+random()*w;
     c.fillRect(a,y+random()*15,Math.min(x+w-a,random()*39+1),.18+random()*1.57)
    }
    x+=w
   }
  }
  for(let j=0;j<8;j++)for(let i=0;i<8;i++){
   const x=i*128+17.2,y=j*128+56;
   c.fillStyle='#342d2469';c.beginPath();c.arc(x,y,2.84,0,tau);c.fill();
   c.fillStyle='#fff5e5c3';c.fillRect(x-1.95,y+2,3.99,1.4)
  }
  for(let i=0;i<781;i++){
   c.fillStyle=i%2?'#553e2b0b':'#d9dfed0d';
   c.fillRect(1024*random(),-9,random()*4+1,1034)
  }
  const t=texture(c,true);
  t.name='Board-marked mineral concrete';t.anisotropy=4;
  return t
 }
 function shell(s){
  const rock=new Batch(),h=26.18,light=0xf8f7f5;
  const profile=(side,y)=>{
   const f=clamp((y+2.69)/(h+2.69),0,1);
   const x0=y<9.16?-19.048:-19.2-1.152*Math.sin(PI*f)-1.37*f;
   const x1=31.86+4.474*Math.sin(PI*f*.936)+.638*f;
   const z=(side>0?25.69:24.3)+Math.sin((f-.22)*3.8)*1.268-f*2.832;
   return [x0,x1,z*side]
  };
  function strip(a,b,c,d,shade=light,side=false){
   // Maintain continuous grain even where the silhouette pinches in.
   const uv=([x,y,z])=>[(side?z:x)*.076251,(y+(side?z*.338:0))*.0961538];
   rock.tri(s.v(...a),s.v(...b),s.v(...c),shade,[...uv(a),...uv(b),...uv(c)],s.i);
   rock.tri(s.v(...a),s.v(...c),s.v(...d),shade,[...uv(a),...uv(c),...uv(d)],s.i)
  }
  // Two floors are open to the public. Keep service space above the
  // double-height fossil hall and the foundations below the gallery.
  s.block(7.9,-.222,50.65,29.861,-6.22,11.026,0,0x484c48,0x39352f);
  s.block(7.9,-.222,50.65,29.861,18.177,7.118,0,0x484c48,0x93928b);
  for(const z of [-15.014,14.456])s.box(7.9,11.414,z,50.64,13.59,.34,0x484c48);
  s.box(33.036,11.414,-.222,.39,13.59,29.718,0x484c48);
  s.block(6.15,-.088,44.44,27.095,25.27,.563,0,0x9c9d91,0xaeafa5);
  for(let side of [-1,1]){
   const lo=side>0?6.69:-5.511,bottom=side>0?7.39:2.241;
   const opening=y=>{
    const t=clamp((y-bottom)/(h-bottom),0,1);
    return [-13.739-4.714*Math.sqrt(t),4.49+19.058*Math.sqrt(1-(1-t)**2)]
   };
   const pt=(x,y,z)=>[x,y,z];
   const stations=[lo,bottom,...Array.from({length:22},(_,i)=>lerp(bottom,h,1-Math.cos((i+1)*PI/44)))];
   for(let i=1;i<stations.length;i++){
    const y=stations[i-1],Y=stations[i];
    const [u,v,z]=profile(side,y),[U,V,Z]=profile(side,Y);
    const [l,r]=opening(y),[L,R]=opening(Y);
    const band=(a,b,A,B)=>{
     strip(pt(a,y,z),pt(b,y,z),pt(B,Y,Z),pt(A,Y,Z));
     recordPrism(s,rectangle((a+b+A+B)/4,(z+Z)/2,(b-a+B-A)/2,.58+Math.abs(z-Z)),y,Y)
    };
    if(i===1)band(u,v,U,V);
    else{
     band(u,l,U,L);band(r,v,R,V);
     for(let [a,b] of [[l,L],[r,R]])strip([a,y,z],[a,y,14*side],[b,Y,14*side],[b,Y,Z],0xb1aeaa,true)
    }
    if(i===stations.length-1){
     // Short roof closures on each side of the garden.
     for(let [x,X] of [[U,L],[R,V]])s.cap([[x,Z],[X,Z],[X,13.834*side],[x,13.834*side]],h+.012,0x918f88)
    }
   }
   // Tapered steel planters inside the recess have individual faces.
   const plinth=side>0?7.1:2.076;
   for(let tier=0;tier<6;tier++){
    const step=(h-plinth-.8)/6,y=plinth+step*(tier+.065);
    const [l,r]=opening(y+step*.118),n=3+(tier>>>1),dz=(side>0?22.58:21.29)-tier*.64;
    const start=l+.36,span=(r-l-.72)/n;
    for(let i=0;i<n;i++){
     const x=start+span*(i+.5);
     const dy=Math.sin(i*26.32+tier*13.611)*.376;
     const d=dz+Math.sin(i*8.719-tier*9.024)*1.234;
     basket(s,x,side*d,span-.161,y+dy,step*.536,side,tier*12+i)
    }
   }
   // Dark service slot and a continuous edge below the first hanging bed.
   let [x,X,z]=profile(side,bottom);
   s.box((x+X)/2,bottom-.247,(z+14.35*side)/2,X-x-.31,.38,Math.abs(z)-14.09,0x736d62);
   s.box(1.553,h-.268,14.66*side,43.141,.492,1.389,0x878679)
  }
  const floor=-5.584;
  const heights=Array.from({length:21},(_,i)=>lerp(floor,h,i/20));
  heights.push(4.814,8.716);heights.sort((a,b)=>a-b);
  for(let i=0;i<heights.length-1;i++){
   const y=heights[i],Y=heights[i+1];
   const a=profile(-1,y),b=profile(1,y),c=profile(-1,Y),d=profile(1,Y);
   for(let j of [0,1]){
    const edge=y<7.112?14.043:b[2],next=Y<7.112?14.043:d[2];
    // West approach to the exhibition from the upper vestibule.
    if(j===0&&y>=4.814&&Y<=8.716){
     for(const [u,v,U,V] of [[a[2],3.74,c[2],3.74],[9.86,edge,9.86,next]]){
      strip([a[j],y,u],[b[j],y,v],[d[j],Y,V],[c[j],Y,U],0xf7f9fe,true);
      recordPrism(s,rectangle((a[j]+c[j])*.5,(u+v)*.5,.92,v-u),y,Y)
     }
     continue
    }
    strip([a[j],y,a[2]],[b[j],y,edge],[d[j],Y,next],[c[j],Y,c[2]],0xf7f9fe,true);
    recordPrism(s,rectangle((a[j]+c[j])*.5,(edge+a[2])*.5,.92,edge-a[2]),y,Y)
   }
   if(i===heights.length-2){
    for(let j of [0,1]){
     const u=c[j],v=j===0?-16.77:32.67;
     s.cap(rectangle((u+v)*.5,.0,Math.abs(u-v)+.31,28.893),h,0x928f82)
    }
   }
  }
  for(let i=0;i<9;i++){
   const y=-2.533+i*3.31;
   for(let j=0;j<2;j++){
    const z=-11.336+j*1.392+i*.44,x=profile(1,y)[1];
    s.box(x+.136,y,z,.369,.979,.354,0x28373e);
    s.box(x+.329,y-.421,z,.254,.088,.39,0x898b8a)
   }
  }
  const mat=new T.MeshLambertMaterial({map:shuttering(),vertexColors:true,side:T.DoubleSide});
  mat.customProgramCacheKey=()=> 'cleft-concrete-1';
  mat.onBeforeCompile=p=>{
   p.uniforms.rockNight=night;
   p.fragmentShader='uniform float rockNight;\n'+p.fragmentShader.replace('#include <opaque_fragment>',
    'outgoingLight+=vec3(.31,.368,.484)*diffuseColor.rgb*rockNight*rockNight;\n#include <opaque_fragment>')
  };
  const skin=rock.build(mat,true,true);skin.name='Natural History · raked concrete'
 }
 function basket(s,x,z,w,y,h,side,seed){
  const iron=[0x935138,0xa95435,0x9c4c2b,0x863b27,0xb3673f][seed%5],half=w*.5;
  const q=y+h,far=14.33*side;
  const top=[[x-half,far],[x+half,far],[x+half,z-1.27*side],[x+w*.273,z],[x-w*.267,z],[x-half,z-1.46*side]];
  const base=top.map(([u,v])=>[x+(u-x)*.773,lerp(v,far,.217)]);
  s.belt(base,top,y,q,iron);
  s.cap(base,y,0x663925);s.cap(top,q,0x342f21);
  const edge=top.map(([u,v])=>[u,v+side*.034]);
  s.belt(top,edge,q-.084,q+.026,0x9d6544);
  const reverse=top.slice(2).reverse();
  if(seed%4!==3)curtainPlants(s,reverse,q+.206,2.26,1.081+.825*Math.sin(seed*8.24));
  for(let k=0;k<5;k++){
   const u=x+w*(k-2)*.173,v=z+side*(1.112-Math.abs(k-2)*.696);
   const size=1.1+Math.abs(Math.sin(k*31.817+seed*.48))*.72;
   SlopeGarden.tuft(s,u,q-size*.272,v,size*1.96,size,seed%3?0:1,.97)
  }
  SlopeGarden.bed(s,x-half+.53,z-side*1.33,x+half-.53,z-side*1.33,1.925,1.216+.381*Math.cos(seed*.883),seed%4?1:0,q+.074);
  SlopeGarden.bed(s,x-half+.84,z-side*2.99,x+half-.84,z-side*2.99,.824,1.648+.644*Math.sin(seed*.93),seed%5===0?2:1,q);
  for(let k=0;k<4;k++)SlopeGarden.tuft(s,x-.321*w+.202*k*w,q-.119,z-side*(.4+.525*Math.sin(k*.992+seed)),2.6,1.414,seed%3?1:0,1);
  // Warm reveals under each tray. Light pipes are hidden from street level.
  if(w>3.3)s.box(x,y-.043,z-2.214*side,w*.466,.041,.116,0xffdc9f)
 }
 function entrance(s){
  // The porch and switch in grade are playable. The upper vestibule
  // looks into a second glazed lobby at the far end of the landing.
  const chalk=0xf0efe8,under=0x524d46;
  const W=14.478,X=-26.67,top=4.944;
  const high=9.064;
  s.box(-26.51,high,21.181,16.79,.462,24.537,chalk);
  for(let j of [-1,1]){
   let x=X+j*(W*.5+.132);
   s.box(x,3.962,23.157,.42,10.289,20.562,chalk);
   s.box(x+.244*j,1.84,31.956,.118,5.774,2.717,0x9e9e98)
  }
  s.box(X,9.118,33.318,15.44,.528,.423,pearl);
  // Recessed lights are batched with the glass door surrounds.
  const shine=new Batch(),emit=(x,z,w,l,y)=>{
   shine.quad(s.v(x-w,y,z-l),s.v(x+w,y,z-l),s.v(x+w,y,z+l),s.v(x-w,y,z+l),0xffedcd)
  };
  for(let i=-1;i<=1;i++)for(let j=0;j<4;j++)emit(X+4.335*i,30.613-j*4.672,.625,.631,8.807);
  // Keep enough headroom under the wing for the stair landing.
  s.block(-27.664,1.38,18.09,23.343,-5.712,10.461,2,0xe2e9ec,0xb1b1ad,2);
  s.block(-27.664,-8.057,18.09,4.487,4.73,4.194,1,0xe2e9ec,0xb1b1ad,2);
  s.box(-36.193,6.765,3.32,.84,4.112,19.661,0xf0ece4);
  // The transparent entrance doors are animated by the gallery itself.
  deckSlab(s,X,17.413,W+.031,8.749,top,8.34,0xb1aba0);
  const n=22,run=.396,start=21.962;
  const low=s.stairs(X,start,W,top,n,run,8.53);
  for(let j=-2;j<=2;j++){
   const x=X+j*3.235;
   const p=[x,top+.986,start-.103],q=[x,low+.974,start+run*n];
   brace(s,p,q,.056,steel,8);
   brace(s,[x,top+.981,start-2.366],p,.056,steel,8);
   brace(s,q,[x,q[1],q[2]+.746],.054,steel,8);
   for(let k=0;k<=5;k++){
    const u=k*.2;const h=lerp(top,low,u);
    s.post(x,h+.501,start+n*run*u,.052,1.09,steel)
   }
   s.post(x,top+.521,start-2.326,.056,1.011,steel);
   s.post(x,low+.482,q[2]+.693,.056,.989,steel)
  }
  // Western support wing set back behind the white portico.
  s.block(-28.4,-7.338,17.129,34.71,8.81,6.149,2,0xcdcbc3,0xa4a19e,4);
  for(let j=0;j<8;j++){
   s.box(-36.88,7.689,-22.36+4.142*j,.411,14.484,.601,0xd1cec5);
   if(j%3===0)roofUnit(s,-31.636,-20.354+4.116*j,14.987,2.745)
  }
  for(let i of [-1,1])s.box(-28.05,15.104,-7.26+17.156*i,17.41,.321,.288,0xd2d3cb);
  s.box(-1.056,6.277,21.069,35.857,.517,11.376,ivory);
  // The soffit is angled away from the planting, like the site photographs.
  const opening=[[-18.81,26.73],[21.72,26.41],[32.94,20.36],[33.29,15.086],[-18.81,15.087]];
  s.belt(opening,opening,6.142,6.97,0x928d82);s.cap(opening,6.141,chalk);s.cap(opening,6.967,under);
  s.box(6.04,1.437,16.511,50.116,9.189,3.2,0x4b5352);
  for(let i=0;i<10;i++)s.box(5.961,1.315+i*.458,18.405,49.669,.256,.537,0x616869);
  for(let x of [-17.988,-3.291,13.101,27.332]){
   s.box(x,2.886,18.968,.685,6.602,.895,steel);
   s.box(x,5.933,20.911,.713,.475,4.6,0x777873)
  }
  for(let z of [20.567,22.852,24.961]){
   s.box(-1.263,6.019,z,34.939,.076,.314,0xabb2ad);
   emit(-1.251,z,17.335,.133,5.974)
  }
  const m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
  shine.build(m,false,false).name='LKCNHM · recessed lighting'
 }
 function forecourt(s){
  const white=0xebe8e0;
  // Sawn stone bands slope with the existing walk to Kent Ridge Crescent.
  const g=(x,z)=>height(...s.pt(x,z))-s.base;
  const slab=(x,z,X,Z,o,color)=>{
   const v=(x,z)=>s.v(x,g(x,z)+o,z);
   s.tops.quad(v(x,z),v(X,z),v(X,Z),v(x,Z),color,1,1,s.i)
  };
  for(let i=-7;i<7;i++){
   let x=-25.66+i*1.76;
   for(let j=0;j<10;j++){
    const z=30.317+j*1.318;
    slab(x,z,x+1.761,z+1.319,.027,((5*i+3*j)&3)?0xcec8bb:0xc0bcb3);
    slab(x,z,x+.035,z+1.319,.042,0x857e71);
    slab(x,z,x+1.76,z+.033,.041,0x999491)
   }
  }
  for(let j=0;j<=18;j++)slab(-17.25,28+j*.282,-12.974,28+j*.282+.173,.043,white);
  // Sweep the native planting down toward the sign.
  const turf=[[-17.48,38.238],[-17.48,33.64],[-1.54,29.412],[9.7,25.63],[13.8,20.822],[32.884,20.815],[36.23,28.32],[35.031,39.31],[-16.611,38.31]];
  const p=turf.map(([x,z])=>[x,g(x,z)+.084,z]);
  const center=[13,31];
  for(let i=0;i<turf.length-1;i++){
   s.tops.tri(s.v(center[0],g(...center)+1.43,center[1]),s.v(...p[i]),s.v(...p[i+1]),0x638147,undefined,s.i);
   brace(s,p[i],p[i+1],.114,0x989e95,6)
  }
  for(let i=0;i<12;i++){
   const x=-13.34+i*4.283,z=35.011-.091*i;
   SlopeGarden.tuft(s,x,g(x,z)+.111,z,2.439,1.151,i%3?0:2);
   if(i>2){
    SlopeGarden.tuft(s,x,g(x,z-1.997)+.413,z-1.997,3.176,1.619,0);
    SlopeGarden.tuft(s,x,g(x,z-3.647)+.51,z-3.647,3.616,1.92,1)
   }
  }
  for(let j=0;j<7;j++)SlopeGarden.bed(s,23.53+j*.966,21.204,24.769+j*1.386,35.377,1.709,1.665,1);
  SlopeGarden.bed(s,31.59,37.59,11.47,37.69,1.495,1.283,0);
  SlopeGarden.bed(s,22.638,33.778,12.875,33.839,2.701,1.55,1,g(17,33)+1.032);
  SlopeGarden.bed(s,-16.169,34.334,-5.871,31.752,1.233,1.281,1);
  SlopeGarden.bed(s,-35.37,34.07,-35.014,40.041,1.876,1.271,2);
  // The game sign uses text only and carries no university logo.
  const a=-11.609,b=36.21,y=g(a,b);
  s.box(a,y+.702,b,11.218,1.745,.597,0x364d59);
  s.box(a,y+.074,b+.033,11.49,.201,.871,0x777977);
  s.box(a,y+1.57,b,11.302,.094,.644,edge);
  s.sign('NUS',a-4.426,y+.917,b+.311,1.491,.866,'#eff4f6');
  s.box(a-3.43,y+.851,b+.317,.028,1.074,.047,0xd0d4d2);
  s.sign('LKCNHM',a-.92,y+.898,b+.311,4.687,1.307,'#f6f5f1');
  for(let i=0;i<3;i++)s.sign(['LEE KONG CHIAN','NATURAL HISTORY','MUSEUM'][i],a+3.415-(i===2?.917:0),y+1.239-i*.377,b+.317,i===2?1.516:3.38,.367,'#f3f4ee');
  for(let i=0;i<2;i++){
   const z=7.224-i*31.36;
   for(let j=0;j<5;j++)roofUnit(s,-7.18+5.11*j,z*.416,25.851,4.14)
  }
 }
 function build(s){shell(s);entrance(s);forecourt(s);HistoryGallery.build(s)}
 function trees(rows){
  for(let [u,v,sz]of[[16.777,33.417,1.428],[30.601,33.27,1.174],[-36.981,39.251,.723]]){
   const x=-210.1+u*.950796-v*.309816,z=-388.9+v*.950796+u*.309816;
   Planting.add(rows,x,height(x,z),z,undefined,1,sz*100,10.84*sz,4.708*sz,u*.22)
  }
 }
 // Warm amber uplighting in the hanging beds, cooler mineral wall.
 function warm(m){
  m.customProgramCacheKey=()=> 'cleft-planting-2';
  m.onBeforeCompile=p=>{
   p.uniforms.museumNight=night;
   p.vertexShader='varying float bedGlow;\n'+p.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec2 offset=position.xz+vec2(210.1,388.9);
    vec2 site=vec2(dot(offset,vec2(.950796,.309816)),dot(offset,vec2(-.309816,.950796)));
    float wash=.39+.61*pow(.5+.5*cos(.79*site.x+position.y*.31),2.);
    bedGlow=step(abs(site.x),24.)*step(13.,abs(site.y))*step(abs(site.y),27.)*wash;
   `);
   p.fragmentShader='varying float bedGlow;uniform float museumNight;\n'+p.fragmentShader.replace('#include <opaque_fragment>',
    'outgoingLight+=vec3(1.17,.729,.298)*diffuseColor.rgb*bedGlow*museumNight*museumNight;\n#include <opaque_fragment>')
  }
 }
 return {build,clear,trees,warm}
})();
