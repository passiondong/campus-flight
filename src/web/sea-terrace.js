'use strict';
// Campus reference: the SoC venue maps, LAUD's aerial / food hall
// photographs and the public virtual tour. Dimensions are estimates.
const SeaTerrace=(()=>{
 const {axis,shellBox:box,ground,deck,soffit,boards,fence}=ArtsLink;
 const A=-.431,Y=9.385,F=8.63,M=12.887,R=17.325,P=21.879;
 const hall=[-39.234,29.496],stair=[-3.864,-10.925];
 const bulk=0xe9e9e4,stone=0xc1bfb2,iron=0x353e44,brass=0x966648,
   wood=0xb8834e,pale=0xf4f3ea,ash=0x80888c,grey=0x9fa1a0,blue=0x192e4a;
 function clear(x,z){
  if(D.k!=='nus'||Math.abs(x+108.2)>114||Math.abs(z-365.9)>104)return false;
  const u=(x+108.2)*Math.cos(A)+(z-365.9)*Math.sin(A),v=(z-365.9)*Math.cos(A)-(x+108.2)*Math.sin(A);
  return u> -17.991&&u<9.207&&v>15&&v<48.773||u> -54&&u<65&&v> -39&&v<16||u> -53&&u< -12&&v>12&&v<68||
   u> -15&&u<56&&v> -57&&v< -34||u> -17&&u<34&&v>12&&v<29
 }
 class Common extends EducationCentre.Atrium{
  shade(x,y,z,...args){if(Math.abs(y-F)<.441)super.shade(x,0,z,...args)}
  surface(k){
   const m=super.surface(k);
   if(k==='back'){
    m.side=T.DoubleSide;
    const compile=m.onBeforeCompile;
    m.onBeforeCompile=s=>{
     compile(s);
     s.vertexShader='varying vec2 localSeat;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalSeat=uv;');
     s.fragmentShader='varying vec2 localSeat;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 holes=localSeat*vec2(21.,17.);
      holes.x+=.5*mod(floor(holes.y),2.);
      vec2 rim=abs(localSeat-.5);
      if(rim.x<.45&&rim.y<.42){
       float closeView=1.-smoothstep(.34,.72,max(fwidth(holes.x),fwidth(holes.y)));
       float dist=length(fract(holes)-.5);
       if(dist<.216*closeView)discard;
       diffuseColor.rgb*=.89+.11*closeView;
      }
     `)
    }
   }
   return m
  }
  geometry(k){
   if(k==='back')return TerraceGallery.chairBack();
   if(k==='bean')return SeaCommons.bean();
   if(k==='tub')return KentReading.tubShell();
   if(k==='cushion')return new T.CylinderGeometry(1,1,1,21);
   if(k==='stool')return new T.CylinderGeometry(1,1,1,12);
   if(k==='rod')return new T.CylinderGeometry(1,1,1,6,1,true);
   if(k==='dish')return new T.CylinderGeometry(1,.651,1,11);
   if(k==='ball')return new T.SphereGeometry(1,8,5);
   return null
  }
  inCanteen(p){
   return p.y>F-.43&&p.y<F+3.91&&(p.z>8.613&&p.z<49.881&&p.x> -53.2&&p.x< -8.312&&p.x+.763*p.z<10.51||p.x> -52.001&&p.x< -27.124&&p.z>=49.877&&p.z<63.773)
  }
  update(dt,p,inside){
   this.framePrinter?.(dt,p);
   this.plazaFrame?.(dt,p);
   if(!this.diningName)return;
   const food=this.inCanteen(p);
   if(Wardrobe.ready&&food&&MealProps.room!==this)MealProps.prepare(this);
   if(Mealtime.lunchRoom===this)Mealtime.frame(dt,p,food)
  }
  beforeRemove(){
   if(Mealtime.lunchRoom===this)Mealtime.reset();
   if(MealProps.room===this)MealProps.reset()
  }
  recipe(){return 'Sea-wood'}
  contains(p){
   if(p.y>=R-.482)return p.y<R+3.89&&p.x>15.429&&p.x<37.223&&p.z> -22.811&&p.z< -12.593;
   if(p.y<4.467&&p.y>0&&p.x>36.233&&p.x<51.399&&p.z> -27.497&&p.z<2.164)return true;
   if(p.y<F-.214)return p.y>4.175&&p.z> -21.4&&p.z<5.608&&p.x> -19.016&&p.x<24.852;
   return this.inCanteen(p)||p.x> -51.99&&p.x< -26.606&&p.z>13.39&&p.z<59.91||
    p.x> -24.136&&p.x<57&&p.z> -32.57&&p.z<10.736
  }
  illuminate(k){return `
   vec2 delta=roomPos.xz-vec2(-39.234,29.496);
   vec2 well=roomPos.xz-vec2(-3.864,-10.925);
   float dist=length(delta);
   float sun=1.-insideNight;
   float y=roomPos.y-8.63;
   float floorShadow=1.-smoothstep(.0,.447,y);
   vec2 v=.5+vec2(delta.x/51.2,-delta.y/102.4);
   float ao=mix(1.,texture2D(shadeLow,v).r,1.-smoothstep(13.,21.,dist));
   float sky=1.-smoothstep(2.,9.514,dist);
   sky+=1.-smoothstep(.42,6.87,length(well));
   float door=smoothstep(10.26,13.182,roomPos.z)*(1.-smoothstep(8.,13.,dist));
   float light=.5+.5*cos(roomPos.x*2.36)*cos(roomPos.z*1.7);
   float outside=smoothstep(16.86,17.39,roomPos.y)+1.-smoothstep(5.98,7.46,roomPos.y);
   vec3 fill=mix(vec3(.34,.331,.294),vec3(.089,.068,.051),insideNight);
   fill+=vec3(.286,.232,.147)*(.32+.66*light)*(.52+insideNight);
   fill+=vec3(.322,.359,.398)*sun*(sky+.271*door);
   float underTree=1.-smoothstep(.46,2.437,dist);
   vec3 main=outgoingLight*.333+diffuseColor.rgb*fill;
   main*=(1.-.48*underTree*floorShadow)*(.31+.69*mix(1.,ao,floorShadow));
   outgoingLight=mix(main,outgoingLight+diffuseColor.rgb*.16,outside);
  `}
 }
 function trim(p,a,b){
  const u=p.slice(a,b+1);
  return [...smoothEdge(u,[0,u.length-1],2.292),u.at(-1)]
 }
 function edges(s){
  // The overhang in the OSM perimeter reaches almost to the street
  // centreline. Set the occupied floors back to the green fascia in
  // the Computing drop-off panorama and keep the lay-by in daylight.
  const b=outline(s);
  b.splice(9,8,[-20.732,42.181],[-15.119,30.146],[-6.728,17.263],
   [4.799,9.692],[15.671,7.608],[26.758,7.36],[35.359,7.63],[61.1,10.356]);
  const outer=smoothEdge(b,[0,2,3,4,5,6,7,8,15,16,17,18,22,23,b.length],3.33);
  return {b,outer,north:trim(b,17,22),south:trim(b,8,16)}
 }
 function under(s,r,g){
  // Open basement: keep the three through routes, including the
  // watercourse, entirely free of low beams and support columns.
  const {outer,north,south}=g;
  seaPlate(s,[outer,s.ring(...stair,2.794,56)],F-.563,F,0x848485,0xc4bfb1,0xd3d3cd);
  for(let p of [[-47,27],[-48,45],[-26,31],[-31,53],[-16,-27],[-19,9],[21,-14],[-5,-19],[12,-24],[46,6],[50,-29]]){
   s.post(p[0],2.047,p[1],.58,12.26,bulk)
  }
  const core=[[-23,-26],[-3,-19],[-6,11],[-25,21],[-53,38],[-51,19],[-29,-1]];
  s.mass(easedCorners(core,2.939,3),-4.88,8.961,2,0xc4d2da,0x867e75,2);
  s.mass([[6.098,-23.819],[23.652,-23.819],[23.652,-13.726],[20.848,-13.726],
    [20.848,-5.01],[6.098,-5.01]],-4.747,8.563,2,0xb1c3c4,0xbfc2bc,2);
  SeaPlaza.build(s,r);
  for(let [p,k]of [[north,-1],[south,1]]){
   let route=segments(p);
   for(let u=2.613;u<route.length-.894;u+=7.698){
    let [x,z,a]=route.at(u);
    if(x>53.81&&x<60.922||k>0&&x>24.189&&x<31.37)continue;
    if(k<0||x< -20.77)s.post(x,2.456,z,.322,11.012,0xc7c9c4);
    s.post(x,10.636,z,.251,4.197,k>0?0x838585:0xe3e1d6)
   }
  }
 }
 function shell(s,r,g){
  const {outer,north,south}=g;
  const around=s.ring(...stair,3.938,56),hallEye=s.ring(...hall,5.113,64);
  const rooftop=edgeOffset(outer,-.389);
  g.rings=[rooftop,around,hallEye,SeaGarden.cut()];
  seaPlate(s,g.rings,R-.596,R,0xb4b7b2,0xd4d1c6,0xf5f1e8);
  balustrade(s,rooftop,R,1.137,0x657175);
  // Glazed research wing with a silver roof, lifted clear of the café.
  const edge=[...north,[-13.016,-49.71],[-8.317,-39.458],[-.887,-33.729],[9.991,-28.818],
    [20.496,-25.156],[33.087,-23.632],[48.978,-22.453],[49.352,10.274],[60.883,11.791]];
  seaWing(s,edge,M,P);
  let end=[[-52.022,52.827],[-38.246,52.924],[-30.677,49.462],[-22.784,40.639],
   [-15.043,42.143],[-19.087,52.881],[-26.896,53.894],[-27.354,63.432],[-52.015,63.44]];
  seaWing(s,end,M,P-.216);
  // Long ledge and vertical grille outside the research labs.
  for(let [line,k]of [[north,-1],[south,1]]){
   const path=segments(line);
   for(let i=0;i<path.length;i+=.246){
    if(k===1&&i<9)continue;
    const [x,z,t]=path.at(i);
    box(s,x,F+.575,z,.046,1.117,.047,0xadb6b2,t)
   }
   for(let i=0;i<line.length-1;i++){
    const {w,q,t}=axis(...line[i],...line[i+1]);
    for(let [a,h,d,col]of [[F+.022,.206,.733,0x6a737b],[F+1.15,.066,.097,0x606b71],[M-.239,.462,.691,0x747880],[M-.054,.073,.854,pale]]){
     box(s,...q(w*.5,a),w+.139,h,d,col,t)
    }
   }
  }
  // Continuous outer eaves. The larger dome lights the tree in the
  // canteen. The smaller skylight looks straight into the spiral well.
  for(let [x,z,end,h]of [[...hall,5.113,1.29],[...stair,3.938,.915]]){
   for(let y of [R+.039,R+.812])s.band(x,z,end+.037,end+.128,y,y+.127,0x88989b,56);
   s.band(x,z,end+.058,end+.057,R-.604,R+.814,0xdfe0dd,56);
   roundSkylight(s,x,z,end+.083,R+.928,h,48,0xb5dcd8);
   const p=s.ring(x,z,end+.099,48);
   for(let j=0;j<48;j++){
    const [u,v]=p[j],a=PI*j/24;
    box(s,u,R+.492,v,.073,1.11,.096,0x738581,a)
   }
   const pts=s.ring(x,z,end+.071,48);
   for(let i=0;i<48;i++){
    const {q,w,t}=axis(...pts[i],...pts[(i+1)%48]);
    r.hit(...q(w*.5,R-.02),w+.033,.996,.134,false,t)
   }
  }
  // Upper-floor ring. Keep the restaurant open to both levels.
  const mid=[[-24.466,-20.009],[-15.983,-28.098],[-8.834,-40.073],[2.466,-38.154],
   [22.19,-31.543],[54.853,-27.416],[55.938,8.929],[33.201,7.287],[17.177,7.129],
   [4.471,9.169],[-12.526,14.334],[-21.425,8.597]];
  seaPlate(s,[mid,s.ring(...stair,2.794,56)],M-.415,M,0xd4d6ce,0xc3c3b9,0xe8e5df);
  balustrade(s,mid,M,1.128,0x747971);
  const basin=[[-18.986,-23.339],[5.988,-23.101],[6.003,1.398],[-18.766,.987]];
  walkPlate(s,basin,3.956,4.322,0x839092,0xc6c4bb,0xdad7d1);
  for(let j=0;j<4;j++){
   if(j===1)continue;
   const {q,t,w}=axis(...basin[j],...basin[(j+1)%4]);
   r.part('stone',...q(w*.5,6.417),w,4.238,.316,bulk,-t);
   r.hit(...q(w*.5,4.322),w,4.548,.299,false,t)
  }
 }
 function bridge(s,r){
  const from=[-35.695,-6.827],to=[-31.764,8.531];
  const {w,p,q,t}=axis(...from,...to);
  deck(s,r,...from,...to,F+.008,5.193,0xc7c5b9,.339);
  for(let side of [-1,1]){
   const z=side*2.514;
   fence(s,r,p(0,z),p(w-1.092,z),F);
   for(let j of [1.84,6.742,11.619]){
    r.box(...q(j,F+1.73,z),.204,3.561,.254,bulk,-t);
    r.hit(...q(j,F,z),.204,3.521,.251,false,t);
    r.beam(q(j,F+2.963,z),q(j,F+3.463,z*.613),.064,ash)
   }
   box(s,...q(w*.5,F+3.537,z),w+.04,.344,.147,ash,t)
  }
  box(s,...q(w*.5,F+3.652),w+.078,.259,5.846,0xc6c7c1,t);
  for(let j=0;j<9;j++){
   const d=(j+.5)*w/9;
   r.box(...q(d,F+3.427),.122,.19,5.757,0xe1e3e1,-t);
   if(j%2)r.lamp(...q(d,F+3.311),.246,.055,1.42,0xfaf9e5)
  }
  const [x,z]=p(w-.554);
  for(let k of [0,PI])r.print.sign(k?'THE TERRACE    ·    COM 3':'COM 1',x+Math.sin(PI*.5-t+k)*.084,F+2.954,z+Math.cos(PI*.5-t+k)*.084,3.41,.48,PI*.5-t+k,'#183148','#faf8f0',k?'Student  Area     /     Canteen':'School of Computing');
  r.box(x,F+2.964,z,3.449,.521,.152,blue,PI*.5-t);
  // The approach is in the local frame of COM1. Fill in its end wall
  // except the five-metre opening into this short covered link.
  for(let [l,h]of [[-14,-2.612],[2.612,11.01]]){
   const a=(l+h)/2;
   r.box(...q(.078,F+1.907,a),.311,4.214,h-l,bulk,-t);
   r.hit(...q(.078,F,a),.322,4.273,h-l,false,t);
   for(let j=0;j<Math.floor((h-l)/1.533);j++){
    let v=l+.849+j*1.532;
    r.box(...q(.246,F+1.768,v),.11,1.747,1.367,0x3d5958,-t);
    r.box(...q(.316,F+1.944,v),.038,.076,1.374,grey,-t)
   }
  }
  for(let u of [0,1]){
   r.box(...q(.091,M+2.037,u?5.459:-6.146),.342,4.275,u?11.691:13.164,bulk,-t);
   r.hit(...q(.091,M,u?5.459:-6.146),.361,4.276,u?11.691:13.164,false,t)
  }
 }
 function edgeRails(s,r,outer){
  // The southern edge meets the level walk from LT19 and the
  // separate stair landing from BIZ2 below it.
  for(let i=0;i<outer.length;i++){
   const a=outer[i],b=outer[(i+1)%outer.length];
   if(a[0]<-25.34&&a[0]>-45.611&&a[1]<11.617&&a[1]>1.2)continue;
   if(Math.min(a[1],b[1])>63.65){
    const lo=-46.361,hi=-37.735,x=Math.min(a[0],b[0]),u=Math.max(a[0],b[0]);
    const cut=k=>[k,lerp(a[1],b[1],(k-a[0])/(b[0]-a[0]))];
    if(x<hi&&u>lo){
     for(let [p,q]of [[x,lo],[hi,u]])if(q-p>.019)balustrade(s,[cut(p),cut(q)],F,1.091,iron,true,true);
     continue
    }
   }
   balustrade(s,[a,b],F,1.091,iron,true,true)
  }
 }
 function build(s){
  s.base=Y;
  const g=edges(s),r=new Common(s,'COM3 · Sea Building',188,hall[0],hall[1],F);
  r.viewBounds=[4,10,1,66.617,67.551];
  r.print.compact=true;r.print.density=.754;
  under(s,r,g);shell(s,r,g);bridge(s,r);edgeRails(s,r,g.outer);SeaStair.build(s,r);SeaCommons.build(s,r);TerraceTree.roundel(s,r);TerraceFood.build(s,r);TerraceGallery.build(s,r);SeaBusiness.build(s,r);SeaMakers.build(s,r);SeaRooms.build(s,r);SeaGarden.build(s,r,g.rings);SeaFront.build(s,r,g);SeaDrop.build(s,r,g);SeaDrive.build(s,r);SeaEntry.build(s,r);
  r.finish()
 }
 return {build,clear}
})();
