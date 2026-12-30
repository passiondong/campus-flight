'use strict';
// Faceted portal glazing. Surface grids and clear openings are independent
// so the public entrance can remain open while glass still blocks flight.
function glassPortal(s,buffer,a,b,base,top,rows=5,width=2.1,tint=0x84bbc6,frame=0x686e6a,strip=.1){
 const [x,z]=a,[u,v]=b,L=Math.hypot(x-u,z-v),rot=Math.atan2(v-z,u-x);
 const n=Math.max(1,Math.round(L/width));
 buffer.quad(s.v(x,base,z),s.v(u,base,v),s.v(u,top,v),s.v(x,top,z),tint);
 for(let j=0;j<=n;j++)s.box(lerp(x,u,j/n),(base+top)/2,lerp(z,v,j/n),strip,top-base,strip*1.34,frame,rot);
 const bars=Array.isArray(rows)?rows:Array.from({length:rows+1},(_,j)=>lerp(base,top,j/rows));
 for(let y of bars)s.box((x+u)/2,y,(z+v)/2,L+.04,strip*1.13,strip*1.53,frame,rot);
 let dx=-Math.sin(rot)*.077,dz=Math.cos(rot)*.077;
 recordPrism(s,[[x+dx,z+dz],[u+dx,v+dz],[u-dx,v-dz],[x-dx,z-dz]],base,top)
}
function glassPanelMesh(batch,name,opacity=.45){
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,depthWrite:false,opacity});
 const glass=batch.build(CampusLight.glass(mat),false,false);if(glass)glass.name=name
}
function conservatory(s){
 const p=outline(s),slab=0xe2dfd2,white=0xf4f1e4,frame=0x3d5360,roof=0x858e7d,bay=0x597079,leaf=0x59744b;
 // The roof plan in the Morrow gallery is north-up. A sweeping bar wraps
 // around the hillside behind the fan-shaped recital auditorium.
 const north=smoothEdge([p[11],p[12],p[13],p[14],p[15],p[16],p[0]],[0,6],4);
 const south=[p[1],[-51.4,-5.2],[-27.2,-10.4],[-.14,-13.62],[23.5,-11.52],[49.51,-3.14]];
 const band=[...north,...south];
 s.mass(band,-6,25.3,5,slab,roof,0);
 const lip=edgeOffset(band,.37);
 s.belt(band,lip,19.27,19.34,slab);s.belt(lip,lip,19.34,19.93,white);
 for(let k=0;k<5;k++){
  const shelf=edgeOffset(band,.29);
  s.belt(shelf,shelf,.11+3.86*k,.42+3.86*k,slab)
 }
 for(let k=0;k<4;k++){
  const a=-.487+.164*k,x=-58+22*k,z=-13-5.83*k+1.1*k*k;
  s.box(x,19.5,z,6.6,.43,17.4,bay,a);
  for(let j=-3;j<=3;j++)s.box(x-2.37*j*Math.sin(a),19.75,z+2.37*j*Math.cos(a),6.76,.1,.12,white,a)
 }
 s.mass([p[2],p[3],p[4],p[5],p[6],p[7],[-36,-12]],-4,19.7,4,slab,roof,0);
 const apron=[[-21.5,-13.4],[49.6,-4.74],[37.15,33.7],[32,44.23],[-1.7,44.23],[-8.27,31.15]];
 const body=[[-20.89,-13.45],[49.4,-6.68],[36.77,34.46],[11.6,34.59],[9,16.73],[-1.79,16.73],[-2.45,32.03],[-7.43,32.05]];
 YSTHall.envelope(s,body,apron,white,slab);
 const top=[[-21.46,-13.76],[50.18,-6.98],[34.41,56.31],[.19,57.11]];
 walkPlate(s,top,21.85,22.81,slab,roof,0x777b74,false);
 const slit=[[4.7,-13.09],[12.6,-12.19],[10.24,41.71],[7.42,41.92]];
 s.mass(slit,22.805,.31,0,slab,0x617b87);
 for(let j=0;j<20;j++){
  const u=j/19;
  s.box(8.73,23.17,lerp(-12.35,41.57,u),lerp(8.07,2.92,u),.14,.13,slab)
 }
 for(let j=0;j<=12;j++){
  const p=j/12,x=lerp(1.03,33.38,p),z=lerp(56.19,55.36,p),y=1.1;
  s.box(x,21.53,(z+33.1)/2,.79,.79,z-33.1,slab);
  const start=[x+1.66,1.16,38.71],end=[x,21.35,z];
  brace(s,start,end,.325,white,10);
  for(let k=1;k<7;k++)brace(s,start.map((a,i)=>lerp(a,end[i],k/7-.002)),start.map((a,i)=>lerp(a,end[i],k/7+.002)),.345,0x959187,10);
  for(let k=0;k<6;k++){
   const x1=lerp(start[0],x,(k+.5)/6),z1=lerp(start[2],z,(k+.5)/6);
   recordPrism(s,rectangle(x1,z1,.77,3.52),lerp(y,21.35,k/6),lerp(y,21.35,(k+1)/6))
  }
 }
 for(let j=0;j<6;j++){
  let x=3.4+5.27*j;
  s.box(x,13.11,39.12,1.46,10.4,.16,0x82354a);
  s.sign('YST',x,8.86,39.24,1.22,.53)
 }
 const panes=new Batch();
 const front=[[-2.54,32.06],[-.66,46.09],[35.71,45.48],[37.12,32.55]];
 YSTHall.portal(s,panes,front,frame);
 for(let side of [-1,1]){
  const h=side<0?15.94:13.36,a=side<0?-.27:.256;
  let x=side<0?-14.92:43.24,z=side<0?8.83:13;
  for(let k=0;k<6;k++)s.box(x+side*k*.08,h+.61*k,z,.34,.073,38,0xabaaa1,a)
 }
 YSTHall.install(s);
 s.box(30.76,1.95,46.75,8.75,1.81,.72,0x85837f);
 s.sign('YSTCM',29.1,1.98,47.15,4.26,.91);
 s.sign('YONG SIEW TOH',33.49,2.25,47.14,2.66,.37);
 s.sign('CONSERVATORY OF MUSIC',33.49,1.73,47.14,3.15,.29);
 deckSlab(s,17,48.09,37.62,8.34,1.13,2.85,0xceccc5);
 s.stairs(19,52.31,29.17,1.13,6,.53,.88);
 deckSlab(s,4.77,62.61,14,11.38,.92,1.9,0xbcb9b0);
 planter(s,4.77,.92,62.62,11.76,9.11,.42,slab,leaf,66);
 for(let j of [1.5,8.16])planted.push([...s.pt(j,62.6),47,1,s.base+1.48])
}
// YST Concert Hall. The shell, wings and terraces share the site's
// walking grid. The auditorium is cut out of the original solid mass.
// The Concert Hall venue page lists 459 stalls and 114 balcony places.
// Seat pitch, the two gangways and the stair position are game layouts.
const YSTHall=(()=>{
 const front=45.8,inner=34.52,hall=6.48,deck=1.13,stage=.664;
 const half=3.78*1.68/2,a=17-half,b=17+half;
 function envelope(s,body,apron,white,slab){
  // Basement slab, perimeter wings, rear vestibule and clear gallery.
  walkPlate(s,apron,-4.9,-.61,slab,0x584433,slab);
  s.mass([body[0],body[1],body[2],[28.621,34.52],[28.621,-5.14],[5.379,-5.14],[5.379,14.332],[1.173,14.332],[1.173,34.52],[-6.698,34.52],body[7]],-.61,22.56,0,white,0xbbb8a9);
  walkPlate(s,[[1.17,14.33],[5.4,14.33],[5.4,34.52],[1.17,34.52]],-.61,deck,slab,slab,slab);
  walkPlate(s,[[-6.692,34.5],[36.94,34.5],[35.83,44.42],[-1.37,44.42]],-.61,deck,slab,slab,slab);
  s.box(3.31,13.281,34.482,4.319,17.32,.344,white);
  s.box(5.266,2.795,24.419,.241,6.818,20.207,slab);
  s.box(5.266,15.704,24.419,.241,12.555,20.207,slab);
  s.box(5.266,7.673,26.267,.241,3.794,16.563,slab);
  s.box(17,13.258,inner,23.59,17.328,.462,white);
  for(let j of [-1,1])s.box(17+j*7.424,2.047,inner,8.53,5.21,.46,slab);
  for(let j=0;j<10;j++){
   s.f.box(...s.v(17,4.974+j*1.748,inner+.252),23.45,.031,.05,0xabaaa2);
   s.f.box(...s.v(17,5.019+j*1.748,inner+.25),23.45,.055,.057,0xeae8de)
  }
  // The porch and its automatic leaves must meet on the same floor.
  for(let z of [inner,front])(s.b.gateways??=[]).push({xz:s.pt(17,z),elev:s.base+deck,angle:s.angle,width:3.78,door:2.64})
 }
 function portal(s,panes,p,frame){
  const glass=(u,v,lo=1.09,n=7)=>glassPortal(s,panes,u,v,lo,21.86,n,2.38,0x7398a7,frame,.079);
  glass(p[0],p[1]);glass(p[2],p[3]);
  glass(p[1],[a,front]);glass([b,front],p[2]);
  glass([a,front],[b,front],4.692,[4.692,7.025,9.992,12.959,15.926,18.893,21.86]);
  glassPanelMesh(panes,'YST • glass foyer',.317);
  // Two short hardwood benches between the rake of the white supports.
  for(let j of [-1,1]){
   let x=17+10.27*j;
   for(let i=0;i<4;i++)s.f.box(...s.v(x,1.638,42.239+.149*i),5.268,.108,.125,0xb28156);
   for(let k of [-1,1])s.box(x+k*2.138,1.379,42.46,.121,.49,.53,0x555453);
   recordPrism(s,rectangle(x,42.461,5.221,.578),1.13,1.691)
  }
  for(let i=0;i<=17;i++)s.f.box(...s.v(17.203,21.793,38.715+.962*i),34.115,.102,.14,0xb7b2a7);
  for(let i=0;i<7;i++){
   const x=17+(i-3)*4.91;
   s.f.box(...s.v(x,21.124,40.052),1.42,.102,.222,0xefe1b6)
  }
 }
 // Baked maple panels: stylised wall washing from the cornice down.
 // A single small repeating map replaces over a hundred dynamic lights.
 function panels(r){
  const c=canvas(256,512),g=c.createLinearGradient(0,0,0,512);
  for(let [t,col]of [[0,'#332019'],[.061,'#793c19'],[.422,'#8c4c25'],[.88,'#5e301e'],[1,'#321f17']])g.addColorStop(t,col);
  c.fillStyle=g;c.fillRect(0,0,256,512);
  c.save();c.translate(128,58);c.scale(.54,1.4);
  const glow=c.createRadialGradient(0,1,0,0,1,229);
  for(let [t,col]of [[0,'#fff3c3'],[.11,'#ffce77'],[.46,'#fdac4180'],[1,'#ea9b2900']])glow.addColorStop(t,col);
  c.fillStyle=glow;c.fillRect(-256,-52,512,406);c.restore();
  for(let j=0;j<512;j++){
   c.fillStyle=j%8?'rgba(51,20,7,'+r.rand()*.123+')':'#53250d51';
   c.fillRect(0,j,256,1)
  }
  c.fillStyle='#37180d7a';c.fillRect(0,0,2,512);c.fillRect(0,501,256,11);
  const cut=new Batch();
  function span(x,z,X,Z,low,high,n){
   cut.quad([x,low,z],[X,low,Z],[X,high,Z],[x,high,z],0xffffff,n,1)
  }
  for(let [i,lo,hi]of [[0,-.6,6.09],[1,6.46,12.419],[2,12.691,18.64]]){
   for(let j of [-1,1]){
    const x=17+j*11.452;
    if(i===1&&j<0){
     span(x,-5,x,14.348,lo,hi,5);
     span(x,17.958,x,34.453,lo,hi,4)
    }else span(x,-5,x,34.291,lo,hi,10)
   }
   span(5.551,-4.955,28.449,-4.955,lo,hi,7);
   if(i)span(5.55,34.169,28.45,34.169,lo,hi,7);
   else for(let j of [5.559,b])span(j,34.163,j+8.266,34.163,lo,hi,2)
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(cut.p,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(cut.uv,2));
  const walls=new T.Mesh(geo,new T.MeshBasicMaterial({map:texture(c,true),side:T.DoubleSide}));
  walls.name='Maple · wall wash';r.root.add(walls)
 }
 // One indexed seat model and one instanced draw for the whole hall.
 // Chamfered backs, padded seats, armrests, a brass tag and the shadow
 // below are vertices in this model, with no per-seat animation cost.
 function chair(){
  const pos=[],col=[],idx=[];
  function loop(points,y,depth,colour,lean=0){
   const base=pos.length/3,n=points.length;
   for(let side of [-1,1])for(const [x,h]of points){
    pos.push(x,h,y+lean*h+side*depth*.5);
    const t=new T.Color(colour).multiplyScalar((side<0?.68:.97)*(.51+.57*h));
    col.push(t.r,t.g,t.b)
   }
   for(let i=1;i<n-1;i++)idx.push(base,base+i+1,base+i,base+n,base+n+i,base+n+i+1);
   for(let i=0;i<n;i++){
    const a=base+i,b=base+(i+1)%n;idx.push(a,b,b+n,a,b+n,a+n)
   }
  }
  const rect=(x,z,w,y,h,d,c)=>loop([[x-w*.5,y],[x+w*.5,y],[x+w*.5,y+h],[x-w*.5,y+h]],z,d,c);
  rect(0,0,.526,.001,.011,.494,0x351b14);
  rect(0,.072,.157,.016,.432,.149,0x241715);
  rect(0,-.026,.452,.394,.121,.438,0x963330);
  loop([[-.223,.419],[.223,.419],[.241,.83],[.204,.909],[.111,.947],[-.111,.947],[-.204,.909],[-.241,.83]],.117,.116,0x681f22,.139);
  loop([[-.21,.646],[.21,.646],[.21,.823],[.156,.89],[-.156,.89],[-.21,.823]],.177,.017,0x8c2e32,.139);
  rect(0,.316,.093,.762,.044,.02,0xe0ba86);
  for(let s of [-1,1]){
   rect(s*.259,.005,.042,.235,.396,.103,0x502c21);
   rect(s*.259,-.023,.067,.601,.058,.445,0xb47a4b)
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);
  g.computeVertexNormals();return g
 }
 function seating(r){
  const sy=i=>deck-(16-i)*.099; // The rear landing is level with the foyer.
  function row(n,z,y,idx,upper){
   const pitch=.577,w=pitch*n;
   const colour=upper?0xffdfd0:idx<3?0xfff2ea:idx%2?0xf0d3c3:0xedd7c4;
   for(let j=0;j<n;j++)r.part('seat',17+(j-(n-1)*.5)*pitch,y,z,1,1,1,colour);
   r.hit(17,y,z,w,.949,.569);
   // Side access from either aisle. Store one action per end, not a
   // per-frame list of 573 interactors.
   if(idx%4===0||upper&&idx===2)for(let j of [-1,1]){
    const x=17+j*(w/2-.288);
    r.action(x,y,z,1.59,upper?'楼座入座':'池座入座',()=>Venues.sit(r.v(x,y+1.205,z+.045),0,true))
   }
  }
  const floor=(z,y,d,col)=>{
   r.box(17,y-.123,z,22.928,.241,d,col);
   r.hit(17,y-.316,z,22.946,.316,d,true)
  };
  // A cross aisle divides the stalls without breaking the view along
  // the centreline. The circulation strips on either side stay clear.
  const level=sy(0);
  floor(8.779,level,5.88,0xa36a3c);
  for(let i=0;i<17;i++){
   const y=sy(i),z=12.177+i*.985+(i>=10?1.19:0);
   floor(z,y,.991,i%2?0x784226:0x81492c);
   r.box(17,y-.036,z-.491,22.936,.09,.058,0xbf8650);
   row(27,z,y,i,false);
   if(i===9)floor(z+1.091,y,1.202,0x965e36);
   if(i%2===0)for(let j of [-1,1])r.lamp(17+j*8.37,y+.016,z-.436,.208,.032,.059,0xffbd67)
  }
  floor(32.047,deck,5.015,0x905538);
  // The two long gallery edges are deliberately kept open to walking.
  // Keep a clear sight line over the parapet even from the last row.
  const rowRise=.39;
  for(let i=0;i<4;i++){
   const y=hall+.279+i*rowRise,z=28.453+i*1.117;
   floor(z+.148,y,.823,0x834a2a);floor(z-.405,y-rowRise/2,.313,0xa26d3c);
   row(i<2?28:29,z+.111,y,i,true);
   r.box(17,(y+6.202)*.5,z,22.916,y-6.61,1.113,0x784620)
  }
  floor(33.318,hall+.279+3*rowRise,1.975,0x86512d);
  r.box(17,7.011,33.31,22.932,1.482,1.97,0x6c432a);
  floor(27.104,hall,1.718,0x9d602e);
  r.hit(17,hall,26.557,18.694,1.011,.184);
  r.box(17,5.68,30.538,22.942,.468,7.913,0x87472b);
  r.box(17,6.182,30.635,22.932,.593,7.627,0x58311d);
  for(let i=-4;i<=4;i++){
   r.lamp(17+i*2.28,5.448,27.31,.16,.068,.169);
   r.lamp(17+i*2.28,5.448,32.14,.146,.066,.144)
  }
 }
 function stair(s,r){
  // A straight run from
  // the public foyer through the gallery opening to the rear balcony.
  const count=32,run=.467,dz=18.003,w=3.868,x=3.214;
  recordStairs(s,x,dz+run/2,w,hall,count,run,0,deck);
  for(let i=0;i<count;i++){
   const y=lerp(hall,deck,i/count),h=y-deck+.097,z=dz+(i+.5)*run;
   r.box(x,y-h*.5,z,w,h,run+.003,0xad7547);
   r.box(x,y-.035,z+run*.5,w,.064,.037,0xe7b36f)
  }
  r.box(x,3.638,16.147,4.131,5.684,3.768,0xbb8256);
  r.hit(x,.895,16.147,4.122,hall-.895,3.757,true);
  for(let f of [-1,1]){
   const u=x+1.801*f;
   r.beam([u,hall+.933,18.14],[u,deck+.981,33.17],.084,0xdfc096);
   for(let i=0;i<=8;i++){
    r.box(u,lerp(hall,deck,i/8)+.468,18.11+4*run*i,.062,.943,.062,0x66483b);
    if(i<8)r.lamp(u,lerp(hall,deck,i/8)+.287,18.223+4*run*i,.09,.102,.172,0xffd494)
   }
  }
  for(let f of [-1,1]){
   const u=17+10.34*f;
   r.box(u,hall-.229,21.33,2.693,.44,14.332,0x975331);
   r.hit(u,hall-.46,21.33,2.782,.46,14.332,true);
   r.hit(u,hall,14.289,2.712,1.16,.178);
   r.box(u,hall+.473,14.289,2.712,1.021,.178,0x975331);
   r.hit(17+f*9.085,hall,20.862,.187,1.115,13.017);
   r.box(17+f*9.085,hall+.971,20.862,.137,.11,13.191,0x381e16)
  }
 }
 function gallery(r){
  // Horizontal maple strips follow the wave of the parapet, then turn
  // back over the side balconies. Inset lights retain their warm fringe.
  for(let [y,z0,z1]of [[6.428,-4.989,34.159],[12.75,-4.97,34.159],[18.878,-4.979,34.197]]){
   for(let j of [-1,1]){
    r.box(17+j*10.291,y-.21,(z0+z1)/2,2.483,.44,z1-z0,0x945c31);
    const end=y===6.428?26.682:z1;
    r.box(17+j*9.097,y+.365,(z0+end)/2,.234,1.445,end-z0,0xca8750);
    for(let i=0;i<9;i++){
     r.box(17+j*(8.976-(i%3)*.032),y-.263+i*.15,(z0+end)/2,.112,.092,end-z0,i%3?0xe1a266:0x94572f)
    }
    r.box(17+j*9.06,y+1.045,(z0+end)/2,.332,.084,end-z0,0x392519);
    for(let i=0;i<10;i++){
     const z=-3.028+i*3.928;
     if(y!==6.428||z>18||z<14||j>0){
      r.box(17+j*11.279,y-3.179,z-1.859,.225,5.431,.132,0x532e1c);
      r.lamp(17+j*10.768,y-.459,z,.312,.109,.36,0xffedbe);
      r.lamp(17+j*9.54,y-.44,z,.132,.133,.132,0xfff8da)
     }
    }
   }
   for(let z of y<18?[-3.027,y===6.428?26.991:31.927]:[-3.027]){
    const sign=z<0?-1:1;
    r.box(17,y-.156,z+sign*1.088,18.289,.483,2.386,0x8b5328);
    for(let i=-5;i<=5;i++){
     const x=17+1.643*i,t=i*.18,zz=z-sign*.516*Math.cos(t),a=sign*.052*Math.sin(t);
     r.box(x,y+.187,zz,1.662,1.209,.398,0xd79550,-a);
     for(let k=0;k<4;k++)r.box(x,y-.301+.276*k,zz-sign*.227,1.655,.093,.077,0xac622f,-a);
     r.box(x,y+.829,zz-sign*.038,1.668,.091,.441,0x563725,-a);
     if(y===6.428&&z>0)r.hit(x,y,zz,1.721,1.131,.501)
    }
   }
  }
  // Overhead diffusers and the lighting bridges.
  r.box(17,19.761,14.59,23.218,.793,39.842,0x98572b);
  for(let i=0;i<8;i++){
   const z=-.273+i*4.421;
   r.box(17,18.993,z,13.953,.38,1.657,0x2f221e);
   for(let j=-5;j<=5;j++)r.lamp(17+j*1.217,18.752,z,.121,.151,.119,0xffe6ba)
  }
  for(let i=0;i<4;i++){
   const z=-1.873+i*3.213,h=15.93-.56*Math.sin(i*.938);
   for(let j=-2;j<=2;j++){
    let x=17+j*3.344,y=h+.202*j*j;
    r.box(x,y,z,3.366,.195,2.91,0xf8d094);
    r.box(x,y-.076,z+1.463,3.361,.156,.081,0x69331c);
    r.beam([x,y,z],[x,19.427,z],.053,0x39211b)
   }
  }
 }
 function podium(r){
  // Shallow circular thrust with the leading edge stepped back at
  // the two entrances. A single pool of light under the piano.
  const wood=canvas(1024,512);
  const light=wood.createRadialGradient(512,328,10,512,328,561);
  for(let [t,col]of [[0,'#fff1cb'],[.247,'#ffdfaa'],[.598,'#efb563'],[1,'#a06632']])light.addColorStop(t,col);
  wood.fillStyle=light;wood.fillRect(0,0,1024,512);
  for(let i=0;i<83;i++){
   wood.fillStyle='rgba(135,60,19,'+r.rand()*.093+')';
   wood.fillRect(0,i*6.18,1024,5.761);
   wood.fillStyle='#9954204b';wood.fillRect(0,i*6.18,1024,.664);
   for(let j=0;j<6;j++)wood.fillRect(189*j+r.rand()*65,i*6.18,.816,6.1)
  }
  wood.save();wood.translate(512,342);wood.scale(1,.627);
  const shade=wood.createRadialGradient(0,0,11,0,0,119);
  shade.addColorStop(0,'#491f0fd7');shade.addColorStop(.43,'#58251588');shade.addColorStop(1,'#53210c00');
  wood.fillStyle=shade;wood.fillRect(-130,-130,260,260);wood.restore();
  const ps=[],uv=[],ix=[],n=32;
  for(let i=0;i<=n;i++){
   const t=2*i/n-1,x=t*11.487,z=8.732-2.465*t*t;
   ps.push(x+17,stage,-5.083,x+17,stage,z);
   uv.push(i/n,1,i/n,(8.74-z)/13.822);
   if(i){
    const k=i*2;ix.push(k-2,k-1,k,k-1,k+1,k);
    const width=22.974/n,fx=x+17-width/2,edge=8.732-2.465*(t-1/n)**2;
    const theta=.4*(t-1/n);
    r.box(fx,.101,edge-.069,width*1.105,1.128,.163,0xa15c30,theta);
    r.box(fx,.62,edge-.016,width*1.103,.077,.144,0xe6b167,theta)
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
  const o=new T.Mesh(g,new T.MeshBasicMaterial({map:texture(wood),side:T.DoubleSide}));
  o.name='Apron • maple';r.root.add(o);
  const ring=[[5.514,-5.08],[28.486,-5.08]];
  for(let i=n;i>=0;i--){let t=i*2/n-1;ring.push([17+t*11.487,8.732-2.465*t*t])}
  addShape(ring.map(p=>r.pt(...p)),r.site.base-.61,r.site.base+stage,()=>r.site.base+stage);
  for(let j of [-1,1]){
   const x=17+9.401*j;
   for(let i=0;i<7;i++){
    const y=stage-(i+1)*.13975,z=7.844+i*.344;
    r.box(x,y-.095,z,2.161,.19,.35,0xc08447);
    r.box(x,y-.037,z+.16,2.154,.048,.039,0xf5cf94);
    r.hit(x,-.48,z,2.154,y+.48,.35,true)
   }
   r.box(x,stage-.106,7.032,2.161,.205,1.313,0xeeb765);
   r.hit(x,-.58,7.032,2.161,stage+.58,1.321,true);
   // Low stage side screens and two rows of choir risers.
   for(let i=0;i<5;i++){
    r.box(17+10.954*j,2.731,-3.661+1.602*i,.831,4.133,1.571,i%2?0xc88649:0xd2965b,.209*j);
    r.lamp(17+10.48*j,4.703,-3.642+1.602*i,.137,.207,.21,0xffdda1)
   }
  }
  for(let j=0;j<2;j++){
   const z=-2.217-j*.972,y=stage+.187*(j+1);
   r.box(17,y-.196,z,20.985,.399,.979,0xe8a762);
   r.hit(17,y-.413,z,20.993,.413,.977,true)
  }
 }
 function piano(r){
  // Full-length grand, keyboard across the short end. The bent side
  // and raised lid use the same outline. The hinge is on the long rim.
  const x=15.836,y=stage,z=4.279,black=0x18151a,brass=0xdfad5d;
  const points=[[-.203,-.766],[1.879,-.766],[2.198,-.729],[2.45,-.609],[2.618,-.391],[2.622,-.203],[2.553,.01],[2.336,.197],[2.106,.302],[1.695,.342],[1.32,.416],[1.016,.613],[.71,.779],[-.205,.779]];
  const shape=new T.Shape(points.map(([u,v])=>new T.Vector2(u,-v)));
  function form(depth,height,c,tilt=0){
   const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false});
   g.rotateX(-PI/2);
   const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,metalness:.34,roughness:.181,envMapIntensity:.48,emissive:c,emissiveIntensity:.142}));
   m.position.set(x,y+height+.766*Math.sin(tilt),z-.766*(1-Math.cos(tilt)));m.rotation.x=-tilt;r.root.add(m)
  }
  form(.285,.601,black);form(.024,.888,brass);form(.034,.954,black,.674);
  const bar=(u,h,v,w,d,e,c)=>r.box(x+u,y+h,z+v,w,d,e,c);
  for(let [u,v]of [[.07,-.66],[.07,.65],[2.387,-.286]]){
   bar(u,.378,v,.11,.621,.114,black);
   bar(u,.148,v,.12,.106,.122,brass);
   r.part('stud',x+u,y+.062,z+v,.082,.116,.082,0x543b1c)
  }
  bar(-.251,.643,0,.434,.124,1.566,black);
  for(let j=0;j<52;j++){
   const v=(j-25.5)*.02697;
   bar(-.351,.722,v,.218,.034,.0259,0xfff2d8);
   if(j<51&&![1,4].includes(j%7))bar(-.286,.753,v+.0131,.131,.042,.0138,black)
  }
  for(let j=-1;j<=1;j++){
   bar(.151,.453,j*.079,.041,.371,.029,brass);
   bar(.051,.215,j*.084,.241,.044,.048,brass);
   bar(1.085,.933,j*.294,1.926,.06,.046,0xa36c27)
  }
  // Pin blocks, strings, rim and contact shadows connect the action
  // to the soundboard, and the feet to the bright maple stage.
  for(let j=0;j<34;j++){
   const v=(j-16.5)*.037,d=2.238-Math.max(0,v+.039)*1.813;
   bar(.193+d*.46,.926,v,d,.011,.008,0x825126);
   bar(.116,.941,v,.036,.058,.022,0xc1a479)
  }
  for(let j=1;j<points.length;j++){
   const [a,b]=points[j-1],[u,v]=points[j];
   r.box(x+(a+u)*.5,y+.89,z+(b+v)*.5,Math.hypot(u-a,b-v)+.009,.136,.053,0x1e1820,-Math.atan2(v-b,u-a))
  }
  for(let [u,v]of [[.07,-.66],[.07,.65],[2.387,-.286],[-.89,.276],[-.89,-.276]])r.part('stud',x+u,y+.004,z+v,.103,.006,.093,0x593624);
  bar(-.887,.507,0,.393,.068,.723,0x392527);
  for(let v of [-.719,.719])bar(-.367,.794,v,.223,.035,.086,0x3b2523);
  bar(-.149,.829,0,.057,.018,1.328,0xa28b59);
  bar(-.156,.781,0,.051,.034,1.368,0x862723);
  bar(.128,.266,0,.151,.126,.33,black);
  for(let j of [-1,1])bar(-.352,.767,j*.742,.288,.136,.088,black);
  r.beam([x+.978,y+.926,z+.493],[x+.516,y+1.884,z+.403],.036,0x443023);
  bar(-.879,.465,0,.412,.106,.742,black);
  for(let i of [-1,1])for(let j of [-1,1])bar(-.88+i*.153,.214,j*.317,.049,.436,.046,black);
  r.hit(x+.96,stage,z,2.962,1.347,1.554);
  r.hit(x-.892,stage,z,.409,.51,.752);
  r.action(x-.961,y,z+.146,1.62,'坐上琴凳',()=>Venues.sit(r.v(x-.926,y+1.229,z),PI/2,true))
 }
 // Each moving leaf uses one coloured solid and one clear pane.
 function doors(r){
  r.door(17,deck,front,3.78,2.61,1,'YONG SIEW TOH','CONSERVATORY OF MUSIC');
  r.door(17,deck,inner,3.78,2.61,1,'音乐厅','YST CONCERT HALL',true);
  r.label('楼座   ↑',3.33,3.91,34.737,3.681,.698,0,'#ffefd3','#4a3528','BALCONY');
  r.label('楼座  ·  BALCONY',3.288,8.431,14.474,2.777,.424,0,'#ffefd3','#6f4329');
  r.compactDoors();
  r.layers.set('foyer',[...r.layers.get('stone'),...r.layers.get('lamp')]);
  r.layers.delete('stone');r.layers.delete('lamp')
 }
 // The concert room has no exterior windows. Keep the full campus
 // whenever either opening could be in frame, including third-person
 // cameras and long lenses. Evaluate the actual lens, not the player.
 function enclosure(r){
  const walnut=0x64351e;
  r.box(17,9.517,-5.087,23.228,20.52,.155,walnut);
  r.box(28.583,9.517,14.617,.137,20.52,39.557,walnut);
  for(let [z,d] of [[4.627,19.449],[26.207,16.546]])r.box(5.433,9.517,z,.171,20.52,d,walnut);
  r.box(5.443,2.883,16.23,.184,7.026,4.023,walnut);
  r.box(5.44,14.633,16.23,.172,10.424,4.022,walnut);
  r.box(5.427,9.944,16.22,.49,1.136,3.876,0xc88749);
  r.box(5.451,9.283,16.22,.388,.243,3.876,0x794528);
  for(let s of [-1,1]){
   r.box(5.467,7.792,16.197+s*1.758,.385,3.281,.227,0xcd8b4c);
   r.box(17+s*7.425,1.922,34.282,8.478,5.126,.176,walnut)
  }
  r.box(17,12.327,34.272,23.342,15.361,.164,walnut);
  r.box(17,-.717,14.64,23.398,.221,39.582,0x4c2c1f);
  // Timber-clad access stair and luminous ceiling recess.
  r.box(3.311,11.047,24.237,4.234,.431,19.534,0x6a3c25);
  r.box(1.24,5.588,24.323,.13,11.016,19.671,0x9d673e);
  r.box(3.335,8.094,34.23,4.294,6.676,.164,0x76452a);
  r.box(5.034,7.154,26.17,.148,7.419,16.348,0x895133);
  r.box(5.026,9.981,16.136,.142,1.547,3.883,0x6d3c22);
  r.box(5.041,5.948,16.136,.123,.946,3.843,0x6e442b);
  r.box(3.262,7.486,14.357,4.109,7.106,.109,0x875132);
  for(let i=0;i<8;i++){
   const z=15.649+i*2.385;
   r.lamp(3.36,10.72,z,2.861,.232,.091,0xffde93);
   r.box(1.33,5.926,z,.13,10.159,.066,0xe4ad70)
  }
  const exit=new T.Box3(r.v(13.65,.881,33.981),r.v(20.35,4.842,34.831));
  const stair=new T.Box3(r.v(5.012,6.15,14.117),r.v(5.827,9.77,18.196));
  const bounds=[1.08,28.85,-5.29,34.66,-.93,20.46];
  // Both the stair and auditorium ultimately open into the vestibule.
  // Use a common, wider exit cone from a few metres behind the rear row.
  r.exitSight={bounds,site:r.site,gaps:[[13.42,20.58,.66,5.13,34.272],[.85,5.68,.478,5.05,34.272]],from:p=>p.z<31.22&&p.x>5.81};
  r.enclosedView=(at,frustum)=>{
   const p=Venues.local(r.site,at);
   return p.z>-4.75&&p.z<33.92&&p.x>5.658&&p.x<28.32&&p.y>.15&&p.y<19.18&&
    !frustum.intersectsBox(exit)&&(p.z>18.49||!frustum.intersectsBox(stair))&&bounds
  }
 }
 function install(s){
  class Concert extends RoomKit{
   geometry(key){
    if(key==='seat')return chair();
    const g=key==='stud'?new T.CylinderGeometry(1,1,1,9):new T.BoxGeometry();
    const n=g.attributes.normal,c=[];
    for(let i=0;i<n.count;i++){
     const t=.642+.356*n.getY(i)+.142*n.getZ(i)+.08*n.getX(i);c.push(t,t,t)
    }
    g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g
   }
   surface(k){return new T.MeshBasicMaterial({vertexColors:true,side:k==='seat'?T.DoubleSide:T.FrontSide})}
  }
  const r=new Concert(s,'YST Concert Hall · 杨秀桃音乐厅',52);
  doors(r);
  const foyer=new Set(r.root.children);
  panels(r);seating(r);stair(s,r);gallery(r);podium(r);piano(r);enclosure(r);
  r.finish();
  const room=new T.Group();room.name='YST • hall';room.userData.roomBatch=true;
  for(let mesh of [...r.root.children])if(!foyer.has(mesh)&&mesh.name!=='室内 · foyer')room.add(mesh);
  r.root.add(room);
  r.contains=p=>p.x>1.17&&p.x<28.91&&p.z>-5.183&&p.z<34.628&&p.y>-.79&&p.y<20.18;
  r.update=(dt,p,inside)=>{
   // The permanent shell draws from all viewpoints. Only the vestibule
   // can see through the two doors to the stalls. Do not draw seats from
   // the plaza, neighbouring buildings or air.
   r.root.visible=inside||p.z>27&&p.z<77&&p.x>-18&&p.x<49&&p.y<25;
   room.visible=inside||(p.z>32&&p.z<51.56&&Math.abs(p.x-17)<8.73&&p.y<6.28)
  }
 }
 return {envelope,portal,install}
})();
